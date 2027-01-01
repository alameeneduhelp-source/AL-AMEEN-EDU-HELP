/* AL AMEEN EDU HELP embed batch18+19: 14 new public videos (IX Bengali 27-29, VI Mathematics 25-28, VII Mathematics 22, VIII Mathematics 1-6) */
(function(){'use strict';
var ITEMS=[
{cls:'IX',sub:'Bengali',no:27,name:'এই তার পরিচয়',aliases:[],videoId:'IWxzhWIarpA'},
{cls:'IX',sub:'Bengali',no:28,name:'ছুটি',aliases:[],videoId:'lyQfM-ZzKdU'},
{cls:'IX',sub:'Bengali',no:29,name:'চন্দ্রনাথ',aliases:[],videoId:'WteRrDo8LUo'},
{cls:'VI',sub:'Mathematics',no:25,name:'মজার অঙ্ক',aliases:[],videoId:'lOusOpRpdV8'},
{cls:'VI',sub:'Mathematics',no:26,name:'সুষম ঘনবস্তু',aliases:['সুষম'],videoId:'S3n4OTgixnU'},
{cls:'VI',sub:'Mathematics',no:27,name:'ভগ্নাংশ দশমিক',aliases:['ভগ্নাংশ ও দশমিক','দশমিক ভগ্নাংশ','ভগ্নাংশ'],videoId:'lC152EFjfFM'},
{cls:'VI',sub:'Mathematics',no:28,name:'মিলিয়ে দেখি',aliases:[],videoId:'WQE4TOmSMU0'},
{cls:'VII',sub:'Mathematics',no:22,name:'সমীকরণ',aliases:['এক চলবিশিষ্ট সমীকরণ','সমীকরণ গঠন'],videoId:'bfmUYtf8s9o'},
{cls:'VIII',sub:'Mathematics',no:1,name:'পূর্বপাঠ',aliases:['পূর্ব পাঠ'],videoId:'QKUi0QiUPc4'},
{cls:'VIII',sub:'Mathematics',no:2,name:'বৃত্তলেখ',aliases:[],videoId:'0OTBscf9rTI'},
{cls:'VIII',sub:'Mathematics',no:3,name:'মূলদ সংখ্যা',aliases:[],videoId:'WEoizBwvAlk'},
{cls:'VIII',sub:'Mathematics',no:4,name:'বহুপদী',aliases:['বহুপদী সংখ্যামালা'],videoId:'RCr4XmoP6Bc'},
{cls:'VIII',sub:'Mathematics',no:5,name:'ঘনফল',aliases:['ঘনফল নির্ণয়'],videoId:'pbXrlKkWjk4'},
{cls:'VIII',sub:'Mathematics',no:6,name:'পূরক সম্পূরক',aliases:['পূরক ও সম্পূরক','পূরক কোণ','সম্পূরক'],videoId:'1UlqN2PuFfM'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;var d=a.chapterLibraryData();if(!d)return false;var patched=0,added=0,cleared=0;ITEMS.forEach(function(it){if(!d[it.cls])d[it.cls]={};if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};var idx=(it.no>0&&it.no-1<list.length)?it.no-1:list.length;list.splice(idx,0,entry);added++;}else patched++;entry.videoId=it.videoId;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});window.AEH_VIDEO_EMBED_BATCH18_19_20270101={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}})();
