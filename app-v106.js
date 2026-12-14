/* AL AMEEN EDU HELP v103 — detailed notes embed, VIEW ONLY (2026-12-14).
   Owner: new detailed notes were made but had not reached the app.
   This overlay embeds, inside the Study Note tab only:
   - Class X Bengali সমাস detailed note (only on the Samas chapter)
   - Exam Important Q&A pack for the student's own class (VIII / IX / X)
   Notes open in the same full-screen view-only viewer style as chapter
   notes: no download, no print button, context menu blocked, iframe
   sandboxed. Note files live in notes/ beside index.html.
   No data change, nothing else touched. Load after app-v83..v102.js.
   COORDINATION: merge on top of the LATEST live index (check first);
   if v103 is already taken live, renumber this overlay, do not overwrite. */
(function () {
  'use strict';
  var PACKS = {
    'VIII': 'notes/exam-upgrade-class-viii-important-qa.html',
    'IX':   'notes/exam-upgrade-class-ix-important-qa.html',
    'X':    'notes/exam-upgrade-class-x-important-qa.html'
  };
  var SAMAS = 'notes/class-x-bengali-samas-note-view.html';

  function state() {
    try {
      var aeh = window.AEH;
      if (aeh && aeh._stuHub) {
        var s = aeh.currentStudent && aeh.currentStudent();
        var st = s && aeh.stuHubState ? aeh.stuHubState(s) : null;
        if (st) {
          var list = aeh.clibChapters ? aeh.clibChapters(st.cls, st.subject) : [];
          var c = list && list[st.index];
          return { cls: String(st.cls || ''), subject: st.subject || '',
                   title: c ? (c.t || '') : '', tab: aeh._stuHubTab || '' };
        }
      }
    } catch (_) {}
    return null;
  }

  function openNote(src, title) {
    var old = document.getElementById('noteViewerOverlay');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'noteViewerOverlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-label', title);
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#E8EEF6;display:flex;flex-direction:column';
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 12px;background:#0B2545;color:#fff;flex:0 0 auto';
    var ttl = document.createElement('div');
    ttl.textContent = '👁 ' + title + ' (View only)';
    ttl.style.cssText = 'flex:1;min-width:0;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
    var close = document.createElement('button');
    close.type = 'button'; close.textContent = '✕ Close';
    close.style.cssText = 'flex:0 0 auto;padding:10px 16px;min-height:44px;border-radius:8px;border:0;background:#F5C542;color:#0B2545;font-weight:800;cursor:pointer';
    close.onclick = function () { ov.remove(); document.body.style.overflow = ''; };
    bar.appendChild(ttl); bar.appendChild(close);
    var frame = document.createElement('iframe');
    frame.title = title;
    frame.style.cssText = 'flex:1 1 auto;width:100%;min-height:0;border:0;background:#fff';
    frame.setAttribute('sandbox', 'allow-same-origin');
    frame.src = src;
    ov.appendChild(bar); ov.appendChild(frame);
    ov.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    close.focus();
  }
  window.AEH_OPEN_DETAILED_NOTE = openNote;

  function inject() {
    /* anchor: the existing "View Chapter Note" button in Study Note tab */
    var anchor = document.querySelector('button[onclick*="stuViewChapterNote"]');
    if (!anchor) return;
    var st = state();
    if (!st || st.tab !== 'material') return;
    var key = st.cls + '|' + st.subject + '|' + st.title;
    var host = anchor.parentNode;
    var existing = host.querySelector('.v103-notes');
    if (existing && existing.dataset.key === key) return;
    if (existing) existing.remove();

    var wrap = document.createElement('span');
    wrap.className = 'v103-notes';
    wrap.dataset.key = key;
    wrap.style.cssText = 'display:inline-flex;gap:8px;flex-wrap:wrap';

    if (st.cls === 'X' && /সমাস|Samas/i.test(st.title)) {
      var b1 = document.createElement('button');
      b1.type = 'button'; b1.className = 'btn gold';
      b1.textContent = '👁 View Detailed সমাস Note';
      b1.onclick = function () { openNote(SAMAS, 'সমাস — Class X Bengali Detailed Note'); };
      wrap.appendChild(b1);
    }
    if (PACKS[st.cls]) {
      var b2 = document.createElement('button');
      b2.type = 'button'; b2.className = 'btn';
      b2.textContent = '👁 Exam Important Q&A Pack — Class ' + st.cls;
      (function (src, cls) {
        b2.onclick = function () { openNote(src, 'Class ' + cls + ' Exam Important Q&A'); };
      })(PACKS[st.cls], st.cls);
      wrap.appendChild(b2);
    }
    if (wrap.childNodes.length) host.appendChild(wrap);
  }

  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(inject, 80); }
  document.addEventListener('DOMContentLoaded', soon);
  if (window.MutationObserver) {
    new MutationObserver(soon).observe(document.documentElement,
      { childList: true, subtree: true });
  }
  window.AEH_DETAILED_NOTES = { packs: PACKS, samas: SAMAS, open: openNote };
  soon();
})();
