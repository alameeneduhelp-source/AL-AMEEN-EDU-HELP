/* AL AMEEN v219 — 3D Simulations inside login Study Center, chapter-wise.
   No download/link: opens in-app overlay iframe, loads sim file only on tap. */
(function(){
  /* REGISTRY: class -> subject -> chapter -> sim file.
     Future chapters: add one entry here + one sim-*.html repo file (same protection+watermark). */
  var SIM_REGISTRY={
    'Class V':{'পরিবেশ':{'সূর্য ও চাঁদের ছায়া':'sim-c5a7f3.html'}},
    'Class VI':{'পরিবেশ ও বিজ্ঞান':{'জলচক্র':'sim-c6b9e1.html'}}
  };
  var SIMS=[
    {cls:'Class V',sub:'পরিবেশ',ch:'সূর্য ও চাঁদের ছায়া',file:'sim-c5a7f3.html',icon:'🌍',desc:'আহ্নিক/বার্ষিক গতি, ঋতু, সূর্যগ্রহণ, চন্দ্রগ্রহণ, জোয়ারভাটা — 4K colourful 3D'},
    {cls:'Class VI',sub:'পরিবেশ ও বিজ্ঞান',ch:'জলচক্র',file:'sim-c6b9e1.html',icon:'🌧️',desc:'বাষ্পীভবন, মেঘ, বৃষ্টি, নদী, ভূগর্ভস্থ জল — 4K colourful 3D'}
  ];
  function loggedIn(){
    try{ return !!(localStorage.getItem('aeh_session')||localStorage.getItem('aeh_session_backup')||sessionStorage.getItem('aeh_session')); }catch(e){ return false; }
  }
  window.AEH_SIM={
    open:function(i){
      var s=SIMS[i]; if(!s) return;
      var old=document.getElementById('aehSimOverlay'); if(old) old.remove();
      var ov=document.createElement('div'); ov.id='aehSimOverlay';
      ov.style.cssText='position:fixed;inset:0;z-index:99999;background:#0b1026;display:flex;flex-direction:column';
      ov.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;color:#fff;font-family:system-ui">'
        +'<button id="aehSimBack" style="min-height:42px;padding:8px 16px;border:0;border-radius:12px;background:#f59e0b;color:#111;font-weight:700">← ফিরে যান</button>'
        +'<div style="font-weight:700">'+s.icon+' '+s.cls+' '+s.sub+' — '+s.ch+'<div style="font-size:12px;opacity:.8">AL AMEEN EDU HELP • App-এর ভিতরেই দেখুন</div></div></div>'
        +'<iframe id="aehSimFrame" title="3D Simulation" style="flex:1;width:100%;border:0;background:#fff" sandbox="allow-scripts allow-same-origin allow-fullscreen" allowfullscreen></iframe>';
      document.body.appendChild(ov);
      document.getElementById('aehSimFrame').src=s.file;
      document.getElementById('aehSimBack').onclick=function(){ ov.remove(); };
      ov.addEventListener('contextmenu',function(e){e.preventDefault();});
    },
    html:function(){
      return '<div id="aehSimSection" style="margin:14px 0"><h2>🎬 3D Simulation (Chapter-wise)</h2>'
        +'<p class="muted-s" style="margin-top:0">Chapter অনুযায়ী simulation — app-এর ভিতরেই চলবে, zoom ও Full Page আছে।</p>'
        +'<div class="grid c3">'+SIMS.map(function(s,i){
          return '<div class="card" style="padding:16px"><div style="font-size:34px">'+s.icon+'</div>'
            +'<div style="font-weight:800;margin:6px 0">'+s.cls+' • '+s.sub+'</div>'
            +'<div style="font-weight:700">'+s.ch+'</div><p class="muted-s">'+s.desc+'</p>'
            +'<button class="btn gold" style="min-height:44px;width:100%" onclick="AEH_SIM.open('+i+')">▶ Simulation খুলুন</button></div>';
        }).join('')+'</div></div>';
    },
    inject:function(){
      ['stu-courses','adm-courses'].forEach(function(id){
        var host=document.getElementById(id); if(!host) return;
        if(host.querySelector('#aehSimSection')) return;
        var d=document.createElement('div'); d.innerHTML=window.AEH_SIM.html();
        host.insertBefore(d.firstChild, host.firstChild);
      });
    }
  };
  /* protection on app shell for sim section */
  document.addEventListener('contextmenu',function(e){ if(e.target.closest&&e.target.closest('#aehSimOverlay,#aehSimSection')) e.preventDefault(); });
  var t=setInterval(function(){ window.AEH_SIM.inject(); },1500);
  document.addEventListener('DOMContentLoaded',function(){ window.AEH_SIM.inject(); });
  setTimeout(function(){ window.AEH_SIM.inject(); },800);
})();

/* v218 launch fix: VIII Bengali ch22 embed (2zElhSLh6PE) after ch21 আদাব.
   Anchored, idempotent, duplicate-guarded. Load after app-v207.js. */
(function(){'use strict';
var NAME='শিকল-পরার গান',VID='2zElhSLh6PE',PREV='আদাব';
function starts(t,n){return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||t.indexOf(n+' —')===0;}
function apply(){var a=window.AEH;if(!a||typeof a.chapterLibraryData!=='function')return false;
var d=a.chapterLibraryData();if(!d||!d.VIII||!Array.isArray(d.VIII.Bengali))return false;
var list=d.VIII.Bengali,entry=null;
list.forEach(function(e){if(e&&typeof e.t==='string'&&starts(e.t,NAME))entry=e;});
if(!entry){entry={t:NAME+' (সাহিত্যমেলা ২২)',n:['সাহিত্যমেলা অধ্যায় ২২ — '+NAME+'। Video class-এ সম্পূর্ণ আলোচনা, সঙ্গে Detailed Note ও প্রশ্ন-উত্তর।'],topics:['কবি পরিচিতি','মূল বিষয় আলোচনা','মূলভাব ও নামকরণ','পরীক্ষার গুরুত্বপূর্ণ প্রশ্ন']};
var pi=-1;list.forEach(function(e,i){if(e&&typeof e.t==='string'&&starts(e.t,PREV))pi=i;});
if(pi>=0)list.splice(pi+1,0,entry);else list.push(entry);}
entry.videoId=VID;
list.forEach(function(e){if(e!==entry&&e&&e.videoId===VID)delete e.videoId;});
window.AEH_V218={ch22:entry.t,videoId:VID,totalViiiBengali:list.length};return true;}
if(!apply()){var t=0,iv=setInterval(function(){if(apply()||++t>80)clearInterval(iv);},100);}
})();
