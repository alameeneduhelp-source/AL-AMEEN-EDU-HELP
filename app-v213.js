/* AL AMEEN EDU HELP — 3D / Mind Map controls FIX 2 (2026-12-29)
   Why v209 showed "no change" for the user:
   1. enhance() marked wrap.dataset.mmFixed on first sight — if the wrap
      existed before v186 rendered its cards (or while the 3D tab was
      hidden, board width 0), the phone grid never ran and later ticks
      returned early. Cards stayed in the overlapping radial ring.
   2. Script was wired without ?v= cache-bust; with the service worker
      precache an old copy can keep serving. DEPLOY.md requires ?v=NNN.
   Fix 2: re-enhance whenever card signature (chapter key + card count)
   changes, retry while board is hidden/zero-width, poll + observer,
   and add a VISIBLE new control bar (badge + big buttons) so the
   student can see the change: Grid layout / Solve / Labels / Details.
   Chapter's own cards only — never touches registry/content. */
(function(){
'use strict';
if(window.__aehMmFix2)return;window.__aehMmFix2=true;
var CSS=
'#aehMindmap .aeh-mm-board{height:620px!important;max-height:86dvh;touch-action:pan-y!important;border:2px solid #ffd166!important}'+
'#aehMindmap .aeh-mm-board>svg{pointer-events:none}'+
'#aehMindmap .aeh-mm-center{pointer-events:none;max-width:100px!important;padding:10px 6px!important;font-size:13px;z-index:1!important}'+
'#aehMindmap .aeh-mm-card{width:min(150px,43vw)!important;padding:7px!important;touch-action:none;-webkit-touch-callout:none;-webkit-user-select:none;border:2px solid #38bdf8!important}'+
'#aehMindmap .aeh-mm-card>div:first-child{max-height:32px;overflow:hidden;font-size:13px!important;line-height:1.25;font-weight:700}'+
'#aehMindmap .aeh-mm-detail{max-height:44px;overflow-y:auto;overscroll-behavior:contain;font-size:12.5px!important}'+
'#aehMindmap .aeh-mm-solved{min-height:44px;width:100%;font-size:14px!important;padding:10px 6px;cursor:pointer;border-radius:10px}'+
'#aehMindmap .aeh-mm-bar button{min-height:48px;padding:10px 14px;font-size:15px;cursor:pointer;border-radius:12px}'+
'#aehMindmap .aeh-mm-bar input[type=range]{width:110px;height:36px;accent-color:#ffd166}'+
'.aeh-mm2-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:linear-gradient(90deg,#0b2a5b,#065f46);border:2px solid #ffd166;border-radius:14px;padding:10px;margin:0 0 10px}'+
'.aeh-mm2-badge{background:#ffd166;color:#0b2a5b;font-weight:800;border-radius:999px;padding:8px 12px;font-size:14px}'+
'.aeh-mm2-bar button{min-height:48px;padding:10px 16px;font-size:15px;font-weight:700;border-radius:12px;border:0;background:#fff;color:#0b2a5b;cursor:pointer}'+
'.aeh-mm2-bar button:active{transform:scale(.97)}'+
'.aeh-mm2-hint{color:#fff;font-size:13px;width:100%}';
var st=document.createElement('style');st.id='aeh-mm2-css';st.textContent=CSS;
(document.head||document.documentElement).appendChild(st);
var zTop=20;
function grid(wrap){
  var board=wrap.querySelector('.aeh-mm-board');if(!board)return false;
  var cards=[].slice.call(wrap.querySelectorAll('.aeh-mm-card'));
  if(!cards.length)return false;
  var bw=board.clientWidth,bh=board.clientHeight;
  if(bw<200||bh<200)return false; /* hidden tab: retry later */
  var cols=bw<=520?2:3,rows=Math.ceil(cards.length/cols);
  cards.forEach(function(el,i){
    var col=i%cols,row=Math.floor(i/cols);
    el.style.left=Math.max(2,(bw/cols)*col+(bw/cols-el.offsetWidth)/2)+'px';
    el.style.top=Math.max(2,(bh/rows)*row+(bh/rows-el.offsetHeight)/2)+'px';
    el.dataset.moved='1';
  });
  var spread=wrap.querySelector('input[data-r="spread"]');
  if(spread)spread.dispatchEvent(new Event('input',{bubbles:true}));
  return true;
}
function proxy(wrap,sel){var b=wrap.querySelector(sel);if(b)b.click();}
function addBar(wrap){
  if(wrap.querySelector('.aeh-mm2-bar'))return;
  var bar=document.createElement('div');bar.className='aeh-mm2-bar';
  bar.innerHTML='<span class="aeh-mm2-badge">✨ নতুন 3D Control</span>'+
   '<button type="button" data-mm2="grid">▦ সাজাও</button>'+
   '<button type="button" data-mm2="solve">🎯 Solve</button>'+
   '<button type="button" data-mm2="labels">🏷️ Labels</button>'+
   '<button type="button" data-mm2="details">📖 Details</button>'+
   '<span class="aeh-mm2-hint">কার্ড টেনে সরাও • নিচে scroll করতে board-এর ফাঁকা জায়গায় swipe করো • Solve চাপলে উত্তর লুকিয়ে practice হবে</span>';
  bar.addEventListener('click',function(ev){
    var b=ev.target.closest?ev.target.closest('[data-mm2]'):null;if(!b)return;
    var k=b.dataset.mm2;
    if(k==='grid')grid(wrap);
    else proxy(wrap,'button[data-t="'+k+'"]');
  });
  wrap.insertBefore(bar,wrap.firstChild);
}
var drags={},swallowUntil=0,synth=false;
function wire(wrap){
  if(wrap.dataset.mm2Wired)return;wrap.dataset.mm2Wired='1';
  wrap.addEventListener('pointerdown',function(ev){
    var card=ev.target.closest?ev.target.closest('.aeh-mm-card'):null;
    if(card&&!ev.target.closest('button')){card.style.zIndex=String(++zTop);
      drags[ev.pointerId]={x:ev.clientX,y:ev.clientY,dist:0};}
  },true);
  wrap.addEventListener('pointermove',function(ev){var d=drags[ev.pointerId];
    if(d)d.dist=Math.max(d.dist,Math.hypot(ev.clientX-d.x,ev.clientY-d.y));},true);
  function end(ev){var d=drags[ev.pointerId];if(!d)return;delete drags[ev.pointerId];
    if(d.dist>8)swallowUntil=Date.now()+400;}
  wrap.addEventListener('pointerup',end,true);
  wrap.addEventListener('pointercancel',function(ev){
    if(synth)return;end(ev);swallowUntil=Date.now()+400;synth=true;
    try{var o={pointerId:ev.pointerId,pointerType:ev.pointerType||'touch',bubbles:true,clientX:ev.clientX,clientY:ev.clientY};
      ev.target.dispatchEvent(new PointerEvent('pointermove',o));
      ev.target.dispatchEvent(new PointerEvent('pointerup',o));}catch(e){}
    synth=false;},true);
  wrap.addEventListener('click',function(ev){
    if(ev.target.closest&&ev.target.closest('button'))return;
    if(Date.now()<swallowUntil){ev.stopPropagation();ev.preventDefault();}
  },true);
}
function tick(){
  var wrap=document.getElementById('aehMindmap');if(!wrap)return;
  wire(wrap);addBar(wrap);
  var cardEls=wrap.querySelectorAll('.aeh-mm-card');
  var cards=cardEls.length;
  var sig=(wrap.dataset.key||'')+'|'+cards+'|'+
    [].map.call(cardEls,function(c){return (c.textContent||'').slice(0,24);}).join('~');
  if(cards&&wrap.dataset.mm2Sig!==sig){
    if(grid(wrap))wrap.dataset.mm2Sig=sig; /* only mark done when laid out */
  }
}
var timer=null;
function soon(){clearTimeout(timer);timer=setTimeout(tick,60);}
if(window.MutationObserver){
  var mo=new MutationObserver(soon);
  var start=function(){mo.observe(document.documentElement,{childList:true,subtree:true});soon();};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
}
setInterval(tick,700); /* chapter switch / tab show safety net */
window.addEventListener('resize',function(){var w=document.getElementById('aehMindmap');
  if(w){delete w.dataset.mm2Sig;tick();}});
window.AEHMMFix2={tick:tick,grid:grid,version:'fix2-2026-12-29'};
})();
