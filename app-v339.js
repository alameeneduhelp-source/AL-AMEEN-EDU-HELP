/* AEH_VIDEO_EMBED_BATCH34 v339 IX Geography5-9 VIII Physical1-2 */
(function(){'use strict';var ITEMS=[
{cls:'IX',sub:'Geography',name:'অধ্যায় ৫: আবহবিকার (Geography)',exact:['আবহবিকার'],aliases:['অধ্যায় ৫: আবহবিকার'],videoId:'veEDMKKNj_4'},
{cls:'IX',sub:'Geography',name:'অধ্যায় ৬: বিপর্যয় ও বিপদ (Geography)',exact:['বিপর্যয় ও বিপদ'],aliases:['অধ্যায় ৬: বিপর্যয় ও বিপদ'],videoId:'kAavlzn6ZPI'},
{cls:'IX',sub:'Geography',name:'অধ্যায় ৭: ভারতের সম্পদ (Geography)',exact:['ভারতের সম্পদ'],aliases:['অধ্যায় ৭: ভারতের সম্পদ'],videoId:'QHyi_Va_Tm0'},
{cls:'IX',sub:'Geography',name:'অধ্যায় ৮: পশ্চিমবঙ্গ (Geography)',exact:['পশ্চিমবঙ্গ'],aliases:['অধ্যায় ৮: পশ্চিমবঙ্গ'],videoId:'WLEvsDIMJvM'},
{cls:'IX',sub:'Geography',name:'অধ্যায় ৯: মানচিত্র ও স্কেল (Geography)',exact:['মানচিত্র ও স্কেল'],aliases:['অধ্যায় ৯: মানচিত্র ও স্কেল'],videoId:'-HHdSnCDw24'},
{cls:'VIII',sub:'Physical Science',name:'অধ্যায় ১: ভৌত পরিবেশ (Physical Science)',exact:['ভৌত পরিবেশ'],aliases:['অধ্যায় ১: ভৌত পরিবেশ'],videoId:'0UHaUJWcoUk'},
{cls:'VIII',sub:'Physical Science',name:'অধ্যায় ২: মৌল, যৌগ ও রাসায়নিক বিক্রিয়া (Physical Science)',exact:['মৌল, যৌগ ও রাসায়নিক বিক্রিয়া','মৌল যৌগ ও রাসায়নিক বিক্রিয়া'],aliases:['অধ্যায় ২: মৌল, যৌগ ও রাসায়নিক বিক্রিয়া'],videoId:'8U_ra4gKy4Q'}];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+':')===0;}
function matches(e,it){if(!e||typeof e.t!=='string')return false;var t=e.t.trim();if(t===it.name)return true;for(var i=0;i<it.exact.length;i++)if(t===it.exact[i])return true;for(var j=0;j<it.aliases.length;j++)if(starts(t,it.aliases[j]))return true;return false;}
function patch(d){if(!d||typeof d!=='object')return d;var p=0,a=0,m=[];ITEMS.forEach(function(it){var list=(d[it.cls]&&Array.isArray(d[it.cls][it.sub]))?d[it.cls][it.sub]:null;if(!list){m.push(it.name);return;}var en=null;for(var i=0;i<list.length;i++){if(matches(list[i],it)||(list[i]&&list[i].videoId===it.videoId)){en=list[i];break;}}if(!en){en={t:it.name};list.push(en);a++;}en.videoId=it.videoId;p++;Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==en&&e&&e.videoId===it.videoId)delete e.videoId;});});});});window.AEH_EMBED_B34={total:7,patched:p,added:a,missing:m};return d;}
function wrap(){var x=window.AEH;if(!x||typeof x.chapterLibraryData!=='function')return false;if(x.chapterLibraryData.__b34)return true;var o=x.chapterLibraryData;var w=function(){return patch(o.apply(this,arguments));};w.__b34=true;x.chapterLibraryData=w;try{x.chapterLibraryData();}catch(e){}return true;}
if(!wrap()){var t=0,iv=setInterval(function(){if(wrap()||++t>80)clearInterval(iv);},100);}})();
