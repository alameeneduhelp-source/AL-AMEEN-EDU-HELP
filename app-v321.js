/* AL AMEEN EDU HELP embed batch16: 7 new public videos (IX Bengali 19-22, VI Mathematics 19-21) */
(function(){'use strict';
var ITEMS=[
 {cls:'IX',sub:'Bengali',no:19,name:'উপোস',aliases:[],videoId:'SYUkNWrclrI'},
 {cls:'IX',sub:'Bengali',no:20,name:'চিঠি',aliases:[],videoId:'j5I2AhT5fEo'},
 {cls:'IX',sub:'Bengali',no:21,name:'ভাঙার গান',aliases:['ভাঙার'],videoId:'WwuEzi2_aTk'},
 {cls:'IX',sub:'Bengali',no:22,name:'আমরা',aliases:[],videoId:'eBQCvHUebpI'},
 {cls:'VI',sub:'Mathematics',no:19,name:'সময়ের পরিমাপ',aliases:['সময়ের','সময়ের পরিমাপ'],videoId:'Mm99MGX1kwg'},
 {cls:'VI',sub:'Mathematics',no:20,name:'বৃত্ত',aliases:[],videoId:'lVsng0ghGkQ'},
 {cls:'VI',sub:'Mathematics',no:21,name:'অনুপাত',aliases:[],videoId:'Y97Ej_zPM6U'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+'-')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;var d=a.chapterLibraryData();if(!d)return false;var patched=0,added=0,cleared=0;ITEMS.forEach(function(it){if(!d[it.cls])d[it.cls]={};if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};var idx=(it.no>0&&it.no-1<list.length)?it.no-1:list.length;list.splice(idx,0,entry);added++;}else patched++;entry.videoId=it.videoId;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});window.AEH_VIDEO_EMBED_BATCH16_20270101={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}})();
