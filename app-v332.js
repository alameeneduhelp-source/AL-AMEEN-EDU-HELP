(function(){'use strict';var ITEMS=[
{cls:'X',sub:'Mathematics',name:'মাধ্যমিক রিভিশন — গণিত (Madhyamik Revision)',aliases:['মাধ্যমিক রিভিশন — গণিত','Madhyamik Revision — Mathematics','Madhyamik Mathematics Revision'],videoId:'L9KUGKOrMRs'},
{cls:'X',sub:'Physical Science',name:'মাধ্যমিক রিভিশন — ভৌতবিজ্ঞান (Madhyamik Revision)',aliases:['মাধ্যমিক রিভিশন — ভৌতবিজ্ঞান','Madhyamik Revision — Physical Science','Madhyamik Physical Science Revision'],videoId:'N0PC-Gow1dI'},
{cls:'X',sub:'Life Science',name:'মাধ্যমিক রিভিশন — জীবনবিজ্ঞান (Madhyamik Revision)',aliases:['মাধ্যমিক রিভিশন — জীবনবিজ্ঞান','Madhyamik Revision — Life Science','Madhyamik Life Science Revision'],videoId:'u7xxoT_UEnQ'},
{cls:'X',sub:'History',name:'মাধ্যমিক রিভিশন — ইতিহাস (Madhyamik Revision)',aliases:['মাধ্যমিক রিভিশন — ইতিহাস','Madhyamik Revision — History','Madhyamik History Revision'],videoId:'K1ZqJLyfg68'},
{cls:'X',sub:'Geography',name:'মাধ্যমিক রিভিশন — ভূগোল (Madhyamik Revision)',aliases:['মাধ্যমিক রিভিশন — ভূগোল','Madhyamik Revision — Geography','Madhyamik Geography Revision'],videoId:'L_vmUcmznW8'},
{cls:'X',sub:'Geography',name:'মাধ্যমিক মানচিত্র চিহ্নিতকরণ — Map Pointing Revision',aliases:['মাধ্যমিক মানচিত্র চিহ্নিতকরণ','Map Pointing Revision','Madhyamik Map Pointing'],videoId:'ijebC76f3fE'},
{cls:'X',sub:'Physical Science',name:'আলোর অঙ্ক — Light Numericals (Important Topic)',aliases:['আলোর অঙ্ক','Light Numericals','Madhyamik Important Topic — Light Numericals'],videoId:'oFMvIcfmNzM'}];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function patch(d){if(!d||typeof d!=='object')return d;var patched=0,added=0,cleared=0,missing=[];
ITEMS.forEach(function(it){var list=(d[it.cls]&&Array.isArray(d[it.cls][it.sub]))?d[it.cls][it.sub]:null;if(!list){missing.push(it.cls+'|'+it.sub+'|'+it.name);return;}
var names=[it.name].concat(it.aliases),entry=null;for(var i=0;i<list.length;i++){var e=list[i];if(e&&((typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))||e.videoId===it.videoId)){entry=e;break;}}
if(!entry){entry={t:it.name};list.push(entry);added++;}entry.videoId=it.videoId;patched++;
Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});
window.AEH_VIDEO_EMBED_BATCH27_20270102={total:ITEMS.length,patched:patched,added:added,clearedDuplicates:cleared,missing:missing,ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};return d;}
function wrap(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;if(a.chapterLibraryData.__batch27Wrapped)return true;var orig=a.chapterLibraryData;var wrapped=function(){return patch(orig.apply(this,arguments));};wrapped.__batch27Wrapped=true;a.chapterLibraryData=wrapped;try{a.chapterLibraryData();}catch(e){}return true;}
if(!wrap()){var t=0,iv=setInterval(function(){if(wrap()||++t>80)clearInterval(iv);},100);}})();
