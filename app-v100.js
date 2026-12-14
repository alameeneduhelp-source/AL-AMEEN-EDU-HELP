/* v100 mobile audit: error guard, viewport, QR playsinline, SW update */
(function(){'use strict';
var meta=document.querySelector('meta[name=viewport]');
if(!meta){meta=document.createElement('meta');meta.name='viewport';document.head.appendChild(meta);}
meta.content='width=device-width,initial-scale=1,viewport-fit=cover';
var shown=false;
window.addEventListener('error',function(e){if(shown)return;shown=true;console.warn('[v100]',e.message);setTimeout(function(){shown=false;},8000);});
function fix(){document.querySelectorAll('video').forEach(function(v){v.setAttribute('playsinline','');v.muted=v.muted;});}
new MutationObserver(function(){fix();}).observe(document.documentElement,{childList:true,subtree:true});
fix();
if('serviceWorker' in navigator){navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update();}).catch(function(){});}
window.AEH=window.AEH||{};window.AEH._v100=true;
})();
