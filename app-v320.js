/* AL AMEEN EDU HELP embed batch14+15: 14 new public videos (IX Bengali 11-18, V Mathematics 16-21) */
(function(){'use strict';
var ITEMS=[
 {cls:'IX',sub:'Bengali',no:11,name:'হিমালয় দর্শন',aliases:['হিমালয়'],videoId:'qWnZ7wyYMEg'},
 {cls:'IX',sub:'Bengali',no:12,name:'ঘর',aliases:[],videoId:'u6S3Y5BtpJA'},
 {cls:'IX',sub:'Bengali',no:13,name:'নোঙর',aliases:[],videoId:'LRmuzHZWZcs'},
 {cls:'IX',sub:'Bengali',no:14,name:'পালামৌ',aliases:[],videoId:'6vlch5Eh3To'},
 {cls:'IX',sub:'Bengali',no:15,name:'আকাশে সাতটি তারা',aliases:['আকাশে সাতটি'],videoId:'Bl_RSxEndz0'},
 {cls:'IX',sub:'Bengali',no:16,name:'বর্ষা',aliases:[],videoId:'1siTbLhO1JU'},
 {cls:'IX',sub:'Bengali',no:17,name:'খেয়া',aliases:[],videoId:'zNrJZdhimxU'},
 {cls:'IX',sub:'Bengali',no:18,name:'আবহমান',aliases:[],videoId:'Mgteab7-jUc'},
 {cls:'V',sub:'Mathematics',no:16,name:'ছবিতে তথ্য',aliases:['ছবিতে'],videoId:'pY8qzAszVlI'},
 {cls:'V',sub:'Mathematics',no:17,name:'ঘনবস্তু',aliases:[],videoId:'ydctukA3Ous'},
 {cls:'V',sub:'Mathematics',no:18,name:'ঐকিক নিয়ম',aliases:['ঐকিক'],videoId:'ziky8uLLxuA'},
 {cls:'V',sub:'Mathematics',no:19,name:'তিনটি কাঠি',aliases:['তিনটি'],videoId:'RbNR6_Drbms'},
 {cls:'V',sub:'Mathematics',no:20,name:'গোলাকার পথ',aliases:['গোলাকার'],videoId:'6zJbtCTXl60'},
 {cls:'V',sub:'Mathematics',no:21,name:'অঙ্কের মজা',aliases:['অঙ্কের'],videoId:'9UwhFyA-Y4o'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+'-')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;var d=a.chapterLibraryData();if(!d)return false;var patched=0,added=0,cleared=0;ITEMS.forEach(function(it){if(!d[it.cls])d[it.cls]={};if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};var idx=(it.no>0&&it.no-1<list.length)?it.no-1:list.length;list.splice(idx,0,entry);added++;}else patched++;entry.videoId=it.videoId;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});window.AEH_VIDEO_EMBED_BATCH14_20270101={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}})();
