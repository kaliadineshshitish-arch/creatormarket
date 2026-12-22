// admin-stats — aggregate numbers for the owner. Refuses anyone whose profile
// role is not 'admin'; the browser never queries these tables directly.
import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

function env(k: string) { return String(Deno.env.get(k) || '').trim(); }

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ message: 'Method not allowed' }, 405);

  const url = env('SUPABASE_URL');
  const service = env('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !service) return json({ message: 'Not configured.' }, 503);

  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return json({ message: 'Log in first.' }, 401);

  const admin = createClient(url, service);
  const { data: who, error: whoErr } = await admin.auth.getUser(token);
  const user = who && who.user;
  if (whoErr || !user) return json({ message: 'Session expired.' }, 401);

  // Owner check. The profile row is the normal path; the email list is the
  // fallback so the owner is never locked out if that row is missing or its
  // role is stale.
  const OWNERS = ['kaliadineshshitish@gmail.com'];
  const { data: profile, error: profErr } = await admin.from('profiles').select('role').eq('id', user.id).maybeSingle();
  const byProfile = !!profile && profile.role === 'admin';
  const byEmail = OWNERS.includes(String(user.email || '').toLowerCase());
  if (!byProfile && !byEmail) return json({ message: 'Admins only.' }, 403);
  if (profErr) console.error('profile read failed', profErr.message);

  const month = new Date().toISOString().slice(0, 7);

  const [{ count: totalUsers }, { count: creators }, { data: sources }, { data: tools }, { data: quota }, { data: recent }, { data: installs }, { data: loginRows }] = await Promise.all([
    admin.from('profiles').select('id', { count: 'exact', head: true }),
    admin.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'creator'),
    admin.from('profiles').select('signup_source'),
    admin.from('tool_usage').select('tool, uses').eq('month', month),
    admin.from('ai_quota').select('used').eq('month', month),
    admin.from('profiles').select('id, full_name, role, signup_source, created_at, last_seen')
      .order('created_at', { ascending: false }).limit(20),
    admin.from('app_installs').select('app, installs'),
    admin.from('profiles').select('logins'),
  ]);

  const sourceCounts: Record<string, number> = {};
  (sources || []).forEach((r: { signup_source: string | null }) => {
    const k = r.signup_source || '(unknown)';
    sourceCounts[k] = (sourceCounts[k] || 0) + 1;
  });

  const toolCounts: Record<string, number> = {};
  (tools || []).forEach((r: { tool: string; uses: number }) => {
    toolCounts[r.tool] = (toolCounts[r.tool] || 0) + Number(r.uses || 0);
  });

  const aiUsed = (quota || []).reduce((a: number, r: { used: number }) => a + Number(r.used || 0), 0);

  return json({
    month,
    totals: {
      users: totalUsers || 0, creators: creators || 0, aiRepliesThisMonth: aiUsed,
      installs: (installs || []).reduce((a: number, r: { installs: number }) => a + Number(r.installs || 0), 0),
      logins: (loginRows || []).reduce((a: number, r: { logins: number }) => a + Number(r.logins || 0), 0),
    },
    signupSources: Object.entries(sourceCounts).sort((a, b) => b[1] - a[1]).map(([source, count]) => ({ source, count })),
    toolUsage: Object.entries(toolCounts).sort((a, b) => b[1] - a[1]).map(([tool, uses]) => ({ tool, uses })),
    recent: (recent || []).map((r: Record<string, unknown>) => ({
      name: r.full_name, role: r.role, source: r.signup_source,
      joined: r.created_at, seen: r.last_seen,
    })),
  });
});
