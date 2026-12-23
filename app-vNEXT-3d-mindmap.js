/* AL AMEEN EDU HELP — 3D Interactive + Chapter Mind Map overlay (2026-12-23)
   Load LAST (after v179 + 3D registry + Three.js batch1/2 overlays), rename
   app-vNEXT -> next free app-vNNN on merge. NO upload done by this file.

   Rules enforced:
   1. EXACT class|subject|chapter registry only. A chapter NEVER borrows
      another chapter/subject model.
   2. Previous model is CLEARED on every chapter change (stale-mount bug:
      v149 set stage.dataset.aeh3d once and never cleared it; v179 patched
      the label/controls, this overlay also tears down mind-map, controls,
      Three.js boxes of a mismatched key and cancels its own RAF/listeners).
   3. Unknown chapter (no exact key) OR cross-subject sim type (subject
      guard below) => NO generic globe/cube/story model. Instead the
      chapter's own Mind Map is the 3D Interactive content.
   4. EVERY chapter gets a Mind Map in the 3D Interactive option, built
      from that chapter's own key terms / key points (chapter.n, .keyTerms,
      .terms, .keywords when present) else from its exact title.
   5. Solve interaction: slider = step-reveal / spread, toggles = labels,
      details, Solve mode (hide answers, tap card to check, mark solved),
      drag = move concept cards (lines follow) + drag board = pseudo-3D tilt.
*/
(function () {
'use strict';
if (window.__aeh3dMindmap) return; window.__aeh3dMindmap = true;

/* Exact registry: 504 entries from 3d-registry/sim-registry.json with the
   three v179 corrections baked in (Compound Interest molecule-bond ->
   interest-growth, Ratio and Proportion -> interest-growth,
   Concerns About Our Environment -> ecosystem). */
var REG = {"IX|Bengali|Answering Poetry Questions": "story-scene", "IX|Bengali|Answering Prose Questions (Sahitya Sanchayan)": "story-scene", "IX|Bengali|Bangla Shabda Bhandar (বাংলা শব্দভাণ্ডার)": "sound-wave", "IX|Bengali|Bhabartha Likhan (ভাবার্থ লিখন)": "writing-format", "IX|Bengali|Bhabsamprasaran (ভাবসম্প্রসারণ)": "writing-format", "IX|Bengali|Dhwani and Dhwani Paribartan (ধ্বনি ও ধ্বনি পরিবর্তন)": "grammar-tree", "IX|Bengali|Galpo Likhan (গল্প লিখন)": "writing-format", "IX|Bengali|Prabandha Rachana (প্রবন্ধ রচনা)": "writing-format", "IX|Bengali|Sandhi (সন্ধি)": "grammar-tree", "IX|Bengali|Sarangsha Likhan (সারাংশ লিখন)": "writing-format", "IX|Bengali|Shabda Gathan: Upsarga and Pratyay (শব্দগঠন)": "sound-wave", "IX|Bengali|Shabda and Pad (শব্দ ও পদ)": "sound-wave", "IX|Bengali|Supplementary Reader: How to Answer": "story-scene", "IX|English|A Day in the Zoo": "story-scene", "IX|English|A Shipwrecked Sailor": "story-scene", "IX|English|All About a Dog": "story-scene", "IX|English|All Summer in a Day": "story-scene", "IX|English|Autumn": "story-scene", "IX|English|Clauses and Sentence Types": "sentence-transform", "IX|English|His First Flight": "story-scene", "IX|English|Letter Writing: Formal and Informal": "writing-format", "IX|English|Mild the Mist upon the Hill": "story-scene", "IX|English|Narration Change": "sentence-transform", "IX|English|Notice and Report Writing": "writing-format", "IX|English|Nouns: Kinds, Number and Gender": "sentence-transform", "IX|English|Paragraph Writing": "writing-format", "IX|English|Phrasal Verbs": "preposition-table-ball", "IX|English|Process, Biography and Summary Writing": "writing-format", "IX|English|Pronouns and Adjectives": "sentence-transform", "IX|English|Seen Comprehension: How to Answer": "writing-format", "IX|English|Story and Dialogue Writing": "writing-format", "IX|English|Tales of Bhola Grandpa": "story-scene", "IX|English|Tense and Verb Forms": "sentence-transform", "IX|English|The Hunting Snake": "story-scene", "IX|English|The North Ship": "story-scene", "IX|English|The Price of Bananas": "story-scene", "IX|English|Tom Loses a Tooth": "story-scene", "IX|English|Transformation of Sentences": "sentence-transform", "IX|Geography|Determination of Location of a Place on the Earth Surface": "map-scale", "IX|Geography|Earth as a Planet": "earth-orbit", "IX|Geography|Geomorphic Processes and Landforms of the Earth": "landform", "IX|Geography|Hazards and Disasters": "earth-globe", "IX|Geography|Maps and Scale": "map-scale", "IX|Geography|Movements of the Earth": "timeline-history", "IX|Geography|Resources of India": "ecosystem", "IX|Geography|Weathering": "atmosphere-layers", "IX|Geography|West Bengal": "map-scale", "IX|History|Europe in the 19th Century: Conflict of Monarchical and Nationalist Ideas": "timeline-history", "IX|History|Europe in the Twentieth Century": "timeline-history", "IX|History|Industrial Revolution, Colonialism and Imperialism": "timeline-history", "IX|History|Revolutionary Ideals, Napoleonic Empire and Nationalism": "timeline-history", "IX|History|Some Aspects of the French Revolution": "timeline-history", "IX|History|The League of Nations and the United Nations Organisation": "timeline-history", "IX|History|The Second World War and its Aftermath": "timeline-history", "IX|Life Science|Biology and Human Welfare": "ecosystem", "IX|Life Science|Environment and Its Resources": "ecosystem", "IX|Life Science|Levels of Organisation of Life": "cell", "IX|Life Science|Life and Its Diversity": "ecosystem", "IX|Life Science|Physiological Processes of Life": "body-system", "IX|Mathematics|Application of Pythagoras Theorem": "geometry-triangle", "IX|Mathematics|Construction": "geometry-triangle", "IX|Mathematics|Different Properties of Parallelogram": "geometry-triangle", "IX|Mathematics|Factorization": "algebra-graph", "IX|Mathematics|Formula of Distance Between Points": "algebra-graph", "IX|Mathematics|Frequency Distribution": "statistics-chart", "IX|Mathematics|Graphs and Charts": "statistics-chart", "IX|Mathematics|Logarithm": "number-line", "IX|Mathematics|Perimeter and Area of Circle": "geometry-circle", "IX|Mathematics|Polynomials": "algebra-graph", "IX|Mathematics|Profit and Loss": "interest-growth", "IX|Mathematics|Real Numbers": "number-line", "IX|Mathematics|Rectangle, Square and Triangle": "geometry-triangle", "IX|Mathematics|Solution of Linear Simultaneous Equation": "molecule-bond", "IX|Mathematics|Theorems Regarding Intercepts and Mid-points": "geometry-triangle", "IX|Mathematics|Theorems of Concurrency": "geometry-triangle", "IX|Mathematics|Theorems on Area": "algebra-graph", "IX|Mathematics|Theory of Indices": "number-line", "IX|Mathematics|Theory of Probability": "probability-dice", "IX|Mathematics|Theory of Sets": "set-venn", "IX|Mathematics|Two Dimensional Graph": "statistics-chart", "IX|Physical Science|Acids, Bases and Salts": "molecule-bond", "IX|Physical Science|Atomic Structure": "atom", "IX|Physical Science|Force and Motion": "force-motion", "IX|Physical Science|Heat": "heat-expansion", "IX|Physical Science|Matter: Structure and Properties": "molecule-bond", "IX|Physical Science|Measurement": "force-motion", "IX|Physical Science|Mole Concept": "molecule-bond", "IX|Physical Science|Separation of Components of a Mixture": "molecule-bond", "IX|Physical Science|Solution": "molecule-bond", "IX|Physical Science|Sound": "sound-wave", "IX|Physical Science|Water": "molecule-bond", "IX|Physical Science|Work, Power and Energy": "force-motion", "VIII|Bengali|Answering Sahitya Mela and Pather Panchali Questions": "story-scene", "VIII|Bengali|Bachya Paribartan Parichay (বাচ্য)": "grammar-tree", "VIII|Bengali|Bakya Paribartan: Saral, Jatil, Jougik": "grammar-tree", "VIII|Bengali|Bakya Sankochan: Ek Kathay Prakash": "grammar-tree", "VIII|Bengali|Bhabartha, Sarangsha and Bhabsamprasaran": "writing-format", "VIII|Bengali|Dal Bishleshan and Dhwani Paribartan (দল বিশ্লেষণ)": "grammar-tree", "VIII|Bengali|Karak, Bibhakti and Anusarga": "grammar-tree", "VIII|Bengali|Patra, Pratibedan and Sanglap": "writing-format", "VIII|Bengali|Prabandha Rachana (প্রবন্ধ রচনা)": "writing-format", "VIII|Bengali|Sadhu-Chalit Rupantar (সাধু-চলিত রূপান্তর)": "grammar-tree", "VIII|Bengali|Samas: All Types (সমাস)": "grammar-tree", "VIII|Bengali|Shabda Gathan: Upsarga, Pratyay, Sandhi Revision": "grammar-tree", "VIII|English|An April Day": "story-scene", "VIII|English|Articles, Prepositions and Phrasal Verbs": "preposition-table-ball", "VIII|English|Clauses and Sentence Types": "sentence-transform", "VIII|English|Clouds": "story-scene", "VIII|English|Dialogue and Letter Writing": "writing-format", "VIII|English|Infinitives, Gerunds and Participles": "sentence-transform", "VIII|English|Midnight Express": "story-scene", "VIII|English|Narration Change": "sentence-transform", "VIII|English|Notice and Summary Writing": "writing-format", "VIII|English|Princess September": "story-scene", "VIII|English|Seen and Unseen Comprehension": "writing-format", "VIII|English|Someone": "story-scene", "VIII|English|Story, Paragraph and Answering Blossoms Questions": "writing-format", "VIII|English|Summer Friends": "story-scene", "VIII|English|Tales of Childhood": "story-scene", "VIII|English|Tense and Verb Forms: Advanced Practice": "sentence-transform", "VIII|English|The Great Escape": "story-scene", "VIII|English|The Happy Prince": "story-scene", "VIII|English|The King's Tale": "story-scene", "VIII|English|The Man Who Planted Trees": "story-scene", "VIII|English|The Sea": "story-scene", "VIII|English|The Wind Cap": "story-scene", "VIII|English|Transformation of Sentences": "sentence-transform", "VIII|English|Vocabulary: Synonyms, Antonyms and Homophones": "sentence-transform", "VIII|English|Voice Change": "sentence-transform", "VIII|Geography|Climatic Regions": "atmosphere-layers", "VIII|Geography|Cloud and Rain": "atmosphere-layers", "VIII|Geography|Human Activities and Environmental Degradation": "ecosystem", "VIII|Geography|Interior of the Earth": "landform", "VIII|Geography|Neighbouring Countries of India and Relations with Them": "map-scale", "VIII|Geography|North America": "map-scale", "VIII|Geography|Oceania": "water-cycle", "VIII|Geography|Pressure Belts and Winds": "force-motion", "VIII|Geography|Rocks": "landform", "VIII|Geography|South America": "map-scale", "VIII|Geography|Unstable Earth": "landform", "VIII|History|Character of the Colonial Economy": "timeline-history", "VIII|History|Concept of History": "timeline-history", "VIII|History|Early Development of Nationalism": "timeline-history", "VIII|History|Establishment of Colonial Authority": "timeline-history", "VIII|History|From Communalism to Partition": "timeline-history", "VIII|History|Ideals and Evolution of India's National Movement": "ecosystem", "VIII|History|Indian Constitution: Democratic Structure and Citizen's Rights": "map-scale", "VIII|History|Reaction to Colonial Rule: Cooperation and Rebellion": "timeline-history", "VIII|History|Rise of Regional Powers": "timeline-history", "VIII|Life Science|Biodiversity, Environmental Crisis and Conservation of Endangered Animals": "ecosystem", "VIII|Life Science|Endocrine System and Adolescence": "dna", "VIII|Life Science|Environment Around Us and Plant Kingdom": "ecosystem", "VIII|Life Science|Human Food and Food Production": "body-system", "VIII|Life Science|Structure of Living Organisms": "cell", "VIII|Life Science|World of Microbes": "cell", "VIII|Mathematics|Complementary, Supplementary and Adjacent Angles": "geometry-triangle", "VIII|Mathematics|Concept of Rational Numbers": "interest-growth", "VIII|Mathematics|Concept of Vertically Opposite Angles": "geometry-triangle", "VIII|Mathematics|Construction of Parallel Lines": "geometry-triangle", "VIII|Mathematics|Construction of Triangles": "geometry-triangle", "VIII|Mathematics|Determination of Cube": "solid-3d", "VIII|Mathematics|Division of a Line Segment into Equal Parts": "geometry-triangle", "VIII|Mathematics|Factorization of Algebraic Expressions": "algebra-graph", "VIII|Mathematics|Formation and Solution of Equations": "molecule-bond", "VIII|Mathematics|Geometric Proofs": "geometry-triangle", "VIII|Mathematics|Graph": "statistics-chart", "VIII|Mathematics|HCF and LCM of Algebraic Expressions": "algebra-graph", "VIII|Mathematics|Mixture": "molecule-bond", "VIII|Mathematics|Multiplication and Division of Polynomials": "algebra-graph", "VIII|Mathematics|Percentage": "interest-growth", "VIII|Mathematics|Pie Chart": "statistics-chart", "VIII|Mathematics|Properties of Parallel Lines and Transversals": "geometry-triangle", "VIII|Mathematics|Relation between Two Sides of a Triangle and their Opposite Angles": "geometry-triangle", "VIII|Mathematics|Revision of Previous Lessons": "algebra-graph", "VIII|Mathematics|Rule of Three": "interest-growth", "VIII|Mathematics|Simplification of Algebraic Expressions": "algebra-graph", "VIII|Mathematics|Time and Work": "interest-growth", "VIII|Mathematics|Verification of the Relation between Angles and Sides of a Triangle": "geometry-triangle", "VIII|Physical Science|Analysis of Natural Phenomenon": "molecule-bond", "VIII|Physical Science|Element, Compound and Chemical Reaction": "molecule-bond", "VIII|Physical Science|Know About Some Common Gases": "molecule-bond", "VIII|Physical Science|Occurrence of Carbon and its Compounds in Nature": "molecule-bond", "VIII|Physical Science|Physical Environment: Force and Pressure": "force-motion", "VIII|Physical Science|Physical Environment: Forces Active Without Contact": "force-motion", "VIII|Physical Science|Physical Environment: Heat": "heat-expansion", "VIII|Physical Science|Physical Environment: Light": "prism-light", "VII|Bengali|Answering Sahitya Mela and Maku Questions": "story-scene", "VII|Bengali|Bakya Gathan and Biram Chinha": "grammar-tree", "VII|Bengali|Bhabartha, Bhabsamprasaran and Sarangsha": "writing-format", "VII|Bengali|Ek Kathay Prakash and Bagdhara": "grammar-tree", "VII|Bengali|Karak and Bibhakti: Prathamik Dharana": "grammar-tree", "VII|Bengali|Kriya: Kal, Purush and Bhab": "grammar-tree", "VII|Bengali|Pad Parichay and Rupantar (পদ পরিচয়)": "grammar-tree", "VII|Bengali|Paragraph, Letter and Story Writing": "writing-format", "VII|Bengali|Samarthak and Biporit Shabda": "grammar-tree", "VII|Bengali|Sandhi: Swara and Byanjan (সন্ধি)": "timeline-history", "VII|Bengali|Shabda Gathan: Tatsama, Tadbhaba, Deshi, Bideshi": "grammar-tree", "VII|English|Articles, Prepositions and Phrasal Verbs": "preposition-table-ball", "VII|English|Joining Sentences and Linkers": "sentence-transform", "VII|English|Modals and Subject-Verb Agreement": "sentence-transform", "VII|English|Narration: Direct and Indirect Speech": "sentence-transform", "VII|English|Paragraph, Letter and Biography Writing": "writing-format", "VII|English|Parts of Speech and Noun Classification": "sentence-transform", "VII|English|Seen and Unseen Comprehension": "writing-format", "VII|English|Story, Dialogue and Answering Blossoms Questions": "writing-format", "VII|English|Tense: Simple, Continuous and Perfect": "sentence-transform", "VII|English|Vocabulary: Word Formation and Opposites": "sentence-transform", "VII|English|Voice Change: Introduction": "sentence-transform", "VII|Geography|Air Pressure": "force-motion", "VII|Geography|Continent of Africa": "earth-globe", "VII|Geography|Continent of Asia": "earth-globe", "VII|Geography|Continent of Europe": "earth-globe", "VII|Geography|Earth's Revolution": "timeline-history", "VII|Geography|Landforms": "landform", "VII|Geography|Location of a Place on the Earth's Surface": "map-scale", "VII|Geography|River": "water-cycle", "VII|Geography|Rock and Soil": "landform", "VII|Geography|Soil Pollution": "earth-globe", "VII|Geography|Water Pollution": "molecule-bond", "VII|History|Cities, Merchants and Trade": "timeline-history", "VII|History|Concept of History": "timeline-history", "VII|History|Crisis of the Mughal Empire": "timeline-history", "VII|History|Indian Political History: 7th-12th Century": "timeline-history", "VII|History|Indian Society, Economy and Culture: 7th-12th Century": "map-scale", "VII|History|Lifestyle and Culture: Sultanate and Mughal Period": "timeline-history", "VII|History|The Delhi Sultanate: Turko-Afghan Rule": "timeline-history", "VII|History|The Mughal Empire": "timeline-history", "VII|History|Today's India: Government, Democracy and Self-Governance": "map-scale", "VII|Life Science|Crisis of Environment, Plants and Conservation": "ecosystem", "VII|Life Science|Environment and Public Health": "ecosystem", "VII|Life Science|Human Food": "body-system", "VII|Life Science|Morphological Diversity and Functions of Living Components of Environment": "ecosystem", "VII|Mathematics|Addition, Subtraction, Multiplication and Division of Integers": "algebra-graph", "VII|Mathematics|Algebraic Formulae": "algebra-graph", "VII|Mathematics|Algebraic Operations": "algebra-graph", "VII|Mathematics|Approximation": "algebra-graph", "VII|Mathematics|Area of Rectangle and Square": "geometry-triangle", "VII|Mathematics|Classification of Quadrilaterals": "algebra-graph", "VII|Mathematics|Concept of Congruence": "algebra-graph", "VII|Mathematics|Concept of Indices": "number-line", "VII|Mathematics|Construction of Quadrilaterals": "geometry-triangle", "VII|Mathematics|Construction of Specific Angles with Compass": "geometry-triangle", "VII|Mathematics|Construction of Triangles": "geometry-triangle", "VII|Mathematics|Double Bar Graph": "statistics-chart", "VII|Mathematics|Factorization": "algebra-graph", "VII|Mathematics|Formation and Solution of Equations": "molecule-bond", "VII|Mathematics|Parallel Lines and Transversals": "geometry-triangle", "VII|Mathematics|Properties of Triangles": "geometry-triangle", "VII|Mathematics|Proportion": "interest-growth", "VII|Mathematics|Ratio": "interest-growth", "VII|Mathematics|Revision of Previous Lessons": "algebra-graph", "VII|Mathematics|Square Root of Fractions": "geometry-triangle", "VII|Mathematics|Symmetry": "algebra-graph", "VII|Mathematics|Time and Distance": "algebra-graph", "VII|Physical Science|Atom, Molecule and Chemical Reaction": "atom", "VII|Physical Science|Physical Environment: Electricity": "circuit", "VII|Physical Science|Physical Environment: Heat": "heat-expansion", "VII|Physical Science|Physical Environment: Light": "prism-light", "VII|Physical Science|Physical Environment: Magnet": "ecosystem", "VII|Physical Science|Physical Environment: Use of Environment-Friendly Energy": "ecosystem", "VII|Physical Science|Role of Substances in Environment": "ecosystem", "VII|Physical Science|Time and Motion": "force-motion", "VI|Bengali|Answering Sahitya Mela Questions": "story-scene", "VI|Bengali|Bagdhara and Prabad (বাগধারা ও প্রবাদ)": "grammar-tree", "VI|Bengali|Bakya: Gathan and Prakar (বাক্য)": "grammar-tree", "VI|Bengali|Bhabartha and Sarangsha (ভাবার্থ ও সারাংশ)": "writing-format", "VI|Bengali|Karak and Bibhakti (কারক ও বিভক্তি)": "grammar-tree", "VI|Bengali|Paragraph, Letter and Story Writing": "writing-format", "VI|Bengali|Sadhu and Chalit Bhasha (সাধু ও চলিত ভাষা)": "grammar-tree", "VI|Bengali|Samas Parichay (সমাস পরিচয়)": "grammar-tree", "VI|Bengali|Sandhi Parichay (সন্ধি পরিচয়)": "grammar-tree", "VI|Bengali|Shabda Bhandar (শব্দভাণ্ডার)": "sound-wave", "VI|Bengali|Upsarga and Pratyay (উপসর্গ ও প্রত্যয়)": "grammar-tree", "VI|English|Answering Prose and Poetry Questions": "story-scene", "VI|English|Articles and Prepositions": "preposition-table-ball", "VI|English|Nouns: Kinds, Number and Gender": "sentence-transform", "VI|English|Paragraph Writing": "writing-format", "VI|English|Pronouns and Adjectives": "sentence-transform", "VI|English|Seen and Unseen Comprehension": "writing-format", "VI|English|Sentence Kinds and Linkers": "sentence-transform", "VI|English|Story and Dialogue Writing": "writing-format", "VI|English|Subject-Verb Agreement and Auxiliaries": "sentence-transform", "VI|English|Tense and Verb Forms": "sentence-transform", "VI|English|Vocabulary: Prefix, Suffix, Synonyms and Antonyms": "sentence-transform", "VI|Geography|Air Pollution and Water Pollution": "molecule-bond", "VI|Geography|Antarctica: The Ice-Covered Continent": "earth-globe", "VI|Geography|Climate, Soil and Natural Vegetation of India": "map-scale", "VI|Geography|Economy and Life of the People of India": "map-scale", "VI|Geography|Land, Water and Air of the Earth": "molecule-bond", "VI|Geography|Maps and Scales": "map-scale", "VI|Geography|Our Country India: Relief and Rivers": "water-cycle", "VI|Geography|Revolution of the Earth and Change of Seasons": "timeline-history", "VI|Geography|Rotation of the Earth": "earth-orbit", "VI|Geography|Shape of the Earth": "earth-globe", "VI|Geography|Sky Full of Sun and Stars: Solar System": "earth-globe", "VI|History|Ancient India: Early and Later Vedic Age": "map-scale", "VI|History|Concept of History": "timeline-history", "VI|History|Economy and Society of Ancient India": "map-scale", "VI|History|Empire and Administration: Maurya and Kushana Age": "timeline-history", "VI|History|Gupta and Post-Gupta Age": "timeline-history", "VI|History|Harappan Civilization": "timeline-history", "VI|History|India and the World: Cultural Exchange": "map-scale", "VI|History|Primitive Humans in the Indian Subcontinent": "map-scale", "VI|History|Sixteen Mahajanapadas and Protest Movements": "timeline-history", "VI|Life Science|Biodiversity and Its Classification": "ecosystem", "VI|Life Science|Habits and Habitats of Some Animals": "cell", "VI|Life Science|Human Body": "cell", "VI|Life Science|Interdependence of Organisms and the Environment": "ecosystem", "VI|Life Science|Waste Products": "waste-segregation", "VI|Mathematics|Concept of Algebraic Variables": "algebra-graph", "VI|Mathematics|Concept of Directed Numbers and Number Line": "number-line", "VI|Mathematics|Concept of Line, Line Segment, Ray and Point": "geometry-triangle", "VI|Mathematics|Concept of Seven and Eight Digit Numbers": "number-line", "VI|Mathematics|Data Handling and Analysis": "algebra-graph", "VI|Mathematics|Determine Area and Perimeter": "algebra-graph", "VI|Mathematics|Drawing of Different Geometrical Figures": "algebra-graph", "VI|Mathematics|Equivalence of Fraction, Decimal Fraction, Percentage and Ratio": "interest-growth", "VI|Mathematics|Fun with Numbers": "number-line", "VI|Mathematics|Fundamental Concept of Ratio and Proportion": "interest-growth", "VI|Mathematics|Geometrical Concept of Circle": "geometry-circle", "VI|Mathematics|Geometrical Concepts Based on Different Instruments of Geometry Box": "molecule-bond", "VI|Mathematics|Geometrical Concepts Related to Regular Solids": "solid-3d", "VI|Mathematics|HCF and LCM of Three Numbers": "number-line", "VI|Mathematics|Logical Approximation of Number": "number-line", "VI|Mathematics|Measurement of Time": "force-motion", "VI|Mathematics|Metric System": "algebra-graph", "VI|Mathematics|Multiplication and Division of Decimal Fraction by Whole Number and by Decimal Fraction": "number-line", "VI|Mathematics|Multiplication and Division of a Fraction by Whole Number and by Fraction": "number-line", "VI|Mathematics|Open Shapes of Regular Solids": "solid-3d", "VI|Mathematics|Percentage": "interest-growth", "VI|Mathematics|Recurring Decimal Number": "number-line", "VI|Mathematics|Roman Numbers and Numbers Upto Hundred": "number-line", "VI|Mathematics|Solids from Different Sides (Perspective)": "solid-3d", "VI|Mathematics|Square Root": "geometry-triangle", "VI|Mathematics|Symmetry": "algebra-graph", "VI|Physical Science|Common Machines": "molecule-bond", "VI|Physical Science|Element, Compound and Mixture": "molecule-bond", "VI|Physical Science|Measurement": "force-motion", "VI|Physical Science|Phenomena Around Us": "molecule-bond", "VI|Physical Science|Primary Concept of Force and Energy": "force-motion", "VI|Physical Science|Rocks and Minerals": "landform", "VI|Physical Science|Statics and Dynamics of Fluids": "molecule-bond", "V|Bengali|Answering Prose and Poetry Questions (পাতাবাহার)": "story-scene", "V|Bengali|Bakya and Biram Chinha (বাক্য ও বিরামচিহ্ন)": "grammar-tree", "V|Bengali|Bisheshan and Kriya (বিশেষণ ও ক্রিয়া)": "grammar-tree", "V|Bengali|Dhwani, Barna and Shabda (ধ্বনি, বর্ণ ও শব্দ)": "sound-wave", "V|Bengali|Letter and Story Writing (চিঠি ও গল্প লিখন)": "writing-format", "V|Bengali|Linga and Bachan (লিঙ্গ ও বচন)": "grammar-tree", "V|Bengali|Pad Parichay: Bisheshya and Sarbanam (পদ পরিচয়)": "grammar-tree", "V|Bengali|Paragraph Writing (অনুচ্ছেদ লিখন)": "writing-format", "V|Bengali|Purush and Kriyar Kal (পুরুষ ও ক্রিয়ার কাল)": "grammar-tree", "V|Bengali|Samarthak, Biporit and Ek Kathay Prakash": "grammar-tree", "V|English|Adjective, Adverb and Preposition": "preposition-table-ball", "V|English|Articles: A, An and The": "preposition-table-ball", "V|English|Paragraph Writing": "writing-format", "V|English|Parts of Speech: Noun, Pronoun and Verb": "sentence-transform", "V|English|Personal Letter and Story Writing": "writing-format", "V|English|Seen Comprehension: How to Answer": "writing-format", "V|English|Sentence Types and Punctuation": "sentence-transform", "V|English|Singular, Plural and Subject-Verb Agreement": "sentence-transform", "V|English|Tense: Present and Past": "sentence-transform", "V|English|Vocabulary: Opposites, Synonyms and Word Building": "sentence-transform", "V|Geography|Forests of West Bengal": "map-scale", "V|Geography|Human Settlements: Village and Town": "set-venn", "V|Geography|Minerals and Energy Resources": "force-motion", "V|Geography|Sky, Weather and Seasons": "atmosphere-layers", "V|Geography|Soil and Water Around Us": "molecule-bond", "V|Geography|West Bengal: Rivers, Hills and Plains": "water-cycle", "V|History|Farming and Fishing Through the Ages": "timeline-history", "V|History|Great Personalities of India": "map-scale", "V|History|Human Rights and Values in Society": "timeline-history", "V|History|Social Reformers of Bengal": "timeline-history", "V|History|Transport Then and Now": "timeline-history", "V|History|West Bengal: Land and People in the Past": "map-scale", "V|Mathematics|Addition, Subtraction, Multiplication and Division": "algebra-graph", "V|Mathematics|Average": "algebra-graph", "V|Mathematics|Data Handling and Patterns": "algebra-graph", "V|Mathematics|Decimal Fractions": "number-line", "V|Mathematics|Factors, Multiples, HCF and LCM": "number-line", "V|Mathematics|Fractions": "number-line", "V|Mathematics|Geometry: Shapes, Lines and Angles": "geometry-triangle", "V|Mathematics|Large Numbers and Place Value": "number-line", "V|Mathematics|Measurement: Length, Weight, Capacity, Time and Money": "force-motion", "V|Mathematics|Percentage": "interest-growth", "V|Mathematics|Perimeter and Area": "algebra-graph", "V|Mathematics|Unitary Method": "algebra-graph", "V|Science|Environment and Forests": "ecosystem", "V|Science|Environment and Production: Agriculture and Fishery": "ecosystem", "V|Science|Environment and Resources": "ecosystem", "V|Science|Environment and Transport": "ecosystem", "V|Science|Environment and the Sky": "ecosystem", "V|Science|Environment, Minerals and Energy Resources": "force-motion", "V|Science|General Introduction to West Bengal": "map-scale", "V|Science|Human Body": "cell", "V|Science|Human Rights and Values": "cell", "V|Science|Human Settlement and Environment": "ecosystem", "V|Science|Physical Environment: Soil, Water and Biodiversity": "molecule-bond", "X|Bengali|Answering Poetry Questions": "story-scene", "X|Bengali|Answering Prose and Story Questions": "writing-format", "X|Bengali|Anubad (অনুবাদ)": "writing-format", "X|Bengali|Bachya Paribartan (বাচ্য পরিবর্তন)": "grammar-tree", "X|Bengali|Bakya: Types and Transformation (বাক্য)": "sentence-transform", "X|Bengali|Drama and Supplementary Reader: How to Answer": "story-scene", "X|Bengali|Kalpanik Sanglap (কাল্পনিক সংলাপ)": "writing-format", "X|Bengali|Karak and Akarak Samparka (কারক ও অকারক সম্পর্ক)": "grammar-tree", "X|Bengali|Prabandha Rachana (প্রবন্ধ রচনা)": "writing-format", "X|Bengali|Pratibedan Rachana (প্রতিবেদন)": "writing-format", "X|Bengali|Samas (সমাস)": "grammar-tree", "X|Bengali|Sandhi and Shabda Gathan Revision": "grammar-tree", "X|Bengali|অদল বদল": "story-scene", "X|Bengali|অভিষেক": "story-scene", "X|Bengali|অসুখী একজন": "story-scene", "X|Bengali|অস্ত্রের বিরুদ্ধে গান": "story-scene", "X|Bengali|আফ্রিকা": "story-scene", "X|Bengali|আয় আরও বেঁধে বেঁধে থাকি": "story-scene", "X|Bengali|কোনি": "story-scene", "X|Bengali|জ্ঞানচক্ষু": "story-scene", "X|Bengali|নদীর বিদ্রোহ": "story-scene", "X|Bengali|পথের দাবী": "story-scene", "X|Bengali|প্রলয়োল্লাস": "story-scene", "X|Bengali|বহুরূপী": "story-scene", "X|Bengali|বাংলা ভাষায় বিজ্ঞান": "story-scene", "X|Bengali|সিন্ধুতীরে": "story-scene", "X|Bengali|সিরাজউদ্দৌলা": "story-scene", "X|Bengali|হারিয়ে যাওয়া কালি কলম": "story-scene", "X|English|Articles, Prepositions and Phrasal Verbs": "preposition-table-ball", "X|English|Clauses and Sentence Transformation": "sentence-transform", "X|English|Fable": "story-scene", "X|English|Father's Help": "story-scene", "X|English|Letter Writing: Official and Editorial": "writing-format", "X|English|My Own True Family": "story-scene", "X|English|Narration Change: Advanced": "sentence-transform", "X|English|Notice and Newspaper Report Writing": "writing-format", "X|English|Our Runaway Kite": "story-scene", "X|English|Paragraph Writing": "writing-format", "X|English|Sea Fever": "story-scene", "X|English|Story, Dialogue and Diary Writing": "writing-format", "X|English|Summary and Precis Writing": "writing-format", "X|English|Tense and Verb Forms: Madhyamik Practice": "sentence-transform", "X|English|The Cat": "story-scene", "X|English|The Passing Away of Bapu": "story-scene", "X|English|The Snail": "story-scene", "X|English|Transformation: Degrees, Too-To and Joining-Splitting": "sentence-transform", "X|English|Unseen Comprehension: How to Answer": "writing-format", "X|English|Voice Change: Advanced": "sentence-transform", "X|Geography|Atmosphere": "atmosphere-layers", "X|Geography|Exogenetic Processes and Resultant Landforms": "landform", "X|Geography|Hydrosphere": "water-cycle", "X|Geography|India: Physical and Economic Environment": "ecosystem", "X|Geography|Map Work (India)": "map-scale", "X|Geography|Satellite Imagery and Topographical Map": "map-scale", "X|Geography|Waste Management": "waste-segregation", "X|History|Alternative Ideas and Initiatives": "timeline-history", "X|History|Early Stages of Collective Action: Characteristics and Analyses": "timeline-history", "X|History|Ideas of History": "timeline-history", "X|History|Movements Organized by Women, Students and Marginal People in 20th Century India": "timeline-history", "X|History|Peasant, Working Class and Left Movements in 20th Century India": "timeline-history", "X|History|Post-Colonial India: Second Half of the 20th Century (1947-1964)": "timeline-history", "X|History|Reform: Characteristics and Observations": "timeline-history", "X|History|Resistance and Rebellion: Characteristics and Analyses": "timeline-history", "X|Life Science|Continuity of Life": "cell", "X|Life Science|Control and Coordination in Living Organisms": "body-system", "X|Life Science|Environment, Its Resources and Their Conservation": "ecosystem", "X|Life Science|Evolution and Adaptation": "ecosystem", "X|Life Science|Heredity and Common Genetic Diseases": "dna", "X|Mathematics|Application of Trigonometric Ratios: Heights and Distances": "trig-heights", "X|Mathematics|Compound Interest and Uniform Rate of Increase or Decrease": "interest-growth", "X|Mathematics|Construction: Circumcircle and Incircle of a Triangle": "geometry-circle", "X|Mathematics|Construction: Determination of Mean Proportional": "geometry-triangle", "X|Mathematics|Construction: Tangent to a Circle": "geometry-circle", "X|Mathematics|Partnership Business": "interest-growth", "X|Mathematics|Problems Related to Different Solid Objects": "solid-3d", "X|Mathematics|Pythagoras Theorem": "geometry-triangle", "X|Mathematics|Quadratic Equations in One Variable": "algebra-graph", "X|Mathematics|Quadratic Surds": "number-line", "X|Mathematics|Ratio and Proportion": "interest-growth", "X|Mathematics|Rectangular Parallelopiped or Cuboid": "solid-3d", "X|Mathematics|Right Circular Cone": "solid-3d", "X|Mathematics|Right Circular Cylinder": "solid-3d", "X|Mathematics|Similarity": "geometry-triangle", "X|Mathematics|Simple Interest": "interest-growth", "X|Mathematics|Sphere": "solid-3d", "X|Mathematics|Statistics: Mean, Median, Ogive, Mode": "statistics-chart", "X|Mathematics|Theorems Related to Angles in a Circle": "geometry-circle", "X|Mathematics|Theorems Related to Circle": "geometry-circle", "X|Mathematics|Theorems Related to Cyclic Quadrilaterals": "geometry-circle", "X|Mathematics|Theorems Related to Tangent of a Circle": "geometry-circle", "X|Mathematics|Trigonometric Ratios and Trigonometric Identities": "trig-heights", "X|Mathematics|Trigonometric Ratios of Complementary Angles": "trig-heights", "X|Mathematics|Trigonometry: Concept of Measurement of Angle": "trig-heights", "X|Mathematics|Variation": "interest-growth", "X|Physical Science|Atomic Nucleus": "atom", "X|Physical Science|Behaviour of Gases": "molecule-bond", "X|Physical Science|Chemical Calculations": "molecule-bond", "X|Physical Science|Concerns About Our Environment": "ecosystem", "X|Physical Science|Current Electricity": "circuit", "X|Physical Science|Electricity and Chemical Reactions": "circuit", "X|Physical Science|Inorganic Chemistry in Laboratory and Industry": "molecule-bond", "X|Physical Science|Ionic and Covalent Bonding": "molecule-bond", "X|Physical Science|Light": "prism-light", "X|Physical Science|Metallurgy": "molecule-bond", "X|Physical Science|Organic Chemistry": "molecule-bond", "X|Physical Science|Periodic Table and Periodicity": "periodic", "X|Physical Science|Thermal Phenomena": "heat-expansion"};

/* Exact Three.js keys (batch1 X: 19, batch2 IX/VIII: 19). These keep their
   real Three.js model; mind map is added below, never instead. */
var THREE_KEYS = {};

['X|Physical Science|Light','X|Physical Science|Current Electricity','X|Physical Science|Atomic Nucleus',
 'X|Life Science|Control and Coordination in Living Organisms','X|Life Science|Continuity of Life',
 'X|Life Science|Heredity and Common Genetic Diseases','X|Geography|Exogenetic Processes and Resultant Landforms',
 'X|Geography|India: Physical and Economic Environment','X|Mathematics|Theorems Related to Circle',
 'X|Mathematics|Theorems Related to Angles in a Circle','X|Mathematics|Theorems Related to Cyclic Quadrilaterals',
 'X|Mathematics|Theorems Related to Tangent of a Circle',
 'X|Mathematics|Application of Trigonometric Ratios: Heights and Distances','X|Mathematics|Right Circular Cylinder',
 'X|Mathematics|Right Circular Cone','X|Mathematics|Sphere','X|Mathematics|Rectangular Parallelopiped or Cuboid',
 'X|Mathematics|Problems Related to Different Solid Objects','X|English|Articles, Prepositions and Phrasal Verbs',
 'IX|Life Science|Physiological Processes of Life','IX|Physical Science|Sound','IX|Physical Science|Heat',
 'VIII|Physical Science|Physical Environment: Heat','IX|Physical Science|Mole Concept','IX|Physical Science|Solution',
 'IX|Physical Science|Acids, Bases and Salts','IX|Geography|Movements of the Earth','IX|Geography|Earth as a Planet',
 'IX|Mathematics|Theory of Sets','IX|Mathematics|Theory of Probability','IX|Mathematics|Different Properties of Parallelogram',
 'VIII|Physical Science|Physical Environment: Force and Pressure',
 'VIII|Physical Science|Physical Environment: Forces Active Without Contact','VIII|Life Science|World of Microbes',
 'VIII|Geography|Interior of the Earth','VIII|Geography|Unstable Earth','VIII|Geography|Rocks',
 'VIII|Mathematics|Properties of Parallel Lines and Transversals'
].forEach(function (k) { THREE_KEYS[k] = 1; });

/* Subject guard: a sim type may only appear in its own subject family.
   Demotes 20 known cross-subject entries (e.g. VIII Mathematics Mixture ->
   molecule-bond, IX Mathematics Simultaneous Equation -> molecule-bond,
   VIII History National Movement -> ecosystem) to mind-map-only. */
var ALLOW = {
 'prism-light':['Physical Science','Science'],'circuit':['Physical Science','Science'],
 'atom':['Physical Science','Science'],'periodic':['Physical Science','Science'],
 'molecule-bond':['Physical Science','Science','Life Science'],'gas-particles':['Physical Science','Science'],
 'heat-expansion':['Physical Science','Science'],'sound-wave':['Physical Science','Science','Bengali','English'],
 'force-motion':['Physical Science','Science'],'cell':['Life Science','Science'],
 'dna':['Life Science','Science'],'body-system':['Life Science','Science'],
 'ecosystem':['Life Science','Science','Geography','Physical Science'],
 'atmosphere-layers':['Geography','Science','Physical Science'],'water-cycle':['Geography','Science'],
 'landform':['Geography','Science'],'map-scale':['Geography','History','Science'],
 'waste-segregation':['Geography','Science','Life Science'],'earth-orbit':['Geography','Science','Physical Science'],
 'earth-globe':['Geography','Science'],'constitution':['History'],
 'timeline-history':['History','Bengali','English'],'preposition-table-ball':['English','Bengali'],
 'sentence-transform':['English','Bengali'],'writing-format':['English','Bengali'],
 'grammar-tree':['English','Bengali'],'story-scene':['English','Bengali','History'],
 'geometry-circle':['Mathematics'],'geometry-triangle':['Mathematics'],'solid-3d':['Mathematics'],
 'trig-heights':['Mathematics'],'statistics-chart':['Mathematics','Geography'],
 'probability-dice':['Mathematics'],'set-venn':['Mathematics'],'algebra-graph':['Mathematics'],
 'interest-growth':['Mathematics'],'number-line':['Mathematics']
};

function normCls(c) {
  c = String(c == null ? '' : c).trim().toUpperCase().replace(/^CLASS\s+/, '');
  return { '10':'X','9':'IX','8':'VIII','7':'VII','6':'VI','5':'V' }[c] || c;
}
function current() {
  var A = window.AEH; if (!A) return null;
  if (A._stuHub && A._stuHub.subject) {
    var st = A._stuHub, list = A.clibChapters ? A.clibChapters(st.cls, st.subject) : [];
    var c = list && list[st.index];
    if (c) return { cls: normCls(st.cls), subject: st.subject, chapter: c };
  }
  if (A._clibCls && A._clibSubject && A.clibCurrent) {
    var c2 = A.clibCurrent();
    if (c2) return { cls: normCls(A._clibCls), subject: A._clibSubject, chapter: c2 };
  }
  return null;
}
function keyOf(ctx) { return ctx.cls + '|' + ctx.subject + '|' + ctx.chapter.t; }
/* Exact lookup only — no fuzzy, no subject fallback, no title fallback. */
function simFor(ctx) {
  var k = keyOf(ctx);
  if (THREE_KEYS[k]) return { kind: 'three', sim: 'threejs' };
  var sim = REG[k];
  if (!sim) return { kind: 'mindmap', sim: null, reason: 'unknown-chapter' };
  if ((ALLOW[sim] || []).indexOf(ctx.subject) < 0)
    return { kind: 'mindmap', sim: sim, reason: 'cross-subject-guard' };
  return { kind: 'sim', sim: sim };
}

/* ---------- mind-map data: this chapter only ---------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
  return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]; }); }
function cardTitle(text) {
  var t = String(text).split(/[:：—–]|\.\s/)[0].trim();
  if (t.length > 52) t = t.slice(0, 52).replace(/\s+\S*$/, '') + '…';
  return t || 'Key point';
}
function conceptsFor(ctx) {
  var c = ctx.chapter, out = [], seen = {};
  function push(title, detail) {
    title = String(title || '').trim(); detail = String(detail || '').trim();
    if (!title || seen[title]) return; seen[title] = 1;
    out.push({ title: title, detail: detail || title });
  }
  ['keyTerms','terms','keywords'].forEach(function (f) {
    if (Array.isArray(c[f])) c[f].forEach(function (x) {
      if (x && typeof x === 'object') push(x.term || x.t || x.title, x.meaning || x.detail || x.d);
      else push(x, x);
    });
  });
  if (Array.isArray(c.n)) c.n.forEach(function (s) { if (typeof s === 'string') push(cardTitle(s), s); });
  if (!out.length) { /* title-derived branches — still this chapter only */
    var parts = String(c.t).replace(/\([^)]*\)/g, '').split(/\s+and\s+|[,:\/]/)
      .map(function (s) { return s.trim(); }).filter(Boolean);
    parts.forEach(function (p) { push(p, 'Main branch of “' + c.t + '” — explain it in your own words, then give one example.'); });
    push('Definition / মূল ধারণা', 'Write the definition of “' + c.t + '” in one exact line.');
    push('Example / উদাহরণ', 'Solve one example from “' + c.t + '” step by step.');
    push('Exam trap / সাবধান', 'Note the common mistake in “' + c.t + '” and how to avoid it.');
  }
  return out.slice(0, 8);
}

/* ---------- teardown: clear previous model on chapter change ---------- */
var mountedKey = null, raf = 0, cleanups = [];
function teardown() {
  if (raf) cancelAnimationFrame(raf); raf = 0;
  cleanups.forEach(function (f) { try { f(); } catch (e) {} }); cleanups = [];
  var old = document.getElementById('aehMindmap'); if (old) old.remove();
  mountedKey = null;
}
function clearStale(ctx, verdict) {
  var stage = document.getElementById('clibStage'); if (!stage) return;
  /* Registry canvas: if its mounted sim is not this chapter's exact sim, clear it. */
  var want = verdict.kind === 'sim' ? verdict.sim : null;
  if (verdict.kind === 'mindmap') {
    /* Sentinel blocks the older registry overlay from remounting its
       generic story-scene / cross-subject sim for this chapter. */
    stage.dataset.aeh3d = 'aeh-mindmap';
    document.querySelectorAll('.aeh3d-controls').forEach(function (n) { n.remove(); });
  } else if (stage.dataset.aeh3d && stage.dataset.aeh3d !== want) {
    delete stage.dataset.aeh3d; /* registry remounts this chapter's exact sim */
    document.querySelectorAll('.aeh3d-controls').forEach(function (n) { n.remove(); });
  }
  /* Mind-map-only chapter: hide generic canvas so no wrong model shows.
     (Three.js overlays hide/show it themselves for their exact keys.) */
  var canvas = document.getElementById('clibCanvas');
  if (canvas && verdict.kind === 'mindmap') canvas.style.display = 'none';
  if (canvas && verdict.kind === 'sim' && !document.getElementById('aehThreeBox') &&
      !document.getElementById('aehThree2Box')) canvas.style.display = '';
  var hint = stage.querySelector('.clib-hint');
  if (hint) hint.textContent = verdict.kind === 'mindmap'
    ? '🧠 Chapter Mind Map — ' + ctx.cls + ' · ' + ctx.subject + ' · ' + ctx.chapter.t
    : 'Drag · Slider · Toggle — ' + ctx.cls + ' · ' + ctx.subject + ' · ' + ctx.chapter.t;
}

/* ---------- render ---------- */
var COLORS = ['#ffd166','#4fc3f7','#aed581','#ff8a65','#ba68c8','#4db6ac','#f48fb1','#fff176'];
function render(ctx, verdict) {
  var stage = document.getElementById('clibStage'); if (!stage || !stage.parentNode) return;
  teardown(); clearStale(ctx, verdict);
  var key = keyOf(ctx), cards = conceptsFor(ctx);
  var state = { reveal: cards.length, spread: 100, labels: true, details: true,
                solve: false, solved: {}, checked: {}, tiltX: 0, tiltY: 0 };
  var wrap = document.createElement('section');
  wrap.id = 'aehMindmap'; wrap.dataset.key = key;
  wrap.setAttribute('aria-label', 'Chapter mind map: ' + ctx.chapter.t);
  wrap.style.cssText = 'margin:10px 0;padding:10px;border-radius:14px;background:#0b1e42;color:#fff;' +
    'font:14px/1.45 system-ui,sans-serif;box-sizing:border-box;max-width:100%';
  var mode = verdict.kind === 'three' ? 'Exact 3D model + Mind Map'
    : verdict.kind === 'sim' ? 'Exact simulation (' + verdict.sim + ') + Mind Map'
    : 'Chapter Mind Map (no generic model for this chapter)';
  wrap.innerHTML =
    '<div style="font-weight:800;font-size:16px">🧠 Mind Map — ' + esc(ctx.chapter.t) + '</div>' +
    '<div style="opacity:.85;font-size:12px;margin:2px 0 8px">Class ' + esc(ctx.cls) + ' · ' +
      esc(ctx.subject) + ' · ' + esc(mode) + ' · Drag cards · Drag board to tilt</div>' +
    '<div class="aeh-mm-bar" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px">' +
      '<label>Step reveal <input type="range" min="1" max="' + cards.length + '" value="' + cards.length +
        '" data-r="reveal" aria-label="Step reveal"></label>' +
      '<label>Spread <input type="range" min="55" max="130" value="100" data-r="spread" aria-label="Mind map spread"></label>' +
      '<button type="button" data-t="labels">Labels: ON</button>' +
      '<button type="button" data-t="details">Details: ON</button>' +
      '<button type="button" data-t="solve">🎯 Solve mode: OFF</button>' +
      '<span data-progress style="font-weight:700"></span></div>' +
    '<div class="aeh-mm-board" style="position:relative;height:440px;overflow:hidden;border-radius:12px;' +
      'background:radial-gradient(circle at 50% 50%,#173a75,#081633);touch-action:none;perspective:700px">' +
      '<svg style="position:absolute;inset:0;width:100%;height:100%"></svg>' +
      '<div class="aeh-mm-center" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);' +
        'max-width:150px;text-align:center;background:#ffd166;color:#10204a;font-weight:800;border-radius:50%;' +
        'padding:18px 14px;box-shadow:0 6px 24px rgba(0,0,0,.45);z-index:2">' + esc(ctx.chapter.t) + '</div>' +
    '</div>' +
    '<p style="margin:8px 2px 0;font-size:12px;opacity:.85">Solve: turn on Solve mode, say each answer aloud, ' +
      'tap the card to check, then tick ✓ Solved. Cards belong only to this chapter.</p>';
  stage.parentNode.insertBefore(wrap, stage.nextSibling);
  mountedKey = key;

  var board = wrap.querySelector('.aeh-mm-board'), svg = wrap.querySelector('svg');
  var els = cards.map(function (card, i) {
    var el = document.createElement('div');
    el.className = 'aeh-mm-card'; el.dataset.i = i;
    el.style.cssText = 'position:absolute;width:150px;max-width:42vw;box-sizing:border-box;cursor:grab;' +
      'background:rgba(255,255,255,.96);color:#10204a;border:3px solid ' + COLORS[i % COLORS.length] +
      ';border-radius:12px;padding:8px;z-index:3;box-shadow:0 4px 16px rgba(0,0,0,.4);touch-action:none;user-select:none';
    el.innerHTML = '<div style="font-weight:800;font-size:13px">' + (i + 1) + '. ' + esc(card.title) + '</div>' +
      '<div class="aeh-mm-detail" style="font-size:12px;margin-top:4px">' + esc(card.detail) + '</div>' +
      '<button type="button" class="aeh-mm-solved" style="margin-top:6px;font-size:12px">☐ Solved</button>';
    board.appendChild(el);
    el.querySelector('.aeh-mm-solved').addEventListener('click', function (ev) {
      ev.stopPropagation(); state.solved[i] = !state.solved[i]; paint();
    });
    el.addEventListener('click', function () { if (state.solve) { state.checked[i] = true; paint(); } });
    /* drag card (pointer events: mouse + touch) */
    el.addEventListener('pointerdown', function (ev) {
      if (ev.target.closest('button')) return;
      ev.preventDefault(); el.setPointerCapture(ev.pointerId);
      var sx = ev.clientX - el.offsetLeft, sy = ev.clientY - el.offsetTop, moved = false;
      function mv(e) { moved = true;
        el.style.left = Math.max(0, Math.min(board.clientWidth - el.offsetWidth, e.clientX - sx)) + 'px';
        el.style.top = Math.max(0, Math.min(board.clientHeight - el.offsetHeight, e.clientY - sy)) + 'px';
        el.dataset.moved = '1'; lines(); }
      function up() { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up);
        if (!moved && state.solve) { state.checked[i] = true; paint(); } }
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up);
    });
    return el;
  });

  function layout() {
    var W = board.clientWidth || 360, H = board.clientHeight || 440;
    els.forEach(function (el, i) {
      if (el.dataset.moved) return;
      var a = (i / Math.max(1, cards.length)) * Math.PI * 2 - Math.PI / 2;
      var rx = Math.min(W * 0.36, 300) * state.spread / 100, ry = H * 0.36 * state.spread / 100;
      el.style.left = Math.max(2, Math.min(W - el.offsetWidth - 2, W / 2 + Math.cos(a) * rx - el.offsetWidth / 2)) + 'px';
      el.style.top = Math.max(2, Math.min(H - el.offsetHeight - 2, H / 2 + Math.sin(a) * ry - el.offsetHeight / 2)) + 'px';
    });
    lines();
  }
  function lines() {
    var W = board.clientWidth || 360, H = board.clientHeight || 440, s = '';
    els.forEach(function (el, i) {
      if (i >= state.reveal) return;
      s += '<line x1="' + W / 2 + '" y1="' + H / 2 + '" x2="' + (el.offsetLeft + el.offsetWidth / 2) +
        '" y2="' + (el.offsetTop + el.offsetHeight / 2) + '" stroke="' + COLORS[i % COLORS.length] +
        '" stroke-width="3" stroke-linecap="round" opacity="0.85"/>';
    });
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.innerHTML = s;
  }
  function paint() {
    els.forEach(function (el, i) {
      el.style.display = i < state.reveal ? '' : 'none';
      var d = el.querySelector('.aeh-mm-detail');
      var hidden = !state.details || (state.solve && !state.checked[i]);
      d.style.filter = hidden ? 'blur(5px)' : ''; d.style.opacity = hidden ? '.55' : '1';
      el.querySelector('.aeh-mm-solved').textContent = state.solved[i] ? '☑ Solved ✓' : '☐ Solved';
      el.style.outline = state.solved[i] ? '3px solid #66bb6a' : '';
    });
    wrap.querySelector('.aeh-mm-center').style.display = state.labels ? '' : 'none';
    var done = Object.keys(state.solved).filter(function (k) { return state.solved[k]; }).length;
    wrap.querySelector('[data-progress]').textContent = 'Solved ' + done + '/' + cards.length;
    layout();
  }
  wrap.querySelectorAll('input[type=range]').forEach(function (r) {
    r.addEventListener('input', function () { state[r.dataset.r] = +r.value; paint(); });
  });
  wrap.querySelectorAll('button[data-t]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.t; state[f] = !state[f];
      if (f === 'solve' && state.solve) state.checked = {};
      b.textContent = (f === 'solve' ? '🎯 Solve mode: ' : f[0].toUpperCase() + f.slice(1) + ': ') +
        (state[f] ? 'ON' : 'OFF');
      paint();
    });
  });
  /* drag board background = pseudo-3D tilt */
  board.addEventListener('pointerdown', function (ev) {
    if (ev.target.closest('.aeh-mm-card,button,input')) return;
    var sx = ev.clientX, sy = ev.clientY;
    function mv(e) {
      state.tiltY = Math.max(-16, Math.min(16, (e.clientX - sx) * 0.08));
      state.tiltX = Math.max(-12, Math.min(12, -(e.clientY - sy) * 0.08));
      board.style.transform = 'rotateX(' + state.tiltX + 'deg) rotateY(' + state.tiltY + 'deg)';
    }
    function up() { board.removeEventListener('pointermove', mv); board.removeEventListener('pointerup', up); }
    board.addEventListener('pointermove', mv); board.addEventListener('pointerup', up);
  });
  function onResize() { layout(); }
  window.addEventListener('resize', onResize);
  cleanups.push(function () { window.removeEventListener('resize', onResize); });
  paint();
}

/* ---------- watcher: chapter change => clear + remount ---------- */
var timer = null;
function tick() {
  var stage = document.getElementById('clibStage');
  if (!stage) { if (mountedKey) teardown(); return; }
  var ctx = current(); if (!ctx) return;
  var key = keyOf(ctx);
  if (key === mountedKey && document.getElementById('aehMindmap')) {
    var v = simFor(ctx); /* older overlays may remount late: re-clear stale */
    if (v.kind === 'mindmap' && document.querySelector('.aeh3d-controls')) clearStale(ctx, v);
    return;
  }
  render(ctx, simFor(ctx)); /* render() tears down previous chapter first */
}
function soon() { clearTimeout(timer); timer = setTimeout(tick, 60); }
if (window.MutationObserver) {
  var mo = new MutationObserver(soon);
  var start = function () { mo.observe(document.documentElement, { childList: true, subtree: true }); soon(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
}
window.AEH3DMindmap = { registry: REG, threeKeys: THREE_KEYS, simFor: simFor,
  conceptsFor: conceptsFor, teardown: teardown, refresh: tick,
  counts: function () { return { registry: Object.keys(REG).length,
    three: Object.keys(THREE_KEYS).length }; } };
})();
