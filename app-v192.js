/* AL AMEEN EDU HELP vNEXT — Class X deep notes batch1+2 (13 notes, 2026-12-23).
   Deploy as next free version AFTER live v191 (renumber file + title/cache),
   loaded LAST, after app-v119.js detailed-notes host and all v186-v191
   overlays (3D/mind map, MCQ) — this file touches none of them.
   Mechanism (same as v180): append entries to window.AEH_DETAILED_NOTES_83.notes
   [cls, subject, anchoredTitleRegex, label, path]. The v119 UI then injects
   "Detailed Note: <label>" button ONLY when class+subject match AND the
   chapter title matches the anchored regex; view-only iframe viewer.
   STRICT / fail-closed: exact registry titles (v186 keys), anchored ^...$
   with optional " — suffix" only; no substring/position/alias matching.
   NOTE spelling: registry title is "আয় আরও বেঁধে বেঁধে থাকি" (আরও),
   not "আয় আরো..." — regex uses registry spelling. If live title differs,
   button simply does not appear (never attaches to another chapter).
   Dedupe by file path: re-running / double-load adds nothing.
   All 13 files are NEW (were missing) — no existing note is replaced. */
(function () {
  'use strict';
  if (window.__aehXDeepNotes) return;
  window.__aehXDeepNotes = true;
  var NEW = [
    ["X", "English", "^Father's Help( —.*)?$",
     "Father's Help — R. K. Narayan — Class X English",
     "notes/class-x-english-fathers-help-detailed-note-view.html"],
    ["X", "Bengali", "^নদীর বিদ্রোহ( —.*)?$",
     "নদীর বিদ্রোহ — মানিক বন্দ্যোপাধ্যায় — Class X Bengali",
     "notes/class-x-bengali-nadir-bidroho-detailed-note-view.html"],
    ["X", "Bengali", "^অসুখী একজন( —.*)?$",
     "অসুখী একজন — পাবলো নেরুদা (অনু. নবারুণ ভট্টাচার্য) — Class X Bengali",
     "notes/class-x-bengali-oshukhi-ekjon-detailed-note-view.html"],
    ["X", "Bengali", "^আয় আরও বেঁধে বেঁধে থাকি( —.*)?$",
     "আয় আরও বেঁধে বেঁধে থাকি — শঙ্খ ঘোষ — Class X Bengali",
     "notes/class-x-bengali-aay-aaro-bendhe-bendhe-thaki-detailed-note-view.html"],
    ["X", "Bengali", "^আফ্রিকা( —.*)?$",
     "আফ্রিকা — রবীন্দ্রনাথ ঠাকুর — Class X Bengali",
     "notes/class-x-bengali-africa-detailed-note-view.html"],
    ["X", "Bengali", "^অভিষেক( —.*)?$",
     "অভিষেক — মাইকেল মধুসূদন দত্ত — Class X Bengali",
     "notes/class-x-bengali-abhishek-detailed-note-view.html"],
    ["X", "Bengali", "^প্রলয়োল্লাস( —.*)?$",
     "প্রলয়োল্লাস — কাজী নজরুল ইসলাম — Class X Bengali",
     "notes/class-x-bengali-proloyollas-detailed-note-view.html"],
    ["X", "Bengali", "^সিন্ধুতীরে( —.*)?$",
     "সিন্ধুতীরে — সৈয়দ আলাওল — Class X Bengali",
     "notes/class-x-bengali-sindhutire-detailed-note-view.html"],
    ["X", "Bengali", "^অস্ত্রের বিরুদ্ধে গান( —.*)?$",
     "অস্ত্রের বিরুদ্ধে গান — জয় গোস্বামী — Class X Bengali",
     "notes/class-x-bengali-ostrer-biruddhe-gaan-detailed-note-view.html"],
    ["X", "Bengali", "^হারিয়ে যাওয়া কালি কলম( —.*)?$",
     "হারিয়ে যাওয়া কালি কলম — শ্রীপান্থ — Class X Bengali",
     "notes/class-x-bengali-hariye-jawa-kali-kolom-detailed-note-view.html"],
    ["X", "Bengali", "^বাংলা ভাষায় বিজ্ঞান( —.*)?$",
     "বাংলা ভাষায় বিজ্ঞান — রাজশেখর বসু — Class X Bengali",
     "notes/class-x-bengali-bangla-bhashay-bigyan-detailed-note-view.html"],
    ["X", "Bengali", "^সিরাজউদ্দৌলা( —.*)?$",
     "সিরাজউদ্দৌলা — শচীন্দ্রনাথ সেনগুপ্ত — Class X Bengali",
     "notes/class-x-bengali-sirajuddaula-detailed-note-view.html"],
    ["X", "Bengali", "^কোনি( —.*)?$",
     "কোনি — মতি নন্দী — Class X Bengali",
     "notes/class-x-bengali-koni-detailed-note-view.html"]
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
      /* Force v119 notes UI to re-render (same as v180), so a chapter
         already open picks up its own note button. */
      var old = document.querySelectorAll('.v119-notes');
      for (var i = 0; i < old.length; i++) old[i].remove();
    }
    window.AEH_X_DEEP_NOTES = {
      notes: NEW, added: added, total: host.notes.length
    };
    return true;
  }

  if (!apply()) {
    var tries = 0;
    var t = setInterval(function () {
      if (apply() || ++tries > 50) {
        clearInterval(t);
        if (!window.AEH_X_DEEP_NOTES && window.console)
          console.warn('x-deep-notes: app-v119.js host not found; 13 notes not embedded (fail-closed, nothing attached elsewhere).');
      }
    }, 100);
  }
})();
