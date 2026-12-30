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

/* v301: unify out-flags (parallel edits diverged), pointerdown
   handling (v224 stops click propagation), force-show login modal
   (stale role guard swallowed openLoginModal). */
(function(){
var F1='aeh_logged_out_v299',F2='aeh_out_v299';
function setOut(){try{localStorage.setItem(F1,'1');localStorage.setItem(F2,'1');}catch(e){}}
function clearOut(){try{localStorage.removeItem(F1);localStorage.removeItem(F2);sessionStorage.removeItem('aeh_force_logout');}catch(e){}}
function adopt(){try{var f=sessionStorage.getItem('aeh_force_logout');if(f&&Date.now()-(+f||0)<180000)setOut();}catch(e){}}
adopt();setInterval(adopt,500);
function show(){var m=document.getElementById('modalLogin');if(!m)return;m.classList.remove('hidden');m.removeAttribute('hidden');m.style.display='flex';m.style.visibility='visible';m.style.opacity='1';m.style.zIndex='99999';}
document.addEventListener('pointerdown',function(ev){
 var el=ev.target&&ev.target.closest?ev.target.closest('button,a,[role="button"],input[type="submit"]'):null;if(!el)return;
 var t=((el.innerText||el.textContent||el.value)||'').trim().toLowerCase();
 if(/logout|log out|sign out/.test(t)){setOut();setTimeout(setOut,700);return;}
 if(t==='login'||t==='sign in'){
  if(el.closest&&el.closest('#modalLogin')){clearOut();}
  else{setOut();setTimeout(show,60);setTimeout(show,400);}
  return;
 }
 if(/login|sign in/.test(t)&&el.closest&&el.closest('#modalLogin'))clearOut();
},true);
})();

/* v302: nav label is an emoji + Login, and the main click handler
   cleared the out-flag (credential fields exist in hidden DOM), so
   clicking Login resurrected the synced session instead of opening
   the modal. Re-assert out + show modal after the click settles. */
(function(){
function setOut(){try{localStorage.setItem('aeh_logged_out_v299','1');localStorage.setItem('aeh_out_v299','1');}catch(e){}}
function show(){var m=document.getElementById('modalLogin');if(!m)return;m.classList.remove('hidden');m.removeAttribute('hidden');m.style.display='flex';m.style.visibility='visible';m.style.opacity='1';m.style.zIndex='99999';}
document.addEventListener('pointerdown',function(ev){
 var el=ev.target&&ev.target.closest?ev.target.closest('button,a'):null;if(!el)return;
 var t=((el.innerText||el.textContent)||'').toLowerCase().replace(/[^a-z ]/g,'').trim();
 if((t==='login'||t==='sign in')&&!(el.closest&&el.closest('#modalLogin'))){
  setOut();[80,350,900].forEach(function(ms){setTimeout(function(){setOut();show();},ms);});
 }
},true);
})();

/* v303: v224 purge deletes keys matching /logged/, killing the
   out-flag, and ensureStudent re-saves AEH.db.session. Protect flags
   while force-logout is fresh; independently null in-memory session
   whenever either out-flag is set. */
(function(){
if(window.__aehV303)return;window.__aehV303=1;
var FLAGS=['aeh_logged_out_v299','aeh_out_v299'];
var rawRemove=localStorage.removeItem.bind(localStorage);
localStorage.removeItem=function(k){
 try{var f=sessionStorage.getItem('aeh_force_logout');
  if(FLAGS.indexOf(k)>-1&&f&&Date.now()-(+f||0)<180000)return;}catch(e){}
 return rawRemove(k);
};
setInterval(function(){
 try{
  var out=localStorage.getItem(FLAGS[0])==='1'||localStorage.getItem(FLAGS[1])==='1';
  var f=sessionStorage.getItem('aeh_force_logout');
  if(f&&Date.now()-(+f||0)<180000){out=true;localStorage.setItem(FLAGS[0],'1');localStorage.setItem(FLAGS[1],'1');}
  if(out&&window.AEH&&AEH.db&&AEH.db.session)AEH.db.session=null;
 }catch(e){}
},300);
})();

/* v305: Save Institution Profile said admin email missing while the
   visible field was filled: duplicate admin-email inputs exist and
   the handler reads a hidden one. Sync visible value to all
   admin-email-like inputs before save. */
(function(){
if(window.__aehV305)return;window.__aehV305=1;
function sync(){
 try{
  var inputs=[].slice.call(document.querySelectorAll('input'));
  var vis=inputs.filter(function(i){return i.offsetParent&&/@/.test(i.value||'')&&/admin/i.test((i.id||'')+' '+(i.name||'')+' '+(i.placeholder||''));});
  if(!vis.length)vis=inputs.filter(function(i){return i.offsetParent&&/@/.test(i.value||'');});
  if(!vis.length)return;
  var v=vis[0].value.trim();
  inputs.forEach(function(i){var k=((i.id||'')+' '+(i.name||'')).toLowerCase();
   if(k.indexOf('admin')>-1&&k.indexOf('mail')>-1&&i.value!==v){i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));}});
 }catch(e){}
}
document.addEventListener('pointerdown',function(ev){
 var el=ev.target&&ev.target.closest?ev.target.closest('button,a'):null;if(!el)return;
 if(/save institution|change admin password/i.test(el.innerText||el.textContent||''))sync();
},true);
setInterval(sync,800);
})();

/* v306: admin email input has no data-key/name the save handler
   reads. Tag it and write value into db settings objects on save. */
(function(){
if(window.__aehV306)return;window.__aehV306=1;
function findAdminEmail(){
 var inputs=[].slice.call(document.querySelectorAll('input'));
 return inputs.filter(function(i){return i.offsetParent&&/@/.test(i.placeholder||'');})[0]
  ||inputs.filter(function(i){return i.offsetParent&&/@gmail\./.test(i.value||'');})[0];
}
function sync(){
 try{
  var src=findAdminEmail();if(!src||!/@/.test(src.value||''))return;
  var v=src.value.trim();
  src.dataset.key='adminEmail';if(!src.name)src.name='adminEmail';
  document.querySelectorAll('input').forEach(function(i){
   var k=((i.id||'')+' '+(i.name||'')+' '+(i.dataset&&i.dataset.key||'')).toLowerCase();
   if(k.indexOf('admin')>-1&&(k.indexOf('mail')>-1||k.indexOf('email')>-1)&&i.value!==v)i.value=v;
  });
  if(window.AEH&&AEH.db){['settings','institution','profile','config'].forEach(function(k){
   if(AEH.db[k]&&typeof AEH.db[k]==='object'){AEH.db[k].adminEmail=v;AEH.db[k].adminLoginEmail=v;}});}
 }catch(e){}
}
document.addEventListener('pointerdown',function(ev){
 var el=ev.target&&ev.target.closest?ev.target.closest('button,a'):null;if(!el)return;
 if(/save institution|change admin password/i.test(el.innerText||el.textContent||''))sync();
},true);
setInterval(sync,800);
})();

/* v307: v305 fallback synced institution EMAIL into admin field,
   corrupting it. Repair admin field from its placeholder and keep
   institution email untouched. */
(function(){
if(window.__aehV307)return;window.__aehV307=1;
function fix(){
 try{
  var inputs=[].slice.call(document.querySelectorAll('input'));
  var admin=inputs.filter(function(i){return i.offsetParent&&/@/.test(i.placeholder||'');})[0];
  if(!admin)return;
  var want=(admin.placeholder||'').trim();
  if(/@/.test(want)&&admin.value!==want&&(admin.value.indexOf('info@')===0||(admin.value.match(/@/g)||[]).length!==1))admin.value=want;
  admin.dataset.key='adminEmail';admin.name='adminEmail';
 }catch(e){}
}
setInterval(fix,400);
})();
