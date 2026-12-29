/* AL AMEEN EDU HELP vNEXT — MCQ 30 key-match fix (2026-12-29).
   Deploy as next free version AFTER live v207, loaded LAST (after
   app-v207.js). Renumber file + title + sw cache together; add this
   file to sw CORE precache. Preserve parallel work; check latest
   live/repo state first. NOT deployed by this package.

   ROOT CAUSE (audit 2026-12-29): every MCQ overlay v187-v202 keys on
   the BARE chapter title (c.t exact, e.g. v188 DATA["সিন্ধুতীরে"],
   DATA["অসুখী একজন"], 16x30=480, file present live + precached).
   But textbook chapters inserted by the video-embed overlays carry
   SUFFIXED titles in chapterLibraryData, e.g.
     IX  v183: title = name + " — " + author + " (সাহিত্য সঞ্চয়ন N)"
     VIII v185/v207: title = name + " (সাহিত্যমেলা N)"
   and X Bengali সাহিত্য (embedded v123) follows the same pattern
   (deep-notes v192 regex "^সিন্ধুতীরে( —.*)?$" and v148 note regex
   "^জ্ঞানচক্ষু" both assume a suffix). Video/note/3D matching is
   anchored-prefix, so tabs switch fine; MCQ exact-key matching
   misses, delegates down the chain, and the student falls back to
   the old practice/unavailable path (10-question practice cards)
   instead of the chapter's own 30. Spelling is NOT the bug:
   সিন্ধুতীরে / অসুখী একজন in v188 DATA are byte-identical to the
   v186 registry keys. Later overlays v189-v202 all delegate
   correctly; v204/v206/v207 never touch chapterQuestions.

   FIX (chain-preserving, no data duplicated): wrap chapterQuestions
   once more, LAST. First call delegates unchanged (fast path: any
   chapter already returning 30 is untouched). Only when the chain
   returns unavailable / fewer than 30 do we retry the SAME chain
   with a synthetic chapter object whose title is the anchored bare
   name extracted from the real title:
     "সিন্ধুতীরে — সৈয়দ আলাওল (সাহিত্য সঞ্চয়ন ১১)" -> "সিন্ধুতীরে"
     "পাড়াগাঁর দু-পহর ভালোবাসি (সাহিত্যমেলা ১৬)"
        -> "পাড়াগাঁর দু-পহর ভালোবাসি" -> alias "পাড়াগাঁর দু-প্রহর ভালোবাসি"
   Candidates are anchored prefixes of the real title (or the small
   listed spelling aliases), same class + same subject only, so a
   chapter can never receive another chapter's questions. A retry
   result is accepted only if it returns exactly 30 questions;
   otherwise the original delegate result is returned unchanged
   (fail-closed, never another chapter, never fake questions).
   Also re-asserts the overlays' "More Practice Exams" blanking of
   stuHubExamHtml (the 10-question practice cards on a chapter page)
   in case a later parallel overlay restored it. */
(function(){'use strict';
var STATUS={version:'mcq30-fix-2026-12-29',wraps:0,retries:0,
 fixed:0,last:null};
window.AEH_MCQ30_FIX=STATUS;

/* Known spelling variants: live/embed title -> MCQ DATA key.
   Anchored whole-candidate replacements only, never substring. */
var ALIAS={
 'পাড়াগাঁর দু-পহর ভালোবাসি':'পাড়াগাঁর দু-প্রহর ভালোবাসি',
 'কী করে বুঝবো':'কী করে বুঝব',
 'চড়ুই পাখি':'একটি চড়ুই পাখি',
 'আয় আরো বেঁধে বেঁধে থাকি':'আয় আরও বেঁধে বেঁধে থাকি',
 'Hunting Snake':'The Hunting Snake',
 'Tom Finds a Mother':'Tom Loses a Tooth'
};

function clean(t){
 t=String(t==null?'':t);
 if(t.normalize)t=t.normalize('NFC');
 return t.replace(/[\u200B-\u200D\uFEFF]/g,'')
         .replace(/\s+/g,' ').trim();
}
/* Anchored bare-name candidates from a real chapter title,
   most-specific first, original excluded by caller if identical. */
function candidates(rawTitle){
 var t=clean(rawTitle),out=[],seen={};
 function add(x){x=clean(x);
  if(x&&!seen[x]){seen[x]=1;out.push(x);
   if(ALIAS[x]&&!seen[ALIAS[x]]){seen[ALIAS[x]]=1;out.push(ALIAS[x]);}}}
 /* strip trailing textbook parenthetical: (সাহিত্য সঞ্চয়ন ১১),
    (সাহিত্যমেলা ১৬), (Bliss 1), (Lesson 1) etc. */
 var noParen=t.replace(/\s*\([^()]*\)\s*$/,'');
 add(noParen);
 /* strip " — author" / " - author" suffix (em/en dash or hyphen
    surrounded by spaces, so ধীবর-বৃত্তান্ত is never cut) */
 add(noParen.split(/\s+[—–-]\s+/)[0]);
 add(t.split(/\s+[—–-]\s+/)[0]);
 /* strip leading chapter-number prefix: "অধ্যায় ১১: X", "11. X" */
 add(noParen.replace(/^(অধ্যায়|Chapter|Lesson)\s*[০-৯0-9]+\s*[:.\-—]\s*/i,'')
            .split(/\s+[—–-]\s+/)[0]);
 add(t);
 return out;
}
function count(data){
 return (data&&Array.isArray(data.qs))?data.qs.length:0;
}
function withTitle(c,title){
 var copy={};for(var k in c)copy[k]=c[k];copy.t=title;return copy;
}

var rewraps=0;
function wrap(){
 var a=window.AEH;if(!a)return false;
 if(typeof a.chapterQuestions==='function'&&
    !a.chapterQuestions._aehMcq30Fix&&rewraps<40){
  rewraps++;STATUS.wraps=rewraps;
  var prev=a.chapterQuestions;
  var wrapped=function(cls,subject,index,c){
   var chapter=c;
   if((!chapter||!chapter.t)&&this&&this.clibChapters){
    try{var list=this.clibChapters(cls,subject);
        if(list&&list[index])chapter=list[index];}catch(_){}}
   var data=prev.call(this,cls,subject,index,chapter);
   if(count(data)>=30||!chapter||!chapter.t)return data;
   var cands=candidates(chapter.t);
   for(var i=0;i<cands.length;i++){
    if(cands[i]===chapter.t)continue;
    STATUS.retries++;
    var retry=null;
    try{retry=prev.call(this,cls,subject,index,
                        withTitle(chapter,cands[i]));}catch(_){}
    if(count(retry)===30){
     STATUS.fixed++;
     STATUS.last={cls:String(cls),subject:String(subject),
      title:String(chapter.t),matched:cands[i],count:30};
     return retry;}
   }
   STATUS.last={cls:String(cls),subject:String(subject),
    title:String(chapter.t),matched:null,count:count(data)};
   return data;};
  wrapped._aehMcq30Fix=true;
  a.chapterQuestions=wrapped;}
 /* Chapter page must not show the 10-question practice-exam cards
    ("More Practice Exams"); MCQ overlays blank stuHubExamHtml, but
    a later parallel overlay may have restored/wrapped it. */
 if(typeof a.stuHubExamHtml==='function'&&
    !a.stuHubExamHtml._aehMcq30FixRemoved){
  var removed=function(){return '';};
  removed._aehMcq30FixRemoved=true;
  a.stuHubExamHtml=removed;}
 return !!(a.chapterQuestions&&a.chapterQuestions._aehMcq30Fix);
}
function hidePack(){
 if(!document.getElementById||document.getElementById('aeh-mcq30-fix-css'))return;
 var st=document.createElement('style');
 st.id='aeh-mcq30-fix-css';
 st.textContent='.aeh-exam-pack-stable{display:none!important}';
 (document.head||document.documentElement).appendChild(st);}
var timer=null;
function soon(){if(timer)return;
 timer=setTimeout(function(){timer=null;wrap();hidePack();},120);}
wrap();hidePack();
/* Re-wrap if an earlier overlay's retry or a parallel replacer
   installs after us. Other MCQ overlays cap rewraps at 6, so this
   wrapper (cap 40) settles on top; even mid-chain it still works,
   because delegates pass through it. */
var tries=0;var iv=setInterval(function(){
 wrap();if(++tries>300)clearInterval(iv);},100);
if(document.addEventListener)
 document.addEventListener('DOMContentLoaded',soon);
if(window.MutationObserver&&document.documentElement)
 new MutationObserver(soon).observe(document.documentElement,
  {childList:true,subtree:true});
soon();})();
