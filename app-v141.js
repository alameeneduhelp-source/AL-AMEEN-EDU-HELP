/* AL AMEEN EDU HELP v141 candidate — Class IX next-12 batch B
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (local overlays already exist up to v140; do not assume v141).
   Load AFTER app-v119.js (83 notes) and AFTER every earlier notes
   overlay if present. Only APPENDS 12 entries to the v119 notes
   array (dedupe by file path) and forces one re-inject; modifies
   no existing code, card design, or note.
   Mapping: notes-manifest-ix-next12-b.json (renamed
   notes-manifest-v141.json on generation). Match = class IX
   + subject + anchored chapter-title regex, never position (note
   numbering differs from app order: Physical ch8-10 = app 5-7,
   Math ch9-11 = app 10/8/18). 10 exact app-chapter matches;
   English Bliss Lessons 4-5 are bundle-only until Bliss textbook
   chapters are inserted. Bundle fallback: v119 'All Detailed
   Notes' button per class+subject lists every appended note. */
(function(){'use strict';
var NEW=[["IX", "Physical Science", "^Mole Concept$|মোল ধারণা", "মোল ধারণা (Mole Concept) — Class IX Physical Science", "notes/class-ix-physical-science-ch8-mole-concept-note-view.html"], ["IX", "Physical Science", "^Solution$|দ্রবণ", "দ্রবণ (Solution) — Class IX Physical Science", "notes/class-ix-physical-science-ch9-solution-note-view.html"], ["IX", "Physical Science", "^Acids, Bases and Salts$|অম্ল, ক্ষার ও লবণ", "অম্ল, ক্ষার ও লবণ (Acids, Bases and Salts) — Class IX Physical Science", "notes/class-ix-physical-science-ch10-acids-bases-salts-note-view.html"], ["IX", "Mathematics", "^Theorems Regarding Intercepts and Mid-points$|মধ্যবিন্দু", "ভেদক ও মধ্যবিন্দু সংক্রান্ত উপপাদ্য — Class IX Mathematics", "notes/class-ix-mathematics-ch9-bhedok-madhyabindu-note-view.html"], ["IX", "Mathematics", "^Profit and Loss$|লাভ ও ক্ষতি", "লাভ ও ক্ষতি (Profit and Loss) — Class IX Mathematics", "notes/class-ix-mathematics-ch10-labhkhati-note-view.html"], ["IX", "Mathematics", "^Frequency Distribution$|রাশিবিজ্ঞান", "রাশিবিজ্ঞান (Statistics) — Class IX Mathematics", "notes/class-ix-mathematics-ch11-rashibigyan-note-view.html"], ["IX", "History", "^Europe in the Twentieth Century$|বিংশ শতকে ইউরোপ", "বিংশ শতকে ইউরোপ — Class IX History", "notes/class-ix-history-ch5-europe-20th-century-note-view.html"], ["IX", "History", "^The Second World War and its Aftermath$|দ্বিতীয় বিশ্বযুদ্ধ", "দ্বিতীয় বিশ্বযুদ্ধ ও তার পরিণতি — Class IX History", "notes/class-ix-history-ch6-second-world-war-note-view.html"], ["IX", "Geography", "^Hazards and Disasters$|বিপর্যয়", "বিপর্যয় ও বিপদ (Hazards and Disasters) — Class IX Geography", "notes/class-ix-geography-ch6-hazards-disasters-note-view.html"], ["IX", "Geography", "^Resources of India$|ভারতের সম্পদ", "ভারতের সম্পদ (Resources of India) — Class IX Geography", "notes/class-ix-geography-ch7-resources-india-note-view.html"], ["IX", "English", "A Day in the Zoo", "A Day in the Zoo — Gerald Durrell (Bliss Lesson 4)", "notes/class-ix-english-bliss-lesson4-a-day-in-the-zoo-note-view.html"], ["IX", "English", "All Summer in a Day", "All Summer in a Day — Ray Bradbury (Bliss Lesson 5)", "notes/class-ix-english-bliss-lesson5-all-summer-in-a-day-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V141={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V141&&window.console)
   console.warn('v141 notes: app-v119.js not found; Class IX next-12 batch B notes not embedded. Load after v119.');}},100);}
})();
