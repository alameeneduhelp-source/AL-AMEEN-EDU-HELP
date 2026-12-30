/* AL AMEEN EDU HELP — embed batch7: 18 new public videos (2026-12-31)
   Load LAST after batch1-6 embeds, science/modal fix, ALL login fixes.
   Renumber above live (was v313); never overwrite parallel work.
   DEPLOY SAFETY: script tag ONLY immediately before FINAL </body>
   via rfind/tail inspection, never first-match (login-break lesson).
   Anchored alias matching, duplicate guard, idempotent.
   VIII12-17 new versions replace old ids in app entries.
   X Geography map pointing = practice entry appended, NOT a chapter. */
(function(){'use strict';
var ITEMS=[
 {cls:'VIII',sub:'Bengali',no:12,name:'ছন্নছাড়া',aliases:[],videoId:'kGjOs9APWb4'},
 {cls:'VIII',sub:'Bengali',no:13,name:'গাছের কথা',aliases:[],videoId:'B8PA8lzKc5I'},
 {cls:'VIII',sub:'Bengali',no:14,name:'হাওয়ার গান',aliases:[],videoId:'hoLZiC_VSmo'},
 {cls:'VIII',sub:'Bengali',no:15,name:'কী করে বুঝব',aliases:['কি করে বুঝব'],videoId:'o0sJwDPh0FM'},
 {cls:'VIII',sub:'Bengali',no:16,name:'পাড়াগাঁর দু-পহর ভালোবাসি',aliases:['পাড়াগাঁর দু-পহর','পাড়াগাঁর দু-প্রহর','দু-পহর'],videoId:'VO3W49peLHY'},
 {cls:'VIII',sub:'Bengali',no:17,name:'নাটোরের কথা',aliases:[],videoId:'IZjo4Xhoqyg'},
 {cls:'VI',sub:'Mathematics',no:10,name:'আবৃত্ত দশমিক সংখ্যা',aliases:['আবৃত্ত দশমিক','Recurring Decimal'],videoId:'Lhgq6LMHD3w'},
 {cls:'VI',sub:'Mathematics',no:11,name:'সুষম ঘনবস্তু',aliases:['Regular Solids'],videoId:'laBYPOO41ew'},
 {cls:'VI',sub:'Mathematics',no:12,name:'তিনটি সংখ্যার গসাগু ও লসাগু',aliases:['তিনটি সংখ্যার গ.সা.গু. ও ল.সা.গু.','HCF and LCM'],videoId:'by7DZJTDVDM'},
 {cls:'VII',sub:'Mathematics',no:13,name:'সমান্তরাল সরলরেখা ও ভেদক',aliases:['সমান্তরাল সরলরেখা ও ছেদক','Parallel Lines and Transversals'],videoId:'_l8bsmpvNV8'},
 {cls:'VII',sub:'Mathematics',no:14,name:'ত্রিভুজের ধর্ম',aliases:['Properties of Triangles'],videoId:'ME0jqmFJv1k'},
 {cls:'VII',sub:'Mathematics',no:15,name:'সময় ও দূরত্ব',aliases:['Time and Distance'],videoId:'n-_2pBdwvCo'},
 {cls:'X',sub:'Mathematics',no:13,name:'ভেদ',aliases:['Variation'],videoId:'PE8YKiydHDM'},
 {cls:'X',sub:'Mathematics',no:14,name:'অংশীদারি কারবার',aliases:['Partnership Business'],videoId:'U3x6Jvj9AHE'},
 {cls:'X',sub:'Mathematics',no:15,name:'বৃত্তের স্পর্শক উপপাদ্য',aliases:['স্পর্শক উপপাদ্য','Tangent Theorems'],videoId:'_fQJ87sTLUc'},
 {cls:'X',sub:'History',no:8,name:'উত্তর-ঔপনিবেশিক ভারত',aliases:['Post-Colonial India'],videoId:'Rt_NhSQL0oE'},
 {cls:'X',sub:'Geography',no:7,name:'উপগ্রহ চিত্র ও ভূবৈচিত্র্যসূচক মানচিত্র',aliases:['উপগ্রহ চিত্র','Satellite Imagery'],videoId:'z4kWsa5ln1E'},
 {cls:'X',sub:'Geography',no:0,name:'মানচিত্র চিহ্নিতকরণ (Practice)',aliases:['ভারতের মানচিত্র চিহ্নিতকরণ','Map Pointing Practice'],videoId:'moz8dXxIwXU'}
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
window.AEH_VIDEO_EMBED_BATCH7_20261231={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,
 ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
