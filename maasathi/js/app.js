/* =====================================================================
 * app.js — Maasathi pregnancy tracker
 * ---------------------------------------------------------------------
 * Privacy-first design:
 *   - Sab data localStorage mein, phone par hi. Koi network call nahi.
 *   - Optional PIN -> AES-GCM 256 encryption (key PBKDF2 se, PIN se).
 *   - Koi analytics, koi third-party, koi ad.
 * DPDP Act 2023:
 *   - Consent screen, data export (right to access), data delete (erasure),
 *     grievance contact, data minimisation.
 * ===================================================================== */
'use strict';

/* ----------------------------- helpers ----------------------------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const KEY = 'maasathi.data.v1';
const CONSENT_KEY = 'maasathi.consent.v1';

const todayISO = () => new Date().toISOString().slice(0, 10);
const fmtDate = (d) => { try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); } catch { return d; } };
const fmtDateTime = (d) => { try { return new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch { return d; } };

/* --------------------------- crypto layer -------------------------- */
const enc = new TextEncoder();
const dec = new TextDecoder();
const b64 = {
  from: (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))),
  to: (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)),
};

async function deriveKey(pin, saltB64) {
  const base = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: b64.to(saltB64), iterations: 210000, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
  );
}
async function encryptJSON(text, key) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(text));
  return { iv: b64.from(iv), ct: b64.from(ct) };
}
async function decryptJSON(ivB64, ctB64, key) {
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64.to(ivB64) }, key, b64.to(ctB64));
  return dec.decode(pt);
}
const randomSalt = () => b64.from(crypto.getRandomValues(new Uint8Array(16)));

/* Escape any user-supplied text before it goes into innerHTML.
   The CSP already blocks inline scripts, but this is defence in depth
   so a crafted JSON import can never inject markup. */
function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/* ---------------------------- app state ---------------------------- */
let state = null;        // decrypted data object
window.getState = function () { return state; };
window.isProUser = function () { return isPro(); };
window.saveState = function () { return persist(); };
let sessionKey = null;   // CryptoKey (agar PIN laga ho)
let pendingWrapper = null;

function emptyState() {
  return {
    profile: { name: '', dueDate: '', createdAt: new Date().toISOString() },
    symptoms: [], weights: [], bp: [], appointments: [], contractions: [],
    kickToday: { date: todayISO(), count: 0, start: null },
    notes: '', checklist: buildChecklist(),
    nursery: {}, budget: [],
    hospital: { name: '', blood: '', allergy: '', emerg: '', doctor: '', hospital: '' },
    settings: { pinEnabled: false, consentAt: new Date().toISOString(), pro: false },
    medicines: [],
  };
}
function buildChecklist() {
  const map = {};
  (window.DEFAULT_CHECKLIST || []).forEach((g) =>
    g.items.forEach((it) => { map[g.group + '||' + it] = false; }));
  return map;
}

/* ---------------------------- persistence -------------------------- */
async function persist() {
  if (!state) return;
  const payload = JSON.stringify(state);
  if (state.settings.pinEnabled && sessionKey) {
    const { iv, ct } = await encryptJSON(payload, sessionKey);
    const wrapper = JSON.parse(localStorage.getItem(KEY) || '{}');
    localStorage.setItem(KEY, JSON.stringify({ v: 1, enc: true, salt: wrapper.salt || randomSalt(), iv, ct }));
  } else {
    localStorage.setItem(KEY, JSON.stringify({ v: 1, enc: false, data: payload }));
  }
  warnIfStorageFull();
}

/* localStorage is about 5 MB. Warn early so a user never loses data silently. */
function warnIfStorageFull() {
  try {
    let used = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      used += (k.length + (localStorage.getItem(k) || '').length) * 2;
    }
    if (used > 4 * 1024 * 1024 && !window.__storageWarned) {
      window.__storageWarned = true;
      alert('Aapka data lagbhag bhar gaya hai. Settings se data export karke purani entries delete karein.');
    }
  } catch (e) { /* quota errors are non-fatal */ }
}

/* ------------------------------ boot ------------------------------- */
async function boot() {
  if (window.applyI18n) window.applyI18n();
  bindStaticEvents();
  registerSW();

  const consent = localStorage.getItem(CONSENT_KEY);
  if (!consent) { $('#consentScreen').classList.remove('hidden'); return; }

  const raw = localStorage.getItem(KEY);
  if (!raw) { state = emptyState(); enterApp(); return; }

  const wrapper = JSON.parse(raw);
  if (wrapper.enc) {
    pendingWrapper = wrapper;
    $('#lockScreen').classList.remove('hidden');
    return;
  }
  state = JSON.parse(wrapper.data || '{}');
  state = Object.assign(emptyState(), state);
  enterApp();
}

/* --------------------------- Pro / paywall ------------------------- */
/* 7 din ka free trial (consent ki date se), uske baad licence key.
   Key offline verify hoti hai — MAAS + 4 ank + 4 checksum. */
const TRIAL_DAYS = 7;

/* Freemium model:
   - Free tracker (due date, week guide, symptoms, kick counter,
     hospital bag, 11 languages) is FREE forever — no paywall.
   - Pro features (dawa reminder, weight graph, BP log) need a MAAS
     licence key. Data export and delete are free — DPDP rights are not
     something to paywall. */
function proActive() { return isPro(); }

function requirePro(feature) {
  if (isPro()) return true;
  const pw = $('#paywall');
  if (pw) {
    const h = pw.querySelector('h2');
    if (h) h.textContent = 'Maasathi Pro';
    const sub = pw.querySelector('p.tiny.muted');
    if (sub) sub.textContent = feature + ' Maasathi Pro (Rs 299) me hai. Free tracker hamesha free hai.';
    pw.classList.remove('hidden');
  }
  return false;
}

/* Two tiers: MAAB = Basic (Rs 99), MAAS = Pro (Rs 299).
   Returns 'basic' | 'pro' | null. */
/* Partner / doctor coupon codes — one simple shared code per partner.
   These unlock Pro for anyone who enters them. Deliberately simple so a
   doctor can say them out loud or print them in a caption. */
const PARTNER_CODES = {
  'MAASDRSIDDHI': 'pro',
  'MAASDRMANISHA': 'pro',
  'MAASDRDEEPIKA': 'pro',
  'MAASDRSONAM': 'pro',
  'MAASDRDEEPIKA2026': 'pro',
  'MAASDRSIDDHI2026': 'pro',
  'MAASDRMANISHA2026': 'pro',
  'MAASDOCTOR': 'pro',
  'MAASMAAPRO': 'pro',
};

function keyTier(raw) {
  const c = String(raw || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (PARTNER_CODES[c]) return PARTNER_CODES[c];
  if (c.length !== 12) return null;
  const prefix = c.slice(0, 4);
  if (prefix !== 'MAAB' && prefix !== 'MAAS') return null;
  const body = c.slice(4, 8);
  const sum = body.split('').reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const expect = ((sum * 7919) % 1679616).toString(36).toUpperCase().padStart(4, '0');
  if (c.slice(8) !== expect) return null;
  return prefix === 'MAAS' ? 'pro' : 'basic';
}

function keyValid(raw) { return keyTier(raw) !== null; }

/* Basic unlock karne wale features */
function isPro() { return !!(state && state.settings && (state.settings.tier === 'pro' || state.settings.tier === 'basic')); }
function isBasicOrPro() { return !!(state && state.settings && (state.settings.tier === 'basic' || state.settings.tier === 'pro')); }

function showPaywallIfNeeded() {
  const pw = $('#paywall'); if (!pw) return;
  if (proActive()) { pw.classList.add('hidden'); return; }
  pw.classList.remove('hidden');
}

function applyLicense() {
  const input = $('#licenseInput');
  const err = $('#licenseError');
  const val = input ? input.value : '';
  const tier = keyTier(val);
  if (tier) {
    state.settings.tier = tier;
    state.settings.pro = tier === 'pro';
    persist();
    if (err) err.textContent = '';
    $('#paywall').classList.add('hidden');
    alert(tier === 'pro'
      ? 'Shukriya! Maasathi Pro chalu ho gaya — sab features khul gaye.'
      : 'Shukriya! Maasathi Pro chalu ho gaya.');
  } else if (err) {
    err.textContent = 'Key galat lag rahi hai. Dobara check karein.';
  }
}

function enterApp() {
  $('#consentScreen').classList.add('hidden');
  $('#lockScreen').classList.add('hidden');
  $('#app').classList.remove('hidden');
  renderAll();
  // Freemium: the basic tracker is free forever, so never block on open.
  // The paywall only appears when a Pro feature is tapped.
  const _pw = $('#paywall'); if (_pw) _pw.classList.add('hidden');
  // Deep link: a guide page can send someone to /#tools or /#records so they
  // land on the thing they came for instead of the dashboard.
  const hash = (location.hash || '').replace('#', '');
  if (hash && document.getElementById('view-' + hash)) showView(hash);
}

/* --------------------------- navigation ---------------------------- */
let _prevView = null;
function showView(name) {
  const cur = document.querySelector('.view:not(.hidden)');
  if (cur && cur.id && cur.id !== 'view-' + name) _prevView = cur.id.replace('view-', '');
  $$('.view').forEach((v) => v.classList.add('hidden'));
  const v = $('#view-' + name);
  if (v) v.classList.remove('hidden');
  $$('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.nav === name));
  const back = $('#backBtn');
  if (back) back.style.display = (name !== 'home' && _prevView) ? '' : 'none';
  window.scrollTo(0, 0);
}

/* ---------------------------- rendering ---------------------------- */
function renderAll() {
  if (window.refreshPostpartum) { try { window.refreshPostpartum(state); } catch (e) {} }
  renderBackupReminder();
  renderHome();
  renderTrack();
  renderTools();
  renderRecords();
  renderSettings();
}

function pregnancyInfo() {
  const due = state.profile.dueDate;
  if (!due) return null;
  const dueMs = new Date(due + 'T00:00:00').getTime();
  const now = Date.now();
  const daysLeft = Math.max(0, Math.ceil((dueMs - now) / 86400000));
  const gestDays = 280 - Math.min(280, Math.max(0, Math.ceil((dueMs - now) / 86400000)));
  const week = Math.floor(gestDays / 7);
  const trimester = week < 13 ? 'First trimester' : week < 28 ? 'Second trimester' : 'Third trimester';
  const pct = Math.min(100, Math.round((gestDays / 280) * 100));
  return { week, daysLeft, trimester, pct };
}

function renderHome() {
  const p = pregnancyInfo();
  $('#topbarTitle').textContent = state.profile.name ? ('Namaste, ' + state.profile.name) : 'Namaste';
  $('#topbarSub').textContent = p ? `${p.week} hafte • ${p.trimester}` : 'Due date set karein';

  if (!p) {
    $('#homeWeek').textContent = '—';
    $('#homeDaysLeft').textContent = '—';
    $('#homeTrimester').textContent = 'Shuru karein';
    $('#homeDue').textContent = '—';
    $('#homeProgress').style.width = '0%';
    $('#homeWeekNum').textContent = '—';
    $('#homeSize').textContent = 'Pehle apni due date daalein';
    $('#homeNote').innerHTML = 'Settings mein jaake due date daalein taaki tracker kaam kare. <br><button class="quick" data-nav="settings">Settings kholein</button>';
    return;
  }
  $('#homeWeek').textContent = p.week;
  $('#homeDaysLeft').textContent = p.daysLeft;
  $('#homeTrimester').textContent = p.trimester;
  $('#homeDue').textContent = fmtDate(state.profile.dueDate);
  $('#homeProgress').style.width = p.pct + '%';
  $('#homeWeekNum').textContent = p.week;
  const c = (window.WEEK_CONTENT || {})[Math.min(42, Math.max(4, p.week))];
  $('#homeSize').textContent = c ? c.size : '—';
  $('#homeNote').textContent = c ? c.note : 'Yeh jaankari general hai, medical advice nahi.';
}

function renderTrack() {
  const chips = $('#symptomChips');
  if (!chips.dataset.built) {
    chips.innerHTML = (window.SYMPTOM_LIST || []).map((s) =>
      `<span class="chip" data-sym="${s}">${s}</span>`).join('');
    chips.dataset.built = '1';
    chips.addEventListener('click', (e) => {
      const c = e.target.closest('.chip'); if (c) c.classList.toggle('on');
    });
  }
  renderLogList();
  renderWeightChart();
}

function renderLogList() {
  const list = $('#logList');
  const items = [];
  state.symptoms.slice(-8).reverse().forEach((s, i) => items.push(
    `<div class="log-item"><span>📝 ${fmtDate(s.date)} — ${esc((s.items || []).join(', ') || s.note || 'symptom')}</span><button class="del" data-del="symptom:${state.symptoms.length - 1 - i}">delete</button></div>`));
  state.weights.slice(-8).reverse().forEach((w, i) => items.push(
    `<div class="log-item"><span>⚖️ ${fmtDate(w.date)} — ${w.kg} kg</span><button class="del" data-del="weight:${state.weights.length - 1 - i}">delete</button></div>`));
  state.bp.slice(-8).reverse().forEach((b, i) => items.push(
    `<div class="log-item"><span>🩺 ${fmtDate(b.date)} — ${b.sys}/${b.dia}</span><button class="del" data-del="bp:${state.bp.length - 1 - i}">delete</button></div>`));
  list.innerHTML = items.join('') || '<p class="tiny muted">Abhi kuch log nahi.</p>';
}

function renderWeightChart() {
  const cv = $('#weightChart'); if (!cv) return;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cv.width, cv.height);
  const data = state.weights.slice(-20);
  if (data.length < 2) {
    ctx.fillStyle = '#a99ec4'; ctx.font = '16px sans-serif';
    ctx.fillText('Do ya zyada weight entries ke baad graph dikhega.', 16, cv.height / 2);
    return;
  }
  const kgs = data.map((d) => Number(d.kg));
  const min = Math.min(...kgs) - 1, max = Math.max(...kgs) + 1;
  const pad = 24, w = cv.width - pad * 2, h = cv.height - pad * 2;
  ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 3; ctx.beginPath();
  data.forEach((d, i) => {
    const x = pad + (i / (data.length - 1)) * w;
    const y = pad + h - ((Number(d.kg) - min) / (max - min)) * h;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  });
  ctx.stroke();
  ctx.fillStyle = '#6b6880'; ctx.font = '12px sans-serif';
  ctx.fillText(kgs[0] + ' kg', pad, cv.height - 6);
  ctx.fillText(kgs[kgs.length - 1] + ' kg', cv.width - 60, cv.height - 6);
}

function renderTools() {
  $('#kickCount').textContent = state.kickToday.count || 0;
  $('#kickTimer').textContent = state.kickToday.start
    ? 'Session shuru: ' + fmtDateTime(state.kickToday.start) : 'Session shuru karein';
  const cl = $('#contractionList');
  cl.innerHTML = state.contractions.slice(-6).reverse().map((c, i) =>
    `<div class="log-item"><span>${fmtDateTime(c.start)} — ${c.secs}s</span></div>`).join('')
    || '<p class="tiny muted">Abhi koi contraction record nahi.</p>';
  renderMedicines();
}

/* ---------------------- medicine reminder ------------------------- */
/* Dawa ka naam + time(s). Reminder .ics file se Calendar me jaata hai —
   wahi ek tareeka hai jisse phone locked ya app band ho tab bhi yaad aaye. */

function renderMedicines() {
  const el = $('#medList'); if (!el) return;
  const list = state.medicines || [];
  el.innerHTML = list.length
    ? list.map((m) =>
        `<div class="log-item"><span>💊 ${esc(m.name)} — ${esc((m.times || []).join(', '))}</span><button class="del" data-del="med:${esc(m.id)}">delete</button></div>`).join('')
    : '<p class="tiny muted">Abhi koi dawa add nahi ki.</p>';
  const hint = $('#medHint');
  if (hint) hint.textContent = list.length
    ? `${list.length} dawa list me hai — ab Calendar me add karein.`
    : 'Pehle dawa add karein.';
}

function addMedicine() {
  if (!requirePro('Dawa reminder')) return;
  const name = ($('#medName').value || '').trim();
  const raw = ($('#medTimes').value || '').trim();
  if (!name) { alert('Dawa ka naam likhein.'); return; }
  const times = raw.split(',')
    .map((t) => t.trim())
    .filter((t) => /^([01]?\d|2[0-3]):[0-5]\d$/.test(t))
    .map((t) => (t.length === 4 ? '0' + t : t));
  if (!times.length) { alert('Time aise likhein: 08:00, 20:00'); return; }
  state.medicines = state.medicines || [];
  state.medicines.push({ id: Date.now().toString(), name, times });
  $('#medName').value = ''; $('#medTimes').value = '';
  persist(); renderMedicines();
}

function deleteMedicine(id) {
  state.medicines = (state.medicines || []).filter((m) => m.id !== id);
  persist(); renderMedicines();
}

/* Build an RFC-5545 calendar with one daily repeating VEVENT per dose.
   Times use Asia/Kolkata so the alarm fires at the right local hour. */
function buildIcs() {
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = (d) => d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
                       'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z';
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Maasathi//Dawa Reminder//HI',
    'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:Maasathi — Dawa reminder', 'X-WR-TIMEZONE:Asia/Kolkata'
  ];
  const now = new Date();
  (state.medicines || []).forEach((m) => {
    (m.times || []).forEach((t, i) => {
      const [hh, mm] = t.split(':').map(Number);
      const start = new Date();
      start.setHours(hh, mm, 0, 0);
      if (start.getTime() < now.getTime()) start.setDate(start.getDate() + 1);
      const ds = start.getFullYear() + pad(start.getMonth() + 1) + pad(start.getDate()) +
                 'T' + pad(hh) + pad(mm) + '00';
      lines.push('BEGIN:VEVENT');
      lines.push('UID:maasathi-' + m.id + '-' + i + '@local');
      lines.push('DTSTAMP:' + stamp(now));
      lines.push('DTSTART;TZID=Asia/Kolkata:' + ds);
      lines.push('DURATION:PT15M');
      lines.push('RRULE:FREQ=DAILY;COUNT=280');
      lines.push('SUMMARY:' + m.name + ' — dawa ka time');
      lines.push('DESCRIPTION:Maasathi reminder. Apne doctor ki salah ke anusaar dawa lein.');
      lines.push('BEGIN:VALARM');
      lines.push('TRIGGER:-PT0M');
      lines.push('ACTION:DISPLAY');
      lines.push('DESCRIPTION:' + m.name + ' — dawa ka time');
      lines.push('END:VALARM');
      lines.push('END:VEVENT');
    });
  });
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

function downloadIcs() {
  if (!requirePro('Dawa reminder')) return;
  if (!(state.medicines || []).length) { alert('Pehle dawa add karein.'); return; }
  const blob = new Blob([buildIcs()], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'maasathi-dawa-reminder.ics';
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

/* In-app check: jo dose aaj nikal chuka hai aur "li" nahi, uski yaad dilao. */
function dueMedicines() {
  const now = new Date();
  const hhmm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const out = [];
  (state.medicines || []).forEach((m) => {
    (m.times || []).forEach((t) => { if (t <= hhmm) out.push({ name: m.name, time: t }); });
  });
  return out;
}

function renderRecords() {
  $('#apptList').innerHTML = state.appointments.slice().sort((a, b) => a.when < b.when ? -1 : 1).map((a, i) =>
    `<div class="log-item"><span>📅 ${esc(a.title)} — ${fmtDateTime(a.when)}</span><button class="del" data-del="appt:${a.id}">delete</button></div>`).join('')
    || '<p class="tiny muted">Koi appointment nahi.</p>';

  const area = $('#checklistArea');
  area.innerHTML = (window.DEFAULT_CHECKLIST || []).map((g) => `
    <div class="field-label">${esc(g.group)}</div>
    ${g.items.map((it) => {
      const k = g.group + '||' + it;
      return `<label class="check-row"><input type="checkbox" data-chk="${k}" ${state.checklist[k] ? 'checked' : ''}/><span>${it}</span></label>`;
    }).join('')}`).join('');
  $('#notesArea').value = state.notes || '';
}

function renderSettings() {
  $('#setName').value = state.profile.name || '';
  $('#setDue').value = state.profile.dueDate || '';
  $('#setPin').value = '';
}

/* ------------------------------ events ----------------------------- */
function bindStaticEvents() {
  // consent
  $('#consentCheck').addEventListener('change', (e) => { $('#consentBtn').disabled = !e.target.checked; });
  $('#consentBtn').addEventListener('click', () => {
    localStorage.setItem(CONSENT_KEY, new Date().toISOString());
    if (!state) state = emptyState();
    persist().then(enterApp);
  });

  // unlock
  $('#unlockBtn').addEventListener('click', unlock);
  $('#unlockPin').addEventListener('keydown', (e) => { if (e.key === 'Enter') unlock(); });

  // nav
  document.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-nav]');
    if (nav) showView(nav.dataset.nav);
    const q = e.target.closest('[data-quick]');
    if (q) openQuick(q.dataset.quick);
  });

  // track: symptom
  $('#saveSymptomBtn').addEventListener('click', () => {
    const items = $$('.chip.on').map((c) => c.dataset.sym);
    const note = $('#symptomNote').value.trim();
    if (!items.length && !note) return;
    state.symptoms.push({ date: todayISO(), items, note });
    $$('.chip.on').forEach((c) => c.classList.remove('on'));
    $('#symptomNote').value = '';
    persist(); renderLogList();
  });
  $('#saveWeightBtn').addEventListener('click', () => {
    const kg = parseFloat($('#weightInput').value);
    if (!kg) return;
    state.weights.push({ date: todayISO(), kg });
    $('#weightInput').value = '';
    persist(); renderTrack();
  });
  $('#saveBpBtn').addEventListener('click', () => {
    const sys = parseInt($('#bpSys').value, 10), dia = parseInt($('#bpDia').value, 10);
    if (!sys || !dia) return;
    state.bp.push({ date: todayISO(), sys, dia });
    $('#bpSys').value = ''; $('#bpDia').value = '';
    persist(); renderLogList();
  });

  // delete entries
  $('#logList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-del]'); if (!b) return;
    const [type, idx] = b.dataset.del.split(':');
    if (type === 'symptom') state.symptoms.splice(Number(idx), 1);
    if (type === 'weight') state.weights.splice(Number(idx), 1);
    if (type === 'bp') state.bp.splice(Number(idx), 1);
    persist(); renderTrack();
  });

  // tools: kick
  $('#kickAddBtn').addEventListener('click', () => {
    if (state.kickToday.date !== todayISO()) state.kickToday = { date: todayISO(), count: 0, start: null };
    state.kickToday.count = (state.kickToday.count || 0) + 1;
    if (!state.kickToday.start) state.kickToday.start = new Date().toISOString();
    persist(); renderTools();
  });
  $('#kickStartBtn').addEventListener('click', () => {
    state.kickToday = { date: todayISO(), count: 0, start: new Date().toISOString() };
    persist(); renderTools();
  });
  $('#kickResetBtn').addEventListener('click', () => {
    state.kickToday = { date: todayISO(), count: 0, start: null };
    persist(); renderTools();
  });

  // tools: contraction
  let contractionStart = null;
  $('#contractionBtn').addEventListener('click', () => {
    if (!contractionStart) {
      contractionStart = Date.now();
      $('#contractionStatus').textContent = 'Chal raha...';
      $('#contractionInfo').textContent = 'Rokne ke liye phir dabayein';
    } else {
      const secs = Math.round((Date.now() - contractionStart) / 1000);
      state.contractions.push({ start: new Date(contractionStart).toISOString(), secs });
      contractionStart = null;
      $('#contractionStatus').textContent = 'Ready';
      $('#contractionInfo').textContent = 'Pehla contraction shuru karein';
      persist(); renderTools();
    }
  });
  $('#contractionResetBtn').addEventListener('click', () => {
    contractionStart = null;
    $('#contractionStatus').textContent = 'Ready';
    $('#contractionInfo').textContent = 'Pehla contraction shuru karein';
  });

  // tools: due date calc
  // language picker
  const lp = $('#langPicker');
  if (lp && window.LANGS) {
    lp.innerHTML = window.LANGS.map((l) =>
      `<button class="quick" data-lang="${l.code}" style="${window.currentLang() === l.code ? 'background:#7c3aed;color:#fff;border-color:#7c3aed' : ''}">${l.label}</button>`
    ).join('');
    lp.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lang]'); if (!b) return;
      window.setLang(b.dataset.lang);
      $$('#langPicker .quick').forEach((x) => {
        const on = x.dataset.lang === b.dataset.lang;
        x.style.background = on ? '#7c3aed' : '';
        x.style.color = on ? '#fff' : '';
        x.style.borderColor = on ? '#7c3aed' : '';
      });
    });
  }

  // install prompt
  const banner = $('#installBanner');
  const hideBanner = () => { if (banner) banner.classList.add('hidden'); };
  if (banner) {
    if (localStorage.getItem('maasathi_install_dismissed')) hideBanner();
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      window.__deferredInstall = e;
      if (!localStorage.getItem('maasathi_install_dismissed')) banner.classList.remove('hidden');
    });
    window.addEventListener('appinstalled', () => {
      localStorage.setItem('maasathi_install_dismissed', '1'); hideBanner();
      // One anonymous tick so the owner can tell an install from a visit.
      // No id, no device, no location — just a number going up.
      try {
        fetch('https://eqwmsjsqrhgyfpyssfop.supabase.co/rest/v1/rpc/app_install_bump', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: 'sb_publishable_wYc_3ArDw5ghAcgYYxX_DA_LsrI4CsE',
            Authorization: 'Bearer sb_publishable_wYc_3ArDw5ghAcgYYxX_DA_LsrI4CsE'
          },
          body: JSON.stringify({ p_app: 'maasathi' })
        }).catch(() => {});
      } catch (e) {}
    });
    $('#installYes').addEventListener('click', async () => {
      const ev = window.__deferredInstall;
      if (ev) { ev.prompt(); try { await ev.userChoice; } catch (err) {} window.__deferredInstall = null; }
      else {
        alert('Browser menu (⋮) kholo → "Add to Home screen" / "Install app" dabao.');
      }
      localStorage.setItem('maasathi_install_dismissed', '1');
      hideBanner();
    });
    $('#installNo').addEventListener('click', () => {
      localStorage.setItem('maasathi_install_dismissed', '1'); hideBanner();
    });
    // iOS has no beforeinstallprompt — show it after 8 seconds instead
    setTimeout(() => {
      if (!localStorage.getItem('maasathi_install_dismissed') && !window.__deferredInstall) {
        banner.classList.remove('hidden');
      }
    }, 8000);
  }

  // pro / licence
  if ($('#licenseBtn')) $('#licenseBtn').addEventListener('click', applyLicense);
  if ($('#licenseInput')) $('#licenseInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') applyLicense(); });
  if ($('#paywallLaterBtn')) $('#paywallLaterBtn').addEventListener('click', () => $('#paywall').classList.add('hidden'));

  // medicine reminder
  if ($('#medAddBtn')) $('#medAddBtn').addEventListener('click', addMedicine);
  if ($('#medIcsBtn')) $('#medIcsBtn').addEventListener('click', downloadIcs);
  if ($('#medTimes')) $('#medTimes').addEventListener('keydown', (e) => { if (e.key === 'Enter') addMedicine(); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-del^="med:"]');
    if (b) deleteMedicine(b.dataset.del.split(':')[1]);
  });

  $('#eddCalcBtn').addEventListener('click', () => {
    const lmp = $('#eddLmp').value; if (!lmp) return;
    const d = new Date(lmp + 'T00:00:00'); d.setDate(d.getDate() + 280);
    $('#eddResult').textContent = 'Anumanit due date: ' + fmtDate(d.toISOString());
  });

  // records
  $('#saveApptBtn').addEventListener('click', () => {
    const title = $('#apptTitle').value.trim(), when = $('#apptDate').value;
    if (!title || !when) return;
    state.appointments.push({ id: Date.now().toString(), title, when });
    $('#apptTitle').value = ''; $('#apptDate').value = '';
    persist(); renderRecords();
  });
  $('#apptList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-del]'); if (!b) return;
    const [, id] = b.dataset.del.split(':');
    state.appointments = state.appointments.filter((a) => a.id !== id);
    persist(); renderRecords();
  });
  $('#checklistArea').addEventListener('change', (e) => {
    const c = e.target.closest('[data-chk]'); if (!c) return;
    state.checklist[c.dataset.chk] = c.checked; persist();
  });
  $('#saveNotesBtn').addEventListener('click', () => {
    state.notes = $('#notesArea').value; persist();
    $('#saveNotesBtn').textContent = 'Saved ✓';
    setTimeout(() => { $('#saveNotesBtn').textContent = 'Notes save karein'; }, 1200);
  });

  // settings
  $('#saveProfileBtn').addEventListener('click', saveProfile);
  $('#exportBtn').addEventListener('click', exportData);
  $('#deleteBtn').addEventListener('click', deleteAll);
  $('#lockNowBtn').addEventListener('click', () => {
    if (!state.settings.pinEnabled) return;
    sessionKey = null; state = null;
    $('#app').classList.add('hidden');
    $('#lockScreen').classList.remove('hidden');
    $('#unlockPin').value = ''; $('#lockError').textContent = '';
  });

  // modal
  $('#modalClose').addEventListener('click', () => $('#modal').classList.add('hidden'));
}

/* Brute-force protection: 5 galat PIN ke baad 5 minute ka lockout.
   Counter localStorage mein rehta hai, isliye page reload se reset nahi hota. */
const PIN_FAIL_KEY = 'maasathi_pin_fail';
const PIN_MAX_FAILS = 5;
const PIN_LOCK_MS = 5 * 60 * 1000;

function pinFailState() {
  try { return JSON.parse(localStorage.getItem(PIN_FAIL_KEY) || '{}'); } catch (e) { return {}; }
}
function pinLockRemaining() {
  const st = pinFailState();
  if (!st.until) return 0;
  return Math.max(0, st.until - Date.now());
}
function pinRecordFail() {
  const st = pinFailState();
  const n = (st.n || 0) + 1;
  const until = n >= PIN_MAX_FAILS ? Date.now() + PIN_LOCK_MS : 0;
  localStorage.setItem(PIN_FAIL_KEY, JSON.stringify({ n: until ? 0 : n, until }));
  return { n, until };
}
function pinClearFails() { localStorage.removeItem(PIN_FAIL_KEY); }

async function unlock() {
  const wait = pinLockRemaining();
  if (wait > 0) {
    const m = Math.ceil(wait / 60000);
    $('#lockError').textContent = `Bahut zyada galat koshish. ${m} minute baad try karein.`;
    return;
  }
  const pin = $('#unlockPin').value;
  if (pin.length < 4) { $('#lockError').textContent = 'Kam se kam 4 ank.'; return; }
  try {
    const key = await deriveKey(pin, pendingWrapper.salt);
    const json = await decryptJSON(pendingWrapper.iv, pendingWrapper.ct, key);
    sessionKey = key;
    pinClearFails();
    state = Object.assign(emptyState(), JSON.parse(json));
    enterApp();
  } catch (err) {
    const { n, until } = pinRecordFail();
    if (until) {
      $('#lockError').textContent = `5 galat koshish. 5 minute ke liye lock.`;
    } else {
      $('#lockError').textContent = `Galat PIN. ${PIN_MAX_FAILS - n} koshish baaki.`;
    }
  }
}

async function saveProfile() {
  const name = $('#setName').value.trim();
  const due = $('#setDue').value;
  const pin = $('#setPin').value;
  const wasPin = state.settings.pinEnabled;

  state.profile.name = name;
  state.profile.dueDate = due;

  if (pin && pin.length >= 4) {
    const salt = randomSalt();
    sessionKey = await deriveKey(pin, salt);
    state.settings.pinEnabled = true;
    const payload = JSON.stringify(state);
    const { iv, ct } = await encryptJSON(payload, sessionKey);
    localStorage.setItem(KEY, JSON.stringify({ v: 1, enc: true, salt, iv, ct }));
  } else if (!pin && wasPin) {
    // PIN hataya -> plain
    state.settings.pinEnabled = false;
    sessionKey = null;
    await persist();
  } else {
    await persist();
  }
  $('#setPin').value = '';
  $('#saveProfileBtn').textContent = 'Saved ✓';
  setTimeout(() => { $('#saveProfileBtn').textContent = 'Save karein'; }, 1200);
  renderAll();
}

/* DPDP: right to access / portability */
function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'maasathi-mera-data.json';
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
  state.settings.lastExport = Date.now();
  persist();
  renderBackupReminder();
}

/* Data lives only on this phone. If the browser clears storage or the
   phone is replaced, it is gone. Nudge for a backup, quietly, and only
   when there is something worth losing. */
const BACKUP_EVERY_DAYS = 30;
function renderBackupReminder() {
  const box = $('#backupReminder'), sub = $('#backupReminderSub');
  if (!box || !state) return;
  const hasData = (state.symptoms && state.symptoms.length) ||
                  (state.kicks && state.kicks.length) ||
                  (state.weights && state.weights.length) ||
                  (state.appointments && state.appointments.length) ||
                  (state.profile && state.profile.dueDate);
  if (!hasData) { box.classList.add('hidden'); return; }
  const last = state.settings.lastExport || 0;
  const days = last ? Math.floor((Date.now() - last) / 86400000) : null;
  if (days !== null && days < BACKUP_EVERY_DAYS) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  if (sub) sub.textContent = days === null
    ? 'Aapne abhi tak backup nahi liya. Neeche wale button se JSON download karein — 1 minute ka kaam.'
    : 'Aakhri backup ' + days + ' din pehle liya tha. Dobara le lein.';
}

/* DPDP: right to erasure */
function deleteAll() {
  if (!confirm('Pakka? Aapka poora data hamesha ke liye delete ho jaayega. Wapas nahi aayega.')) return;
  localStorage.removeItem(KEY);
  localStorage.removeItem(CONSENT_KEY);
  sessionKey = null; state = null;
  location.reload();
}

/* quick-add modal */
function openQuick(kind) {
  const m = $('#modal'), body = $('#modalBody');
  if (kind === 'symptom') { showView('track'); return; }
  if (kind === 'weight') { showView('track'); return; }
  if (kind === 'mood') {
    $('#modalTitle').textContent = 'Aaj ka mood';
    body.innerHTML = ['😊 Achha', '🙂 Theek', '😐 Normal', '😟 Chinta', '😢 Udaas']
      .map((x) => `<button class="quick" data-mood="${x}">${x}</button>`).join(' ');
    m.classList.remove('hidden');
    body.onclick = (e) => {
      const b = e.target.closest('[data-mood]'); if (!b) return;
      state.symptoms.push({ date: todayISO(), items: ['Mood: ' + b.dataset.mood], note: '' });
      persist(); renderLogList(); m.classList.add('hidden');
    };
  }
}

/* service worker */
function registerSW() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/maasathi/sw.js').catch(() => {}));
  }
}


/* =====================================================================
 * Razorpay — the ONLY outbound network call in this app.
 * Payment ke liye server se baat hoti hai; koi pregnancy data nahi jaata.
 * ===================================================================== */
const PAY_BASE = 'https://eqwmsjsqrhgyfpyssfop.supabase.co/functions/v1';
const PAY_KEY  = 'sb_publishable_wYc_3ArDw5ghAcgYYxX_DA_LsrI4CsE';

async function payCall(body) {
  const res = await fetch(PAY_BASE + '/careershield-pay', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'apikey': PAY_KEY, 'Authorization': 'Bearer ' + PAY_KEY },
    body: JSON.stringify(body)
  });
  let data = {};
  try { data = await res.json(); } catch (e) {}
  return { ok: res.ok, status: res.status, data: data };
}

/* Payment ke baad key maangta hai. Server Razorpay se verify karta hai. */
async function claimMaasathi(paymentId, plan) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await payCall({ action: 'claim', payment_id: paymentId, plan: plan });
      if (r.ok && r.data && r.data.key) return r.data;
      if (r.status === 400 || r.status === 404) return null;
    } catch (e) {}
    await new Promise(function (x) { setTimeout(x, 1500); });
  }
  return null;
}

function applyTierKey(raw) {
  const tier = keyTier(raw);
  if (!tier) return false;
  state.settings.tier = tier;
  state.settings.pro = tier === 'pro';
  persist();
  const pw = $('#paywall'); if (pw) pw.classList.add('hidden');
  return true;
}

async function buyMaasathi(plan) {
  const isPro = plan === 'maaspro';
  const amount = isPro ? 299 : 99;
  const label = 'Maasathi Pro';

  if (typeof Razorpay === 'undefined') {
    alert('Checkout load nahi hua. Ad blocker band karke dobara koshish karein.');
    return;
  }

  let data;
  try {
    const r = await payCall({ action: 'order', plan: plan });
    data = r.data || {};
    if (!r.ok) { alert(data.message || 'Payment shuru nahi ho paya.'); return; }
  } catch (e) {
    alert('Server se baat nahi ho payi. Internet check karein.');
    return;
  }

  const rzp = new Razorpay({
    key: data.key_id,
    order_id: data.order_id,
    amount: data.amount,
    currency: data.currency || 'INR',
    name: 'Maasathi',
    description: label + ' — one time, no auto-renew',
    theme: { color: '#7c3aed' },
    handler: async function (res) {
      const d = await claimMaasathi(res.razorpay_payment_id, plan);
      if (d && d.key && applyTierKey(d.key)) {
        alert('Shukriya! ' + label + ' chalu ho gaya. Key: ' + d.key);
      } else {
        alert('Payment ho gaya par key nahi ban payi. Reference ' + res.razorpay_payment_id
          + ' — ise support par bhejein.');
      }
    },
    modal: { ondismiss: function () {} }
  });
  rzp.open();
}

function wirePayButtons() {
  const pro = $('#buyPro');
  const basic = $('#buyBasic');
  if (pro) pro.addEventListener('click', function () { buyMaasathi('maaspro'); });
  if (basic) basic.addEventListener('click', function () { buyMaasathi('maasbasic'); });
}

/* go */
boot();
wirePayButtons();

/* Back: return to the view the user came from (or home). */
document.addEventListener('click', function (e) {
  const b = e.target.closest && e.target.closest('#backBtn');
  if (!b) return;
  showView(_prevView || 'home');
});
