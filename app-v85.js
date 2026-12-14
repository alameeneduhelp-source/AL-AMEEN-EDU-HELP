/* AL AMEEN EDU HELP v85 overlay (owner instruction 2026-12-14).
   1) Student logout fix. Root cause: forcePanel() sets the panel's
      inline style.display='block'; showView() only removes the
      'active' class, and inline display beats .view{display:none},
      so the student panel stayed on screen after logout.
   2) My Courses / Live Class / Answer Checker / Ask AI Teacher
      removed for now (entry points hidden + navigation redirected).
      Study Center / Video Library stays. Data/functions preserved.
   3) Map Pointing fix: opens the last chapter inside Geography
      (and Class X History keeps its own last chapter in the list).
      Admin path no longer resets class/index via render3dSection. */
(function () {
  function ready() {
    if (!window.AEH || AEH._v85) return;
    AEH._v85 = true;
    var REMOVED_STU = ['courses', 'liveclass', 'answercheck', 'askai'];
    var REMOVED_ADM = ['courses', 'liveclass', 'anscheck'];

    /* --- root fix: non-target views must actually hide --- */
    var origShowView = AEH.showView;
    AEH.showView = function (id) {
      document.querySelectorAll('.view').forEach(function (v) {
        var on = v.id === id;
        v.classList.toggle('active', on);
        v.style.display = on ? 'block' : 'none';
      });
      try { this.updateBottomNav(); } catch (e) {}
      try { this.updateHeaderLoginBtn(); } catch (e) {}
    };

    /* --- robust logout (student, staff, admin) --- */
    AEH.logout = function () {
      var self = this;
      var finish = function () {
        try { clearInterval(self._examTimerInterval); } catch (e) {}
        try { clearInterval(self._hb); } catch (e) {}
        try { if (window.CloudSync) CloudSync.release(self.db && self.db.session); } catch (e) {}
        try {
          if (self.db) self.db.session = null;
          self._activeAttemptId = null;
          self._takingActive = false;
          self._navHist = [];
          self.saveDB();
        } catch (e) {}
        try {
          document.querySelectorAll('.modal-bg.active').forEach(function (m) { m.classList.remove('active'); });
          ['studSidebar', 'adminSidebar'].forEach(function (id) {
            var sb = document.getElementById(id);
            if (sb) sb.classList.remove('open');
          });
        } catch (e) {}
        try { self.applyStudyGate(); } catch (e) {}
        self.showView('view-site');
        try { self.renderPublicExtras(); } catch (e) {}
        try { self.applyStudyGate(); } catch (e) {}
        try { window.scrollTo(0, 0); } catch (e) {}
        try { self.toast('Logged out', 'ok'); } catch (e) {}
      };
      if (this._takingActive) {
        this.ask('You are in the middle of an exam. If you log out now the timer keeps running and the exam will be auto-submitted when time ends. Log out anyway?', function () {
          try {
            var a = (self.db.examAttempts || []).find(function (x) { return x.id === self._activeAttemptId; });
            self.flushDBSave();
            if (a) self.releaseLock(a.id);
          } catch (e) {}
          finish();
        }, 'Log out');
        return;
      }
      finish();
    };

    /* --- removed sections: redirect any old link/tile/history entry --- */
    var origStu = AEH.showStudentView;
    AEH.showStudentView = function (v) {
      if (REMOVED_STU.indexOf(v) >= 0) v = 'library';
      return origStu.call(this, v);
    };
    var origAdm = AEH.showAdminView;
    AEH.showAdminView = function (v) {
      if (REMOVED_ADM.indexOf(v) >= 0) v = 'dashboard';
      return origAdm.call(this, v);
    };
    AEH.showAskAi = function () { this.showStudentView('library'); };

    function hideRemoved() {
      try {
        REMOVED_STU.forEach(function (k) {
          document.querySelectorAll('#studSidebar .side-link[data-sv="' + k + '"]').forEach(function (el) { el.style.display = 'none'; });
          var sv = document.getElementById('stu-' + k);
          if (sv) { sv.classList.remove('active'); sv.style.display = 'none'; }
        });
        REMOVED_ADM.forEach(function (k) {
          document.querySelectorAll('#adminSidebar .side-sublink[data-v="' + k + '"]').forEach(function (el) { el.style.display = 'none'; });
        });
        var hero = document.getElementById('studAskHero');
        if (hero) hero.style.display = 'none';
        /* dashboard quick tiles are rebuilt on render; strip removed ones */
        var qt = document.getElementById('studQuickTiles');
        if (qt) qt.querySelectorAll('button').forEach(function (b) {
          var oc = b.getAttribute('onclick') || '';
          if (REMOVED_STU.some(function (k) { return oc.indexOf("'" + k + "'") >= 0; })) b.style.display = 'none';
        });
      } catch (e) {}
    }

    /* --- Map Pointing: last chapter inside Geography, opens directly --- */
    AEH.openMapPointing = function () {
      var s = this.db && this.db.session;
      if (s && s.role === 'student') {
        var stu = (this.db.students || []).find(function (x) { return String(x.id) === String(s.id); });
        if (stu) {
          var st = this.stuHubState(stu);
          st.subject = 'Geography';
          st.index = Math.max(0, this.clibChapters(st.cls, 'Geography').length - 1);
          this._stuHubView = 'chapter';
          this._stuHubTab = 'video';
          this._mapMode = 'solved';
          /* show the library directly; enterStudent() would bounce via
             the dashboard and could reset the hub state */
          this.forcePanel('student');
          this.showStudentView('library');
          var lib = document.getElementById('stu-library');
          if (lib && lib.scrollIntoView) lib.scrollIntoView({ block: 'start' });
          return;
        }
      }
      if (this.studyAccess()) {
        var locked = this.lockedStudentClass();
        this._clibCls = locked || this._clibCls || 'X';
        this._clibSubject = 'Geography';
        this._clibIndex = Math.max(0, this.clibChapters(this._clibCls, 'Geography').length - 1);
        this._clibView = 'chapter';
        this._mapMode = 'solved';
        /* render the chapter library in place; do NOT call
           render3dSection()/set3dClass() here — that reset the class
           and index back to chapter 1 (the old Map Pointing bug) */
        this.goSite();
        try { this.applyStudyGate(); } catch (e) {}
        this.renderChapterLibrary();
        var t = document.getElementById('chapterLibrary');
        if (t && t.scrollIntoView) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      this.studentLoginPrompt();
    };

    hideRemoved();
    new MutationObserver(hideRemoved).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
  setInterval(ready, 1000);
})();
