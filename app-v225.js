/* Login fix 3: AEH.doLogin must always receive an event whose target is the login form
   (v221 picker reads e.target). Normalize missing/invalid events. */
(function(){
'use strict';
function findForm(){
  var forms=[].slice.call(document.querySelectorAll('form'));
  var f=forms.filter(function(x){return x.querySelector('input[type=password]');})[0]
    ||forms.filter(function(x){return /login/i.test(x.id+' '+x.className);})[0]
    ||forms[0]||null;
  return f;
}
function wrap(){
  if(!window.AEH||typeof AEH.doLogin!=='function'||AEH.doLogin._fix225)return;
  var orig=AEH.doLogin;
  var wrapped=function(e){
    if(!e||!e.target||!e.target.querySelector){
      e={target:findForm(),preventDefault:function(){},stopPropagation:function(){}};
    }
    return orig.call(AEH,e);
  };
  wrapped._fix225=true;
  AEH.doLogin=wrapped;
}
wrap();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wrap);
setInterval(wrap,300);
})();
