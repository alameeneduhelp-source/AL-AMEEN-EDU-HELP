/* AL AMEEN EDU HELP v88 — fees card safety guard (2026-12-14).
   CSS (app-v88.css) fixes the known overflow; this guard covers
   device/font differences: if a panel still overflows the fixed
   142x98mm card it adds .fc-compact (tighter spacing, same design),
   and any single-line text that is still too wide (long name,
   institute address, month on an unusual font) is shrunk a step
   at a time until it fits its box. No data/function change. */
(function () {
  'use strict';

  function shrinkToFit(el, floorPx) {
    if (!el || !el.clientWidth) return;
    var size = parseFloat(window.getComputedStyle(el).fontSize) || 8;
    var guard = 0;
    while (el.scrollWidth > el.clientWidth + 1 && size > floorPx && guard < 12) {
      size -= 0.5;
      el.style.fontSize = size + 'px';
      guard++;
    }
  }

  function guardCard(card) {
    if (!card || card.dataset.v88done) return;
    /* Only measure when laid out (hidden tab/modal gives 0 sizes);
       the observer retries when it becomes visible. */
    if (!card.offsetWidth || !card.offsetHeight) return;
    card.dataset.v88done = '1';
    try {
      var panels = card.querySelectorAll('.fc-panel');
      for (var i = 0; i < panels.length; i++) {
        if (panels[i].scrollHeight > panels[i].clientHeight + 1) {
          card.classList.add('fc-compact');
          break;
        }
      }
      card.querySelectorAll('.fc-month').forEach(function (el) { shrinkToFit(el, 6); });
      card.querySelectorAll('.fc-date').forEach(function (el) { shrinkToFit(el, 6); });
      card.querySelectorAll('.fc-val:not(.fc-addr)').forEach(function (el) {
        if (el.textContent && !el.title) el.title = el.textContent;
      });
      shrinkToFit(card.querySelector('.fc-address'), 5.2);
      shrinkToFit(card.querySelector('.fc-director-name'), 8);
      shrinkToFit(card.querySelector('.fc-slogan'), 7.5);
      shrinkToFit(card.querySelector('.fc-slogan-sub'), 5.2);
      shrinkToFit(card.querySelector('.fc-rec-title'), 8.5);
    } catch (e) { /* card still renders with CSS fix alone */ }
  }

  function guardAll() {
    try {
      document.querySelectorAll('.fc-card').forEach(guardCard);
    } catch (e) {}
  }

  var timer = null;
  function guardSoon() {
    clearTimeout(timer);
    timer = setTimeout(guardAll, 60);
  }

  document.addEventListener('DOMContentLoaded', guardSoon);
  if (window.MutationObserver) {
    new MutationObserver(guardSoon).observe(document.documentElement, {
      childList: true, subtree: true
    });
  }
  window.addEventListener('resize', guardSoon);
  window.addEventListener('orientationchange', guardSoon);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      /* Bengali font loading can change heights: re-check once. */
      document.querySelectorAll('.fc-card').forEach(function (c) {
        delete c.dataset.v88done;
      });
      guardSoon();
    });
  }
  guardSoon();
})();
