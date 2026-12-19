/* v179 Class X visibility fix: notes chapter button, exam visible, 3D exact chapter.
   Load LAST after v148/v149/v170/v176/v177/v178. No content/data change. */
(function(){'use strict';
/* 1) 3D: v149 mount() set stage.dataset.aeh3d once and never remounted,
   so previous chapter's model stayed on next chapter. Clear on change +
   fix wrong registry entries. */
var FIX3D={'X|Mathematics|Compound Interest and Uniform Rate of Increase or Decrease':'interest-growth',
 'X|Mathematics|Ratio and Proportion':'interest-growth',
 'X|Physical Science|Concerns About Our Environment':'ecosystem'};
function fix3d(){var h=window.AEH3D;if(!h||!h.registry)return false;
 Object.keys(FIX3D).forEach(function(k){h.registry[k]=FIX3D[k];});
 var stage=document.getElementById('clibStage');
 if(stage&&h.current){var ctx=h.current();
  if(ctx){var sim=h.simFor(ctx);
   if(stage.dataset.aeh3d&&stage.dataset.aeh3d!==sim){
    delete stage.dataset.aeh3d;
    var old=document.querySelector('.aeh3d-controls');if(old)old.remove();
    var hint=stage.querySelector('.clib-hint');
    if(hint)hint.textContent='Drag · Slider · Toggle — '+((h.labels||{})[sim]||sim)+' ('+ctx.cls+' '+ctx.subject+' · '+ctx.chapter.t+')';
   }}}
 return true;}
/* 2) Notes: v119 injected only student material tab via one anchor;
   admin/other tabs saw nothing. Re-inject exact+bundle wherever a
   chapter note anchor exists, using registered notes only. */
function norm(c){c=String(c||'').trim().toUpperCase();
 return {'10':'X','9':'IX','CLASS X':'X','CLASS IX':'IX'}[c]||c;}
function ctx(){var a=window.AEH;if(!a||!a._stuHub)return null;
 var st=a._stuHub;var list=a.clibChapters?a.clibChapters(st.cls,st.subject):[];
 var c=list&&list[st.index];if(!c)return null;
 return{cls:norm(st.cls),subject:st.subject,title:c.t||''};}
function injectNotes(){var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;var st=ctx();if(!st)return false;
 var anchor=document.querySelector('button[onclick*="stuViewChapterNote"]');
 if(!anchor)return false;
 var mine=host.notes.filter(function(n){return norm(n[0])===st.cls&&n[1]===st.subject;});
 if(!mine.length)return false;
 var exact=mine.filter(function(n){try{return new RegExp(n[2],'i').test(st.title);}catch(_){return false;}});
 var key='v179|'+st.cls+'|'+st.subject+'|'+st.title;
 var parent=anchor.parentNode;
 var ex=parent.querySelector('.v179-notes');
 if(ex&&ex.dataset.key===key)return true;if(ex)ex.remove();
 var wrap=document.createElement('span');wrap.className='v179-notes';wrap.dataset.key=key;
 wrap.style.cssText='display:inline-flex;gap:8px;flex-wrap:wrap;margin:6px 0';
 exact.forEach(function(n){var b=document.createElement('button');b.type='button';
  b.className='btn gold';b.textContent='👁 Detailed Note: '+n[3];
  b.onclick=function(){host.open(n[4],n[3]);};wrap.appendChild(b);});
 var bb=document.createElement('button');bb.type='button';bb.className='btn';
 bb.textContent='👁 All Detailed Notes — Class '+st.cls+' '+st.subject+' ('+mine.length+')';
 bb.onclick=function(){host.bundle(mine,st.cls,st.subject);};wrap.appendChild(bb);
 parent.appendChild(wrap);return true;}
/* 3) Exam: ensure exact-title Class X exam shows count; never borrow. */
function fixExam(){var a=window.AEH;if(!a||a.__v179Exam)return !!(a&&a.__v179Exam);
 if(typeof a.stuHubChapterExamHtml!=='function')return false;
 a.__v179Exam=true;var orig=a.stuHubChapterExamHtml;
 a.stuHubChapterExamHtml=function(st,c){var html=orig.call(this,st,c);
  try{var d=this.chapterQuestions(st.cls,st.subject,st.index,c);
   if(d&&d.qs&&d.qs.length&&html.indexOf('v179-exam-count')<0)
    html='<p class="v179-exam-count"><b>📝 Online MCQ Exam — '+d.qs.length+
     ' questions · '+st.subject+' · '+(c?c.t:'')+'</b></p>'+html;
  }catch(_){}
  return html;};return true;}
function run(){fix3d();injectNotes();fixExam();}
var t=null;function soon(){clearTimeout(t);t=setTimeout(run,80);}
document.addEventListener('DOMContentLoaded',soon);
if(window.MutationObserver)new MutationObserver(soon).observe(document.documentElement,{childList:true,subtree:true});
window.AEH_V179={run:run,fix3d:fix3d,injectNotes:injectNotes};
soon();})();
