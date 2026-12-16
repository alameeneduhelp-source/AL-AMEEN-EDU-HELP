/* AL AMEEN EDU HELP v148 — STRICT note/exam mapping fix (2026-12-16).
   Load LAST, after v119 + every notes overlay (v133-v143 and prepared
   VII/VI/V batch-B overlays) and after v103/v107 Samas+exam-pack overlay.
   Rules enforced:
   1. Exact class + exact subject only (no Physical~Science aliasing,
      no Math aliasing; Class V subject is literally "Science").
   2. Chapter button only when the note regex matches the CURRENT
      chapter title; known wrong fallbacks are tightened below.
   3. Bundle = same class + same subject only, deduped by file.
   4. Duplicate/split notes: one exact button per chapter (labelled
      split Geography India physical/economic kept); duplicates stay
      reachable from the same-subject bundle, not as extra buttons.
   5. v103 all-subject Exam Q&A pack button is removed from chapter
      pages (it showed every subject inside every chapter, e.g.
      History content inside a Geography chapter). Samas button kept
      only for Class X + Bengali + Samas chapter.
   No note file, title, or content is changed. */
(function(){'use strict';
var NEVER='(?!)'; /* regex that matches nothing: bundle-only */
var TIGHTEN={
 /* X Bengali literature notes were ALSO injected under the grammar
    chapter "Answering Prose and Story Questions" (textual-or-parent
    fallback). Own Sahitya title only now. */
 'notes/class-x-bengali-gyanchakshu-detailed-note-view.html':'^জ্ঞানচক্ষু',
 'notes/class-x-bengali-bahurupi-detailed-note-view.html':'^বহুরূপী',
 'notes/class-x-bengali-pather-dabi-detailed-note-view.html':'^পথের দাবী',
 'notes/class-x-bengali-adal-badal-detailed-note-view.html':'^অদল বদল',
 /* VIII duplicate: older parent note + newer Ch2 note both matched
    "Element, Compound and Chemical Reaction". Newer keeps the exact
    button; older stays in the VIII Physical Science bundle. */
 'notes/class-viii-science-padartther-prakriti-detailed-note-view.html':NEVER,
 /* IX duplicate: Ch4 coordinate/distance note + Ch16 distance note
    both matched "Formula of Distance Between Points". Ch16 keeps
    the exact button; Ch4 stays in the IX Mathematics bundle. */
 'notes/class-ix-mathematics-ch4-sthananka-jyamiti-durotto-note-view.html':NEVER,
 /* VII split-parent: one Physical Environment note matched 5
    sub-chapters (Heat/Light/Electricity/Magnet/Energy). Bundle-only
    so it never looks like the wrong chapter's own note. */
 'notes/class-vii-science-ch1-bhouto-poribesh-note-view.html':NEVER,
 /* V split: HCF note (path 4) + LCM note (path 5) share the app
    chapter "Factors, Multiples, HCF and LCM" when batch B loads.
    Both are labelled HCF/LCM in their titles, so both may show;
    no tightening. Listed here for audit completeness. */
};
function normCls(c){c=String(c||'').trim().toUpperCase();
 var m={'5':'V','6':'VI','7':'VII','8':'VIII','9':'IX','10':'X',
 'CLASS V':'V','CLASS VI':'VI','CLASS VII':'VII','CLASS VIII':'VIII',
 'CLASS IX':'IX','CLASS X':'X'};return m[c]||c;}
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(host&&host.notes){
  var seen={},dedup=[];
  host.notes.forEach(function(n){
   if(seen[n[4]])return;seen[n[4]]=1;
   n[0]=normCls(n[0]);
   if(TIGHTEN[n[4]])n[2]=TIGHTEN[n[4]];
   dedup.push(n);});
  host.notes.length=0;
  dedup.forEach(function(n){host.notes.push(n);});
 }
 cleanDom();
 return !!(host&&host.notes);}
function allowed(cls,subject,title){
 var host=window.AEH_DETAILED_NOTES_83;if(!host||!host.notes)return null;
 var mine=host.notes.filter(function(n){
  return normCls(n[0])===cls&&n[1]===subject;});
 var exact=mine.filter(function(n){
  try{return new RegExp(n[2],'i').test(title);}catch(_){return false;}});
 return{mine:mine,exact:exact};}
function cleanDom(){
 /* v119 detailed-note wraps: drop any exact button not allowed for
    the wrap's own class|subject|title key; fix bundle count. */
 document.querySelectorAll('.v119-notes').forEach(function(wrap){
  var parts=(wrap.dataset.key||'').split('|');
  if(parts.length<3)return;
  var cls=normCls(parts[0]),subject=parts[1],
      title=parts.slice(2).join('|');
  var a=allowed(cls,subject,title);if(!a)return;
  if(!a.mine.length){wrap.remove();return;}
  var okTitles={};a.exact.forEach(function(n){okTitles[n[3]]=1;});
  wrap.querySelectorAll('button').forEach(function(b){
   var t=b.textContent||'';
   if(t.indexOf('All Detailed Notes')>=0){
    b.textContent='👁 All Detailed Notes — Class '+cls+' '+subject+
     ' ('+a.mine.length+')';
    /* replace v119 bundle closure (subjOk aliasing) with strict
       same class + same subject list only */
    b.onclick=function(){
     var host=window.AEH_DETAILED_NOTES_83;
     var a2=allowed(cls,subject,title);
     if(host&&host.bundle&&a2)host.bundle(a2.mine,cls,subject);};
    return;}
   var name=t.replace(/^👁 Detailed Note: /,'');
   if(!okTitles[name])b.remove();});});
 /* v103 wraps: remove all-subject pack everywhere; Samas only on
    Class X Bengali Samas chapter. */
 document.querySelectorAll('.v103-notes').forEach(function(wrap){
  var parts=(wrap.dataset.key||'').split('|');
  var cls=normCls(parts[0]||''),subject=parts[1]||'',
      title=parts.slice(2).join('|');
  wrap.querySelectorAll('button').forEach(function(b){
   var t=b.textContent||'';
   if(t.indexOf('Exam Important Q&A Pack')>=0){b.remove();return;}
   if(t.indexOf('সমাস')>=0&&
      !(cls==='X'&&subject==='Bengali'&&/সমাস|Samas/i.test(title)))
    b.remove();});
  if(!wrap.childNodes.length)wrap.remove();});}
var timer=null;
function soon(){clearTimeout(timer);timer=setTimeout(function(){
 apply();},60);}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>80)clearInterval(t);},100);}
document.addEventListener('DOMContentLoaded',soon);
if(window.MutationObserver)
 new MutationObserver(soon).observe(document.documentElement,
  {childList:true,subtree:true});
/* ---- Chapter exam strict mapping ----
   Old chapterQuestions() used POSITION only (bank[subject][index+1]),
   so inserting Bliss/Sahitya chapters before grammar (v122/v123/v128)
   shifted every following chapter's exam onto the wrong chapter
   (e.g. Father's Help received the Tense set). V-IX fell through to a
   generator using OTHER chapters' notes as options. Both are stopped:
   real questions only for the 83 verified Class X titles below,
   keyed by exact title -> original qbank slot; anything else is
   "coming soon" with no fake exam. */
var EXAM_MAP={
 "Bengali": {
  "Karak and Akarak Samparka (কারক ও অকারক সম্পর্ক)": 1,
  "Samas (সমাস)": 2,
  "Bakya: Types and Transformation (বাক্য)": 3,
  "Bachya Paribartan (বাচ্য পরিবর্তন)": 4,
  "Sandhi and Shabda Gathan Revision": 5,
  "Prabandha Rachana (প্রবন্ধ রচনা)": 6,
  "Pratibedan Rachana (প্রতিবেদন)": 7,
  "Kalpanik Sanglap (কাল্পনিক সংলাপ)": 8,
  "Anubad (অনুবাদ)": 9,
  "Answering Prose and Story Questions": 10,
  "Answering Poetry Questions": 11,
  "Drama and Supplementary Reader: How to Answer": 12
 },
 "English": {
  "Tense and Verb Forms: Madhyamik Practice": 1,
  "Articles, Prepositions and Phrasal Verbs": 2,
  "Voice Change: Advanced": 3,
  "Narration Change: Advanced": 4,
  "Transformation: Degrees, Too-To and Joining-Splitting": 5,
  "Clauses and Sentence Transformation": 6,
  "Paragraph Writing": 7,
  "Letter Writing: Official and Editorial": 8,
  "Notice and Newspaper Report Writing": 9,
  "Story, Dialogue and Diary Writing": 10,
  "Summary and Precis Writing": 11,
  "Unseen Comprehension: How to Answer": 12
 },
 "Geography": {
  "Exogenetic Processes and Resultant Landforms": 1,
  "Atmosphere": 2,
  "Hydrosphere": 3,
  "Waste Management": 4,
  "India: Physical and Economic Environment": 5,
  "Satellite Imagery and Topographical Map": 6,
  "Map Work (India)": 7
 },
 "History": {
  "Ideas of History": 1,
  "Reform: Characteristics and Observations": 2,
  "Resistance and Rebellion: Characteristics and Analyses": 3,
  "Early Stages of Collective Action: Characteristics and Analyses": 4,
  "Alternative Ideas and Initiatives": 5,
  "Peasant, Working Class and Left Movements in 20th Century India": 6,
  "Movements Organized by Women, Students and Marginal People in 20th Century India": 7,
  "Post-Colonial India: Second Half of the 20th Century (1947-1964)": 8
 },
 "Life Science": {
  "Control and Coordination in Living Organisms": 1,
  "Continuity of Life": 2,
  "Heredity and Common Genetic Diseases": 3,
  "Evolution and Adaptation": 4,
  "Environment, Its Resources and Their Conservation": 5
 },
 "Mathematics": {
  "Quadratic Equations in One Variable": 1,
  "Simple Interest": 2,
  "Theorems Related to Circle": 3,
  "Rectangular Parallelopiped or Cuboid": 4,
  "Ratio and Proportion": 5,
  "Compound Interest and Uniform Rate of Increase or Decrease": 6,
  "Theorems Related to Angles in a Circle": 7,
  "Right Circular Cylinder": 8,
  "Quadratic Surds": 9,
  "Theorems Related to Cyclic Quadrilaterals": 10,
  "Construction: Circumcircle and Incircle of a Triangle": 11,
  "Sphere": 12,
  "Variation": 13,
  "Partnership Business": 14,
  "Theorems Related to Tangent of a Circle": 15,
  "Right Circular Cone": 16,
  "Construction: Tangent to a Circle": 17,
  "Similarity": 18,
  "Problems Related to Different Solid Objects": 19,
  "Trigonometry: Concept of Measurement of Angle": 20,
  "Construction: Determination of Mean Proportional": 21,
  "Pythagoras Theorem": 22,
  "Trigonometric Ratios and Trigonometric Identities": 23,
  "Trigonometric Ratios of Complementary Angles": 24,
  "Application of Trigonometric Ratios: Heights and Distances": 25,
  "Statistics: Mean, Median, Ogive, Mode": 26
 },
 "Physical Science": {
  "Concerns About Our Environment": 1,
  "Behaviour of Gases": 2,
  "Chemical Calculations": 3,
  "Thermal Phenomena": 4,
  "Light": 5,
  "Current Electricity": 6,
  "Atomic Nucleus": 7,
  "Periodic Table and Periodicity": 8,
  "Ionic and Covalent Bonding": 9,
  "Electricity and Chemical Reactions": 10,
  "Inorganic Chemistry in Laboratory and Industry": 11,
  "Metallurgy": 12,
  "Organic Chemistry": 13
 }
};
function examFix(){
 var a=window.AEH;if(!a||a._mappingFixExam)return !!(a&&a._mappingFixExam);
 if(typeof a.chapterQuestions!=='function')return false;
 a._mappingFixExam=true;
 a.chapterQuestions=function(cls,subject,index,c){
  cls=normCls(cls);
  var title=c&&c.t?String(c.t):'';
  var slot=(cls==='X'&&EXAM_MAP[subject])?EXAM_MAP[subject][title]:null;
  if(!slot)return{qs:[],practice:false,unavailable:true};
  var bank=this.chapterQuestionBank();
  var raw=bank&&bank[subject]&&bank[subject][String(slot)];
  if(!raw||!raw.length)return{qs:[],practice:false,unavailable:true};
  var seen={},qs=[];
  raw.forEach(function(q){
   var key=String(q[1]||'').trim().toLowerCase();
   if(seen[key])return;seen[key]=1;
   if(!(q[3]>=0&&q[3]<(q[2]||[]).length))return;
   qs.push({type:q[0],q:q[1],options:q[2],ans:q[3],expl:q[4],
    topic:this.chapterTopicFor?this.chapterTopicFor(q[1]+' '+(q[4]||''),c):''});},this);
  return{qs:qs,practice:false};};
 var origExamHtml=a.stuHubChapterExamHtml;
 if(typeof origExamHtml==='function'){
  a.stuHubChapterExamHtml=function(st,c){
   var data=this.chapterQuestions(st.cls,st.subject,st.index,c);
   if(data.unavailable||!data.qs.length)
    return '<h4 style="margin:0 0 6px">✍️ Practice Area</h4>'+
     '<p class="muted-s">Chapter MCQ exam for this chapter is '+
     'coming soon. No other chapter questions are shown here.</p>';
   return origExamHtml.call(this,st,c);};}
 var origQHtml=a.stuHubQuestionsHtml;
 if(typeof origQHtml==='function'){
  a.stuHubQuestionsHtml=function(st,c){
   var data=this.chapterQuestions(st.cls,st.subject,st.index,c);
   if(data.unavailable||!data.qs.length){
    var topics=(c&&Array.isArray(c.topics)&&c.topics.length)?
     c.topics:[c?c.t:''];
    var self=this;
    return '<p class="muted-s"><b>Chapter questions for this '+
     'chapter are coming soon.</b> No other chapter questions '+
     'are shown here.</p>'+
     '<h4 style="margin:0 0 6px">🗣️ Long Question Discussion '+
     '(this chapter only)</h4>'+
     topics.map(function(tp){
      return '<details style="margin:8px 0;border:1px solid '+
       '#E3E9F2;border-radius:10px;padding:10px 12px;background:#fff">'+
       '<summary style="cursor:pointer;font-weight:700">'+
       self.esc(tp)+'</summary><p style="margin:8px 0 0">Write: '+
       'introduction → main points with example → conclusion. '+
       'Underline keywords.</p></details>';}).join('');}
   return origQHtml.call(this,st,c);};}
 /* More Practice Exams: exact subject only, never all-subjects fallback */
 if(typeof a.stuHubExamHtml==='function'){
  a.stuHubExamHtml=function(st,c){
   var exams=[];
   try{exams=this.practiceExamData().exams.filter(function(e){
    return this.pexNormCls(e.cls)===normCls(st.cls)&&
     String(e.subject||'')===String(st.subject||'');},this);}catch(_){}
   if(!exams.length)return '';
   var self=this;
   return '<h4 style="margin:16px 0 6px">📝 More Practice Exams — '+
    self.esc(st.subject)+'</h4>'+exams.map(function(e){
    return '<div class="card" style="margin:8px 0"><b>📝 '+
     self.esc(e.subject)+' — '+self.esc(e.topic||'Practice Exam')+
     '</b><div class="muted-s">'+(e.questions?e.questions.length:0)+
     ' questions · Class '+self.esc(st.cls)+'</div>'+
     '<button type="button" class="btn gold" style="margin-top:8px" '+
     'data-exam-id="'+self.esc(e.id)+'" '+
     'onclick="AEH.practiceExamStart(this.dataset.examId)">'+
     '▶ Start Exam</button></div>';}).join('');};}
 return true;}
if(!examFix()){var et=0;var eti=setInterval(function(){
 if(examFix()||++et>80)clearInterval(eti);},100);}
window.AEH_MAPPING_FIX_V148={apply:apply,allowed:allowed,
 tighten:TIGHTEN,examMap:EXAM_MAP,examFix:examFix};
soon();})();
