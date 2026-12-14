/* AL AMEEN EDU HELP v98 — 12-hour AM/PM time everywhere.
   Owner instruction 2026-12-14: after noon must NOT show 13,14,15…
   Show 1 PM, 2 PM, 8 PM style (AM/PM divided) so time causes no
   confusion — attendance scan IN/OUT, fees, exam, leaderboard,
   dashboard, everywhere.

   Root cause: AEH.fmtTime/fmtDateTime already used hour12:true,
   but attendance scan time is stored by nowTimeIST() as raw
   24-hour "13:45:20" and printed as-is (QR list, IN/OUT detail,
   My Attendance, staff attendance, day list). A few other spots
   print raw HH:MM (live class time) or lowercase am/pm.

   Fix (display only — stored data untouched, so sorting and
   isLate() keep working on 24-hour values):
   1) AEH.fmtTime / fmtDateTime / t12 overridden: always
      "1:45 PM" / "14 Dec 2026, 1:45 PM" (uppercase AM/PM).
   2) AEH.time12(value) helper for raw "HH:MM[:SS]" strings.
   3) DOM sweeper + MutationObserver converts any remaining raw
      24-hour clock time in visible text (13:45 -> 1:45 PM,
      00:05 -> 12:05 AM, 12:30 -> 12:30 PM, 08:30:10 ->
      8:30:10 AM) and uppercases am/pm. Exam countdown timers
      (.exam-timer, #examTimerDisplay, #chExamTimer), inputs,
      scripts/styles and note/video viewers are excluded so
      durations and timestamps are never rewritten. */
(function () {
  'use strict';

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* "13:45" / "13:45:20" / "08:30" -> "1:45 PM" / "1:45:20 PM" / "8:30 AM" */
  function time12(v) {
    if (v == null) return v;
    var m = String(v).trim().match(/^(\d{1,2}):([0-5]\d)(?::([0-5]\d))?\s*([AaPp][Mm])?$/);
    if (!m) return v;
    var h = Number(m[1]);
    if (h > 23) return v;
    var ap = m[4] ? m[4].toUpperCase() : (h >= 12 ? 'PM' : 'AM');
    var h12 = h % 12 || 12;
    return h12 + ':' + m[2] + (m[3] ? ':' + m[3] : '') + ' ' + ap;
  }

  /* Convert clock times inside a text string. Only unambiguous
     clock times: hour 13-23, hour 00, any HH:MM:SS, or a time
     already carrying am/pm (uppercased). Plain "10:30" with no
     seconds and hour 1-12 is left alone outside known time
     contexts (could be a duration/ratio) — see sweepContext. */
  var RE = /\b([01]?\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?(?:\s*([AaPp][Mm]))?\b/g;
  function convertText(s, force) {
    if (!s || s.indexOf(':') < 0) return s;
    return s.replace(RE, function (all, hh, mm, ss, ap) {
      var h = Number(hh);
      if (!ap && !ss && !force && h >= 1 && h <= 12) return all;
      var suffix = ap ? ap.toUpperCase() : (h >= 12 ? 'PM' : 'AM');
      return (h % 12 || 12) + ':' + mm + (ss ? ':' + ss : '') + ' ' + suffix;
    });
  }

  function fmtTime(v) {
    var d = new Date(v);
    if (isNaN(d)) return '-';
    return d.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true }).replace(/\b(am|pm)\b/i, function (x) { return x.toUpperCase(); });
  }
  function fmtDateTime(v) {
    var d = new Date(v);
    if (isNaN(d)) return '-';
    return d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).replace(/\b(am|pm)\b/i, function (x) { return x.toUpperCase(); });
  }

  var SKIP = 'SCRIPT,STYLE,TEXTAREA,INPUT,SELECT,OPTION,.exam-timer,#examTimerDisplay,#chExamTimer,.note-viewer,.video-wrap,video,iframe';
  /* Containers where a bare HH:MM is certainly a clock time:
     attendance / QR / fees / exam results / leaderboard / dashboard */
  var CTX = /att|qr|fee|exam|leader|dash|pay|receipt|slip|activity|report/i;

  function inContext(node) {
    var el = node.parentElement, hops = 0;
    while (el && hops < 6) {
      var idc = (el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '');
      if (CTX.test(idc)) return true;
      el = el.parentElement; hops++;
    }
    return false;
  }

  function sweep(root) {
    if (!root || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || n.nodeValue.indexOf(':') < 0) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || (p.closest && p.closest(SKIP))) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var out = convertText(node.nodeValue, inContext(node));
      if (out !== node.nodeValue) node.nodeValue = out;
    });
  }

  function install() {
    if (window.AEH) {
      AEH.fmtTime = fmtTime;
      AEH.fmtDateTime = fmtDateTime;
      AEH.t12 = function (t) { return time12(t) === t && !/^\d{1,2}:/.test(String(t || '')) ? '' : time12(t); };
      AEH.time12 = time12;
      AEH._v98 = true;
    }
    sweep(document.body);
    if (window.MutationObserver && document.body) {
      var pending = false;
      var obs = new MutationObserver(function () {
        if (pending) return;
        pending = true;
        setTimeout(function () { pending = false; sweep(document.body); }, 120);
      });
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  window.AEH_V98 = { time12: time12, convertText: convertText, fmtTime: fmtTime, fmtDateTime: fmtDateTime, sweep: sweep };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install);
  else install();
  /* AEH may be defined after this defer script on some loads */
  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    if (window.AEH && !AEH._v98) install();
    if ((window.AEH && AEH._v98) || tries > 40) clearInterval(iv);
  }, 250);
})();
