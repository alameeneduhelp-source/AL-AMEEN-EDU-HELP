/* AL AMEEN EDU HELP v183 — Class IX Bengali সাহিত্য সঞ্চয়ন ch9-21 video embed
   Prepared 2026-12-21. Load AFTER the current last overlay (live was
   v182 on 2026-12-21 morning; if live has moved past v182, renumber
   this file/cache and never overwrite parallel work).
   Own-channel (@alameeneduhelp) public uploads only, playlist
   PLXL6RyRFSFIk order 9-21. Matching is anchored: an existing chapter
   is patched only when its title starts with the exact chapter name
   (so short titles ঘর/নোঙর/বর্ষা/খেয়া/চিঠি cannot leak into another
   chapter); otherwise the chapter is appended once. Idempotent. */
(function () {
  'use strict';
  var CHAPTERS = [
    {no:9,  name:'ঝোড়ো সাধু',        author:'মহাশ্বেতা দেবী',          videoId:'u166HD5ZulA'},
    {no:10, name:'পথে প্রবাসে',      author:'অন্নদাশঙ্কর রায়',        videoId:'eD98yWVuZUo'},
    {no:11, name:'হিমালয় দর্শন',     author:'বেগম রোকেয়া',            videoId:'GQsb093qK7w'},
    {no:12, name:'ঘর',                author:'অমিয় চক্রবর্তী',          videoId:'FYC5USNSh0U'},
    {no:13, name:'নোঙর',              author:'অজিত দত্ত',               videoId:'kTXHF_FjQ3Y'},
    {no:14, name:'পালামৌ',            author:'সঞ্জীবচন্দ্র চট্টোপাধ্যায়', videoId:'SLa5IgDR8Nw'},
    {no:15, name:'আকাশে সাতটি তারা', author:'জীবনানন্দ দাশ',           videoId:'eKcr-shw_Mk'},
    {no:16, name:'বর্ষা',              author:'প্রমথ চৌধুরী',            videoId:'1-oQFZakvl8'},
    {no:17, name:'খেয়া',              author:'রবীন্দ্রনাথ ঠাকুর',       videoId:'heMAAXKCXow'},
    {no:18, name:'আবহমান',            author:'নীরেন্দ্রনাথ চক্রবর্তী',  videoId:'OlN8Fgo2WiQ'},
    {no:19, name:'উপোস',              author:'বিভূতিভূষণ মুখোপাধ্যায়', videoId:'-S27zt15VOQ'},
    {no:20, name:'চিঠি',              author:'স্বামী বিবেকানন্দ',        videoId:'5dIku_iwkZI'},
    {no:21, name:'ভাঙার গান',         author:'কাজী নজরুল ইসলাম',        videoId:'cEXNpDI4q8Y'}
  ];
  var BN = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  function bn(n){ return String(n).split('').map(function(d){return BN[+d];}).join(''); }
  function title(ch){ return ch.name + ' — ' + ch.author + ' (সাহিত্য সঞ্চয়ন ' + bn(ch.no) + ')'; }
  function matches(entry, ch){
    if (!entry || typeof entry.t !== 'string') return false;
    var t = entry.t;
    if (t === title(ch)) return true;
    // anchored start: exact name followed by space, dash or end
    if (t.indexOf(ch.name) === 0) {
      var next = t.charAt(ch.name.length);
      if (next === '' || next === ' ' || next === '—' || next === '-') return true;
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
          n: ['সাহিত্য সঞ্চয়ন অধ্যায় ' + bn(ch.no) + ' — ' + ch.name + ' (' + ch.author + ')। Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],
          topics: ['লেখক/কবি পরিচিতি', 'মূল বিষয় আলোচনা', 'মূলভাব ও নামকরণ', 'পরীক্ষার গুরুত্বপূর্ণ প্রশ্ন'] });
        added++;
      }
    });
    window.AEH_V183 = { chapters: CHAPTERS.map(function(c){ return {no:c.no, t:title(c), videoId:c.videoId}; }),
      patched: patched, added: added, totalIxBengali: list.length };
    return true;
  }
  if (!apply()) {
    var tries = 0, t = setInterval(function(){
      if (apply() || ++tries > 80) { clearInterval(t);
        if (!window.AEH_V183 && window.console) console.warn('v183: AEH chapter data not found.'); }
    }, 100);
  }
})();
