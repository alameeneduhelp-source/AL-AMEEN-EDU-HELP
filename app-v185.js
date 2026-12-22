/* AL AMEEN EDU HELP v185 — Class VIII Bengali সাহিত্যমেলা ch1-8 video embed
   Prepared 2026-12-22 evening. Load AFTER app-v184.js (live v184
   verified 2026-12-22 18:10 IST; if live has moved past v184,
   renumber this file/cache and never overwrite parallel work).
   Own-channel (@alameeneduhelp) public uploads only, published
   2026-12-22, playlist PLSfdV0hKugF0 order 1-8.
   Matching is anchored: an existing chapter is patched only when its
   title starts with the exact chapter name followed by space/dash/end
   (so চিঠি cannot leak into another chapter); otherwise the chapter
   is appended once. Idempotent. */
(function () {
  'use strict';
  var CHAPTERS = [
    {no:1, name:'বোঝাপড়া',          videoId:'GLKyplIS2mg'},
    {no:2, name:'অদ্ভুত আতিথেয়তা',  videoId:'BsntaMKPHdY'},
    {no:3, name:'চন্দ্রগুপ্ত',       videoId:'Ma453m6Y2gM'},
    {no:4, name:'বনভোজনের ব্যাপার',  videoId:'s3ilc1f1qrE'},
    {no:5, name:'সবুজ জামা',         videoId:'TtC2g4yJmKg'},
    {no:6, name:'চিঠি',              videoId:'Ptid_f7Fod8'},
    {no:7, name:'পরবাসী',            videoId:'g0OgO8Lt3ao'},
    {no:8, name:'পথচলতি',            videoId:'MNnuO-jBM1E'}
  ];
  var BN = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  function bn(n){ return String(n).split('').map(function(d){return BN[+d];}).join(''); }
  function title(ch){ return ch.name + ' (সাহিত্যমেলা ' + bn(ch.no) + ')'; }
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
    if (!data || !data.VIII || !Array.isArray(data.VIII.Bengali)) return false;
    var list = data.VIII.Bengali, patched = 0, added = 0, missing = [];
    CHAPTERS.forEach(function(ch){
      var found = null;
      for (var i = 0; i < list.length; i++) if (matches(list[i], ch)) { found = list[i]; break; }
      if (found) { found.videoId = ch.videoId; patched++; }
      else missing.push({ t: title(ch), videoId: ch.videoId,
          n: ['সাহিত্যমেলা অধ্যায় ' + bn(ch.no) + ' — ' + ch.name + '। Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],
          topics: ['লেখক/কবি পরিচিতি', 'মূল বিষয় আলোচনা', 'মূলভাব ও নামকরণ', 'পরীক্ষার গুরুত্বপূর্ণ প্রশ্ন'] });
    });
    if (missing.length) {
      // No সাহিত্যমেলা entries existed (list holds grammar etc.):
      // textbook chapters go first, in chapter order. If some already
      // existed, append only the missing ones after them.
      if (patched === 0) list.unshift.apply(list, missing);
      else missing.forEach(function(e){ list.push(e); });
      added = missing.length;
    }
    window.AEH_V185 = { chapters: CHAPTERS.map(function(c){ return {no:c.no, t:title(c), videoId:c.videoId}; }),
      patched: patched, added: added, totalViiiBengali: list.length };
    return true;
  }
  if (!apply()) {
    var tries = 0, t = setInterval(function(){
      if (apply() || ++tries > 80) { clearInterval(t);
        if (!window.AEH_V185 && window.console) console.warn('v185: AEH chapter data not found.'); }
    }, 100);
  }
})();
