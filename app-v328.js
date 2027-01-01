/* AL AMEEN EDU HELP v328 - Test Paper Solution 2026-2027 Summary (overlay above v327, loaded last) */
(function(){'use strict';if(window.__aehV328)return;window.__aehV328=1;
var BASE='test-paper-solutions-2026-2027/';var OPEN=false;
var SUBJECTS=[['Bengali','Madhyamik-Bengali-Test-Paper-Solutions-Al-Ameen.pdf',87],['Mathematics','Madhyamik-Mathematics-Test-Paper-Solutions-Al-Ameen.pdf',78],['Physical Science','Madhyamik-Physical-Science-Test-Paper-Solutions-Al-Ameen.pdf',55],['Life Science','Madhyamik-Life-Science-Test-Paper-Solutions-Al-Ameen.pdf',61],['History','Madhyamik-History-Test-Paper-Solutions-Al-Ameen.pdf',62],['Geography','Madhyamik-Geography-Test-Paper-Solutions-Al-Ameen.pdf',68],['Map Pointing','Madhyamik-Map-Pointing-Test-Paper-Solutions-Al-Ameen.pdf',15]];
var SUMMARY_LINE='Summary: 7 subjects · Question + Answer together · Exam-copy answers · 426 pages total · Session 2026-2027';
function allowed(){try{var s=window.AEH&&AEH.db&&AEH.db.session;if(!s||!s.role)return false;
if(s.role==='admin'||s.role==='staff'||s.role==='teacher')return true;
if(s.role!=='student')return false;
var st=(AEH.db.students||[]).find(function(x){return x&&x.id===s.id;});
var cls=st&&(st.cls||st.class||st.className||st.standard||st.grade);
return /^(x|10|class\s*(x|10))$/i.test(String(cls||'').trim());}catch(e){return false;}}
function summaryBox(){return '<div class="aeh-tps-summary" style="margin:12px 0;padding:14px 16px;border:2px solid #f5b301;border-radius:12px;background:rgba(255,255,255,.10);font-size:14px;line-height:1.65">'
+'<div style="font-size:16px;font-weight:900">📌 Summary — Session 2026-2027</div>'
+'<div>• <b>7 subjects:</b> Bengali, Mathematics, Physical Science, Life Science, History, Geography, Map Pointing</div>'
+'<div>• <b>Question + Answer together</b> in every PDF</div>'
+'<div>• <b>Exam-copy style answers</b> — points / essay / diagram as per marks</div>'
+'<div>• <b>Total 426 pages</b> combined</div>'
+'<div>• <b>Pages:</b> Bengali 87 · Mathematics 78 · Physical Science 55 · Life Science 61 · History 62 · Geography 68 · Map Pointing 15</div></div>';}
function panel(){var d=document.createElement('section');d.className='aeh-tps327-panel';d.setAttribute('data-v328','1');
d.setAttribute('aria-label','Test Paper Solution 2026-2027 subject PDFs');
d.style.cssText='margin:14px 0;padding:18px;border:3px solid #f5b301;border-radius:16px;background:linear-gradient(135deg,#0b2a5b,#123f7d);color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.18);display:'+(OPEN?'block':'none');
var h='<div style="font-size:21px;font-weight:900">📄 Test Paper Solution 2026-2027</div>'
+'<div style="margin:6px 0 4px;font-size:14px;opacity:.92">Class X (Madhyamik) — choose a subject to view its solved test paper PDF, or use ⬇ to download.</div>'
+summaryBox()+'<div style="display:flex;flex-wrap:wrap;gap:10px">';
SUBJECTS.forEach(function(s){var url=BASE+s[1];
h+='<span style="display:inline-flex;border-radius:999px;overflow:hidden;background:#f5b301">'
+'<a href="'+url+'" target="_blank" rel="noopener" style="padding:11px 16px;color:#0b2a5b;font-weight:800;text-decoration:none;font-size:15px">'+s[0]+' ('+s[2]+' pages)</a>'
+'<a href="'+url+'" download aria-label="Download '+s[0]+' PDF" title="Download '+s[0]+' PDF" style="padding:11px 13px;color:#0b2a5b;font-weight:900;text-decoration:none;border-left:1px solid rgba(11,42,91,.35)">⬇</a></span>';});
d.innerHTML=h+'</div><div style="margin-top:12px;font-size:13px;opacity:.92">'+SUMMARY_LINE+'</div>';return d;}
function optionBtn(){var b=document.createElement('button');b.type='button';b.className='aeh-tps327-option';b.setAttribute('data-v328','1');
b.setAttribute('aria-expanded',OPEN?'true':'false');
b.style.cssText='text-align:left;cursor:pointer;padding:16px;border:3px solid #f5b301;border-radius:14px;background:linear-gradient(135deg,#0b2a5b,#123f7d);color:#fff;font:inherit;min-height:104px;width:100%';
b.innerHTML='<div style="font-size:24px">📄</div><div style="font-size:17px;font-weight:900;line-height:1.3;margin-top:6px">Test Paper Solution 2026-2027</div>'
+'<div style="font-size:12px;opacity:.95;margin-top:5px;line-height:1.5">'+SUMMARY_LINE+'</div>'
+'<div style="font-size:12px;opacity:.92;margin-top:4px">Class X · Tap to open/close subject PDFs</div>';
b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();OPEN=!OPEN;ensure();
document.querySelectorAll('.aeh-tps327-panel').forEach(function(p){p.style.display=OPEN?'block':'none';});
b.setAttribute('aria-expanded',OPEN?'true':'false');
var p=document.querySelector('.aeh-tps327-panel');if(OPEN&&p)p.scrollIntoView({behavior:'smooth',block:'nearest'});});
return b;}
function subjectGrid(){var names=['Bengali','English','Mathematics','Physical Science','Life Science','History','Geography'];
var btns=[].slice.call(document.querySelectorAll('button')).filter(function(b){var t=b.textContent||'';
return /chapters/i.test(t)&&names.some(function(n){return t.indexOf(n)>=0;})&&b.offsetParent;});
if(btns.length<3)return null;var parent=btns[0].parentElement;
return (parent&&btns.every(function(b){return b.parentElement===parent;}))?parent:null;}
function ensure(){try{
if(!allowed()){document.querySelectorAll('.aeh-tps327-option,.aeh-tps327-panel').forEach(function(e){e.remove();});return;}
document.querySelectorAll('.aeh-tps327-option:not([data-v328]),.aeh-tps327-panel:not([data-v328])').forEach(function(e){e.remove();});
document.querySelectorAll('.aeh-tps327-option').forEach(function(e){if(!e.offsetParent){e.remove();document.querySelectorAll('.aeh-tps327-panel').forEach(function(p){p.remove();});}});
var grid=subjectGrid();
if(grid){if(!grid.querySelector('.aeh-tps327-option'))grid.appendChild(optionBtn());
var ep=document.querySelector('.aeh-tps327-panel');if(ep&&ep.parentNode!==grid.parentNode)ep.remove();
if(!document.querySelector('.aeh-tps327-panel'))grid.parentNode.insertBefore(panel(),grid.nextSibling);return;}
if(document.querySelector('.aeh-tps327-option'))return;
var heads=document.querySelectorAll('h1,h2,h3');
for(var i=0;i<heads.length;i++){var t=(heads[i].textContent||'').trim();
if(/^(video library|study center|chapter library)/i.test(t)&&heads[i].offsetParent){
heads[i].parentNode.insertBefore(panel(),heads[i]);heads[i].parentNode.insertBefore(optionBtn(),heads[i].previousSibling);return;}}
var host=document.getElementById('adm-studycenter')||document.getElementById('stu-library');
if(host&&host.offsetParent){host.insertBefore(panel(),host.firstChild);host.insertBefore(optionBtn(),host.firstChild);}
}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ensure);else ensure();
document.addEventListener('click',function(){setTimeout(ensure,350);},true);
setInterval(ensure,900);
})();
