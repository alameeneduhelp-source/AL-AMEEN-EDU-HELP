/* AL AMEEN EDU HELP embed batch22+23: 14 new public videos (VIII Math 21-23, IX Math 1-11) */
(function(){'use strict';
var ITEMS=[
{cls:'VIII',sub:'Mathematics',no:21,name:'ত্রিভুজ অঙ্কন',aliases:['ত্রিভুজের অঙ্কন'],videoId:'oNJX_XvbFow'},
{cls:'VIII',sub:'Mathematics',no:22,name:'সমান্তরাল অঙ্কন',aliases:['সমান্তরাল সরলরেখা অঙ্কন'],videoId:'4FKKxIWmo3g'},
{cls:'VIII',sub:'Mathematics',no:23,name:'সমান ভাগ',aliases:['সমান ভাগে ভাগ'],videoId:'ckZpjDzxcuQ'},
{cls:'IX',sub:'Mathematics',no:1,name:'বাস্তব সংখ্যা',aliases:[],videoId:'YTzzdyc1VoY'},
{cls:'IX',sub:'Mathematics',no:2,name:'সূচক',aliases:['সূচকের নিয়ম'],videoId:'V0o662dC498'},
{cls:'IX',sub:'Mathematics',no:3,name:'লেখচিত্র',aliases:[],videoId:'f5wd0o0kOwI'},
{cls:'IX',sub:'Mathematics',no:4,name:'স্থানাঙ্ক',aliases:['স্থানাঙ্ক জ্যামিতি'],videoId:'jsuxpzfNC5I'},
{cls:'IX',sub:'Mathematics',no:5,name:'সহসমীকরণ',aliases:['সহ-সমীকরণ'],videoId:'If0Qq05Ldlo'},
{cls:'IX',sub:'Mathematics',no:6,name:'সামান্তরিক',aliases:['সামান্তরিকের ধর্ম'],videoId:'8T29Ylh89ug'},
{cls:'IX',sub:'Mathematics',no:7,name:'বহুপদী',aliases:['বহুপদী সংখ্যামালা'],videoId:'M3rU2YoD2Rg'},
{cls:'IX',sub:'Mathematics',no:8,name:'উৎপাদক',aliases:['উৎপাদকে বিশ্লেষণ'],videoId:'cVVs4FCioI4'},
{cls:'IX',sub:'Mathematics',no:9,name:'ভেদক',aliases:['ভেদকের ধর্ম'],videoId:'quYTLfd53lo'},
{cls:'IX',sub:'Mathematics',no:10,name:'লাভ ক্ষতি',aliases:['লাভ ও ক্ষতি'],videoId:'re9_JhVYsgU'},
{cls:'IX',sub:'Mathematics',no:11,name:'রাশিবিজ্ঞান',aliases:[],videoId:'WiPlfqB8ENM'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;var d=a.chapterLibraryData();if(!d)return false;var patched=0,added=0,cleared=0;ITEMS.forEach(function(it){if(!d[it.cls])d[it.cls]={};if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};var idx=(it.no>0&&it.no-1<list.length)?it.no-1:list.length;list.splice(idx,0,entry);added++;}else patched++;entry.videoId=it.videoId;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});window.AEH_VIDEO_EMBED_BATCH22_23_20270101={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}})();
