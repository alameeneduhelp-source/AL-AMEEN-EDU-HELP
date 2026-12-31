/* AL AMEEN EDU HELP — embed batch9: 11 new public videos (2026-12-31)
   Load LAST after batch1-8 embeds, science/modal fix, ALL login fixes.
   Renumber above live (was v315); never overwrite parallel work.
   DEPLOY SAFETY: script tag ONLY immediately before FINAL </body>
   via rfind/tail inspection, never first-match (login-break lesson).
   Anchored alias matching, duplicate guard, idempotent.
   VIII21/IX1-2 new versions replace old ids in app entries.
   Pending upload (YouTube daily limit): X Math21, X Physical 8.2-8.4,
   X Life4-5, IX Math1-2. Custom thumbnails pending for many recent
   videos (daily thumbnail limit) — apply logo thumbnails after reset. */
(function(){'use strict';
var ITEMS=[
 {cls:'VIII',sub:'Bengali',no:21,name:'আদাব',aliases:[],videoId:'UeIoGdP3jlQ'},
 {cls:'IX',sub:'Bengali',no:1,name:'কলিঙ্গদেশে ঝড়-বৃষ্টি',aliases:['কলিঙ্গদেশে ঝড় বৃষ্টি'],videoId:'cy9WYGW9BBc'},
 {cls:'IX',sub:'Bengali',no:2,name:'ইলিয়াস',aliases:[],videoId:'HZvrgbpK2ow'},
 {cls:'VI',sub:'Mathematics',no:16,name:'নিয়ন্ত্রিত সংখ্যা ও সংখ্যারেখা',aliases:['Directed Numbers'],videoId:'72unAl9iqq8'},
 {cls:'VI',sub:'Mathematics',no:17,name:'জ্যামিতি বাক্সের উপকরণ',aliases:['Geometry Box'],videoId:'MU9fBCl1psk'},
 {cls:'VI',sub:'Mathematics',no:18,name:'বর্গমূল',aliases:['Square Root'],videoId:'vgBwm7uw7ps'},
 {cls:'VII',sub:'Mathematics',no:19,name:'উৎপাদকে বিশ্লেষণ',aliases:['Factorization','Factorisation'],videoId:'3oOfHq_vH1M'},
 {cls:'VII',sub:'Mathematics',no:20,name:'চতুর্ভুজের শ্রেণিবিভাগ',aliases:['Classification of Quadrilaterals'],videoId:'IJByq6FKDbk'},
 {cls:'VII',sub:'Mathematics',no:21,name:'চতুর্ভুজ অঙ্কন',aliases:['Construction of Quadrilaterals'],videoId:'bdrt1XFCzvY'},
 {cls:'X',sub:'Mathematics',no:19,name:'বিভিন্ন ঘনবস্তু সংক্রান্ত বাস্তব সমস্যা',aliases:['বিভিন্ন ঘনবস্তু','Solid Objects'],videoId:'cWD4jIEDnxg'},
 {cls:'X',sub:'Mathematics',no:20,name:'ত্রিকোণমিতি কোণ পরিমাপের ধারণা',aliases:['ত্রিকোণমিতি: কোণ পরিমাপের ধারণা','কোণ পরিমাপের ধারণা','Angle Measurement'],videoId:'pj1FT3S-8gY'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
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
window.AEH_VIDEO_EMBED_BATCH9_20261231={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,
 ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
