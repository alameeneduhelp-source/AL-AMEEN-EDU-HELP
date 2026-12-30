/* AL AMEEN EDU HELP — embed 16 new public videos (2026-12-30)
   Load LAST, after all previous overlays. Renumber file/cache/marker
   above live version at deploy; never overwrite parallel work.
   Anchored alias matching, duplicate guard, idempotent.
   Missing chapter -> inserted at chapter position (numbered) or
   appended (topic entries Heart/Kidney/River). */
(function(){'use strict';
var ITEMS=[
 {cls:'V',sub:'Bengali',no:1,name:'গল্পবুড়ো',aliases:[],videoId:'HmwwHLVk-_A'},
 {cls:'V',sub:'Bengali',no:2,name:'বুনো হাঁস',aliases:[],videoId:'FOB1wi2jfC8'},
 {cls:'V',sub:'Bengali',no:3,name:'দারোগাবাবু এবং হাবু',aliases:['দারোগাবাবু ও হাবু'],videoId:'7aYpOm5fAfk'},
 {cls:'VII',sub:'Bengali',no:1,name:'ছন্দে শুধু কান রাখো',aliases:[],videoId:'UPTw17XE7_o'},
 {cls:'VII',sub:'Bengali',no:2,name:'মম চিত্তে নিতি নৃত্যে',aliases:[],videoId:'59RCbP2097U'},
 {cls:'VII',sub:'Bengali',no:3,name:'পাগলা গণেশ',aliases:[],videoId:'WSNhOph8rJo'},
 {cls:'X',sub:'Life Science',no:0,name:'হৃৎপিণ্ড ও রক্ত সংবহন',aliases:['হৃৎপিণ্ড','রক্ত সংবহন','Heart and Circulation','Circulation'],videoId:'vThOUEqM1ig'},
 {cls:'X',sub:'Life Science',no:0,name:'বৃক্ক ও মূত্র তৈরি',aliases:['বৃক্ক','রেচন','Kidney and Excretion','Excretion'],videoId:'2o0Xi2LOWRg'},
 {cls:'X',sub:'Physical Science',no:0,name:'আলো',aliases:['Light'],videoId:'kdSSOt7A3x0'},
 {cls:'X',sub:'Geography',no:0,name:'নদীর কাজ ও ভূমিরূপ',aliases:['নদীর কাজ','বহির্জাত প্রক্রিয়া','Exogenetic Processes','River Landform'],videoId:'QItRKI_E0qc'},
 {cls:'X',sub:'History',no:1,name:'ইতিহাসের ধারণা',aliases:['Ideas of History'],videoId:'pu9cyxqntiA'},
 {cls:'VI',sub:'Science',no:1,name:'পরিবেশ ও জীবজগতের পারস্পরিক নির্ভরতা',aliases:['পরিবেশের সজীব উপাদানের গঠন','সজীব উপাদান'],videoId:'Ys63zY78urE'},
 {cls:'VI',sub:'Science',no:2,name:'আমাদের চারপাশের ঘটনাসমূহ',aliases:['আমাদের চারপাশের পরিবর্তন ও ঘটনা','চারপাশের ঘটনা'],videoId:'SEteOliiRCY'},
 {cls:'X',sub:'Mathematics',no:1,name:'দ্বিঘাত সমীকরণ',aliases:['Quadratic Equation','Quadratic Equations'],videoId:'UC-lvWvFyE8'},
 {cls:'X',sub:'Mathematics',no:2,name:'সরল সুদকষা',aliases:['সরল সুদ','Simple Interest'],videoId:'B6gKQRE31Yw'},
 {cls:'X',sub:'Mathematics',no:3,name:'বৃত্ত সম্পর্কিত উপপাদ্য',aliases:['বৃত্তের উপপাদ্য','Circle Theorems','Theorems Related to Circle'],videoId:'-U3I7hY9jCQ'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;
var d=a.chapterLibraryData();if(!d)return false;
var patched=0,added=0,cleared=0,missing=[];
ITEMS.forEach(function(it){
 if(!d[it.cls])d[it.cls]={};
 if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];
 var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;
 list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});
 if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};
  var idx=(it.no>0&&it.no-1<list.length)?it.no-1:list.length;
  list.splice(idx,0,entry);added++;}else patched++;
 entry.videoId=it.videoId;
 // duplicate guard across whole registry
 Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){
  (d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});
});
window.AEH_VIDEO_EMBED_20261230={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,
 ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
