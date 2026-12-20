/* State-wise maternity benefit — data for the /mamata-card page.
   Every amount below was taken from an official source on 12 Dec 2026.
   The national PMMVY figures come from wcd.gov.in; the state notes come
   from that state's own department page. Nothing here is written from
   memory, and where a state's top-up could not be confirmed on an
   official page, the panel says so instead of quoting a number. */

(function () {
  'use strict';

  var NATIONAL = {
    title: 'Har rajya me — PMMVY',
    rows: [
      ['Pehla bachcha', '₹5,000'],
      ['Dusra bachcha, agar ladki ho', '₹6,000']
    ],
    detail: 'Pehla bachcha: ₹3,000 pregnancy register hone par (aur 6 mahine ke andar kam se kam ek ANC), phir ₹2,000 bachche ke janm register hone aur 14 hafte ka teeka lagne par. Dusra bachcha ladki ho to ₹6,000 ek saath.',
    source: 'wcd.gov.in — Ministry of Women and Child Development'
  };

  var STATES = {
    pb: {
      name: 'Punjab',
      amount: '₹5,000 pehle bachche par · ₹6,000 dusre par agar ladki ho',
      rows: [
        ['Pehla bachcha', '₹5,000 — ₹3,000 + ₹2,000'],
        ['Dusra bachcha (ladki)', '₹6,000 ek saath'],
        ['Delivery par alag', 'JSSK — government hospital me free']
      ],
      where: 'Anganwadi worker se form bharein. Block level par CDPO ke paas jayein.',
      docs: 'MCP card, Aadhaar card, bank account number.',
      help: 'Helpline 0172-2608746 · dsswcd@punjab.gov.in',
      source: 'sswcd.punjab.gov.in — Department of Social Security and Women & Child Development, Punjab'
    },
    hr: {
      name: 'Haryana',
      amount: '₹5,000 pehle bachche par · ₹5,000 dusre par agar ladka ho',
      rows: [
        ['Pehla bachcha', '₹5,000 — PMMVY'],
        ['Dusra bachcha (ladka)', '₹5,000 — Mukhya Mantri Matritav Sahayta Yojana'],
        ['Dusra bachcha (ladki)', '₹6,000 — PMMVY']
      ],
      where: 'Anganwadi centre ya health facility me form jama karein. Online: pmmvy.wcd.gov.in',
      docs: 'MCP card, Aadhaar card, bank account.',
      help: 'Helpline 0172-3968400 · saral.haryana@gov.in',
      source: 'wcdhry.gov.in — Women and Child Development Department, Haryana',
      note: 'Mukhya Mantri Matritav Sahayta Yojana 8 March 2022 ke baad paida hue dusre bachche par lagta hai, aur usme alag eligibility shartein hain — Anganwadi se check karein.'
    },
    up: {
      name: 'Uttar Pradesh',
      amount: '₹5,000 pehle bachche par · ₹6,000 dusre par agar ladki ho',
      rows: [
        ['Pehla bachcha', '₹5,000 — PMMVY'],
        ['Dusra bachcha (ladki)', '₹6,000 — PMMVY'],
        ['Delivery par alag', 'JSSK — government hospital me free']
      ],
      where: 'Anganwadi worker ya ASHA se form bharein. Online: pmmvy.wcd.gov.in',
      docs: 'MCP card, Aadhaar card, bank account.',
      help: 'Apne Anganwadi worker ya block CDPO se poochhein.',
      source: 'wcd.gov.in — PMMVY is implemented through the Women & Child Development department in UP',
      note: 'UP ki koi alag top-up scheme hum official page par confirm nahi kar paye. Agar aapke zile me alag sahayata milti hai to Anganwadi worker batayenge.'
    },
    br: {
      name: 'Bihar',
      amount: '₹5,000 pehle bachche par · delivery par ₹1,400 alag',
      rows: [
        ['Pehla bachcha', '₹5,000 — PMMVY'],
        ['Dusra bachcha (ladki)', '₹6,000 — PMMVY'],
        ['Institutional delivery', '₹1,400 gaon me · ₹1,000 shehar me — JSY']
      ],
      where: 'Anganwadi worker ya ASHA se form bharein. JSY ka paisa delivery ke baad hospital se milta hai.',
      docs: 'MCP card, Aadhaar card, bank account.',
      help: 'Apne Anganwadi worker, ASHA worker ya PHC se poochhein.',
      source: 'shs.bihar.gov.in — State Health Society, Bihar (JSY rates) · wcd.gov.in (PMMVY)',
      note: 'JSY ke ₹1,400 / ₹1,000 sirf government ya recognised hospital me delivery par milte hain.'
    },
    wb: {
      name: 'West Bengal',
      amount: '₹5,000 pehle bachche par · rajya ki alag sahayata bhi',
      rows: [
        ['Pehla bachcha', '₹5,000 — PMMVY'],
        ['Dusra bachcha (ladki)', '₹6,000 — PMMVY'],
        ['Rajya ki top-up', 'West Bengal alag sahayata deta hai — rakam confirm karein']
      ],
      where: 'West Bengal me PMMVY Health Department chalata hai (baaki rajyon me WCD). Sub-centre, ASHA ya block health office se poochhein.',
      docs: 'MCP card, Aadhaar card, bank account.',
      help: 'Apne sub-centre, ASHA worker ya block health office se poochhein.',
      source: 'wcd.gov.in — PMMVY is implemented through the Health department in West Bengal',
      note: 'West Bengal ne apni alag maternity sahayata announce ki hai, par hum uski rakam official portal par confirm nahi kar paye — isliye yahan number nahi likha. Sub-centre par poochh lein.'
    }
  };

  function panel(key) {
    if (!key) {
      return '<p class="tiny muted" style="background:#faf9ff;border:1px dashed #d8d2ee;border-radius:12px;padding:14px">Rajya chunne par yahan us rajya ki jaankari dikhegi.</p>';
    }
    var s = STATES[key];
    if (!s) return '';

    var rows = s.rows.map(function (r) {
      return '<tr><td style="padding:7px 0;border-bottom:1px solid #ece7f6">' + r[0] +
             '</td><td style="padding:7px 0;border-bottom:1px solid #ece7f6;text-align:right;font-weight:600">' + r[1] + '</td></tr>';
    }).join('');

    return '<div class="box" style="background:#fff;border:1px solid #e2dbff;border-radius:14px;padding:16px">' +
      '<h3 style="margin:0 0 4px;font-size:1.02rem">' + s.name + '</h3>' +
      '<p style="margin:0 0 12px;font-weight:600;color:#7c3aed;font-size:.9rem">' + s.amount + '</p>' +
      '<table style="width:100%;border-collapse:collapse;font-size:.86rem;margin-bottom:14px">' + rows + '</table>' +
      '<p style="margin:0 0 8px;font-size:.9rem"><b>Kahan apply karein:</b> ' + s.where + '</p>' +
      '<p style="margin:0 0 8px;font-size:.9rem"><b>Documents:</b> ' + s.docs + '</p>' +
      '<p style="margin:0 0 8px;font-size:.9rem"><b>Madad:</b> ' + s.help + '</p>' +
      (s.note ? '<p style="margin:0 0 8px;font-size:.88rem;background:#fff7ed;border-radius:10px;padding:10px 12px;color:#7c2d12">' + s.note + '</p>' : '') +
      '<p class="tiny muted" style="margin:10px 0 0;font-size:.75rem">Source: ' + s.source + ' · checked 12 December 2026</p>' +
      '</div>';
  }

  function init() {
    var pick = document.getElementById('statePick');
    var out = document.getElementById('stateOut');
    if (!pick || !out) return;

    out.innerHTML = panel('');
    pick.addEventListener('change', function () {
      out.innerHTML = panel(pick.value);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
