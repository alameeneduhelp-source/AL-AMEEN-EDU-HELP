/* AL AMEEN EDU HELP embed batch12+13 fix: IX Bengali 3 dhivor-brittanta hyphen + 7 nutan jibon spelling; remove v318 plain duplicates */
(function(){'use strict';
var ITEMS=[
 {cls:'IX',sub:'Bengali',no:3,name:'ধীবর-বৃত্তান্ত',aliases:['ধীবর বৃত্তান্ত'],videoId:'eKpH7Gx6AKQ'},
 {cls:'IX',sub:'Bengali',no:7,name:'নূতন জীবন',aliases:['নতুন জীবন'],videoId:'M7n1Q42rj6o'}
];
var DUPES=['ধীবর বৃত্তান্ত','নতুন জীবন'];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+'-')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;var d=a.chapterLibraryData();if(!d||!d.IX||!Array.isArray(d.IX.Bengali))return false;var removed=0;d.IX.Bengali=d.IX.Bengali.filter(function(e){var dup=e&&DUPES.indexOf(e.t)>=0;if(dup)removed++;return !dup;});var patched=0,added=0,cleared=0;ITEMS.forEach(function(it){var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};list.splice(Math.min(it.no-1,list.length),0,entry);added++;}else patched++;entry.videoId=it.videoId;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});window.AEH_VIDEO_EMBED_BATCH12_FIX_20270101={total:ITEMS.length,patched:patched,added:added,removedDuplicates:removed,clearedDuplicates:cleared,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}})();
