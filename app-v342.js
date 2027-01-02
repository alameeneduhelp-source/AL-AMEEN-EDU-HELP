/* AEH_VIDEO_EMBED_BATCH37 v342 VIII History7-9 Geography1-4 */
(function(){'use strict';var ITEMS=[
{cls:'VIII',sub:'History',name:'অধ্যায় ৭: ভারতের জাতীয় আন্দোলন (History)',exact:['ভারতের জাতীয় আন্দোলন'],aliases:['অধ্যায় ৭: ভারতের জাতীয় আন্দোলন'],videoId:'6lAq9RuY1HA'},
{cls:'VIII',sub:'History',name:'অধ্যায় ৮: সাম্প্রদায়িকতা থেকে দেশভাগ (History)',exact:['সাম্প্রদায়িকতা থেকে দেশভাগ'],aliases:['অধ্যায় ৮: সাম্প্রদায়িকতা থেকে দেশভাগ'],videoId:'1Acy_JFFfss'},
{cls:'VIII',sub:'History',name:'অধ্যায় ৯: ভারতের সংবিধান (History)',exact:['ভারতের সংবিধান'],aliases:['অধ্যায় ৯: ভারতের সংবিধান'],videoId:'3rJ7RqHXcv0'},
{cls:'VIII',sub:'Geography',name:'অধ্যায় ১: পৃথিবীর অন্দরমহল (Geography)',exact:['পৃথিবীর অন্দরমহল'],aliases:['অধ্যায় ১: পৃথিবীর অন্দরমহল'],videoId:'hxLRU8VoDd8'},
{cls:'VIII',sub:'Geography',name:'অধ্যায় ২: অস্থিত পৃথিবী (Geography)',exact:['অস্থিত পৃথিবী'],aliases:['অধ্যায় ২: অস্থিত পৃথিবী'],videoId:'1DStKeY2qXg'},
{cls:'VIII',sub:'Geography',name:'অধ্যায় ৩: শিলা (Geography)',exact:['শিলা'],aliases:['অধ্যায় ৩: শিলা'],videoId:'eqcpcCpl6m4'},
{cls:'VIII',sub:'Geography',name:'অধ্যায় ৪: চাপবলয় ও বায়ুপ্রবাহ (Geography)',exact:['চাপবলয় ও বায়ুপ্রবাহ'],aliases:['অধ্যায় ৪: চাপবলয় ও বায়ুপ্রবাহ'],videoId:'48wCVCeinDg'}];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+':')===0;}
function matches(e,it){if(!e||typeof e.t!=='string')return false;var t=e.t.trim();if(t===it.name)return true;for(var i=0;i<it.exact.length;i++)if(t===it.exact[i])return true;for(var j=0;j<it.aliases.length;j++)if(starts(t,it.aliases[j]))return true;return false;}
function patch(d){if(!d||typeof d!=='object')return d;var p=0,a=0,m=[];ITEMS.forEach(function(it){var list=(d[it.cls]&&Array.isArray(d[it.cls][it.sub]))?d[it.cls][it.sub]:null;if(!list){m.push(it.name);return;}var en=null;for(var i=0;i<list.length;i++){if(matches(list[i],it)||(list[i]&&list[i].videoId===it.videoId)){en=list[i];break;}}if(!en){en={t:it.name};list.push(en);a++;}en.videoId=it.videoId;p++;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==en&&e&&e.videoId===it.videoId)delete e.videoId;});});});});window.AEH_EMBED_B37={total:7,patched:p,added:a,missing:m};return d;}
function wrap(){var x=window.AEH;if(!x||typeof x.chapterLibraryData!=='function')return false;if(x.chapterLibraryData.__b37)return true;var o=x.chapterLibraryData;var w=function(){return patch(o.apply(this,arguments));};w.__b37=true;x.chapterLibraryData=w;try{x.chapterLibraryData();}catch(e){}return true;}
if(!wrap()){var t=0,iv=setInterval(function(){if(wrap()||++t>80)clearInterval(iv);},100);}})();
