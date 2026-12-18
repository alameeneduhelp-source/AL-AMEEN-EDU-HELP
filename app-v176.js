/* AL AMEEN EDU HELP v176 — IX Bengali ch1,5-8 videos + Father's Help
   pausefix ID (2026-12-18). Load after app-v172.js (v173 was ID-card
   CSS only). Own-channel uploads only. Titles match strict note
   regexes (v151/v157) so each note stays on its own chapter.
   v148 mapping / v170 exam fix untouched: IX Bengali literature
   chapters show exam "coming soon", no cross-chapter questions. */
(function () {
  'use strict';
  var CHAPTERS = [
    {t:'কলিঙ্গদেশে ঝড়-বৃষ্টি — মুকুন্দ চক্রবর্তী (সাহিত্য সঞ্চয়ন ১)',videoId:'kcOfAmKcAvs',
     n:['কলিঙ্গদেশে ঈশান কোণে কালো মেঘ জমে ভয়ংকর ঝড়-বৃষ্টি শুরু হয়।','চার মেঘ ও অষ্ট গজরাজের বর্ষণে প্রজাদের দুর্দশা চরমে ওঠে, নদীতে বন্যা আসে।','জৈমিনি মুনির প্রার্থনার পর সাত দিনের বৃষ্টি থামে ও আকাশ পরিষ্কার হয়।','মূলভাব: প্রকৃতির রুদ্ররূপের সামনে মানুষের অসহায়তা ও মুক্তির আকাঙ্ক্ষা।'],
     topics:['কবি পরিচিতি ও উৎস','ঈশান মেঘ ও ঝড়ের সূচনা','প্রজাদের দুর্দশা ও বন্যা','জৈমিনির প্রার্থনা, মূলভাব ও নামকরণ']},
    {t:'দাম — নারায়ণ গঙ্গোপাধ্যায় (সাহিত্য সঞ্চয়ন ৫)',videoId:'j1ck_Er_F40',
     n:['শৈশবে শিল্পীর আঁকা ছবির দাম নিয়ে গল্পের সূচনা।','সময় ও অভিজ্ঞতার সঙ্গে মানুষের মূল্যবোধ বদলে যায়।','অর্থের দাম আর হৃদয়ের দামের তফাতই গল্পের প্রাণ।','মূলভাব: সত্যিকারের মূল্য টাকায় মাপা যায় না।'],
     topics:['লেখক পরিচিতি','শৈশবের ঘটনা','মূল্যবোধের পরিবর্তন','মূলভাব ও নামকরণ']},
    {t:'নব নব সৃষ্টি — সৈয়দ মুজতবা আলী (সাহিত্য সঞ্চয়ন ৬)',videoId:'HQJkxPiSZ08',
     n:['ভাষা ও সাহিত্য প্রতিনিয়ত নতুন সৃষ্টির মধ্য দিয়ে এগিয়ে চলে।','অন্য ভাষা থেকে শব্দ গ্রহণ ভাষাকে সমৃদ্ধ করে, দুর্বল করে না।','নিজের ভাষার প্রতি ভালোবাসা ও আত্মনির্ভরতার কথা বলা হয়েছে।','মূলভাব: সৃষ্টিশীলতাই ভাষা ও সংস্কৃতির প্রাণ।'],
     topics:['লেখক পরিচিতি ও উৎস','ভাষার নতুন সৃষ্টি','শব্দ গ্রহণ ও সমৃদ্ধি','মূলভাব']},
    {t:'নূতন জীবন — হিরণ্ময়ী দেবী (সাহিত্য সঞ্চয়ন ৭)',videoId:'qR0oFMkyIlg',
     n:['নতুন জীবনের আশা ও সংগ্রামের কথা কবিতায় ফুটে উঠেছে।','দুঃখ-কষ্ট পেরিয়ে এগিয়ে চলার প্রেরণা এখানে প্রধান।','প্রকৃতির নবজাগরণের সঙ্গে মানুষের জীবনের মিল দেখানো হয়েছে।','মূলভাব: আশা ও অধ্যবসায়েই নতুন জীবন গড়ে ওঠে।'],
     topics:['কবি পরিচিতি','নতুন জীবনের আকাঙ্ক্ষা','সংগ্রাম ও প্রেরণা','মূলভাব ও নামকরণ']},
    {t:'এই জীবন — সুনীল গঙ্গোপাধ্যায় (সাহিত্য সঞ্চয়ন ৮)',videoId:'E_NuAStude0',
     n:['জীবনের নানা রূপ, আনন্দ ও বেদনার ছবি কবিতায় ধরা পড়েছে।','সাধারণ জীবনের মধ্যেই অসাধারণের সন্ধান করেছেন কবি।','জীবনকে ভালোবেসে বাঁচার আহ্বানই কবিতার সুর।','মূলভাব: জীবনের প্রতিটি মুহূর্তই মূল্যবান।'],
     topics:['কবি পরিচিতি','জীবনের ছবি','আনন্দ-বেদনার মিলন','মূলভাব ও নামকরণ']}
  ];
  var FATHER_NEW='dSEwSacc_1c', FATHER_OLD='xswKaPi7Sz4';
  function apply(){
    var a=window.AEH;
    if(!a||typeof a.chapterLibraryData!=='function')return false;
    var data=a.chapterLibraryData();
    if(!data||!data.IX||!Array.isArray(data.IX.Bengali))return false;
    var list=data.IX.Bengali, added=0;
    CHAPTERS.forEach(function(ch){
      var found=null;
      for(var i=0;i<list.length;i++) if(list[i]&&list[i].t===ch.t){found=list[i];break;}
      if(found) found.videoId=ch.videoId;
      else {list.push({t:ch.t,videoId:ch.videoId,n:ch.n.slice(),topics:ch.topics.slice()});added++;}
    });
    var father=0;
    if(data.X&&Array.isArray(data.X.English)){
      data.X.English.forEach(function(c){
        if(c&&(/Father/i.test(c.t||'')||c.videoId===FATHER_OLD)){
          c.videoId=FATHER_NEW; c.embedOnly=true; father++;
        }
      });
    }
    window.AEH_V176={chapters:CHAPTERS.map(function(c){return{t:c.t,videoId:c.videoId};}),
      added:added,totalIxBengali:list.length,fatherPatched:father,fatherVideoId:FATHER_NEW};
    return true;
  }
  if(!apply()){
    var tries=0,t=setInterval(function(){
      if(apply()||++tries>80){clearInterval(t);
        if(!window.AEH_V176&&window.console)console.warn('v176: AEH chapter data not found.');}
    },100);
  }
})();
