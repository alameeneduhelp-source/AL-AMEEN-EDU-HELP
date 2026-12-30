/* Login/logout fix 2: top Login + Login button + Enter must show picker and stay logged in;
   Logout must clear every session/remember key so no panel auto-restores;
   logged-in student record must exist locally so details are not blank / guard does not kick out. */
(function(){
'use strict';
var DB='aeh_db_v1';
function db(){try{return JSON.parse(localStorage.getItem(DB)||'{}')}catch(e){return{}}}
function saveDb(d){try{localStorage.setItem(DB,JSON.stringify(d))}catch(e){}}
function clearSession(){
  try{var d=db();d.session=null;delete d.sessions;delete d.currentUser;delete d.auth;delete d.remember;delete d.loggedIn;saveDb(d);}catch(e){}
  try{Object.keys(localStorage).forEach(function(k){if(k!==DB&&/(session|remember|auth|logged|currentuser|aeh_user|aeh_login)/i.test(k))localStorage.removeItem(k);});}catch(e){}
  try{if(window.AEH&&AEH.db)AEH.db.session=null;}catch(e){}
}
function findStudentCopy(sid,phone,cls){
  var found=null;
  function walk(o,depth){
    if(found||!o||typeof o!=='object'||depth>6)return;
    if(!Array.isArray(o)&&o.name&&(String(o.id||'')===String(sid||'')||(phone&&String(o.phone||o.mobile||o.guardianPhone||'').replace(/\D/g,'').slice(-10)===phone&&String(o.className||o.cls||o.class||'')===String(cls||'')))){found=o;return;}
    Object.keys(o).forEach(function(k){walk(o[k],depth+1);});
  }
  try{Object.keys(localStorage).forEach(function(k){if(k===DB||found)return;try{walk(JSON.parse(localStorage.getItem(k)),0);}catch(e){}});}catch(e){}
  return found;
}
function ensureStudent(){
  try{
    var d=db();var s=d.session||(window.AEH&&AEH.db&&AEH.db.session)||null;
    if(!s)return;
    var role=String(s.role||s.type||'').toLowerCase();
    var sid=s.studentId||s.id||s.uid||null;
    if(role&&role!=='student')return;
    if(!Array.isArray(d.students))d.students=[];
    var phone=String(s.phone||s.mobile||'').replace(/\D/g,'').slice(-10);
    var cls=s.className||s.cls||s.class||'';
    var exists=d.students.some(function(x){return x&&(String(x.id||'')===String(sid||'')||(phone&&String(x.phone||x.mobile||x.guardianPhone||'').replace(/\D/g,'').slice(-10)===phone&&String(x.className||x.cls||x.class||'')===String(cls)));});
    if(exists){if(!d.session){d.session=s;saveDb(d);}return;}
    var copy=findStudentCopy(sid,phone,cls);
    var rec=copy?JSON.parse(JSON.stringify(copy)):{id:sid||('stu-'+phone+'-'+cls),name:s.name||'Student',className:cls,cls:cls,phone:phone,mobile:phone,guardianPhone:phone,admissionNo:s.admissionNo||'',roll:s.roll||'',status:'Active'};
    if(!rec.id)rec.id=sid||('stu-'+phone+'-'+cls);
    d.students.push(rec);
    if(!d.session)d.session=s;
    if(d.session&&!d.session.studentId)d.session.studentId=rec.id;
    saveDb(d);
    try{if(window.AEH&&AEH.db){AEH.db.students=d.students;AEH.db.session=d.session;}}catch(e){}
  }catch(e){}
}
var lastLogin=0;
function doLoginOnce(){
  var now=Date.now();if(now-lastLogin<900)return;lastLogin=now;
  try{sessionStorage.removeItem('aeh_force_logout');}catch(e){}
  if(window.AEH&&typeof AEH.doLogin==='function')AEH.doLogin();
  [300,900,1800,3200].forEach(function(t){setTimeout(ensureStudent,t);});
}
function isLoginForm(f){return f&&f.querySelector&&f.querySelector('input[type=password]');}
function guardForms(){
  document.querySelectorAll('form').forEach(function(f){
    if(!isLoginForm(f))return;
    f.setAttribute('method','post');f.setAttribute('action','javascript:void(0)');f.noValidate=true;
  });
}
document.addEventListener('submit',function(e){if(isLoginForm(e.target)){e.preventDefault();e.stopPropagation();doLoginOnce();}},true);
document.addEventListener('keydown',function(e){
  if(e.key!=='Enter')return;
  var f=e.target&&e.target.closest?e.target.closest('form'):null;
  if(isLoginForm(f)){e.preventDefault();e.stopPropagation();doLoginOnce();}
},true);
document.addEventListener('click',function(e){
  var el=e.target&&e.target.closest?e.target.closest('a,button,[onclick],input[type=submit]'):null;
  if(!el)return;
  var txt=(el.textContent||el.value||'').trim();
  var oc=el.getAttribute&&el.getAttribute('onclick')||'';
  if(/logout/i.test(txt)||/logout/i.test(oc)){
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    clearSession();
    try{sessionStorage.setItem('aeh_force_logout',String(Date.now()));sessionStorage.removeItem('aeh_logout_reloaded');}catch(err){}
    setTimeout(function(){clearSession();location.replace(location.pathname+'?logout='+Date.now());},60);
    return;
  }
  var f=el.closest?el.closest('form'):null;
  if(isLoginForm(f)&&(/login|sign\s*in/i.test(txt)||el.type==='submit')){
    e.preventDefault();e.stopPropagation();doLoginOnce();return;
  }
  if(/class\s*(v|vi|vii|viii|ix|x|xi|xii|\d)/i.test(txt)){
    [250,800,1600,3000].forEach(function(t){setTimeout(ensureStudent,t);});
  }
},true);
function boot(){
  guardForms();ensureStudent();
  try{
    var forced=sessionStorage.getItem('aeh_force_logout');
    if(forced&&Date.now()-Number(forced)<120000){
      clearSession();
      var n=0;var iv=setInterval(function(){clearSession();if(++n>12)clearInterval(iv);},350);
      if(!sessionStorage.getItem('aeh_logout_reloaded')){
        sessionStorage.setItem('aeh_logout_reloaded','1');
        setTimeout(function(){clearSession();location.replace(location.pathname);},900);
      }
    }
  }catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
setInterval(function(){guardForms();ensureStudent();},1500);
})();

/* v299 loader: persistent logout guard (see app-v299.js) */
(function(){if(window.__aehV299)return;var s=document.createElement('script');s.src='app-v299.js?v=299';document.body.appendChild(s);})();

/* v302 loader: cache-bust past SW-cached app-v299.js?v=299 */
(function(){var s=document.createElement('script');s.src='app-v299.js?v=302';document.body.appendChild(s);})();

(function(){var s=document.createElement('script');s.src='app-v299.js?v=303';document.body.appendChild(s);})();

(function(){var s=document.createElement('script');s.src='app-v299.js?v=305';document.body.appendChild(s);})();

(function(){var s=document.createElement('script');s.src='app-v299.js?v=306';document.body.appendChild(s);})();

(function(){var s=document.createElement('script');s.src='app-v299.js?v=307';document.body.appendChild(s);})();
