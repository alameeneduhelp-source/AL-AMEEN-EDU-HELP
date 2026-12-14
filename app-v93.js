/* v93: remove Exam Preview (admin + front), stop login loop.
   Chapter MCQ Exam inside Study Center is untouched. */
(function(){'use strict';
function qsa(s){try{return [].slice.call(document.querySelectorAll(s))}catch(e){return[]}}
function role(){try{var s=window.AEH&&AEH.db&&AEH.db.session;return s&&s.role?s.role:null}catch(e){return null}}
function hidePreview(){
 qsa('a,button').forEach(function(el){
  var t=(el.textContent||'').replace(/\s+/g,' ').trim();
  var oc=el.getAttribute&&el.getAttribute('onclick')||'';
  if(/Online Exam Preview|Exam Preview/i.test(t)||(/openOnlineExams/.test(oc)&&role()!=='student')){
   el.style.display='none';el.setAttribute('data-v93-hidden','1');
  }
 });
 var ex=document.getElementById('onlineExams');
 if(ex&&role()!=='student')ex.style.display='none';
}
function enforce(){
 var r=role();hidePreview();
 if(!r)return;
 var m=document.getElementById('modalLogin');
 if(m){m.classList.remove('active');m.style.display='none';}
 var site=document.getElementById('view-site');
 if(site){site.classList.remove('active');site.style.display='none';}
 var panel=document.getElementById(r==='student'?'view-student':'view-admin');
 if(panel){panel.classList.add('active');panel.style.display='block';}
 if(/login/i.test(location.hash||''))try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
}
function ready(){
 enforce();
 if(!window.AEH||AEH._v93)return;AEH._v93={enforce:enforce};
 if(typeof AEH.openOnlineExams==='function'){
  var orig=AEH.openOnlineExams;
  AEH.openOnlineExams=function(){
   var r=role();
   if(r==='admin'||r==='staff'){try{this.showAdminView('dashboard')}catch(e){}enforce();return;}
   if(!r){enforce();return;} /* no front preview, no login prompt loop */
   return orig.apply(this,arguments);
  };
 }
 ['openLoginModal'].forEach(function(n){
  if(typeof AEH[n]!=='function')return;var o=AEH[n];
  AEH[n]=function(){if(role()){enforce();return;}return o.apply(this,arguments);};
 });
 if(typeof AEH.goSite==='function'){var g=AEH.goSite;AEH.goSite=function(){if(role()){enforce();return;}return g.apply(this,arguments);};}
 enforce();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
setInterval(function(){ready();enforce();},700);
})();
