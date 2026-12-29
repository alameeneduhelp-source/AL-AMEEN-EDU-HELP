/* AL AMEEN EDU HELP — Mind Map / 3D controls fix (2026-12-29)
   Load LAST, after the live chain (v186 3D/mind-map + v204 + v206 + v207,
   or whatever is live last at deploy time — renumber vNEXT above it,
   bump title + sw cache to match). Additive only: it does NOT replace
   or re-render the v186 mind map, so registry / chapter-clear / MCQ /
   embed behaviour of the earlier overlays is preserved exactly. It
   enhances the v186 wrap (#aehMindmap) in place and re-enhances the
   fresh wrap v186 renders on every chapter change.

   User report: Class X Bengali সিন্ধুতীরে mind-map control/drag problem.
   Audit of v186 source (app-vNEXT-3d-mindmap.js, 2026-12-23) found:
   1. SCROLL TRAP: board + cards are touch-action:none and the board is
      440px tall full-width, so on a phone a vertical swipe on the board
      tilts it instead of scrolling the page — the student feels stuck.
   2. CARD OVERLAP: 8 cards at 150px (42vw) with full detail text in a
      360x440 board — cards cover each other and the centre; a covered
      card (and its Solved button) cannot be grabbed. All cards share
      z-index:3 and dragging never brings a card to the front.
   3. CLICK-AFTER-DRAG: in Solve mode, dragging a card also fires the
      card click on release, revealing the blurred answer the student
      was meant to recall first.
   4. POINTERCANCEL LEAK: v186 listens to pointermove/pointerup only.
      If the browser cancels the pointer (scroll gesture, call, system
      gesture) the move listener stays attached and the card keeps
      following later pointer moves with no finger down.
   5. SMALL TARGETS: Solved button ~12px text, bar buttons/sliders
      below the 44px touch guideline; long-press callout on cards.
   6. STALE WRAP: if the student leaves the chapter hub while the stage
      stays in the DOM, v186 tick() returns early (no ctx) and the old
      chapter mind map stays visible.
   Registry check: exact key "X|Bengali|সিন্ধুতীরে" exists in v186 REG
   (story-scene) — spelling is correct, no key fix needed. If the live
   chapter title ever gains a suffix, v186 exact lookup demotes that
   chapter to mind-map-only (still its own cards, never another
   chapter's) — verify dataset.key on the wrap after deploy.

   Fixes below: board touch-action:pan-y (vertical swipe scrolls page,
   horizontal drag still tilts; cards keep touch-action:none so card
   drag is exact), smaller cards with clamped scrollable detail and a
   taller board, bring-to-front on grab, click-after-drag swallowed,
   pointercancel synthesises the cleanup pointerup v186 missed,
   44px-class targets, centre/SVG pointer-events:none, cards clamped
   inside the board on resize/rotate, stale wrap hidden when no
   chapter context. */
(function () {
  'use strict';
  if (window.__aehMindmapFix) return; window.__aehMindmapFix = true;

  var CSS =
    '#aehMindmap .aeh-mm-board{height:600px!important;max-height:84dvh;touch-action:pan-y!important}' +
    '#aehMindmap .aeh-mm-board>svg{pointer-events:none}' +
    '#aehMindmap .aeh-mm-center{pointer-events:none;max-width:104px!important;padding:12px 8px!important;font-size:14px;z-index:1!important}' +
    '#aehMindmap .aeh-mm-card{width:min(140px,41vw)!important;padding:6px!important;' +
    '-webkit-touch-callout:none;-webkit-user-select:none}' +
    '#aehMindmap .aeh-mm-card>div:first-child{max-height:30px;overflow:hidden;font-size:12.5px!important;line-height:1.25}'+
    '#aehMindmap .aeh-mm-detail{max-height:38px;overflow-y:auto;overscroll-behavior:contain}' +
    '#aehMindmap .aeh-mm-solved{min-height:34px;width:100%;font-size:13px!important;padding:8px 6px;cursor:pointer}' +
    '#aehMindmap .aeh-mm-bar button{min-height:44px;padding:8px 12px;font-size:14px;cursor:pointer}' +
    '#aehMindmap .aeh-mm-bar input[type=range]{width:104px;height:32px;accent-color:#ffd166;touch-action:auto}' +
    '#aehMindmap .aeh-mm-bar label{display:inline-flex;align-items:center;gap:6px;min-height:44px}' +
    '#aehMindmap .aeh-mm-card.aeh-mm-dragging{cursor:grabbing;box-shadow:0 10px 28px rgba(0,0,0,.55)!important}';
  var style = document.createElement('style');
  style.id = 'aeh-mm-fix-css'; style.textContent = CSS;
  (document.head || document.documentElement).appendChild(style);

  var zTop = 10;
  function clampCards(wrap) {
    var board = wrap.querySelector('.aeh-mm-board'); if (!board) return;
    wrap.querySelectorAll('.aeh-mm-card').forEach(function (el) {
      var maxL = Math.max(0, board.clientWidth - el.offsetWidth);
      var maxT = Math.max(0, board.clientHeight - el.offsetHeight);
      el.style.left = Math.max(0, Math.min(maxL, el.offsetLeft)) + 'px';
      el.style.top = Math.max(0, Math.min(maxT, el.offsetTop)) + 'px';
    });
  }

  function enhance(wrap) {
    if (!wrap || wrap.dataset.mmFixed) return;
    wrap.dataset.mmFixed = '1';
    var board = wrap.querySelector('.aeh-mm-board');
    var drags = {};            /* pointerId -> {card,x,y,dist} */
    var swallowClickUntil = 0;
    var synthesising = false;

    wrap.addEventListener('pointerdown', function (ev) {
      var card = ev.target.closest ? ev.target.closest('.aeh-mm-card') : null;
      if (card && !ev.target.closest('button')) {
        card.style.zIndex = String(++zTop);          /* bring to front */
        drags[ev.pointerId] = { card: card, x: ev.clientX, y: ev.clientY, dist: 0 };
      }
    }, true);
    wrap.addEventListener('pointermove', function (ev) {
      var d = drags[ev.pointerId]; if (!d) return;
      d.dist = Math.max(d.dist, Math.hypot(ev.clientX - d.x, ev.clientY - d.y));
      if (d.dist > 8) d.card.classList.add('aeh-mm-dragging');
    }, true);
    function endDrag(ev) {
      var d = drags[ev.pointerId]; if (!d) return;
      delete drags[ev.pointerId];
      d.card.classList.remove('aeh-mm-dragging');
      /* A real drag must not become a tap: swallow the click v186
         would treat as "tap card to check" in Solve mode. */
      if (d.dist > 8) swallowClickUntil = Date.now() + 400;
    }
    wrap.addEventListener('pointerup', endDrag, true);
    wrap.addEventListener('pointercancel', function (ev) {
      if (synthesising) return;
      endDrag(ev);
      /* v186 has no pointercancel handler: its pointermove listener
         would leak and keep dragging. Synthesise a no-move
         pointermove (marks its `moved` flag so Solve does not
         reveal) + pointerup on the original target so v186 removes
         its own listeners exactly as on a normal release. */
      swallowClickUntil = Date.now() + 400;
      synthesising = true;
      try {
        var opts = { pointerId: ev.pointerId, pointerType: ev.pointerType || 'touch',
                     bubbles: true, clientX: ev.clientX, clientY: ev.clientY };
        ev.target.dispatchEvent(new PointerEvent('pointermove', opts));
        ev.target.dispatchEvent(new PointerEvent('pointerup', opts));
      } catch (e) { /* older WebView: leak stays, nothing worse */ }
      synthesising = false;
    }, true);
    wrap.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('button')) return;
      if (Date.now() < swallowClickUntil) {
        ev.stopPropagation(); ev.preventDefault();
      }
    }, true);
    if (board) board.addEventListener('contextmenu', function (ev) {
      if (ev.target.closest && ev.target.closest('.aeh-mm-card')) ev.preventDefault();
    });

    /* Fresh render on a phone: pull the ring in a little so the
       smaller cards sit inside the taller board instead of clamped
       against its edges. Only when v186 left the slider at default. */
    /* Phone layout: v186's radial ring cannot fit 8 full cards in a
       360px board (measured card area 128% of board, 12 overlapping
       pairs) — covered cards cannot be grabbed at all. On narrow
       screens place the cards in a 2-column grid inside the taller
       board instead; centre lines still connect every card, drag /
       reveal / solve work unchanged, and any card can be dragged
       anywhere afterwards. Marked moved so v186 layout() (spread /
       resize) does not throw them back into the ring. */
    if (board && window.innerWidth <= 520) {
      var cards = wrap.querySelectorAll('.aeh-mm-card');
      var bw = board.clientWidth || 340, bh = board.clientHeight || 540;
      var cols = 2, rows = Math.ceil(cards.length / cols);
      cards.forEach(function (el, i) {
        var col = i % cols, row = Math.floor(i / cols);
        el.style.left = Math.max(2, (bw / cols) * col + (bw / cols - el.offsetWidth) / 2) + 'px';
        el.style.top = Math.max(2, (bh / rows) * row + (bh / rows - el.offsetHeight) / 2) + 'px';
        el.dataset.moved = '1';
      });
      var spread = wrap.querySelector('input[data-r="spread"]');
      if (spread) spread.dispatchEvent(new Event('input', { bubbles: true })); /* redraw lines */
    }
    if (window.requestAnimationFrame) requestAnimationFrame(function () { clampCards(wrap); });
  }

  /* Same chapter-context test v186 uses, for the stale-wrap hide. */
  function hasCtx() {
    var A = window.AEH; if (!A) return true; /* unknown: never hide */
    if (A._stuHub && A._stuHub.subject) return true;
    if (A._clibCls && A._clibSubject && A.clibCurrent && A.clibCurrent()) return true;
    return false;
  }

  var timer = null;
  function tick() {
    var wrap = document.getElementById('aehMindmap');
    if (!wrap) return;
    enhance(wrap);
    if (!hasCtx()) { wrap.style.display = 'none'; wrap.dataset.mmHidden = '1'; }
    else if (wrap.dataset.mmHidden) { wrap.style.display = ''; delete wrap.dataset.mmHidden; }
  }
  function soon() { clearTimeout(timer); timer = setTimeout(tick, 80); }
  if (window.MutationObserver) {
    var mo = new MutationObserver(soon);
    var start = function () {
      mo.observe(document.documentElement, { childList: true, subtree: true }); soon();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  }
  window.addEventListener('resize', function () {
    var wrap = document.getElementById('aehMindmap');
    if (wrap) clampCards(wrap);   /* rotate/resize: no card left outside */
  });
  window.AEHMindmapFix = { enhance: enhance, tick: tick, version: '2026-12-29' };
})();
