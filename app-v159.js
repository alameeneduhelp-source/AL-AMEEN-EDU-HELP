/* AL AMEEN EDU HELP v159 candidate — Class VII next-12 batch D
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (batch C merged as v154; check live, do not assume).
   Load AFTER app-v119.js and AFTER every earlier notes overlay.
   Only APPENDS 12 entries to the v119 notes array (dedupe by file)
   and forces one re-inject; modifies no existing code or note.
   Mapping: notes-manifest-vii-next12-d.json. Match = class VII +
   subject + anchored chapter-title regex, never position.
   Textbook Science Ch7-8 = app subject 'Life Science'. Mapping:
   8 exact, 4 bundle-only (Bengali/English textbook notes). */
(function(){'use strict';
var NEW=[["VII", "Bengali", "^নানান দেশে নানান ভাষা(?: —.*)?$", "নানান দেশে নানান ভাষা — রামনিধি গুপ্ত (Class VII Bengali)", "notes/class-vii-bengali-ch8-nanan-deshe-nanan-bhasha-note-view.html"], ["VII", "Bengali", "^আত্মকথা(?: —.*)?$", "আত্মকথা — রামকিঙ্কর বেইজ (Class VII Bengali)", "notes/class-vii-bengali-ch9-atmakatha-note-view.html"], ["VII", "English", "^The Story of Proserpine(?: —.*)?$", "The Story of Proserpine — Roman Mythology (Class VII English, Blossoms Lesson 8)", "notes/class-vii-english-ch8-the-story-of-proserpine-note-view.html"], ["VII", "English", "^J\\.C\\. Bose(?::.*)?$", "J.C. Bose: A Beautiful Mind (Class VII English, Blossoms Lesson 9)", "notes/class-vii-english-ch9-jc-bose-note-view.html"], ["VII", "Mathematics", "^Construction of Triangles$|ত্রিভুজ অঙ্কন", "ত্রিভুজ অঙ্কন (Construction of Triangles) — Class VII Mathematics", "notes/class-vii-mathematics-ch8-construction-of-triangles-note-view.html"], ["VII", "Mathematics", "^Concept of Congruence$|সর্বসমতার ধারণা", "সর্বসমতার ধারণা (Concept of Congruence) — Class VII Mathematics", "notes/class-vii-mathematics-ch9-concept-of-congruence-note-view.html"], ["VII", "Life Science", "^Human Food$|মানুষের খাদ্য", "মানুষের খাদ্য (Human Food) — Class VII Science Detailed Note", "notes/class-vii-science-ch7-human-food-note-view.html"], ["VII", "Life Science", "^Crisis of Environment, Plants and Conservation$|পরিবেশের সংকট", "পরিবেশের সংকট, উদ্ভিদ ও সংরক্ষণ (Crisis of Environment, Plants and Conservation) — Class VII Science Detailed Note", "notes/class-vii-science-ch8-environment-crisis-conservation-note-view.html"], ["VII", "History", "^Lifestyle and Culture: Sultanate and Mughal Period$|জীবনযাত্রা ও সংস্কৃতি", "জীবনযাত্রা ও সংস্কৃতি: সুলতানি ও মুঘল যুগ (Lifestyle and Culture) — Class VII History Detailed Note", "notes/class-vii-history-ch7-lifestyle-culture-sultanate-mughal-note-view.html"], ["VII", "History", "^Crisis of the Mughal Empire$|মুঘল সাম্রাজ্যের সংকট", "মুঘল সাম্রাজ্যের সংকট (Crisis of the Mughal Empire) — Class VII History Detailed Note", "notes/class-vii-history-ch8-crisis-mughal-empire-note-view.html"], ["VII", "Geography", "^Water Pollution$|জলদূষণ", "জলদূষণ (Water Pollution) — Class VII Geography Detailed Note", "notes/class-vii-geography-ch7-water-pollution-note-view.html"], ["VII", "Geography", "^Soil Pollution$|মৃত্তিকা দূষণ", "মৃত্তিকা দূষণ (Soil Pollution) — Class VII Geography Detailed Note", "notes/class-vii-geography-ch8-soil-pollution-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V159={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V159&&window.console)
   console.warn('v159 notes: app-v119.js not found; Class VII next-12 D notes not embedded. Load after v119.');}},100);}
})();
