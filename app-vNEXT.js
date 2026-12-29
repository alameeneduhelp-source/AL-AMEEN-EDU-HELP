/* ID card address + name band — overlay over v210. Front only.
   QR payload unchanged (admissionNo|id, built by original code).
   Signature/footer/header untouched except prettier card framing. */
(function(){
'use strict';
var CSS = [
'.idc{border:2px solid #C9A227!important;border-radius:4mm!important;box-shadow:0 4px 18px rgba(11,37,69,.28),inset 0 0 0 1px rgba(201,162,39,.35)!important;overflow:hidden!important}',
'.idc-school{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;letter-spacing:.02em}',
'.idc-name{display:block!important;width:100%!important;box-sizing:border-box!important;background:linear-gradient(135deg,#071A36 0%,#0B2545 55%,#14406E 100%)!important;color:#FFD93D!important;border:1.5px solid #C9A227!important;border-radius:2mm!important;padding:1.4mm 2mm!important;margin:0 auto 1.2mm!important;text-align:center!important;font-weight:900!important;line-height:1.15!important;overflow-wrap:anywhere!important;word-break:break-word!important;box-shadow:0 2px 8px rgba(11,37,69,.35)}',
'.idc-det{box-sizing:border-box!important;max-width:100%!important}',
'.idc-detblk{box-sizing:border-box!important;max-width:100%!important;overflow:hidden!important}',
'.idc-row{box-sizing:border-box!important;max-width:100%!important;overflow-wrap:anywhere!important;word-break:break-word!important;line-height:1.25!important}',
'.idc-row.aeh-addr-row{display:-webkit-box!important;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden!important;text-overflow:ellipsis}',
'.idc-photo{border:2px solid #C9A227!important;border-radius:2.5mm!important;box-shadow:0 2px 8px rgba(11,37,69,.25)}',
'.idc-qr{border:1.5px solid #C9A227!important;border-radius:1.5mm!important;background:#fff!important}',
'@media print{.idc{box-shadow:none!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}.idc-name{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'
].join('\n');
function injectCss(){
  if(document.getElementById('aeh-idcard-css')) return;
  var st=document.createElement('style'); st.id='aeh-idcard-css'; st.textContent=CSS;
  (document.head||document.documentElement).appendChild(st);
}
function addressOf(s){
  if(!s) return '—';
  var parts=[s.address||s.parentAddress||s.village||s.guardianAddress||'',
             s.post||s.po||'', s.ps||s.policeStation||'',
             s.district||'', s.pin||s.pinCode||s.pincode||'']
    .map(function(x){return String(x||'').trim();}).filter(Boolean);
  /* de-duplicate repeated segments */
  var seen={}, out=[];
  parts.forEach(function(p){ var k=p.toLowerCase(); if(!seen[k]){seen[k]=1;out.push(p);} });
  return out.length?out.join(', '):'—';
}
function enhance(root){
  try{
    (root||document).querySelectorAll('.idc').forEach(function(card){
      card.querySelectorAll('.idc-row').forEach(function(r){
        if(/^\s*Address\s*:/i.test(r.textContent||'')) r.classList.add('aeh-addr-row');
      });
      card.querySelectorAll('.idc-name').forEach(function(n){
        var size=parseFloat(getComputedStyle(n).fontSize)||13, guard=0;
        n.style.fontSize=size+'px';
        while(guard++<24 && size>8 &&
              (n.scrollWidth>n.clientWidth+1 || n.scrollHeight>size*1.15*3+8)){
          size-=0.5; n.style.fontSize=size+'px';
        }
      });
      /* final safety: nothing may spill past card bounds */
      card.querySelectorAll('.idc-detblk,.idc-det').forEach(function(b){
        b.style.maxWidth='100%';
      });
    });
  }catch(e){}
}
function install(){
  injectCss();
  var AEH=window.AEH;
  if(!AEH || typeof AEH.idCardHTML!=='function') return false;
  if(AEH.__aehIdCardAddress) return true;
  AEH.__aehIdCardAddress=true;
  var orig=AEH.idCardHTML;
  AEH.idCardHTML=function(s,holderId){
    try{
      if(AEH.db&&AEH.db.settings){
        AEH.db.settings.idCard=AEH.db.settings.idCard||{};
        AEH.db.settings.idCard.fAddress=true;
      }
    }catch(e){}
    var copy=Object.assign({},s||{});
    /* original row reads [village||parentAddress, district]; feed it the
       full student address, fallback em dash so row always shows */
    copy.village=addressOf(s);
    copy.district='';
    var html=orig.call(AEH,copy,holderId);
    setTimeout(function(){enhance(document);},30);
    setTimeout(function(){enhance(document);},200);
    return html;
  };
  try{
    new MutationObserver(function(){enhance(document);})
      .observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
  enhance(document);
  return true;
}
if(!install()){
  var tries=0, iv=setInterval(function(){ if(install()||++tries>50) clearInterval(iv); },200);
}
window.AEH_IDCARD_ADDRESS={addressOf:addressOf,enhance:enhance,version:'2026-12-29'};
})();
