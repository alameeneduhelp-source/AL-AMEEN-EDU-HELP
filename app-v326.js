/* AL AMEEN EDU HELP embed batch24: 4 new public videos (IX Mathematics 12-15) */
(function(){'use strict';
var ITEMS=[
{cls:'IX',sub:'Mathematics',no:12,name:'ক্ষেত্রফল',aliases:['ক্ষেত্রফলের উপপাদ্য'],videoId:'1R7OANOhLPo'},
{cls:'IX',sub:'Mathematics',no:13,name:'সমবিন্দু',aliases:['সমবিন্দু উপপাদ্য'],videoId:'ONxkg0R1y-w'},
{cls:'IX',sub:'Mathematics',no:14,name:'পিথাগোরাস',aliases:['পিথাগোরাসের উপপাদ্য'],videoId:'mhXQ6_mPRV4'},
{cls:'IX',sub:'Mathematics',no:15,name:'সম্পাদ্য',aliases:['সম্পাদ্য অঙ্কন'],videoId:'n6ZpkySrd3s'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;var d=a.chapterLibraryData();if(!d)return false;var patched=0,added=0,cleared=0;ITEMS.forEach(function(it){if(!d[it.cls])d[it.cls]={};if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};var idx=(it.no>0&&it.no-1<list.length)?it.no-1:list.length;list.splice(idx,0,entry);added++;}else patched++;entry.videoId=it.videoId;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});window.AEH_VIDEO_EMBED_BATCH24_20270101={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}})();
