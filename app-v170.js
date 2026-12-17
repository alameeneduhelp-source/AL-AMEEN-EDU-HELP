/* AL AMEEN EDU HELP v170 — Exam fix (2026-12-18).
   1) Exam Important Q&A blink: app-v103.js injects the pack button on
      every DOM mutation; app-v148.js removes it on every mutation.
      Add/remove loop = visible blink in student profile. Fix: keep ONE
      stable pack button OUTSIDE .v103-notes (v148 only removes inside
      it) and put a hidden placeholder inside .v103-notes so v148 never
      removes the wrap and v103 never re-injects. No loop, no blink.
   2) MCQ circles/alignment: see app-v170.css (fixed grid,
      fixed-size radio circle, A/B/C/D in sequence).
   3) Language: except English subject, chapter MCQ + Question-Answer
      Discuss + exam discussion UI in Bengali; English parenthetical
      glosses stripped from Bengali questions/options/explanations.
   Load LAST, after app-v148.js and every notes overlay. */
(function () {
  'use strict';
  var PACKS = {
    'VIII': 'notes/exam-upgrade-class-viii-important-qa.html',
    'IX':   'notes/exam-upgrade-class-ix-important-qa.html',
    'X':    'notes/exam-upgrade-class-x-important-qa.html'
  };

  function state() {
    try {
      var aeh = window.AEH;
      if (aeh && aeh._stuHub) {
        var s = aeh.currentStudent && aeh.currentStudent();
        var st = s && aeh.stuHubState ? aeh.stuHubState(s) : null;
        if (st) {
          var list = aeh.clibChapters ? aeh.clibChapters(st.cls, st.subject) : [];
          var c = list && list[st.index];
          return { cls: String(st.cls || ''), subject: st.subject || '',
                   title: c ? (c.t || '') : '', tab: aeh._stuHubTab || '' };
        }
      }
    } catch (_) {}
    return null;
  }

  /* ---------- 1) stable Exam Important Q&A button, no blink ---------- */
  function stabilize() {
    var anchor = document.querySelector('button[onclick*="stuViewChapterNote"]');
    if (!anchor) return;
    var st = state();
    if (!st || st.tab !== 'material' || !PACKS[st.cls]) return;
    var host = anchor.parentNode;
    if (!host) return;
    /* placeholder keeps .v103-notes non-empty -> v148 keeps the wrap,
       v103 sees its key and does not re-inject. Loop broken. */
    var wrap = host.querySelector('.v103-notes');
    if (wrap && !wrap.querySelector('.aeh-keep')) {
      var keep = document.createElement('span');
      keep.className = 'aeh-keep';
      keep.style.display = 'none';
      wrap.appendChild(keep);
    }
    var key = st.cls;
    var btn = host.querySelector('.aeh-exam-pack-stable');
    if (btn && btn.dataset.key === key) return; /* already stable */
    if (btn) btn.remove();
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn aeh-exam-pack-stable';
    btn.dataset.key = key;
    btn.textContent = '👁 Exam Important Q&A Pack — Class ' + st.cls;
    (function (src, cls) {
      btn.onclick = function () {
        if (window.AEH_OPEN_DETAILED_NOTE)
          window.AEH_OPEN_DETAILED_NOTE(src, 'Class ' + cls + ' Exam Important Q&A');
      };
    })(PACKS[st.cls], st.cls);
    host.appendChild(btn);
  }
  var timer = null;
  /* throttle, NOT debounce: the v103/v148 loop mutates every ~60-80ms,
     a resetting debounce would never fire (verified headless). */
  function soon() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; stabilize(); }, 120);
  }
  document.addEventListener('DOMContentLoaded', soon);
  if (window.MutationObserver) {
    new MutationObserver(soon).observe(document.documentElement,
      { childList: true, subtree: true });
  }
  soon();

  /* ---------- 3) Bengali MCQ / discussion (except English) ---------- */
  var BN = /[\u0980-\u09FF]/;
  function stripGloss(t) {
    t = String(t == null ? '' : t);
    if (!BN.test(t)) return t;
    /* remove English-only parenthetical gloss: "(Sum of roots?)" */
    return t.replace(/\s*\([A-Za-z][A-Za-z0-9 ,.\/?'’-]*\)/g, '')
            .replace(/\s{2,}/g, ' ').trim();
  }
  var TERMS = [
    [/\bTrue or False\b/g, 'সত্য না মিথ্যা'], [/\bTrue\b/g, 'সত্য'],
    [/\bFalse\b/g, 'মিথ্যা'], [/\bFill in the Blank\b/g, 'শূন্যস্থান পূরণ'],
    [/\bOxygen\b/g, 'অক্সিজেন'], [/\bNitrogen\b/g, 'নাইট্রোজেন'],
    [/\bMethane\b/g, 'মিথেন'], [/\bArgon\b/g, 'আর্গন'],
    [/\bHydrogen\b/g, 'হাইড্রোজেন'], [/\bCarbon dioxide\b/g, 'কার্বন ডাইঅক্সাইড']
  ];
  function bnText(t) {
    t = stripGloss(t);
    TERMS.forEach(function (p) { t = t.replace(p[0], p[1]); });
    return t;
  }
  var UI = [
    ['Exam Answer Writing Structure', 'পরীক্ষায় উত্তর লেখার কাঠামো'],
    ['MCQ (1 mark):', 'MCQ (১ নম্বর):'],
    ['Underline the keyword, remove wrong options, then choose A/B/C/D.',
     'মূল শব্দে দাগ দাও, ভুল option বাদ দাও, তারপর A/B/C/D বেছে নাও।'],
    ['Short answer (2 marks):', 'সংক্ষিপ্ত উত্তর (২ নম্বর):'],
    ['Definition/reason in one line + one example.',
     'এক লাইনে সংজ্ঞা/কারণ + একটি উদাহরণ।'],
    ['Broad answer (3–5 marks):', 'বড়ো উত্তর (৩–৫ নম্বর):'],
    ['Introduction → main points (with example/diagram) → conclusion.',
     'ভূমিকা → মূল পয়েন্ট (উদাহরণ/চিত্রসহ) → উপসংহার।'],
    ['Common mistake:', 'সাধারণ ভুল:'],
    ['Do not write only memorised lines. Answer exactly what is asked and underline keywords.',
     'শুধু মুখস্থ লাইন লিখবে না। যা জানতে চাওয়া হয়েছে ঠিক তার উত্তর দাও, মূল শব্দে দাগ দাও।'],
    ['Long Question Discussion (Summative / Madhyamik Style)',
     'বড়ো প্রশ্নের আলোচনা (সামেটিভ / মাধ্যমিক ধাঁচের)'],
    ['Long Question Discussion (this chapter only)', 'বড়ো প্রশ্নের আলোচনা (শুধু এই অধ্যায়)'],
    ['First say or write the answer in your own words, then open and match the key points. Learn to arrange points by marks.',
     'আগে নিজের ভাষায় উত্তর বলো বা লেখো, তারপর খুলে মূল পয়েন্ট মেলাও। নম্বর অনুযায়ী পয়েন্ট সাজাতে শেখো।'],
    ['Points your answer must include:', 'তোমার উত্তরে যে পয়েন্টগুলো থাকতেই হবে:'],
    ['Write in this order: introduction → main points with examples → conclusion.',
     'এই ক্রমে লেখো: ভূমিকা → উদাহরণসহ মূল পয়েন্ট → উপসংহার।'],
    ['Write: introduction → main points with example → conclusion. Underline keywords.',
     'লেখো: ভূমিকা → উদাহরণসহ মূল পয়েন্ট → উপসংহার। মূল শব্দে দাগ দাও।'],
    ['MCQ / Fill in the Blank / True-False — With Answers',
     'MCQ / শূন্যস্থান পূরণ / সত্য-মিথ্যা — উত্তরসহ'],
    ['most important questions', 'সবচেয়ে গুরুত্বপূর্ণ প্রশ্ন'],
    ['with answers. Think first, then open and check.',
     'উত্তরসহ। আগে ভাবো, তারপর খুলে মেলাও।'],
    ['(Practice set — made from chapter notes)', '(অনুশীলনী সেট — অধ্যায়ের note থেকে তৈরি)'],
    ['(Practice set)', '(অনুশীলনী সেট)'],
    ['This chapter has', 'এই অধ্যায়ে আছে'],
    ['Chapter questions for this chapter are coming soon.',
     'এই অধ্যায়ের প্রশ্ন শীঘ্রই আসছে।'],
    ['Chapter MCQ exam for this chapter is coming soon.',
     'এই অধ্যায়ের MCQ পরীক্ষা শীঘ্রই আসছে।'],
    ['No other chapter questions are shown here.',
     'এখানে অন্য অধ্যায়ের প্রশ্ন দেখানো হয় না।'],
    ['Discussion — Correct Answer and Explanation for Every Question',
     'আলোচনা — প্রতিটি প্রশ্নের সঠিক উত্তর ও ব্যাখ্যা'],
    ['Your answer:', 'তোমার উত্তর:'], ['Correct answer:', 'সঠিক উত্তর:'],
    ['Not answered', 'উত্তর দাওনি'], ['Explanation:', 'ব্যাখ্যা:'],
    ['Answer:', 'উত্তর:'], ['Question ', 'প্রশ্ন '], ['Discussion ', 'আলোচনা '],
    [' — Explain / Discuss', ' — ব্যাখ্যা / আলোচনা করো'],
    ['Practice Area', 'অনুশীলনীর জায়গা'],
    ['Chapter MCQ exam with', 'অধ্যায়ের MCQ পরীক্ষা, মোট'],
    ['questions</b> — MCQ, fill in the blank and true/false mixed. Questions and options are shuffled. Time',
     'টি প্রশ্ন</b> — MCQ, শূন্যস্থান পূরণ ও সত্য-মিথ্যা মিশিয়ে। প্রশ্ন ও option এলোমেলো করা থাকে। সময়'],
    ['minutes</b>. On submit you will see score, time, teacher analysis and leaderboard rank.',
     'মিনিট</b>। জমা দিলে নম্বর, সময়, শিক্ষকের বিশ্লেষণ ও leaderboard-এ স্থান দেখতে পাবে।'],
    ['Start MCQ Exam', 'MCQ পরীক্ষা শুরু করো'],
    ['Time left:', 'বাকি সময়:'],
    ['questions · Answer all, then tap Submit', 'টি প্রশ্ন · সব উত্তর দিয়ে জমা দাও'],
    ['✅ Submit', '✅ জমা দাও'], ['Score ', 'নম্বর '],
    ['Time taken ', 'সময় লেগেছে '], ['Taken on:', 'পরীক্ষা দিয়েছ:'],
    ['Excellent! 🌟', 'অসাধারণ! 🌟'], ['Good. Check your mistakes.', 'ভালো। ভুলগুলো দেখে নাও।'],
    ['Revise and take the exam again.', 'আবার পড়ে পরীক্ষা দাও।'],
    ['↻ Retake Exam', '↻ আবার পরীক্ষা দাও'],
    ['Teacher Analysis', 'শিক্ষকের বিশ্লেষণ'], ['Result:', 'ফলাফল:'],
    ['Unanswered:', 'উত্তর দাওনি:'], ['Strong topics:', 'শক্তিশালী বিষয়:'],
    ['Weak topics — revise these:', 'দুর্বল বিষয় — এগুলো আবার পড়ো:'],
    ['You did well in all topics.', 'সব বিষয়েই ভালো করেছ।'],
    ['Wrong questions:', 'ভুল প্রশ্ন:'], ['Advice:', 'পরামর্শ:'],
    ['Correct answers and explanations are below. Read them and retake this chapter exam to improve your leaderboard rank.',
     'সঠিক উত্তর ও ব্যাখ্যা নিচে আছে। পড়ে আবার পরীক্ষা দিয়ে leaderboard-এ স্থান বাড়াও।'],
    ['Excellent preparation. Now focus on board-style long questions and timed revision.',
     'খুব ভালো প্রস্তুতি। এবার বোর্ড-ধাঁচের বড়ো প্রশ্ন ও সময় ধরে revision-এ মন দাও।'],
    ['Your base is good. Revise the weak topics below and write the explanations of wrong questions in your notebook.',
     'ভিত্তি ভালো। নিচের দুর্বল বিষয়গুলো আবার পড়ো, ভুল প্রশ্নের ব্যাখ্যা খাতায় লেখো।'],
    ['Watch the video class and read the study note again slowly, finish Question-Answer Discuss, then take the MCQ again.',
     'Video class দেখো, study note আবার ধীরে পড়ো, প্রশ্ন-উত্তর আলোচনা শেষ করে আবার MCQ দাও।'],
    ['Do not worry. First watch the video, understand every note point with examples, then take the exam again.',
     'চিন্তা করো না। আগে video দেখো, উদাহরণসহ প্রতিটি point বোঝো, তারপর আবার পরীক্ষা দাও।'],
    ['More Practice Exams', 'আরও অনুশীলনী পরীক্ষা'],
    ['questions · Class ', 'টি প্রশ্ন · Class '],
    ['▶ Start Exam', '▶ পরীক্ষা শুরু করো']
  ];
  function bnHtml(html) {
    var out = String(html == null ? '' : html);
    UI.forEach(function (p) { out = out.split(p[0]).join(p[1]); });
    return out;
  }

  function wrap() {
    var a = window.AEH;
    if (!a || a._aehExamFixV170) return !!a;
    a._aehExamFixV170 = true;
    /* transform question text at source (non-English subjects) */
    if (typeof a.chapterQuestions === 'function') {
      var origCQ = a.chapterQuestions;
      a.chapterQuestions = function (cls, subject, index, c) {
        var data = origCQ.call(this, cls, subject, index, c);
        if (subject !== 'English' && data && Array.isArray(data.qs)) {
          data = Object.assign({}, data, { qs: data.qs.map(function (q) {
            return Object.assign({}, q, {
              q: bnText(q.q),
              options: (q.options || []).map(bnText),
              expl: q.expl ? bnText(q.expl) : q.expl
            });
          }) });
        }
        return data;
      };
    }
    ['stuHubQuestionsHtml', 'stuHubChapterExamHtml', 'stuHubExamHtml']
      .forEach(function (name) {
        if (typeof a[name] !== 'function') return;
        var orig = a[name];
        a[name] = function (st, c) {
          var html = orig.call(this, st, c);
          return (st && st.subject === 'English') ? html : bnHtml(html);
        };
      });
    if (typeof a.chapterExamAnalysisHtml === 'function') {
      var origAn = a.chapterExamAnalysisHtml;
      a.chapterExamAnalysisHtml = function (ex, st, c) {
        var html = origAn.call(this, ex, st, c);
        return (st && st.subject === 'English') ? html : bnHtml(html);
      };
    }
    return true;
  }
  if (!wrap()) {
    var tries = 0;
    var iv = setInterval(function () {
      if (wrap() || ++tries > 80) clearInterval(iv);
    }, 100);
  }
  window.AEH_EXAM_FIX_V170 = { stabilize: stabilize, bnText: bnText, bnHtml: bnHtml };
})();
