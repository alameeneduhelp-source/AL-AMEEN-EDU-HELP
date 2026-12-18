/* v172 header/menu contrast marker — CSS does the work (app-v172.css).
   Idempotent; touches nothing else, preserves v148/v170/v171 behaviour. */
(function () {
  'use strict';
  document.documentElement.classList.add('aeh-v172-header-fix');
  document.querySelectorAll('.menu-btn').forEach(function (b) {
    if (!b.getAttribute('aria-label')) b.setAttribute('aria-label', 'Menu');
    b.setAttribute('title', 'Menu');
  });
})();
