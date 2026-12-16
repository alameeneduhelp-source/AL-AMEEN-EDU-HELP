/* AL AMEEN EDU HELP v138 candidate — Class VII next-12
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (local overlays already exist up to v137; do not assume v138).
   Load AFTER app-v119.js (83 notes) and AFTER every earlier notes
   overlay (24-note v131/v133, Math 21-26 v134, IX next-12
   v135/v136, VIII next-12 v137) if present. Only APPENDS 12 entries
   to the v119 notes array (dedupe by file path) and forces one
   re-inject; modifies no existing code, card design, or note.
   Mapping: notes-manifest-vii-next12.json (renamed
   notes-manifest-v138.json on generation). Match = class
   VII + subject + anchored chapter-title regex, never position.
   Textbook Science = app subject 'Physical Science'. Mapping:
   7 exact, 1 split-parent (ভৌত পরিবেশ on all five Physical
   Environment subchapters), 4 bundle-only (Bengali/English
   textbook notes; app has no such chapters yet, so they open from
   the subject 'All Detailed Notes' bundle and match their own
   title automatically once those chapters are inserted). */
(function(){'use strict';
var NEW=[["VII", "Bengali", "মম চিত্তে নিতি নৃত্যে", "মম চিত্তে নিতি নৃত্যে — রবীন্দ্রনাথ ঠাকুর (Class VII Bengali)", "notes/class-vii-bengali-ch2-momo-chitte-niti-nritye-note-view.html"], ["VII", "Bengali", "পাগলা গণেশ", "পাগলা গণেশ — শীর্ষেন্দু মুখোপাধ্যায় (Class VII Bengali)", "notes/class-vii-bengali-ch3-pagla-ganesh-note-view.html"], ["VII", "English", "^The Riddle(?: —.*)?$", "The Riddle — Class VII English (Blossoms Lesson 2)", "notes/class-vii-english-ch2-the-riddle-note-view.html"], ["VII", "English", "^We are Seven(?: —.*)?$", "We are Seven — William Wordsworth (Class VII English, Blossoms Lesson 3)", "notes/class-vii-english-ch3-we-are-seven-note-view.html"], ["VII", "Mathematics", "^Ratio$|অনুপাত \\(Ratio\\)", "অনুপাত (Ratio) — Class VII Mathematics", "notes/class-vii-mathematics-ch2-ratio-anupat-note-view.html"], ["VII", "Mathematics", "^Proportion$|সমানুপাত \\(Proportion\\)", "সমানুপাত (Proportion) — Class VII Mathematics", "notes/class-vii-mathematics-ch3-proportion-samanupat-note-view.html"], ["VII", "Physical Science", "^Physical Environment: (Heat|Light|Electricity|Magnet|Use of Environment-Friendly Energy)$|ভৌত পরিবেশ", "ভৌত পরিবেশ (Physical Environment) — Class VII Science Detailed Note", "notes/class-vii-science-ch1-bhouto-poribesh-note-view.html"], ["VII", "Physical Science", "^Time and Motion$|সময় ও গতি", "সময় ও গতি (Time and Motion) — Class VII Science Detailed Note", "notes/class-vii-science-ch2-somoy-o-goti-note-view.html"], ["VII", "History", "^Concept of History$|ইতিহাসের ধারণা", "ইতিহাসের ধারণা — Class VII History Detailed Note", "notes/class-vii-history-ch1-itihaser-dharana-note-view.html"], ["VII", "History", "^Indian Political History: 7th-12th Century$|ভারতের রাজনৈতিক ইতিহাস", "ভারতের রাজনৈতিক ইতিহাস: সপ্তম–দ্বাদশ শতক — Class VII History Detailed Note", "notes/class-vii-history-ch2-bharater-rajnaitik-itihas-7-12-note-view.html"], ["VII", "Geography", "^Earth's Revolution$|পৃথিবীর পরিক্রমণ", "পৃথিবীর পরিক্রমণ — Class VII Geography Detailed Note", "notes/class-vii-geography-ch1-prithibir-porikraman-note-view.html"], ["VII", "Geography", "^Location of a Place on the Earth's Surface$|ভূপৃষ্ঠে কোনো স্থানের অবস্থান নির্ণয়", "ভূপৃষ্ঠে কোনো স্থানের অবস্থান নির্ণয় — Class VII Geography Detailed Note", "notes/class-vii-geography-ch2-obosthan-nirnoy-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V138={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V138&&window.console)
   console.warn('v138 notes: app-v119.js not found; Class VII next-12 notes not embedded. Load after v119.');}},100);}
})();
