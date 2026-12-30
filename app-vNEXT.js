/* AL AMEEN EDU HELP — embed batch4: 18 new public videos (2026-12-30)
   Load LAST, after all previous overlays incl. batch1 (v294) and
   batch2+3 embeds and ALL login-fix overlays. Renumber file/cache/
   marker above live version at deploy; never overwrite parallel work.
   DEPLOY SAFETY: insert script tag ONLY immediately before FINAL
   </body>, outside any inline script/string (2026-12-30 login-break
   lesson). Anchored alias matching, duplicate guard, idempotent.
   Missing chapter -> inserted at chapter-number position. */
(function(){'use strict';
var ITEMS=[
 {cls:'V',sub:'Bengali',no:10,name:'লিমেরিক',aliases:[],videoId:'70zcxZ3SwrY'},
 {cls:'V',sub:'Bengali',no:11,name:'ঝড়',aliases:[],videoId:'sI_h5E0vUsg'},
 {cls:'V',sub:'Bengali',no:12,name:'মধু আনতে বাঘের মুখে',aliases:[],videoId:'iXVg5oYC7yc'},
 {cls:'VI',sub:'Bengali',no:10,name:'হাট',aliases:[],videoId:'l0Q2UBIdRMM'},
 {cls:'VI',sub:'Bengali',no:11,name:'মাটির ঘরে দেয়ালচিত্র',aliases:['মাটির ঘরে দেওয়ালচিত্র'],videoId:'GXxAbWA5oyU'},
 {cls:'VIII',sub:'Bengali',no:4,name:'বনভোজনের ব্যাপার',aliases:[],videoId:'MIO7bbMQOE8'},
 {cls:'VIII',sub:'Bengali',no:5,name:'সবুজ জামা',aliases:[],videoId:'WCO8n4Q4mZU'},
 {cls:'VII',sub:'Bengali',no:10,name:'আঁকা, লেখা',aliases:['আঁকা লেখা','আঁকা,লেখা'],videoId:'6OVz9a8zTCY'},
 {cls:'VII',sub:'Bengali',no:11,name:'খোকনের প্রথম ছবি',aliases:[],videoId:'rq-flVkNfBU'},
 {cls:'V',sub:'Mathematics',no:4,name:'সমান ভাগ গ.সা.গু.',aliases:['সমান ভাগ','গ.সা.গু.','গসাগু'],videoId:'6o8qVG29UCE'},
 {cls:'V',sub:'Mathematics',no:5,name:'মিষ্টিমুখ হোক ল.সা.গু.',aliases:['মিষ্টিমুখ হোক','ল.সা.গু.','লসাগু'],videoId:'Df9LOi3XDmw'},
 {cls:'V',sub:'Mathematics',no:6,name:'বড়ো সংখ্যার হিসাব',aliases:['বড় সংখ্যার হিসাব'],videoId:'UYlk_WHiMBU'},
 {cls:'VII',sub:'Mathematics',no:4,name:'পূর্ণসংখ্যার যোগ বিয়োগ গুণ ভাগ',aliases:['পূর্ণসংখ্যা','Integers'],videoId:'gKL5ZrpOKLE'},
 {cls:'VII',sub:'Mathematics',no:5,name:'সূচকের ধারণা',aliases:['সূচক','Indices'],videoId:'O3CBtZKTfSo'},
 {cls:'VII',sub:'Mathematics',no:6,name:'বীজগাণিতিক প্রক্রিয়া',aliases:['Algebraic Operations'],videoId:'jIaEWQyPyCM'},
 {cls:'X',sub:'Mathematics',no:7,name:'বৃত্তস্থ কোণ',aliases:['বৃত্তস্থ কোণ সম্পর্কিত উপপাদ্য','Angles in a Circle'],videoId:'grYgTWkgj2E'},
 {cls:'X',sub:'Mathematics',no:8,name:'লম্ব বৃত্তাকার চোঙ',aliases:['Right Circular Cylinder'],videoId:'iKQhdDO6s6c'},
 {cls:'X',sub:'Mathematics',no:9,name:'দ্বিঘাত করণী',aliases:['Quadratic Surds'],videoId:'xTg7jUe6KlU'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;
var d=a.chapterLibraryData();if(!d)return false;
var patched=0,added=0,cleared=0;
ITEMS.forEach(function(it){
 if(!d[it.cls])d[it.cls]={};
 if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];
 var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;
 list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});
 if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};
  var idx=(it.no>0&&it.no-1<list.length)?it.no-1:list.length;
  list.splice(idx,0,entry);added++;}else patched++;
 entry.videoId=it.videoId;
 Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){
  (d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});
});
window.AEH_VIDEO_EMBED_BATCH4_20261230={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,
 ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
