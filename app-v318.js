/* AL AMEEN EDU HELP embed batch12+13: 14 new public videos (IX Bengali 3-10, V Mathematics 10-15) */
(function(){'use strict';
var ITEMS=[
 {cls:'IX',sub:'Bengali',no:3,name:'ধীবর বৃত্তান্ত',aliases:['ধীবর'],videoId:'eKpH7Gx6AKQ'},
 {cls:'IX',sub:'Bengali',no:4,name:'সাত ভাই চম্পা',aliases:['সাত ভাই'],videoId:'SKp7pQ6RDjM'},
 {cls:'IX',sub:'Bengali',no:5,name:'দাম',aliases:[],videoId:'wa_6NIIgILU'},
 {cls:'IX',sub:'Bengali',no:6,name:'নব নব সৃষ্টি',aliases:['নব নব'],videoId:'QjPH0Si2nv0'},
 {cls:'V',sub:'Mathematics',no:10,name:'দেশলাই কাঠির খেলা',aliases:['দেশলাই কাঠি'],videoId:'4ZjIrMvuq90'},
 {cls:'V',sub:'Mathematics',no:11,name:'ধাপে ধাপে হিসাব',aliases:['ধাপে ধাপে'],videoId:'ZX_0WGM-8gc'},
 {cls:'V',sub:'Mathematics',no:12,name:'ইচ্ছেমতো রং দিই',aliases:['ইচ্ছেমতো রং'],videoId:'IUgPjEJYEKc'},
 {cls:'IX',sub:'Bengali',no:7,name:'নতুন জীবন',aliases:[],videoId:'M7n1Q42rj6o'},
 {cls:'IX',sub:'Bengali',no:8,name:'এই জীবন',aliases:[],videoId:'VK909pqvQjw'},
 {cls:'IX',sub:'Bengali',no:9,name:'ঝোড়ো সাধু',aliases:['ঝোড়ো'],videoId:'lIERE_X6ZFY'},
 {cls:'IX',sub:'Bengali',no:10,name:'পথে প্রবাসে',aliases:['পথে'],videoId:'84CkQ9-_DF4'},
 {cls:'V',sub:'Mathematics',no:13,name:'কাকার সাথে হিসাব',aliases:['কাকার সাথে'],videoId:'wwJ1egaBaMk'},
 {cls:'V',sub:'Mathematics',no:14,name:'বিন্দু রেখা',aliases:['বিন্দু'],videoId:'twqDPdp3qcE'},
 {cls:'V',sub:'Mathematics',no:15,name:'ঘড়ির কাঁটায় কোণ',aliases:['ঘড়ির কাঁটা'],videoId:'3dCrpRh9oVY'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;var d=a.chapterLibraryData();if(!d)return false;var patched=0,added=0,cleared=0;ITEMS.forEach(function(it){if(!d[it.cls])d[it.cls]={};if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};var idx=(it.no>0&&it.no-1<list.length)?it.no-1:list.length;list.splice(idx,0,entry);added++;}else patched++;entry.videoId=it.videoId;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});window.AEH_VIDEO_EMBED_BATCH12_20270101={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}})();
