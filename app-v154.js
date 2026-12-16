/* AL AMEEN EDU HELP v154 candidate — Class VII next-12 batch C
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (batch B live as v145; check live, do not assume).
   Load AFTER app-v119.js and AFTER every earlier notes overlay.
   Only APPENDS 12 entries to the v119 notes array (dedupe by file)
   and forces one re-inject; modifies no existing code or note.
   Mapping: notes-manifest-vii-next12-c.json. Match = class VII +
   subject + anchored chapter-title regex, never position.
   Textbook Science Ch5-6 = app subject 'Life Science'. Mapping:
   8 exact, 4 bundle-only (Bengali/English textbook notes). */
(function(){'use strict';
var NEW=[["VII", "Bengali", "একুশের কবিতা", "একুশের কবিতা — আশরাফ সিদ্দিকী (Class VII Bengali)", "notes/class-vii-bengali-ch6-ekusher-kobita-note-view.html"], ["VII", "Bengali", "একুশের তাৎপর্য", "একুশের তাৎপর্য — আবুল ফজল (Class VII Bengali)", "notes/class-vii-bengali-ch7-ekusher-tatparya-note-view.html"], ["VII", "English", "^The Vagabond(?: —.*)?$", "The Vagabond — Robert Louis Stevenson (Class VII English, Blossoms Lesson 6)", "notes/class-vii-english-ch6-the-vagabond-note-view.html"], ["VII", "English", "^Mowgli's Brothers(?: —.*)?$", "Mowgli's Brothers — Rudyard Kipling (Class VII English, Blossoms Lesson 7)", "notes/class-vii-english-ch7-mowglis-brothers-note-view.html"], ["VII", "Mathematics", "^Algebraic Operations$|বীজগাণিতিক প্রক্রিয়া", "বীজগাণিতিক প্রক্রিয়া (Algebraic Operations) — Class VII Mathematics", "notes/class-vii-mathematics-ch6-algebraic-operations-note-view.html"], ["VII", "Mathematics", "^Construction of Specific Angles with Compass$|নির্দিষ্ট কোণ অঙ্কন", "কম্পাসের সাহায্যে নির্দিষ্ট কোণ অঙ্কন (Construction of Specific Angles) — Class VII Mathematics", "notes/class-vii-mathematics-ch7-construction-specific-angles-note-view.html"], ["VII", "Life Science", "^Morphological Diversity and Functions of Living Components of Environment$|সজীব উপাদানের গঠনগত বৈচিত্র্য", "পরিবেশের সজীব উপাদানের গঠনগত বৈচিত্র্য ও কার্যগত প্রক্রিয়া — Class VII Science Detailed Note", "notes/class-vii-science-ch5-living-components-diversity-note-view.html"], ["VII", "Life Science", "^Environment and Public Health$|পরিবেশ ও জনস্বাস্থ্য", "পরিবেশ ও জনস্বাস্থ্য (Environment and Public Health) — Class VII Science Detailed Note", "notes/class-vii-science-ch6-environment-public-health-note-view.html"], ["VII", "History", "^The Mughal Empire$|মুঘল সাম্রাজ্য", "মুঘল সাম্রাজ্য (The Mughal Empire) — Class VII History Detailed Note", "notes/class-vii-history-ch5-mughal-empire-note-view.html"], ["VII", "History", "^Cities, Merchants and Trade$|নগর, বণিক ও বাণিজ্য", "নগর, বণিক ও বাণিজ্য (Cities, Merchants and Trade) — Class VII History Detailed Note", "notes/class-vii-history-ch6-cities-merchants-trade-note-view.html"], ["VII", "Geography", "^River$|^নদী(?: \\(.*\\))? —", "নদী (River) — Class VII Geography Detailed Note", "notes/class-vii-geography-ch5-river-note-view.html"], ["VII", "Geography", "^Rock and Soil$|শিলা ও মাটি", "শিলা ও মাটি (Rock and Soil) — Class VII Geography Detailed Note", "notes/class-vii-geography-ch6-rock-soil-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V154={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V154&&window.console)
   console.warn('v154 notes: app-v119.js not found; Class VII next-12 C notes not embedded. Load after v119.');}},100);}
})();
