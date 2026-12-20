/* AL AMEEN EDU HELP v180 — Deep Q&A upgraded notes (renumbered
   2026-12-18 from the undeployed v175 draft; live base is v179).
   Load LAST at this stage, after app-v179.js (live v179), which sits
   after app-v170.js (exam fix) and app-v148.js (strict mapping).
   The v181 exam-data overlay loads after this file.
   50 of the 53 upgraded notes REPLACE same-named live files already
   registered by v119/v151/v157/v162/v163/v164/v165/v166 — they need
   no registration here. This overlay only APPENDS the 3 genuinely new
   notes (Class IX Bengali Sahitya Sanchayan ch27-29), dedupe by file,
   into the v119 detailed-notes host array.
   STRICT mapping: class IX + subject Bengali + anchored chapter-title
   regex only; never position, never another class/subject/chapter.
   Bundle fallback: until ch27-29 chapters exist in app chapter data,
   each note is reachable from the IX Bengali "All Detailed Notes"
   bundle; once a chapter titled e.g. "ছুটি — ... (সাহিত্য সঞ্চয়ন ২৮)"
   is inserted, the anchored regex attaches the note to that exact
   chapter only. Exam mapping (v148, title-keyed) and exam fix (v170)
   are untouched — no cross-chapter exam leakage. */
(function () {
  'use strict';
  var NEW = [
    ["IX", "Bengali", "^এই তার পরিচয়( |$|—)",
     "এই তার পরিচয় — কবিতা সিংহ (সাহিত্য সঞ্চয়ন অধ্যায় ২৭) — Class IX Bengali",
     "notes/class-ix-bengali-ch27-ei-tar-porichoy-note-view.html"],
    ["IX", "Bengali", "^ছুটি( |$|—)",
     "ছুটি — রবীন্দ্রনাথ ঠাকুর (সাহিত্য সঞ্চয়ন অধ্যায় ২৮) — Class IX Bengali",
     "notes/class-ix-bengali-ch28-chhuti-note-view.html"],
    ["IX", "Bengali", "^চন্দ্রনাথ( |$|—)",
     "চন্দ্রনাথ — তারাশঙ্কর বন্দ্যোপাধ্যায় (সাহিত্য সঞ্চয়ন অধ্যায় ২৯) — Class IX Bengali",
     "notes/class-ix-bengali-ch29-chandranath-note-view.html"]
  ];

  function apply() {
    var host = window.AEH_DETAILED_NOTES_83;
    if (!host || !host.notes) return false;
    var have = {};
    host.notes.forEach(function (n) { have[n[4]] = 1; });
    var added = 0;
    NEW.forEach(function (n) {
      if (!have[n[4]]) { host.notes.push(n); added++; }
    });
    if (added) {
      /* Force the notes UI to re-render with the 3 new bundle entries,
         same as every earlier notes overlay (v151/v157/v162...). */
      var old = document.querySelectorAll('.v119-notes');
      for (var i = 0; i < old.length; i++) old[i].remove();
    }
    window.AEH_DETAILED_NOTES_V180 = {
      notes: NEW, added: added, total: host.notes.length
    };
    return true;
  }

  if (!apply()) {
    var tries = 0;
    var t = setInterval(function () {
      if (apply() || ++tries > 50) {
        clearInterval(t);
        if (!window.AEH_DETAILED_NOTES_V180 && window.console)
          console.warn('v180 notes: app-v119.js host not found; IX Bengali ch27-29 notes not embedded.');
      }
    }, 100);
  }
})();
