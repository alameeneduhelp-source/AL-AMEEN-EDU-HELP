/* AL AMEEN EDU HELP embed batch20+21: 14 new public videos (VIII Mathematics 7-20) */
(function(){'use strict';
var ITEMS=[
{cls:'VIII',sub:'Mathematics',no:7,name:'বিপ্রতীপ',aliases:['বিপ্রতীপ কোণ'],videoId:'KvJvPK8PGRQ'},
{cls:'VIII',sub:'Mathematics',no:8,name:'সমান্তরাল',aliases:['সমান্তরাল সরলরেখা'],videoId:'bKY6-qmErfQ'},
{cls:'VIII',sub:'Mathematics',no:9,name:'ত্রিভুজ বাহু',aliases:['ত্রিভুজের বাহু'],videoId:'1HBGoAF0zc8'},
{cls:'VIII',sub:'Mathematics',no:10,name:'ত্রৈরাশিক',aliases:[],videoId:'0bRYne0u4QI'},
{cls:'VIII',sub:'Mathematics',no:11,name:'শতকরা',aliases:[],videoId:'ls0LhjqGcnY'},
{cls:'VIII',sub:'Mathematics',no:12,name:'মিশ্রণ',aliases:[],videoId:'GZ0TnKrwiOo'},
{cls:'VIII',sub:'Mathematics',no:13,name:'উৎপাদক',aliases:['উৎপাদকে বিশ্লেষণ'],videoId:'_zYGnFSvG2k'},
{cls:'VIII',sub:'Mathematics',no:14,name:'গসাগু',aliases:['গ.সা.গু','গসাগু ও লসাগু'],videoId:'TAWHt7-8ERs'},
{cls:'VIII',sub:'Mathematics',no:15,name:'সরলীকরণ',aliases:[],videoId:'aocBz5VfEOM'},
{cls:'VIII',sub:'Mathematics',no:16,name:'ত্রিভুজ কোণ',aliases:['ত্রিভুজের কোণ'],videoId:'Cc4q0Ab8a_4'},
{cls:'VIII',sub:'Mathematics',no:17,name:'সময় কার্য',aliases:['সময় ও কার্য'],videoId:'Tt4g_6bcNXU'},
{cls:'VIII',sub:'Mathematics',no:18,name:'লেখচিত্র',aliases:[],videoId:'MSykyNfXalE'},
{cls:'VIII',sub:'Mathematics',no:19,name:'সমীকরণ',aliases:['সমীকরণ গঠন ও সমাধান'],videoId:'Vg2F1uY-4Qc'},
{cls:'VIII',sub:'Mathematics',no:20,name:'জ্যামিতিক প্রমাণ',aliases:[],videoId:'oyWS3lW_yXg'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;var d=a.chapterLibraryData();if(!d)return false;var patched=0,added=0,cleared=0;ITEMS.forEach(function(it){if(!d[it.cls])d[it.cls]={};if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};var idx=(it.no>0&&it.no-1<list.length)?it.no-1:list.length;list.splice(idx,0,entry);added++;}else patched++;entry.videoId=it.videoId;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});window.AEH_VIDEO_EMBED_BATCH20_21_20270101={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}})();
