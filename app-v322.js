/* AL AMEEN EDU HELP embed batch17: 7 new public videos (IX Bengali 23-26, VI Mathematics 22-24) */
(function(){'use strict';
var ITEMS=[
 {cls:'IX',sub:'Bengali',no:23,name:'নিরুদ্দেশ',aliases:[],videoId:'MkdldF38Xjk'},
 {cls:'IX',sub:'Bengali',no:24,name:'রাধারাণী',aliases:[],videoId:'RLOo6MqXWz8'},
 {cls:'IX',sub:'Bengali',no:25,name:'ব্যথার বাঁশি',aliases:['ব্যথার'],videoId:'H_cYvKAdhE4'},
 {cls:'IX',sub:'Bengali',no:26,name:'জন্মভূমি আজ',aliases:['জন্মভূমি'],videoId:'ykFGFBXhNJo'},
 {cls:'VI',sub:'Mathematics',no:22,name:'জ্যামিতিক চিত্র',aliases:['জ্যামিতিক চিত্র অঙ্কন','জ্যামিতিক'],videoId:'L9g9ZUl4VBk'},
 {cls:'VI',sub:'Mathematics',no:23,name:'প্রতিসাম্য',aliases:[],videoId:'HW914nBGWms'},
 {cls:'VI',sub:'Mathematics',no:24,name:'ঘনবস্তু',aliases:['ঘনবস্তুর'],videoId:'ug6BhZ5iu-4'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+'-')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;var d=a.chapterLibraryData();if(!d)return false;var patched=0,added=0,cleared=0;ITEMS.forEach(function(it){if(!d[it.cls])d[it.cls]={};if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};var idx=(it.no>0&&it.no-1<list.length)?it.no-1:list.length;list.splice(idx,0,entry);added++;}else patched++;entry.videoId=it.videoId;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});window.AEH_VIDEO_EMBED_BATCH17_20270101={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}})();
