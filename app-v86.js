/* AL AMEEN EDU HELP v86 — QR "AI camera" robust scanner overlay.
   Owner instruction 2026-12-14: printed QR was not scanning properly;
   every scanner must read the QR in any situation — colour or not,
   light or dark, blurry or sharp. QR scan must work.

   How: this overlay replaces ONLY the camera/photo decoding layer.
   Attendance logic stays with v84 (IN scan / OUT scan, student name +
   admission + class + IN/OUT times in the result and the list).
   Load order: v83 -> v84 -> v85 -> v86 (v86 last).

   Multi-decoder, every frame/photo, until one succeeds:
     1) Native BarcodeDetector (Chrome/Android hardware path)
     2) jsQR (lazy CDN, inversionAttempts:'attemptBoth')
     3) ZXing BrowserQRCodeReader (lazy CDN, TRY_HARDER via canvas)
     4) Built-in offline QRDec already in index.html (AEH.qrDecodeImage)
   CDN failure/offline never breaks scanning: 1 + 4 keep working.

   Image enhancement variants cycle automatically:
     full frame / centre crops (70%, 50%, 38%) / quadrants,
     native resolution up to 1920 (old code shrank to 640 — a main
     reason small printed QR failed), upscale x2 of small crops,
     grayscale + contrast stretch, adaptive (local) threshold for
     uneven light/shadow, sharpen for blur, gamma brighten/darken,
     invert for white-on-black, rotations 0/90/180/270 on photos.
   Camera help: continuous focus/exposure/white-balance, tap-to-focus,
   torch button + auto-torch when the frame is dark, optical zoom
   when the phone supports it, digital crop-zoom otherwise,
   front/back switch. Photo/gallery upload runs the full variant
   set. Manual fallback: search student by name/admission and tap —
   attendance can always be marked even if a card is destroyed. */
(function () {
  'use strict';

  /* ---------- pure image helpers (unit-testable) ---------- */
  function clamp(v) { return v < 0 ? 0 : v > 255 ? 255 : v; }

  function grayData(img) {
    var d = img.data, n = img.width * img.height, g = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var j = i * 4;
      g[i] = 0.299 * d[j] + 0.587 * d[j + 1] + 0.114 * d[j + 2];
    }
    return g;
  }
  function toImageData(gray, w, h, invert) {
    var out = (typeof ImageData !== 'undefined')
      ? new ImageData(w, h)
      : { data: new Uint8ClampedArray(w * h * 4), width: w, height: h };
    var d = out.data;
    for (var i = 0; i < gray.length; i++) {
      var v = clamp(invert ? 255 - gray[i] : gray[i]), j = i * 4;
      d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = 255;
    }
    return out;
  }
  /* Grayscale + percentile contrast stretch: fixes faded print,
     coloured QR, low light and washed-out glare. */
  function contrastStretch(img, invert) {
    var g = grayData(img), hist = new Array(256).fill(0), i;
    for (i = 0; i < g.length; i++) hist[Math.round(clamp(g[i]))]++;
    var total = g.length, lo = 0, hi = 255, acc = 0;
    for (i = 0; i < 256; i++) { acc += hist[i]; if (acc >= total * 0.01) { lo = i; break; } }
    acc = 0;
    for (i = 255; i >= 0; i--) { acc += hist[i]; if (acc >= total * 0.01) { hi = i; break; } }
    if (hi - lo < 30) { lo = Math.max(0, lo - 15); hi = Math.min(255, hi + 15); }
    var scale = 255 / Math.max(1, hi - lo);
    for (i = 0; i < g.length; i++) g[i] = (g[i] - lo) * scale;
    return toImageData(g, img.width, img.height, invert);
  }
  /* Adaptive threshold: each pixel vs its local mean (integral image).
     Fixes shadow across the card, half-dark rooms, torch hotspot. */
  function adaptiveThreshold(img, invert) {
    var w = img.width, h = img.height, g = grayData(img);
    var integ = new Float64Array((w + 1) * (h + 1));
    for (var y = 0; y < h; y++) {
      var row = 0;
      for (var x = 0; x < w; x++) {
        row += g[y * w + x];
        integ[(y + 1) * (w + 1) + x + 1] = integ[y * (w + 1) + x + 1] + row;
      }
    }
    var r = Math.max(8, Math.round(Math.min(w, h) / 16)), out = new Float32Array(w * h);
    for (var yy = 0; yy < h; yy++) {
      var y0 = Math.max(0, yy - r), y1 = Math.min(h - 1, yy + r);
      for (var xx = 0; xx < w; xx++) {
        var x0 = Math.max(0, xx - r), x1 = Math.min(w - 1, xx + r);
        var sum = integ[(y1 + 1) * (w + 1) + x1 + 1] - integ[y0 * (w + 1) + x1 + 1]
                - integ[(y1 + 1) * (w + 1) + x0] + integ[y0 * (w + 1) + x0];
        var mean = sum / ((x1 - x0 + 1) * (y1 - y0 + 1));
        out[yy * w + xx] = g[yy * w + xx] < mean - 12 ? 0 : 255;
      }
    }
    return toImageData(out, w, h, invert);
  }
  /* Sharpen (unsharp-style 3x3): helps blurry / out-of-focus print. */
  function sharpen(img) {
    var w = img.width, h = img.height, g = grayData(img), out = new Float32Array(w * h);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var c = g[y * w + x];
      var up = g[Math.max(0, y - 1) * w + x], dn = g[Math.min(h - 1, y + 1) * w + x];
      var lf = g[y * w + Math.max(0, x - 1)], rt = g[y * w + Math.min(w - 1, x + 1)];
      out[y * w + x] = c * 5 - up - dn - lf - rt;
    }
    return toImageData(out, w, h, false);
  }
  function gamma(img, gam, invert) {
    var g = grayData(img);
    for (var i = 0; i < g.length; i++) g[i] = 255 * Math.pow(clamp(g[i]) / 255, gam);
    return toImageData(g, img.width, img.height, invert);
  }
  function meanLuma(img) {
    var g = grayData(img), s = 0, step = Math.max(1, Math.floor(g.length / 4000)), n = 0;
    for (var i = 0; i < g.length; i += step) { s += g[i]; n++; }
    return n ? s / n : 128;
  }
  function enhance(img, kind) {
    switch (kind) {
      case 'raw': return img;
      case 'contrast': return contrastStretch(img, false);
      case 'contrast-inv': return contrastStretch(img, true);
      case 'adaptive': return adaptiveThreshold(img, false);
      case 'adaptive-inv': return adaptiveThreshold(img, true);
      case 'sharpen': return contrastStretch(sharpen(img), false);
      case 'bright': return contrastStretch(gamma(img, 0.55, false), false);
      case 'dark': return contrastStretch(gamma(img, 1.8, false), false);
      default: return img;
    }
  }
  /* Variant plan: crop fraction of frame, output cap, filter, rotation. */
  var CAMERA_PLAN = [
    { crop: 1,    cap: 1280, filter: 'raw',          rot: 0 },
    { crop: 0.7,  cap: 1280, filter: 'contrast',     rot: 0 },
    { crop: 1,    cap: 1920, filter: 'contrast',     rot: 0 },
    { crop: 0.5,  cap: 1280, filter: 'adaptive',     rot: 0, up: 2 },
    { crop: 0.7,  cap: 1024, filter: 'sharpen',      rot: 0 },
    { crop: 1,    cap: 1024, filter: 'adaptive',     rot: 0 },
    { crop: 0.38, cap: 1024, filter: 'contrast',     rot: 0, up: 2 },
    { crop: 1,    cap: 1280, filter: 'bright',       rot: 0 },
    { crop: 0.7,  cap: 1280, filter: 'dark',         rot: 0 },
    { crop: 1,    cap: 1024, filter: 'contrast-inv', rot: 0 },
    { crop: 0.5,  cap: 1024, filter: 'sharpen',      rot: 0, up: 2 },
    { crop: 1,    cap: 800,  filter: 'raw',          rot: 0 },
    { crop: 0.7,  cap: 1024, filter: 'adaptive-inv', rot: 0 },
    { crop: 1,    cap: 1600, filter: 'sharpen',      rot: 0 }
  ];
  function photoPlan() {
    var plan = [];
    [0, 90, 180, 270].forEach(function (rot) {
      CAMERA_PLAN.forEach(function (v) {
        plan.push({ crop: v.crop, cap: Math.max(v.cap, 1600), filter: v.filter, rot: rot, up: v.up });
      });
    });
    /* quadrant crops: QR small in a corner of a big photo */
    ['tl', 'tr', 'bl', 'br'].forEach(function (q) {
      plan.push({ quad: q, cap: 1600, filter: 'contrast', rot: 0, up: 2 });
      plan.push({ quad: q, cap: 1600, filter: 'adaptive', rot: 0, up: 2 });
    });
    return plan;
  }

  /* ---------- lazy decoder libraries (best-effort) ---------- */
  var libState = { jsqr: 'idle', zxing: 'idle' };
  function loadScript(urls, done) {
    if (!urls.length) { done(false); return; }
    var s = document.createElement('script');
    s.src = urls[0]; s.async = true;
    s.onload = function () { done(true); };
    s.onerror = function () { loadScript(urls.slice(1), done); };
    document.head.appendChild(s);
  }
  function ensureLibs() {
    if (libState.jsqr === 'idle' && typeof window.jsQR === 'undefined') {
      libState.jsqr = 'loading';
      loadScript([
        'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js',
        'https://unpkg.com/jsqr@1.4.0/dist/jsQR.js'
      ], function (ok) { libState.jsqr = ok && typeof window.jsQR !== 'undefined' ? 'ready' : 'failed'; });
    } else if (typeof window.jsQR !== 'undefined') libState.jsqr = 'ready';
    if (libState.zxing === 'idle' && typeof window.ZXingBrowser === 'undefined') {
      libState.zxing = 'loading';
      loadScript([
        'https://unpkg.com/@zxing/browser@0.1.5',
        'https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5'
      ], function (ok) { libState.zxing = ok && typeof window.ZXingBrowser !== 'undefined' ? 'ready' : 'failed'; });
    } else if (typeof window.ZXingBrowser !== 'undefined') libState.zxing = 'ready';
  }
  var zxingReader = null;
  function decodeWithAll(imgData, canvas) {
    /* jsQR first on enhanced data (fast, tolerant), then built-in
       offline QRDec, then ZXing on the canvas. BarcodeDetector is
       async and handled by the caller. */
    try {
      if (typeof window.jsQR !== 'undefined') {
        var r = window.jsQR(imgData.data, imgData.width, imgData.height,
          { inversionAttempts: 'attemptBoth' });
        if (r && r.data) return r.data;
      }
    } catch (e) {}
    try {
      if (window.AEH && AEH.qrDecodeImage) {
        var v = AEH.qrDecodeImage(imgData);
        if (v) return v;
      }
    } catch (e) {}
    try {
      if (canvas && typeof window.ZXingBrowser !== 'undefined' &&
          window.ZXingBrowser.BrowserQRCodeReader) {
        if (!zxingReader) zxingReader = new window.ZXingBrowser.BrowserQRCodeReader();
        var zr = zxingReader.decodeFromCanvas(canvas);
        if (zr) {
          if (typeof zr.getText === 'function' && zr.getText()) return zr.getText();
          if (zr.text) return zr.text;
        }
      }
    } catch (e) { /* NotFoundException is normal while searching */ }
    return null;
  }

  /* ---------- canvas variant rendering ---------- */
  function renderVariant(source, sw, sh, v, digitalZoom) {
    var sx = 0, sy = 0, cw = sw, ch = sh;
    if (v.quad) {
      cw = Math.round(sw * 0.62); ch = Math.round(sh * 0.62);
      sx = (v.quad === 'tr' || v.quad === 'br') ? sw - cw : 0;
      sy = (v.quad === 'bl' || v.quad === 'br') ? sh - ch : 0;
    } else if (v.crop && v.crop < 1) {
      var f = Math.max(0.25, Math.min(1, v.crop / (digitalZoom || 1)));
      cw = Math.round(sw * f); ch = Math.round(sh * f);
      sx = Math.round((sw - cw) / 2); sy = Math.round((sh - ch) / 2);
    }
    var scale = Math.min(1, (v.cap || 1280) / Math.max(cw, ch));
    if (v.up && Math.max(cw, ch) * scale < 900) scale = Math.min(v.up, 1600 / Math.max(cw, ch));
    var ow = Math.max(1, Math.round(cw * scale)), oh = Math.max(1, Math.round(ch * scale));
    var rot = ((v.rot || 0) % 360 + 360) % 360;
    var canvas = document.createElement('canvas');
    canvas.width = (rot === 90 || rot === 270) ? oh : ow;
    canvas.height = (rot === 90 || rot === 270) ? ow : oh;
    var cx = canvas.getContext('2d', { willReadFrequently: true });
    cx.imageSmoothingEnabled = true;
    cx.translate(canvas.width / 2, canvas.height / 2);
    cx.rotate(rot * Math.PI / 180);
    cx.drawImage(source, sx, sy, cw, ch, -ow / 2, -oh / 2, ow, oh);
    var img = cx.getImageData(0, 0, canvas.width, canvas.height);
    if (v.filter && v.filter !== 'raw') {
      img = enhance(img, v.filter);
      cx.putImageData(img, 0, 0);
    }
    return { canvas: canvas, img: img };
  }

  function ready() {
    if (!window.AEH || AEH._v86) return;
    AEH._v86 = true;
    AEH._qr86 = {
      enhance: enhance, contrastStretch: contrastStretch,
      adaptiveThreshold: adaptiveThreshold, sharpen: sharpen,
      gamma: gamma, meanLuma: meanLuma,
      CAMERA_PLAN: CAMERA_PLAN, photoPlan: photoPlan,
      decodeWithAll: decodeWithAll, libState: libState
    };
    ensureLibs();

    function status(msg) {
      var st = document.getElementById('qrCamStatus');
      if (st) st.textContent = msg;
    }
    function resultHtml(html) {
      var out = document.getElementById('qrResult');
      if (out) out.innerHTML = html;
    }

    /* ----- camera controls: torch / zoom / focus ----- */
    AEH.qr86Torch = function () {
      var track = this._qrTrack;
      if (!track) { status('Start the camera first, then tap Torch.'); return; }
      var caps = track.getCapabilities ? track.getCapabilities() : {};
      if (!caps.torch) { status('This phone/browser does not allow torch control. Move to brighter light or use Photo scan.'); return; }
      this._qrTorchOn = !this._qrTorchOn;
      this._qrTorchManual = true;
      track.applyConstraints({ advanced: [{ torch: this._qrTorchOn }] })
        .then(function () { status(AEH._qrTorchOn ? '🔦 Torch ON — tilt the card a little if glare hides the QR.' : 'Torch OFF.'); })
        .catch(function () { status('Torch could not be changed on this phone.'); });
      syncControlLabels();
    };
    AEH.qr86Zoom = function (dir) {
      var track = this._qrTrack;
      var caps = track && track.getCapabilities ? track.getCapabilities() : {};
      if (caps.zoom && track) {
        var cur = (track.getSettings && track.getSettings().zoom) || caps.zoom.min || 1;
        var step = caps.zoom.step || 0.5;
        var next = Math.max(caps.zoom.min || 1, Math.min(caps.zoom.max || 1, cur + dir * Math.max(step, 0.5)));
        track.applyConstraints({ advanced: [{ zoom: next }] }).catch(function () {});
        status('Zoom ' + next.toFixed(1) + 'x — keep the whole QR inside the box.');
      } else {
        this._qrDigitalZoom = Math.max(1, Math.min(3, (this._qrDigitalZoom || 1) + dir * 0.5));
        status('Digital zoom ' + this._qrDigitalZoom.toFixed(1) + 'x — centre crop is enlarged for decoding.');
      }
      syncControlLabels();
    };
    function syncControlLabels() {
      var t = document.getElementById('qr86TorchBtn');
      if (t) t.textContent = AEH._qrTorchOn ? '🔦 Torch: ON' : '🔦 Torch: OFF';
      var z = document.getElementById('qr86ZoomLabel');
      if (z) {
        var track = AEH._qrTrack;
        var s = track && track.getSettings ? track.getSettings() : {};
        z.textContent = s.zoom ? ('Zoom ' + Number(s.zoom).toFixed(1) + 'x')
                               : ('Zoom ' + (AEH._qrDigitalZoom || 1).toFixed(1) + 'x');
      }
    }
    function tapFocus(ev) {
      var track = AEH._qrTrack, v = document.getElementById('qrVideo');
      if (!track || !v) return;
      var r = v.getBoundingClientRect();
      var x = (ev.clientX - r.left) / Math.max(1, r.width);
      var y = (ev.clientY - r.top) / Math.max(1, r.height);
      var caps = track.getCapabilities ? track.getCapabilities() : {};
      var adv = [];
      if (caps.pointsOfInterest) adv.push({ pointsOfInterest: [{ x: x, y: y }] });
      if (caps.focusMode && caps.focusMode.indexOf('single-shot') >= 0) adv.push({ focusMode: 'single-shot' });
      if (adv.length) {
        track.applyConstraints({ advanced: adv })
          .then(function () { status('🎯 Focusing where you tapped… hold steady.'); })
          .catch(function () {});
        setTimeout(function () {
          if (caps.focusMode && caps.focusMode.indexOf('continuous') >= 0 && AEH._qrTrack === track) {
            track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(function () {});
          }
        }, 2500);
      } else {
        status('Tap-focus is not supported on this phone. Move the card slowly nearer/farther until sharp.');
      }
    }

    /* ----- robust camera scan (replaces v82-era qrCamera) ----- */
    AEH.qrCamera = async function () {
      var btn = document.getElementById('qrCamBtn'), box = document.getElementById('qrCamBox');
      if (this._qrStream) { this.qrStop(); return; }
      ensureLibs();
      var fail = function (msg) {
        resultHtml('<div class="demo-note" style="background:#FDECEA;color:#C0392B">' +
          AEH.esc(msg) + '</div>');
      };
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        fail(window.isSecureContext === false
          ? 'Camera needs a secure page (https://). Use “Scan from photo” or manual search below.'
          : 'This browser cannot open the camera. Use “Scan from photo” or manual search below.');
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = 'Opening AI camera…'; }
      try {
        var facing = this._qrFacing || 'environment';
        var attempts = [
          { video: { facingMode: { ideal: facing }, width: { ideal: 1920 }, height: { ideal: 1080 }, frameRate: { ideal: 30 } }, audio: false },
          { video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false },
          { video: true, audio: false }
        ];
        var stream = null, lastErr = null;
        for (var i = 0; i < attempts.length && !stream; i++) {
          try { stream = await navigator.mediaDevices.getUserMedia(attempts[i]); }
          catch (e) { lastErr = e; if (e && (e.name === 'NotAllowedError' || e.name === 'PermissionDeniedError')) break; }
        }
        if (!stream) throw lastErr || new Error('camera');
        this._qrStream = stream;
        var v = document.getElementById('qrVideo');
        if (!v) { stream.getTracks().forEach(function (t) { t.stop(); }); this._qrStream = null; return; }
        v.srcObject = stream; v.muted = true;
        if (box) box.style.display = 'block';
        await v.play();
        if (btn) { btn.disabled = false; btn.textContent = '⏹ Stop camera'; }
        var sw = document.getElementById('qrCamSwitch');
        if (sw) sw.textContent = '🔄 Switch to ' + (facing === 'environment' ? 'front' : 'back') + ' camera';
        injectControls();
        var track = stream.getVideoTracks()[0];
        this._qrTrack = track;
        this._qrTorchOn = false; this._qrTorchManual = false;
        try {
          var caps = track.getCapabilities ? track.getCapabilities() : {};
          var adv = [];
          if (caps.focusMode && caps.focusMode.indexOf('continuous') >= 0) adv.push({ focusMode: 'continuous' });
          if (caps.exposureMode && caps.exposureMode.indexOf('continuous') >= 0) adv.push({ exposureMode: 'continuous' });
          if (caps.whiteBalanceMode && caps.whiteBalanceMode.indexOf('continuous') >= 0) adv.push({ whiteBalanceMode: 'continuous' });
          if (adv.length) await track.applyConstraints({ advanced: adv }).catch(function () {});
        } catch (e) {}
        syncControlLabels();

        var native = null;
        if ('BarcodeDetector' in window) {
          try { native = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { native = null; }
        }
        var self = this, tick = 0, busy = false, last = '', lastAt = 0;
        var startedAt = Date.now(), hinted = false;
        status('🤖 AI camera ON (' + (this._qrMode || 'IN') + ' scan) — any light, any angle. Keep the whole QR in view; tap the video to focus.');
        clearInterval(this._qrTimer);
        this._qrTimer = setInterval(async function () {
          if (busy || !self._qrStream || v.readyState < 2 || !v.videoWidth) return;
          busy = true; tick++;
          try {
            var val = null;
            /* 1) native detector on the live video, every other tick */
            if (native && tick % 2 === 1) {
              try {
                var r = await native.detect(v);
                if (r && r.length && r[0].rawValue) val = r[0].rawValue;
              } catch (e) { native = null; }
            }
            /* 2) enhanced variant + jsQR / QRDec / ZXing */
            if (!val) {
              var variant = CAMERA_PLAN[tick % CAMERA_PLAN.length];
              var rendered = renderVariant(v, v.videoWidth, v.videoHeight, variant, self._qrDigitalZoom || 1);
              val = decodeWithAll(rendered.img, rendered.canvas);
              /* 3) native detector on the enhanced canvas too */
              if (!val && native && tick % 4 === 0) {
                try {
                  var r2 = await native.detect(rendered.canvas);
                  if (r2 && r2.length && r2[0].rawValue) val = r2[0].rawValue;
                } catch (e) {}
              }
              /* darkness check ~ every 2s: auto-torch / hint */
              if (!val && tick % 16 === 0) {
                var luma = meanLuma(rendered.img);
                var caps2 = self._qrTrack && self._qrTrack.getCapabilities
                  ? self._qrTrack.getCapabilities() : {};
                if (luma < 55 && caps2.torch && !self._qrTorchOn && !self._qrTorchManual) {
                  self._qrTorchOn = true;
                  self._qrTrack.applyConstraints({ advanced: [{ torch: true }] }).catch(function () {});
                  status('🌙 Dark here — torch turned ON automatically. Tilt the card slightly to avoid glare.');
                  syncControlLabels();
                } else if (luma > 235) {
                  status('☀️ Too much glare — tilt the card or shade it with your hand, keep scanning.');
                }
              }
            }
            if (val && (val !== last || Date.now() - lastAt > 4000)) {
              last = val; lastAt = Date.now(); hinted = false; startedAt = Date.now();
              self.qrScan(val); /* v84: IN/OUT + student details */
              status('✅ Scanned (' + (self._qrMode || 'IN') + '). Ready for the next card — details below.');
            } else if (!val && !hinted && Date.now() - startedAt > 7000 && Date.now() - lastAt > 7000) {
              hinted = true;
              status('Still searching with all decoders… move 10–20 cm away, flatten the print, tap video to focus, try Torch / Zoom, or use Photo scan / manual search below. Scanning continues.');
            }
          } catch (e) { /* keep scanning */ }
          finally { busy = false; }
        }, 130);
      } catch (err) {
        this.qrStop();
        var n = err && err.name;
        fail(n === 'NotAllowedError' || n === 'PermissionDeniedError'
          ? 'Camera permission was denied. Allow camera for this site in browser settings, or use “Scan from photo” / manual search.'
          : n === 'NotFoundError' ? 'No camera found on this device. Use photo scan or manual search.'
          : n === 'NotReadableError' ? 'Camera is busy in another app. Close it and retry, or use photo scan.'
          : 'Could not open camera (' + (n || 'error') + '). Use photo scan or manual search below.');
      }
    };
    AEH.qrStop = function () {
      clearInterval(this._qrTimer); this._qrTimer = null;
      if (this._qrStream) {
        this._qrStream.getTracks().forEach(function (t) { t.stop(); });
        this._qrStream = null;
      }
      this._qrTrack = null; this._qrTorchOn = false;
      var v = document.getElementById('qrVideo'); if (v) v.srcObject = null;
      var b = document.getElementById('qrCamBox'); if (b) b.style.display = 'none';
      var btn = document.getElementById('qrCamBtn');
      if (btn) { btn.disabled = false; btn.textContent = '📷 Start AI camera scan'; }
      syncControlLabels();
    };
    AEH.qrSwitchCamera = function () {
      this._qrFacing = (this._qrFacing || 'environment') === 'environment' ? 'user' : 'environment';
      var wasOn = !!this._qrStream;
      if (wasOn) this.qrStop();
      var sw = document.getElementById('qrCamSwitch');
      if (sw) sw.textContent = '🔄 Switch to ' + (this._qrFacing === 'environment' ? 'front' : 'back') + ' camera';
      if (wasOn) this.qrCamera();
    };

    /* ----- photo / gallery: exhaustive variant search ----- */
    AEH.qrScanPhoto = function (inp) {
      var f = inp.files && inp.files[0];
      inp.value = '';
      if (!f) return;
      if (!/^image\//.test(f.type) && !/\.(jpe?g|png|webp|bmp|gif|heic|heif)$/i.test(f.name || '')) {
        this.toast('Choose an image', 'err'); return;
      }
      ensureLibs();
      status('🖼 Reading photo with all decoders and enhancements…');
      var self = this;
      var run = function (source, sw, sh) {
        var plan = photoPlan(), idx = 0;
        var native = null;
        if ('BarcodeDetector' in window) {
          try { native = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { native = null; }
        }
        var step = async function () {
          if (idx >= plan.length) {
            resultHtml('<div class="demo-note" style="background:#FDECEA;color:#C0392B">' +
              'No QR could be read from this photo after ' + plan.length +
              ' enhanced tries. Take a closer, flat photo filling the frame, or mark manually by name/admission search below.</div>');
            self.beep(false);
            status('Photo scan finished — no QR found. Manual search below always works.');
            return;
          }
          var variant = plan[idx++];
          try {
            var rendered = renderVariant(source, sw, sh, variant, 1);
            var val = decodeWithAll(rendered.img, rendered.canvas);
            if (!val && native) {
              try {
                var r = await native.detect(rendered.canvas);
                if (r && r.length && r[0].rawValue) val = r[0].rawValue;
              } catch (e) {}
            }
            if (val) {
              status('✅ QR read from photo (' + (self._qrMode || 'IN') + ' scan).');
              self.qrScan(val);
              return;
            }
          } catch (e) {}
          if (idx % 6 === 0) status('🖼 Enhancing photo… try ' + idx + '/' + plan.length +
            ' (contrast, threshold, sharpen, rotate, crop).');
          setTimeout(step, 0); /* yield: page stays responsive */
        };
        step();
      };
      if (window.createImageBitmap) {
        createImageBitmap(f, { imageOrientation: 'from-image' })
          .then(function (bmp) { run(bmp, bmp.width, bmp.height); })
          .catch(function () { loadViaImg(); });
      } else loadViaImg();
      function loadViaImg() {
        var url = URL.createObjectURL(f), im = new Image();
        im.onload = function () { URL.revokeObjectURL(url); run(im, im.naturalWidth, im.naturalHeight); };
        im.onerror = function () {
          URL.revokeObjectURL(url);
          resultHtml('<div class="demo-note" style="background:#FDECEA;color:#C0392B">' +
            'This image could not be opened (HEIC photos sometimes fail). Take a JPG photo, or mark manually below.</div>');
        };
        im.src = url;
      }
    };

    /* ----- manual fallback: name / admission search, tap to mark ----- */
    AEH.qr86ManualSearch = function (q) {
      var box = document.getElementById('qr86ManualList');
      if (!box) return;
      q = String(q || '').trim().toLowerCase();
      if (q.length < 2) { box.innerHTML = ''; return; }
      var all = [];
      try { all = this.activeStudents ? this.activeStudents() : (this.db.students || []); }
      catch (e) { all = this.db.students || []; }
      var hits = all.filter(function (s) {
        return String(s.name || '').toLowerCase().indexOf(q) >= 0 ||
               String(s.admissionNo || '').toLowerCase().indexOf(q) >= 0 ||
               String(s.id || '').toLowerCase().indexOf(q) >= 0;
      }).slice(0, 12);
      if (!hits.length) {
        box.innerHTML = '<div class="muted-s">No student matches. Check spelling or admission number.</div>';
        return;
      }
      var mode = this._qrMode || 'IN';
      box.innerHTML = hits.map(function (s) {
        return '<button type="button" class="qr86-manual-item" onclick="AEH.qrScan(\'' +
          String(s.admissionNo || s.id).replace(/'/g, "\\'") + '\')">' +
          '<b>' + AEH.esc(s.name) + '</b> · Admission ' + AEH.esc(s.admissionNo || s.id) +
          ' · Class ' + AEH.esc(s.cls || '') + (s.section ? ' · ' + AEH.esc(s.section) : '') +
          ' <span class="qr86-mark">Mark ' + mode + '</span></button>';
      }).join('');
    };

    /* ----- UI injection (camera controls + gallery + manual) ----- */
    function injectControls() {
      var box = document.getElementById('qrCamBox');
      if (box && !document.getElementById('qr86Controls')) {
        var d = document.createElement('div');
        d.id = 'qr86Controls';
        d.className = 'qr86-controls';
        d.innerHTML =
          '<button type="button" class="btn sm" id="qr86TorchBtn" onclick="AEH.qr86Torch()">🔦 Torch: OFF</button>' +
          '<button type="button" class="btn sm" onclick="AEH.qr86Zoom(-1)">➖</button>' +
          '<span id="qr86ZoomLabel" class="qr86-zoom">Zoom 1.0x</span>' +
          '<button type="button" class="btn sm" onclick="AEH.qr86Zoom(1)">➕ Zoom</button>' +
          '<span class="muted-s">Tap video = focus</span>';
        box.appendChild(d);
        var v = document.getElementById('qrVideo');
        if (v && !v._qr86Tap) { v._qr86Tap = true; v.addEventListener('click', tapFocus); }
      }
    }
    function inject() {
      var input = document.getElementById('qrInput');
      if (!input) return;
      var card = input.closest('.card');
      if (!card) return;
      var camBtn = document.getElementById('qrCamBtn');
      if (camBtn && !AEH._qrStream) camBtn.textContent = '📷 Start AI camera scan';
      injectControls();
      if (document.getElementById('qr86Extra')) return;
      var extra = document.createElement('div');
      extra.id = 'qr86Extra';
      extra.innerHTML =
        '<div class="qr86-note">🤖 <b>AI camera:</b> printed, faded, coloured, dark, blurry — ' +
        'all decoders + image enhancement run together until the QR reads. ' +
        'IN/OUT mode above decides the time marked; student name &amp; details show after scan.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">' +
        '<label class="btn outline" style="margin:0;cursor:pointer">🖼 Photo / gallery scan' +
        '<input type="file" accept="image/*" style="display:none" onchange="AEH.qrScanPhoto(this)"></label>' +
        '</div>' +
        '<label for="qr86Manual">Manual fallback — search name / admission, tap to mark ' +
        '<span id="qr86ManualMode">IN</span></label>' +
        '<input id="qr86Manual" autocomplete="off" placeholder="Type at least 2 letters / digits…" ' +
        'oninput="AEH.qr86ManualSearch(this.value)">' +
        '<div id="qr86ManualList" class="qr86-manual-list"></div>';
      var result = document.getElementById('qrResult');
      if (result && result.parentNode === card) card.insertBefore(extra, result);
      else card.appendChild(extra);
      /* keep manual mode label in sync with v84 IN/OUT buttons */
      var mm = document.getElementById('qr86ManualMode');
      if (mm) mm.textContent = AEH._qrMode || 'IN';
    }
    /* v84 qrSetMode: also refresh manual label */
    if (AEH.qrSetMode && !AEH._qr86ModeWrapped) {
      AEH._qr86ModeWrapped = true;
      var origSetMode = AEH.qrSetMode;
      AEH.qrSetMode = function (m) {
        origSetMode.call(this, m);
        var mm = document.getElementById('qr86ManualMode');
        if (mm) mm.textContent = m;
        var q = document.getElementById('qr86Manual');
        if (q && q.value) this.qr86ManualSearch(q.value);
      };
    }
    inject();
    new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
  setInterval(ready, 1000);
})();
