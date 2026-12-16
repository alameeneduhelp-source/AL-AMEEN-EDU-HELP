/* AL AMEEN EDU HELP v161 candidate — Class V next-12 D detailed notes embed, VIEW ONLY (2026-12-17).
   VERSION-NEUTRAL: generate with make_overlay.py using NEXT FREE version after checking latest live (v147 live at prep; strict mapping fix + 3D overlays may follow — load AFTER app-v119.js, every earlier notes overlay AND strict mapping fix).
   Strict mapping: class V + subject + anchored chapter-title regex, never position, never another subject/chapter.
   6 exact (Math 8-10, EVS 7-9 under Science), 6 bundle-only (Bengali Patabahar 7-9, English Butterfly 6-8; open from same class+subject All Detailed Notes bundle, match own title once chapters inserted). */
(function(){'use strict';
var NEW=[["V", "Bengali", "^লিমেরিক(?: —.*)?$", "লিমেরিক — এডওয়ার্ড লিয়ার, অনুবাদ সত্যজিৎ রায় (Class V Bengali)", "notes/class-v-bengali-ch10-limerick-note-view.html"], ["V", "Bengali", "^ঝড়(?: —.*)?$", "ঝড় — মৈত্রেয়ী দেবী (Class V Bengali)", "notes/class-v-bengali-ch11-jhar-note-view.html"], ["V", "Bengali", "^মধু আনতে বাঘের মুখে(?: —.*)?$", "মধু আনতে বাঘের মুখে — শিবশঙ্কর মিত্র (Class V Bengali)", "notes/class-v-bengali-ch12-madhu-ante-bagher-mukhe-note-view.html"], ["V", "English", "^The Bird's Eye(?: —.*)?$", "The Bird's Eye — Class V English (Butterfly Lesson 9)", "notes/class-v-english-lesson9-the-birds-eye-note-view.html"], ["V", "English", "^A Great Social Reformer(?: —.*)?$", "A Great Social Reformer — Class V English (Butterfly Lesson 10)", "notes/class-v-english-lesson10-a-great-social-reformer-note-view.html"], ["V", "English", "^The Finishing Point(?: —.*)?$", "The Finishing Point — Class V English (Butterfly Lesson 11)", "notes/class-v-english-lesson11-the-finishing-point-note-view.html"], ["V", "Mathematics", "^Addition, Subtraction, Multiplication and Division$|ধাপে ধাপে হিসাব করি", "ধাপে ধাপে হিসাব করি (Order of Operations) — Class V Mathematics", "notes/class-v-mathematics-ch11-dhape-dhape-hisab-note-view.html"], ["V", "Mathematics", "^Decimal Fractions$|ইচ্ছামতো বিভিন্ন অংশে রং দিই", "ইচ্ছামতো বিভিন্ন অংশে রং দিই (Decimal Fractions) — Class V Mathematics", "notes/class-v-mathematics-ch12-icchamoto-rang-dashamik-note-view.html"], ["V", "Mathematics", "^Measurement: Length, Weight, Capacity, Time and Money$|কাকার সাথে হিসাব করি", "কাকার সাথে হিসাব করি (Money and Decimals) — Class V Mathematics", "notes/class-v-mathematics-ch13-kakar-sathe-hisab-note-view.html"], ["V", "Mathematics", "^Geometry: Shapes, Lines and Angles$|এমন কিছু আঁকি যা খুব কম জায়গা নেবে", "এমন কিছু আঁকি যা খুব কম জায়গা নেবে (Point, Line and Ray) — Class V Mathematics", "notes/class-v-mathematics-ch14-kom-jayga-anki-bindu-rekha-note-view.html"], ["V", "Science", "^Environment and the Sky$|পরিবেশ ও আকাশ", "পরিবেশ ও আকাশ (Environment and the Sky) — Class V EVS Detailed Note", "notes/class-v-evs-ch10-paribesh-o-akash-note-view.html"], ["V", "Science", "^Human Rights and Values$|মানবাধিকার ও মূল্যবোধ", "মানবাধিকার ও মূল্যবোধ (Human Rights and Values) — Class V EVS Detailed Note", "notes/class-v-evs-ch11-manabadhikar-mulyabodh-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V161={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V161&&window.console)
   console.warn('v161 notes: app-v119.js not found; Class V next-12 D notes not embedded. Load after v119.');}},100);}
})();
