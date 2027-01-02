(function(){'use strict';
var ITEMS=[
 {cls:'X',sub:'Mathematics',name:'দ্বিঘাত সমীকরণ Important অঙ্ক — Quadratic (Important Solve)',aliases:['দ্বিঘাত সমীকরণ Important অঙ্ক','Quadratic Important Solve'],videoId:'EfM-ZxhGBac'},
 {cls:'X',sub:'Mathematics',name:'বৃত্তের উপপাদ্য Important অঙ্ক — Circle Theorems (Important Solve)',aliases:['বৃত্তের উপপাদ্য Important অঙ্ক','Circle Theorems Important Solve'],videoId:'e3Q4r8CC6eg'},
 {cls:'X',sub:'Mathematics',name:'উচ্চতা ও দূরত্ব Important অঙ্ক — Trigonometry Heights (Important Solve)',aliases:['উচ্চতা ও দূরত্ব Important অঙ্ক','Trigonometry Heights Important Solve'],videoId:'lfrY8VECdOM'},
 {cls:'X',sub:'Mathematics',name:'পরিমিতি Important অঙ্ক — Mensuration (Important Solve)',aliases:['পরিমিতি Important অঙ্ক','Mensuration Important Solve'],videoId:'AXQlPER9q6g'},
 {cls:'X',sub:'Mathematics',name:'রাশিবিজ্ঞান Important অঙ্ক — Statistics (Important Solve)',aliases:['রাশিবিজ্ঞান Important অঙ্ক','Statistics Important Solve'],videoId:'CQ1_3LWjguk'},
 {cls:'X',sub:'Life Science',name:'কোশ বিভাজনের ছবি — Cell Division Diagram (Important Topic)',aliases:['কোশ বিভাজনের ছবি','Cell Division Diagram'],videoId:'hiyiuP16g9M'},
 {cls:'X',sub:'Life Science',name:'বংশগতির ছবি — Heredity Diagram (Important Topic)',aliases:['বংশগতির ছবি','Heredity Diagram'],videoId:'H1Viu122jtI'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||t.indexOf(n+',')===0;}
function patch(d){if(!d||typeof d!=='object')return d;var patched=0,added=0,cleared=0,missing=[];
ITEMS.forEach(function(it){var list=(d[it.cls]&&Array.isArray(d[it.cls][it.sub]))?d[it.cls][it.sub]:null;if(!list){missing.push(it.cls+'|'+it.sub+'|'+it.name);return;}
var names=[it.name].concat(it.aliases),entry=null;for(var i=0;i<list.length;i++){var e=list[i];if(e&&((typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))||e.videoId===it.videoId)){entry=e;break;}}
if(!entry){entry={t:it.name};list.push(entry);added++;}entry.videoId=it.videoId;patched++;
Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(e){if(e!==entry&&e&&e.videoId===it.videoId){delete e.videoId;cleared++;}});});});});
var m=window.AEH_VIDEO_EMBED_BATCH29_20270102||(window.AEH_VIDEO_EMBED_BATCH29_20270102={summaryFixed:0,summaryRuns:0});
m.total=ITEMS.length;m.patched=patched;m.added=added;m.clearedDuplicates=cleared;m.missing=missing;m.ids=ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;});return d;}
function wrap(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;if(a.chapterLibraryData.__batch29Wrapped)return true;var orig=a.chapterLibraryData;var wrapped=function(){return patch(orig.apply(this,arguments));};wrapped.__batch29Wrapped=true;a.chapterLibraryData=wrapped;try{a.chapterLibraryData();}catch(e){}return true;}
if(!wrap()){var t=0,iv=setInterval(function(){if(wrap()||++t>80)clearInterval(iv);},100);}
var PAIRS=[[/ (Bengali|বাংলা)(\s*[:\-]?\s*)87\b/g,'$1$2126']];
PAIRS=[
 [/(Bengali|বাংলা)(\s*[:\-]?\s*)87\b/g,'$1$2126'],
 [/(Mathematics|Maths|Math|গণিত)(\s*[:\-]?\s*)78\b/g,'$1$2140'],
 [/(Physical(?:\s+Science)?|ভৌতবিজ্ঞান)(\s*[:\-]?\s*)55\b/g,'$1$277'],
 [/(Life(?:\s+Science)?|জীবনবিজ্ঞান)(\s*[:\-]?\s*)61\b/g,'$1$2109'],
 [/(History|ইতিহাস)(\s*[:\-]?\s*)62\b/g,'$1$299'],
 [/(Geography|ভূগোল)(\s*[:\-]?\s*)68\b/g,'$1$2114'],
 [/(Map(?:\s+Pointing)?|মানচিত্র)(\s*[:\-]?\s*)15\b/g,'$1$225']
];
function textOf(el){return (el&&typeof el.textContent==='string')?el.textContent:'';}
function containerOf(node){var el=node.parentNode,depth=0;while(el&&depth<8){if(el.nodeType===1){var t=textOf(el);if(t.indexOf('Test Paper Solution')!==-1&&t.length<6000&&(t.indexOf('Pages:')!==-1||t.indexOf('687')!==-1))return el;}el=el.parentNode;depth++;}return null;}
function fixSummary(){var m=window.AEH_VIDEO_EMBED_BATCH29_20270102||(window.AEH_VIDEO_EMBED_BATCH29_20270102={summaryFixed:0,summaryRuns:0});m.summaryRuns=(m.summaryRuns||0)+1;if(!document.body)return 0;var containers=[],seen=[];
(function walk(node){if(!node)return;if(node.nodeType===3&&node.nodeValue&&node.nodeValue.indexOf('Test Paper Solution')!==-1){var c=containerOf(node);if(c&&seen.indexOf(c)===-1){seen.push(c);containers.push(c);}}var kids=node.childNodes||[];for(var i=0;i<kids.length;i++)walk(kids[i]);})(document.body);
var changed=0;containers.forEach(function(container){(function walk(node){if(!node)return;if(node.nodeType===3&&node.nodeValue&&node.nodeValue.indexOf('Pages')!==-1){var before=node.nodeValue,after=before;PAIRS.forEach(function(p){after=after.replace(p[0],p[1]);});if(after!==before){node.nodeValue=after;changed++;m.summaryFixed=(m.summaryFixed||0)+1;}}var kids=node.childNodes||[];for(var i=0;i<kids.length;i++)walk(kids[i]);})(container);});
m.summaryContainers=containers.length;return changed;}
var tries=0,timer=null;function arm(){if(timer)return;tries=0;timer=setInterval(function(){fixSummary();if(++tries>=30){clearInterval(timer);timer=null;}},500);}
fixSummary();arm();if(document.addEventListener){document.addEventListener('click',function(){arm();},true);}
})();
