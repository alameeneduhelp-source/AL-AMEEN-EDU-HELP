/* AL AMEEN EDU HELP — Test Paper Solution labels v2 (2027-01-02)
   Update page-count labels in the Class X "Test Paper Solution
   2026-2027" card/panel (v327/v328) to the expanded v2 PDFs:
   total 687; Bengali 126, Mathematics 140, Physical Science 77,
   Life Science 109, History 99, Geography 114, Map Pointing 25.
   (Old v1: total 426; 87/78/55/61/62/68/15.)

   Load LAST, after ALL login fixes, embed batches and v327/v328.
   Renumber above live head; never overwrite parallel work.
   DEPLOY SAFETY: script tag ONLY immediately before FINAL
   </body> via rfind/tail inspection, never first-match
   (2026-12-30 login-break lesson).

   Safety design:
   - DOM text replacement ONLY inside small containers whose own
     text contains "Test Paper Solution" (the card / panel).
     Nothing outside those containers is ever written, so chapter
     counts, fees, login etc. cannot be touched.
   - Subject counts replaced only in a row whose own text names
     that subject; total replaced only as "426 pages/page/pp".
   - If a label has no page count yet, the v2 count is appended
     once (guarded by the new count already being present).
   - Idempotent: writes only when text actually changes.
   - No MutationObserver. Bounded retry (30 x 500ms) on load,
     re-armed boundedly after user clicks (panel opens on click).
   - Does not touch links, buttons, login, or chapter data. */
(function () {
  'use strict';
  var TOTAL_OLD = 426, TOTAL_NEW = 687;
  var SUBJECTS = [
    { keys: ['Bengali', 'বাংলা'], old: 87, pages: 126 },
    { keys: ['Mathematics', 'Maths', 'Math', 'গণিত'], old: 78, pages: 140 },
    { keys: ['Physical Science', 'ভৌতবিজ্ঞান'], old: 55, pages: 77 },
    { keys: ['Life Science', 'জীবনবিজ্ঞান'], old: 61, pages: 109 },
    { keys: ['History', 'ইতিহাস'], old: 62, pages: 99 },
    { keys: ['Geography', 'ভূগোল'], old: 68, pages: 114 },
    { keys: ['Map Pointing', 'Map', 'মানচিত্র'], old: 15, pages: 25 }
  ];
  var marker = { total: TOTAL_NEW, replaced: 0, added: 0, runs: 0,
    subjects: {} };
  SUBJECTS.forEach(function (s) { marker.subjects[s.keys[0]] = s.pages; });
  window.AEH_TESTPAPER_LABELS_V2_20270102 = marker;

  function textOf(el) {
    return (el && typeof el.textContent === 'string') ? el.textContent : '';
  }
  function isElement(n) { return n && n.nodeType === 1; }

  /* Smallest ancestor (<=6 levels) that looks like the card
     ("7 subjects") or the panel (>=3 subject names), bounded size.
     Stops at the first match so a shared page wrapper containing
     unrelated sections is never selected. */
  function containerOf(node) {
    var el = node.parentNode, depth = 0;
    while (el && depth < 6) {
      if (isElement(el)) {
        var t = textOf(el);
        if (t.indexOf('Test Paper Solution') !== -1 && t.length < 4000) {
          var subjects = 0;
          SUBJECTS.forEach(function (s) {
            if (s.keys.some(function (k) { return t.indexOf(k) !== -1; })) {
              subjects++;
            }
          });
          if (t.indexOf('7 subjects') !== -1 || subjects >= 3) return el;
        }
      }
      el = el.parentNode; depth++;
    }
    return null;
  }

  function collectContainers(root) {
    var seen = [], out = [];
    (function walk(node) {
      if (!node) return;
      if (node.nodeType === 3 &&
          node.nodeValue &&
          node.nodeValue.indexOf('Test Paper Solution') !== -1) {
        var c = containerOf(node);
        if (c && seen.indexOf(c) === -1) { seen.push(c); out.push(c); }
      }
      var kids = node.childNodes || [];
      for (var i = 0; i < kids.length; i++) walk(kids[i]);
    })(root);
    return out;
  }

  function subjectForRow(node, container) {
    var el = node.parentNode, depth = 0;
    while (el && depth < 5) {
      if (isElement(el)) {
        var t = textOf(el);
        if (t.length < 400) {
          for (var i = 0; i < SUBJECTS.length; i++) {
            for (var j = 0; j < SUBJECTS[i].keys.length; j++) {
              if (t.indexOf(SUBJECTS[i].keys[j]) !== -1) {
                return { subject: SUBJECTS[i], row: el, rowText: t };
              }
            }
          }
        }
      }
      if (el === container) break;
      el = el.parentNode; depth++;
    }
    return null;
  }

  function patchContainer(container) {
    var changed = 0;
    var containerText = textOf(container);
    var isCard = containerText.indexOf('7 subjects') !== -1 &&
      containerText.length < 600;
    (function walk(node) {
      if (!node) return;
      if (node.nodeType === 3 && node.nodeValue) {
        var before = node.nodeValue, after = before;
        /* total: 426 pages/page/pp or 426-page */
        after = after.replace(
          new RegExp('\\b' + TOTAL_OLD + '(\\s*(pages|page|pp)\\b|-page\\b)', 'gi'),
          TOTAL_NEW + '$1');
        /* subject row count */
        var ctx = subjectForRow(node, container);
        if (ctx) {
          var s = ctx.subject;
          var re = new RegExp('\\b' + s.old +
            '(\\s*(pages|page|pp)\\b|-page\\b)', 'gi');
          if (re.test(after)) {
            after = after.replace(re, s.pages + '$1');
          } else if (!isCard &&
              ctx.rowText.indexOf(String(s.pages)) === -1 &&
              new RegExp('\\b' + s.old + '\\b').test(after) &&
              after.trim().length < 40) {
            /* bare old count in its own small label */
            after = after.replace(
              new RegExp('\\b' + s.old + '\\b'), String(s.pages));
          }
        }
        if (after !== before) {
          node.nodeValue = after;
          marker.replaced++; changed++;
        }
      }
      var kids = node.childNodes || [];
      for (var i = 0; i < kids.length; i++) walk(kids[i]);
    })(container);

    /* Append counts once if labels had none. */
    containerText = textOf(container);
    if (isCard && containerText.indexOf(String(TOTAL_NEW)) === -1) {
      (function walk(node) {
        if (!node) return;
        if (node.nodeType === 3 && node.nodeValue &&
            node.nodeValue.indexOf('7 subjects') !== -1 &&
            node.nodeValue.indexOf(String(TOTAL_NEW)) === -1) {
          node.nodeValue = node.nodeValue.replace(
            '7 subjects', '7 subjects · ' + TOTAL_NEW + ' pages');
          marker.added++; changed++;
        }
        var kids = node.childNodes || [];
        for (var i = 0; i < kids.length; i++) walk(kids[i]);
      })(container);
    }
    if (!isCard) {
      SUBJECTS.forEach(function (s) {
        /* find a small row naming this subject with no page count */
        var done = false;
        (function walk(node) {
          if (!node || done) return;
          if (isElement(node)) {
            var t = textOf(node);
            var names = s.keys.some(function (k) {
              return t.indexOf(k) !== -1;
            });
            if (names && t.length < 200 &&
                t.indexOf(String(s.pages)) === -1 &&
                !/\b\d+\s*(pages|page|pp)\b/i.test(t)) {
              /* append to first text node naming the subject */
              (function inner(n) {
                if (!n || done) return;
                if (n.nodeType === 3 && n.nodeValue &&
                    s.keys.some(function (k) {
                      return n.nodeValue.indexOf(k) !== -1;
                    })) {
                  n.nodeValue = n.nodeValue.replace(/\s*$/, '') +
                    ' · ' + s.pages + ' pages';
                  marker.added++; changed++; done = true;
                  return;
                }
                var ks = n.childNodes || [];
                for (var i = 0; i < ks.length; i++) inner(ks[i]);
              })(node);
              if (done) return;
            }
          }
          var kids = node.childNodes || [];
          for (var i = 0; i < kids.length; i++) walk(kids[i]);
        })(container);
      });
    }
    return changed;
  }

  function run() {
    marker.runs++;
    if (!document.body) return 0;
    var containers = collectContainers(document.body);
    var changed = 0;
    containers.forEach(function (c) { changed += patchContainer(c); });
    marker.containers = containers.length;
    return changed;
  }

  var tries = 0, timer = null;
  function arm() {
    if (timer) return;
    tries = 0;
    timer = setInterval(function () {
      run();
      if (++tries >= 30) { clearInterval(timer); timer = null; }
    }, 500);
  }
  run();
  arm();
  if (document.addEventListener) {
    /* Panel/card render after login & clicks: bounded re-check. */
    document.addEventListener('click', function () { arm(); }, true);
  }
})();
