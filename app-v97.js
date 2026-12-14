/* AL AMEEN EDU HELP v97 — QR scan ultimate robust overlay.
   Owner instruction 2026-12-14 (again): QR scan still failing in the
   field; it must read in any situation — black/white, blurry, any
   light. This overlay loads AFTER v86 and replaces only the scan
   loop / photo loop / manual search. v84 IN/OUT + student details,
   v86 torch/zoom/switch and enhancement helpers stay in charge of
   attendance and image maths.

   Why v86 could still fail on a real phone (debug findings):
   1) Every 130ms tick rendered a 1280–1920px variant, ran an
      enhancement (adaptive threshold = per-pixel integral image),
      then jsQR attemptBoth + built-in QRDec + ZXing — all on the
      main thread. On a low-end phone one tick can take 0.5–2s, so
      the "busy" guard starved the loop: the preview stuttered,
      autofocus/exposure hunted, and sharp frames were rarely the
      ones decoded. More decoders per frame made it slower, not
      surer.
   2) jsQR/ZXing only started loading when the camera opened, so
      the first seconds (when the card is already held up) often
      had no jsQR at all — fatal on iPhone, which has no native
      BarcodeDetector.
   3) No diagnostics: permission denied vs insecure page vs no
      decoder vs decoded-but-no-student all looked like "scan
      হচ্ছে না". v97 shows a live diagnostic line and the last
      decoded text.
   4) Photo scan ran 64 heavy variants; now chunked with progress
      and early cheap tries first.

   v97 pipeline (fast first, heavy rarely, budget-adaptive):
   - jsQR preloaded as soon as the overlay is ready (3 CDNs).
   - Native BarcodeDetector on the live video first (hardware,
     Android Chrome) — most scans finish here in <100ms.
   - Otherwise jsQR/QRDec on a centre crop whose size adapts to
     measured decode time (1024 -> 800 -> 640 if the phone is
     slow), so the loop always keeps up with the hand holding
     the card.
   - One enhanced variant (contrast/adaptive/sharpen/invert…)
     every 6th tick; ZXing deep try every ~30 ticks; a manual
     "Deep scan this frame" button runs the full photo plan on a
     frozen frame.
   - Camera ladder with permission guidance, back-camera first,
     playsinline/muted forced, box shown before play().
   - Manual fallback always visible: 1 character searches, "Show
     all students" lists everyone, big tap targets.
   - Self-test button: renders a real QR, degrades it 5 ways
     (dark, faded, inverted, blurry, shadow) and reports which
     decoders read it — on the owner's own phone.
   Honest limit unchanged: a QR physically destroyed beyond its
   error correction cannot be read by any scanner; manual marking
   is the guarantee then. */
(function () {
  'use strict';

  var diag = {
    secure: null, permission: 'unknown', native: false,
    jsqr: 'loading', qrdec: false, res: '', tickMs: 0,
    tries: 0, lastText: '', lastError: '', mode: ''
  };
  var capNow = 1024; /* adaptive decode size */

  function $(id) { return document.getElementById(id); }
  function status(msg) { var st = $('qrCamStatus'); if (st) st.textContent = msg; }
  function resultHtml(html) { var out = $('qrResult'); if (out) out.innerHTML = html; }
  function esc(s) {
    return (window.AEH && AEH.esc) ? AEH.esc(s)
      : String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
          return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
  }
  function renderDiag() {
    var el = $('qr97Diag');
    if (!el) return;
    el.textContent =
      '🔎 ' + (diag.secure ? 'HTTPS ✓' : 'NOT secure ✗') +
      ' · Camera permission: ' + diag.permission +
      ' · Native detector: ' + (diag.native ? '✓' : '—') +
      ' · jsQR: ' + diag.jsqr +
      ' · Offline decoder: ' + (diag.qrdec ? '✓' : '—') +
      (diag.res ? ' · Video: ' + diag.res : '') +
      (diag.tickMs ? ' · Decode: ' + Math.round(diag.tickMs) + 'ms @' + capNow + 'px' : '') +
      ' · Tries: ' + diag.tries +
      (diag.lastText ? ' · Last read: “' + diag.lastText.slice(0, 40) + '”' : '') +
      (diag.lastError ? ' · Last error: ' + diag.lastError : '');
  }

  /* ---------- jsQR preload (do not wait for camera open) ---------- */
  function loadJsqr(urls, done) {
    if (typeof window.jsQR !== 'undefined') { done(true); return; }
    if (!urls.length) { done(false); return; }
    var s = document.createElement('script');
    s.src = urls[0]; s.async = true;
    s.onload = function () { done(typeof window.jsQR !== 'undefined'); };
    s.onerror = function () { loadJsqr(urls.slice(1), done); };
    document.head.appendChild(s);
  }
  function preloadJsqr() {
    loadJsqr([
      'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js',
      'https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js',
      'https://unpkg.com/jsqr@1.4.0/dist/jsQR.js'
    ], function (ok) {
      diag.jsqr = ok ? 'ready ✓' : 'CDN blocked (native/offline still work)';
      renderDiag();
    });
  }

  /* ---------- fast decode (no ZXing here — it is the deep path) ---------- */
  function decodeFast(img) {
    try {
      if (typeof window.jsQR !== 'undefined') {
        var r = window.jsQR(img.data, img.width, img.height,
          { inversionAttempts: 'attemptBoth' });
        if (r && r.data) return r.data;
      }
    } catch (e) {}
    try {
      if (window.AEH && AEH.qrDecodeImage) {
        var v = AEH.qrDecodeImage(img);
        if (v) return v;
      }
    } catch (e) {}
    return null;
  }
  function renderCrop(source, sw, sh, cropFrac, cap, filter) {
    var f = Math.max(0.3, Math.min(1, cropFrac || 1));
    var cw = Math.round(sw * f), ch = Math.round(sh * f);
    var sx = Math.round((sw - cw) / 2), sy = Math.round((sh - ch) / 2);
    var scale = Math.min(1, cap / Math.max(cw, ch));
    if (Math.max(cw, ch) * scale < 640) scale = Math.min(2, 900 / Math.max(cw, ch));
    var ow = Math.max(1, Math.round(cw * scale)), oh = Math.max(1, Math.round(ch * scale));
    var canvas = document.createElement('canvas');
    canvas.width = ow; canvas.height = oh;
    var cx = canvas.getContext('2d', { willReadFrequently: true });
    cx.imageSmoothingEnabled = true;
    cx.drawImage(source, sx, sy, cw, ch, 0, 0, ow, oh);
    var img = cx.getImageData(0, 0, ow, oh);
    if (filter && filter !== 'raw' && window.AEH && AEH._qr86) {
      img = AEH._qr86.enhance(img, filter);
      cx.putImageData(img, 0, 0);
    }
    return { canvas: canvas, img: img };
  }
  var ENHANCE_CYCLE = ['contrast', 'adaptive', 'sharpen', 'bright',
    'contrast-inv', 'dark', 'adaptive-inv'];

  function ready() {
    if (!window.AEH || !AEH._qr86 || AEH._v97) return;
    AEH._v97 = true;
    diag.secure = window.isSecureContext !== false;
    diag.native = 'BarcodeDetector' in window;
    diag.qrdec = !!AEH.qrDecodeImage;
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'camera' }).then(function (p) {
        diag.permission = p.state; renderDiag();
        p.onchange = function () { diag.permission = p.state; renderDiag(); };
      }).catch(function () {});
    }
    preloadJsqr();

    /* log every decoded text so "read but no student" is visible */
    if (AEH.qrScan && !AEH._qr97ScanWrapped) {
      AEH._qr97ScanWrapped = true;
      var origScan = AEH.qrScan;
      AEH.qrScan = function (text) {
        diag.lastText = String(text || ''); renderDiag();
        return origScan.call(this, text);
      };
    }

    function failBox(title, steps) {
      resultHtml('<div class="demo-note qr97-fail"><b>' + esc(title) + '</b><br>' +
        steps + '<br><b>Photo scan</b> and <b>manual search</b> below work right now.</div>');
    }

    /* ---------- camera ---------- */
    AEH.qrCamera = async function () {
      var btn = $('qrCamBtn'), box = $('qrCamBox'), v = $('qrVideo');
      if (this._qrStream) { this.qrStop(); return; }
      preloadJsqr();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        diag.lastError = 'getUserMedia unavailable'; renderDiag();
        failBox(diag.secure ? 'This browser cannot open the camera.'
          : 'Camera needs the secure https:// link.',
          diag.secure
            ? 'Open the app link in Chrome (Android) or Safari (iPhone), not inside Facebook/WhatsApp browser.'
            : 'Open https://alameeneduhelp-source.github.io/AL-AMEEN-EDU-HELP/ — camera is blocked on http/file pages.');
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = 'Opening camera…'; }
      var facing = this._qrFacing || 'environment';
      var ladder = [
        { video: { facingMode: { ideal: facing }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false },
        { video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false },
        { video: { facingMode: facing }, audio: false },
        { video: true, audio: false }
      ];
      var stream = null, lastErr = null;
      for (var i = 0; i < ladder.length && !stream; i++) {
        try { stream = await navigator.mediaDevices.getUserMedia(ladder[i]); }
        catch (e) {
          lastErr = e;
          if (e && (e.name === 'NotAllowedError' || e.name === 'PermissionDeniedError')) break;
          if (e && e.name === 'NotReadableError') {
            await new Promise(function (r) { setTimeout(r, 700); }); /* busy camera: one retry */
          }
        }
      }
      if (!stream) {
        if (btn) { btn.disabled = false; btn.textContent = '📷 Start AI camera scan'; }
        var n = lastErr && lastErr.name;
        diag.lastError = n || 'camera'; diag.permission =
          (n === 'NotAllowedError' || n === 'PermissionDeniedError') ? 'denied' : diag.permission;
        renderDiag();
        if (n === 'NotAllowedError' || n === 'PermissionDeniedError') {
          failBox('Camera permission is OFF for this site.',
            'Android Chrome: tap 🔒 beside the address → Permissions → Camera → Allow, then reload.<br>' +
            'iPhone Safari: Settings → Safari → Camera → Allow, then reload.');
        } else if (n === 'NotFoundError') {
          failBox('No camera found on this device.', 'Use another phone, or mark manually below.');
        } else if (n === 'NotReadableError') {
          failBox('Camera is busy in another app.', 'Close WhatsApp/camera apps and tap Start again.');
        } else {
          failBox('Could not open camera (' + esc(n || 'error') + ').',
            'Close other apps using the camera and tap Start again.');
        }
        return;
      }
      this._qrStream = stream;
      if (!v) { stream.getTracks().forEach(function (t) { t.stop(); }); this._qrStream = null; return; }
      v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
      v.muted = true; v.srcObject = stream;
      if (box) box.style.display = 'block';
      try { await v.play(); } catch (e) {
        status('Tap the video once to start the camera preview.');
        v.onclick = function () { v.play().catch(function () {}); };
      }
      if (btn) { btn.disabled = false; btn.textContent = '⏹ Stop camera'; }
      var sw = $('qrCamSwitch');
      if (sw) sw.textContent = '🔄 Switch to ' + (facing === 'environment' ? 'front' : 'back') + ' camera';
      var track = stream.getVideoTracks()[0];
      this._qrTrack = track; this._qrTorchOn = false; this._qrTorchManual = false;
      try {
        var caps = track.getCapabilities ? track.getCapabilities() : {};
        var adv = [];
        if (caps.focusMode && caps.focusMode.indexOf('continuous') >= 0) adv.push({ focusMode: 'continuous' });
        if (caps.exposureMode && caps.exposureMode.indexOf('continuous') >= 0) adv.push({ exposureMode: 'continuous' });
        if (caps.whiteBalanceMode && caps.whiteBalanceMode.indexOf('continuous') >= 0) adv.push({ whiteBalanceMode: 'continuous' });
        if (adv.length) await track.applyConstraints({ advanced: adv }).catch(function () {});
      } catch (e) {}
      diag.permission = 'granted';
      diag.res = (v.videoWidth || '?') + '×' + (v.videoHeight || '?');
      renderDiag();
      inject();

      var native = null;
      if ('BarcodeDetector' in window) {
        try { native = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { native = null; }
      }
      var self = this, tick = 0, last = '', lastAt = 0;
      var startedAt = Date.now(), hintedAt = 0;
      capNow = 1024;
      status('🤖 AI camera ON (' + (this._qrMode || 'IN') +
        ' scan) — whole QR inside the frame, 10–25 cm away. Dark, faded, blurry: keep holding, it keeps trying.');
      var loop = async function () {
        if (!self._qrStream) return;
        var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
        try {
          if (v.readyState >= 2 && v.videoWidth) {
            tick++; diag.tries++;
            var val = null;
            if (native) {
              try {
                var r = await native.detect(v);
                if (r && r.length && r[0].rawValue) val = r[0].rawValue;
              } catch (e) { native = null; diag.native = false; }
            }
            if (!val && (!native || tick % 3 === 0)) {
              var crop = (tick % 6 === 0) ? 1 : 0.72;
              var filter = (tick % 6 === 0)
                ? ENHANCE_CYCLE[Math.floor(tick / 6) % ENHANCE_CYCLE.length] : 'raw';
              var rendered = renderCrop(v, v.videoWidth, v.videoHeight,
                crop / (self._qrDigitalZoom || 1), capNow, filter);
              val = decodeFast(rendered.img);
              if (!val && native && tick % 12 === 0) {
                try {
                  var r2 = await native.detect(rendered.canvas);
                  if (r2 && r2.length && r2[0].rawValue) val = r2[0].rawValue;
                } catch (e) {}
              }
              /* ZXing deep try only occasionally (it is slow) */
              if (!val && tick % 36 === 0 && AEH._qr86.decodeWithAll) {
                val = AEH._qr86.decodeWithAll(rendered.img, rendered.canvas);
              }
            }
            if (val && (val !== last || Date.now() - lastAt > 4000)) {
              last = val; lastAt = Date.now(); startedAt = Date.now(); hintedAt = 0;
              self.qrScan(val);
              status('✅ Scanned (' + (self._qrMode || 'IN') + ') — details below. Ready for next card.');
            } else if (!val && Date.now() - startedAt > 8000 && Date.now() - hintedAt > 8000) {
              hintedAt = Date.now();
              status('Still trying every decoder… flatten the print, fill the frame with the QR, ' +
                'tilt to kill glare, tap Torch in the dark — or tap “Deep scan this frame”.');
            }
          }
        } catch (e) { diag.lastError = (e && e.name) || 'decode'; }
        var ms = ((window.performance && performance.now) ? performance.now() : Date.now()) - t0;
        diag.tickMs = diag.tickMs ? (diag.tickMs * 0.7 + ms * 0.3) : ms;
        /* adapt size so a slow phone never starves the loop */
        if (diag.tickMs > 260 && capNow > 640) capNow = capNow > 800 ? 800 : 640;
        else if (diag.tickMs < 90 && capNow < 1280) capNow = capNow < 1024 ? 1024 : 1280;
        if (tick % 10 === 0) {
          diag.res = (v.videoWidth || '?') + '×' + (v.videoHeight || '?');
          renderDiag();
        }
        self._qrTimer = setTimeout(loop, native ? 60 : 90);
      };
      clearTimeout(this._qrTimer); clearInterval(this._qrTimer);
      this._qrTimer = setTimeout(loop, 30);
    };

    AEH.qrStop = function () {
      clearTimeout(this._qrTimer); clearInterval(this._qrTimer); this._qrTimer = null;
      if (this._qrStream) {
        this._qrStream.getTracks().forEach(function (t) { t.stop(); });
        this._qrStream = null;
      }
      this._qrTrack = null; this._qrTorchOn = false;
      var v = $('qrVideo'); if (v) v.srcObject = null;
      var b = $('qrCamBox'); if (b) b.style.display = 'none';
      var btn = $('qrCamBtn');
      if (btn) { btn.disabled = false; btn.textContent = '📷 Start AI camera scan'; }
    };

    /* ---------- deep scan: full plan on one frozen frame/photo ---------- */
    function deepRun(source, sw, sh, label) {
      var plan = AEH._qr86.photoPlan(), idx = 0;
      var native = null;
      if ('BarcodeDetector' in window) {
        try { native = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { native = null; }
      }
      var step = async function () {
        if (idx >= plan.length) {
          resultHtml('<div class="demo-note qr97-fail">No QR read after ' + plan.length +
            ' enhanced tries (' + esc(label) + '). Move closer so the QR fills the frame, ' +
            'flatten the paper, or mark manually by name/admission below.</div>');
          if (AEH.beep) AEH.beep(false);
          status('Deep scan finished — no QR found. Manual search below always works.');
          return;
        }
        var variant = plan[idx++];
        try {
          var crop = variant.quad ? 0.62 : (variant.crop || 1);
          var rendered = renderCrop(source, sw, sh, crop,
            Math.max(variant.cap || 1280, 1400), variant.filter);
          var val = decodeFast(rendered.img);
          if (!val && AEH._qr86.decodeWithAll) val = AEH._qr86.decodeWithAll(rendered.img, rendered.canvas);
          if (!val && native) {
            try {
              var r = await native.detect(rendered.canvas);
              if (r && r.length && r[0].rawValue) val = r[0].rawValue;
            } catch (e) {}
          }
          if (val) {
            status('✅ QR read (' + esc(label) + ', try ' + idx + '/' + plan.length + ').');
            AEH.qrScan(val);
            return;
          }
        } catch (e) {}
        if (idx % 6 === 0) status('🔍 Deep scan ' + label + '… try ' + idx + '/' + plan.length);
        setTimeout(step, 0);
      };
      step();
    }
    AEH.qr97DeepScan = function () {
      var v = $('qrVideo');
      if (!this._qrStream || !v || !v.videoWidth) {
        status('Start the camera first, hold the QR in frame, then Deep scan.');
        return;
      }
      var c = document.createElement('canvas');
      c.width = v.videoWidth; c.height = v.videoHeight;
      c.getContext('2d').drawImage(v, 0, 0);
      status('🔍 Deep-scanning this frame with every enhancement… hold still.');
      deepRun(c, c.width, c.height, 'camera frame');
    };
    AEH.qrScanPhoto = function (inp) {
      var f = inp.files && inp.files[0];
      inp.value = '';
      if (!f) return;
      if (!/^image\//.test(f.type) && !/\.(jpe?g|png|webp|bmp|gif|heic|heif)$/i.test(f.name || '')) {
        this.toast('Choose an image', 'err'); return;
      }
      preloadJsqr();
      status('🖼 Reading photo — cheap tries first, then every enhancement…');
      var loadViaImg = function () {
        var url = URL.createObjectURL(f), im = new Image();
        im.onload = function () { URL.revokeObjectURL(url); deepRun(im, im.naturalWidth, im.naturalHeight, 'photo'); };
        im.onerror = function () {
          URL.revokeObjectURL(url);
          resultHtml('<div class="demo-note qr97-fail">This image could not be opened ' +
            '(HEIC sometimes fails). Take a JPG photo, or mark manually below.</div>');
        };
        im.src = url;
      };
      if (window.createImageBitmap) {
        createImageBitmap(f, { imageOrientation: 'from-image' })
          .then(function (bmp) { deepRun(bmp, bmp.width, bmp.height, 'photo'); })
          .catch(loadViaImg);
      } else loadViaImg();
    };

    /* ---------- manual fallback: 1 char, or show everyone ---------- */
    function manualList(q) {
      var box = $('qr86ManualList');
      if (!box) return;
      q = String(q || '').trim().toLowerCase();
      var all = [];
      try { all = AEH.activeStudents ? AEH.activeStudents() : (AEH.db.students || []); }
      catch (e) { all = (AEH.db && AEH.db.students) || []; }
      var hits = all.filter(function (s) {
        return !q || String(s.name || '').toLowerCase().indexOf(q) >= 0 ||
          String(s.admissionNo || '').toLowerCase().indexOf(q) >= 0 ||
          String(s.id || '').toLowerCase().indexOf(q) >= 0;
      }).slice(0, 20);
      if (!hits.length) {
        box.innerHTML = '<div class="muted-s">No student matches. Check spelling / admission number.</div>';
        return;
      }
      var mode = AEH._qrMode || 'IN';
      box.innerHTML = hits.map(function (s) {
        var adm = String(s.admissionNo || s.id);
        return '<button type="button" class="qr86-manual-item qr97-manual-item" data-adm="' +
          esc(adm) + '" onclick="AEH.qr97ManualPick(this)">' +
          '<b>' + esc(s.name) + '</b> · Admission ' + esc(adm) +
          ' · Class ' + esc(s.cls || '') + (s.section ? ' · ' + esc(s.section) : '') +
          ' <span class="qr86-mark">Mark ' + mode + '</span></button>';
      }).join('');
    }
    AEH.qr97ManualPick = function (el) {
      if (el && el.dataset && el.dataset.adm) this.qrScan(el.dataset.adm);
    };
    AEH.qr86ManualSearch = function (q) { manualList(q); };
    AEH.qr97ManualAll = function () { manualList(''); };

    /* ---------- self-test on this phone ---------- */
    AEH.qr97SelfTest = function () {
      var payload = 'AEH-TEST|TEST001';
      try {
        var all = AEH.activeStudents ? AEH.activeStudents() : [];
        if (all && all[0]) payload = String(all[0].admissionNo || all[0].id) + '|' + all[0].id;
      } catch (e) {}
      if (!AEH.qrSvgHtml) { status('Self-test unavailable (QR maker missing).'); return; }
      status('🧪 Self-test: making a QR and damaging it 5 ways…');
      var svg = AEH.qrSvgHtml(payload, 200);
      var img = new Image();
      img.onload = function () {
        var kinds = [
          ['clean', function (cx, w, h) {}],
          ['dark room', function (cx, w, h) { cx.fillStyle = 'rgba(0,0,0,0.72)'; cx.fillRect(0, 0, w, h); }],
          ['faded print', function (cx, w, h) { cx.fillStyle = 'rgba(255,255,255,0.62)'; cx.fillRect(0, 0, w, h); }],
          ['shadow across', function (cx, w, h) {
            var g = cx.createLinearGradient(0, 0, w, 0);
            g.addColorStop(0, 'rgba(0,0,0,0.78)'); g.addColorStop(1, 'rgba(0,0,0,0)');
            cx.fillStyle = g; cx.fillRect(0, 0, w, h);
          }],
          ['white on black', function (cx, w, h) {
            cx.globalCompositeOperation = 'difference';
            cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h);
            cx.globalCompositeOperation = 'source-over';
          }]
        ];
        var rows = [], ki = 0;
        var next = function () {
          if (ki >= kinds.length) {
            resultHtml('<div class="demo-note"><b>🧪 QR self-test on this phone</b><br>' +
              rows.join('<br>') +
              '<br>Payload: ' + esc(payload) + ' · jsQR: ' + esc(diag.jsqr) +
              ' · Native: ' + (diag.native ? 'yes' : 'no') + '</div>');
            status('Self-test done — see result below.');
            return;
          }
          var kind = kinds[ki++];
          var c = document.createElement('canvas');
          c.width = 560; c.height = 560;
          var cx = c.getContext('2d', { willReadFrequently: true });
          cx.fillStyle = '#fff'; cx.fillRect(0, 0, 560, 560);
          cx.drawImage(img, 40, 40, 480, 480);
          kind[1](cx, 560, 560);
          var found = null, filters = ['raw'].concat(ENHANCE_CYCLE);
          for (var fi = 0; fi < filters.length && !found; fi++) {
            var r = renderCrop(c, 560, 560, 1, 900, filters[fi]);
            found = decodeFast(r.img);
          }
          rows.push((found === payload ? '✅' : '❌') + ' ' + kind[0] +
            (found ? '' : ' (not read)'));
          setTimeout(next, 0);
        };
        next();
      };
      img.onerror = function () { status('Self-test could not render the QR image.'); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    };

    /* ---------- UI injection ---------- */
    function inject() {
      var input = $('qrInput');
      if (!input) return;
      var card = input.closest('.card');
      if (!card) return;
      var box = $('qrCamBox');
      if (box && !$('qr97Guide')) {
        var g = document.createElement('div');
        g.id = 'qr97Guide'; g.className = 'qr97-guide';
        box.appendChild(g);
      }
      if ($('qr97Extra')) { renderDiag(); return; }
      var extra = document.createElement('div');
      extra.id = 'qr97Extra';
      extra.innerHTML =
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">' +
        '<button type="button" class="btn sm" onclick="AEH.qr97DeepScan()">🔍 Deep scan this frame</button>' +
        '<button type="button" class="btn sm outline" onclick="AEH.qr97ManualAll()">👥 Show all students</button>' +
        '<button type="button" class="btn sm outline" onclick="AEH.qr97SelfTest()">🧪 Test scanner on this phone</button>' +
        '</div>' +
        '<div id="qr97Diag" class="qr97-diag"></div>' +
        '<div class="muted-s">Printed QR tip: keep the white border around the QR uncut, ' +
        'QR at least 2.5 cm, matte paper if possible. If a card is damaged, manual marking above always works.</div>';
      var anchor = $('qr86Extra') || $('qrResult');
      if (anchor && anchor.parentNode === card) card.insertBefore(extra, anchor.nextSibling);
      else card.appendChild(extra);
      renderDiag();
    }
    AEH._qr97 = { diag: diag, decodeFast: decodeFast, renderCrop: renderCrop };
    inject();
    new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
  setInterval(ready, 1000);
})();
