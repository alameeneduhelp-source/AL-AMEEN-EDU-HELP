/* AL AMEEN EDU HELP v134 candidate — Class X Mathematics
   chapters 21-26 detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (v133 upload was in progress at prep time; do not assume v134).
   Load AFTER app-v119.js (83 notes) and AFTER the 24-note overlay
   (app-v133.js) if present. Only APPENDS 6 entries to the v119 notes
   array (dedupe by file path) and forces one re-inject; modifies no
   existing code, card design, or note. Mapping:
   notes-manifest-math21-26.json (renamed notes-manifest-v134.json
   on generation). Match = class + subject + anchored chapter-title
   regex, never position. All 6 are exact app-chapter matches;
   Class X Mathematics bundle count goes 20 -> 26. */
(function(){'use strict';
var NEW=[["X", "Mathematics", "^Construction: Determination of Mean Proportional$|মধ্যসমানুপাতী নির্ণয়", "সম্পাদ্য: মধ্যসমানুপাতী নির্ণয় — Class X Mathematics", "notes/class-x-mathematics-ch21-mean-proportional-construction-note-view.html"], ["X", "Mathematics", "^Pythagoras Theorem$|পিথাগোরাসের উপপাদ্য", "পিথাগোরাসের উপপাদ্য — Class X Mathematics", "notes/class-x-mathematics-ch22-pythagoras-theorem-note-view.html"], ["X", "Mathematics", "^Trigonometric Ratios and Trigonometric Identities$|ত্রিকোণমিতিক অনুপাত ও অভেদাবলি", "ত্রিকোণমিতিক অনুপাত ও অভেদাবলি — Class X Mathematics", "notes/class-x-mathematics-ch23-trigonometric-ratios-identities-note-view.html"], ["X", "Mathematics", "^Trigonometric Ratios of Complementary Angles$|পূরক কোণের ত্রিকোণমিতিক অনুপাত", "পূরক কোণের ত্রিকোণমিতিক অনুপাত — Class X Mathematics", "notes/class-x-mathematics-ch24-complementary-angles-note-view.html"], ["X", "Mathematics", "^Application of Trigonometric Ratios: Heights and Distances$|উচ্চতা ও দূরত্ব", "ত্রিকোণমিতির প্রয়োগ: উচ্চতা ও দূরত্ব — Class X Mathematics", "notes/class-x-mathematics-ch25-heights-distances-note-view.html"], ["X", "Mathematics", "^Statistics: Mean, Median, Ogive, Mode$|রাশিবিজ্ঞান", "রাশিবিজ্ঞান: গড়, মধ্যমা, ওজাইভ, সংখ্যাগুরু মান — Class X Mathematics", "notes/class-x-mathematics-ch26-statistics-mean-median-ogive-mode-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V134={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V134&&window.console)
   console.warn('v134 notes: app-v119.js not found; Math 21-26 notes not embedded. Load after v119.');}},100);}
})();
