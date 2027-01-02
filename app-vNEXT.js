/* AL AMEEN EDU HELP vNEXT — note+MCQ rekey overlay (2027-01-02).
   LOCAL PACKAGE, NOT DEPLOYED. Deploy as next free version ABOVE
   live v345 (check live head first; renumber file+title+SW together),
   loaded LAST. See DEPLOY.md in this package.
   ROOT CAUSE (audits): chapterLibraryData() returns a FRESH copy on
   every call; inserted Bengali chapter entries carry placeholder
   n/topics while English registry duplicates hold real n/topics and
   the note-regex / MCQ / 3D keys. MCQ chapterQuestions keys on the
   exact English registry title (or bare Bengali literature title);
   Bengali inserted/renamed entries miss and fall back to the
   10-question practice cards (stuHubExamHtml).
   FIX: wrap chapterLibraryData and patch EVERY returned copy —
   merge evidenced Bengali<->English duplicate pairs (Bengali display
   title + its videoId kept, real n/topics copied from English,
   tEn/mcqKey/notePath set; English duplicate removed ONLY if it has
   no unique videoId); English-only entries renamed to Bengali with
   tEn/mcqKey preserved; wrap chapterQuestions translating
   Bengali -> canonical English/bare title (suffix-strip retained),
   retry accepted ONLY on exactly 30 questions (fail-closed);
   stuHubExamHtml blanked on chapter page; AEH_DETAILED_NOTES_83
   tuples widened so regex matches BOTH titles, deduped by path.
   Alias rows: 105 evidenced only (embed ITEMS English aliases /
   local MCQ DATA keys / local note tuples; see alias-table.json).
   Unverified pairs are NOT guessed. No DOM observer; bounded
   retry (300 x 100ms) to stay on top of parallel wrappers;
   idempotent (per-copy WeakSet + annotation + tuple dedupe).
   Marker: window.AEH_NOTE_EXAM_REKEY
   {merged,renamed,missing,ambiguous,keptUniqueVideo,...}. */
(function(){'use strict';
if(window.__aehNoteExamRekeyLoaded)return;
window.__aehNoteExamRekeyLoaded=true;
/* [cls,subject,no,bn,tEn,mcqKey,notePath,englishAliases,bengaliAliases] */
var ALIASES=
[["VI","Mathematics",10,"আবৃত্ত দশমিক সংখ্যা","Recurring Decimal","Recurring Decimal",null,["Recurring Decimal"],["আবৃত্ত দশমিক"]],["VI","Mathematics",11,"সুষম ঘনবস্তু","Regular Solids","Regular Solids",null,["Regular Solids"],[]],["VI","Mathematics",12,"তিনটি সংখ্যার গসাগু ও লসাগু","HCF and LCM","HCF and LCM",null,["HCF and LCM"],["তিনটি সংখ্যার গ.সা.গু. ও ল.সা.গু."]],["VI","Mathematics",13,"তথ্য সাজানো ও বিচার","Data Handling","Data Handling",null,["Data Handling"],[]],["VI","Mathematics",14,"রেখা, রেখাংশ, রশ্মি ও বিন্দু","Lines and Angles","Lines and Angles",null,["Lines and Angles"],["রেখা রেখাংশ রশ্মি ও বিন্দু","রেখা, রেখাংশ"]],["VI","Mathematics",15,"ক্ষেত্রফল ও পরিসীমা নির্ণয়","Area and Perimeter","Area and Perimeter",null,["Area and Perimeter"],["ক্ষেত্রফল ও পরিসীমা"]],["VI","Mathematics",16,"নিয়ন্ত্রিত সংখ্যা ও সংখ্যারেখা","Directed Numbers","Directed Numbers",null,["Directed Numbers"],[]],["VI","Mathematics",17,"জ্যামিতি বাক্সের উপকরণ","Geometry Box","Geometry Box",null,["Geometry Box"],[]],["VI","Mathematics",18,"বর্গমূল","Square Root","Square Root",null,["Square Root"],[]],["VII","Mathematics",4,"পূর্ণসংখ্যার যোগ বিয়োগ গুণ ভাগ","Integers","Integers",null,["Integers"],["পূর্ণসংখ্যা"]],["VII","Mathematics",5,"সূচকের ধারণা","Indices","Indices",null,["Indices"],["সূচক"]],["VII","Mathematics",6,"বীজগাণিতিক প্রক্রিয়া","Algebraic Operations","Algebraic Operations",null,["Algebraic Operations"],[]],["VII","Mathematics",7,"কম্পাসের সাহায্যে নির্দিষ্ট কোণ অঙ্কন","Construction of Specific Angles with Compass","Construction of Specific Angles with Compass",null,["Construction of Specific Angles with Compass","Construction of Specific Angles"],["নির্দিষ্ট কোণ অঙ্কন"]],["VII","Mathematics",8,"ত্রিভুজ অঙ্কন","Construction of Triangles","Construction of Triangles",null,["Construction of Triangles"],[]],["VII","Mathematics",9,"সর্বসমতার ধারণা","Concept of Congruence","Concept of Congruence",null,["Concept of Congruence"],["সর্বসমতা"]],["VII","Mathematics",10,"আসন্ন মান","Approximation","Approximation",null,["Approximation"],[]],["VII","Mathematics",11,"ভগ্নাংশের বর্গমূল","Square Root of Fractions","Square Root of Fractions",null,["Square Root of Fractions"],[]],["VII","Mathematics",12,"বীজগাণিতিক সূত্রাবলি","Algebraic Formulae","Algebraic Formulae",null,["Algebraic Formulae"],["বীজগাণিতিক সূত্রাবলী"]],["VII","Mathematics",13,"সমান্তরাল সরলরেখা ও ভেদক","Parallel Lines and Transversals","Parallel Lines and Transversals",null,["Parallel Lines and Transversals"],["সমান্তরাল সরলরেখা ও ছেদক"]],["VII","Mathematics",14,"ত্রিভুজের ধর্ম","Properties of Triangles","Properties of Triangles",null,["Properties of Triangles"],[]],["VII","Mathematics",15,"সময় ও দূরত্ব","Time and Distance","Time and Distance",null,["Time and Distance"],[]],["VII","Mathematics",16,"দ্বৈত স্তম্ভলেখ","Double Bar Graph","Double Bar Graph",null,["Double Bar Graph"],[]],["VII","Mathematics",17,"আয়তক্ষেত্র ও বর্গক্ষেত্রের ক্ষেত্রফল","Area of Rectangle and Square","Area of Rectangle and Square",null,["Area of Rectangle and Square"],[]],["VII","Mathematics",18,"প্রতিসাম্য","Symmetry","Symmetry",null,["Symmetry"],[]],["VII","Mathematics",19,"উৎপাদকে বিশ্লেষণ","Factorization","Factorization",null,["Factorization","Factorisation"],[]],["VII","Mathematics",20,"চতুর্ভুজের শ্রেণিবিভাগ","Classification of Quadrilaterals","Classification of Quadrilaterals",null,["Classification of Quadrilaterals"],[]],["VII","Mathematics",21,"চতুর্ভুজ অঙ্কন","Construction of Quadrilaterals","Construction of Quadrilaterals",null,["Construction of Quadrilaterals"],[]],["VIII","Bengali",1,"বোঝাপড়া",null,"বোঝাপড়া","notes/class-viii-bengali-ch1-bojhaporha-detailed-note-view.html",[],[]],["VIII","Bengali",2,"অদ্ভুত আতিথেয়তা",null,"অদ্ভুত আতিথেয়তা","notes/class-viii-bengali-ch2-odbhut-atitheyota-detailed-note-view.html",[],[]],["VIII","Bengali",3,"চন্দ্রগুপ্ত",null,"চন্দ্রগুপ্ত","notes/class-viii-bengali-ch3-chandragupta-detailed-note-view.html",[],[]],["VIII","Bengali",4,"বনভোজনের ব্যাপার",null,"বনভোজনের ব্যাপার","notes/class-viii-bengali-ch4-bonbhojoner-byapar-detailed-note-view.html",[],[]],["VIII","Bengali",5,"সবুজ জামা",null,"সবুজ জামা","notes/class-viii-bengali-ch5-sobuj-jama-detailed-note-view.html",[],[]],["VIII","Bengali",6,"চিঠি",null,"চিঠি","notes/class-viii-bengali-ch6-chithi-detailed-note-view.html",[],[]],["VIII","Bengali",7,"পরবাসী",null,"পরবাসী","notes/class-viii-bengali-ch7-porobashi-detailed-note-view.html",[],[]],["VIII","Bengali",8,"পথচলতি",null,"পথচলতি","notes/class-viii-bengali-ch8-pothcholti-detailed-note-view.html",[],[]],["VIII","Bengali",9,"একটি চড়ুই পাখি",null,"একটি চড়ুই পাখি","notes/class-viii-bengali-ch9-ekti-chorui-pakhi-detailed-note-view.html",[],[]],["VIII","Bengali",10,"দাঁড়াও",null,"দাঁড়াও","notes/class-viii-bengali-ch10-dandao-detailed-note-view.html",[],[]],["VIII","Bengali",11,"পল্লীসমাজ",null,"পল্লীসমাজ","notes/class-viii-bengali-ch12-pollisomaj-detailed-note-view.html",[],[]],["VIII","Bengali",12,"ছন্নছাড়া",null,"ছন্নছাড়া","notes/class-viii-bengali-ch11-chhonnchhara-detailed-note-view.html",[],[]],["VIII","Bengali",13,"গাছের কথা",null,"গাছের কথা","notes/class-viii-bengali-ch13-gachher-kotha-detailed-note-view.html",[],[]],["VIII","Bengali",14,"হাওয়ার গান",null,"হাওয়ার গান","notes/class-viii-bengali-ch14-hawar-gaan-detailed-note-view.html",[],[]],["VIII","Bengali",15,"কী করে বুঝব",null,"কী করে বুঝব","notes/class-viii-bengali-ch15-ki-kore-bujhbo-detailed-note-view.html",[],["কি করে বুঝব"]],["VIII","Bengali",17,"নাটোরের কথা",null,null,"notes/class-viii-bengali-ch17-natorer-kotha-detailed-note-view.html",[],[]],["VIII","Bengali",18,"গড়াই নদীর তীরে",null,null,"notes/class-viii-bengali-ch18-gorai-nodir-tire-detailed-note-view.html",[],[]],["VIII","Bengali",19,"জেলখানার চিঠি",null,null,"notes/class-viii-bengali-ch19-jelkhanar-chithi-detailed-note-view.html",[],[]],["VIII","Bengali",20,"স্বাধীনতা",null,null,"notes/class-viii-bengali-ch20-swadhinata-detailed-note-view.html",[],[]],["VIII","Bengali",21,"আদাব",null,null,"notes/class-viii-bengali-ch21-adab-detailed-note-view.html",[],[]],["IX","Bengali",1,"কলিঙ্গদেশে ঝড়-বৃষ্টি",null,"কলিঙ্গদেশে ঝড়-বৃষ্টি",null,[],["কলিঙ্গদেশে ঝড় বৃষ্টি"]],["IX","Bengali",2,"ইলিয়াস",null,"ইলিয়াস",null,[],[]],["IX","Bengali",3,"ধীবর বৃত্তান্ত",null,"ধীবর-বৃত্তান্ত",null,[],["ধীবর-বৃত্তান্ত"]],["IX","Bengali",4,"সাত ভাই চম্পা",null,"সাত ভাই চম্পা",null,[],[]],["IX","Bengali",5,"দাম",null,"দাম",null,[],[]],["IX","Bengali",6,"নব নব সৃষ্টি",null,"নব নব সৃষ্টি",null,[],[]],["IX","Mathematics",16,"দূরত্ব সূত্র","Formula of Distance Between Points","Formula of Distance Between Points","notes/class-ix-mathematics-formula-of-distance-between-points-detailed-note-view.html",["Formula of Distance Between Points","Distance Formula"],["দুটি বিন্দুর দূরত্বের সূত্র"]],["IX","Mathematics",17,"লগারিদম","Logarithm","Logarithm","notes/class-ix-mathematics-logarithm-detailed-note-view.html",["Logarithm"],[]],["IX","Mathematics",18,"আয়তক্ষেত্র বর্গ ত্রিভুজ","Rectangle, Square and Triangle","Rectangle, Square and Triangle","notes/class-ix-mathematics-rectangle-square-and-triangle-detailed-note-view.html",["Rectangle, Square and Triangle"],["আয়ত বর্গ ত্রিভুজের ক্ষেত্রফল"]],["IX","Mathematics",19,"বৃত্তের পরিধি ও ক্ষেত্রফল","Perimeter and Area of Circle","Perimeter and Area of Circle","notes/class-ix-mathematics-perimeter-and-area-of-circle-detailed-note-view.html",["Perimeter and Area of Circle"],[]],["IX","Mathematics",20,"সেট তত্ত্ব","Theory of Sets","Theory of Sets","notes/class-ix-mathematics-theory-of-sets-detailed-note-view.html",["Theory of Sets"],[]],["IX","Mathematics",21,"সম্ভাবনা তত্ত্ব","Theory of Probability","Theory of Probability","notes/class-ix-mathematics-theory-of-probability-detailed-note-view.html",["Theory of Probability"],[]],["X","Geography",1,"বহির্জাত প্রক্রিয়া ও ভূমিরূপ","Exogenetic Processes and Resultant Landforms","Exogenetic Processes and Resultant Landforms",null,["Exogenetic Processes and Resultant Landforms","Exogenetic Processes"],["বহির্জাত প্রক্রিয়া"]],["X","Geography",2,"বায়ুমণ্ডল","Atmosphere","Atmosphere",null,["Atmosphere"],[]],["X","Geography",3,"বারিমণ্ডল","Hydrosphere","Hydrosphere",null,["Hydrosphere"],[]],["X","Geography",4,"বর্জ্য ব্যবস্থাপনা","Waste Management","Waste Management",null,["Waste Management"],[]],["X","Geography",5,"ভারতের প্রাকৃতিক পরিবেশ","India Physical Environment","India Physical Environment",null,["India Physical Environment"],["ভারত: প্রাকৃতিক পরিবেশ"]],["X","Geography",6,"ভারতের অর্থনৈতিক পরিবেশ","India Economic Environment","India Economic Environment",null,["India Economic Environment"],["ভারত: অর্থনৈতিক পরিবেশ"]],["X","Geography",7,"উপগ্রহ চিত্র ও ভূবৈচিত্র্যসূচক মানচিত্র","Satellite Imagery","Satellite Imagery",null,["Satellite Imagery"],["উপগ্রহ চিত্র"]],["X","History",1,"ইতিহাসের ধারণা","Ideas of History","Ideas of History",null,["Ideas of History"],[]],["X","History",5,"বিকল্প চিন্তা ও উদ্যোগ","Alternative Ideas and Initiatives","Alternative Ideas and Initiatives",null,["Alternative Ideas and Initiatives"],[]],["X","History",6,"কৃষক, শ্রমিক ও বামপন্থী আন্দোলন","Peasant, Working Class and Left Movements in 20th Century India","Peasant, Working Class and Left Movements in 20th Century India",null,["Peasant, Working Class and Left Movements in 20th Century India","Peasant, Working Class and Left Movements"],["কৃষক-শ্রমিক-বামপন্থী আন্দোলন"]],["X","History",7,"নারী, ছাত্র ও প্রান্তিক আন্দোলন","Movements Organized by Women, Students and Marginal People in 20th Century India","Movements Organized by Women, Students and Marginal People in 20th Century India",null,["Movements Organized by Women, Students and Marginal People in 20th Century India","Movements Organized by Women"],["নারী-ছাত্র-প্রান্তিক আন্দোলন"]],["X","History",8,"উত্তর-ঔপনিবেশিক ভারত","Post-Colonial India","Post-Colonial India",null,["Post-Colonial India"],[]],["X","Life Science",1,"জীবজগতে নিয়ন্ত্রণ ও সমন্বয়","Control and Co-ordination","Control and Co-ordination",null,["Control and Coordination","Control and Co-ordination"],["নিয়ন্ত্রণ ও সমন্বয়"]],["X","Life Science",2,"জীবনের প্রবহমানতা","Continuity of Life","Continuity of Life",null,["Continuity of Life"],[]],["X","Life Science",3,"বংশগতি","Heredity","Heredity",null,["Heredity"],[]],["X","Life Science",4,"অভিব্যক্তি ও অভিযোজন","Evolution and Adaptation","Evolution and Adaptation",null,["Evolution and Adaptation"],["অভিব্যক্তি"]],["X","Life Science",5,"পরিবেশ, সম্পদ ও তাদের সংরক্ষণ","Environment and Conservation","Environment and Conservation",null,["Environment and Conservation"],["পরিবেশ সম্পদ সংরক্ষণ","পরিবেশ, সম্পদ ও তার সংরক্ষণ"]],["X","Mathematics",1,"দ্বিঘাত সমীকরণ","Quadratic Equations","Quadratic Equations",null,["Quadratic Equation","Quadratic Equations"],[]],["X","Mathematics",2,"সরল সুদকষা","Simple Interest","Simple Interest",null,["Simple Interest"],["সরল সুদ"]],["X","Mathematics",3,"বৃত্ত সম্পর্কিত উপপাদ্য","Theorems Related to Circle","Theorems Related to Circle",null,["Circle Theorems","Theorems Related to Circle"],["বৃত্তের উপপাদ্য"]],["X","Mathematics",4,"আয়তঘন","Rectangular Parallelepiped","Rectangular Parallelepiped",null,["Rectangular Parallelepiped","Cuboid"],[]],["X","Mathematics",5,"অনুপাত ও সমানুপাত","Ratio and Proportion","Ratio and Proportion",null,["Ratio and Proportion"],[]],["X","Mathematics",6,"চক্রবৃদ্ধি সুদ","Compound Interest","Compound Interest",null,["Compound Interest"],[]],["X","Mathematics",7,"বৃত্তস্থ কোণ","Angles in a Circle","Angles in a Circle",null,["Angles in a Circle"],["বৃত্তস্থ কোণ সম্পর্কিত উপপাদ্য"]],["X","Mathematics",8,"লম্ব বৃত্তাকার চোঙ","Right Circular Cylinder","Right Circular Cylinder",null,["Right Circular Cylinder"],[]],["X","Mathematics",9,"দ্বিঘাত করণী","Quadratic Surds","Quadratic Surds",null,["Quadratic Surds"],[]],["X","Mathematics",10,"বৃত্তস্থ চতুর্ভুজ","Cyclic Quadrilateral","Cyclic Quadrilateral",null,["Cyclic Quadrilateral"],[]],["X","Mathematics",11,"ত্রিভুজের পরিবৃত্ত ও অন্তর্বৃত্ত অঙ্কন","Circumcircle and Incircle","Circumcircle and Incircle",null,["Circumcircle and Incircle"],["পরিবৃত্ত ও অন্তর্বৃত্ত অঙ্কন"]],["X","Mathematics",12,"গোলক","Sphere","Sphere",null,["Sphere"],[]],["X","Mathematics",13,"ভেদ","Variation","Variation",null,["Variation"],[]],["X","Mathematics",14,"অংশীদারি কারবার","Partnership Business","Partnership Business",null,["Partnership Business"],[]],["X","Mathematics",15,"বৃত্তের স্পর্শক উপপাদ্য","Tangent Theorems","Tangent Theorems",null,["Tangent Theorems"],["স্পর্শক উপপাদ্য"]],["X","Mathematics",16,"লম্ব বৃত্তাকার শঙ্কু","Right Circular Cone","Right Circular Cone",null,["Right Circular Cone"],[]],["X","Mathematics",17,"বৃত্তের স্পর্শক অঙ্কন","Tangent Construction","Tangent Construction",null,["Tangent Construction"],["স্পর্শক অঙ্কন"]],["X","Mathematics",18,"সদৃশতা","Similarity","Similarity",null,["Similarity"],[]],["X","Mathematics",19,"বিভিন্ন ঘনবস্তু সংক্রান্ত বাস্তব সমস্যা","Solid Objects","Solid Objects",null,["Solid Objects"],["বিভিন্ন ঘনবস্তু"]],["X","Mathematics",20,"ত্রিকোণমিতি কোণ পরিমাপের ধারণা","Angle Measurement","Angle Measurement",null,["Angle Measurement"],["ত্রিকোণমিতি: কোণ পরিমাপের ধারণা","কোণ পরিমাপের ধারণা"]],["X","Mathematics",21,"মধ্যসমানুপাতী অঙ্কন","Mean Proportional","Mean Proportional",null,["Mean Proportional"],["মধ্যসমানুপাতী"]],["X","Physical Science",1,"পরিবেশের জন্য ভাবনা","Concerns About Our Environment","Concerns About Our Environment",null,["Concerns About Our Environment"],[]],["X","Physical Science",2,"গ্যাসের আচরণ","Behaviour of Gases","Behaviour of Gases",null,["Behaviour of Gases"],[]],["X","Physical Science",3,"রাসায়নিক গণনা","Chemical Calculations","Chemical Calculations",null,["Chemical Calculations"],[]],["X","Physical Science",4,"তাপের ঘটনাসমূহ","Thermal Phenomena","Thermal Phenomena",null,["Thermal Phenomena"],["তাপের ঘটনা"]],["X","Physical Science",5,"আলো","Light","Light",null,["Light"],[]],["X","Physical Science",6,"চলতড়িৎ","Current Electricity","Current Electricity",null,["Current Electricity"],[]],["X","Physical Science",7,"পরমাণুর নিউক্লিয়াস","Atomic Nucleus","Atomic Nucleus",null,["Atomic Nucleus"],["নিউক্লিয়াস"]],["X","Physical Science",8,"পর্যায় সারণি","Periodic Table","Periodic Table",null,["Periodic Table"],["পর্যায়সারণি"]]]
;
var SPELLING={'পাড়াগাঁর দু-পহর ভালোবাসি':'পাড়াগাঁর দু-প্রহর ভালোবাসি',
 'কী করে বুঝবো':'কী করে বুঝব','চড়ুই পাখি':'একটি চড়ুই পাখি',
 'আয় আরো বেঁধে বেঁধে থাকি':'আয় আরও বেঁধে বেঁধে থাকি',
 'Hunting Snake':'The Hunting Snake','Tom Finds a Mother':'Tom Loses a Tooth'};
var STATUS={version:'note-exam-rekey-2027-01-02',rows:ALIASES.length,
 merged:[],renamed:[],missing:[],ambiguous:[],keptUniqueVideo:[],
 mergedCount:0,renamedCount:0,missingCount:0,ambiguousCount:0,
 wraps:0,mcqWraps:0,mcqRetries:0,mcqFixed:0,noteTuplesAdded:0,lastMcq:null};
window.AEH_NOTE_EXAM_REKEY=STATUS;
function clean(t){t=String(t==null?'':t);if(t.normalize)t=t.normalize('NFC');
 return t.replace(/[\u200B-\u200D\uFEFF]/g,'').replace(/\s+/g,' ').trim();}
function starts(t,n){if(!t||!n)return false;t=clean(t);n=clean(n);
 return t===n||t.indexOf(n+' ')===0||t.indexOf(n+' (')===0||
  t.indexOf(n+' —')===0||t.indexOf(n+' -')===0||t.indexOf(n+':')===0||
  t.indexOf(n+',')===0;}
function rowId(r){return r[0]+'|'+r[1]+'|'+(r[2]||'')+'|'+r[3];}
function isPlaceholder(e){
 if(!e)return true;
 var n=e.n;
 if(Array.isArray(n)&&n.length===1&&typeof n[0]==='string'&&
    n[0].indexOf('Video class')>=0)return true;
 return !n||(Array.isArray(n)&&n.length===0);}
function annotate(e,r){
 if(r[4])e.tEn=r[4]; if(r[5])e.mcqKey=r[5]; if(r[6])e.notePath=r[6];
 e.__rekey=rowId(r);}
var patchedCopies=(typeof WeakSet!=='undefined')?new WeakSet():null;
function patchData(d){
 if(!d||typeof d!=='object')return d;
 if(patchedCopies){if(patchedCopies.has(d))return d;patchedCopies.add(d);}
 var merged=[],renamed=[],missing=[],ambiguous=[],kept=[];
 ALIASES.forEach(function(r){
  var list=(d[r[0]]&&Array.isArray(d[r[0]][r[1]]))?d[r[0]][r[1]]:null;
  if(!list){missing.push(rowId(r));return;}
  var bnNames=[r[3]].concat(r[8]||[]),
      enNames=(r[4]?[r[4]]:[]).concat(r[7]||[]);
  var bnE=[],enE=[];
  list.forEach(function(e){
   if(!e||typeof e.t!=='string')return;
   if(e.__rekey===rowId(r)){bnE.push(e);return;}
   if(bnNames.some(function(n){return starts(e.t,n);}))bnE.push(e);
   else if(enNames.some(function(n){return starts(e.t,n);}))enE.push(e);});
  if(bnE.length>1||enE.length>1){ambiguous.push(rowId(r));return;}
  var bn=bnE[0]||null,en=enE[0]||null;
  if(bn&&en){
   if(en.videoId&&bn.videoId&&en.videoId!==bn.videoId){
    /* unique video on duplicate: never remove it */
    if(isPlaceholder(bn)&&!isPlaceholder(en)){bn.n=en.n;bn.topics=en.topics;}
    annotate(bn,r);kept.push(rowId(r));renamed.push(rowId(r));return;}
   if(!bn.videoId&&en.videoId)bn.videoId=en.videoId;
   if(!isPlaceholder(en)){bn.n=en.n;if(en.topics)bn.topics=en.topics;}
   else if(en.topics&&(!bn.topics||bn.topics.length<=1))bn.topics=en.topics;
   Object.keys(en).forEach(function(k){
    if(k!=='t'&&k!=='videoId'&&bn[k]===undefined)bn[k]=en[k];});
   bn.t=r[3];annotate(bn,r);
   list.splice(list.indexOf(en),1);merged.push(rowId(r));return;}
  if(bn){annotate(bn,r);renamed.push(rowId(r));return;}
  if(en){en.tOriginal=en.t;en.t=r[3];annotate(en,r);
   renamed.push(rowId(r));return;}
  missing.push(rowId(r));});
 STATUS.merged=merged;STATUS.renamed=renamed;STATUS.missing=missing;
 STATUS.ambiguous=ambiguous;STATUS.keptUniqueVideo=kept;
 STATUS.mergedCount=merged.length;STATUS.renamedCount=renamed.length;
 STATUS.missingCount=missing.length;STATUS.ambiguousCount=ambiguous.length;
 return d;}
function candidates(rawTitle,cls,subject,chapter){
 var out=[],seen={};
 function add(x){x=clean(x);if(x&&!seen[x]){seen[x]=1;out.push(x);
  if(SPELLING[x]&&!seen[SPELLING[x]]){seen[SPELLING[x]]=1;out.push(SPELLING[x]);}}}
 if(chapter){add(chapter.mcqKey);add(chapter.tEn);}
 var t=clean(rawTitle);
 ALIASES.forEach(function(r){
  if(String(cls)!==r[0]||String(subject)!==r[1])return;
  var names=[r[3],r[4],r[5]].concat(r[7]||[],r[8]||[]);
  if(names.some(function(n){return n&&starts(t,n);})){
   add(r[5]);add(r[4]);(r[7]||[]).forEach(add);(r[8]||[]).forEach(add);add(r[3]);}});
 var noParen=t.replace(/\s*\([^()]*\)\s*$/,'');
 add(noParen);add(noParen.split(/\s+[—–-]\s+/)[0]);
 add(t.split(/\s+[—–-]\s+/)[0]);
 add(noParen.replace(/^(অধ্যায়|Chapter|Lesson)\s*[০-৯0-9]+\s*[:.\-—]\s*/i,'')
   .split(/\s+[—–-]\s+/)[0]);
 add(t);return out;}
function qCount(data){return (data&&Array.isArray(data.qs))?data.qs.length:0;}
function escRe(s){return String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
 .replace(/ /g,'\\ ');}
function ensureNoteTuples(){
 var h=window.AEH_DETAILED_NOTES_83;
 if(!h||!Array.isArray(h.notes))return false;
 var have={};
 h.notes.forEach(function(n){if(n&&n[4])have[n[0]+'|'+n[1]+'|'+n[4]+'|'+n[2]]=1;});
 function addTuple(cls,sub,title,label,path){
  var re='^'+escRe(title)+'( —.*)?$',key=cls+'|'+sub+'|'+path+'|'+re;
  if(have[key])return;have[key]=1;
  h.notes.push([cls,sub,re,label||'Complete Detailed Note',path]);
  STATUS.noteTuplesAdded++;}
 ALIASES.forEach(function(r){
  var titles=[r[3]];if(r[4])titles.push(r[4]);
  /* widen any live tuple matching one title to the other, same path */
  h.notes.slice().forEach(function(n){
   if(!n||n[0]!==r[0]||n[1]!==r[1]||!n[4])return;
   var rx;try{rx=new RegExp(n[2]);}catch(_){return;}
   var hits=titles.filter(function(x){return rx.test(x);});
   if(hits.length===1)titles.forEach(function(x){
    if(x!==hits[0])addTuple(r[0],r[1],x,n[3],n[4]);});});
  if(r[6])titles.forEach(function(x){
   addTuple(r[0],r[1],x,'Complete Detailed Note',r[6]);});});
 return true;}
var rewraps=0;
function install(){
 var a=window.AEH;if(!a)return false;
 if(typeof a.chapterLibraryData==='function'&&
    !a.chapterLibraryData._aehRekey&&rewraps<40){
  rewraps++;STATUS.wraps=rewraps;
  var prevLib=a.chapterLibraryData;
  var wrappedLib=function(){return patchData(prevLib.apply(this,arguments));};
  wrappedLib._aehRekey=true;a.chapterLibraryData=wrappedLib;}
 if(typeof a.chapterQuestions==='function'&&
    !a.chapterQuestions._aehRekey&&rewraps<40){
  STATUS.mcqWraps++;
  var prevQ=a.chapterQuestions;
  var wrappedQ=function(cls,subject,index,c){
   var chapter=c;
   if((!chapter||!chapter.t)&&this&&this.clibChapters){
    try{var l=this.clibChapters(cls,subject);
        if(l&&l[index])chapter=l[index];}catch(_){}}
   var data=prevQ.call(this,cls,subject,index,chapter);
   if(qCount(data)>=30||!chapter||!chapter.t)return data;
   var cands=candidates(chapter.t,cls,subject,chapter);
   for(var i=0;i<cands.length;i++){
    if(cands[i]===clean(chapter.t))continue;
    STATUS.mcqRetries++;
    var copy={};for(var k in chapter)copy[k]=chapter[k];copy.t=cands[i];
    var retry=null;
    try{retry=prevQ.call(this,cls,subject,index,copy);}catch(_){}
    if(qCount(retry)===30){STATUS.mcqFixed++;
     STATUS.lastMcq={cls:String(cls),subject:String(subject),
      title:String(chapter.t),matched:cands[i],count:30};
     return retry;}}
   STATUS.lastMcq={cls:String(cls),subject:String(subject),
    title:String(chapter.t),matched:null,count:qCount(data)};
   return data;};
  wrappedQ._aehRekey=true;a.chapterQuestions=wrappedQ;}
 if(typeof a.stuHubExamHtml==='function'&&!a.stuHubExamHtml._aehRekeyRemoved){
  var removed=function(){return '';};
  removed._aehRekeyRemoved=true;a.stuHubExamHtml=removed;}
 ensureNoteTuples();
 return !!(a.chapterLibraryData&&a.chapterLibraryData._aehRekey&&
           a.chapterQuestions&&a.chapterQuestions._aehRekey);}
install();
var tries=0,iv=setInterval(function(){
 install();if(++tries>300)clearInterval(iv);},100);
if(typeof document!=='undefined'&&document.addEventListener)
 document.addEventListener('DOMContentLoaded',function(){install();});
})();
