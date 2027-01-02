/* AL AMEEN EDU HELP embed batch25: 7 videos (IX Mathematics 16-21, X Physical Science 1) */
(function(){'use strict';
var ITEMS=[
 {cls:'IX',sub:'Mathematics',no:16,name:'দূরত্ব সূত্র',rename:true,aliases:['দুটি বিন্দুর দূরত্বের সূত্র','Formula of Distance Between Points','Distance Formula'],videoId:'PBQmreiFSPs'},
 {cls:'IX',sub:'Mathematics',no:17,name:'লগারিদম',rename:true,aliases:['Logarithm'],videoId:'ByL75lVNYR8'},
 {cls:'IX',sub:'Mathematics',no:18,name:'আয়তক্ষেত্র বর্গ ত্রিভুজ',rename:true,aliases:['আয়ত বর্গ ত্রিভুজের ক্ষেত্রফল','Rectangle, Square and Triangle'],videoId:'UJDQT8EsHOo'},
 {cls:'IX',sub:'Mathematics',no:19,name:'বৃত্তের পরিধি ও ক্ষেত্রফল',rename:true,aliases:['Perimeter and Area of Circle'],videoId:'UoTlwouGHUU'},
 {cls:'IX',sub:'Mathematics',no:20,name:'সেট তত্ত্ব',rename:true,aliases:['Theory of Sets'],videoId:'TMQKJoKgNFo'},
 {cls:'IX',sub:'Mathematics',no:21,name:'সম্ভাবনা তত্ত্ব',rename:true,aliases:['Theory of Probability'],videoId:'_M9qAfyWm5E'},
 {cls:'X',sub:'Physical Science',no:1,name:'পরিবেশের জন্য ভাবনা',rename:false,aliases:['Concerns About Our Environment'],videoId:'bzp_DgfxLwY'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;
var d=a.chapterLibraryData();if(!d)return false;
var patched=0,moved=0,renamed=0,cleared=0,missing=[];
ITEMS.forEach(function(it){
 var list=(d[it.cls]&&Array.isArray(d[it.cls][it.sub]))?d[it.cls][it.sub]:null;
 if(!list){missing.push(it.cls+'|'+it.sub+'|'+it.name);return;}
 var names=[it.name].concat(it.aliases),entry=null,idx=-1;
 for(var i=0;i<list.length;i++){var e=list[i];
  if(e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);})){entry=e;idx=i;break;}}
 if(!entry){missing.push(it.cls+'|'+it.sub+'|'+it.name);return;}
 var target=Math.min(it.no-1,list.length-1);
 if(idx!==target){list.splice(idx,1);list.splice(target,0,entry);moved++;}
 if(it.rename&&entry.t!==it.name){entry.t=it.name;renamed++;}
 entry.videoId=it.videoId;patched++;
 Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){
  (d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});
});
window.AEH_VIDEO_EMBED_BATCH25_20270102={total:ITEMS.length,patched:patched,added:0,moved:moved,renamed:renamed,clearedDuplicates:cleared,missing:missing,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.no+'|'+i.name+'|'+i.videoId;})};
return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
