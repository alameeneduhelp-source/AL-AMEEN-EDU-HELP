/* Login Enter GET-leak + logout session fix. Load LAST. */
(function(){
'use strict';
var CRED_PARAMS=['adminU','adminP','setupU','setupP','setupP2','studentU','studentP','mobile','dob','password','email','username'];
function cleanUrl(loc){
  try{
    var u=new URL(loc.href); var changed=false;
    CRED_PARAMS.forEach(function(k){ if(u.searchParams.has(k)){u.searchParams.delete(k);changed=true;} });
    if(changed) history.replaceState(null,'',u.pathname+(u.searchParams.toString()?'?'+u.searchParams.toString():'')+u.hash);
    return changed;
  }catch(e){ return false; }
}
function isLoginForm(f){
  if(!f) return false;
  if(f.id==='loginForm') return true;
  var s=(f.id+' '+(f.className||'')+' '+(f.getAttribute&&f.getAttribute('onsubmit')||'')).toLowerCase();
  if(/login|signin|sign-in/.test(s)) return true;
  return !!(f.querySelector&&f.querySelector('input[type=password]')&&/login|admin|student/.test(s));
}
function loginButton(f){
  return f.querySelector('button[type=submit],input[type=submit],button.btn,button');
}
function guard(){
  cleanUrl(location);
  document.addEventListener('submit',function(ev){
    var f=ev.target;
    if(isLoginForm(f)){
      ev.preventDefault(); ev.stopPropagation();
      if(window.AEH&&typeof AEH.doLogin==='function'&&f.id==='loginForm'){ try{AEH.doLogin(ev);}catch(e){} }
      return false;
    }
  },true);
  document.addEventListener('keydown',function(ev){
    if(ev.key!=='Enter') return;
    var t=ev.target; if(!t||!t.form) return;
    if(isLoginForm(t.form)){
      ev.preventDefault(); ev.stopPropagation();
      var b=loginButton(t.form);
      if(b) b.click();
      else if(window.AEH&&AEH.doLogin) AEH.doLogin(ev);
    }
  },true);
  // Force POST-less forms: method dialog prevents GET navigation even if JS handlers fail
  document.querySelectorAll('form').forEach(function(f){ if(isLoginForm(f)){ f.method='post'; f.setAttribute('action','javascript:void(0)'); }});
}
function clearSession(){
  try{ sessionStorage.clear(); }catch(e){}
  try{
    var kill=[];
    for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i);
      if(k&&/session|remember|login|auth|token/i.test(k)) kill.push(k); }
    kill.forEach(function(k){ localStorage.removeItem(k); });
    // Null session inside db without deleting institution data
    var raw=localStorage.getItem('aeh_db_v1');
    if(raw){ var db=JSON.parse(raw); if(db){ db.session=null; localStorage.setItem('aeh_db_v1',JSON.stringify(db)); } }
  }catch(e){}
  if(window.AEH&&AEH.db) AEH.db.session=null;
}
function wrapLogout(){
  if(!window.AEH||typeof AEH.logout!=='function'||AEH._logoutFix) return;
  var orig=AEH.logout.bind(AEH); AEH._logoutFix=true;
  AEH.logout=function(){
    var wasExam=AEH._takingActive;
    try{ orig(); }catch(e){}
    if(wasExam) return; // exam-confirm path: orig handles; user may cancel
    clearSession();
    cleanUrl(location);
    setTimeout(function(){ location.replace(location.pathname); },50);
  };
}
if(typeof document!=='undefined'){
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){guard();wrapLogout();});
  else { guard(); wrapLogout(); }
  setInterval(wrapLogout,1000);
}
if(typeof module!=='undefined') module.exports={isLoginForm:isLoginForm,CRED_PARAMS:CRED_PARAMS};
})();
