/* AL AMEEN EDU HELP — embed batch2: 28 new public videos (2026-12-30)
   Load LAST, after all previous overlays incl. batch1 embeds (v294).
   Renumber file/cache/marker above live version at deploy; never
   overwrite parallel work. Anchored alias matching, duplicate guard,
   idempotent. Missing chapter -> inserted at chapter position
   (numbered) or appended (topic entries IX Heart/Kidney, X Control). */
(function(){'use strict';
var ITEMS=[
 {cls:'VI',sub:'Bengali',no:1,name:'ভরদুপুরে',aliases:[],videoId:'NAUuk7PlFjE'},
 {cls:'VI',sub:'Bengali',no:2,name:'সেনাপতি শংকর',aliases:['সেনাপতি শঙ্কর'],videoId:'lphqlHv5Gmg'},
 {cls:'VI',sub:'Bengali',no:3,name:'পাইন দাঁড়িয়ে',aliases:['পাইনে দাঁড়িয়ে'],videoId:'i8vajJBjNTM'},
 {cls:'VI',sub:'Bengali',no:4,name:'মন-ভালো-করা',aliases:['মন ভালো করা'],videoId:'sD0EHG7-a5k'},
 {cls:'VI',sub:'Bengali',no:5,name:'পশু-পাখির ভাষা',aliases:['পশুপাখির ভাষা'],videoId:'US4AnlLQdfs'},
 {cls:'VI',sub:'Bengali',no:6,name:'ঘাস ফড়িং',aliases:['ঘাসফড়িং'],videoId:'tLLYSY4rOS0'},
 {cls:'V',sub:'Mathematics',no:1,name:'আগের পড়া মনে করি',aliases:[],videoId:'NtJR8H9lnLI'},
 {cls:'V',sub:'Mathematics',no:2,name:'গ্রামের জনসংখ্যা',aliases:[],videoId:'upVATaoHn30'},
 {cls:'V',sub:'Mathematics',no:3,name:'কার্ড দিয়ে হিসাব',aliases:[],videoId:'zaTOg9chYvk'},
 {cls:'VII',sub:'Mathematics',no:1,name:'পূর্বপাঠের পুনরালোচনা',aliases:['পূর্ব পাঠের পুনরালোচনা'],videoId:'O7_67msuSSU'},
 {cls:'VII',sub:'Mathematics',no:2,name:'অনুপাত',aliases:[],videoId:'vz9_rd-xGug'},
 {cls:'VII',sub:'Mathematics',no:3,name:'সমানুপাত',aliases:[],videoId:'BpG_wcatl7U'},
 {cls:'IX',sub:'Life Science',no:0,name:'হৃৎপিণ্ড ও রক্ত সংবহন',aliases:['হৃদপিণ্ড ও রক্ত সংবহন','হৃৎপিণ্ড','হৃদপিণ্ড','রক্ত সংবহন','Heart and Circulation'],videoId:'piwcDr0f7J4'},
 {cls:'IX',sub:'Life Science',no:0,name:'বৃক্ক ও রেচন',aliases:['বৃক্ক','রেচন','Kidney and Excretion'],videoId:'QY8A4xqgd8E'},
 {cls:'X',sub:'Life Science',no:0,name:'জীবজগতে নিয়ন্ত্রণ ও সমন্বয়',aliases:['নিয়ন্ত্রণ ও সমন্বয়','Control and Coordination'],videoId:'uUWQvdV6Qyk'},
 {cls:'VIII',sub:'Bengali',no:22,name:'শিকল-পরার গান',aliases:['শিকল পরার গান'],videoId:'fR7CDEQL08c'},
 {cls:'VIII',sub:'Bengali',no:1,name:'বোঝাপড়া',aliases:[],videoId:'AWO_bIMwhjg'},
 {cls:'VIII',sub:'Bengali',no:2,name:'অদ্ভুত আতিথেয়তা',aliases:[],videoId:'BgNyJH6Uun8'},
 {cls:'VIII',sub:'Bengali',no:3,name:'চন্দ্রগুপ্ত',aliases:[],videoId:'1Pxp58TO2f0'},
 {cls:'V',sub:'Bengali',no:4,name:'এতোয়া মুন্ডা',aliases:['এতোয়া মুণ্ডা'],videoId:'2xnv-TU0j3k'},
 {cls:'V',sub:'Bengali',no:5,name:'পাখির কাছে ফুলের কাছে',aliases:[],videoId:'tDDyJgCjULI'},
 {cls:'V',sub:'Bengali',no:6,name:'বিমলার অভিমান',aliases:[],videoId:'vHbhpWOcqG8'},
 {cls:'VII',sub:'Bengali',no:4,name:'বঙ্গভূমির প্রতি',aliases:[],videoId:'ohXOrGvGuMo'},
 {cls:'VII',sub:'Bengali',no:5,name:'মাতৃভাষা',aliases:[],videoId:'fnAXbNtnTls'},
 {cls:'VII',sub:'Bengali',no:6,name:'একুশের কবিতা',aliases:[],videoId:'VSLynjTYH1g'},
 {cls:'X',sub:'Mathematics',no:4,name:'আয়তঘন',aliases:['Rectangular Parallelepiped','Cuboid'],videoId:'YjgXy2ku9zk'},
 {cls:'X',sub:'Mathematics',no:5,name:'অনুপাত ও সমানুপাত',aliases:['Ratio and Proportion'],videoId:'JDViTGx1pn4'},
 {cls:'X',sub:'Mathematics',no:6,name:'চক্রবৃদ্ধি সুদ',aliases:['Compound Interest'],videoId:'t4jVYyqfCzA'}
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
window.AEH_VIDEO_EMBED_BATCH2_20261230={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,
 ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
