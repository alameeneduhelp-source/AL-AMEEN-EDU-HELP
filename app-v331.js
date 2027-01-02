/* v331 batch26 fix: chapterLibraryData() returns a fresh object per call, so wrap it and patch every returned copy. */
(function(){'use strict';var ITEMS=[
{cls:'X',sub:'Physical Science',no:2,name:'গ্যাসের আচরণ',aliases:['Behaviour of Gases'],videoId:'SL8S49_9itw'},
{cls:'X',sub:'Physical Science',no:3,name:'রাসায়নিক গণনা',aliases:['Chemical Calculations'],videoId:'-lyY9nBObBw'},
{cls:'X',sub:'Physical Science',no:4,name:'তাপের ঘটনাসমূহ',aliases:['Thermal Phenomena','তাপের ঘটনা'],videoId:'xs68tjk9LZk'},
{cls:'X',sub:'Physical Science',no:5,name:'আলো',aliases:['Light'],videoId:'uzNksm-98ks'},
{cls:'X',sub:'Life Science',no:1,name:'জীবজগতে নিয়ন্ত্রণ ও সমন্বয়',aliases:['নিয়ন্ত্রণ ও সমন্বয়','Control and Coordination','Control and Co-ordination'],videoId:'GaoLE88PRGw'},
{cls:'X',sub:'Bengali',no:0,revision:true,name:'মাধ্যমিক রিভিশন — বাংলা (Madhyamik Revision)',aliases:['মাধ্যমিক রিভিশন','Madhyamik Revision — Bengali','Madhyamik Bengali Revision'],videoId:'KvaS4RguqpQ'},
{cls:'X',sub:'English',no:0,revision:true,name:'Madhyamik Revision — English (মাধ্যমিক রিভিশন)',aliases:['Madhyamik English Revision','Madhyamik Revision'],videoId:'ZJz4r25D24g'}];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function patch(d){var patched=0,added=0,cleared=0,missing=[];
ITEMS.forEach(function(it){var list=(d[it.cls]&&Array.isArray(d[it.cls][it.sub]))?d[it.cls][it.sub]:null;if(!list){missing.push(it.cls+'|'+it.sub+'|'+it.name);return;}
var names=[it.name].concat(it.aliases),entry=null;for(var i=0;i<list.length;i++){var e=list[i];if(e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);})){entry=e;break;}}
if(!entry&&it.revision){entry={t:it.name};list.push(entry);added++;}
if(!entry){missing.push(it.cls+'|'+it.sub+'|'+it.name);return;}
entry.videoId=it.videoId;patched++;
Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});
return {total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,missing:missing,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.no+'|'+i.name+'|'+i.videoId;})};}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;if(a.__aehBatch26FixV331)return true;var orig=a.chapterLibraryData;var d0=orig.call(a);if(!d0)return false;var stats=patch(d0);
a.chapterLibraryData=function(){var d=orig.call(a);if(d)patch(d);return d;};
a.__aehBatch26FixV331=true;window.AEH_VIDEO_EMBED_BATCH26_20270102=stats;window.AEH_VIDEO_EMBED_BATCH26_FIX_V331=stats;return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}})();
