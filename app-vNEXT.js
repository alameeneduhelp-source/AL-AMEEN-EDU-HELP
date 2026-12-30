/* DEPLOY SAFETY (login-break lesson 2026-12-30): insert the <script> tag
   ONLY immediately before the FINAL </body> of index.html, as the last
   script. NEVER insert by naive string replace that can land inside an
   inline JS string/template — that broke all login. Verify after deploy:
   page loads, no code text leaked, admin login + student login work,
   login modal auto-closes (no reload needed), VII Physical Science
   ch1-3 + VI Life/Physical ch1-2 videos show in Study Center. */
/* AL AMEEN EDU HELP — Science subject fix + login modal auto-close
   (2026-12-30). Load LAST, after batch23 embeds.
   Registry fact (MCQ banks data_vi_sci_hist_geo.py / data_vii_sci.py):
   Classes VI/VII subjects are 'Physical Science' + 'Life Science';
   there is NO 'Science' subject in the app, so videos filed under
   sub:'Science' (batch1 VI ch1-2, batch23 VII ch1-3) never show.
   This overlay moves them to the real subjects:
     VI  ch1 পরিবেশ ও জীবজগতের পারস্পরিক নির্ভরতা -> Life Science
     VI  ch2 আমাদের চারপাশের ঘটনাসমূহ              -> Physical Science
     VII ch1 ভৌত পরিবেশ / ch2 সময় ও গতি /
         ch3 পরমাণু, অণু ও রাসায়নিক বিক্রিয়া        -> Physical Science
   Wrong-subject entries created by earlier overlays are removed.
   Also: login modal (#modalLogin) stayed overlaid after successful
   admin/student login until reload — now auto-closed as soon as a
   session is established and a dashboard view is active. Class-picker
   step is unaffected (no session yet at that point). Explicit Login
   button click can still reopen it. */
(function(){'use strict';
var ITEMS=[
 {cls:'VI',sub:'Life Science',name:'পরিবেশ ও জীবজগতের পারস্পরিক নির্ভরতা',
  aliases:['পরিবেশ ও জীবজগতের নির্ভরতা','Interdependence of Organisms and the Environment'],videoId:'Ys63zY78urE'},
 {cls:'VI',sub:'Physical Science',name:'আমাদের চারপাশের ঘটনাসমূহ',
  aliases:['চারপাশের ঘটনা','আমাদের চারপাশের পরিবর্তন ও ঘটনা','Phenomena Around Us'],videoId:'SEteOliiRCY'},
 {cls:'VII',sub:'Physical Science',name:'ভৌত পরিবেশ',
  aliases:['Physical Environment'],videoId:'u5hoTL5FtQU'},
 {cls:'VII',sub:'Physical Science',name:'সময় ও গতি',
  aliases:['Time and Motion'],videoId:'KczIrepkpZw'},
 {cls:'VII',sub:'Physical Science',name:'পরমাণু, অণু ও রাসায়নিক বিক্রিয়া',
  aliases:['পরমাণু অণু ও রাসায়নিক বিক্রিয়া','Atom, Molecule and Chemical Reaction'],videoId:'6a5ENICkaEQ'}
];
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0;}
function applyScience(){var a=(typeof window!=='undefined')&&window.AEH;
 if(!a||typeof a.chapterLibraryData!=='function')return false;
 var d=a.chapterLibraryData();if(!d)return false;
 var patched=0,added=0,removedWrong=0;
 ITEMS.forEach(function(it){
  if(!d[it.cls])d[it.cls]={};
  if(!Array.isArray(d[it.cls][it.sub]))d[it.cls][it.sub]=[];
  var list=d[it.cls][it.sub],names=[it.name].concat(it.aliases),entry=null;
  list.forEach(function(e){if(!entry&&e&&typeof e.t==='string'&&names.some(function(n){return starts(e.t,n);}))entry=e;});
  if(!entry){entry={t:it.name,n:[it.name+' — Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:[it.name]};
   list.push(entry);added++;}else patched++;
  entry.videoId=it.videoId;
  /* remove this video from every other class/subject; drop the whole
     entry if it is an overlay-created stub in the wrong subject
     (e.g. 'Science'), otherwise just clear the videoId */
  Object.keys(d).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){
   var l=d[c][s];if(!Array.isArray(l))return;
   for(var i=l.length-1;i>=0;i--){var e=l[i];
    if(e!==entry&&e&&e.videoId===it.videoId){
     if(s==='Science'||c!==it.cls){l.splice(i,1);removedWrong++;}
     else delete e.videoId;}}
   if(s==='Science'&&l.length===0)delete d[c][s];
  });});
 });
 window.AEH_SCIENCE_FIX_20261230={total:ITEMS.length,patched:patched,added:added,removedWrongSubject:removedWrong,
  ids:ITEMS.map(function(i){return i.cls+'|'+i.sub+'|'+i.name+'|'+i.videoId;})};
 return true;}

/* ---- login modal auto-close ----
   HANG FIX (2026-12-30 night): previous version used a mutation observer
   on #modalLogin class/style whose callback called closeLogin(), which
   unconditionally rewrote class/style/aria-hidden -> observer fired
   again -> infinite microtask loop, page hung on admin login. It also
   ran a permanent 1s interval parsing the whole localStorage DB.
   Now: NO observer, NO permanent interval. One bounded watcher
   (400ms, max 75 tries = 30s, re-entry guarded) started at boot and
   re-started by doLogin/enterAdmin/enterStudent; it stops as soon as
   the modal is closed. closeLogin() is idempotent: if already closed
   it performs ZERO DOM writes. */
var allowOpenUntil=0,watching=false;
function sessionRole(){
 try{var a=window.AEH;
  if(a&&a.db){var s=a.db.session;return (s&&s.role)||null;}}catch(e){}
 /* fallback only when app object absent; never parse the big DB on a
    timer while AEH exists */
 try{var raw=localStorage.getItem('aeh_db_v1');
  if(raw){var db=JSON.parse(raw);if(db&&db.session&&db.session.role)return db.session.role;}}catch(e){}
 return null;}
function dashboardActive(){
 return !!document.querySelector('#view-admin.active,#view-student.active');}
function modalClosed(m){
 return !m.classList.contains('active')&&m.style.display==='none';}
function closeLogin(){
 var m=document.getElementById('modalLogin');if(!m)return true;
 if(modalClosed(m))return true; /* already closed: no DOM writes at all */
 if(m.classList.contains('active'))m.classList.remove('active');
 if(m.style.display!=='none')m.style.display='none';
 if(m.getAttribute&&m.getAttribute('aria-hidden')!=='true')
  m.setAttribute('aria-hidden','true');
 try{if(document.body.classList.contains('modal-open'))
  document.body.classList.remove('modal-open');}catch(e){}
 return true;}
/* returns true when watcher may stop (modal closed while logged in) */
function closeIfLoggedIn(){
 if(Date.now()<allowOpenUntil)return false;
 if(!sessionRole())return false;
 if(!dashboardActive())return false;
 return closeLogin();}
var MAX_TRIES=75;
function startWatch(){
 if(watching)return;watching=true;
 var tries=0;
 var iv=setInterval(function(){
  var done=false;
  try{wrap();done=closeIfLoggedIn();}catch(e){done=true;}
  if(done||++tries>=MAX_TRIES){clearInterval(iv);watching=false;}
 },400);}
function wrap(){
 var a=window.AEH;if(!a||a._modalAutoCloseFix)return;
 a._modalAutoCloseFix=true;
 ['enterAdmin','enterStudent','doLogin'].forEach(function(fn){
  if(typeof a[fn]==='function'){var orig=a[fn].bind(a);
   a[fn]=function(){var r=orig.apply(null,arguments);startWatch();return r;};}});
 if(typeof a.openModal==='function'){var om=a.openModal.bind(a);
  a.openModal=function(id){
   if(id==='modalLogin'&&Date.now()>=allowOpenUntil&&sessionRole()&&dashboardActive()){
    closeLogin();return;}
   var r=om.apply(null,arguments);
   if(id==='modalLogin'){var m=document.getElementById('modalLogin');
    if(m){if(m.style.display==='none')m.style.display='';
     if(m.removeAttribute)m.removeAttribute('aria-hidden');}}
   return r;};}
}
function initDom(){
 /* explicit Login button click may reopen (switch account) */
 document.addEventListener('click',function(ev){
  var t=ev.target;
  if(t&&t.closest&&t.closest('#headerLoginBtn,[data-open-login]'))
   allowOpenUntil=Date.now()+3000;
 },true);
 wrap();
 startWatch(); /* bounded; stops on close or after 30s */
}
if(typeof document!=='undefined'&&typeof window!=='undefined'){
 if(!applyScience()){var t=0,siv=setInterval(function(){
  if(applyScience()||++t>80)clearInterval(siv);},100);}
 if(document.readyState==='loading')
  document.addEventListener('DOMContentLoaded',initDom);
 else initDom();
}
if(typeof module!=='undefined')module.exports={ITEMS:ITEMS,applyScience:applyScience};
})();
