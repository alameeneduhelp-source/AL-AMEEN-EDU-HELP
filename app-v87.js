/* AL AMEEN EDU HELP v87 — final audit overlay (2026-12-14).
   Load order: v83 -> v84 -> v85 -> v86 -> v87 (v87 last).
   Fixes gaps found auditing v83-v86 against index.html (local v82):
   1) Login-after-logout stacking: v85 showView() sets inline
      display:block on the public site; forcePanel() (login path)
      only toggled the 'active' class, so site + panel could both
      show. forcePanel/forcePanelKeep/showView now hide every
      non-target view. Logout also stops QR camera / chapter video /
      chapter-exam timer and re-checks the public site is alone.
   2) Student sidebar order: v83 re-appended data-sv links after the
      WhatsApp/Logout links (Logout ended up near the top). v87 puts
      Dashboard > Study Center > Study Notes > Map > Leaderboard >
      results/fees/ID/attendance/... > Profile > Need Help > Logout
      last. Removed My Courses/Live/Answer Checker/Ask AI stay hidden.
   3) Admin menu: "Online Exam & Courses" relabelled, group counts
      and menu search no longer count/reveal removed sections, and
      direct render calls for removed sections redirect safely.
      Data/functions are preserved (removing overlays restores them).
   4) QR: camera status text was inside the hidden camera box, so
      photo-scan progress was invisible — it is moved to a visible
      status bar. IN/OUT tap no longer pops the phone keyboard when
      the input was not focused. Manual-search buttons no longer
      break on quotes in admission numbers. Scan detail also shows
      Date + Status. Camera stops on logout / tab hide.
   5) Mobile: bottom nav gains a Study Center button (was Menu-only),
      visible Logout in student/admin topbar, English UI forced.
   Fees-card MONTH/DATE/SIGNATURE sizing is fixed in app-v87.css
   (v83 row height overflowed the 98mm card). No data changes. */
(function () {
  'use strict';
  var REMOVED_STU = ['courses', 'liveclass', 'answercheck', 'askai'];
  var REMOVED_ADM = ['courses', 'liveclass', 'anscheck'];

  function qsa(sel, root) {
    try { return [].slice.call((root || document).querySelectorAll(sel)); }
    catch (e) { return []; }
  }
  function byId(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function coarsePointer() {
    try { return !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); }
    catch (e) { return false; }
  }

  /* ---------- view integrity: exactly one .view visible ---------- */
  function hideOtherViews(keepId) {
    qsa('.view').forEach(function (v) {
      var on = v.id === keepId;
      v.classList.toggle('active', on);
      v.style.display = on ? 'block' : 'none';
    });
  }
  function syncNav() {
    try { if (window.AEH && AEH.updateBottomNav) AEH.updateBottomNav(); } catch (e) {}
    try { if (window.AEH && AEH.updateHeaderLoginBtn) AEH.updateHeaderLoginBtn(); } catch (e) {}
  }
  function stopMedia() {
    try { if (window.AEH && AEH.qrStop) AEH.qrStop(); } catch (e) {}
    try { if (window.AEH && AEH.clibStopVideo) AEH.clibStopVideo(); } catch (e) {}
    try {
      if (window.AEH && AEH._chExamTimer) { clearInterval(AEH._chExamTimer); AEH._chExamTimer = null; }
    } catch (e) {}
  }

  /* ---------- student sidebar order (Logout last) ---------- */
  var STU_ORDER = ['dash', 'library', 'studynotes', 'map', 'leaderboard',
    'examhist', 'results', 'fees', 'feescard', 'idcard', 'attendance',
    'homework', 'routine', 'notices', 'profile',
    'courses', 'liveclass', 'answercheck', 'askai'];
  function fixStudentSidebar() {
    var side = byId('studSidebar');
    if (!side) return;
    var links = qsa('.side-link', side);
    if (links.length < 2) return;
    var rank = function (el) {
      var oc = el.getAttribute('onclick') || '';
      if (oc.indexOf('AEH.logout') >= 0) return 900;
      if (el.dataset && el.dataset.sv) {
        var i = STU_ORDER.indexOf(el.dataset.sv);
        return i >= 0 ? i : 500;
      }
      return 800; /* Need Help / WhatsApp etc: just before Logout */
    };
    var sorted = links.slice().sort(function (a, b) { return rank(a) - rank(b); });
    var same = sorted.every(function (el, i) { return el === links[i]; });
    if (same) return;
    sorted.forEach(function (el) { side.appendChild(el); });
  }

  /* ---------- admin menu: removed sections stay removed ---------- */
  function fixAdminMenu() {
    var hdr = byId('grpBtnOnline');
    if (hdr) {
      var lbl = qsa('.lbl', hdr)[0];
      if (lbl && /Courses/.test(lbl.textContent || '')) {
        lbl.textContent = 'Online Exams & Study Library';
      }
    }
    qsa('#adminSidebar .side-sublink').forEach(function (el) {
      if (el.dataset && REMOVED_ADM.indexOf(el.dataset.v) >= 0) el.style.display = 'none';
    });
    qsa('#adminSidebar .side-link').forEach(function (link) {
      var grp = link.dataset && link.dataset.grp;
      if (!grp) return;
      var box = byId('group' + grp);
      var badge = qsa('.grp-cnt', link)[0];
      if (!box || !badge) return;
      var n = qsa('.side-sublink', box).filter(function (x) {
        return REMOVED_ADM.indexOf(x.dataset && x.dataset.v) < 0 &&
               x.style.display !== 'none';
      }).length;
      if (badge.textContent !== String(n)) badge.textContent = String(n);
      badge.title = n + ' options';
    });
  }

  /* ---------- visible Logout in topbars (mobile) ---------- */
  function fixTopbarLogout() {
    ['view-student', 'view-admin'].forEach(function (vid) {
      var view = byId(vid);
      if (!view) return;
      var bar = qsa('.topbar', view)[0];
      if (!bar || qsa('.v87-logout', bar).length) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn outline sm v87-logout';
      b.textContent = 'Logout';
      b.setAttribute('onclick', 'AEH.logout()');
      bar.appendChild(b);
    });
  }

  /* ---------- bottom nav: Study Center one tap away ---------- */
  function fixBottomNav() {
    var nav = byId('appBottomNav');
    if (!nav) return;
    var has = [].slice.call(nav.children || []).some(function (el) {
      return el.dataset && el.dataset.bn === 'study';
    });
    if (has) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.dataset.bn = 'study';
    b.innerHTML = '🎓<span>Study</span>';
    b.setAttribute('onclick', "AEH.bottomNav('study')");
    var first = nav.children && nav.children[0];
    if (first && first.nextSibling) nav.insertBefore(b, first.nextSibling);
    else if (first) nav.appendChild(b);
    else nav.appendChild(b);
  }

  /* ---------- QR status must be visible outside the camera box ---------- */
  function fixQrStatus() {
    var st = byId('qrCamStatus');
    var box = byId('qrCamBox');
    var result = byId('qrResult');
    if (!st || !box || !result || st.parentNode !== box) return;
    st.classList.add('v87-qr-status');
    if (result.parentNode) result.parentNode.insertBefore(st, result);
  }

  /* ---------- dashboard fallback only if compact box failed ---------- */
  function fixFallbackDash() {
    [['view-student', 'studDashCards', 'stuFallbackDash'],
     ['view-admin', 'dashCards', 'admFallbackDash']].forEach(function (cfg) {
      var view = byId(cfg[0]), cards = byId(cfg[1]), fb = byId(cfg[2]);
      if (!fb) return;
      var empty = !cards || (!(cards.children && cards.children.length) &&
                              !String(cards.textContent || '').trim());
      var on = !!(view && view.classList.contains('active') && empty);
      fb.classList.toggle('v87-fallback-on', on);
    });
  }

  var fixing = false;
  function fixDom() {
    if (fixing) return;
    fixing = true;
    try {
      fixStudentSidebar();
      fixAdminMenu();
      fixTopbarLogout();
      fixBottomNav();
      fixQrStatus();
      fixFallbackDash();
    } catch (e) {}
    fixing = false;
  }

  function ready() {
    if (!window.AEH || AEH._v87) { fixDom(); return; }
    AEH._v87 = { version: 'v87', fix: fixDom, hideOtherViews: hideOtherViews };

    /* English UI only (content/notes/fees-card text unchanged) */
    try {
      AEH._uiLang = 'en';
      if (document.documentElement) document.documentElement.lang = 'en';
      if (AEH.applyI18n) AEH.applyI18n();
    } catch (e) {}
    if (typeof AEH.setUiLang === 'function') {
      var origSetLang = AEH.setUiLang;
      AEH.setUiLang = function () { return origSetLang.call(this, 'en'); };
    }

    /* --- view integrity wraps --- */
    if (typeof AEH.forcePanel === 'function') {
      var origForce = AEH.forcePanel;
      AEH.forcePanel = function (role) {
        var r = origForce.apply(this, arguments);
        hideOtherViews(role === 'student' ? 'view-student' : 'view-admin');
        syncNav();
        return r;
      };
    }
    if (typeof AEH.forcePanelKeep === 'function') {
      var origKeep = AEH.forcePanelKeep;
      AEH.forcePanelKeep = function (role) {
        var r = origKeep.apply(this, arguments);
        hideOtherViews(role === 'student' ? 'view-student' : 'view-admin');
        syncNav();
        return r;
      };
    }
    if (typeof AEH.showView === 'function') {
      var origShow = AEH.showView;
      AEH.showView = function (id) {
        var r = origShow.apply(this, arguments);
        hideOtherViews(id);
        syncNav();
        return r;
      };
    }

    /* --- logout hardening (v85 does the session work) --- */
    if (typeof AEH.logout === 'function') {
      var origLogout = AEH.logout;
      AEH.logout = function () {
        if (!this._takingActive) stopMedia();
        var r = origLogout.apply(this, arguments);
        [60, 700].forEach(function (ms) {
          setTimeout(function () {
            try {
              if (window.AEH && AEH.db && !AEH.db.session) {
                stopMedia();
                ['studSidebar', 'adminSidebar'].forEach(function (id) {
                  var sb = byId(id);
                  if (sb) sb.classList.remove('open');
                });
                qsa('.modal-bg').forEach(function (m) { m.classList.remove('active'); });
                hideOtherViews('view-site');
                syncNav();
              }
            } catch (e) {}
          }, ms);
        });
        return r;
      };
    }

    /* --- bottom nav Study key --- */
    if (typeof AEH.bottomNav === 'function') {
      var origBottom = AEH.bottomNav;
      AEH.bottomNav = function (key) {
        if (key !== 'study') return origBottom.apply(this, arguments);
        var stu = byId('view-student'), adm = byId('view-admin');
        if (stu && stu.classList.contains('active')) return this.showStudentView('library');
        if (adm && adm.classList.contains('active')) return this.openStudyMaterial();
        var s = this.db && this.db.session;
        if (s && s.role === 'student') return this.showStudentView('library');
        if (s) return this.openStudyMaterial();
        return this.openLoginModal();
      };
    }

    /* --- admin menu wraps: counts/search exclude removed --- */
    ['updateMenuCounts', 'applyMenu', 'menuSearch'].forEach(function (name) {
      if (typeof AEH[name] !== 'function') return;
      var orig = AEH[name];
      AEH[name] = function () {
        var r = orig.apply(this, arguments);
        fixAdminMenu();
        return r;
      };
    });

    /* --- removed sections: direct render calls redirect --- */
    ['renderStuAnswerCheck', 'renderStudentCourseList'].forEach(function (name) {
      if (typeof AEH[name] !== 'function') return;
      AEH[name] = function () { return this.showStudentView('library'); };
    });
    ['renderLiveClassAdmin', 'renderAnsCheckAdmin'].forEach(function (name) {
      if (typeof AEH[name] !== 'function') return;
      AEH[name] = function () { return this.showAdminView('dashboard'); };
    });
    if (typeof AEH.stuLiveClass === 'function') {
      AEH.stuLiveClass = function () { return ''; };
    }

    /* --- QR wraps --- */
    if (typeof AEH.qrSetMode === 'function') {
      var origSetMode = AEH.qrSetMode;
      AEH.qrSetMode = function (m) {
        var input = byId('qrInput');
        var wasFocused = !!(input && document.activeElement === input);
        var r = origSetMode.apply(this, arguments);
        qsa('.qr-mode button').forEach(function (b) {
          b.setAttribute('aria-pressed',
            b.dataset && b.dataset.mode === m ? 'true' : 'false');
        });
        /* v84 focuses the input on every mode tap -> phone keyboard
           pops up. Keep focus only if the user already had it
           (USB/Bluetooth scanner) or a fine pointer is in use. */
        if (input && coarsePointer() && !wasFocused && input.blur) input.blur();
        return r;
      };
    }
    if (typeof AEH.qrScan === 'function') {
      var origQrScan = AEH.qrScan;
      AEH.qrScan = function (text) {
        var r = origQrScan.apply(this, arguments);
        try {
          var out = byId('qrResult');
          var detail = out && qsa('.qr-detail', out)[0];
          if (detail && !qsa('.qr87-meta', detail).length && this.qrFind && this.db) {
            var s = this.qrFind(String(text || '').trim());
            var a = s && (this.db.attendance || []).find(function (x) {
              return x.date === AEH.today() && x.studentId === s.id;
            });
            var meta = document.createElement('div');
            meta.className = 'qr87-meta';
            meta.textContent = 'Date: ' + this.fmtDate(this.today()) +
              (a && a.status ? ' · Status: ' + a.status : '');
            detail.appendChild(meta);
          }
        } catch (e) {}
        return r;
      };
    }
    /* Manual fallback: admission numbers with quotes/backslashes
       broke v86's inline onclick. Use data-adm + one handler. */
    AEH.qr87ManualPick = function (el) {
      if (el && el.dataset && el.dataset.adm) this.qrScan(el.dataset.adm);
    };
    if (typeof AEH.qr86ManualSearch === 'function') {
      AEH.qr86ManualSearch = function (q) {
        var box = byId('qr86ManualList');
        if (!box) return;
        q = String(q || '').trim().toLowerCase();
        if (q.length < 2) { box.innerHTML = ''; return; }
        var all = [];
        try { all = this.activeStudents ? this.activeStudents() : (this.db.students || []); }
        catch (e) { all = (this.db && this.db.students) || []; }
        var hits = all.filter(function (s) {
          return String(s.name || '').toLowerCase().indexOf(q) >= 0 ||
                 String(s.admissionNo || '').toLowerCase().indexOf(q) >= 0 ||
                 String(s.id || '').toLowerCase().indexOf(q) >= 0;
        }).slice(0, 12);
        if (!hits.length) {
          box.innerHTML = '<div class="muted-s">No student matches. Check spelling or admission number.</div>';
          return;
        }
        var mode = this._qrMode || 'IN';
        var escAttr = function (v) {
          return AEH.esc(v).replace(/"/g, '&quot;');
        };
        box.innerHTML = hits.map(function (s) {
          return '<button type="button" class="qr86-manual-item" data-adm="' +
            escAttr(s.admissionNo || s.id) + '" onclick="AEH.qr87ManualPick(this)">' +
            '<b>' + AEH.esc(s.name) + '</b> · Admission ' + AEH.esc(s.admissionNo || s.id) +
            ' · Class ' + AEH.esc(s.cls || '') +
            (s.section ? ' · ' + AEH.esc(s.section) : '') +
            ' <span class="qr86-mark">Mark ' + mode + '</span></button>';
        }).join('');
      };
    }

    /* Camera must not keep running in the background. */
    try {
      document.addEventListener('visibilitychange', function () {
        if (document.hidden && window.AEH && AEH._qrStream) stopMedia();
      });
      window.addEventListener('pagehide', function () {
        if (window.AEH && AEH._qrStream) stopMedia();
      });
    } catch (e) {}

    fixDom();
    /* One throttled observer; every fix is a no-op when already right,
       so this does not add a mutation loop on top of v83/v85/v86. */
    var pending = null;
    try {
      new MutationObserver(function () {
        if (pending) return;
        pending = setTimeout(function () { pending = null; fixDom(); }, 150);
      }).observe(document.body || document.documentElement,
                 { childList: true, subtree: true });
    } catch (e) {}
  }

  if (typeof document !== 'undefined' && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
  } else {
    ready();
  }
  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    if ((window.AEH && AEH._v87) || tries > 20) { clearInterval(iv); return; }
    ready();
  }, 1000);
})();
