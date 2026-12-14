/* v99 — QR IN/OUT prominent + OUT Scan button beside every IN student.
   Owner 2026-12-14: IN done but no OUT option visible; separate IN/OUT
   options; OUT scan option beside the name of each student who did IN;
   scan still problematic — debug carefully.
   Diagnosis: v84 list was a plain table (no per-student action), mode
   buttons sat small above the input and were easy to miss / lost on
   re-render, and after IN scan nothing pointed to OUT. v99 fixes UI +
   adds target-student OUT scan, direct Mark OUT fallback, mismatch
   guard, and a visible scan-debug line. v84/v86/v97 logic preserved. */
(function () {
  function t12(t) {
    if (window.AEH && AEH.time12) { try { return AEH.time12(t); } catch (e) {} }
    var m = String(t || '').match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);
    if (!m) return t || '—';
    var h = +m[1], ap = h >= 12 ? 'PM' : 'AM', h12 = h % 12 || 12;
    return h12 + ':' + m[2] + (m[3] ? ':' + m[3] : '') + ' ' + ap;
  }
  function ready() {
    if (!window.AEH || AEH._v99) return;
    if (!AEH.qrScan || !AEH.db) return; /* wait for v84 */
    AEH._v99 = true;
    AEH._qrTarget = null; /* {id,name,adm} student chosen for OUT scan */
    AEH._qr99Last = '';

    function $(id) { return document.getElementById(id); }
    function rowsToday() {
      return AEH.db.attendance.filter(function (a) {
        return a.date === AEH.today() && (a.source === 'QR' || a.inTime || a.outTime);
      }).sort(function (a, b) {
        return String(b.outTime || b.inTime || b.time || '')
          .localeCompare(String(a.outTime || a.inTime || a.time || ''));
      });
    }
    function studentOf(a) {
      return AEH.db.students.find(function (x) { return x.id === a.studentId; }) || {};
    }

    /* ----- prominent IN / OUT bar, re-injected if re-render removes it ----- */
    function injectBar() {
      var input = $('qrInput'); if (!input) return;
      var card = input.closest ? input.closest('.card') : null; if (!card) return;
      if ($('qr99Bar')) { syncBar(); return; }
      var bar = document.createElement('div');
      bar.id = 'qr99Bar'; bar.className = 'qr99-bar';
      bar.innerHTML =
        '<div class="qr99-bar-title">QR Attendance — first IN, then OUT</div>' +
        '<div class="qr99-modes">' +
        '<button type="button" id="qr99InBtn" onclick="AEH.qr99SetMode(\'IN\')">🟢 IN Scan<span id="qr99InCount"></span></button>' +
        '<button type="button" id="qr99OutBtn" onclick="AEH.qr99SetMode(\'OUT\')">🔴 OUT Scan<span id="qr99OutCount"></span></button>' +
        '</div>' +
        '<div id="qr99Target" class="qr99-target" style="display:none"></div>' +
        '<div id="qr99Debug" class="qr99-debug"></div>';
      card.insertBefore(bar, card.firstChild);
      syncBar(); debugLine('Ready. Choose IN Scan or OUT Scan, then scan the printed QR.');
    }
    function syncBar() {
      var mode = AEH._qrMode || 'IN', rows = [];
      try { rows = rowsToday(); } catch (e) {}
      var inDone = rows.filter(function (a) { return a.inTime || a.time; }).length;
      var outPending = rows.filter(function (a) { return (a.inTime || a.time) && !a.outTime; }).length;
      var ib = $('qr99InBtn'), ob = $('qr99OutBtn');
      if (ib) ib.className = mode === 'IN' ? 'qr99-on-in' : '';
      if (ob) ob.className = mode === 'OUT' ? 'qr99-on-out' : '';
      var ic = $('qr99InCount'), oc = $('qr99OutCount');
      if (ic) ic.textContent = inDone ? ' · ' + inDone + ' IN done' : '';
      if (oc) oc.textContent = outPending ? ' · ' + outPending + ' waiting OUT' : '';
      var tg = $('qr99Target');
      if (tg) {
        if (AEH._qrTarget) {
          tg.style.display = 'block';
          tg.innerHTML = '🔴 Now scan QR for OUT: <b>' + AEH.esc(AEH._qrTarget.name) +
            '</b> (' + AEH.esc(AEH._qrTarget.adm || '') + ') ' +
            '<button type="button" class="btn sm outline" onclick="AEH.qr99ClearTarget()">Cancel</button>';
        } else tg.style.display = 'none';
      }
    }
    function debugLine(msg) {
      AEH._qr99Last = msg;
      var d = $('qr99Debug'); if (d) d.textContent = 'Scan status: ' + msg;
    }
    AEH.qr99SetMode = function (m) {
      if (m === 'IN') AEH._qrTarget = null;
      if (AEH.qrSetMode) AEH.qrSetMode(m); else AEH._qrMode = m;
      syncBar();
      debugLine(m === 'IN' ? 'IN mode — scan student QR to mark IN time.'
                           : 'OUT mode — scan QR of a student who already did IN, or tap OUT Scan beside their name below.');
      var cam = $('qrCamBtn');
      if (cam && !AEH._qrStream) { try { cam.scrollIntoView({ block: 'center' }); } catch (e) {} }
    };
    AEH.qr99ClearTarget = function () { AEH._qrTarget = null; syncBar(); };

    /* ----- OUT Scan beside the student's name ----- */
    AEH.qr99OutScan = function (studentId) {
      var s = AEH.db.students.find(function (x) { return x.id === studentId; });
      if (!s) return;
      AEH._qrTarget = { id: s.id, name: s.name || '', adm: s.admissionNo || s.id };
      if (AEH.qrSetMode) AEH.qrSetMode('OUT'); else AEH._qrMode = 'OUT';
      syncBar();
      debugLine('OUT mode for ' + (s.name || '') + ' — hold their printed QR in front of the camera now.');
      var cam = $('qrCamBtn'), input = $('qrInput');
      if (cam && !AEH._qrStream) {
        try { cam.scrollIntoView({ block: 'center' }); } catch (e) {}
        /* start camera for them if the button is the start control */
        try { cam.click(); } catch (e) {}
      } else if (input) { try { input.focus(); } catch (e) {} }
      var bar = $('qr99Bar');
      if (bar) { try { bar.scrollIntoView({ block: 'start' }); } catch (e) {} }
    };
    /* direct OUT fallback if the card will not scan at all */
    AEH.qr99MarkOut = function (studentId) {
      var s = AEH.db.students.find(function (x) { return x.id === studentId; });
      if (!s) return;
      AEH._qrTarget = null;
      if (AEH.qrSetMode) AEH.qrSetMode('OUT'); else AEH._qrMode = 'OUT';
      AEH.qrScan(s.admissionNo || s.id);
    };

    /* ----- list: card per student, OUT button beside name ----- */
    AEH.qrRefreshList = function () {
      var box = $('qrList'); if (!box) { syncBar(); return; }
      var rows = rowsToday();
      var pending = rows.filter(function (a) { return (a.inTime || a.time) && !a.outTime; });
      var head = '<div class="qr99-list-head">' + rows.length + ' students today · ' +
        pending.length + ' waiting for OUT · ' +
        rows.filter(function (a) { return a.outTime; }).length + ' OUT done</div>';
      if (!rows.length) {
        box.innerHTML = head + '<div class="muted-s">No scans yet today. Tap 🟢 IN Scan above and scan a student QR.</div>';
        syncBar(); return;
      }
      box.innerHTML = head + rows.slice(0, 80).map(function (a) {
        var s = studentOf(a);
        var name = a.name || s.name || '', adm = a.admissionNo || s.admissionNo || s.id || '';
        var cls = a.cls || s.cls || '', sec = a.section || s.section || '';
        var inT = a.inTime || a.time || '', outT = a.outTime || '';
        var action = outT
          ? '<span class="qr99-done">✅ OUT ' + AEH.esc(t12(outT)) + '</span>'
          : '<button type="button" class="qr99-out-btn" onclick="AEH.qr99OutScan(\'' +
            AEH.esc(String(a.studentId)).replace(/'/g, "\\'") + '\')">🔴 OUT Scan</button>' +
            '<button type="button" class="qr99-mark-btn" onclick="AEH.qr99MarkOut(\'' +
            AEH.esc(String(a.studentId)).replace(/'/g, "\\'") + '\')">Mark OUT now</button>';
        return '<div class="qr99-row' + (outT ? ' is-out' : ' is-in') + '">' +
          '<div class="qr99-who"><b>' + AEH.esc(name) + '</b>' +
          '<span>' + AEH.esc(adm) + (cls ? ' · Class ' + AEH.esc(cls) : '') +
          (sec ? ' · Sec ' + AEH.esc(sec) : '') + '</span>' +
          '<span class="qr99-times">IN ' + AEH.esc(t12(inT)) +
          (outT ? ' &nbsp;→&nbsp; OUT ' + AEH.esc(t12(outT)) : ' &nbsp;→&nbsp; OUT pending') +
          (a.status === 'Late' ? ' · Late' : '') + '</span></div>' +
          '<div class="qr99-action">' + action + '</div></div>';
      }).join('');
      syncBar();
    };

    /* ----- wrap qrScan: target mismatch guard + debug + refresh ----- */
    if (!AEH._qr99ScanWrapped) {
      AEH._qr99ScanWrapped = true;
      var origScan = AEH.qrScan;
      AEH.qrScan = function (text) {
        var raw = String(text || '').trim();
        if (!raw) return false;
        var s = null;
        try { s = AEH.qrFind ? AEH.qrFind(raw) : null; } catch (e) {}
        if (AEH._qrMode === 'OUT' && AEH._qrTarget && s && s.id !== AEH._qrTarget.id) {
          var out = $('qrResult');
          if (out) out.innerHTML = '<div class="demo-note" style="background:#FFF4E5;color:#8A5A00">' +
            '⚠ This QR is <b>' + AEH.esc(s.name || '') + '</b>, but OUT scan was started for <b>' +
            AEH.esc(AEH._qrTarget.name) + '</b>. Nothing marked. Scan ' +
            AEH.esc(AEH._qrTarget.name) + '’s QR, or Cancel above and tap OUT Scan beside ' +
            AEH.esc(s.name || '') + '.</div>';
          if (AEH.beep) AEH.beep(false);
          debugLine('Wrong QR for chosen student — nothing marked.');
          return false;
        }
        var modeBefore = AEH._qrMode || 'IN';
        var ok = origScan.call(AEH, text);
        if (!s) debugLine('QR read (“' + raw.slice(0, 40) + '”) but no student matched. Check the card belongs to a current student.');
        else if (ok && modeBefore === 'IN') debugLine('IN marked for ' + (s.name || '') + ' at ' + t12(AEH.nowTimeIST ? AEH.nowTimeIST() : '') + '. OUT button is beside their name in the list below.');
        else if (ok && modeBefore === 'OUT') { debugLine('OUT marked for ' + (s.name || '') + '.'); AEH._qrTarget = null; }
        else debugLine('Scan received for ' + (s.name || '') + ' — see message above (already marked, or IN needed first).');
        try { AEH.qrRefreshList(); } catch (e) {}
        syncBar();
        return ok;
      };
    }
    /* keep bar in sync when old v84 buttons used */
    if (AEH.qrSetMode && !AEH._qr99ModeWrapped) {
      AEH._qr99ModeWrapped = true;
      var origMode = AEH.qrSetMode;
      AEH.qrSetMode = function (m) { origMode.call(AEH, m); syncBar(); };
    }

    injectBar();
    try { AEH.qrRefreshList(); } catch (e) {}
    if (typeof MutationObserver !== 'undefined' && document.body) {
      new MutationObserver(function () {
        if ($('qrInput') && !$('qr99Bar')) injectBar();
      }).observe(document.body, { childList: true, subtree: true });
    }
    AEH._qr99 = { rowsToday: rowsToday, syncBar: syncBar, t12: t12 };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
  setInterval(ready, 1000);
})();
