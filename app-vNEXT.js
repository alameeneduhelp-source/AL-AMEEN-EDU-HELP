/* AL AMEEN EDU HELP — embed batch28: 7 important-topic videos
   (2027-01-02) X Physical Science Electricity/Heat/Chemical
   calculations/Periodic table, X Life Science diagram
   Heart/Neuron/Eye.
   Load LAST, after batch1-27 embeds (incl. v331 batch26 fix),
   science/modal fix, ALL login fixes, v327 Test Paper Solution
   and v328 summary. Renumber above live head; never overwrite
   parallel work.
   DEPLOY SAFETY: script tag ONLY immediately before FINAL
   </body> via rfind/tail inspection, never first-match
   (2026-12-30 login-break lesson). No DOM observer.

   CRITICAL (v331 root cause): AEH.chapterLibraryData() returns
   a FRESH copy on every call, so patching one returned copy is
   lost and UI stays unchanged. This overlay therefore WRAPS
   chapterLibraryData() and patches EVERY returned copy.
   Verify live by student-UI embed hrefs, not marker alone.

   Design: append/patch ONE clearly labelled important-topic
   entry at END of X Physical Science / X Life Science list;
   textbook chapter entries untouched (aliases deliberately
   longer than chapter titles, e.g. no bare 'পর্যায় সারণি').
   Idempotent (title or videoId match patches, never
   duplicates); fail-closed if subject list absent (recorded
   in marker.missing, no insert). Duplicate guard clears each
   new videoId anywhere else in that returned copy. */
(function(){'use strict';
var ITEMS=[
 {cls:'X',sub:'Physical Science',
  name:'চলতড়িৎের অঙ্ক — Electricity Numericals (Important Topic)',
  aliases:['চলতড়িৎের অঙ্ক','Electricity Numericals',
   'Madhyamik Important Topic — Electricity'],videoId:'is5p4qNSy-E'},
 {cls:'X',sub:'Physical Science',
  name:'তাপের অঙ্ক — Heat Numericals (Important Topic)',
  aliases:['তাপের অঙ্ক','Heat Numericals',
   'Madhyamik Important Topic — Heat'],videoId:'a71wCgN309Q'},
 {cls:'X',sub:'Physical Science',
  name:'রাসায়নিক গণনার অঙ্ক — Chemical Calculations (Important Topic)',
  aliases:['রাসায়নিক গণনার অঙ্ক','Chemical Calculation Numericals',
   'Madhyamik Important Topic — Chemical Calculations'],
  videoId:'xjYRMmX2ss0'},
 {cls:'X',sub:'Physical Science',
  name:'পর্যায় সারণি — Periodic Table (Important Topic)',
  aliases:['Periodic Table Important Topic',
   'Madhyamik Important Topic — Periodic Table'],
  videoId:'g1Woz4-VrvI'},
 {cls:'X',sub:'Life Science',
  name:'হৃৎপিণ্ডের ছবি — Heart Diagram (Important Topic)',
  aliases:['হৃৎপিণ্ডের ছবি','Heart Diagram',
   'Madhyamik Important Topic — Heart Diagram'],
  videoId:'zxne3NEcRs4'},
 {cls:'X',sub:'Life Science',
  name:'নিউরোনের ছবি — Neuron Diagram (Important Topic)',
  aliases:['নিউরোনের ছবি','Neuron Diagram',
   'Madhyamik Important Topic — Neuron Diagram'],
  videoId:'GgRSMojrdIM'},
 {cls:'X',sub:'Life Science',
  name:'চোখের ছবি — Eye Diagram (Important Topic)',
  aliases:['চোখের ছবি','Eye Diagram',
   'Madhyamik Important Topic — Eye Diagram'],
  videoId:'gkBoAM60Dk8'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||
 t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||
 t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function patch(d){
 if(!d||typeof d!=='object')return d;
 var patched=0,added=0,cleared=0,missing=[];
 ITEMS.forEach(function(it){
  var list=(d[it.cls]&&Array.isArray(d[it.cls][it.sub]))?d[it.cls][it.sub]:null;
  if(!list){missing.push(it.cls+'|'+it.sub+'|'+it.name);return;}
  var names=[it.name].concat(it.aliases),entry=null;
  for(var i=0;i<list.length;i++){var e=list[i];
   if(e&&((typeof e.t==='string'&&names.some(function(n){
     return starts(e.t,n);}))||e.videoId===it.videoId)){
    entry=e;break;}}
  if(!entry){entry={t:it.name};list.push(entry);added++;}
  entry.videoId=it.videoId;patched++;
  Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){
   (d[c][s]||[]).forEach(function(e){
    if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});
 });
 window.AEH_VIDEO_EMBED_BATCH28_20270102={total:ITEMS.length,
  patched:patched,added:added,clearedDuplicates:cleared,missing:missing,
  ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
 return d;}
function wrap(){var a=window.AEH;
 if(!a||typeof a.chapterLibraryData!=='function')return false;
 if(a.chapterLibraryData.__batch28Wrapped)return true;
 var orig=a.chapterLibraryData;
 var wrapped=function(){return patch(orig.apply(this,arguments));};
 wrapped.__batch28Wrapped=true;
 a.chapterLibraryData=wrapped;
 try{a.chapterLibraryData();}catch(e){}
 return true;}
if(!wrap()){var t=0,iv=setInterval(function(){
 if(wrap()||++t>80)clearInterval(iv);},100);}
})();
