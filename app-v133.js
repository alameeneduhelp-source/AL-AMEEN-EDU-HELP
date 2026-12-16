/* AL AMEEN EDU HELP v133 candidate — 24 new V-IX detailed notes embed,
   VIEW ONLY (2026-12-16). Live at prep time: v130 (Fees/ID Card Fix).
   If v133 is already taken live, RENUMBER (files+title+sw cache),
   never overwrite the other side's work.
   Load AFTER app-v119.js (83 notes) and AFTER app-v130.js (fees/ID);
   this overlay only APPENDS 24 entries to the v119 notes array
   (bundles then show 83+24=107) and forces one re-inject. It does
   not modify v119/v130 code, card designs, or any existing note.
   Mapping: notes-manifest-v133.json. Match = class + subject +
   chapter-title regex (never position). 17 exact app-chapter
   matches; 7 bundle-only (IX English Bliss L2-L3, VII Bengali,
   VII English, VI Bengali, VI Mathematics, V Mathematics) — app has
   no textbook chapter for them yet, so they open from the subject
   "All Detailed Notes" bundle; their regex matches their own title
   automatically once those chapters are inserted. */
(function(){'use strict';
var NEW=[["IX", "Physical Science", "^Atomic Structure$|পরমাণুর গঠন", "পরমাণুর গঠন — Class IX Physical Science", "notes/class-ix-physical-science-ch4-poromanur-gothon-note-view.html"], ["IX", "Physical Science", "^Work, Power and Energy$|কার্য, ক্ষমতা", "কার্য, ক্ষমতা ও শক্তি — Class IX Physical Science", "notes/class-ix-physical-science-ch5-karjyo-khomota-shakti-note-view.html"], ["IX", "Life Science", "^Physiological Processes of Life$|শারীরবৃত্তীয়", "জীবের শারীরবৃত্তীয় প্রক্রিয়া — Class IX Life Science", "notes/class-ix-life-science-ch3-sharirbrittiyo-prakriya-note-view.html"], ["IX", "Life Science", "^Biology and Human Welfare$|জীববিদ্যা ও মানবকল্যাণ", "জীববিদ্যা ও মানবকল্যাণ — Class IX Life Science", "notes/class-ix-life-science-ch4-jibbidya-manabkalyan-note-view.html"], ["IX", "Mathematics", "^Two Dimensional Graph$|লেখচিত্র", "লেখচিত্র — Class IX Mathematics", "notes/class-ix-mathematics-ch3-lekhachitra-note-view.html"], ["IX", "Mathematics", "^Formula of Distance Between Points$|স্থানাঙ্ক জ্যামিতি", "স্থানাঙ্ক জ্যামিতি: দূরত্বের সূত্র — Class IX Mathematics", "notes/class-ix-mathematics-ch4-sthananka-jyamiti-durotto-note-view.html"], ["IX", "History", "French Revolution|ফরাসি বিপ্লব", "ফরাসি বিপ্লবের কয়েকটি দিক — Class IX History", "notes/class-ix-history-ch1-french-revolution-note-view.html"], ["IX", "History", "Napoleonic Empire and Nationalism|নেপোলিয়ন", "বিপ্লবী আদর্শ, নেপোলিয়নের সাম্রাজ্য ও জাতীয়তাবাদ — Class IX History", "notes/class-ix-history-ch2-napoleonic-empire-nationalism-note-view.html"], ["IX", "Geography", "^Earth as a Planet$|গ্রহরূপে পৃথিবী", "গ্রহরূপে পৃথিবী — Class IX Geography", "notes/class-ix-geography-ch1-earth-as-planet-note-view.html"], ["IX", "Geography", "^Movements of the Earth$|পৃথিবীর গতিসমূহ", "পৃথিবীর গতিসমূহ — Class IX Geography", "notes/class-ix-geography-ch2-movements-of-earth-note-view.html"], ["IX", "English", "All About a Dog", "All About a Dog — A. G. Gardiner (Bliss Lesson 2)", "notes/class-ix-english-bliss-lesson2-all-about-a-dog-note-view.html"], ["IX", "English", "^Autumn\\b|Autumn —", "Autumn — John Clare (Bliss Lesson 3)", "notes/class-ix-english-bliss-lesson3-autumn-note-view.html"], ["VIII", "Physical Science", "Physical Environment: Heat$|^তাপ$", "তাপ — Class VIII Science Detailed Note", "notes/class-viii-science-ch1-part3-tap-detailed-note-view.html"], ["VIII", "Physical Science", "Physical Environment: Light$|^আলো$", "আলো — Class VIII Science Detailed Note", "notes/class-viii-science-ch1-part4-alo-detailed-note-view.html"], ["VIII", "Mathematics", "^Revision of Previous Lessons$|পূর্বপাঠের পুনরাবৃত্তি", "পূর্বপাঠের পুনরাবৃত্তি — Class VIII Mathematics Detailed Note", "notes/class-viii-mathematics-ch1-purbopath-punarabritti-detailed-note-view.html"], ["VIII", "Mathematics", "^Pie Chart$|বৃত্তলেখ", "বৃত্তলেখ — Class VIII Mathematics Detailed Note", "notes/class-viii-mathematics-ch2-brittalekh-detailed-note-view.html"], ["VIII", "History", "^Rise of Regional Powers$|আঞ্চলিক শক্তির উত্থান", "আঞ্চলিক শক্তির উত্থান — Class VIII History Detailed Note", "notes/class-viii-history-ch2-ancholik-shaktir-utthan-detailed-note-view.html"], ["VIII", "Geography", "^Unstable Earth$|অস্থিত পৃথিবী", "অস্থিত পৃথিবী — Class VIII Geography Detailed Note", "notes/class-viii-geography-ch2-asthit-prithibi-detailed-note-view.html"], ["VII", "Bengali", "ছন্দে শুধু কান রাখো", "ছন্দে শুধু কান রাখো — অজিত দত্ত (Class VII Bengali)", "notes/class-vii-bengali-ch1-chhande-shudhu-kan-rakho-note-view.html"], ["VII", "English", "The Book of Nature", "The Book of Nature — Class VII English (Blossoms Lesson 1)", "notes/class-vii-english-ch1-the-book-of-nature-note-view.html"], ["VII", "Mathematics", "^Revision of Previous Lessons$|পূর্বপাঠের পুনরালোচনা", "Revision of Previous Lessons — Class VII Mathematics", "notes/class-vii-mathematics-ch1-revision-of-previous-lessons-note-view.html"], ["VI", "Bengali", "ভরদুপুরে", "ভরদুপুরে — নীরেন্দ্রনাথ চক্রবর্তী (Class VI Bengali)", "notes/class-vi-bengali-ch1-bhardupure-note-view.html"], ["VI", "Mathematics", "পূর্বপাঠের পুনরালোচনা|Revision of Previous", "পূর্বপাঠের পুনরালোচনা — Class VI Mathematics", "notes/class-vi-mathematics-ch1-purbopather-punoralochona-note-view.html"], ["V", "Mathematics", "আগের পড়া মনে করি", "আগের পড়া মনে করি — Class V Mathematics", "notes/class-v-mathematics-ch1-ager-pora-mone-kori-note-view.html"]];
function apply(){
 var host=window.AEH_DETAILED_NOTES_83;
 if(!host||!host.notes)return false;
 var have={};host.notes.forEach(function(n){have[n[4]]=1;});
 var added=0;
 NEW.forEach(function(n){if(!have[n[4]]){host.notes.push(n);added++;}});
 if(added){var old=document.querySelectorAll('.v119-notes');
  for(var i=0;i<old.length;i++)old[i].remove();}
 window.AEH_DETAILED_NOTES_V133={notes:NEW,added:added,total:host.notes.length};
 return true;}
if(!apply()){var tries=0;var t=setInterval(function(){
 if(apply()||++tries>50){clearInterval(t);
  if(!window.AEH_DETAILED_NOTES_V133&&window.console)
   console.warn('v133 notes: app-v119.js not found; 24 notes not embedded. Load v133 after v119.');}},100);}
})();
