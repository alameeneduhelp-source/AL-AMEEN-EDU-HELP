/* AL AMEEN EDU HELP — remove English "Remember:" tip boxes from notes
   + wire Answer Check free endpoint. Load LAST (after app-v210.js).
   config() in app-v210 reads window.AEH_ANSWER_CHECK_CONFIG dynamically
   on every call, so setting it here (after v210) works. */
(function () {
  'use strict';
  if (typeof window !== 'undefined' && window.AEH_REMOVE_REMEMBER) return;

  /* Answer Check endpoint (free Cloudflare Worker) */
  if (typeof window !== 'undefined') {
    window.AEH_ANSWER_CHECK_CONFIG = Object.assign(
      {}, window.AEH_ANSWER_CHECK_CONFIG || {},
      { endpoint: 'https://aeh-answer-check.alameeneduhelp-804.workers.dev' });
  }

  var TIP = /^\s*Remember\s*:/i;
  var KEY = /(MCQ|fill in the blank|SAQ|Underline keywords|write it once|can come from this point)/i;

  function isTipText(t) {
    t = String(t || '').replace(/\s+/g, ' ').trim();
    return t.length > 0 && t.length <= 400 && TIP.test(t) && KEY.test(t);
  }

  function clean(root) {
    if (!root || !root.querySelectorAll) return 0;
    var removed = 0;
    var els = root.querySelectorAll('div,p,aside,section,li,span');
    /* smallest matching element only: skip if a child also matches */
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.isConnected && root !== document) { /* still in fragment */ }
      if (el.dataset && el.dataset.aehRememberChecked) continue;
      var text = el.textContent || '';
      if (!isTipText(text)) continue;
      var childMatches = false;
      for (var j = 0; j < el.children.length; j++) {
        if (isTipText(el.children[j].textContent || '')) { childMatches = true; break; }
      }
      if (childMatches) continue;
      /* never remove big note containers / headings */
      if (el.querySelector && el.querySelector('h1,h2,h3,table,img')) continue;
      el.remove();
      removed++;
    }
    return removed;
  }

  function cleanIframes() {
    var frames = document.querySelectorAll('iframe');
    frames.forEach(function (f) {
      try {
        if (f.contentDocument) clean(f.contentDocument);
        if (!f.dataset.aehRememberHook) {
          f.dataset.aehRememberHook = '1';
          f.addEventListener('load', function () {
            try { clean(f.contentDocument); observe(f.contentDocument); } catch (e) {}
          });
        }
      } catch (e) { /* cross-origin: skip */ }
    });
  }

  var timer = null;
  function run() { clean(document); cleanIframes(); }
  function schedule() { clearTimeout(timer); timer = setTimeout(run, 150); }
  function observe(doc) {
    if (!doc || !doc.body || doc.__aehRememberObs) return;
    doc.__aehRememberObs = true;
    new MutationObserver(schedule).observe(doc.body, { childList: true, subtree: true });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading')
      document.addEventListener('DOMContentLoaded', function () { run(); observe(document); });
    else { run(); observe(document); }
    /* notes often render after tab click */
    document.addEventListener('click', schedule, true);
  }

  var api = { isTipText: isTipText, clean: clean, run: run };
  if (typeof window !== 'undefined') window.AEH_REMOVE_REMEMBER = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
