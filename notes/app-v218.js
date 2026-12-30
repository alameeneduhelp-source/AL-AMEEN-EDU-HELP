/* v218 launch fix: VIII Bengali ch22 embed (2zElhSLh6PE) after ch21 আদাব.
   Anchored, idempotent, duplicate-guarded. Load after app-v207.js. */
(function(){'use strict';
var NAME='শিকল-পরার গান',VID='2zElhSLh6PE',PREV='আদাব';
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;
var d=a.chapterLibraryData();if(!d||!d.VIII||!Array.isArray(d.VIII.Bengali))return false;
var list=d.VIII.Bengali,entry=null;
list.forEach(function(e){if(e&&typeof e.t==='string'&&starts(e.t,NAME))entry=e;});
if(!entry){entry={t:NAME+' (সাহিত্যমেলা ২২)',n:['সাহিত্যমেলা অধ্যায় ২২ — '+NAME+'। Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:['কবি পরিচিতি','মূল বিষয় আলোচনা','মূলভাব ও নামকরণ','পরীক্ষার গুরুত্বপূর্ণ প্রশ্ন']};
var pi=-1;list.forEach(function(e,i){if(e&&typeof e.t==='string'&&starts(e.t,PREV))pi=i;});
if(pi>=0)list.splice(pi+1,0,entry);else list.push(entry);}
entry.videoId=VID;
list.forEach(function(e){if(e!==entry&&e&&e.videoId===VID)delete e.videoId;});
window.AEH_V218={ch22:entry.t,videoId:VID,totalViiiBengali:list.length};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
