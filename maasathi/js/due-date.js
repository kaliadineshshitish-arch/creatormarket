/* Due date calculator — standalone page.
   Kept in its own file rather than inline so the page can carry the
   same script-src 'self' policy as the rest of the app later on.

   Rule: LMP + 280 days (Naegele). Everything is computed in the
   browser; nothing is sent anywhere. */

(function () {
  'use strict';

  var DAY = 86400000;

  function fmt(d) {
    return d.toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
  }

  function weeksBetween(a, b) {
    return Math.floor((b - a) / (7 * DAY));
  }

  function render(iso) {
    var out = document.getElementById('eddResult');
    if (!out) return;

    if (!iso) {
      out.textContent = 'Pehle apni last period ka pehla din chunein.';
      return;
    }

    var lmp = new Date(iso + 'T00:00:00');
    if (isNaN(lmp.getTime())) {
      out.textContent = 'Date samajh nahi aayi. Dobara chunein.';
      return;
    }

    var due = new Date(lmp.getTime() + 280 * DAY);
    var now = new Date();
    var weeks = weeksBetween(lmp, now);

    var parts = ['<b>Anumanit due date: ' + fmt(due) + '</b>'];

    if (weeks < 0) {
      parts.push('Yeh date aage ki hai — LMP ka pehla din aaj se pehle hona chahiye.');
    } else if (weeks > 45) {
      parts.push('Yeh date 45 hafte se zyada purani hai. LMP dobara check karein.');
    } else {
      parts.push('Aaj aap lagbhag <b>' + weeks + ' hafte</b> ki pregnant hain.');
      if (weeks <= 13) parts.push('Pehla trimester (1–13 hafte).');
      else if (weeks <= 27) parts.push('Doosra trimester (14–27 hafte).');
      else parts.push('Teesra trimester (28 hafte ke baad).');

      if (weeks < 37) {
        var left = 37 - weeks;
        parts.push('Full term tak lagbhag <b>' + left + ' hafte</b> baaki.');
      } else if (weeks <= 42) {
        parts.push('Aap full term window me hain (37–42 hafte).');
      } else {
        parts.push('42 hafte se aage — doctor se turant milein.');
      }
    }

    parts.push('<span style="font-size:.8rem;color:#6b6383">Sirf anumaan. Pehle scan ke baad doctor date badal sakte hain.</span>');

    out.innerHTML = parts.join('<br>');
  }

  function init() {
    var input = document.getElementById('eddLmp');
    var btn = document.getElementById('eddCalcBtn');
    if (!input || !btn) return;

    // A due date cannot be in the future for LMP.
    input.max = new Date().toISOString().slice(0, 10);

    btn.addEventListener('click', function () { render(input.value); });
    input.addEventListener('change', function () { if (input.value) render(input.value); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
