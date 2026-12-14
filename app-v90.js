/* AL AMEEN EDU HELP v90 overlay (owner instruction 2026-12-14).
   "Student der My Fees er modhyei fees card ta rakho. Alada kore
   Fees Card bole option dewar kono dorkar nei, tule dao."
   - The student Fees Card now lives INSIDE My Fees (same card,
     same Year select, same Download/Print PDF button).
   - The separate Fees Card option is removed: student sidebar
     link, bottom-nav entry (if any), dashboard quick tile and the
     Profile "View Fees Card" button are hidden.
   - Any old link/history entry to 'feescard' opens My Fees and
     scrolls to the card section instead.
   - Admin fees-card tools (print all / per student) untouched.
   - No data/function change; downloadMyFeesCard() unchanged. */
(function () {
  'use strict';

  function cardSectionHTML() {
    /* Same ids as the old separate page (feesCardYear /
       studFeesCardWrap) so renderStudentFeesCard(), the v83
       phone-width fit and the v88 overflow guard work unchanged. */
    return '<div class="card v90-feescard" id="v90FeesCard">'
      + '<h3 class="v90-feescard-title">💳 My Fees Card</h3>'
      + '<div class="no-print v90-feescard-bar">'
      + '<label style="font-weight:700">Year</label>'
      + '<select id="feesCardYear" style="max-width:130px" '
      + 'onchange="this.dataset.touched=\'1\';AEH.renderStudentFeesCard(this.value)"></select>'
      + '<button class="btn gold" onclick="AEH.downloadMyFeesCard()">'
      + '⬇ Download / Print my Fees Card (PDF)</button>'
      + '<span class="muted-s">Paid months show the payment date and the Director\'s signature.</span>'
      + '</div>'
      + '<div id="studFeesCardWrap" style="overflow:hidden"></div>'
      + '</div>';
  }

  function hideSeparateOption() {
    try {
      /* Sidebar + bottom nav entries */
      document.querySelectorAll(
        '#studSidebar .side-link[data-sv="feescard"],'
        + '#appBottomNav [data-bn="feescard"]'
      ).forEach(function (el) { el.style.display = 'none'; });
      /* Dashboard quick tile + Profile button (onclick entry points).
         The button inside My Fees itself is retargeted, not hidden. */
      document.querySelectorAll('#studQuickTiles button, #stu-profile button')
        .forEach(function (b) {
          var oc = b.getAttribute('onclick') || '';
          if (oc.indexOf("showStudentView('feescard')") >= 0
              || oc.indexOf('showStudentView("feescard")') >= 0) {
            b.style.display = 'none';
          }
        });
      /* Old separate page: remove the node so its ids never clash
         with the card section inside My Fees. Its content now
         lives in My Fees; nothing else reads this node. */
      var old = document.getElementById('stu-feescard');
      if (old && old.parentNode) old.parentNode.removeChild(old);
    } catch (e) {}
  }

  function ready() {
    hideSeparateOption();
    if (!window.AEH || AEH._v90) return;
    AEH._v90 = true;

    /* --- Fees Card section inside My Fees --- */
    if (typeof AEH.stuFees === 'function') {
      var origStuFees = AEH.stuFees;
      AEH.stuFees = function (s) {
        var html = origStuFees.call(this, s);
        /* The old "View my Fees Card" button jumped to the separate
           page; now it just scrolls to the card below on this page. */
        html = html.replace(
          /onclick="AEH\.showStudentView\(\\?'feescard\\?'\)"/g,
          'onclick="AEH.v90ScrollFeesCard()"'
        );
        if (html.indexOf('id="v90FeesCard"') < 0) html += cardSectionHTML();
        return html;
      };
    }

    AEH.v90ScrollFeesCard = function () {
      var el = document.getElementById('v90FeesCard');
      if (el && el.scrollIntoView) {
        try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        catch (e) { el.scrollIntoView(); }
      }
    };

    function renderCardInFees() {
      try {
        if (document.getElementById('v90FeesCard')
            && typeof AEH.renderStudentFeesCard === 'function') {
          var sel = document.getElementById('feesCardYear');
          AEH.renderStudentFeesCard(sel && sel.value ? sel.value : undefined);
        }
      } catch (e) {}
    }

    /* Fill the card whenever My Fees is (re)rendered directly. */
    if (typeof AEH.renderStudentPage === 'function') {
      var origPage = AEH.renderStudentPage;
      AEH.renderStudentPage = function (v, s) {
        var r = origPage.apply(this, arguments);
        if (v === 'fees') renderCardInFees();
        return r;
      };
    }

    /* Old 'feescard' links/history open My Fees at the card. */
    if (typeof AEH.showStudentView === 'function') {
      var origView = AEH.showStudentView;
      AEH.showStudentView = function (v) {
        if (v === 'feescard') {
          var r = origView.call(this, 'fees');
          renderCardInFees();
          setTimeout(function () { AEH.v90ScrollFeesCard(); }, 80);
          return r;
        }
        var r2 = origView.apply(this, arguments);
        if (v === 'fees') renderCardInFees();
        return r2;
      };
    }

    hideSeparateOption();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
  } else ready();
  /* AEH may load after this overlay; keep trying, and keep the
     separate option hidden through sidebar/tile re-renders. */
  setInterval(ready, 1000);
  if (window.MutationObserver) {
    var t = null;
    new MutationObserver(function () {
      clearTimeout(t);
      t = setTimeout(hideSeparateOption, 60);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
