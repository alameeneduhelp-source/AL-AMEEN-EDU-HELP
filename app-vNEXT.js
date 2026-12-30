/* AL AMEEN EDU HELP — embed batch5: 18 new public videos (2026-12-30)
   Load LAST, after all previous overlays incl. batch1 (v294),
   batch2+3, batch4 embeds, science/modal fix and ALL login-fix
   overlays. Renumber file/cache/marker above live version at deploy;
   never overwrite parallel work.
   DEPLOY SAFETY: insert script tag ONLY immediately before FINAL
   </body>, outside any inline script/string (2026-12-30 login-break
   lesson). Anchored alias matching, duplicate guard, idempotent.
   Missing chapter -> inserted at chapter-number position.
   VI Math: app registry order/titles (English) do NOT match textbook
   (Roman=registry23/textbook4, Algebraic Variables=registry1/
   textbook5, Fraction Mult-Div=registry19/textbook6; notes/MCQ keyed
   to registry). Bengali textbook names inserted at textbook position
   like VI Math1-3 in batch2+3; registry/notes/MCQ reorder still owed.
   X Geography1 replaces old river-topic video QItRKI_E0qc in app
   entry (same chapter); old video stays public on YouTube. */
(function(){'use strict';
var ITEMS=[
 {cls:'VIII',sub:'Bengali',no:6,name:'চিঠি',aliases:[],videoId:'LpxJf8cBLvI'},
 {cls:'VIII',sub:'Bengali',no:7,name:'পরবাসী',aliases:[],videoId:'wofrAqZ1ZFU'},
 {cls:'VIII',sub:'Bengali',no:8,name:'পথচলতি',aliases:[],videoId:'mMrChTq9H_o'},
 {cls:'V',sub:'Mathematics',no:7,name:'ভগ্নাংশ',aliases:['সমান ভাগ ভগ্নাংশ'],videoId:'-SJDz6r-sho'},
 {cls:'V',sub:'Mathematics',no:8,name:'চৌবাচ্চায় কত জল আছে দেখি',aliases:['চৌবাচ্চায় কত জল'],videoId:'8o5id5VHN40'},
 {cls:'V',sub:'Mathematics',no:9,name:'জানালায় সবুজ রং',aliases:[],videoId:'lY6M1GP9Mi8'},
 {cls:'VI',sub:'Mathematics',no:4,name:'একশত পর্যন্ত রোমান সংখ্যা',aliases:['রোমান সংখ্যা'],videoId:'yG_msTIWYYM'},
 {cls:'VI',sub:'Mathematics',no:5,name:'বীজগাণিতিক চলরাশির ধারণা',aliases:['বীজগাণিতিক চলরাশি'],videoId:'ZuHSaJmp1Vo'},
 {cls:'VI',sub:'Mathematics',no:6,name:'ভগ্নাংশকে পূর্ণসংখ্যা ও ভগ্নাংশ দিয়ে গুণ ও ভাগ',aliases:['ভগ্নাংশ গুণ-ভাগ','ভগ্নাংশের গুণ ও ভাগ'],videoId:'CBwJ2c4AduU'},
 {cls:'VII',sub:'Mathematics',no:7,name:'কম্পাসের সাহায্যে নির্দিষ্ট কোণ অঙ্কন',aliases:['নির্দিষ্ট কোণ অঙ্কন','Construction of Specific Angles with Compass','Construction of Specific Angles'],videoId:'rheR3jpQ1bU'},
 {cls:'VII',sub:'Mathematics',no:8,name:'ত্রিভুজ অঙ্কন',aliases:['Construction of Triangles'],videoId:'gjEr3YCHffw'},
 {cls:'VII',sub:'Mathematics',no:9,name:'সর্বসমতার ধারণা',aliases:['সর্বসমতা','Concept of Congruence'],videoId:'B1AyTIhTEe4'},
 {cls:'X',sub:'History',no:5,name:'বিকল্প চিন্তা ও উদ্যোগ',aliases:['Alternative Ideas and Initiatives'],videoId:'5ZuPr86dz9Y'},
 {cls:'X',sub:'History',no:6,name:'কৃষক, শ্রমিক ও বামপন্থী আন্দোলন',aliases:['কৃষক-শ্রমিক-বামপন্থী আন্দোলন','Peasant, Working Class and Left Movements in 20th Century India','Peasant, Working Class and Left Movements'],videoId:'O01NnYCkpg8'},
 {cls:'X',sub:'History',no:7,name:'নারী, ছাত্র ও প্রান্তিক আন্দোলন',aliases:['নারী-ছাত্র-প্রান্তিক আন্দোলন','Movements Organized by Women, Students and Marginal People in 20th Century India','Movements Organized by Women'],videoId:'0DsT_m021LM'},
 {cls:'X',sub:'Geography',no:1,name:'বহির্জাত প্রক্রিয়া ও ভূমিরূপ',aliases:['বহির্জাত প্রক্রিয়া','Exogenetic Processes and Resultant Landforms','Exogenetic Processes'],videoId:'cGliJbXfhMY'},
 {cls:'X',sub:'Geography',no:2,name:'বায়ুমণ্ডল',aliases:['Atmosphere'],videoId:'Si-BVsJwObI'},
 {cls:'X',sub:'Geography',no:3,name:'বারিমণ্ডল',aliases:['Hydrosphere'],videoId:'LxzagPnNCmI'}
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
window.AEH_VIDEO_EMBED_BATCH5_20261230={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,
 ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
