/* AL AMEEN EDU HELP v139 candidate — Class VI next-12
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (local overlays already exist up to v138; do not assume v139).
   Load AFTER app-v119.js (83 notes) and AFTER every earlier notes
   overlay if present. Only APPENDS 12 entries to the v119 notes
   array (dedupe by file path) and forces one re-inject; modifies no
   existing code, card design, or note.
   Mapping: notes-manifest-vi-next12.json (renamed
   notes-manifest-v139.json on generation). Match = class VI
   + subject + anchored chapter-title regex, never position.
   Mapping: 6 exact, 6 bundle-only (Bengali/English textbook notes,
   Mathematics সংখ্যা বিষয়ে আরও তথ্য, Science Ch1 under Life Science;
   they open from subject 'All Detailed Notes' bundle and match own
   title automatically once matching chapters are inserted).
   Science Ch2 = Physical Science exact Phenomena Around Us. */
(function(){'use strict';
var NEW=[["VI", "Bengali", "সেনাপতি শংকর", "সেনাপতি শংকর — শ্যামল গঙ্গোপাধ্যায় (Class VI Bengali)", "notes/class-vi-bengali-ch2-senapati-shankar-note-view.html"], ["VI", "Bengali", "পাইন দাঁড়িয়ে আকাশে নয়ন তুলি", "পাইন দাঁড়িয়ে আকাশে নয়ন তুলি — হাইনরিখ হাইনে (Class VI Bengali)", "notes/class-vi-bengali-ch3-pine-dariye-note-view.html"], ["VI", "English", "^It All Began With Drip-Drip(?: —.*)?$", "It All Began With Drip-Drip — Class VI English (Blossoms Lesson 1)", "notes/class-vi-english-ch1-it-all-began-with-drip-drip-note-view.html"], ["VI", "English", "^The Adventurous Clown(?: —.*)?$", "The Adventurous Clown — Class VI English (Blossoms Lesson 2)", "notes/class-vi-english-ch2-the-adventurous-clown-note-view.html"], ["VI", "Mathematics", "^Concept of Seven and Eight Digit Numbers$|৭ ও ৮ অঙ্কের সংখ্যা", "৭ ও ৮ অঙ্কের সংখ্যা (7 and 8 Digit Numbers) — Class VI Mathematics", "notes/class-vi-mathematics-ch2-7-8-anker-sankhya-note-view.html"], ["VI", "Mathematics", "সংখ্যা বিষয়ে আরও তথ্য|More about Numbers", "সংখ্যা বিষয়ে আরও তথ্য (More about Numbers) — Class VI Mathematics", "notes/class-vi-mathematics-ch3-sankhya-bishoye-aro-tathya-note-view.html"], ["VI", "Life Science", "পরিবেশের সজীব উপাদানের গঠন|Structure of Living Components", "পরিবেশের সজীব উপাদানের গঠন (Structure of Living Components) — Class VI Science Detailed Note", "notes/class-vi-science-ch1-sajib-upadaner-gothon-note-view.html"], ["VI", "Physical Science", "^Phenomena Around Us$|আমাদের চারপাশের পরিবর্তন ও ঘটনা", "আমাদের চারপাশের পরিবর্তন ও ঘটনা (Changes and Events Around Us) — Class VI Science Detailed Note", "notes/class-vi-science-ch2-poriborton-o-ghotona-note-view.html"], ["VI", "History", "^Concept of History$|ইতিহাসের ধারণা", "ইতিহাসের ধারণা — Class VI History Detailed Note", "notes/class-vi-history-ch1-itihaser-dharana-note-view.html"], ["VI", "History", "^Primitive Humans in the Indian Subcontinent$|আদিম মানুষ", "আদিম মানুষ — Class VI History Detailed Note", "notes/class-vi-history-ch2-adim-manush-note-view.html"], ["VI", "Geography", "^Sky Full of Sun and Stars: Solar System$|আকাশভরা সূর্য-তারা", "আকাশভরা সূর্য-তারা — Class VI Geography Detailed Note", "notes/class-vi-geography-ch1-akashbhora-surjo-tara-note-view.html"], ["VI", "Geography", "^Shape of the Earth$|পৃথিবীর আকার", "পৃথিবীর আকার — Class VI Geography Detailed Note", "notes/class-vi-geography-ch2-prithibir-akar-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V139={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V139&&window.console)
   console.warn('v139 notes: app-v119.js not found; Class VI next-12 notes not embedded. Load after v119.');}},100);}
})();
