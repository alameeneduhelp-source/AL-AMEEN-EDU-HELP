/* AL AMEEN EDU HELP v166 candidate — Class V next-12 E detailed notes embed, VIEW ONLY (2026-12-17).
   VERSION-NEUTRAL: generate with make_overlay.py using NEXT FREE version after checking latest live (v147 live at prep; strict mapping fix + 3D overlays may follow — load AFTER app-v119.js, every earlier notes overlay AND strict mapping fix).
   Strict mapping: class V + subject + anchored chapter-title regex, never position, never another subject/chapter.
   7 exact (Math 15-21; labelled splits on Measurement/Data/Geometry), 5 bundle-only (Bengali Patabahar 13-16, English Butterfly 12; open from same class+subject All Detailed Notes bundle, match own title once chapters inserted). */
(function(){'use strict';
var NEW=[["V", "Bengali", "^মায়াতরু(?: —.*)?$", "মায়াতরু — অশোকবিজয় রাহা (Class V Bengali)", "notes/class-v-bengali-ch13-mayatru-note-view.html"], ["V", "Bengali", "^ফণীমনসা ও বনের পরি(?: —.*)?$", "ফণীমনসা ও বনের পরি — বীরু চট্টোপাধ্যায় (Class V Bengali)", "notes/class-v-bengali-ch14-phanimansa-boner-pori-note-view.html"], ["V", "Bengali", "^বৃষ্টি পড়ে টাপুর টুপুর(?: —.*)?$", "বৃষ্টি পড়ে টাপুর টুপুর — রবীন্দ্রনাথ ঠাকুর (Class V Bengali)", "notes/class-v-bengali-ch15-brishti-pore-tapur-tupur-note-view.html"], ["V", "Bengali", "^বোকা কুমিরের কথা(?: —.*)?$", "বোকা কুমিরের কথা — উপেন্দ্রকিশোর রায়চৌধুরী (Class V Bengali)", "notes/class-v-bengali-ch16-boka-kumirer-katha-note-view.html"], ["V", "English", "^Beyond Barriers(?: —.*)?$", "Beyond Barriers — Class V English (Butterfly Lesson 12)", "notes/class-v-english-lesson12-beyond-barriers-note-view.html"], ["V", "Mathematics", "^Measurement: Length, Weight, Capacity, Time and Money$|সময়ের সঙ্গে ঘড়ির কাঁটার অবস্থান দেখি", "সময়ের সঙ্গে ঘড়ির কাঁটার অবস্থান দেখি (Time and Clock) — Class V Mathematics", "notes/class-v-mathematics-ch15-ghorir-kanta-samay-note-view.html"], ["V", "Mathematics", "^Data Handling and Patterns$|ছবি দিয়ে তথ্য বিচার করি", "ছবি দিয়ে তথ্য বিচার করি (Pictograph) — Class V Mathematics", "notes/class-v-mathematics-ch16-chhobi-tathya-bichar-note-view.html"], ["V", "Mathematics", "^Geometry: Shapes, Lines and Angles$|ঘনবস্তু দেখি", "ঘনবস্তু দেখি (Solid Objects) — Class V Mathematics", "notes/class-v-mathematics-ch17-ghanabastu-dekhi-note-view.html"], ["V", "Mathematics", "^Unitary Method$|ঐকিক শব্দের অর্থ খুঁজি", "ঐকিক শব্দের অর্থ খুঁজি (Unitary Method) — Class V Mathematics", "notes/class-v-mathematics-ch18-oikik-shabda-note-view.html"], ["V", "Mathematics", "^Geometry: Shapes, Lines and Angles$|তিনটি কাঠি নিয়ে খেলি", "তিনটি কাঠি নিয়ে খেলি (Triangles) — Class V Mathematics", "notes/class-v-mathematics-ch19-tinti-kathi-tribhuj-note-view.html"], ["V", "Mathematics", "^Geometry: Shapes, Lines and Angles$|গোলাকার পথে কিছু খুঁজি", "গোলাকার পথে কিছু খুঁজি (Circle) — Class V Mathematics", "notes/class-v-mathematics-ch20-golakar-path-britta-note-view.html"], ["V", "Mathematics", "^Data Handling and Patterns$|অঙ্কের মজা", "অঙ্কের মজা (Number Patterns) — Class V Mathematics", "notes/class-v-mathematics-ch21-anker-maja-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V166={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V166&&window.console)
   console.warn('v166 notes: app-v119.js not found; Class V next-12 E notes not embedded. Load after v119.');}},100);}
})();
