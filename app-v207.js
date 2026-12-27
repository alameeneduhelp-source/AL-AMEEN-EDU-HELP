/* AL AMEEN EDU HELP v207 — Class VIII Bengali সাহিত্যমেলা ch9-21 video embed
   Prepared 2026-12-23, NOT deployed. Load AFTER app-v185.js (VIII
   Bengali ch1-8 embed) and after whatever overlay is live last
   (live was v198 on 2026-12-23 evening per parent; re-check live before deploy,
   renumber this file/cache/marker above it, never overwrite
   parallel work — replace every "v207"/"V207" token).
   Own-channel (@alameeneduhelp) public uploads only, playlist
   PLSfdV0hKugF0 positions 9-21.
   ⚠ ch11/ch12 ORDER PROVISIONAL (checked 2026-12-25): five secondary sources agree 11 পল্লীসমাজ / 12 ছন্নছাড়া; final textbook সূচিপত্র check still owed. Earlier conflict:
   No সাহিত্যমেলা textbook contents page exists locally. Local
   sources conflict: wbshiksha order (used in
   wbbse-library/class-viii-bengali-sahitya-mela-chapters.md, the
   public YouTube titles and playlist) = 11 ছন্নছাড়া / 12 পল্লীসমাজ
   (OPTION A, the default below); visioninstitute list = 11 পল্লীসমাজ
   / 12 ছন্নছাড়া (OPTION B, flagged as likely by parent). Do NOT
   report textbook order until the contents page is checked. To use
   Option B: swap only the two `no` values below AND fix the two
   YouTube titles + playlist order; matching is by chapter name, so
   each videoId stays with its own chapter either way, and patched
   entries get their (সাহিত্যমেলা N) suffix normalised to `no`.
   ch16 spelling: canonical পাড়াগাঁর দু-পহর ভালোবাসি (textbook
   lists + YouTube title); দু-প্রহর kept only as a match alias and
   normalised away on patch. NOTE: live v190 MCQ keys ch16 as
   দু-প্রহর (and all 1-16 by bare name, while embed titles carry the
   (সাহিত্যমেলা N) suffix) — v190 key fix needed, see DEPLOY.md.
   Guards (v185 pattern + duplicate guard):
   - Anchored matching: an existing chapter is patched only when its
     title starts with the exact chapter name (or a listed spelling
     alias) followed by space/dash/bracket/end, so a similar title
     cannot steal a video.
   - Duplicate guard: after apply, each videoId occurs exactly once
     in VIII.Bengali; a copy sitting on a non-matching or duplicate
     entry is cleared (counted in the marker as clearedDuplicates).
   - Missing chapters are inserted in chapter order directly after
     the previous chapter's entry (ch9 after ch8 পথচলতি), before
     grammar entries; if no সাহিত্যমেলা entries exist at all, the
     block goes first (grammar-only list, as in v185).
   Idempotent: a second run patches 13, adds 0. */
(function () {
  'use strict';
  var CHAPTERS = [
    {no:9,  name:'একটি চড়ুই পাখি',        aliases:['চড়ুই পাখি'],              videoId:'pxaoE7nl3q0'},
    {no:10, name:'দাঁড়াও',                 aliases:[],                          videoId:'S2zFw3_IGmY'},
    {no:11, name:'পল্লীসমাজ',               aliases:[],                          videoId:'X4k6OHtNwUs'}, /* provisional order 2026-12-25, see header */
    {no:12, name:'ছন্নছাড়া',               aliases:[],                          videoId:'BVirN4AY1nA'}, /* provisional order 2026-12-25, see header */
    {no:13, name:'গাছের কথা',               aliases:[],                          videoId:'sE_iOadclHU'},
    {no:14, name:'হাওয়ার গান',             aliases:[],                          videoId:'pDSXdlOoW2k'},
    {no:15, name:'কী করে বুঝব',             aliases:['কী করে বুঝবো'],            videoId:'veRWkz2BGuY'},
    {no:16, name:'পাড়াগাঁর দু-পহর ভালোবাসি', aliases:['পাড়াগাঁর দু-প্রহর ভালোবাসি'], videoId:'fJYP2W3PdhU'},
    {no:17, name:'নাটোরের কথা',             aliases:[],                          videoId:'Wp9FgqcYEzY'},
    {no:18, name:'গড়াই নদীর তীরে',          aliases:[],                          videoId:'p2kThymqMio'},
    {no:19, name:'জেলখানার চিঠি',           aliases:[],                          videoId:'prKIJuKYxH4'},
    {no:20, name:'স্বাধীনতা',               aliases:[],                          videoId:'nShM-K24c5M'},
    {no:21, name:'আদাব',                    aliases:[],                          videoId:'ess9-yLbkZk'}
  ];
  /* Previous chapter (ch8, embedded by v185) — insertion anchor only,
     its videoId is never touched by this overlay. */
  var PREV_NAME = 'পথচলতি';
  var BN = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  function bn(n){ return String(n).split('').map(function(d){return BN[+d];}).join(''); }
  function title(ch){ return ch.name + ' (সাহিত্যমেলা ' + bn(ch.no) + ')'; }
  function startsWithName(t, name){
    if (t.indexOf(name) !== 0) return false;
    var next = t.charAt(name.length);
    return next === '' || next === ' ' || next === '—' || next === '-' || next === '(';
  }
  function matches(entry, ch){
    if (!entry || typeof entry.t !== 'string') return false;
    if (entry.t === title(ch)) return true;
    if (startsWithName(entry.t, ch.name)) return true;
    for (var i = 0; i < ch.aliases.length; i++)
      if (startsWithName(entry.t, ch.aliases[i])) return true;
    return false;
  }
  function findIndex(list, pred){
    for (var i = 0; i < list.length; i++) if (pred(list[i])) return i;
    return -1;
  }
  /* Canonicalise a patched entry's title when it is just the chapter
     name/alias with an optional (সাহিত্যমেলা N) suffix: fixes the
     ch16 দু-প্রহর spelling and a swapped 11/12 number. Free-form
     titles (e.g. 'দাঁড়াও — কবিতা') are left untouched. */
  function normaliseTitle(entry, ch){
    var names = [ch.name].concat(ch.aliases);
    for (var i = 0; i < names.length; i++) {
      if (entry.t === names[i]) { entry.t = title(ch); return; }
      var prefix = names[i] + ' (সাহিত্যমেলা ';
      if (entry.t.indexOf(prefix) === 0 &&
          /^[০-৯]+\)$/.test(entry.t.slice(prefix.length))) {
        entry.t = title(ch); return;
      }
    }
  }
  function newEntry(ch){
    return { t: title(ch), videoId: ch.videoId,
      n: ['সাহিত্যমেলা অধ্যায় ' + bn(ch.no) + ' — ' + ch.name + '। Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],
      topics: ['লেখক/কবি পরিচিতি', 'মূল বিষয় আলোচনা', 'মূলভাব ও নামকরণ', 'পরীক্ষার গুরুত্বপূর্ণ প্রশ্ন'] };
  }
  function apply(){
    var a = window.AEH;
    if (!a || typeof a.chapterLibraryData !== 'function') return false;
    var data = a.chapterLibraryData();
    if (!data || !data.VIII || !Array.isArray(data.VIII.Bengali)) return false;
    var list = data.VIII.Bengali, patched = 0, added = 0, cleared = 0;
    CHAPTERS.forEach(function(ch, idx){
      var foundIdx = findIndex(list, function(e){ return matches(e, ch); });
      var entry;
      if (foundIdx >= 0) {
        entry = list[foundIdx];
        normaliseTitle(entry, ch);
        entry.videoId = ch.videoId;
        patched++;
      } else {
        entry = newEntry(ch);
        /* Insert in chapter order: after the previous chapter entry
           (ch8 for ch9, else the chapter before this one, which the
           loop has already patched/inserted); failing that, before
           the next existing chapter; failing that, at the front if
           no সাহিত্যমেলা block exists yet, else at the end. */
        var prevIdx = idx === 0
          ? findIndex(list, function(e){ return e && typeof e.t === 'string' && startsWithName(e.t, PREV_NAME); })
          : findIndex(list, function(e){ return matches(e, CHAPTERS[idx - 1]); });
        if (prevIdx >= 0) list.splice(prevIdx + 1, 0, entry);
        else {
          var nextIdx = -1;
          for (var j = idx + 1; j < CHAPTERS.length && nextIdx < 0; j++)
            nextIdx = findIndex(list, function(e){ return matches(e, CHAPTERS[j]); });
          if (nextIdx >= 0) list.splice(nextIdx, 0, entry);
          else if (patched === 0 && added === 0) list.unshift(entry);
          else list.push(entry);
        }
        added++;
      }
      /* Duplicate guard: this videoId may live only on `entry`. */
      list.forEach(function(e){
        if (e !== entry && e && e.videoId === ch.videoId) { delete e.videoId; cleared++; }
      });
    });
    /* Reorder the 13 matched entries into chapter order (live list may
       still hold the old 11 ছন্নছাড়া / 12 পল্লীসমাজ sequence; renumbering
       alone would leave them swapped on screen). */
    var ordered = CHAPTERS.map(function(ch){
      return list[findIndex(list, function(e){ return matches(e, ch); })];
    }).filter(Boolean);
    if (ordered.length === CHAPTERS.length) {
      var firstIdx = Math.min.apply(null, ordered.map(function(e){ return list.indexOf(e); }));
      ordered.forEach(function(e){ list.splice(list.indexOf(e), 1); });
      list.splice.apply(list, [firstIdx, 0].concat(ordered));
    }
    window.AEH_V207 = { chapters: CHAPTERS.map(function(c){ return {no:c.no, t:title(c), videoId:c.videoId}; }),
      patched: patched, added: added, clearedDuplicates: cleared,
      orderUncertain: [11, 12], totalViiiBengali: list.length };
    return true;
  }
  if (!apply()) {
    var tries = 0, t = setInterval(function(){
      if (apply() || ++tries > 80) { clearInterval(t);
        if (!window.AEH_V207 && window.console) console.warn('v207: AEH chapter data not found.'); }
    }, 100);
  }
})();
