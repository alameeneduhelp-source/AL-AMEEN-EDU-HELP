/* AL AMEEN EDU HELP — Answer Check overlay v218 (teacher-style explanation) (live 2026-12-29, Gemini vision direct)
   NEW explicit re-add ordered 2026-12-29 (student + teacher panel). This
   supersedes ONLY the Answer Checker part of the 2026-12-14 removal;
   My Courses / Live Class / AI Teacher / Map Pointing / Exam Preview stay
   removed. Keep everything else unchanged: this overlay only ADDS one
   sidebar link ("Answer Check") and its own full-screen panel; it does
   not touch Study Center, notes, MCQ, 3D, fees, ID or QR code.
   Load LAST, after every live overlay. Renumber file/cache/title above
   latest live at deploy (see DEPLOY.md) — never overwrite parallel work.

   AI checking needs a secure backend (Firebase Function + Gemini/OpenAI
   vision). NO API key ever goes in this static file. Configure at deploy:
     window.AEH_ANSWER_CHECK_CONFIG = { endpoint: 'https://…/answerCheck' };
   (set it in a tiny inline script BEFORE this file, or edit DEFAULT_CONFIG
   below to the Function URL — a URL is not a secret.)
   With no endpoint, submissions are honestly saved as QUEUED ("checking
   will start once the teacher switches it on") — no marks are invented.

   Storage follows the app's existing pattern: records live in
   AEH.db.answerChecks[] and AEH.saveDB() persists to localStorage
   (aeh_db_v1) + CloudSync/Firestore push, so teacher and student see the
   same history. Fallback own localStorage key if AEH.db is unavailable.
   Photos are compressed client-side (max 1600px, JPEG) before saving. */
(function () {
  'use strict';
  if (typeof window !== 'undefined' && window.AEH_ANSWER_CHECK) return;

  var DEFAULT_CONFIG = { endpoint: '', timeoutMs: 120000, maxPages: 6 };
  function config() {
    var c = (typeof window !== 'undefined' && window.AEH_ANSWER_CHECK_CONFIG) || {};
    return { endpoint: c.endpoint || DEFAULT_CONFIG.endpoint,
             timeoutMs: c.timeoutMs || DEFAULT_CONFIG.timeoutMs,
             maxPages: c.maxPages || DEFAULT_CONFIG.maxPages };
  }

  /* ---------- pure helpers (unit-tested in verify.js) ---------- */
  var BN = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  function bn(n) { return String(n).replace(/[0-9]/g, function (d) { return BN[+d]; }); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function uid() { return 'AC' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  function validateSubmission(f, maxPages) {
    var errs = [];
    if (!f.cls) errs.push('Select your class.');
    if (!f.subject) errs.push('Select the subject.');
    if (!f.chapter || !String(f.chapter).trim()) errs.push('Select or type the chapter name.');
    if (!f.question || String(f.question).trim().length < 8)
      errs.push('Type the full question (at least a short sentence).');
    var fm = Number(f.fullMarks);
    if (!isFinite(fm) || fm < 1 || fm > 100) errs.push('Full marks must be between 1 and 100.');
    if (!f.pages || !f.pages.length) errs.push('Upload at least one photo of your written answer.');
    if (f.pages && f.pages.length > (maxPages || 6))
      errs.push('Maximum ' + (maxPages || 6) + ' pages. Remove extra photos.');
    (f.pages || []).forEach(function (p, i) {
      if (!/^data:image\/(jpeg|png|webp);base64,/.test(p || ''))
        errs.push('Page ' + (i + 1) + ' is not a valid photo. Remove it and upload again.');
      else if (p.length > 1400000)
        errs.push('Page ' + (i + 1) + ' is too large even after compression. Retake it closer / in better light.');
    });
    return errs;
  }

  /* Normalise whatever the backend returns into a safe, clamped result.
     Marks can never exceed full marks; missing parts become honest text. */
  function normaliseResult(r, fullMarks) {
    r = r || {};
    var fm = Number(fullMarks) || 0;
    var parts = Array.isArray(r.parts) ? r.parts.map(function (p) {
      p = p || {};
      var pf = Math.max(0, Number(p.fullMarks) || 0);
      var got = Math.min(pf, Math.max(0, Number(p.got) || 0));
      return { name: String(p.name || 'অংশ'), fullMarks: pf, got: got,
               deduction: String(p.deduction || '') };
    }) : [];
    var total = Number(r.totalGot);
    if (parts.length) total = parts.reduce(function (a, p) { return a + p.got; }, 0);
    if (!isFinite(total)) total = 0;
    total = Math.min(fm, Math.max(0, Math.round(total * 2) / 2));
    function list(x) { return Array.isArray(x) ? x.map(String).filter(Boolean) : (x ? [String(x)] : []); }
    return {
      totalGot: total, fullMarks: fm, parts: parts,
      mistakes: list(r.mistakes),          /* কোথায় ভুল হয়েছে */
      improvement: list(r.improvement),    /* কীভাবে আরও ভালো করবে */
      praise: String(r.praise || ''),       /* শিক্ষকের স্নেহের শুরু: যা ঠিক লিখেছে */
      modelAnswer: String(r.modelAnswer || ''), /* সঠিক সহজ উত্তর */
      encouragement: String(r.encouragement || '') /* শিক্ষকের শেষ কথা */
    };
  }

  /* Bengali result block. Chrome stays English; the feedback is Bengali. */
  function renderResultHTML(rec) {
    if (!rec) return '';
    if (rec.status === 'queued')
      return '<div class="ac-queued"><b>জমা হয়েছে ✓</b><br>' +
        'ইন্টারনেট এলেই নিজে নিজে check হয়ে এখানে নম্বর, ভুলের জায়গা আর সঠিক উত্তর আসবে। ' +
        'App বন্ধ থাকলে check হবে না — app খুললেই আবার শুরু হবে।</div>';
    if (rec.status === 'checking')
      return '<div class="ac-queued"><b>খাতা দেখা হচ্ছে…</b><br>একটু অপেক্ষা করো, তোমার লেখা পড়ে নম্বর দেওয়া হচ্ছে।</div>';
    if (rec.status === 'error')
      return '<div class="ac-queued"><b>এবার দেখা যায়নি।</b><br>' +
        esc(rec.error || 'আবার চেষ্টা করো।') + ' তোমার জমা দেওয়া উত্তর সেভ আছে, হারায়নি।</div>';
    var r = rec.result; if (!r) return '';
    var h = '<div class="ac-result">';
    h += '<div class="ac-score">প্রাপ্ত নম্বর: <b>' + bn(r.totalGot) + ' / ' + bn(r.fullMarks) + '</b></div>';
    if (r.praise) {
      h += '<h4>শিক্ষকের কথা</h4><p>' + esc(r.praise) + '</p>';
    }
    if (r.parts.length) {
      h += '<h4>অংশ অনুযায়ী নম্বর — কেন কাটা হলো, বুঝে নাও</h4><table class="ac-table"><thead><tr>' +
        '<th>অংশ</th><th>পূর্ণমান</th><th>প্রাপ্ত</th><th>কেন নম্বর কাটা হলো</th></tr></thead><tbody>';
      r.parts.forEach(function (p) {
        h += '<tr><td>' + esc(p.name) + '</td><td>' + bn(p.fullMarks) + '</td><td><b>' +
          bn(p.got) + '</b></td><td>' + esc(p.deduction || '—') + '</td></tr>';
      });
      h += '</tbody></table>';
    }
    if (r.mistakes.length) {
      h += '<h4>ভুলগুলো একে একে বুঝে নাও</h4>' +
        r.mistakes.map(function (m, i) {
          return '<p><b>' + bn(i + 1) + '.</b> ' + esc(m) + '</p>';
        }).join('');
    }
    if (r.improvement.length) {
      h += '<h4>এবার থেকে এভাবে লিখবে — ধাপে ধাপে</h4><ol>' +
        r.improvement.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol>';
    }
    if (r.modelAnswer) {
      h += '<h4>সঠিক উত্তরটা সহজ করে বুঝিয়ে দিচ্ছি (এভাবে লিখলে পুরো নম্বর)</h4>' +
        r.modelAnswer.split(/\n\s*\n/).map(function (para) {
          return '<p>' + esc(para).replace(/\n/g, '<br>') + '</p>';
        }).join('');
    }
    if (r.encouragement) h += '<p class="ac-enc">' + esc(r.encouragement) + '</p>';
    return h + '</div>';
  }

  /* ---------- storage (existing app pattern first) ---------- */
  var LS_KEY = 'aeh_answer_checks_v1';
  function db() { return (typeof window !== 'undefined' && window.AEH && window.AEH.db) || null; }
  function loadAll() {
    var d = db();
    if (d) { if (!Array.isArray(d.answerChecks)) d.answerChecks = []; return d.answerChecks; }
    try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveAll(list) {
    var d = db();
    if (d) {
      d.answerChecks = list;
      try { window.AEH.saveDB(); return { ok: true }; }
      catch (e) { return { ok: false, error: String(e && e.message || e) }; }
    }
    try { localStorage.setItem(LS_KEY, JSON.stringify(list)); return { ok: true }; }
    catch (e) { return { ok: false, error: 'Storage full on this phone. Delete old Answer Check photos and try again.' }; }
  }
  function upsert(rec) {
    var list = loadAll(), i = list.findIndex(function (x) { return x.id === rec.id; });
    if (i >= 0) list[i] = rec; else list.unshift(rec);
    return saveAll(list);
  }

  function session() {
    var d = db(); return (d && d.session) || null;
  }
  function currentStudent() {
    try { return window.AEH.currentStudent(); } catch (e) { return null; }
  }
  function isTeacher() { var s = session(); return !!s && (s.role === 'admin' || s.role === 'staff'); }

  /* ---------- submit / queue: Gemini vision direct (existing app key) ---------- */
  function geminiKey() {
    var d = db();
    return (d && d.settings && String(d.settings.geminiKey || '').trim()) || '';
  }
  function canCheck() { return !!geminiKey() && (typeof navigator === 'undefined' || navigator.onLine !== false); }
  function buildPrompt(rec) {
    var english = /english/i.test(rec.subject || '');
    return 'You are a loving, experienced WBBSE (West Bengal Board) school teacher sitting beside your own student, ' +
      'checking their handwritten broad-question answer from photo page(s) and explaining it to them face to face. ' +
      'Class: ' + rec.cls + '. Subject: ' + rec.subject + '. Chapter: ' + rec.chapter + '. Full marks: ' + rec.fullMarks + '.\n' +
      'Question: ' + rec.question + '\n' +
      'Read every photo page in order. If handwriting is unreadable, gently say so and give marks only for readable correct points. ' +
      'Mark honestly like a board examiner (correct points, explanation, example/diagram, presentation) — never inflate or invent what is not written, and never invent facts.\n' +
      'TONE — most important: write exactly the way a good teacher beautifully explains to a student, in warm simple Bengali, ' +
      'addressing the student as "তুমি". Never sound like a terse report, a list of faults, or a machine. Do not scold. ' +
      'Explain with small everyday examples where they help, and connect each point to what the student actually wrote.\n' +
      'Structure of your feedback:\n' +
      '1) praise: begin kindly — first appreciate specifically what the student has written correctly and what effort shows, ' +
      'naming the actual correct points from their answer, so they feel encouraged before any correction.\n' +
      '2) parts: part-wise marks; each deduction explained gently in teacher language — what was expected, what is missing or ' +
      'unclear in their writing, and how that part should have been written to get the marks.\n' +
      '3) mistakes: one item per mistake, each a short teacher explanation in this flow: what you wrote → where the problem is → ' +
      'why it is wrong (the concept, simply) → how to write it correctly, with the corrected line. If there is no mistake, say so warmly.\n' +
      '4) improvement: step-by-step guidance the student can follow next time, in order, practical and kind.\n' +
      '5) modelAnswer: first explain the idea simply like a teacher ("সহজ করে ভাবো…"), then give the correct easy model answer ' +
      'in paragraphs that the student can write for full marks.\n' +
      '6) encouragement: a warm closing line from the teacher, believing in the student and telling them the one next thing to practise.\n' +
      (english
        ? 'Subject is English: modelAnswer must be in English; praise, mistakes, improvement, deduction and encouragement in warm Bengali teacher-style. '
        : 'Write praise, mistakes, improvement, deduction, modelAnswer and encouragement all in warm simple Bengali teacher-style. ') +
      'Return ONLY valid JSON, no markdown, exactly this shape: ' +
      '{"totalGot":number,"praise":"...","parts":[{"name":"...","fullMarks":number,"got":number,"deduction":"..."}],' +
      '"mistakes":["..."],"improvement":["..."],"modelAnswer":"...","encouragement":"..."} ' +
      'parts fullMarks must add up to ' + rec.fullMarks + ', and totalGot must equal the sum of parts got.';
  }
  function parseGemini(json) {
    var cand = json && json.candidates && json.candidates[0];
    var parts = cand && cand.content && cand.content.parts || [];
    var text = parts.map(function (x) { return x.text || ''; }).join('').trim();
    text = text.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    var a = text.indexOf('{'), b = text.lastIndexOf('}');
    if (a < 0 || b <= a) throw new Error('AI উত্তর পড়া যায়নি');
    return JSON.parse(text.slice(a, b + 1));
  }
  function callGeminiVision(rec, fetchFn) {
    var key = geminiKey();
    if (!key && !fetchFn) return Promise.reject(new Error('Gemini key সেট করা নেই'));
    var doFetch = fetchFn || (typeof fetch !== 'undefined' ? fetch : null);
    if (!doFetch) return Promise.reject(new Error('ইন্টারনেট নেই'));
    var parts = [{ text: buildPrompt(rec) }];
    (rec.pages || []).forEach(function (pg) {
      var m = /^data:(image\/[a-z]+);base64,(.*)$/.exec(pg || '');
      if (m) parts.push({ inline_data: { mime_type: m[1], data: m[2] } });
    });
    var models = ['gemini-3.8-flash', 'gemini-flash-latest', 'gemini-3.5-flash-lite', 'gemini-3.5-flash'];
    var attempt = function (i) {
      var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      var timer = ctrl && setTimeout(function () { ctrl.abort(); }, config().timeoutMs);
      return doFetch('https://generativelanguage.googleapis.com/v1beta/models/' + models[i] +
        ':generateContent?key=' + encodeURIComponent(key), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        signal: ctrl && ctrl.signal,
        body: JSON.stringify({ contents: [{ parts: parts }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 4096, responseMimeType: 'application/json' } })
      }).then(function (res) {
        if (timer) clearTimeout(timer);
        if (res.ok) return res.json();
        return res.json().catch(function () { return {}; }).then(function (j) {
          var msg = (j.error && j.error.message) || ('Gemini ' + res.status);
          if ((res.status === 404 || res.status === 429 || res.status === 503) && i < models.length - 1) return attempt(i + 1);
          throw new Error(msg);
        });
      }).catch(function (e) {
        if (timer) clearTimeout(timer);
        if (i < models.length - 1 && /abort|fetch|network/i.test(String(e && e.message || e))) return attempt(i + 1);
        throw e;
      });
    };
    return attempt(0).then(parseGemini).catch(function (e) {
      if (/503|high demand|UNAVAILABLE/i.test(String(e && e.message || e)))
        return new Promise(function (res) { setTimeout(res, 8000); }).then(function () { return attempt(0); }).then(parseGemini);
      throw e;
    });
  }
  var checkingIds = {};
  function submit(rec, fetchFn) {
    rec.updatedAt = new Date().toISOString();
    if (!canCheck() && !fetchFn) {
      rec.status = 'queued';
      rec.error = geminiKey() ? '' : 'Gemini key সেট করা নেই — শিক্ষককে জানাও।';
      var saved0 = upsert(rec);
      if (!saved0.ok) { rec.status = 'error'; rec.error = saved0.error; upsert(rec); }
      return Promise.resolve(rec);
    }
    if (checkingIds[rec.id]) return Promise.resolve(rec);
    checkingIds[rec.id] = 1;
    rec.status = 'checking'; rec.error = '';
    var saved = upsert(rec);
    if (!saved.ok) { delete checkingIds[rec.id]; rec.status = 'error'; rec.error = saved.error; upsert(rec); return Promise.resolve(rec); }
    return callGeminiVision(rec, fetchFn).then(function (json) {
      var result = normaliseResult(json && (json.result || json), rec.fullMarks);
      if (!result.modelAnswer && !result.parts.length && !result.mistakes.length)
        throw new Error('Empty result from checking service');
      rec.result = result; rec.status = 'checked'; rec.error = '';
      rec.checkedAt = new Date().toISOString();
      rec.updatedAt = rec.checkedAt; upsert(rec); return rec;
    }).catch(function (e) {
      rec.status = 'queued';
      rec.error = String(e && e.message || e) + ' — উত্তর জমা আছে, ইন্টারনেট এলে আবার check হবে।';
      rec.updatedAt = new Date().toISOString(); upsert(rec); return rec;
    }).then(function (r) { delete checkingIds[rec.id]; return r; });
  }
  /* Auto-check every queued submission (own for student, all for teacher)
     on app open, login and when internet returns. Closed app cannot run. */
  var autoRunning = false;
  function autoCheckQueued() {
    if (autoRunning || !session() || !canCheck()) return Promise.resolve(0);
    var list = loadAll().filter(function (r) { return r.status === 'queued' || r.status === 'checking'; });
    if (!isTeacher()) {
      var stu = currentStudent(), sid = stu && String(stu.id);
      list = list.filter(function (r) { return String(r.studentId) === sid; });
    }
    if (!list.length) return Promise.resolve(0);
    autoRunning = true;
    return list.reduce(function (chain, rec) {
      return chain.then(function () { return submit(rec); });
    }, Promise.resolve()).then(function () {
      autoRunning = false;
      var p = document.getElementById('acPanel');
      if (p && p.classList.contains('open')) render();
      return list.length;
    }).catch(function () { autoRunning = false; return 0; });
  }

  /* ---------- browser UI (skipped under node tests) ---------- */
  var state = { pages: [], view: 'new', detailId: null, filterCls: '', filterStatus: '', search: '' };

  function chaptersFor(cls, subject) {
    try {
      var data = window.AEH.chapterLibraryData();
      var list = (data && data[cls] && data[cls][subject]) || [];
      return list.map(function (c) { return c.t || c.title || ''; }).filter(Boolean);
    } catch (e) { return []; }
  }
  function subjectsFor(cls) {
    try {
      var data = window.AEH.chapterLibraryData();
      var keys = Object.keys((data && data[cls]) || {});
      if (keys.length) return keys;
    } catch (e) {}
    return ['Bengali', 'English', 'Mathematics', 'Physical Science', 'Life Science', 'History', 'Geography'];
  }
  function studentClass() {
    var s = currentStudent();
    var cls = s && String(s.cls || '').toUpperCase().replace('CLASS', '').trim();
    return ['V','VI','VII','VIII','IX','X','XI','XII'].indexOf(cls) >= 0 ? cls : '';
  }

  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var max = 1600, scale = Math.min(1, max / Math.max(img.width, img.height));
        var cv = document.createElement('canvas');
        cv.width = Math.round(img.width * scale); cv.height = Math.round(img.height * scale);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        var out = cv.toDataURL('image/jpeg', 0.82);
        if (out.length > 1100000) out = cv.toDataURL('image/jpeg', 0.65);
        if (out.length > 1100000) { /* shrink once more */
          var cv2 = document.createElement('canvas');
          cv2.width = Math.round(cv.width * 0.7); cv2.height = Math.round(cv.height * 0.7);
          cv2.getContext('2d').drawImage(cv, 0, 0, cv2.width, cv2.height);
          out = cv2.toDataURL('image/jpeg', 0.7);
        }
        resolve(out);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('Could not read that photo.')); };
      img.src = url;
    });
  }

  var CSS = [
    '#acPanel{position:fixed;inset:0;z-index:99990;background:#0b1e3a;color:#fff;overflow-y:auto;display:none;font-family:inherit}',
    '#acPanel.open{display:block}',
    '.ac-wrap{max-width:760px;margin:0 auto;padding:16px 14px 48px}',
    '.ac-head{display:flex;align-items:center;gap:10px;margin:6px 0 14px}',
    '.ac-head h2{margin:0;font-size:22px;flex:1}',
    '.ac-btn{background:#f5b301;color:#10233f;border:0;border-radius:10px;padding:12px 16px;font-weight:700;font-size:16px;cursor:pointer;min-height:48px}',
    '.ac-btn.ghost{background:#16345f;color:#fff}',
    '.ac-btn.small{padding:8px 12px;font-size:14px;min-height:40px}',
    '.ac-card{background:#10294e;border:1px solid #1e4479;border-radius:14px;padding:16px;margin-bottom:14px}',
    '.ac-card label{display:block;font-weight:700;margin:12px 0 6px;font-size:15px}',
    '.ac-card select,.ac-card input[type=text],.ac-card input[type=number],.ac-card textarea{width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid #2a528c;background:#0b1e3a;color:#fff;font-size:16px}',
    '.ac-pages{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}',
    '.ac-page{width:104px;text-align:center}',
    '.ac-page img{width:104px;height:130px;object-fit:cover;border-radius:8px;border:2px solid #2a528c}',
    '.ac-page .row{display:flex;gap:4px;justify-content:center;margin-top:4px}',
    '.ac-page button{background:#16345f;color:#fff;border:0;border-radius:6px;padding:6px 8px;cursor:pointer;font-size:13px;min-height:32px}',
    '.ac-err{background:#5b1a1a;border:1px solid #a33;border-radius:10px;padding:12px;margin:12px 0;white-space:pre-line}',
    '.ac-note{color:#bcd3f5;font-size:14px;line-height:1.5}',
    '.ac-tabs{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap}',
    '.ac-item{background:#10294e;border:1px solid #1e4479;border-radius:12px;padding:12px 14px;margin-bottom:10px;cursor:pointer}',
    '.ac-badge{display:inline-block;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700}',
    '.ac-badge.checked{background:#14532d;color:#bbf7d0}.ac-badge.queued{background:#713f12;color:#fde68a}',
    '.ac-badge.checking{background:#1e3a8a;color:#bfdbfe}.ac-badge.error{background:#7f1d1d;color:#fecaca}',
    '.ac-result{background:#0e2a1a;border:1px solid #1f6b3a;border-radius:12px;padding:14px;margin-top:12px;line-height:1.75;font-size:16px}',
    '.ac-result h4{margin:16px 0 6px;color:#f5b301}',
    '.ac-score{font-size:20px}.ac-enc{color:#bbf7d0;font-weight:700}',
    '.ac-queued{background:#3a2c07;border:1px solid #92660a;border-radius:12px;padding:14px;margin-top:12px;line-height:1.75;font-size:16px}',
    '.ac-table{width:100%;border-collapse:collapse;font-size:15px}',
    '.ac-table th,.ac-table td{border:1px solid #2a528c;padding:8px;text-align:left;vertical-align:top}',
    '.ac-photos img{width:100%;border-radius:10px;margin:8px 0;border:1px solid #2a528c}',
    '@media(max-width:560px){.ac-table th:nth-child(4),.ac-table td:nth-child(4){font-size:13px}.ac-head h2{font-size:19px}}'
  ].join('\n');

  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }

  function panel() {
    var p = document.getElementById('acPanel');
    if (p) return p;
    var style = document.createElement('style'); style.textContent = CSS;
    document.head.appendChild(style);
    p = el('<div id="acPanel" role="dialog" aria-label="Answer Check"></div>');
    document.body.appendChild(p);
    return p;
  }

  function statusBadge(rec) {
    var label = { checked: 'Checked ✓', queued: 'Queued', checking: 'Checking…', error: 'Error' }[rec.status] || rec.status;
    return '<span class="ac-badge ' + esc(rec.status) + '">' + label + '</span>';
  }
  function visibleRecords() {
    var list = loadAll().slice();
    if (!isTeacher()) {
      var s = currentStudent(), sid = s && String(s.id);
      list = list.filter(function (r) { return String(r.studentId) === sid; });
    }
    if (state.filterCls) list = list.filter(function (r) { return r.cls === state.filterCls; });
    if (state.filterStatus) list = list.filter(function (r) { return r.status === state.filterStatus; });
    if (state.search) {
      var q = state.search.toLowerCase();
      list = list.filter(function (r) {
        return [r.studentName, r.subject, r.chapter, r.question].join(' ').toLowerCase().indexOf(q) >= 0;
      });
    }
    return list;
  }

  function render() {
    var p = panel(), teacher = isTeacher();
    var head = '<div class="ac-wrap"><div class="ac-head"><h2>✍️ Answer Check</h2>' +
      '<button class="ac-btn ghost small" id="acClose">✕ Close</button></div>' +
      '<div class="ac-tabs">' +
      '<button class="ac-btn small' + (state.view === 'new' ? '' : ' ghost') + '" data-ac-view="new">New Answer</button>' +
      '<button class="ac-btn small' + (state.view === 'history' ? '' : ' ghost') + '" data-ac-view="history">' +
      (teacher ? 'All Submissions' : 'My History') + '</button></div>';
    p.innerHTML = head + (state.view === 'detail' ? detailHTML() :
      state.view === 'history' ? historyHTML(teacher) : formHTML()) + '</div>';
    wire(p);
  }

  function formHTML() {
    var cls = studentClass(), subs = subjectsFor(cls || 'X');
    var h = '<div class="ac-card">' +
      '<p class="ac-note">Write your broad answer in your copy, take a clear photo of every page, ' +
      'and submit. You will get your marks, where the mistakes are, how to improve, and the correct easy answer — in Bengali.</p>';
    h += '<label>Class</label><select id="acCls"' + (cls ? ' disabled' : '') + '>' +
      ['V','VI','VII','VIII','IX','X','XI','XII'].map(function (c) {
        return '<option' + (c === cls ? ' selected' : '') + '>' + c + '</option>';
      }).join('') + '</select>';
    h += '<label>Subject</label><select id="acSubject">' +
      subs.map(function (s) { return '<option>' + esc(s) + '</option>'; }).join('') + '</select>';
    h += '<label>Chapter</label><select id="acChapter"></select>' +
      '<input type="text" id="acChapterOther" placeholder="Or type the chapter name" style="margin-top:8px">';
    h += '<label>Question (type the full question)</label>' +
      '<textarea id="acQuestion" rows="3" placeholder="Example: আলোর প্রতিসরণ কাকে বলে? চিত্রসহ ব্যাখ্যা করো।"></textarea>';
    h += '<label>Full Marks</label><input type="number" id="acFullMarks" min="1" max="100" value="5">';
    h += '<label>Photo of your written answer (page by page, in order)</label>' +
      '<input type="file" id="acFiles" accept="image/*" capture="environment" multiple>' +
      '<div class="ac-pages" id="acPages"></div>' +
      '<p class="ac-note">Clear light, full page in frame, pages in order. Use ← → to fix the order.</p>';
    h += '<div id="acErrors"></div>' +
      '<button class="ac-btn" id="acSubmit" style="width:100%;margin-top:10px">Submit for Checking</button>' +
      '<p class="ac-note" style="margin-top:10px">ইন্টারনেট থাকলে সঙ্গে সঙ্গে check হবে। ' +
      'ইন্টারনেট না থাকলে জমা থাকবে, ইন্টারনেট এলে app খোলা থাকলেই নিজে check হবে।</p>' +
      '</div>';
    return h;
  }

  function historyHTML(teacher) {
    var list = visibleRecords();
    var h = '<div class="ac-card">';
    if (teacher) {
      h += '<label>Filter</label><div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<select id="acFCls" style="flex:1;min-width:110px"><option value="">All classes</option>' +
        ['V','VI','VII','VIII','IX','X','XI','XII'].map(function (c) {
          return '<option' + (state.filterCls === c ? ' selected' : '') + '>' + c + '</option>';
        }).join('') + '</select>' +
        '<select id="acFStatus" style="flex:1;min-width:110px"><option value="">All status</option>' +
        ['queued','checking','checked','error'].map(function (s) {
          return '<option' + (state.filterStatus === s ? ' selected' : '') + '>' + s + '</option>';
        }).join('') + '</select></div>' +
        '<input type="text" id="acSearch" placeholder="Search student / subject / chapter" value="' +
        esc(state.search) + '" style="margin-top:8px">';
    }
    h += '<p class="ac-note">' + list.length + ' submission(s)' +
      (teacher ? ' — queued থাকলে ইন্টারনেটসহ app খুললেই নিজে check হবে।' : '') + '</p></div>';
    if (!list.length) h += '<div class="ac-card">No submissions yet.</div>';
    list.forEach(function (r) {
      h += '<div class="ac-item" data-ac-open="' + esc(r.id) + '">' +
        '<b>' + esc(r.subject) + ' — ' + esc(r.chapter) + '</b> ' + statusBadge(r) + '<br>' +
        '<span class="ac-note">Class ' + esc(r.cls) +
        (teacher ? ' · ' + esc(r.studentName || r.studentId) : '') +
        ' · Full marks ' + esc(r.fullMarks) +
        (r.status === 'checked' && r.result ? ' · Got <b>' + esc(r.result.totalGot) + '</b>' : '') +
        ' · ' + esc(String(r.createdAt || '').slice(0, 10)) + '</span><br>' +
        '<span class="ac-note">' + esc(String(r.question || '').slice(0, 90)) + '</span></div>';
    });
    return h;
  }

  function detailHTML() {
    var rec = loadAll().find(function (r) { return r.id === state.detailId; });
    if (rec && !isTeacher()) { var _s = currentStudent();
      if (!_s || String(rec.studentId) !== String(_s.id)) rec = null; }
    if (!rec) return '<div class="ac-card">Submission not found.</div>';
    var h = '<div class="ac-card"><button class="ac-btn ghost small" data-ac-view="history">← Back</button>' +
      '<h3 style="margin:12px 0 4px">' + esc(rec.subject) + ' — ' + esc(rec.chapter) + '</h3>' +
      '<p class="ac-note">Class ' + esc(rec.cls) + ' · ' + esc(rec.studentName || '') +
      ' · Full marks ' + esc(rec.fullMarks) + ' · ' + esc(String(rec.createdAt || '').slice(0, 16).replace('T', ' ')) +
      ' ' + statusBadge(rec) + '</p>' +
      '<p><b>Question:</b> ' + esc(rec.question) + '</p>' +
      '<div class="ac-photos">' + (rec.pages || []).map(function (pg, i) {
        return '<div class="ac-note">Page ' + (i + 1) + '</div><img alt="Answer page ' + (i + 1) + '" src="' + esc(pg) + '">';
      }).join('') + '</div>' + renderResultHTML(rec);
    if (rec.status !== 'checked')
      h += '<button class="ac-btn" id="acRetry" style="width:100%;margin-top:12px">Retry Checking</button>';
    if (isTeacher())
      h += '<button class="ac-btn ghost small" id="acDelete" style="margin-top:12px">Delete this submission</button>';
    return h + '</div>';
  }

  function fillChapters(p) {
    var clsSel = p.querySelector('#acCls'), subSel = p.querySelector('#acSubject'),
        chSel = p.querySelector('#acChapter');
    if (!clsSel || !subSel || !chSel) return;
    var chapters = chaptersFor(clsSel.value, subSel.value);
    chSel.innerHTML = '<option value="">— Select chapter —</option>' +
      chapters.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('');
  }
  function renderPages(p) {
    var box = p.querySelector('#acPages'); if (!box) return;
    box.innerHTML = state.pages.map(function (pg, i) {
      return '<div class="ac-page"><img alt="Page ' + (i + 1) + '" src="' + esc(pg) + '">' +
        '<div class="ac-note">Page ' + (i + 1) + '</div><div class="row">' +
        '<button data-ac-move="' + i + ':-1" aria-label="Move earlier">←</button>' +
        '<button data-ac-move="' + i + ':1" aria-label="Move later">→</button>' +
        '<button data-ac-del="' + i + '" aria-label="Delete page">✕</button></div></div>';
    }).join('');
    box.querySelectorAll('[data-ac-del]').forEach(function (b) {
      b.onclick = function () { state.pages.splice(+b.getAttribute('data-ac-del'), 1); renderPages(p); };
    });
    box.querySelectorAll('[data-ac-move]').forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute('data-ac-move').split(':'), i = +parts[0], j = i + (+parts[1]);
        if (j < 0 || j >= state.pages.length) return;
        var t = state.pages[i]; state.pages[i] = state.pages[j]; state.pages[j] = t; renderPages(p);
      };
    });
  }

  function wire(p) {
    p.querySelector('#acClose').onclick = close;
    p.querySelectorAll('[data-ac-view]').forEach(function (b) {
      b.onclick = function () { state.view = b.getAttribute('data-ac-view'); render(); };
    });
    p.querySelectorAll('[data-ac-open]').forEach(function (it) {
      it.onclick = function () { state.detailId = it.getAttribute('data-ac-open'); state.view = 'detail'; render(); };
    });
    var fCls = p.querySelector('#acFCls'), fSt = p.querySelector('#acFStatus'), sr = p.querySelector('#acSearch');
    if (fCls) fCls.onchange = function () { state.filterCls = fCls.value; render(); };
    if (fSt) fSt.onchange = function () { state.filterStatus = fSt.value; render(); };
    if (sr) sr.oninput = function () { state.search = sr.value; var v = sr.value; render();
      var n = panel().querySelector('#acSearch'); if (n) { n.focus(); n.setSelectionRange(v.length, v.length); } };
    var retry = p.querySelector('#acRetry');
    if (retry) retry.onclick = function () {
      var rec = loadAll().find(function (r) { return r.id === state.detailId; });
      if (!rec) return;
      retry.disabled = true; retry.textContent = 'Checking…';
      submit(rec).then(render);
    };
    var del = p.querySelector('#acDelete');
    if (del) del.onclick = function () {
      if (!confirm('Delete this submission and its photos?')) return;
      saveAll(loadAll().filter(function (r) { return r.id !== state.detailId; }));
      state.view = 'history'; render();
    };
    /* form wiring */
    var clsSel = p.querySelector('#acCls'), subSel = p.querySelector('#acSubject');
    if (clsSel) {
      fillChapters(p); renderPages(p);
      clsSel.onchange = function () {
        subSel.innerHTML = subjectsFor(clsSel.value).map(function (s) {
          return '<option>' + esc(s) + '</option>'; }).join('');
        fillChapters(p);
      };
      subSel.onchange = function () { fillChapters(p); };
      p.querySelector('#acFiles').onchange = function (ev) {
        var files = Array.prototype.slice.call(ev.target.files || []);
        var room = config().maxPages - state.pages.length;
        if (files.length > room) alert('Maximum ' + config().maxPages + ' pages. Only the first ' + Math.max(room, 0) + ' will be added.');
        files.slice(0, Math.max(room, 0)).reduce(function (chain, f) {
          return chain.then(function () {
            if (!/^image\//.test(f.type)) { alert('Only photos are allowed: ' + f.name); return; }
            return compressImage(f).then(function (dataUrl) { state.pages.push(dataUrl); renderPages(p); });
          }).catch(function (e) { alert(e.message); });
        }, Promise.resolve());
        ev.target.value = '';
      };
      p.querySelector('#acSubmit').onclick = function () {
        var stu = currentStudent();
        var rec = {
          id: uid(),
          studentId: stu ? String(stu.id) : (session() && session().id) || 'unknown',
          studentName: stu ? (stu.name || '') : '',
          cls: clsSel.value, subject: subSel.value,
          chapter: (p.querySelector('#acChapterOther').value.trim() || p.querySelector('#acChapter').value),
          question: p.querySelector('#acQuestion').value.trim(),
          fullMarks: Number(p.querySelector('#acFullMarks').value),
          pages: state.pages.slice(), status: 'queued', result: null, error: '',
          createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
        };
        var errs = validateSubmission(rec, config().maxPages);
        var errBox = p.querySelector('#acErrors');
        if (errs.length) { errBox.innerHTML = '<div class="ac-err">' + esc(errs.join('\n')) + '</div>'; return; }
        errBox.innerHTML = '';
        var btn = p.querySelector('#acSubmit');
        btn.disabled = true; btn.textContent = canCheck() ? 'Checking your answer…' : 'Saving…';
        submit(rec).then(function (done) {
          state.pages = []; state.detailId = done.id; state.view = 'detail'; render();
        });
      };
    }
  }

  function open() {
    if (!session()) { alert('Please log in first.'); return; }
    state.view = isTeacher() ? 'history' : 'new';
    autoCheckQueued();
    panel().classList.add('open'); render();
    document.body.style.overflow = 'hidden';
  }
  function close() {
    panel().classList.remove('open');
    document.body.style.overflow = '';
  }

  /* Sidebar link: student + teacher/admin panels only, idempotent.
     Inserted after the Study Notes / Study Center link; removed when
     logged out. Nothing else in the sidebar is touched. */
  function injectLinks() {
    var loggedIn = !!session();
    document.querySelectorAll('[data-aeh-answer-check]').forEach(function (a) {
      if (!loggedIn) a.remove();
    });
    if (!loggedIn) return;
    document.querySelectorAll('.side-link').forEach(function (link) {
      var label = (link.textContent || '').trim();
      if (!/^(Study Notes|Study Center)/.test(label)) return;
      var parent = link.parentElement; if (!parent) return;
      if (parent.querySelector('[data-aeh-answer-check]')) return;
      var a = document.createElement('a');
      a.className = 'side-link'; a.setAttribute('data-aeh-answer-check', '1');
      a.href = 'javascript:void(0)';
      a.innerHTML = '<span class="ic g3">✍️</span><span class="lbl">Answer Check</span>';
      a.onclick = function (ev) { ev.preventDefault(); open(); };
      link.after(a);
    });
  }

  function boot() {
    injectLinks();
    var mo = new MutationObserver(function () { injectLinks(); });
    mo.observe(document.body, { childList: true, subtree: true });
    setInterval(injectLinks, 4000); /* session changes without DOM churn */
    window.addEventListener('online', function () { autoCheckQueued(); });
    setTimeout(autoCheckQueued, 3000);
    setInterval(autoCheckQueued, 60000);
  }

  var api = {
    open: open, close: close, config: config, submit: submit,
    validateSubmission: validateSubmission, normaliseResult: normaliseResult,
    renderResultHTML: renderResultHTML, loadAll: loadAll, autoCheckQueued: autoCheckQueued, canCheck: canCheck, _bn: bn, _esc: esc, _parseGemini: parseGemini, _prompt: buildPrompt
  };
  if (typeof window !== 'undefined') window.AEH_ANSWER_CHECK = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }
})();
