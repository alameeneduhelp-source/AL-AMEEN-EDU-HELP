/* AL AMEEN EDU HELP v156 candidate — Class V next-12 C detailed notes embed, VIEW ONLY (2026-12-16).
   VERSION-NEUTRAL: generate with make_overlay.py using NEXT FREE version after checking latest live (v147 live at prep; strict mapping fix + 3D overlays may follow — load AFTER app-v119.js, every earlier notes overlay AND strict mapping fix).
   Strict mapping: class V + subject + anchored chapter-title regex, never position, never another subject/chapter.
   6 exact (Math 8-10, EVS 7-9 under Science), 6 bundle-only (Bengali Patabahar 7-9, English Butterfly 6-8; open from same class+subject All Detailed Notes bundle, match own title once chapters inserted). */
(function(){'use strict';
var NEW=[["V", "Bengali", "ছেলেবেলা", "ছেলেবেলা — রবীন্দ্রনাথ ঠাকুর (Class V Bengali)", "notes/class-v-bengali-ch7-chhelebela-note-view.html"], ["V", "Bengali", "মাঠ মানে ছুট", "মাঠ মানে ছুট — কার্তিক ঘোষ (Class V Bengali)", "notes/class-v-bengali-ch8-math-mane-chhut-note-view.html"], ["V", "Bengali", "পাহাড়িয়া বর্ষার সুরে", "পাহাড়িয়া বর্ষার সুরে (Class V Bengali)", "notes/class-v-bengali-ch9-pahariya-barshar-sure-note-view.html"], ["V", "English", "^The Clever Monkey(?: —.*)?$", "The Clever Monkey — Class V English (Butterfly Lesson 6)", "notes/class-v-english-lesson6-the-clever-monkey-note-view.html"], ["V", "English", "^The Rebel Poet(?: —.*)?$", "The Rebel Poet — Class V English (Butterfly Lesson 7)", "notes/class-v-english-lesson7-the-rebel-poet-note-view.html"], ["V", "English", "^Buildings to Remember(?: —.*)?$", "Buildings to Remember — Class V English (Butterfly Lesson 8)", "notes/class-v-english-lesson8-buildings-to-remember-note-view.html"], ["V", "Mathematics", "^Measurement: Length, Weight, Capacity, Time and Money$|চৌবাচ্চায় কত জল আছে দেখি", "চৌবাচ্চায় কত জল আছে দেখি (Capacity/Volume) — Class V Mathematics", "notes/class-v-mathematics-ch8-choubachchay-jal-note-view.html"], ["V", "Mathematics", "^Perimeter and Area$|জানালায় সবুজ রং দিই", "আজ স্কুলবাড়ির জানালায় সবুজ রং দিই (Perimeter and Area) — Class V Mathematics", "notes/class-v-mathematics-ch9-janalay-rang-kshetraphal-note-view.html"], ["V", "Mathematics", "^Data Handling and Patterns$|দেশলাই কাঠির খেলা খেলি", "দেশলাই কাঠির খেলা খেলি (Patterns) — Class V Mathematics", "notes/class-v-mathematics-ch10-deshlai-kathir-khela-note-view.html"], ["V", "Science", "^Environment, Minerals and Energy Resources$|পরিবেশ, খনিজ ও শক্তি সম্পদ", "পরিবেশ, খনিজ ও শক্তি সম্পদ (Environment, Minerals and Energy Resources) — Class V EVS Detailed Note", "notes/class-v-evs-ch7-khanij-shakti-sampad-note-view.html"], ["V", "Science", "^Environment and Transport$|পরিবেশ ও পরিবহণ", "পরিবেশ ও পরিবহণ (Environment and Transport) — Class V EVS Detailed Note", "notes/class-v-evs-ch8-paribesh-o-paribahan-note-view.html"], ["V", "Science", "^Human Settlement and Environment$|জনবসতি ও পরিবেশ", "জনবসতি ও পরিবেশ (Human Settlement and Environment) — Class V EVS Detailed Note", "notes/class-v-evs-ch9-janabasati-o-paribesh-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V156={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V156&&window.console)
   console.warn('v156 notes: app-v119.js not found; Class V next-12 C notes not embedded. Load after v119.');}},100);}
})();
