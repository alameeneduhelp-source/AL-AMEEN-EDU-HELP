/* AL AMEEN EDU HELP v136 candidate — Class IX next-12
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (local overlays already exist up to v134; do not assume v135).
   Load AFTER app-v119.js (83 notes) and AFTER every earlier notes
   overlay (24-note v131/v133, Math 21-26 v134) if present. Only
   APPENDS 12 entries to the v119 notes array (dedupe by file path)
   and forces one re-inject; modifies no existing code, card design,
   or note. Mapping: notes-manifest-ix-next12.json (renamed
   notes-manifest-v136.json on generation). Match = class IX
   + subject + anchored chapter-title regex, never position (note
   numbering differs from app order: Physical ch6/7 = app 11/12,
   Math ch5-8 = app 7/9/4/5). All 12 are exact app-chapter matches;
   bundle fallback: v119 'All Detailed Notes' button per
   class+subject lists every appended note, so none is unreachable
   even if a live chapter title was renamed. */
(function(){'use strict';
var NEW=[["IX", "Physical Science", "^Heat$|তাপ", "তাপ (Heat) — Class IX Physical Science", "notes/class-ix-physical-science-ch6-tap-note-view.html"], ["IX", "Physical Science", "^Sound$|শব্দ", "শব্দ (Sound) — Class IX Physical Science", "notes/class-ix-physical-science-ch7-shobdo-note-view.html"], ["IX", "Life Science", "^Environment and Its Resources$|পরিবেশ ও তার সম্পদ", "পরিবেশ ও তার সম্পদ (Environment and Its Resources) — Class IX Life Science", "notes/class-ix-life-science-ch5-poribesh-o-sampad-note-view.html"], ["IX", "Mathematics", "^Solution of Linear Simultaneous Equation$|সহসমীকরণ", "সহসমীকরণ (Linear Simultaneous Equations) — Class IX Mathematics", "notes/class-ix-mathematics-ch5-sahosamikaran-note-view.html"], ["IX", "Mathematics", "^Different Properties of Parallelogram$|সামান্তরিকের ধর্ম", "সামান্তরিকের ধর্ম (Properties of Parallelogram) — Class IX Mathematics", "notes/class-ix-mathematics-ch6-samantorik-note-view.html"], ["IX", "Mathematics", "^Polynomials$|বহুপদী", "বহুপদী সংখ্যামালা (Polynomial) — Class IX Mathematics", "notes/class-ix-mathematics-ch7-bohupodi-note-view.html"], ["IX", "Mathematics", "^Factorization$|উৎপাদকে বিশ্লেষণ", "উৎপাদকে বিশ্লেষণ (Factorisation) — Class IX Mathematics", "notes/class-ix-mathematics-ch8-utpadake-bishleshon-note-view.html"], ["IX", "History", "^Europe in the 19th Century: Conflict of Monarchical and Nationalist Ideas$|ঊনবিংশ শতকে ইউরোপ", "ঊনবিংশ শতকে ইউরোপ: রাজতন্ত্র ও জাতীয়তাবাদ — Class IX History", "notes/class-ix-history-ch3-europe-19th-century-note-view.html"], ["IX", "History", "^Industrial Revolution, Colonialism and Imperialism$|শিল্পবিপ্লব", "শিল্পবিপ্লব, উপনিবেশবাদ ও সাম্রাজ্যবাদ — Class IX History", "notes/class-ix-history-ch4-shilpobiplob-uponibeshbad-note-view.html"], ["IX", "Geography", "^Determination of Location of a Place on the Earth Surface$|অবস্থান নির্ণয়", "অবস্থান নির্ণয়: অক্ষাংশ ও দ্রাঘিমাংশ — Class IX Geography", "notes/class-ix-geography-ch3-obosthan-akshangsha-drabhimangsha-note-view.html"], ["IX", "Geography", "^Geomorphic Processes and Landforms of the Earth$|ভূমিরূপ গঠনকারী", "ভূমিরূপ গঠনকারী প্রক্রিয়া ও ভূমিরূপ — Class IX Geography", "notes/class-ix-geography-ch4-bhumirup-gothon-note-view.html"], ["IX", "Geography", "^Weathering$|আবহবিকার", "আবহবিকার (Weathering) — Class IX Geography", "notes/class-ix-geography-ch5-abohobikar-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V136={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V136&&window.console)
   console.warn('v136 notes: app-v119.js not found; Class IX next-12 notes not embedded. Load after v119.');}},100);}
})();
