/* AL AMEEN EDU HELP v130 candidate overlay — Fees Card + ID Card
   visibility repair (2026-12-16). RENUMBER if v130 is already taken
   on live (live was reported v129 Copy Protection; check v124-v129
   first — see FEES-ID-CARD-FIX-V130.md). Load LAST, after every
   earlier overlay (v83..v129) and after the main AEH script.

   Owner report: fees card and ID card not showing inside student
   view AND inside admin panel.

   Standing rules kept exactly:
   - Fees card ONLY inside student My Fees. No separate Fees Card
     sidebar / bottom-nav / quick-tile option is restored; old
     'feescard' links open My Fees and scroll to the card.
   - ID card shows in student My Profile AND My ID Card.
   - Old card designs untouched: this overlay only calls the
     existing AEH.idCardHTML() / AEH.feesCardHTML() (same MONTH |
     DATE | SIGNATURE boxes, same 142x98mm fees card, same ID
     designer design) and the existing download/print functions.
   - Admin student detail shows the ID card and the fees card
     inline, with View/Print ID Card and Download Fees Card
     buttons; Bulk ID cards and ID Card Designer stay reachable.
   - Mobile one-screen: cards are scaled to the phone width with
     the height reserved; print/PDF resets to natural card size.

   What it repairs (see FEES-ID-CARD-FIX-V130.md for evidence):
   1. My Fees card section missing/empty when the v90 stuFees wrap
      is absent, replaced, or never fired: section is (re)created
      inside #stu-fees and rendered directly, scoped to that
      section, instead of relying on getElementById first-match.
   2. Duplicate feesCardYear / studFeesCardWrap ids (old separate
      #stu-feescard page + My Fees section): the old page and any
      duplicate outside My Fees are removed, so renders can never
      land in the CSS-hidden separate page.
   3. Profile / My ID Card blank when renderStudentIdCard() was
      not called (it only fires from showStudentView idcard/
      profile) or the subview/wrap node is missing: nodes are
      recreated if absent and both wraps are rendered directly.
   4. currentStudent() returning null (session role/id mismatch)
      leaving blank cards: falls back to the session's own student
      record; a truly missing record shows a clear message with a
      Retry button instead of a blank area.
   5. v101 sweep hiding any button whose exact text is "Fees Card"
      outside My Fees (admin detail/table buttons): those buttons
      are relabelled "Download Fees Card" and unhidden; student
      My Fees / My ID Card entries and admin Bulk ID cards / ID
      Card Designer entries are unhidden (separate Fees Card entry
      stays hidden).
   6. Fit/scale fights (index fitIdc/fitFeesCards vs v83 fitCard)
      leaving a card scaled/clipped inside overflow:hidden wraps:
      one fit box per card, transform + reserved height reasserted
      on render/resize, print reset in app-v130.css.
   7. Admin detail (viewStudent) showing only buttons, with the
      cards hidden behind modals: both cards are rendered inline
      in the detail document as well as keeping the buttons.
   No data change. Removing this overlay + app-v130.css restores
   previous behaviour. */
(function () {
  'use strict';
  if (window.AEH && AEH._v130) return;

  var busy = false;
  var installed = false;

  function qsa(sel, root) {
    try { return [].slice.call((root || document).querySelectorAll(sel)); }
    catch (e) { return []; }
  }
  function byId(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function esc(v) {
    if (window.AEH && typeof AEH.esc === 'function') return AEH.esc(v);
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function jsq(v) {
    if (window.AEH && typeof AEH.jsq === 'function') return AEH.jsq(v);
    return JSON.stringify(String(v == null ? '' : v));
  }
  function role() {
    try { var s = window.AEH && AEH.db && AEH.db.session; return s && s.role ? s.role : null; }
    catch (e) { return null; }
  }
  function studentById(id) {
    try {
      var list = (window.AEH && AEH.db && AEH.db.students) || [];
      for (var i = 0; i < list.length; i++) {
        if (String(list[i].id) === String(id)) return list[i];
      }
    } catch (e) {}
    return null;
  }
  /* Own student record: normal path first, then the session's own id
     (covers role/id-type mismatch making currentStudent() null). */
  function sessionStudent() {
    try {
      if (window.AEH && typeof AEH.currentStudent === 'function') {
        var s = AEH.currentStudent();
        if (s) return s;
      }
    } catch (e) {}
    try {
      var ses = window.AEH && AEH.db && AEH.db.session;
      if (ses && ses.id != null) return studentById(ses.id);
    } catch (e) {}
    return null;
  }
  function curYear() {
    try {
      if (window.AEH && typeof AEH.today === 'function') return AEH.today().slice(0, 4);
    } catch (e) {}
    return String(new Date().getFullYear());
  }

  /* ---------- fees card section (inside My Fees only) ---------- */
  function feesSectionHTML() {
    /* id v90FeesCard kept so v90 scroll/retarget code still works;
       same inner ids as before so existing functions keep working,
       but rendering below is scoped to #stu-fees, never first-match
       across the whole document. */
    return '<div class="card v90-feescard v130-feescard" id="v90FeesCard">'
      + '<h3 class="v90-feescard-title">💳 My Fees Card</h3>'
      + '<div class="no-print v90-feescard-bar v130-feescard-bar">'
      + '<label style="font-weight:700">Year</label>'
      + '<select id="feesCardYear" style="max-width:130px" '
      + 'onchange="this.dataset.touched=\'1\';AEH.v130FeesYear(this)"></select>'
      + '<button type="button" class="btn gold" onclick="AEH.v130DownloadFees()">'
      + '⬇ Download / Print my Fees Card (PDF)</button>'
      + '<span class="muted-s">Paid months show the payment date and the Director\'s signature.</span>'
      + '</div>'
      + '<div id="studFeesCardWrap" class="v130-cardwrap"></div>'
      + '</div>';
  }
  function feesSection() {
    var fees = byId('stu-fees');
    if (!fees) return null;
    return fees.querySelector('#v90FeesCard, .v130-feescard, .v90-feescard');
  }
  function populateYear(sel) {
    if (!sel) return;
    var cy = Number(curYear());
    var cur = sel.dataset.touched ? (sel.value || String(cy)) : String(cy);
    var want = [cy - 2, cy - 1, cy, cy + 1].map(function (y) {
      return '<option value="' + y + '"' + (String(y) === cur ? ' selected' : '') + '>' + y + '</option>';
    }).join('');
    if (sel.innerHTML !== want) sel.innerHTML = want;
    if (!sel.value) sel.value = String(cy);
  }
  function ensureFeesSection() {
    var fees = byId('stu-fees');
    if (!fees) return null;
    var sec = feesSection();
    if (!sec) {
      var holder = document.createElement('div');
      holder.innerHTML = feesSectionHTML();
      sec = holder.firstChild;
      fees.appendChild(sec);
    }
    /* A section created by v90 has the old handlers; point them at
       the scoped v130 handlers (same download, safer render). */
    var sel = sec.querySelector('#feesCardYear');
    if (sel) {
      populateYear(sel);
      if (!sel.dataset.v130) {
        sel.dataset.v130 = '1';
        sel.setAttribute('onchange', "this.dataset.touched='1';AEH.v130FeesYear(this)");
      }
    }
    qsa('button', sec).forEach(function (b) {
      var oc = b.getAttribute('onclick') || '';
      if (oc.indexOf('downloadMyFeesCard') >= 0 && oc.indexOf('v130') < 0) {
        b.setAttribute('onclick', 'AEH.v130DownloadFees()');
      }
    });
    return sec;
  }

  /* ---------- duplicate-id / old separate page cleanup ---------- */
  function dedupe() {
    try {
      var old = byId('stu-feescard');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      [['feesCardYear', 'stu-fees'], ['studFeesCardWrap', 'stu-fees'],
       ['studIdCardWrap', 'stu-idcard'], ['studProfileIdCard', 'stu-profile']
      ].forEach(function (cfg) {
        var nodes = qsa('[id="' + cfg[0] + '"]');
        if (nodes.length < 2) return;
        var keep = null;
        nodes.forEach(function (n) {
          if (!keep && n.closest && n.closest('#' + cfg[1])) keep = n;
        });
        if (!keep) keep = nodes[0];
        nodes.forEach(function (n) {
          if (n !== keep && n.parentNode) n.parentNode.removeChild(n);
        });
      });
    } catch (e) {}
  }

  /* ---------- student subviews / wraps must exist ---------- */
  function subviewParent() {
    var any = document.querySelector('#view-student .subview');
    if (any && any.parentNode) return any.parentNode;
    return byId('view-student');
  }
  function ensureSubview(id, html) {
    var el = byId(id);
    if (el) return el;
    var parent = subviewParent();
    if (!parent) return null;
    el = document.createElement('div');
    el.className = 'subview';
    el.id = id;
    el.innerHTML = html || '';
    parent.appendChild(el);
    return el;
  }
  function ensureStudentDom() {
    try {
      ensureSubview('stu-fees', '');
      var idv = ensureSubview('stu-idcard',
        '<h2>My ID Card</h2>'
        + '<div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">'
        + '<button type="button" class="btn gold" onclick="AEH.v130DownloadId()">⬇ Download / Print my ID Card (PDF)</button></div>'
        + '<div id="studIdCardWrap" class="v130-cardwrap"></div>');
      if (idv && !idv.querySelector('#studIdCardWrap')) {
        var w = document.createElement('div');
        w.id = 'studIdCardWrap';
        w.className = 'v130-cardwrap';
        idv.appendChild(w);
      }
      if (idv) {
        qsa('button', idv).forEach(function (b) {
          var oc = b.getAttribute('onclick') || '';
          if (oc.indexOf('downloadMyIdCard') >= 0 && oc.indexOf('v130') < 0) {
            b.setAttribute('onclick', 'AEH.v130DownloadId()');
          }
        });
      }
      var prof = ensureSubview('stu-profile', '<h2>My Profile</h2><div class="card" id="studProfile"></div>');
      if (prof && !prof.querySelector('#studProfileIdCard')) {
        var h = document.createElement('h3');
        h.style.cssText = 'margin:18px 0 8px';
        h.textContent = '🪪 My ID Card';
        var pw = document.createElement('div');
        pw.id = 'studProfileIdCard';
        pw.className = 'v130-cardwrap';
        var anchor = prof.querySelector('#studProfile');
        if (anchor && anchor.parentNode === prof && anchor.nextSibling) {
          prof.insertBefore(pw, anchor.nextSibling);
          prof.insertBefore(h, pw);
        } else {
          prof.appendChild(h);
          prof.appendChild(pw);
        }
      }
    } catch (e) {}
  }

  /* ---------- one-screen fit (converges with v83 fitCard) ---------- */
  function fitWrap(wrap, capW, maxHFrac) {
    try {
      if (!wrap) return;
      if (document.body && document.body.classList.contains('printing')) return;
      var card = wrap.querySelector('.fc-card, .idc');
      if (!card) return;
      var box = card.parentNode;
      if (!box || !(box.classList.contains('v130-fit') || box.classList.contains('v83-fit'))) {
        box = document.createElement('div');
        box.className = 'v130-fit v83-fit';
        card.parentNode.insertBefore(box, card);
        box.appendChild(card);
      } else {
        box.classList.add('v130-fit');
        box.classList.add('v83-fit');
      }
      var host = box.parentNode;
      var avail = host ? host.clientWidth : 0;
      if (!avail) avail = Math.min(window.innerWidth - 32, capW);
      var sw = card.offsetWidth, sh = card.offsetHeight;
      if (!sw || !sh) return;
      var target = Math.min(avail, capW, window.innerWidth - 16);
      var maxH = Math.max(220, window.innerHeight * maxHFrac);
      var sc = Math.min(target / sw, maxH / sh);
      if (!(sc > 0)) return;
      var w = Math.round(sw * sc), h = Math.round(sh * sc);
      var sig = w + 'x' + h + '@' + sc.toFixed(4);
      if (box.dataset.v130fit === sig) return;
      box.dataset.v130fit = sig;
      box.dataset.v83w = w;
      box.dataset.v83h = h;
      box.style.width = w + 'px';
      box.style.height = h + 'px';
      card.style.transform = 'scale(' + sc + ')';
      card.style.transformOrigin = 'top left';
      card.style.margin = '0';
    } catch (e) {}
  }
  function fitAll() {
    var fees = byId('stu-fees');
    if (fees) fitWrap(fees.querySelector('#studFeesCardWrap'), 560, 0.62);
    fitWrap(byId('studIdCardWrap'), 340, 0.72);
    fitWrap(byId('studProfileIdCard'), 340, 0.72);
    qsa('#v130AdminIdWrap, #modalIdCard #idCardContent').forEach(function (w) {
      fitWrap(w, 340, 0.72);
    });
    qsa('#v130AdminFeesWrap').forEach(function (w) { fitWrap(w, 560, 0.62); });
  }
  function fitSoon() {
    fitAll();
    [80, 250, 500].forEach(function (ms) { setTimeout(fitAll, ms); });
  }

  function emptyMsg(what) {
    return '<div class="empty">' + esc(what)
      + '<br><button type="button" class="btn sm gold" style="margin-top:8px" '
      + 'onclick="AEH.v130Retry()">Retry</button></div>';
  }

  /* ---------- direct scoped renders (designs unchanged) ---------- */
  function renderFees(force) {
    try {
      var sec = ensureFeesSection();
      if (!sec) return;
      var wrap = sec.querySelector('#studFeesCardWrap');
      if (!wrap) return;
      var sel = sec.querySelector('#feesCardYear');
      populateYear(sel);
      var year = sel && sel.value ? sel.value : curYear();
      var s = sessionStudent();
      if (!s) {
        if (wrap.dataset.v130sig !== 'none') {
          wrap.dataset.v130sig = 'none';
          wrap.innerHTML = emptyMsg('Student record not found. Please log in again.');
        }
        return;
      }
      var sig = String(s.id) + '|' + year;
      if (!force && wrap.dataset.v130sig === sig && wrap.querySelector('.fc-card')) {
        fitWrap(wrap, 560, 0.62);
        return;
      }
      if (window.AEH && typeof AEH.feesCardHTML === 'function') {
        wrap.innerHTML = '<div class="fc-fit">' + AEH.feesCardHTML(s, year) + '</div>';
      } else if (window.AEH && typeof AEH.renderStudentFeesCard === 'function') {
        AEH.renderStudentFeesCard(year);
      } else {
        wrap.innerHTML = emptyMsg('Fees card could not be loaded. Please reopen My Fees.');
        return;
      }
      wrap.dataset.v130sig = sig;
      fitSoon();
    } catch (e) {
      try {
        var w2 = document.querySelector('#stu-fees #studFeesCardWrap');
        if (w2) { w2.dataset.v130sig = ''; w2.innerHTML = emptyMsg('Fees card could not be loaded. Please reopen My Fees.'); }
      } catch (_) {}
    }
  }
  function renderIdInto(wrap, s, holder) {
    if (!wrap) return;
    var sig = String(s.id) + '|' + holder;
    if (wrap.dataset.v130sig === sig && wrap.querySelector('.idc')) return;
    wrap.innerHTML = '<div class="idc-pair">' + AEH.idCardHTML(s, holder) + '</div>';
    wrap.dataset.v130sig = sig;
  }
  function renderId(force) {
    try {
      ensureStudentDom();
      var w1 = byId('studIdCardWrap');
      var w2 = byId('studProfileIdCard');
      var s = sessionStudent();
      if (!s) {
        [w1, w2].forEach(function (w) {
          if (w && w.dataset.v130sig !== 'none') {
            w.dataset.v130sig = 'none';
            w.innerHTML = emptyMsg('Student record not found. Please log in again.');
          }
        });
        return;
      }
      if (window.AEH && typeof AEH.idCardHTML === 'function') {
        if (force) { if (w1) w1.dataset.v130sig = ''; if (w2) w2.dataset.v130sig = ''; }
        renderIdInto(w1, s, 'qrV130Id');
        renderIdInto(w2, s, 'qrV130Profile');
      } else if (window.AEH && typeof AEH.renderStudentIdCard === 'function') {
        AEH.renderStudentIdCard();
      }
      fitSoon();
    } catch (e) {
      try {
        [byId('studIdCardWrap'), byId('studProfileIdCard')].forEach(function (w) {
          if (w && !w.querySelector('.idc')) {
            w.dataset.v130sig = '';
            w.innerHTML = emptyMsg('ID card could not be loaded. Please reopen My ID Card.');
          }
        });
      } catch (_) {}
    }
  }

  /* ---------- entry points: keep the right ones visible ---------- */
  function showEl(el) {
    if (el && el.style && el.style.display === 'none') el.style.display = '';
  }
  function hideEl(el) {
    if (el && el.style && el.style.display !== 'none') el.style.display = 'none';
  }
  function unhideEntries() {
    try {
      /* Student: My Fees + My ID Card visible; separate Fees Card gone. */
      qsa('#studSidebar .side-link[data-sv="fees"], #studSidebar .side-link[data-sv="idcard"], '
        + '#appBottomNav [data-bn="fees"], #appBottomNav [data-bn="idcard"]').forEach(showEl);
      qsa('#studSidebar .side-link[data-sv="feescard"], #appBottomNav [data-bn="feescard"]').forEach(hideEl);
      qsa('#studQuickTiles button').forEach(function (b) {
        var oc = b.getAttribute('onclick') || '';
        if (oc.indexOf("showStudentView('feescard')") >= 0
            || oc.indexOf('showStudentView("feescard")') >= 0) hideEl(b);
      });
      /* Profile "View Fees Card" goes to the card inside My Fees. */
      qsa('#stu-profile button, #stu-fees button').forEach(function (b) {
        var oc = b.getAttribute('onclick') || '';
        if (oc.indexOf("showStudentView('feescard')") >= 0
            || oc.indexOf('showStudentView("feescard")') >= 0) {
          b.setAttribute('onclick', 'AEH.v130GoFeesCard()');
          showEl(b);
        }
      });
      /* Admin: bulk ID cards, ID designer (admin), per-student card
         buttons. Exact-text "Fees Card" is relabelled so the v101
         sweep (hides exact "Fees Card" outside My Fees) cannot
         hide admin buttons again. */
      qsa('button, a').forEach(function (el) {
        var oc = el.getAttribute && (el.getAttribute('onclick') || '');
        var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (oc.indexOf('bulkIdCards') >= 0) showEl(el);
        if (oc.indexOf('openIdDesigner') >= 0 && role() === 'admin') showEl(el);
        if (oc.indexOf('showIdCard') >= 0 || oc.indexOf('showFeesCard') >= 0) {
          if (/^fees card$/i.test(t)) el.textContent = 'Download Fees Card';
          showEl(el);
        }
      });
    } catch (e) {}
  }

  /* ---------- admin student detail: cards inline + buttons ---------- */
  function adminEnhance() {
    try {
      var doc = byId('docContent');
      if (!doc || doc.querySelector('#v130AdminCards')) return;
      var modal = byId('modalDoc');
      if (modal && !modal.classList.contains('active')) return;
      var btn = null, id = null;
      qsa('button, a', doc).forEach(function (el) {
        if (id != null) return;
        var oc = el.getAttribute && (el.getAttribute('onclick') || '');
        var m = oc.match(/show(?:Id|Fees)Card\(\s*['"]([^'"]+)['"]/);
        if (m) { btn = el; id = m[1]; }
      });
      if (id == null || !btn) return;
      var s = studentById(id);
      if (!s || !window.AEH) return;
      var sec = document.createElement('div');
      sec.id = 'v130AdminCards';
      sec.className = 'v130-admin-cards';
      var html = '<h3 style="margin:16px 0 8px">🪪 ID Card</h3>'
        + '<div id="v130AdminIdWrap" class="v130-cardwrap"></div>'
        + '<div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">'
        + '<button type="button" class="btn outline" onclick="AEH.showIdCard(' + jsq(s.id) + ')">View / Print ID Card</button>'
        + '<button type="button" class="btn gold" onclick="AEH.showFeesCard(' + jsq(s.id) + ')">Download Fees Card</button>'
        + '</div>'
        + '<h3 style="margin:16px 0 8px">💳 Fees Card</h3>'
        + '<div id="v130AdminFeesWrap" class="v130-cardwrap"></div>';
      sec.innerHTML = html;
      doc.appendChild(sec);
      if (typeof AEH.idCardHTML === 'function') {
        sec.querySelector('#v130AdminIdWrap').innerHTML =
          '<div class="idc-pair">' + AEH.idCardHTML(s, 'qrV130Admin') + '</div>';
      }
      if (typeof AEH.feesCardHTML === 'function') {
        sec.querySelector('#v130AdminFeesWrap').innerHTML =
          '<div class="fc-fit">' + AEH.feesCardHTML(s, curYear()) + '</div>';
      }
      fitSoon();
    } catch (e) {}
  }
  function ensureModal(id) {
    try {
      var m = byId(id);
      if (!m) return;
      var content = m.querySelector('#idCardContent, #docContent');
      if (content && content.innerHTML.replace(/\s+/g, '')) {
        m.classList.add('active');
        if (m.style.display === 'none') m.style.display = '';
      }
    } catch (e) {}
  }

  /* ---------- public v130 handlers ---------- */
  function installHandlers() {
    if (!window.AEH) window.AEH = {};
    AEH.v130FeesYear = function (sel) {
      if (sel) sel.dataset.touched = '1';
      renderFees(true);
    };
    AEH.v130GoFeesCard = function () {
      try { AEH.showStudentView('fees'); } catch (e) {}
      renderFees(false);
      setTimeout(function () {
        var el = feesSection();
        if (el && el.scrollIntoView) {
          try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
          catch (e) { el.scrollIntoView(); }
        }
      }, 90);
    };
    AEH.v130DownloadFees = function () {
      var s = sessionStudent();
      var sel = document.querySelector('#stu-fees #feesCardYear');
      var year = sel && sel.value ? sel.value : curYear();
      try {
        if (s && typeof AEH.printFeesCardsFor === 'function') {
          AEH.printFeesCardsFor([s], year,
            'Fees-Card-' + String(s.name || 'Student').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-'));
          ensureModal('modalDoc');
          fitSoon();
          return;
        }
      } catch (e) {}
      if (typeof AEH.downloadMyFeesCard === 'function') AEH.downloadMyFeesCard(year);
    };
    AEH.v130DownloadId = function () {
      var s = sessionStudent();
      try {
        if (s && typeof AEH.showDoc === 'function' && typeof AEH.idCardHTML === 'function') {
          AEH.showDoc('<div class="id-sheet">' + AEH.idCardHTML(s, 'qrV130MyId') + '</div>',
            { paper: 'A4', title: 'ID-Card-' + String(s.name || 'Student').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') });
          ensureModal('modalDoc');
          fitSoon();
          return;
        }
      } catch (e) {}
      if (typeof AEH.downloadMyIdCard === 'function') AEH.downloadMyIdCard();
    };
    AEH.v130Retry = function () { ensure(true); };
  }

  /* ---------- wraps (installed once AEH core exists) ---------- */
  function installWraps() {
    if (installed || !window.AEH || typeof AEH.showStudentView !== 'function') return;
    installed = true;
    AEH._v130 = true;
    installHandlers();

    if (typeof AEH.stuFees === 'function') {
      var origStuFees = AEH.stuFees;
      AEH.stuFees = function (s) {
        var html = origStuFees.apply(this, arguments);
        if (typeof html === 'string') {
          html = html.replace(/onclick="AEH\.showStudentView\(\\?'feescard\\?'\)"/g,
            'onclick="AEH.v130GoFeesCard()"');
          if (html.indexOf('id="v90FeesCard"') < 0
              && html.indexOf('v130-feescard') < 0) html += feesSectionHTML();
        }
        return html;
      };
    }
    if (typeof AEH.renderStudentPage === 'function') {
      var origPage = AEH.renderStudentPage;
      AEH.renderStudentPage = function (v, s) {
        var r = origPage.apply(this, arguments);
        if (v === 'fees') renderFees(false);
        return r;
      };
    }
    var origView = AEH.showStudentView;
    AEH.showStudentView = function (v) {
      ensureStudentDom();
      dedupe();
      if (v === 'feescard') {
        var r = origView.call(this, 'fees');
        renderFees(false);
        setTimeout(function () { AEH.v130GoFeesCard(); }, 90);
        return r;
      }
      var r2 = origView.apply(this, arguments);
      if (v === 'fees') renderFees(false);
      if (v === 'idcard' || v === 'profile') renderId(false);
      unhideEntries();
      return r2;
    };
    if (typeof AEH.renderStudentPanel === 'function') {
      var origPanel = AEH.renderStudentPanel;
      AEH.renderStudentPanel = function () {
        var r = origPanel.apply(this, arguments);
        ensureStudentDom();
        dedupe();
        unhideEntries();
        var prof = byId('stu-profile'), idv = byId('stu-idcard'), fees = byId('stu-fees');
        if ((prof && prof.classList.contains('active'))
            || (idv && idv.classList.contains('active'))) renderId(false);
        if (fees && fees.classList.contains('active')) renderFees(false);
        return r;
      };
    }
    if (typeof AEH.viewStudent === 'function') {
      var origDetail = AEH.viewStudent;
      AEH.viewStudent = function () {
        var r = origDetail.apply(this, arguments);
        ensureModal('modalDoc');
        adminEnhance();
        unhideEntries();
        fitSoon();
        return r;
      };
    }
    ['showIdCard', 'showFeesCard', 'bulkIdCards'].forEach(function (name) {
      if (typeof AEH[name] !== 'function') return;
      var orig = AEH[name];
      AEH[name] = function () {
        var r = orig.apply(this, arguments);
        ensureModal(name === 'showIdCard' ? 'modalIdCard' : 'modalDoc');
        unhideEntries();
        fitSoon();
        return r;
      };
    });
  }

  /* ---------- watchdog: only writes when something is missing ---------- */
  function ensure(force) {
    if (busy) return;
    busy = true;
    try {
      installHandlers();
      installWraps();
      dedupe();
      ensureStudentDom();
      unhideEntries();
      var fees = byId('stu-fees');
      if (fees && fees.classList.contains('active')) {
        if (!feesSection() || force) renderFees(!!force);
        else renderFees(false);
      }
      var idv = byId('stu-idcard'), prof = byId('stu-profile');
      if ((idv && idv.classList.contains('active'))
          || (prof && prof.classList.contains('active')) || force) {
        /* On force (Retry) only re-render the visible student cards;
           renderId fills both profile + My ID Card wraps. */
        if (role() === 'student' || sessionStudent()) renderId(!!force);
      }
      adminEnhance();
      fitAll();
    } catch (e) {}
    busy = false;
  }

  installHandlers();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { ensure(false); });
  } else ensure(false);
  setInterval(function () { ensure(false); }, 1500);
  if (window.MutationObserver) {
    var t = null;
    new MutationObserver(function () {
      clearTimeout(t);
      t = setTimeout(function () { ensure(false); }, 140);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
  window.addEventListener('resize', fitSoon);
  window.addEventListener('orientationchange', function () { setTimeout(fitAll, 250); });

  window.AEH_V130 = {
    ensure: ensure,
    renderFees: renderFees,
    renderId: renderId,
    fitAll: fitAll,
    adminEnhance: adminEnhance
  };
})();
