/* v101 final instruction guard */
(function(){'use strict';if(window.AEH&&AEH._v101)return;window.AEH=window.AEH||{};AEH._v101=true;
var banned=/my courses|live class|answer checker|ask ai teacher|map pointing|exam preview/i;
function sweep(){try{
 document.querySelectorAll('a,button,.nav-item,.side-link,.bottom-nav button,.quick-tile').forEach(function(el){
  var t=(el.textContent||'').trim();
  if(banned.test(t))el.style.display='none';
  if(/^fees card$/i.test(t)&&el.closest&&!el.closest('#stu-fees,#view-student .fees'))el.style.display='none';
 });
 // dashboard white-on-white guard
 document.querySelectorAll('#adm-dashboard .stat-card,#adm-dashboard .card,.dash-card').forEach(function(c){
  c.querySelectorAll('*').forEach(function(n){var s=getComputedStyle(n);if(s.color==='rgb(255, 255, 255)'&&getComputedStyle(c).backgroundColor==='rgb(255, 255, 255)')n.style.color='#0f2a5c';});
 });
 // contact email once in footer/sidebar
 if(!document.getElementById('aeh-contact-mail')){
  var host=document.querySelector('footer')||document.querySelector('.sidebar');
  if(host){var a=document.createElement('a');a.id='aeh-contact-mail';a.href='mailto:alameeneduhelp@gmail.com';a.textContent='✉ alameeneduhelp@gmail.com';a.style.cssText='display:block;padding:10px;font-weight:700;color:#facc15;text-decoration:none;word-break:break-all';host.appendChild(a);}
 }
}catch(e){}}
document.addEventListener('DOMContentLoaded',function(){sweep();setTimeout(sweep,800);setTimeout(sweep,2500);});
new MutationObserver(function(){clearTimeout(window._v101t);window._v101t=setTimeout(sweep,300);}).observe(document.documentElement,{childList:true,subtree:true});
})();
