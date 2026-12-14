/* AL AMEEN EDU HELP v83 — layout only. No data/function change.
   Dashboard front tiles removed (sidebar only), sidebar order,
   Study Center subject bar sticky at top. Chapter tabs already:
   Video Class | Study Note | 3D | Q&A | MCQ Exam (30Q + leaderboard). */
(function(){
  /* Mobile one-screen: correct viewport (no forced shrink, pinch zoom kept) */
  try{
    var vp=document.querySelector('meta[name="viewport"]');
    if(!vp){ vp=document.createElement('meta'); vp.name='viewport'; document.head.appendChild(vp); }
    vp.setAttribute('content','width=device-width, initial-scale=1, viewport-fit=cover');
  }catch(e){}
  /* Scale a fixed-size card (fees 142x98mm, ID 55x85mm) to exactly the
     phone width, up or down, centred, height reserved. One screen, no
     sideways scroll, no tiny card. Print resets via CSS. */
  function fitCard(card,capW,maxHFrac){
    if(!card||!card.parentNode) return;
    var wrap=card.parentNode;
    if(!wrap.classList||!wrap.classList.contains('v83-fit')){
      wrap=document.createElement('div'); wrap.className='v83-fit';
      card.parentNode.insertBefore(wrap,card); wrap.appendChild(card);
    }
    var host=wrap.parentNode; if(!host) return;
    var avail=host.clientWidth;
    if(!avail){ /* hidden tab/modal: use viewport minus page padding */
      avail=Math.min(window.innerWidth-48,capW);
    }
    var sw=card.offsetWidth, sh=card.offsetHeight;
    if(!sw||!sh) return;
    var target=Math.min(avail,capW,window.innerWidth-16);
    var maxH=Math.max(220,window.innerHeight*maxHFrac);
    var sc=Math.min(target/sw,maxH/sh);
    if(!(sc>0)) return;
    var w=Math.round(sw*sc), h=Math.round(sh*sc);
    if(wrap.dataset.v83w==String(w)&&wrap.dataset.v83h==String(h)) return;
    wrap.dataset.v83w=w; wrap.dataset.v83h=h;
    wrap.style.width=w+'px'; wrap.style.height=h+'px';
    card.style.transform='scale('+sc+')'; card.style.transformOrigin='top left';
  }
  function fitCards(){
    try{
      if(document.body&&document.body.classList.contains('printing')) return;
      document.querySelectorAll('#studFeesCardWrap .fc-card,#docContent .fc-card').forEach(function(c){fitCard(c,560,.62);});
      document.querySelectorAll('#studIdCardWrap .idc,#studProfileIdCard .idc,#modalIdCard .idc').forEach(function(c){fitCard(c,340,.72);});
      var sheet=document.querySelector('#docContent .id-sheet');
      if(sheet&&sheet.querySelectorAll('.idc').length===1) fitCard(sheet.querySelector('.idc'),340,.72);
    }catch(e){}
  }
  var fitTimer=null;
  function fitSoon(){
    fitCards();
    /* old fit timers run at 60/250ms and would re-shrink; refit after them */
    clearTimeout(fitTimer); fitTimer=setTimeout(fitCards,340);
  }
  function apply(){
    try{
      ['studQuickTiles','stuFallbackDash','admFallbackDash'].forEach(function(id){
        var el=document.getElementById(id); if(el) el.style.display='none';
      });
      var side=document.getElementById('studSidebar');
      if(side && !side.dataset.v83){
        var order=['dash','library','courses','liveclass','studynotes','map','leaderboard','fees','feescard','idcard','profile'];
        var links=[].slice.call(side.querySelectorAll('.side-link[data-sv]'));
        var anchor=links[0]&&links[0].parentNode;
        if(anchor){
          order.forEach(function(k){
            var a=links.filter(function(x){return x.dataset.sv===k;})[0];
            if(a) anchor.appendChild(a);
          });
          links.forEach(function(a){ if(order.indexOf(a.dataset.sv)<0) anchor.appendChild(a); });
        }
        side.dataset.v83='1';
      }
      var lib=document.getElementById('stu-library');
      if(lib){
        var btns=[].slice.call(lib.querySelectorAll('button')).filter(function(b){
          return /chapters ·/.test(b.textContent||'');
        });
        if(btns.length && btns[0].parentNode && !btns[0].parentNode.classList.contains('v83-subject-bar')){
          btns[0].parentNode.classList.add('v83-subject-bar');
        }
      }
    }catch(e){}
    fitSoon();
  }
  document.addEventListener('DOMContentLoaded',apply);
  new MutationObserver(function(){apply();}).observe(document.documentElement,{childList:true,subtree:true});
  var rz=null;
  window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fitCards,120);});
  window.addEventListener('orientationchange',function(){setTimeout(fitCards,250);});
  apply();
})();
