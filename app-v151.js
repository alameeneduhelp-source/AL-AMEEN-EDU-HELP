/* AL AMEEN EDU HELP v151 candidate — Class IX next-12 batch D
   detailed notes embed, VIEW ONLY (2026-12-16). VERSION-NEUTRAL TEMPLATE:
   generate with make_overlay.py using NEXT FREE version after checking
   live + GitHub main (v142 live at prep; do not assume next).
   Load AFTER app-v119.js, every earlier notes overlay, and strict
   mapping-fix overlay if present. Only APPENDS 12 entries (dedupe by
   file). STRICT mapping: class IX + subject + anchored exact title
   regex for 5 Mathematics notes; 7 Bengali/English textbook notes
   bundle-only until their chapters are inserted (regex matches own
   title, zero current same-subject hits). Never position. */
(function(){'use strict';
var NEW=[["IX", "Mathematics", "^Logarithm$", "লগারিদম (Logarithm) — Class IX Mathematics", "notes/class-ix-mathematics-ch17-logarithm-note-view.html"], ["IX", "Mathematics", "^Rectangle, Square and Triangle$", "আয়তক্ষেত্র, বর্গক্ষেত্র ও ত্রিভুজের পরিসীমা ও ক্ষেত্রফল (Rectangle, Square and Triangle) — Class IX Mathematics", "notes/class-ix-mathematics-ch18-rectangle-square-triangle-note-view.html"], ["IX", "Mathematics", "^Perimeter and Area of Circle$", "বৃত্তের পরিধি ও ক্ষেত্রফল (Perimeter and Area of Circle) — Class IX Mathematics", "notes/class-ix-mathematics-ch19-perimeter-area-circle-note-view.html"], ["IX", "Mathematics", "^Theory of Sets$", "সেট তত্ত্ব (Theory of Sets) — Class IX Mathematics", "notes/class-ix-mathematics-ch20-theory-of-sets-note-view.html"], ["IX", "Mathematics", "^Theory of Probability$", "সম্ভাবনা তত্ত্ব (Theory of Probability) — Class IX Mathematics", "notes/class-ix-mathematics-ch21-theory-of-probability-note-view.html"], ["IX", "Bengali", "কলিঙ্গদেশে ঝড়-বৃষ্টি", "কলিঙ্গদেশে ঝড়-বৃষ্টি — মুকুন্দ চক্রবর্তী (সাহিত্য সঞ্চয়ন অধ্যায় ১) — Class IX Bengali", "notes/class-ix-bengali-ch1-kalingadeshe-jhar-brishti-note-view.html"], ["IX", "Bengali", "^ইলিয়াস( |$|—)", "ইলিয়াস — লিও তলস্তয় (সাহিত্য সঞ্চয়ন অধ্যায় ২) — Class IX Bengali", "notes/class-ix-bengali-ch2-iliyas-note-view.html"], ["IX", "English", "His First Flight", "Bliss Lesson 8: His First Flight — Liam O'Flaherty — Class IX English", "notes/class-ix-english-bliss-lesson8-his-first-flight-note-view.html"], ["IX", "English", "The North Ship", "Bliss Lesson 9: The North Ship — Philip Larkin — Class IX English", "notes/class-ix-english-bliss-lesson9-the-north-ship-note-view.html"], ["IX", "English", "The Price of Bananas", "Bliss Lesson 10: The Price of Bananas — Mulk Raj Anand — Class IX English", "notes/class-ix-english-bliss-lesson10-the-price-of-bananas-note-view.html"], ["IX", "English", "A Shipwrecked Sailor", "Bliss Lesson 11: A Shipwrecked Sailor — Daniel Defoe — Class IX English", "notes/class-ix-english-bliss-lesson11-a-shipwrecked-sailor-note-view.html"], ["IX", "English", "Hunting Snake", "Bliss Lesson 12: Hunting Snake — Judith Wright — Class IX English", "notes/class-ix-english-bliss-lesson12-hunting-snake-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V151={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V151&&window.console)
   console.warn('v151 notes: app-v119.js not found; batch D notes not embedded.');}},100);}
})();
