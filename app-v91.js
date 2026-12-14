/* AL AMEEN EDU HELP v91 overlay (owner instruction 2026-12-14).
   "Admin app theke Map Pointing ebong student app theke Map
   Pointing byaparta-i puro tule dao. Purotai tule dao."
   - Map Pointing removed EVERYWHERE it was offered: admin
     sidebar, student sidebar, bottom nav, dashboard quick tile,
     fallback dashboard buttons, and the synthetic last chapter
     inside Geography (all classes) / Class X History.
   - Any old link/history/search entry to Map Pointing now opens
     Study Center instead (never a dead screen).
   - DATA PRESERVED: stuMapData(), the map question bank and all
     chapter data are untouched; only the entry points and the
     injected map chapter are switched off. Removing this overlay
     (and app-v91.css) brings Map Pointing back exactly as before.
   - Geography/History chapter lists simply end at their last real
     chapter; saved indexes pointing at the old map chapter are
     clamped by the existing hub/library state code. */
(function () {
  'use strict';

  function isMapEntry(el) {
    try {
      var d = el.dataset || {};
      if (d.sv === 'map' || d.bn === 'map' || d.v === 'map') return true;
      var oc = el.getAttribute ? (el.getAttribute('onclick') || '') : '';
      if (oc.indexOf('openMapPointing') >= 0) return true;
      if (oc.indexOf("bottomNav('map')") >= 0
          || oc.indexOf('bottomNav("map")') >= 0) return true;
      if (oc.indexOf("showStudentView('map')") >= 0
          || oc.indexOf('showStudentView("map")') >= 0) return true;
      if (oc.indexOf("showAdminView('map')") >= 0
          || oc.indexOf('showAdminView("map")') >= 0) return true;
      /* chapter-search result rows are built without a map onclick;
         they are recognised by their label */
      if (el.classList && el.classList.contains('clib-result')
          && /Map Pointing/.test(el.textContent || '')) return true;
      return false;
    } catch (e) { return false; }
  }

  function hideMapEntries() {
    try {
      document.querySelectorAll(
        '#adminSidebar a, #studSidebar a, #appBottomNav button,'
        + '#studQuickTiles button, #stuFallbackDash button,'
        + '#admFallbackDash button, .clib-result,'
        + '[data-sv="map"], [data-bn="map"]'
      ).forEach(function (el) {
        if (isMapEntry(el)) el.style.display = 'none';
      });
    } catch (e) {}
  }

  function ready() {
    hideMapEntries();
    if (!window.AEH || AEH._v91) return;
    AEH._v91 = true;

    function goStudy(self) {
      /* Old Map links land in Study Center, for every role. */
      try {
        if (typeof self.openStudyMaterial === 'function') {
          return self.openStudyMaterial();
        }
      } catch (e) {}
      try { return self.showStudentView('library'); } catch (e) {}
    }

    /* --- direct entry points redirect to Study Center --- */
    AEH.openMapPointing = function () { return goStudy(this); };

    if (typeof AEH.bottomNav === 'function') {
      var origBottom = AEH.bottomNav;
      AEH.bottomNav = function (key) {
        if (key === 'map') return goStudy(this);
        return origBottom.apply(this, arguments);
      };
    }
    if (typeof AEH.showStudentView === 'function') {
      var origStu = AEH.showStudentView;
      AEH.showStudentView = function (v) {
        if (v === 'map') v = 'library';
        return origStu.apply(this, arguments.length ? [v].concat(
          [].slice.call(arguments, 1)) : [v]);
      };
    }
    if (typeof AEH.showAdminView === 'function') {
      var origAdm = AEH.showAdminView;
      AEH.showAdminView = function (v) {
        if (v === 'map') return goStudy(this);
        return origAdm.apply(this, arguments);
      };
    }

    /* --- no synthetic Map chapter at the end of Geography/History.
       mapChapterFor() is what injected it; stuMapData() and the
       question bank stay in place, unused. --- */
    AEH.mapChapterFor = function () { return null; };
    if (typeof AEH.clibChapters === 'function') {
      var origChapters = AEH.clibChapters;
      AEH.clibChapters = function (cls, subject) {
        var list = origChapters.call(this, cls, subject) || [];
        return list.filter(function (c) {
          return c && !c.mapPointing && c.t !== 'Map Pointing';
        });
      };
    }

    /* --- Study hub: drop the "Map Pointing is the last chapter"
       hint, and a legacy _stuHubView==='map' state opens the
       subject chooser instead of jumping to Geography's end. --- */
    if (typeof AEH.stuStudyHub === 'function') {
      var origHub = AEH.stuStudyHub;
      AEH.stuStudyHub = function (s) {
        if (this._stuHubView === 'map') this._stuHubView = 'subjects';
        var html = origHub.call(this, s);
        if (typeof html === 'string') {
          html = html.replace(
            /<p class="muted-s" style="margin:0 0 4px">🗺️ Map Pointing is the last chapter inside Geography[^<]*<\/p>/g,
            ''
          );
        }
        return html;
      };
    }

    /* --- chapter search must not offer a Map Pointing result --- */
    if (typeof AEH.clibSearch === 'function') {
      var origSearch = AEH.clibSearch;
      AEH.clibSearch = function () {
        var r = origSearch.apply(this, arguments);
        hideMapEntries();
        return r;
      };
    }

    hideMapEntries();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
  } else ready();
  /* AEH may load after this overlay; keep trying, and keep Map
     entries hidden through sidebar/tile/dashboard re-renders. */
  setInterval(ready, 1000);
  if (window.MutationObserver) {
    var t = null;
    new MutationObserver(function () {
      clearTimeout(t);
      t = setTimeout(hideMapEntries, 60);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
