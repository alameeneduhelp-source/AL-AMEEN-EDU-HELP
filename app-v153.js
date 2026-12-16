/* AL AMEEN EDU HELP — Three.js chapter 3D overlay (Batch 2, Class IX/VIII).
   Load LAST, after the strict mapping fix + 3D registry fix. Only exact
   class|subject|chapter matches get a Three.js model; every other chapter
   keeps the registry simulation. Requires repo-root files:
   three.module.js + aeh-3d-models-batch2.js (same folder as index.html). */
(function () {
'use strict';
var mountedKey = null, viewer = null, modelsModule = null;
function current() {
  var A = window.AEH; if (!A) return null;
  if (A._stuHub && A._stuHub.subject) {
    var st = A._stuHub, c = (A.clibChapters(st.cls, st.subject) || [])[st.index];
    if (c) return { cls: st.cls, subject: st.subject, chapter: c };
  }
  if (A._clibCls && A._clibSubject) {
    var c2 = A.clibCurrent && A.clibCurrent();
    if (c2) return { cls: A._clibCls, subject: A._clibSubject, chapter: c2 };
  }
  return null;
}
function teardown() {
  if (viewer) { try { viewer.dispose(); } catch (e) {} viewer = null; }
  mountedKey = null;
  var box = document.getElementById('aehThree2Box'); if (box) box.remove();
  var bar = document.getElementById('aehThree2Bar'); if (bar) bar.remove();
  var canvas = document.getElementById('clibCanvas'); if (canvas && !document.getElementById('aehThreeBox')) canvas.style.display = '';
}
function mount() {
  var stage = document.getElementById('clibStage');
  var ctx = current();
  if (!stage || !ctx) { if (!stage) teardown(); return; }
  var key = ctx.cls + '|' + ctx.subject + '|' + ctx.chapter.t;
  if (key === mountedKey && document.getElementById('aehThree2Box')) { var cv=document.getElementById('clibCanvas'); if(cv) cv.style.display='none'; return; }
  teardown();
  import('./aeh-3d-models-batch2.js').then(function (mod) {
    modelsModule = mod;
    var modelId = mod.modelFor(ctx.cls, ctx.subject, ctx.chapter.t);
    if (!modelId) return;                       // exact match only; registry sim stays
    var ctxNow = current();
    if (!ctxNow || ctxNow.cls + '|' + ctxNow.subject + '|' + ctxNow.chapter.t !== key) return;
    var stageNow = document.getElementById('clibStage'); if (!stageNow) return;
    mountedKey = key;
    var canvas = document.getElementById('clibCanvas'); if (canvas) canvas.style.display = 'none';
    var box = document.createElement('div');
    box.id = 'aehThree2Box'; box.className = 'aeh-three-box';
    box.setAttribute('aria-label', mod.MODEL_INFO[modelId].title + ' 3D model');
    stageNow.appendChild(box);
    var bar = document.createElement('div');
    bar.id = 'aehThree2Bar'; bar.className = 'aeh-three-bar';
    bar.innerHTML = '<label>' + mod.MODEL_INFO[modelId].slider +
      ' <input type="range" min="0" max="100" value="50" aria-label="' +
      mod.MODEL_INFO[modelId].slider + '"></label>' +
      '<button type="button">Labels: ON</button>' +
      '<span>' + ctx.cls + ' · ' + ctx.subject + ' · ' + ctx.chapter.t + '</span>' +
      '<span class="aeh-three-hint">Drag to rotate · pinch to zoom</span>';
    stageNow.parentNode.insertBefore(bar, stageNow.nextSibling);
    viewer = new mod.ModelViewer(box, modelId, { value: 50 });
    var slider = bar.querySelector('input'), btn = bar.querySelector('button'), on = true;
    slider.addEventListener('input', function () { viewer.setValue(+slider.value); });
    btn.addEventListener('click', function () {
      on = !on; viewer.setLabels(on); btn.textContent = 'Labels: ' + (on ? 'ON' : 'OFF');
    });
    var hint = stageNow.querySelector('.clib-hint');
    if (hint) hint.textContent = '3D Model — ' + mod.MODEL_INFO[modelId].title;
  }).catch(function () { /* module missing: registry canvas sim remains */ });
}
function patch() {
  var A = window.AEH; if (!A || A.__aehThree2Patched) return; A.__aehThree2Patched = true;
  var oldStart = A.clibStartModel;
  A.clibStartModel = function (type) {
    var r = oldStart && oldStart.call(A, type);
    setTimeout(mount, 60); return r;
  };
  new MutationObserver(function () { mount(); })
    .observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', function () { if (viewer) viewer.resize(); });
  mount();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', patch);
else patch();
window.AEHThree2 = { mount: mount, teardown: teardown,
  registry: function () { return modelsModule ? modelsModule.REGISTRY : null; } };
})();
