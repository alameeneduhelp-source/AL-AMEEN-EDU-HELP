/* AL AMEEN EDU HELP v164 candidate — Class VII next-12 batch E
   detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL TEMPLATE: generate with make_overlay.py using the
   NEXT FREE version after checking latest live title + GitHub main
   (batch C merged as v154; check live, do not assume).
   Load AFTER app-v119.js and AFTER every earlier notes overlay.
   Only APPENDS 12 entries to the v119 notes array (dedupe by file)
   and forces one re-inject; modifies no existing code or note.
   Mapping: notes-manifest-vii-next12-e.json. Match = class VII +
   subject + anchored chapter-title regex, never position.
   Textbook Science Ch7-8 = app subject 'Life Science'. Mapping:
   8 exact, 4 bundle-only (Bengali/English textbook notes). */
(function(){'use strict';
var NEW=[["VII", "Bengali", "^আঁকা, লেখা(?: —.*)?$", "আঁকা, লেখা — মৃদুল দাশগুপ্ত (Class VII Bengali)", "notes/class-vii-bengali-ch10-anka-lekha-note-view.html"], ["VII", "Bengali", "^খোকনের প্রথম ছবি(?: —.*)?$", "খোকনের প্রথম ছবি — বনফুল (Class VII Bengali)", "notes/class-vii-bengali-ch11-khokoner-pratham-chhabi-note-view.html"], ["VII", "English", "^The Echoing Green(?: —.*)?$", "The Echoing Green — William Blake (Class VII English, Blossoms Lesson 10)", "notes/class-vii-english-ch10-the-echoing-green-note-view.html"], ["VII", "English", "^The Axe(?: —.*)?$", "The Axe — R. K. Narayan (Class VII English, Blossoms Lesson 11)", "notes/class-vii-english-ch11-the-axe-note-view.html"], ["VII", "Mathematics", "^Approximation$", "আসন্ন মান (Approximation) (Class VII Mathematics Ch10)", "notes/class-vii-mathematics-ch10-approximation-note-view.html"], ["VII", "Mathematics", "^Square Root of Fractions$", "ভগ্নাংশের বর্গমূল (Square Root of Fractions) (Class VII Mathematics Ch11)", "notes/class-vii-mathematics-ch11-square-root-fractions-note-view.html"], ["VII", "Mathematics", "^Algebraic Formulae$", "বীজগাণিতিক সূত্রাবলি (Algebraic Formulae) (Class VII Mathematics Ch12)", "notes/class-vii-mathematics-ch12-algebraic-formulae-note-view.html"], ["VII", "Mathematics", "^Parallel Lines and Transversals$", "সমান্তরাল সরলরেখা ও ভেদক (Parallel Lines and Transversals) (Class VII Mathematics Ch13)", "notes/class-vii-mathematics-ch13-parallel-lines-transversals-note-view.html"], ["VII", "History", "^Today's India: Government, Democracy and Self-Governance$", "আজকের ভারত: সরকার, গণতন্ত্র ও স্বশাসন (Class VII History Ch9)", "notes/class-vii-history-ch9-todays-india-government-democracy-note-view.html"], ["VII", "Geography", "^Continent of Asia$", "এশিয়া মহাদেশ (Continent of Asia) (Class VII Geography Ch9)", "notes/class-vii-geography-ch9-continent-asia-note-view.html"], ["VII", "Geography", "^Continent of Africa$", "আফ্রিকা মহাদেশ (Continent of Africa) (Class VII Geography Ch10)", "notes/class-vii-geography-ch10-continent-africa-note-view.html"], ["VII", "Geography", "^Continent of Europe$", "ইউরোপ মহাদেশ (Continent of Europe) (Class VII Geography Ch11)", "notes/class-vii-geography-ch11-continent-europe-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V164={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V164&&window.console)
   console.warn('v164 notes: app-v119.js not found; Class VII next-12 D notes not embedded. Load after v119.');}},100);}
})();
