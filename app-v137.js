/* AL AMEEN EDU HELP v137 candidate — Class VIII next-12
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (local overlays already exist up to v136; do not assume v137).
   Load AFTER app-v119.js (83 notes) and AFTER every earlier notes
   overlay (24-note v131/v133, Math 21-26 v134, IX next-12
   v135/v136) if present. Only APPENDS 12 entries to the v119 notes
   array (dedupe by file path) and forces one re-inject; modifies no
   existing code, card design, or note. Mapping:
   notes-manifest-viii-next12.json (renamed
   notes-manifest-v137.json on generation). Match = class
   VIII + subject + anchored chapter-title regex, never position.
   Textbook Science = app subject 'Physical Science'. All 12 are
   exact app-chapter matches; bundle fallback: v119 'All Detailed
   Notes' button per class+subject lists every appended note, so
   none is unreachable even if a live chapter title was renamed.
   Note: 'Element, Compound and Chemical Reaction' will show two
   detailed-note buttons (v119 পদার্থের প্রকৃতি + this Ch2 note). */
(function(){'use strict';
var NEW=[["VIII", "Physical Science", "^Element, Compound and Chemical Reaction$|মৌল, যৌগ ও রাসায়নিক বিক্রিয়া", "মৌল, যৌগ ও রাসায়নিক বিক্রিয়া — Class VIII Science Detailed Note", "notes/class-viii-science-ch2-moulo-jougo-rasayonik-bikriya-detailed-note-view.html"], ["VIII", "Physical Science", "^Know About Some Common Gases$|কয়েকটি সাধারণ গ্যাসের পরিচিতি", "কয়েকটি সাধারণ গ্যাসের পরিচিতি — Class VIII Science Detailed Note", "notes/class-viii-science-ch3-sadharon-gas-detailed-note-view.html"], ["VIII", "Physical Science", "^Occurrence of Carbon and its Compounds in Nature$|প্রকৃতিতে ও জীবজগতে কার্বন যৌগের অবস্থান", "প্রকৃতিতে ও জীবজগতে কার্বন যৌগের অবস্থান — Class VIII Science Detailed Note", "notes/class-viii-science-ch4-carbon-jougo-detailed-note-view.html"], ["VIII", "Mathematics", "^Multiplication and Division of Polynomials$|বহুপদী সংখ্যামালার গুণ ও ভাগ", "বহুপদী সংখ্যামালার গুণ ও ভাগ — Class VIII Mathematics Detailed Note", "notes/class-viii-mathematics-ch4-bohupodi-gun-bhag-detailed-note-view.html"], ["VIII", "Mathematics", "^Determination of Cube$|ঘনফল নির্ণয়", "ঘনফল নির্ণয় — Class VIII Mathematics Detailed Note", "notes/class-viii-mathematics-ch5-ghanafal-detailed-note-view.html"], ["VIII", "Mathematics", "^Complementary, Supplementary and Adjacent Angles$|পূরক, সম্পূরক ও সন্নিহিত কোণ", "পূরক, সম্পূরক ও সন্নিহিত কোণ — Class VIII Mathematics Detailed Note", "notes/class-viii-mathematics-ch6-purak-sampurak-sannihita-kon-detailed-note-view.html"], ["VIII", "Mathematics", "^Concept of Vertically Opposite Angles$|বিপ্রতীপ কোণের ধারণা", "বিপ্রতীপ কোণের ধারণা — Class VIII Mathematics Detailed Note", "notes/class-viii-mathematics-ch7-biprotip-kon-detailed-note-view.html"], ["VIII", "History", "^Establishment of Colonial Authority$|ঔপনিবেশিক কর্তৃত্ব প্রতিষ্ঠা", "ঔপনিবেশিক কর্তৃত্ব প্রতিষ্ঠা — Class VIII History Detailed Note", "notes/class-viii-history-ch3-ouponibeshik-kartitwa-detailed-note-view.html"], ["VIII", "History", "^Character of the Colonial Economy$|ঔপনিবেশিক অর্থনীতির চরিত্র", "ঔপনিবেশিক অর্থনীতির চরিত্র — Class VIII History Detailed Note", "notes/class-viii-history-ch4-ouponibeshik-orthoniti-detailed-note-view.html"], ["VIII", "History", "^Reaction to Colonial Rule: Cooperation and Rebellion$|ঔপনিবেশিক শাসনের প্রতিক্রিয়া", "ঔপনিবেশিক শাসনের প্রতিক্রিয়া: সহযোগিতা ও বিদ্রোহ — Class VIII History Detailed Note", "notes/class-viii-history-ch5-sahojogita-o-bidroho-detailed-note-view.html"], ["VIII", "Geography", "^Rocks$|শিলা", "শিলা — Class VIII Geography Detailed Note", "notes/class-viii-geography-ch3-shila-detailed-note-view.html"], ["VIII", "Geography", "^Pressure Belts and Winds$|চাপবলয় ও বায়ুপ্রবাহ", "চাপবলয় ও বায়ুপ্রবাহ — Class VIII Geography Detailed Note", "notes/class-viii-geography-ch4-chapboloy-bayuprobaho-detailed-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V137={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V137&&window.console)
   console.warn('v137 notes: app-v119.js not found; Class VIII next-12 notes not embedded. Load after v119.');}},100);}
})();
