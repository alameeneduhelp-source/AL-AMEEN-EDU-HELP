/* AL AMEEN EDU HELP v140 candidate — Class V next-12
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (local overlays already exist up to v139; do not assume v140).
   Load AFTER app-v119.js (83 notes) and AFTER every earlier notes
   overlay if present. Only APPENDS 12 entries to the v119 notes
   array (dedupe by file path) and forces one re-inject; modifies no
   existing code, card design, or note.
   Mapping: notes-manifest-v-next12.json (renamed
   notes-manifest-v140.json on generation). Match = class V
   + subject + anchored chapter-title regex, never position.
   Mapping: 6 exact, 6 bundle-only (Bengali পাতাবাহার ১-৩ and English
   Butterfly Revision/Lesson 1/Lesson 2; they open from subject
   'All Detailed Notes' bundle and match own title automatically
   once matching chapters are inserted).
   Mathematics পাঠ ২-৪ topic-match the first three app Mathematics
   chapters (app chapters 2-3 are broader than the textbook পাঠ).
   EVS আমাদের পরিবেশ ১-৩ map to app subject Science exact chapters. */
(function(){'use strict';
var NEW=[["V", "Bengali", "গল্পবুড়ো", "গল্পবুড়ো — সুনির্মল বসু (Class V Bengali)", "notes/class-v-bengali-ch1-golpoburo-note-view.html"], ["V", "Bengali", "বুনো হাঁস", "বুনো হাঁস — লীলা মজুমদার (Class V Bengali)", "notes/class-v-bengali-ch2-buno-hans-note-view.html"], ["V", "Bengali", "দারোগাবাবু এবং হাবু", "দারোগাবাবু এবং হাবু — ভবানীপ্রসাদ মজুমদার (Class V Bengali)", "notes/class-v-bengali-ch3-darogababu-habu-note-view.html"], ["V", "English", "^Revision Lesson(?: —.*)?$", "Revision Lesson — Class V English (Butterfly)", "notes/class-v-english-revision-lesson-note-view.html"], ["V", "English", "^India: Superpower in Cricket(?: —.*)?$", "India: Superpower in Cricket — Class V English (Butterfly Lesson 1)", "notes/class-v-english-lesson1-india-superpower-in-cricket-note-view.html"], ["V", "English", "^A Feat on Feet(?: —.*)?$", "A Feat on Feet — Class V English (Butterfly Lesson 2)", "notes/class-v-english-lesson2-a-feat-on-feet-note-view.html"], ["V", "Mathematics", "^Large Numbers and Place Value$|সহজে গ্রামের জনসংখ্যা গুনি", "সহজে গ্রামের জনসংখ্যা গুনি (Large Numbers) — Class V Mathematics", "notes/class-v-mathematics-ch2-gramer-jonosankhya-note-view.html"], ["V", "Mathematics", "^Addition, Subtraction, Multiplication and Division$|কার্ড দিয়ে সহজে হিসাব করি", "কার্ড দিয়ে সহজে হিসাব করি (Addition and Subtraction) — Class V Mathematics", "notes/class-v-mathematics-ch3-card-diye-hisab-note-view.html"], ["V", "Mathematics", "^Factors, Multiples, HCF and LCM$|সবথেকে বেশি কতজনের মধ্যে সমান ভাগ", "সবথেকে বেশি কতজনের মধ্যে সমান ভাগ করতে পারি (গ.সা.গু. / HCF) — Class V Mathematics", "notes/class-v-mathematics-ch4-soman-bhag-gosagu-note-view.html"], ["V", "Science", "^Human Body$|মানবদেহ", "মানবদেহ (Human Body) — Class V EVS Detailed Note", "notes/class-v-evs-ch1-manabdeha-note-view.html"], ["V", "Science", "^Physical Environment: Soil, Water and Biodiversity$|ভৌত পরিবেশ", "ভৌত পরিবেশ (মাটি, জল, জীববৈচিত্র্য) — Class V EVS Detailed Note", "notes/class-v-evs-ch2-bhouto-paribesh-note-view.html"], ["V", "Science", "^General Introduction to West Bengal$|পশ্চিমবঙ্গের সাধারণ পরিচিতি", "পশ্চিমবঙ্গের সাধারণ পরিচিতি (General Introduction to West Bengal) — Class V EVS Detailed Note", "notes/class-v-evs-ch3-paschimbanga-porichiti-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V140={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V140&&window.console)
   console.warn('v140 notes: app-v119.js not found; Class V next-12 notes not embedded. Load after v119.');}},100);}
})();
