/* AL AMEEN EDU HELP — embed batch8: 18 new public videos (2026-12-31)
   Load LAST after batch1-7 embeds, science/modal fix, ALL login fixes.
   Renumber above live (was v314); never overwrite parallel work.
   DEPLOY SAFETY: script tag ONLY immediately before FINAL </body>
   via rfind/tail inspection, never first-match (login-break lesson).
   Anchored alias matching, duplicate guard, idempotent.
   VIII18-20 new versions replace old ids in app entries. */
(function(){'use strict';
var ITEMS=[
 {cls:'VIII',sub:'Bengali',no:18,name:'গড়াই নদীর তীরে',aliases:[],videoId:'cepLWB8RZho'},
 {cls:'VIII',sub:'Bengali',no:19,name:'জেলখানার চিঠি',aliases:[],videoId:'qb5WUsdpxWQ'},
 {cls:'VIII',sub:'Bengali',no:20,name:'স্বাধীনতা',aliases:[],videoId:'e7jlnQa2YGY'},
 {cls:'V',sub:'Bengali',no:16,name:'বোকা কুমিরের কথা',aliases:[],videoId:'VBN_pdXI27M'},
 {cls:'VI',sub:'Mathematics',no:13,name:'তথ্য সাজানো ও বিচার',aliases:['Data Handling'],videoId:'lwSDPRjMJM0'},
 {cls:'VI',sub:'Mathematics',no:14,name:'রেখা, রেখাংশ, রশ্মি ও বিন্দু',aliases:['রেখা রেখাংশ রশ্মি ও বিন্দু','রেখা, রেখাংশ','Lines and Angles'],videoId:'3YY9Ve0rf60'},
 {cls:'VI',sub:'Mathematics',no:15,name:'ক্ষেত্রফল ও পরিসীমা নির্ণয়',aliases:['ক্ষেত্রফল ও পরিসীমা','Area and Perimeter'],videoId:'36Sd0LOgzMI'},
 {cls:'VII',sub:'Mathematics',no:16,name:'দ্বৈত স্তম্ভলেখ',aliases:['Double Bar Graph'],videoId:'5qnIEyY4mNQ'},
 {cls:'VII',sub:'Mathematics',no:17,name:'আয়তক্ষেত্র ও বর্গক্ষেত্রের ক্ষেত্রফল',aliases:['Area of Rectangle and Square'],videoId:'RiutS96ATAQ'},
 {cls:'VII',sub:'Mathematics',no:18,name:'প্রতিসাম্য',aliases:['Symmetry'],videoId:'-D7M-g-ZrbY'},
 {cls:'X',sub:'Mathematics',no:16,name:'লম্ব বৃত্তাকার শঙ্কু',aliases:['Right Circular Cone'],videoId:'SrcqDOuNEsQ'},
 {cls:'X',sub:'Mathematics',no:17,name:'বৃত্তের স্পর্শক অঙ্কন',aliases:['স্পর্শক অঙ্কন','Tangent Construction'],videoId:'RMfIHSllEhA'},
 {cls:'X',sub:'Mathematics',no:18,name:'সদৃশতা',aliases:['Similarity'],videoId:'d1zrw9ZwuPA'},
 {cls:'X',sub:'Physical Science',no:6,name:'চলতড়িৎ',aliases:['Current Electricity'],videoId:'igkLIW4U0gc'},
 {cls:'X',sub:'Physical Science',no:7,name:'পরমাণুর নিউক্লিয়াস',aliases:['নিউক্লিয়াস','Atomic Nucleus'],videoId:'sDX4OIXO-iA'},
 {cls:'X',sub:'Physical Science',no:8,name:'পর্যায় সারণি',aliases:['Periodic Table','পর্যায়সারণি'],videoId:'IxFgQcxVQoQ'},
 {cls:'X',sub:'Life Science',no:2,name:'জীবনের প্রবহমানতা',aliases:['Continuity of Life'],videoId:'9e_4YUnr9N4'},
 {cls:'X',sub:'Life Science',no:3,name:'বংশগতি',aliases:['Heredity'],videoId:'FVguVCyJdvc'}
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
window.AEH_VIDEO_EMBED_BATCH8_20261231={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,
 ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
