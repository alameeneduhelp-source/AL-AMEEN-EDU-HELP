/* v299: persistent explicit-logout guard.
   Root cause: db.session is inside aeh_db_v1, which Firestore sync
   overwrites wholesale. The v224 guard only cleared for ~4s, so a
   later sync snapshot resurrected the old session after logout and
   blocked reaching admin/student login. This guard keeps an explicit
   logged-out flag (local only, never synced) until a fresh login
   submit, strips session from synced db writes, and clears the
   in-memory session. No student/settings data is touched. */
(function(){
'use strict';
if(window.__aehV299)return;window.__aehV299=1;
var FLAG='aeh_logged_out_v299';
var rawSet=localStorage.setItem.bind(localStorage);
var rawGet=localStorage.getItem.bind(localStorage);
var rawRemove=localStorage.removeItem.bind(localStorage);
function flagged(){try{return rawGet(FLAG)==='1';}catch(e){return false;}}
function clearSession(){
  try{if(window.AEH&&AEH.db)AEH.db.session=null;}catch(e){}
  try{rawRemove('aeh_admin_session');}catch(e){}
  try{var s=rawGet('aeh_db_v1');if(s){var db=JSON.parse(s);if(db&&db.session){db.session=null;rawSet('aeh_db_v1',JSON.stringify(db));}}}catch(e){}
}
/* Strip session from any synced db write while logged out. */
localStorage.setItem=function(k,v){
  try{
    if(flagged()&&k==='aeh_admin_session')return;
    if(flagged()&&k==='aeh_db_v1'&&typeof v==='string'){
      var db=JSON.parse(v);if(db&&db.session){db.session=null;v=JSON.stringify(db);}
    }
  }catch(e){}
  return rawSet(k,v);
};
function label(el){return ((el&&(el.innerText||el.textContent||el.value))||'').trim().toLowerCase();}
document.addEventListener('click',function(ev){
  var el=ev.target&&ev.target.closest?ev.target.closest('button,a,[role="button"],input[type="submit"]'):null;
  if(!el)return;
  var t=label(el);
  if(t.indexOf('logout')>-1||t.indexOf('log out')>-1||t.indexOf('sign out')>-1){
    try{rawSet(FLAG,'1');sessionStorage.setItem('aeh_force_logout','1');}catch(e){}
    clearSession();
    return;
  }
  /* Fresh login submit clears the flag. Nav buttons that merely open
     a login form have no credential field nearby, so they do not. */
  if(/login|sign in/.test(t)){
    var scope=el.closest('form')||el.closest('[class*="modal"],[class*="card"],[id*="login"],[id*="Login"]')||document;
    var cred=scope.querySelector&&scope.querySelector('input[type="password"],input[type="tel"],input[name*="mobile" i],input[name*="dob" i],input[id*="mobile" i],input[id*="dob" i],input[id*="pass" i]');
    if(cred){try{rawRemove(FLAG);}catch(e){}}
  }
},true);
document.addEventListener('submit',function(){try{rawRemove(FLAG);}catch(e){}},true);
if(flagged())clearSession();
var reloads=0;
setInterval(function(){
  if(!flagged())return;
  var had=false;
  try{had=!!(window.AEH&&AEH.db&&AEH.db.session);}catch(e){}
  clearSession();
  /* If sync re-rendered a panel from its in-memory copy, reload once
     in a while (storage is already stripped) to land on home. */
  if(had&&reloads<3){
    var now=Date.now(),last=0;
    try{last=+sessionStorage.getItem('aeh_v299_reload')||0;}catch(e){}
    if(now-last>8000){reloads++;try{sessionStorage.setItem('aeh_v299_reload',String(now));}catch(e){}location.reload();}
  }
},400);
})();
