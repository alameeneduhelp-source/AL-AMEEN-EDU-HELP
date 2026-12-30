/* v299: persistent explicit-logout guard. db.session lives inside
   aeh_db_v1 which Firestore sync overwrites wholesale; the v224 guard
   only cleared for ~4s and its key purge deletes keys matching
   /session|logged|auth/, so a later sync resurrected the old session
   after logout and blocked admin/student login. Flag key avoids that
   purge pattern, is local-only, and clears on fresh login submit. */
(function(){
'use strict';
if(window.__aehV299)return;window.__aehV299=1;
try{document.title=document.title.replace(/v29[0-8]/,'v299');}catch(e){}
var FLAG='aeh_out_v299';
var rawSet=localStorage.setItem.bind(localStorage);
var rawGet=localStorage.getItem.bind(localStorage);
var rawRemove=localStorage.removeItem.bind(localStorage);
function flagged(){try{return rawGet(FLAG)==='1';}catch(e){return false;}}
function clearSession(){
 try{if(window.AEH&&AEH.db)AEH.db.session=null;}catch(e){}
 try{rawRemove('aeh_admin_session');}catch(e){}
 try{var s=rawGet('aeh_db_v1');if(s){var db=JSON.parse(s);if(db&&db.session){db.session=null;rawSet('aeh_db_v1',JSON.stringify(db));}}}catch(e){}
}
localStorage.setItem=function(k,v){
 try{
  if(flagged()&&k==='aeh_admin_session')return;
  if(flagged()&&k==='aeh_db_v1'&&typeof v==='string'){var db=JSON.parse(v);if(db&&db.session){db.session=null;v=JSON.stringify(db);}}
 }catch(e){}
 return rawSet(k,v);
};
function label(el){return ((el&&(el.innerText||el.textContent||el.value))||'').trim().toLowerCase();}
document.addEventListener('click',function(ev){
 var el=ev.target&&ev.target.closest?ev.target.closest('button,a,[role="button"],input[type="submit"]'):null;
 if(!el)return;
 var t=label(el);
 if(t.indexOf('logout')>-1||t.indexOf('log out')>-1||t.indexOf('sign out')>-1){
  var set=function(){try{rawSet(FLAG,'1');}catch(e){}clearSession();};
  set();setTimeout(set,700);setTimeout(set,2000);
  return;
 }
 if(/login|sign in/.test(t)){
  var scope=el.closest('form')||el.closest('[class*="modal"],[class*="card"],[id*="login" i]')||document;
  var cred=scope.querySelector&&scope.querySelector('input[type="password"],input[type="tel"],input[id*="mobile" i],input[id*="dob" i],input[id*="pass" i]');
  if(cred){try{rawRemove(FLAG);}catch(e){}}
 }
},true);
document.addEventListener('submit',function(){try{rawRemove(FLAG);}catch(e){}},true);
if(flagged())clearSession();
var reloads=0;
setInterval(function(){
 if(!flagged())return;
 var had=false;try{had=!!(window.AEH&&AEH.db&&AEH.db.session);}catch(e){}
 clearSession();
 if(had&&reloads<3){
  var now=Date.now(),last=0;try{last=+sessionStorage.getItem('aeh_v299_reload')||0;}catch(e){}
  if(now-last>8000){reloads++;try{sessionStorage.setItem('aeh_v299_reload',String(now));}catch(e){}location.reload();}
 }
},400);
})();

/* v299b: v224 stops click propagation, so also act on pointerdown;
   and adopt v224's force-logout marker into the persistent flag. */
(function(){
var FLAG='aeh_out_v299';
function adopt(){try{var f=sessionStorage.getItem('aeh_force_logout');if(f&&Date.now()-(+f||0)<180000)localStorage.setItem(FLAG,'1');}catch(e){}}
adopt();setInterval(adopt,500);
document.addEventListener('pointerdown',function(ev){
 var el=ev.target&&ev.target.closest?ev.target.closest('button,a,[role="button"],input[type="submit"]'):null;if(!el)return;
 var t=((el.innerText||el.textContent||el.value)||'').trim().toLowerCase();
 if(/logout|log out|sign out/.test(t)){try{localStorage.setItem(FLAG,'1');}catch(e){}return;}
 if(/login|sign in/.test(t)){
  var scope=el.closest('form')||el.closest('[class*="modal"],[class*="card"],[id*="login" i]')||document;
  if(scope.querySelector&&scope.querySelector('input[type="password"],input[type="tel"],input[id*="mobile" i],input[id*="dob" i],input[id*="pass" i]')){try{localStorage.removeItem(FLAG);sessionStorage.removeItem('aeh_force_logout');}catch(e){}}
 }
},true);
})();
