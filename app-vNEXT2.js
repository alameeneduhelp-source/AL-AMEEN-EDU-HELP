/* AL AMEEN EDU HELP — login class picker (deploy as next app-vNNN.js, LAST script)
   Problem: 6 test students "Alamin Student" Classes V-X share mobile 9062340275
   + DOB 01012027. Original doLogin uses cand.find(...) = first match only, so
   only one class could ever be reached.
   Fix: wrap AEH.doLogin. Student role only. Recompute candidates exactly like
   original (mobile in mobile/parentMobile/guardianMobile, or name/admissionNo;
   DOB DDMMYYYY / DDMMYY / custom password via AuthService), incl. cloud refresh.
   >1 distinct match -> class picker; chosen student logs in via the same
   success path as original. <=1 match / admin / staff -> original unchanged. */
(function () {
  'use strict';
  if (window.__AEH_LOGIN_PICKER__) return;
  window.__AEH_LOGIN_PICKER__ = true;

  var ROMAN = { I:1, II:2, III:3, IV:4, V:5, VI:6, VII:7, VIII:8, IX:9, X:10, XI:11, XII:12 };
  function classNum(cls) {
    var s = String(cls == null ? '' : cls).toUpperCase().replace(/CLASS/g, '').trim();
    if (ROMAN[s]) return ROMAN[s];
    var n = parseInt(s.replace(/\D/g, ''), 10);
    return isNaN(n) ? 99 : n;
  }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
    });
  }

  function install() {
    var AEH = window.AEH;
    if (!AEH || typeof AEH.doLogin !== 'function') return false;
    if (AEH.__loginPickerWrapped) return true;
    AEH.__loginPickerWrapped = true;
    var origDoLogin = AEH.doLogin;

    function loginAs(stu, form) {
      var ix = (AEH.db.students || []).findIndex(function (x) { return String(x.id) === String(stu.id); });
      if (ix >= 0) AEH.db.students[ix] = Object.assign({}, AEH.db.students[ix], stu);
      else (AEH.db.students = AEH.db.students || []).push(stu);
      AEH.db.session = { role: 'student', id: stu.id };
      try { if (form && form.studentP) form.studentP.value = ''; } catch (_) {}
      try { AEH.saveDB(); } catch (_) {}
      try { AEH.closeModal('modalLogin'); } catch (_) {}
      AEH.enterStudent(stu);
      return false;
    }

    function showPicker(matches, form) {
      var old = document.getElementById('aehClassPicker');
      if (old) old.remove();
      var wrap = document.createElement('div');
      wrap.id = 'aehClassPicker';
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-label', 'Choose your class');
      wrap.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(4,18,38,.72);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box';
      var btns = matches.map(function (s, i) {
        return '<button type="button" data-pick="' + i + '" style="display:block;width:100%;min-height:56px;margin:8px 0;border:0;border-radius:12px;background:#0b3d91;color:#fff;font-size:18px;font-weight:700;cursor:pointer">'
          + 'Class ' + esc(String(s.cls || '').replace(/^class\s*/i, '')) + ' — ' + esc(s.name || '')
          + (s.admissionNo ? '<span style="display:block;font-size:12px;font-weight:400;opacity:.85">' + esc(s.admissionNo) + '</span>' : '')
          + '</button>';
      }).join('');
      wrap.innerHTML = '<div style="background:#fff;color:#10233f;border-radius:16px;max-width:420px;width:100%;max-height:90vh;overflow:auto;padding:20px;box-sizing:border-box">'
        + '<h3 style="margin:0 0 6px;font-size:20px">Choose your class</h3>'
        + '<p style="margin:0 0 10px;font-size:14px">This mobile number and date of birth match more than one class. Tap your class to log in.</p>'
        + btns
        + '<button type="button" data-cancel="1" style="display:block;width:100%;min-height:48px;margin-top:10px;border:1px solid #b9c6da;border-radius:12px;background:#fff;color:#10233f;font-size:16px;cursor:pointer">Cancel</button></div>';
      document.body.appendChild(wrap);
      wrap.addEventListener('click', function (ev) {
        var t = ev.target.closest ? ev.target.closest('[data-pick],[data-cancel]') : null;
        if (!t) { if (ev.target === wrap) wrap.remove(); return; }
        wrap.remove();
        if (t.hasAttribute('data-cancel')) return;
        loginAs(matches[Number(t.getAttribute('data-pick'))], form);
      });
    }

    AEH.doLogin = async function (e) {
      try {
        if (AEH.loginRole !== 'student' || !e || !e.target) return origDoLogin.call(AEH, e);
        var f = e.target;
        var fv = function (n) {
          try { var el = f.elements ? f.elements.namedItem(n) : null; if (el) return el.value || ''; } catch (_) {}
          return (f[n] && f[n].value != null) ? f[n].value : '';
        };
        var idRaw = String(fv('studentU') || '').trim();
        var pwRaw = String(fv('studentP') || '').trim();
        if (!idRaw || !pwRaw) return origDoLogin.call(AEH, e); // original error messages
        if (!AEH.db) { try { AEH.initDatabase(); } catch (_) {} }
        var norm = function (v) { return AEH.normDigits ? AEH.normDigits(v) : String(v == null ? '' : v); };
        var phoneRaw = norm(idRaw).replace(/\D/g, '');
        var dob8 = norm(pwRaw).replace(/\D/g, '');
        var byMobile = phoneRaw.length >= 10;
        var phone10 = byMobile ? phoneRaw.slice(-10) : '';
        var nameKey = idRaw.toLowerCase().replace(/\s+/g, ' ');
        var students = (typeof AEH.activeStudents === 'function')
          ? AEH.activeStudents()
          : (AEH.db.students || []).filter(function (s) { return s.status !== 'archived'; });
        try {
          if (typeof AEH.refreshStudentsFromCloud === 'function') {
            var fresh = await AEH.refreshStudentsFromCloud();
            if (Array.isArray(fresh) && fresh.length) students = fresh.filter(function (s) { return s && s.status !== 'archived'; });
          }
        } catch (_) {}
        var numsOf = function (s) {
          return [s.mobile, s.parentMobile, s.guardianMobile]
            .map(function (x) { return norm(x || '').replace(/\D/g, ''); })
            .filter(function (x) { return x.length >= 10; })
            .map(function (x) { return x.slice(-10); });
        };
        var nameOf = function (s) { return String(s.name || '').trim().toLowerCase().replace(/\s+/g, ' '); };
        var cand = byMobile
          ? students.filter(function (s) { return numsOf(s).includes(phone10); })
          : students.filter(function (s) {
              var n = nameOf(s);
              return n === nameKey || n.split(' ')[0] === nameKey || String(s.admissionNo || '').toLowerCase() === nameKey;
            });
        var matches = cand.filter(function (s) {
          if (/^\d{8}$/.test(dob8) && AEH.dobToDDMMYYYY && AEH.dobToDDMMYYYY(s.dob) === dob8) return true;
          if (/^\d{6}$/.test(dob8) && AEH.dobToDDMMYY && AEH.dobToDDMMYY(s.dob) === dob8) return true;
          try {
            if (window.AuthService && (AuthService.checkStudent(s, pwRaw) || AuthService.checkStudent(s, norm(pwRaw)))) return true;
          } catch (_) {}
          return false;
        });
        // Dedupe by id, sort V -> XII
        var seen = {}, uniq = [];
        matches.forEach(function (s) { var k = String(s.id); if (!seen[k]) { seen[k] = 1; uniq.push(s); } });
        uniq.sort(function (a, b) { return classNum(a.cls) - classNum(b.cls); });
        if (uniq.length <= 1) return origDoLogin.call(AEH, e);
        e.preventDefault();
        showPicker(uniq, f);
        return false;
      } catch (err) {
        return origDoLogin.call(AEH, e); // never block login on picker failure
      }
    };
    return true;
  }

  if (!install()) {
    var tries = 0;
    var iv = setInterval(function () { if (install() || ++tries > 100) clearInterval(iv); }, 100);
  }
})();
