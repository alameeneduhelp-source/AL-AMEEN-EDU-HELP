/* AL AMEEN EDU HELP v142 candidate — Class IX next-12 batch C
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (v141 live at prep time; do not assume v142).
   Load AFTER app-v119.js (83 notes) and AFTER every earlier notes
   overlay if present. Only APPENDS 12 entries to the v119 notes
   array (dedupe by file path) and forces one re-inject; modifies
   no existing code, card design, or note.
   Mapping: notes-manifest-ix-next12-c.json (renamed notes-manifest-v142.json on generation). Match = class IX + subject + anchored chapter-title regex, never position. 10 exact app-chapter matches; English Bliss Lessons 6-7 are bundle-only until Bliss textbook chapters are inserted. Bundle fallback: v119 'All Detailed
   Notes' button per class+subject lists every appended note. */
(function(){'use strict';
var NEW=[["IX", "Physical Science", "^Separation of Components of a Mixture$|পৃথকীকরণ", "মিশ্রণের উপাদানগুলির পৃথকীকরণ (Separation of Components of a Mixture) — Class IX Physical Science", "notes/class-ix-physical-science-ch11-separation-mixture-note-view.html"], ["IX", "Physical Science", "^Water$", "জল (Water) — Class IX Physical Science", "notes/class-ix-physical-science-ch12-water-note-view.html"], ["IX", "Mathematics", "^Theorems on Area$|ক্ষেত্রফল সংক্রান্ত উপপাদ্য", "ক্ষেত্রফল সংক্রান্ত উপপাদ্য (Theorems on Area) — Class IX Mathematics", "notes/class-ix-mathematics-ch12-theorems-on-area-note-view.html"], ["IX", "Mathematics", "^Theorems of Concurrency$|সমবিন্দু", "সমবিন্দু সংক্রান্ত উপপাদ্য (Theorems of Concurrency) — Class IX Mathematics", "notes/class-ix-mathematics-ch13-concurrency-note-view.html"], ["IX", "Mathematics", "^Application of Pythagoras Theorem$|পিথাগোরাস", "পিথাগোরাসের উপপাদ্যের প্রয়োগ (Application of Pythagoras Theorem) — Class IX Mathematics", "notes/class-ix-mathematics-ch14-pythagoras-application-note-view.html"], ["IX", "Mathematics", "^Construction$|সম্পাদ্য", "সম্পাদ্য (Construction) — Class IX Mathematics", "notes/class-ix-mathematics-ch15-construction-note-view.html"], ["IX", "Mathematics", "^Formula of Distance Between Points$|দূরত্বের সূত্র", "দুটি বিন্দুর মধ্যে দূরত্বের সূত্র (Formula of Distance Between Points) — Class IX Mathematics", "notes/class-ix-mathematics-ch16-distance-formula-note-view.html"], ["IX", "History", "^The League of Nations and the United Nations Organisation$|জাতিপুঞ্জ", "জাতিপুঞ্জ ও সম্মিলিত জাতিপুঞ্জ (League of Nations and United Nations) — Class IX History", "notes/class-ix-history-ch7-league-un-note-view.html"], ["IX", "Geography", "^West Bengal$|পশ্চিমবঙ্গ", "পশ্চিমবঙ্গ (West Bengal) — Class IX Geography", "notes/class-ix-geography-ch8-west-bengal-note-view.html"], ["IX", "Geography", "^Maps and Scale$|মানচিত্র ও স্কেল", "মানচিত্র ও স্কেল (Maps and Scale) — Class IX Geography", "notes/class-ix-geography-ch9-maps-scale-note-view.html"], ["IX", "English", "Mild the Mist", "Bliss Lesson 6: Mild the Mist upon the Hill — Class IX English", "notes/class-ix-english-bliss-lesson6-mild-the-mist-note-view.html"], ["IX", "English", "Tom Loses a Tooth", "Bliss Lesson 7: Tom Loses a Tooth — Class IX English", "notes/class-ix-english-bliss-lesson7-tom-loses-a-tooth-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V142={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V142&&window.console)
   console.warn('v142 notes: app-v119.js not found; Class IX next-12 batch C notes not embedded. Load after v119.');}},100);}
})();
