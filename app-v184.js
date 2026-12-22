/* AL AMEEN EDU HELP v184 — Class IX Bengali সাহিত্য সঞ্চয়ন ch22-29 video embed
   Prepared 2026-12-22 morning. Load AFTER app-v183.js (live v183 on
   2026-12-21; if live has moved past v183, renumber this file/cache
   and never overwrite parallel work).
   Own-channel (@alameeneduhelp) public uploads only, published
   2026-12-21, playlist PLXL6RyRFSFIk order 22-29.
   Matching is anchored: an existing chapter is patched only when its
   title starts with the exact chapter name followed by space/dash/end
   (so ছুটি/আমরা cannot leak into another chapter); otherwise the
   chapter is appended once. Idempotent. */
(function () {
  'use strict';
  var CHAPTERS = [
    {no:22, name:'আমরা',           videoId:'b3p0a0lKYAo'},
    {no:23, name:'নিরুদ্দেশ',      videoId:'ZZoprK3wi8w'},
    {no:24, name:'রাধারাণী',       videoId:'ZLHUkE7G1H4'},
    {no:25, name:'ব্যথার বাঁশি',   videoId:'s1dyd1Hiihc'},
    {no:26, name:'জন্মভূমি আজ',    videoId:'mXOyUF6EfAs'},
    {no:27, name:'এই তার পরিচয়',  videoId:'fEUfmo7DTdw'},
    {no:28, name:'ছুটি',           videoId:'vHLChju5tco'},
    {no:29, name:'চন্দ্রনাথ',      videoId:'ir0IyaPKUKM'}
  ];
  var BN = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  function bn(n){ return String(n).split('').map(function(d){return BN[+d];}).join(''); }
  function title(ch){ return ch.name + ' (সাহিত্য সঞ্চয়ন ' + bn(ch.no) + ')'; }
  function matches(entry, ch){
    if (!entry || typeof entry.t !== 'string') return false;
    var t = entry.t;
    if (t === title(ch)) return true;
    if (t.indexOf(ch.name) === 0) {
      var next = t.charAt(ch.name.length);
      if (next === '' || next === ' ' || next === '—' || next === '-' || next === '(') return true;
    }
    return false;
  }
  function apply(){
    var a = window.AEH;
    if (!a || typeof a.chapterLibraryData !== 'function') return false;
    var data = a.chapterLibraryData();
    if (!data || !data.IX || !Array.isArray(data.IX.Bengali)) return false;
    var list = data.IX.Bengali, patched = 0, added = 0;
    CHAPTERS.forEach(function(ch){
      var found = null;
      for (var i = 0; i < list.length; i++) if (matches(list[i], ch)) { found = list[i]; break; }
      if (found) { found.videoId = ch.videoId; patched++; }
      else {
        list.push({ t: title(ch), videoId: ch.videoId,
          n: ['সাহিত্য সঞ্চয়ন অধ্যায় ' + bn(ch.no) + ' — ' + ch.name + '। Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],
          topics: ['লেখক/কবি পরিচিতি', 'মূল বিষয় আলোচনা', 'মূলভাব ও নামকরণ', 'পরীক্ষার গুরুত্বপূর্ণ প্রশ্ন'] });
        added++;
      }
    });
    window.AEH_V184 = { chapters: CHAPTERS.map(function(c){ return {no:c.no, t:title(c), videoId:c.videoId}; }),
      patched: patched, added: added, totalIxBengali: list.length };
    return true;
  }
  if (!apply()) {
    var tries = 0, t = setInterval(function(){
      if (apply() || ++tries > 80) { clearInterval(t);
        if (!window.AEH_V184 && window.console) console.warn('v184: AEH chapter data not found.'); }
    }, 100);
  }
})();
