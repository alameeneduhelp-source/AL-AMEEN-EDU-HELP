/* AL AMEEN EDU HELP v171 — Class IX Bengali Sahitya Sanchayan ch2-4
   video embed (2026-12-18). Load LAST, after app-v170.js (exam fix).
   Inserts exactly three chapters into Class IX + Bengali only:
     ch2 ইলিয়াস            -> -XUfpQmvkQA
     ch3 ধীবর-বৃত্তান্ত    -> fnnqFhr4abU
     ch4 সাত ভাই চম্পা     -> _x5hqsKcYMc
   (own-channel Al Ameen Edu Help uploads). Titles match the existing
   strict note regexes (app-v151.js / app-v157.js), so each chapter's
   own Detailed Note button appears on its own chapter only.
   No other class/subject/chapter is touched; exam mapping (v148,
   title-keyed) and exam fix (v170) are untouched — these chapters
   show exam "coming soon" with own-topic discussion, no leakage. */
(function () {
  'use strict';
  var CHAPTERS = [
    {
      t: 'ইলিয়াস — লিও তলস্তয় (সাহিত্য সঞ্চয়ন ২)',
      videoId: '-XUfpQmvkQA',
      n: [
        'গরিব কৃষক ইলিয়াস পঁয়ত্রিশ বছর অক্লান্ত পরিশ্রম করে বিপুল ধনী হন।',
        'পারিবারিক কলহ ও নানা দুর্ঘটনায় সত্তর বছর বয়সে তিনি সব হারিয়ে মহম্মদ শাহের বাড়িতে শ্রমিক হন।',
        'অতিথিদের সামনে ইলিয়াস ও তাঁর স্ত্রী শাম-শেমাগি বোঝেন, আসল সুখ ধনসম্পদে নয় — মনের শান্তি ও তৃপ্তিতে।',
        'মূলভাব: সম্পদ মানুষকে সুখ দেয় না; পরিশ্রম, সন্তুষ্টি ও শান্তিই প্রকৃত সুখ।'
      ],
      topics: ['ইলিয়াসের উত্থান: দারিদ্র্য থেকে সমৃদ্ধি', 'কলহ, ক্ষয় ও মহম্মদ শাহের আশ্রয়', 'শাম-শেমাগির উপলব্ধি', 'চরিত্র ও মূলভাব']
    },
    {
      t: 'ধীবর-বৃত্তান্ত — কালিদাস (সাহিত্য সঞ্চয়ন ৩)',
      videoId: 'fnnqFhr4abU',
      n: [
        'কালিদাসের নাটকের এই অংশে সাধারণ ধীবরের হাতে রাজার নাম-লেখা আংটি পাওয়া যায়।',
        'আংটির জন্য ধীবর চোরের অপবাদে রক্ষীদের হাতে ধরা পড়ে এবং আত্মপক্ষ সমর্থন করে।',
        'আংটি দেখে রাজা দুষ্মন্তের হারানো স্মৃতি ফিরে আসে; অভিশাপের শর্ত পূর্ণ হয়।',
        'হাস্যরসের আড়ালে সাধারণ মানুষের মর্যাদা ও সত্যের জয়ের কথা বলা হয়েছে।'
      ],
      topics: ['উৎস ও অভিশাপের শর্ত', 'আংটি হারানো ও ধীবরের হাতে পাওয়া', 'ধীবরের আত্মপক্ষ সমর্থন ও রক্ষীদের আচরণ', 'রাজার স্মৃতি ফেরা ও নামকরণ']
    },
    {
      t: 'সাত ভাই চম্পা — বিষ্ণু দে (সাহিত্য সঞ্চয়ন ৪)',
      videoId: '_x5hqsKcYMc',
      n: [
        'রূপকথার সাত ভাই চম্পা ও পারুল বোনের গল্পকে বিষ্ণু দে দেশজাগরণের কবিতায় পরিণত করেছেন।',
        'ঘুমন্ত চম্পা ফুল যেন বন্দি দেশের প্রাণ; পারুলের ডাক সেই ঘুম ভাঙানোর আহ্বান।',
        'অতীতের গৌরব (অতীশ দীপঙ্কর, সিংহল বিজয়) ও বর্তমানের অবক্ষয়ের টানাপোড়েন কবিতার প্রাণ।',
        'রূপকের অর্থ ধরতে পারলেই কবিতার মূলভাব ও নামকরণের তাৎপর্য পরিষ্কার হয়।'
      ],
      topics: ['রূপকথার পটভূমি ও রূপকের অর্থ', 'চম্পা ও পারুল: বন্দি দেশ ও জাগরণের ডাক', 'অতীত গৌরব বনাম বর্তমান অবক্ষয়', 'মূলভাব ও নামকরণ']
    }
  ];

  function apply() {
    var a = window.AEH;
    if (!a || typeof a.chapterLibraryData !== 'function') return false;
    var data = a.chapterLibraryData();
    if (!data || !data.IX || !Array.isArray(data.IX.Bengali)) return false;
    var list = data.IX.Bengali;
    var added = 0;
    CHAPTERS.forEach(function (ch) {
      var found = null;
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].t === ch.t) { found = list[i]; break; }
      }
      if (found) {
        found.videoId = ch.videoId; /* exact chapter only */
      } else {
        list.push({ t: ch.t, videoId: ch.videoId, n: ch.n.slice(), topics: ch.topics.slice() });
        added++;
      }
    });

    /* Chapter order (mirrors v128 for Class X): Sahitya Sanchayan
       chapters first in textbook order, then grammar/writing.
       Exact Class IX + Bengali only; every other list untouched. */
    if (!a.__v171Order && typeof a.clibChapters === 'function') {
      a.__v171Order = true;
      var orig = a.clibChapters;
      a.clibChapters = function (cls, subject) {
        var out = orig.call(this, cls, subject);
        if (cls !== 'IX' || subject !== 'Bengali' || !Array.isArray(out)) return out;
        var bnNum = function (s) {
          return parseInt(String(s).replace(/[০-৯]/g, function (c) {
            return '০১২৩৪৫৬৭৮৯'.indexOf(c);
          }), 10);
        };
        var litNum = function (c) {
          var m = String((c && c.t) || '').match(/সাহিত্য সঞ্চয়ন ([০-৯]+)/);
          return m ? bnNum(m[1]) : null;
        };
        var lit = out.filter(function (c) { return litNum(c) !== null; })
                     .sort(function (x, y) { return litNum(x) - litNum(y); });
        var rest = out.filter(function (c) { return litNum(c) === null; });
        return lit.concat(rest);
      };
    }

    window.AEH_IX_BENGALI_V171 = {
      chapters: CHAPTERS.map(function (c) { return { t: c.t, videoId: c.videoId }; }),
      added: added,
      totalIxBengali: list.length
    };
    return true;
  }

  if (!apply()) {
    var tries = 0;
    var t = setInterval(function () {
      if (apply() || ++tries > 80) {
        clearInterval(t);
        if (!window.AEH_IX_BENGALI_V171 && window.console)
          console.warn('v171: AEH chapter data not found; IX Bengali ch2-4 videos not embedded.');
      }
    }, 100);
  }
})();
