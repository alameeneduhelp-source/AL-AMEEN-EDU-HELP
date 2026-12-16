/* AL AMEEN EDU HELP v147 candidate — Class V next-12 B detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (local overlays already exist up to v143 at prep; do not assume next).
   Load AFTER app-v119.js (83 notes) and AFTER every earlier notes
   overlay if present. Only APPENDS 12 entries to the v119 notes
   array (dedupe by file path) and forces one re-inject; modifies no
   existing code, card design, or note.
   Mapping: notes-manifest-v-next12-b.json (renamed
   notes-manifest-v147.json on generation). Match = class V
   + subject + anchored chapter-title regex, never position.
   Mapping: 6 exact, 6 bundle-only (Bengali পাতাবাহার ১-৩ and English
   Butterfly Revision/Lesson 1/Lesson 2; they open from subject
   'All Detailed Notes' bundle and match own title automatically
   once matching chapters are inserted).
   Mathematics পাঠ ২-৪ topic-match the first three app Mathematics
   chapters (app chapters 2-3 are broader than the textbook পাঠ).
   EVS আমাদের পরিবেশ ১-৩ map to app subject Science exact chapters. */
(function(){'use strict';
var NEW=[["V", "Bengali", "এতোয়া মুন্ডার কাহিনি", "এতোয়া মুন্ডার কাহিনি — মহাশ্বেতা দেবী (Class V Bengali)", "notes/class-v-bengali-ch4-etowa-mundar-kahini-note-view.html"], ["V", "Bengali", "পাখির কাছে, ফুলের কাছে", "পাখির কাছে, ফুলের কাছে — আল মাহমুদ (Class V Bengali)", "notes/class-v-bengali-ch5-pakhir-kache-phuler-kache-note-view.html"], ["V", "Bengali", "বিমলার অভিমান", "বিমলার অভিমান — নবকৃষ্ণ ভট্টাচার্য (Class V Bengali)", "notes/class-v-bengali-ch6-bimalar-abhiman-note-view.html"], ["V", "English", "^Phulmani's India(?: —.*)?$", "Phulmani's India — Class V English (Butterfly Lesson 3)", "notes/class-v-english-lesson3-phulmanis-india-note-view.html"], ["V", "English", "^Memory in Marble(?: —.*)?$", "Memory in Marble — Class V English (Butterfly Lesson 4)", "notes/class-v-english-lesson4-memory-in-marble-note-view.html"], ["V", "English", "^My School Days(?: —.*)?$", "My School Days — Class V English (Butterfly Lesson 5)", "notes/class-v-english-lesson5-my-school-days-note-view.html"], ["V", "Mathematics", "^Factors, Multiples, HCF and LCM$|মিষ্টিমুখ হোক", "মিষ্টিমুখ হোক (ল.সা.গু. / LCM) — Class V Mathematics", "notes/class-v-mathematics-ch5-mishtimukh-hok-losagu-note-view.html"], ["V", "Mathematics", "^Large Numbers and Place Value$|সহজে বড়ো সংখ্যার হিসাব করি", "সহজে বড়ো সংখ্যার হিসাব করি (Large Numbers) — Class V Mathematics", "notes/class-v-mathematics-ch6-boro-sankhyar-hisab-note-view.html"], ["V", "Mathematics", "^Fractions$|সমান ভাগে ভাগ করে নিই", "একটা গোটা জিনিসকে সমান ভাগে ভাগ করে নিই (ভগ্নাংশ / Fractions) — Class V Mathematics", "notes/class-v-mathematics-ch7-soman-bhag-bhagnangsha-note-view.html"], ["V", "Science", "^Environment and Resources$|পরিবেশ ও সম্পদ", "পরিবেশ ও সম্পদ (Environment and Resources) — Class V EVS Detailed Note", "notes/class-v-evs-ch4-paribesh-o-sampad-note-view.html"], ["V", "Science", "^Environment and Production: Agriculture and Fishery$|পরিবেশ ও উৎপাদন", "পরিবেশ ও উৎপাদন (Environment and Production) — Class V EVS Detailed Note", "notes/class-v-evs-ch5-paribesh-o-utpadan-note-view.html"], ["V", "Science", "^Environment and Forests$|পরিবেশ ও বনভূমি", "পরিবেশ ও বনভূমি (Environment and Forests) — Class V EVS Detailed Note", "notes/class-v-evs-ch6-paribesh-o-bonobhumi-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V147={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V147&&window.console)
   console.warn('v147 notes: app-v119.js not found; Class V next-12 B notes not embedded. Load after v119.');}},100);}
})();
