/* AL AMEEN EDU HELP — embed batch10+11: 13 new public videos (2027-01-01)
   Load LAST after batch1-9 embeds, science/modal fix, ALL login fixes.
   Renumber above live (was v316 -> v317); never overwrite parallel work.
   DEPLOY SAFETY: script tag ONLY immediately before FINAL </body>
   via rfind/tail inspection, never first-match (login-break lesson).
   Anchored alias matching, duplicate guard, idempotent.
   X Math21, X Physical 8.2-8.4 (sub-chapters of ch8 রাসায়নিক বিক্রিয়া/
   পর্যায় সারণি sequence, appended in order), X Life4-5. */
(function(){'use strict';
var ITEMS=[
 {cls:'X',sub:'Mathematics',no:21,name:'মধ্যসমানুপাতী অঙ্কন',aliases:['মধ্যসমানুপাতী','Mean Proportional'],videoId:'0d_pbWSd9Bw'},
 {cls:'X',sub:'Physical Science',no:0,name:'আয়নীয় ও সমযোজী বন্ধন',aliases:['আয়নীয় ও সমযোজী','Ionic and Covalent'],videoId:'QFikLf-tgFc'},
 {cls:'X',sub:'Physical Science',no:0,name:'তড়িৎপ্রবাহ ও তড়িৎবিশ্লেষণ',aliases:['তড়িৎপ্রবাহ','তড়িৎবিশ্লেষণ','Electrolysis'],videoId:'xiwOM0ePoZE'},
 {cls:'X',sub:'Physical Science',no:0,name:'অজৈব রসায়ন',aliases:['Inorganic Chemistry'],videoId:'m4Cfx5RFYcM'},
 {cls:'X',sub:'Life Science',no:4,name:'অভিব্যক্তি ও অভিযোজন',aliases:['অভিব্যক্তি','Evolution and Adaptation'],videoId:'C28yxP4pono'},
 {cls:'X',sub:'Life Science',no:5,name:'পরিবেশ, সম্পদ ও তাদের সংরক্ষণ',aliases:['পরিবেশ সম্পদ সংরক্ষণ','পরিবেশ, সম্পদ ও তার সংরক্ষণ','Environment and Conservation'],videoId:'GLFOKy3Xinc'},
{cls:'X',sub:'Mathematics',no:22,name:'পিথাগোরাসের উপপাদ্য',aliases:['Pythagoras'],videoId:'q2Rb3_3NCAM'},
{cls:'X',sub:'Mathematics',no:23,name:'ত্রিকোণমিতিক অনুপাত ও অভেদাবলি',aliases:['ত্রিকোণমিতিক অনুপাত'],videoId:'V4LHmQVabHU'},
{cls:'X',sub:'Mathematics',no:24,name:'পূরক কোণের ত্রিকোণমিতিক অনুপাত',aliases:['পূরক কোণ'],videoId:'oU3Dw-UuK0Q'},
{cls:'X',sub:'Mathematics',no:25,name:'উচ্চতা ও দূরত্ব',aliases:['Heights and Distances'],videoId:'TdN-KJBbPTQ'},
{cls:'X',sub:'Mathematics',no:26,name:'রাশিবিজ্ঞান',aliases:['গড় মধ্যমা','Statistics'],videoId:'GGnVSQak0Ho'},
{cls:'X',sub:'Physical Science',no:0,name:'ধাতুবিদ্যা',aliases:['Metallurgy'],videoId:'59RL38ADE58'},
{cls:'X',sub:'Physical Science',no:0,name:'জৈব রসায়ন',aliases:['Organic Chemistry'],videoId:'GnE5r4aZE4I'}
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
window.AEH_VIDEO_EMBED_BATCH10_20270101={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,
 ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
