/* AL AMEEN EDU HELP — embed batch6: 18 new public videos (2026-12-31)
   Load LAST after batch1-5 embeds, science/modal fix, ALL login fixes.
   Renumber above live; never overwrite parallel work.
   DEPLOY SAFETY: script tag ONLY immediately before FINAL </body>
   via rfind/tail inspection, never first-match (login-break lesson).
   Anchored alias matching, duplicate guard, idempotent.
   VIII9-11 new versions replace old ids in app entries.
   VI/VII/X Math + X Geography English registry aliases; missing
   chapter inserted at textbook-number position. */
(function(){'use strict';
var ITEMS=[
 {cls:'VIII',sub:'Bengali',no:9,name:'একটি চড়ুই পাখি',aliases:[],videoId:'xcJS_FaXcWc'},
 {cls:'VIII',sub:'Bengali',no:10,name:'দাঁড়াও',aliases:[],videoId:'nLNGINkhj04'},
 {cls:'VIII',sub:'Bengali',no:11,name:'পল্লীসমাজ',aliases:[],videoId:'Jfcbg9veg3o'},
 {cls:'V',sub:'Bengali',no:13,name:'মায়াতরু',aliases:[],videoId:'IEnTNXFMKnY'},
 {cls:'V',sub:'Bengali',no:14,name:'ফণীমনসা ও বনের পরি',aliases:[],videoId:'v8ijtoaods4'},
 {cls:'V',sub:'Bengali',no:15,name:'বৃষ্টি পড়ে টাপুর টুপুর',aliases:[],videoId:'WiQywG8U0X8'},
 {cls:'VI',sub:'Mathematics',no:7,name:'দশমিক ভগ্নাংশের গুণ ও ভাগ',aliases:['দশমিক ভগ্নাংশ'],videoId:'Y2yRDXyYvKg'},
 {cls:'VI',sub:'Mathematics',no:8,name:'মেট্রিক পদ্ধতি',aliases:[],videoId:'y-yhLJK_u4E'},
 {cls:'VI',sub:'Mathematics',no:9,name:'শতকরা',aliases:[],videoId:'ag8yKoTDqyo'},
 {cls:'VII',sub:'Mathematics',no:10,name:'আসন্ন মান',aliases:['Approximation'],videoId:'TaT7PQA-uLk'},
 {cls:'VII',sub:'Mathematics',no:11,name:'ভগ্নাংশের বর্গমূল',aliases:['Square Root of Fractions'],videoId:'1ZSwJfDHOFE'},
 {cls:'VII',sub:'Mathematics',no:12,name:'বীজগাণিতিক সূত্রাবলি',aliases:['Algebraic Formulae', 'বীজগাণিতিক সূত্রাবলী'],videoId:'mYLLL8vlxQw'},
 {cls:'X',sub:'Mathematics',no:10,name:'বৃত্তস্থ চতুর্ভুজ',aliases:['Cyclic Quadrilateral'],videoId:'SCntMX5tVeM'},
 {cls:'X',sub:'Mathematics',no:11,name:'ত্রিভুজের পরিবৃত্ত ও অন্তর্বৃত্ত অঙ্কন',aliases:['পরিবৃত্ত ও অন্তর্বৃত্ত অঙ্কন', 'Circumcircle and Incircle'],videoId:'diPp_f-WHVk'},
 {cls:'X',sub:'Mathematics',no:12,name:'গোলক',aliases:['Sphere'],videoId:'VvWXazT0cc8'},
 {cls:'X',sub:'Geography',no:4,name:'বর্জ্য ব্যবস্থাপনা',aliases:['Waste Management'],videoId:'vsY44awh7qg'},
 {cls:'X',sub:'Geography',no:5,name:'ভারতের প্রাকৃতিক পরিবেশ',aliases:['ভারত: প্রাকৃতিক পরিবেশ', 'India Physical Environment'],videoId:'Kq0RbZqc8lk'},
 {cls:'X',sub:'Geography',no:6,name:'ভারতের অর্থনৈতিক পরিবেশ',aliases:['ভারত: অর্থনৈতিক পরিবেশ', 'India Economic Environment'],videoId:'Cbs2I0R8wdc'}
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
window.AEH_VIDEO_EMBED_BATCH6_20261231={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,
 ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
