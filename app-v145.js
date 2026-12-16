/* AL AMEEN EDU HELP v145 candidate — Class VII next-12 batch B
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (local overlays exist up to v142 at prep; check live).
   Load AFTER app-v119.js (83 notes) and AFTER every earlier notes
   overlay (24-note v131/v133, Math 21-26 v134, IX next-12
   v135/v136, VIII next-12 v137) if present. Only APPENDS 12 entries
   to the v119 notes array (dedupe by file path) and forces one
   re-inject; modifies no existing code, card design, or note.
   Mapping: notes-manifest-vii-next12-b.json (renamed
   notes-manifest-v145.json on generation). Match = class
   VII + subject + anchored chapter-title regex, never position.
   Textbook Science = app subject 'Physical Science'. Mapping:
   7 exact, 1 split-parent (ভৌত পরিবেশ on all five Physical
   Environment subchapters), 4 bundle-only (Bengali/English
   textbook notes; app has no such chapters yet, so they open from
   the subject 'All Detailed Notes' bundle and match their own
   title automatically once those chapters are inserted). */
(function(){'use strict';
var NEW=[["VII", "Bengali", "বঙ্গভূমির প্রতি", "বঙ্গভূমির প্রতি — মাইকেল মধুসূদন দত্ত (Class VII Bengali)", "notes/class-vii-bengali-ch4-bangabhumi-prati-note-view.html"], ["VII", "Bengali", "মাতৃভাষা", "মাতৃভাষা — কেদারনাথ সিং (Class VII Bengali)", "notes/class-vii-bengali-ch5-matrivasha-note-view.html"], ["VII", "English", "^The Beauty and the Beast(?: —.*)?$", "The Beauty and the Beast — Class VII English (Blossoms Lesson 4)", "notes/class-vii-english-ch4-the-beauty-and-the-beast-note-view.html"], ["VII", "English", "^Uncle Podger Hangs a Picture(?: —.*)?$", "Uncle Podger Hangs a Picture — Jerome K. Jerome (Class VII English, Blossoms Lesson 5)", "notes/class-vii-english-ch5-uncle-podger-hangs-a-picture-note-view.html"], ["VII", "Mathematics", "^Addition, Subtraction, Multiplication and Division of Integers$|পূর্ণসংখ্যা", "পূর্ণসংখ্যার যোগ বিয়োগ গুণ ভাগ (Integers) — Class VII Mathematics", "notes/class-vii-mathematics-ch4-integers-note-view.html"], ["VII", "Mathematics", "^Concept of Indices$|সূচকের ধারণা", "সূচকের ধারণা (Concept of Indices) — Class VII Mathematics", "notes/class-vii-mathematics-ch5-indices-note-view.html"], ["VII", "Physical Science", "^Atom, Molecule and Chemical Reaction$|পরমাণু, অণু ও রাসায়নিক বিক্রিয়া", "পরমাণু, অণু ও রাসায়নিক বিক্রিয়া — Class VII Science Detailed Note", "notes/class-vii-science-ch3-atom-molecule-chemical-reaction-note-view.html"], ["VII", "Physical Science", "^Role of Substances in Environment$|পরিবেশ গঠনে পদার্থের ভূমিকা", "পরিবেশ গঠনে পদার্থের ভূমিকা — Class VII Science Detailed Note", "notes/class-vii-science-ch4-role-of-substances-note-view.html"], ["VII", "History", "^Indian Society, Economy and Culture: 7th-12th Century$|সমাজ, অর্থনীতি ও সংস্কৃতি", "ভারতের সমাজ, অর্থনীতি ও সংস্কৃতি: সপ্তম–দ্বাদশ শতক — Class VII History Detailed Note", "notes/class-vii-history-ch3-society-economy-culture-7-12-note-view.html"], ["VII", "History", "^The Delhi Sultanate: Turko-Afghan Rule$|দিল্লি সুলতানি", "দিল্লি সুলতানি: তুর্কো-আফগান শাসন — Class VII History Detailed Note", "notes/class-vii-history-ch4-delhi-sultanate-note-view.html"], ["VII", "Geography", "^Air Pressure$|বায়ুচাপ", "বায়ুচাপ (Air Pressure) — Class VII Geography Detailed Note", "notes/class-vii-geography-ch3-air-pressure-note-view.html"], ["VII", "Geography", "^Landforms$|ভূমিরূপ", "ভূমিরূপ (Landforms) — Class VII Geography Detailed Note", "notes/class-vii-geography-ch4-landforms-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V145={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V145&&window.console)
   console.warn('v145 notes: app-v119.js not found; Class VII next-12 B notes not embedded. Load after v119.');}},100);}
})();
