/* AL AMEEN EDU HELP v92 overlay (owner instruction 2026-12-14).
   "Admin app login korar pore front-er login page-tai abar admin
    panel-e chole asche. Eta jeno na hoy."
   Root causes found in index.html:
   1) Login path forcePanel()/forcePanelKeep() only toggled the
      'active' class; #view-site kept its inline display:block from
      showView(), so the public front page stayed on screen with
      the panel. v87 patched those two functions, but any later
      goSite()/showView('view-site')/openLoginModal() while logged
      in brought the front/login page back.
   2) Admin/staff Study Center + Online Exam were hosted ON the
      public front page (openStudyMaterial -> goSite + #learn3d),
      so opening them literally showed the front page again.
   v92, for ALL roles (admin, staff, student):
   - Session guard: while logged in, #view-site, #modalLogin and
     the public bottom nav are forced hidden (body class + CSS
     !important in app-v92.css + JS enforce on every navigation
     path and a watchdog). goSite()/showView('view-site')/
     openLoginModal() while logged in redirect to the panel.
   - Admin/staff Study Center + Online Exam now mount inside the
     admin panel (#adm-studycenter), like the student mount.
     Nothing study-related needs the front page any more.
   - Logged out: panels hidden, front page + login work as before.
   No data change. Removing v92 restores previous behaviour. */
(function () {
  'use strict';

  function byId(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function qsa(sel) {
    try { return [].slice.call(document.querySelectorAll(sel)); } catch (e) { return []; }
  }

  function sessionRole() {
    try {
      var s = window.AEH && AEH.db && AEH.db.session;
      if (s && s.role) return s.role;
    } catch (e) {}
    return null;
  }
  /* Before AEH.init() restores the session, read it from storage so
     a reload while logged in never flashes the front page. */
  function storedRole() {
    try {
      var raw = window.localStorage && localStorage.getItem('aeh_db_v1');
      if (!raw) return null;
      var db = JSON.parse(raw);
      return db && db.session && db.session.role ? db.session.role : null;
    } catch (e) { return null; }
  }
  function role() { return sessionRole() || (window.AEH && AEH.db ? null : storedRole()); }
  function panelId(r) { return r === 'student' ? 'view-student' : 'view-admin'; }

  function setBody(r) {
    var b = document.body;
    if (!b || !b.classList) return;
    var want = r ? ['aeh-logged-in', 'aeh-role-' + r] : [];
    ['aeh-logged-in', 'aeh-role-admin', 'aeh-role-staff', 'aeh-role-student']
      .forEach(function (c) {
        var on = want.indexOf(c) >= 0;
        if (b.classList.contains(c) !== on) b.classList.toggle(c, on);
      });
  }

  /* Force exactly one top-level view: the panel while logged in,
     the front page while logged out. Writes only on mismatch, so
     the watchdog/observer cannot loop. */
  function enforce() {
    var r = role();
    setBody(r);
    var keep = r ? panelId(r) : 'view-site';
    qsa('.view').forEach(function (v) {
      var on = v.id === keep;
      if (v.classList.contains('active') !== on) v.classList.toggle('active', on);
      var disp = on ? 'block' : 'none';
      if (v.style.display !== disp) v.style.display = disp;
    });
    if (r) {
      var m = byId('modalLogin');
      if (m) {
        if (m.classList.contains('active')) m.classList.remove('active');
        if (m.style.display !== 'none') m.style.display = 'none';
      }
      var pub = byId('pubBottomNav');
      if (pub && pub.classList.contains('show')) pub.classList.remove('show');
    }
    return r;
  }

  function goPanel(self) {
    var r = role();
    if (!r) return false;
    try {
      if (self && typeof self.forcePanelKeep === 'function') {
        self.forcePanelKeep(r === 'student' ? 'student' : 'admin');
      }
    } catch (e) {}
    enforce();
    try { if (self && self.updateBottomNav) self.updateBottomNav(); } catch (e) {}
    enforce();
    return true;
  }

  /* ---------- admin Study Center inside the panel ---------- */
  function ensureAdminStudy() {
    var existing = byId('adm-studycenter');
    if (existing) return existing;
    var admin = byId('view-admin');
    if (!admin) return null;
    var content = admin.querySelector('.content') || admin;
    var sub = document.createElement('div');
    sub.className = 'subview';
    sub.id = 'adm-studycenter';
    var head = document.createElement('h2');
    head.className = 'v92-study-head';
    head.textContent = '🎓 Study Center / Video Library';
    sub.appendChild(head);
    ['admStudyMount', 'admExamMount'].forEach(function (mid) {
      var mount = document.createElement('div');
      mount.id = mid;
      sub.appendChild(mount);
    });
    content.appendChild(sub);
    /* sidebar entry next to the existing Study Center link */
    try {
      var links = qsa('#adminSidebar a');
      var anchor = null;
      links.forEach(function (a) {
        if ((a.getAttribute('onclick') || '').indexOf('openStudyMaterial') >= 0) anchor = a;
      });
      if (anchor && !byId('admStudyLink')) {
        var link = document.createElement('a');
        link.className = anchor.className || 'side-sublink';
        link.id = 'admStudyLink';
        link.setAttribute('data-v', 'studycenter');
        link.setAttribute('onclick', 'AEH.openStudyMaterial()');
        link.innerHTML = anchor.innerHTML;
        anchor.parentNode.insertBefore(link, anchor.nextSibling);
        anchor.style.display = 'none'; /* one Study Center entry */
      }
    } catch (e) {}
    return sub;
  }

  function mountAdminStudy() {
    var r = role();
    if (r !== 'admin' && r !== 'staff') return;
    if (!ensureAdminStudy()) return;
    var learn = byId('learn3d'), exams = byId('onlineExams');
    var sm = byId('admStudyMount'), em = byId('admExamMount');
    if (learn && sm && learn.parentNode !== sm) sm.appendChild(learn);
    if (exams && em && exams.parentNode !== em) em.appendChild(exams);
    if (learn) learn.style.display = '';
    if (exams) exams.style.display = '';
  }

  function openAdminStudy(self, examsFirst) {
    ensureAdminStudy();
    try { self.showAdminView('studycenter'); } catch (e) {}
    try { self.applyStudyGate(); } catch (e) {}
    mountAdminStudy();
    try { self.render3dSection(); } catch (e) {}
    mountAdminStudy();
    enforce();
    try {
      var t = examsFirst ? byId('onlineExams') : byId('adm-studycenter');
      if (t && t.scrollIntoView) t.scrollIntoView({ block: 'start' });
      else window.scrollTo(0, 0);
    } catch (e) {}
  }

  function ready() {
    enforce();
    if (!window.AEH || AEH._v92) return;
    AEH._v92 = { version: 'v92', enforce: enforce };

    /* --- navigation guard: front/login page unreachable logged in --- */
    if (typeof AEH.showView === 'function') {
      var origShow = AEH.showView;
      AEH.showView = function (id) {
        if (role() && id === 'view-site') { goPanel(this); return; }
        if (!role() && id !== 'view-site') id = 'view-site';
        var r = origShow.call(this, id);
        enforce();
        return r;
      };
    }
    if (typeof AEH.goSite === 'function') {
      var origGo = AEH.goSite;
      AEH.goSite = function () {
        if (role()) { goPanel(this); return; }
        var r = origGo.apply(this, arguments);
        enforce();
        return r;
      };
    }
    ['forcePanel', 'forcePanelKeep'].forEach(function (name) {
      if (typeof AEH[name] !== 'function') return;
      var orig = AEH[name];
      AEH[name] = function () {
        var r = orig.apply(this, arguments);
        enforce();
        return r;
      };
    });
    ['enterAdmin', 'enterStudent'].forEach(function (name) {
      if (typeof AEH[name] !== 'function') return;
      var orig = AEH[name];
      AEH[name] = function () {
        var r = orig.apply(this, arguments);
        enforce();
        return r;
      };
    });
    if (typeof AEH.doLogin === 'function') {
      var origLogin = AEH.doLogin;
      AEH.doLogin = function () {
        var self = this;
        var r = origLogin.apply(this, arguments);
        if (r && typeof r.then === 'function') {
          return r.then(function (v) { enforce(); return v; });
        }
        enforce();
        return r;
      };
    }
    if (typeof AEH.logout === 'function') {
      var origLogout = AEH.logout;
      AEH.logout = function () {
        var r = origLogout.apply(this, arguments);
        [0, 80, 700].forEach(function (ms) {
          setTimeout(function () { if (!role()) enforce(); }, ms);
        });
        return r;
      };
    }
    if (typeof AEH.openLoginModal === 'function') {
      var origOpenLogin = AEH.openLoginModal;
      AEH.openLoginModal = function () {
        if (role()) { goPanel(this); return; }
        var m = byId('modalLogin');
        if (m) m.style.display = '';
        return origOpenLogin.apply(this, arguments);
      };
    }
    if (typeof AEH.openModal === 'function') {
      var origOpenModal = AEH.openModal;
      AEH.openModal = function (id) {
        if (id === 'modalLogin' && role()) { goPanel(this); return; }
        if (id === 'modalLogin') {
          var m = byId('modalLogin');
          if (m) m.style.display = '';
        }
        return origOpenModal.apply(this, arguments);
      };
    }

    /* --- Study Center / Online Exam inside the admin panel --- */
    if (typeof AEH.applyStudyGate === 'function') {
      var origGate = AEH.applyStudyGate;
      AEH.applyStudyGate = function () {
        var r = origGate.apply(this, arguments);
        mountAdminStudy();
        return r;
      };
    }
    if (typeof AEH.staffViews === 'function') {
      var origStaffViews = AEH.staffViews;
      AEH.staffViews = function () {
        var list = origStaffViews.apply(this, arguments) || [];
        if (list.indexOf('studycenter') < 0) list = list.concat(['studycenter']);
        return list;
      };
    }
    if (typeof AEH.showAdminView === 'function') {
      var origAdm = AEH.showAdminView;
      AEH.showAdminView = function (v) {
        if (v === 'studycenter') ensureAdminStudy();
        var r = origAdm.apply(this, arguments);
        if (v === 'studycenter') {
          try { this.applyStudyGate(); } catch (e) {}
          mountAdminStudy();
          try { this.render3dSection(); } catch (e) {}
          mountAdminStudy();
        }
        enforce();
        return r;
      };
    }
    ['openStudyMaterial', 'openOnlineExams'].forEach(function (name) {
      if (typeof AEH[name] !== 'function') return;
      var orig = AEH[name];
      AEH[name] = function () {
        var r = role();
        if (r === 'admin' || r === 'staff') {
          openAdminStudy(this, name === 'openOnlineExams');
          return;
        }
        var out = orig.apply(this, arguments);
        enforce();
        return out;
      };
    });

    ensureAdminStudy();
    enforce();
  }

  /* Early body class from stored session (before AEH.init runs),
     then full guard once AEH exists. Watchdog + observer catch
     any late re-show (cloud boot, timers, other overlays). */
  enforce();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
  } else {
    ready();
  }
  setInterval(function () { ready(); enforce(); }, 600);
  try {
    new MutationObserver(function () { enforce(); })
      .observe(document.body, {
        attributes: true, attributeFilter: ['class', 'style'], subtree: true
      });
  } catch (e) {}
})();
