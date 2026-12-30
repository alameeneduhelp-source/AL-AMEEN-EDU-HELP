/* AL AMEEN v292 — 3D Simulations inside login Study Center, chapter-wise.
   No download/link: opens in-app overlay iframe, loads sim file only on tap. */
(function(){
  /* REGISTRY: class -> subject -> chapter -> sim file.
     Future chapters: add one entry here + one sim-*.html repo file (same protection+watermark). */
  var SIM_REGISTRY={
    'Class V':{
      'পরিবেশ':{'সূর্য ও চাঁদের ছায়া':'sim-c5a7f3.html'},
      'Science':{'Human Body':'sim-c5d41a.html','Physical Environment: Soil, Water and Biodiversity':'sim-c5e72b.html','Environment and Transport':'sim-c5c26f.html','Agriculture and Fishery':'sim-c5g31a.html','Minerals and Energy':'sim-c5h42b.html','Human Settlement':'sim-c5r42f.html','General Introduction to West Bengal':'sim-c5s53a.html','Environment and Resources':'sim-c5t64b.html','Environment and Forests':'sim-c5u75c.html','Human Rights':'sim-c5v86d.html','Environment and the Sky':'sim-c5a7f3.html'},
      'Geography':{'West Bengal: Rivers, Hills and Plains':'sim-c5f93c.html','Sky, Weather and Seasons':'sim-c5i53c.html','Soil and Water':'sim-c5w97e.html','Human Settlements':'sim-c5x08f.html','Forests of West Bengal':'sim-c5ai19.html','Minerals and Energy':'sim-c5aj20.html'},
      'Bengali':{'Dhwani, Barna and Shabda (ধ্বনি, বর্ণ ও শব্দ)':'sim-c5y19a.html','Pad Parichay: Bisheshya and Sarbanam (পদ পরিচয়)':'sim-c5z20b.html','Bisheshan and Kriya (বিশেষণ ও ক্রিয়া)':'sim-c5aa31.html','Linga and Bachan (লিঙ্গ ও বচন)':'sim-c5ab42.html','Purush and Kriyar Kal (পুরুষ ও ক্রিয়ার কাল)':'sim-c5ac53.html','Bakya and Biram Chinha (বাক্য ও বিরামচিহ্ন)':'sim-c5ad64.html','Samarthak, Biporit and Ek Kathay Prakash':'sim-c5ah08.html','Paragraph Writing (অনুচ্ছেদ লিখন)':'sim-c5ba11.html','Letter and Story Writing (চিঠি ও গল্প লিখন)':'sim-c5bb22.html','Answering Prose and Poetry Questions (পাতাবাহার)':'sim-c5bc33.html'},
      'English':{'Parts of Speech: Noun, Pronoun and Verb':'sim-c5ak31.html','Adjective, Adverb and Preposition':'sim-c5al42.html','Articles: A, An and The':'sim-c5am53.html','Singular, Plural and Subject-Verb Agreement':'sim-c5an64.html','Tense: Present and Past':'sim-c5ao75.html','Sentence Types and Punctuation':'sim-c5ap86.html','Vocabulary: Opposites, Synonyms and Word Building':'sim-c5aq97.html','Seen Comprehension: How to Answer':'sim-c5ar08.html','Paragraph Writing':'sim-c5as19.html','Personal Letter and Story Writing':'sim-c5at20.html'},
      'History':{'West Bengal: Land and People in the Past':'sim-c5au31.html','Social Reformers of Bengal':'sim-c5av42.html','Great Personalities of India':'sim-c5aw53.html','Farming and Fishing Through the Ages':'sim-c5ax64.html','Transport Then and Now':'sim-c5ay75.html','Human Rights and Values in Society':'sim-c5az86.html'},
      'Mathematics':{'Fractions':'sim-c5a84d.html','Geometry: Shapes, Lines and Angles':'sim-c5b65e.html','Large Numbers':'sim-c5j64d.html','Factors, HCF and LCM':'sim-c5k75e.html','Percentage':'sim-c5l86f.html','Four Operations':'sim-c5m97a.html','Average':'sim-c5n08b.html','Unitary Method':'sim-c5o19c.html','Measurement':'sim-c5p20d.html','Data Handling':'sim-c5q31e.html','Decimal Fractions':'sim-c5a84d.html','Perimeter and Area':'sim-c5b65e.html'}
    },
    'Class VII':{'Physical Science':{'Physical Environment: Heat':'sim-c7a11a.html','Physical Environment: Light':'sim-c7b22b.html','Physical Environment: Electricity':'sim-c7c33c.html','Physical Environment: Magnet':'sim-c7d44d.html','Physical Environment: Use of Environment-Friendly Energy':'sim-c7e55e.html','Time and Motion':'sim-c7f66f.html','Atom, Molecule and Chemical Reaction':'sim-c7g77a.html','Role of Substances in Environment':'sim-c7h88b.html'},'Life Science':{'Morphological Diversity and Functions of Living Components of Environment':'sim-c7i99c.html','Environment and Public Health':'sim-c7j10d.html','Human Food':'sim-c7k21e.html','Crisis of Environment, Plants and Conservation':'sim-c7l32f.html'},'Mathematics':{'Revision of Previous Lessons':'sim-c7m43a.html','Ratio':'sim-c7n54b.html','Proportion':'sim-c7o65c.html','Addition, Subtraction, Multiplication and Division of Integers':'sim-c7p76d.html','Concept of Indices':'sim-c7q87e.html','Algebraic Operations':'sim-c7r98f.html','Construction of Specific Angles with Compass':'sim-c7s09a.html','Construction of Triangles':'sim-c7t10b.html','Concept of Congruence':'sim-c7u21c.html','Approximation':'sim-c7v32d.html','Square Root of Fractions':'sim-c7w43e.html','Algebraic Formulae':'sim-c7x54f.html','Parallel Lines and Transversals':'sim-c7y65a.html','Properties of Triangles':'sim-c7z76b.html','Time and Distance':'sim-c7aa87.html','Double Bar Graph':'sim-c7ab98.html','Area of Rectangle and Square':'sim-c7ac09.html','Symmetry':'sim-c7ad10.html','Factorization':'sim-c7ae21.html','Classification of Quadrilaterals':'sim-c7af32.html','Construction of Quadrilaterals':'sim-c7ag43.html','Formation and Solution of Equations':'sim-c7ah54.html'},'Bengali':{'Sandhi: Swara and Byanjan (সন্ধি)':'sim-c7ai65.html','Shabda Gathan: Tatsama, Tadbhaba, Deshi, Bideshi':'sim-c7aj76.html','Samarthak and Biporit Shabda':'sim-c7ak87.html','Pad Parichay and Rupantar':'sim-c7al98.html','Karak and Bibhakti: Prathamik Dharana':'sim-c7am09.html','Kriya: Kal, Purush and Bhab':'sim-c7an10.html','Bakya Gathan and Biram Chinha':'sim-c7ao21.html','Ek Kathay Prakash and Bagdhara':'sim-c7ap32.html','Bhabartha, Bhabsamprasaran and Sarangsha':'sim-c7aq43.html','Paragraph, Letter and Story Writing':'sim-c7ar54.html','Answering Sahitya Mela and Maku Questions':'sim-c7as65.html'},'English':{'Parts of Speech and Noun Classification':'sim-c7at76.html','Tense: Simple, Continuous and Perfect':'sim-c7au87.html','Modals and Subject-Verb Agreement':'sim-c7av98.html','Voice Change: Introduction':'sim-c7aw09.html','Narration: Direct and Indirect Speech':'sim-c7ax10.html','Joining Sentences and Linkers':'sim-c7ay21.html','Articles, Prepositions and Phrasal Verbs':'sim-c7az32.html','Vocabulary: Word Formation and Opposites':'sim-c7ba43.html','Seen and Unseen Comprehension':'sim-c7bb54.html','Paragraph, Letter and Biography Writing':'sim-c7bc65.html','Story, Dialogue and Answering Blossoms Questions':'sim-c7bd76.html'},'Geography':{"Earth's Revolution":'sim-c7be87.html',"Location of a Place on the Earth's Surface":'sim-c7bf98.html','Air Pressure':'sim-c7bg09.html','Landforms':'sim-c7bh10.html','River':'sim-c7bi21.html','Rock and Soil':'sim-c7bj32.html','Water Pollution':'sim-c7bk43.html','Soil Pollution':'sim-c7bl54.html','Continent of Asia':'sim-c7bm65.html','Continent of Africa':'sim-c7bn76.html','Continent of Europe':'sim-c7bo87.html'},'History':{'Concept of History':'sim-c7bp98.html','Indian Political History: 7th-12th Century':'sim-c7bq09.html','Indian Society, Economy and Culture: 7th-12th Century':'sim-c7br10.html','The Delhi Sultanate: Turko-Afghan Rule':'sim-c7bs21.html','The Mughal Empire':'sim-c7bt32.html','Cities, Merchants and Trade':'sim-c7bu43.html','Lifestyle and Culture: Sultanate and Mughal Period':'sim-c7bv54.html','Crisis of the Mughal Empire':'sim-c7bw65.html',"Today's India: Government, Democracy and Self-Governance":'sim-c7bx76.html'}},
    'Class VI':{'পরিবেশ ও বিজ্ঞান':{'জলচক্র':'sim-c6b9e1.html'},'Physical Science':{'Phenomena Around Us':'sim-c6c11a.html','Element, Compound and Mixture':'sim-c6d22b.html','Rocks and Minerals':'sim-c6e33c.html','Measurement':'sim-c6f44d.html','Primary Concept of Force and Energy':'sim-c6g55e.html','Statics and Dynamics of Fluids':'sim-c6h66f.html','Common Machines':'sim-c6i77a.html'},'Life Science':{'Interdependence of Organisms and the Environment':'sim-c6j88b.html','Human Body':'sim-c6k99c.html','Biodiversity and Its Classification':'sim-c6l10d.html','Habits and Habitats of Some Animals':'sim-c6m21e.html','Waste Products':'sim-c6n32f.html'},'Mathematics':{'Concept of Seven and Eight Digit Numbers':'sim-c6o43a.html','Logical Approximation of Number':'sim-c6p54b.html','Roman Numbers and Numbers Upto Hundred':'sim-c6q65c.html','Concept of Algebraic Variables':'sim-c6r76d.html','Multiplication and Division of a Fraction by Whole Number and by Fraction':'sim-c6s87e.html','Multiplication and Division of Decimal Fraction by Whole Number and by Decimal Fraction':'sim-c6t98f.html','Metric System':'sim-c6u09a.html','Percentage':'sim-c6v10b.html','Recurring Decimal Number':'sim-c6w21c.html','Geometrical Concepts Related to Regular Solids':'sim-c6x32d.html','HCF and LCM of Three Numbers':'sim-c6y43e.html','Data Handling and Analysis':'sim-c6z54f.html','Concept of Line, Line Segment, Ray and Point':'sim-c6aa65.html','Determine Area and Perimeter':'sim-c6ab76.html','Concept of Directed Numbers and Number Line':'sim-c6ac87.html','Geometrical Concepts Based on Different Instruments of Geometry Box':'sim-c6ad98.html','Square Root':'sim-c6ae09.html','Measurement of Time':'sim-c6af10.html','Geometrical Concept of Circle':'sim-c6ag21.html','Fundamental Concept of Ratio and Proportion':'sim-c6ah32.html','Drawing of Different Geometrical Figures':'sim-c6ai43.html','Symmetry':'sim-c6aj54.html','Solids from Different Sides (Perspective)':'sim-c6ak65.html','Fun with Numbers':'sim-c6al76.html','Open Shapes of Regular Solids':'sim-c6am87.html','Equivalence of Fraction, Decimal Fraction, Percentage and Ratio':'sim-c6an98.html'},'Bengali':{'Sandhi Parichay (সন্ধি পরিচয়)':'sim-c6ao09.html','Karak and Bibhakti (কারক ও বিভক্তি)':'sim-c6ap10.html','Samas Parichay (সমাস পরিচয়)':'sim-c6aq21.html','Upsarga and Pratyay (উপসর্গ ও প্রত্যয়)':'sim-c6ar32.html','Shabda Bhandar (শব্দভাণ্ডার)':'sim-c6as43.html','Bakya: Gathan and Prakar (বাক্য)':'sim-c6at54.html','Sadhu and Chalit Bhasha (সাধু ও চলিত ভাষা)':'sim-c6au65.html','Bagdhara and Prabad (বাগধারা ও প্রবাদ)':'sim-c6av76.html','Bhabartha and Sarangsha (ভাবার্থ ও সারাংশ)':'sim-c6aw87.html','Paragraph, Letter and Story Writing':'sim-c6ax98.html','Answering Sahitya Mela Questions':'sim-c6ay09.html'},'English':{'Nouns: Kinds, Number and Gender':'sim-c6az20.html','Pronouns and Adjectives':'sim-c6ba31.html','Tense and Verb Forms':'sim-c6bb42.html','Subject-Verb Agreement and Auxiliaries':'sim-c6bc53.html','Articles and Prepositions':'sim-c6bd64.html','Sentence Kinds and Linkers':'sim-c6be75.html','Vocabulary: Prefix, Suffix, Synonyms and Antonyms':'sim-c6bf86.html','Seen and Unseen Comprehension':'sim-c6bg97.html','Paragraph Writing':'sim-c6bh08.html','Story and Dialogue Writing':'sim-c6bi19.html','Answering Prose and Poetry Questions':'sim-c6bj20.html'},'Geography':{'Sky Full of Sun and Stars: Solar System':'sim-c6bk31.html','Shape of the Earth':'sim-c6bl42.html','Rotation of the Earth':'sim-c6bm53.html','Revolution of the Earth and Change of Seasons':'sim-c6bn64.html','Maps and Scales':'sim-c6bo75.html','Land, Water and Air of the Earth':'sim-c6bp86.html','Antarctica: The Ice-Covered Continent':'sim-c6bq97.html','Air Pollution and Water Pollution':'sim-c6br08.html','Our Country India: Relief and Rivers':'sim-c6bs19.html','Climate, Soil and Natural Vegetation of India':'sim-c6bt20.html','Economy and Life of the People of India':'sim-c6bu31.html'},'History':{'Concept of History':'sim-c6bv42.html','Primitive Humans in the Indian Subcontinent':'sim-c6bw53.html','Harappan Civilization':'sim-c6bx64.html','Ancient India: Early and Later Vedic Age':'sim-c6by75.html','Sixteen Mahajanapadas and Protest Movements':'sim-c6bz86.html','Empire and Administration: Maurya and Kushana Age':'sim-c6ca11.html','Gupta and Post-Gupta Age':'sim-c6cb22.html','Economy and Society of Ancient India':'sim-c6cc33.html','India and the World: Cultural Exchange':'sim-c6cd44.html'}},
    'Class VIII':{'Physical Science':{'Physical Environment: Force and Pressure':'sim-c8a11a.html','Physical Environment: Forces Active Without Contact':'sim-c8b22b.html','Physical Environment: Heat':'sim-c8c33c.html','Physical Environment: Light':'sim-c8d44d.html','Element, Compound and Chemical Reaction':'sim-c8e55e.html','Know About Some Common Gases':'sim-c8f66f.html','Occurrence of Carbon and its Compounds in Nature':'sim-c8g77a.html','Analysis of Natural Phenomenon':'sim-c8h88b.html'},'Life Science':{'Structure of Living Organisms':'sim-c8i99c.html','World of Microbes':'sim-c8j10d.html','Human Food and Food Production':'sim-c8k21e.html','Endocrine System and Adolescence':'sim-c8l32f.html','Biodiversity, Environmental Crisis and Conservation of Endangered Animals':'sim-c8m43a.html','Environment Around Us and Plant Kingdom':'sim-c8n54b.html'},'Mathematics':{'Revision of Previous Lessons':'sim-c8o65c.html','Pie Chart':'sim-c8p76d.html','Concept of Rational Numbers':'sim-c8q87e.html','Multiplication and Division of Polynomials':'sim-c8r98f.html','Determination of Cube':'sim-c8s09a.html','Complementary, Supplementary and Adjacent Angles':'sim-c8t10b.html','Concept of Vertically Opposite Angles':'sim-c8u21c.html','Properties of Parallel Lines and Transversals':'sim-c8v32d.html','Relation between Two Sides of a Triangle and their Opposite Angles':'sim-c8w43e.html','Rule of Three':'sim-c8x54f.html','Percentage':'sim-c8y65a.html','Mixture':'sim-c8z76b.html','Factorization of Algebraic Expressions':'sim-c8aa87.html','HCF and LCM of Algebraic Expressions':'sim-c8ab98.html','Simplification of Algebraic Expressions':'sim-c8ac09.html','Verification of the Relation between Angles and Sides of a Triangle':'sim-c8ad10.html','Time and Work':'sim-c8ae21.html','Graph':'sim-c8af32.html','Formation and Solution of Equations':'sim-c8ag43.html','Geometric Proofs':'sim-c8ah54.html','Construction of Triangles':'sim-c8ai65.html','Construction of Parallel Lines':'sim-c8aj76.html','Division of a Line Segment into Equal Parts':'sim-c8ak87.html'},'Bengali':{'Dal Bishleshan and Dhwani Paribartan (দল বিশ্লেষণ)':'sim-c8al98.html','Samas: All Types (সমাস)':'sim-c8am09.html','Sadhu-Chalit Rupantar (সাধু-চলিত রূপান্তর)':'sim-c8an10.html','Bakya Sankochan: Ek Kathay Prakash':'sim-c8ao21.html','Bakya Paribartan: Saral, Jatil, Jougik':'sim-c8ap32.html','Karak, Bibhakti and Anusarga':'sim-c8aq43.html','Shabda Gathan: Upsarga, Pratyay, Sandhi Revision':'sim-c8ar54.html','Bachya Paribartan Parichay (বাচ্য)':'sim-c8as65.html','Bhabartha, Sarangsha and Bhabsamprasaran':'sim-c8at76.html','Prabandha Rachana (প্রবন্ধ রচনা)':'sim-c8au87.html','Patra, Pratibedan and Sanglap':'sim-c8av98.html','Answering Sahitya Mela and Pather Panchali Questions':'sim-c8aw09.html'},'English':{'Tense and Verb Forms: Advanced Practice':'sim-c8ax10.html','Clauses and Sentence Types':'sim-c8ay21.html','Voice Change':'sim-c8az32.html','Narration Change':'sim-c8ba43.html','Infinitives, Gerunds and Participles':'sim-c8bb54.html','Articles, Prepositions and Phrasal Verbs':'sim-c8bc65.html','Transformation of Sentences':'sim-c8bd76.html','Vocabulary: Synonyms, Antonyms and Homophones':'sim-c8be87.html','Seen and Unseen Comprehension':'sim-c8bf98.html','Notice and Summary Writing':'sim-c8bg09.html','Dialogue and Letter Writing':'sim-c8bh10.html','Story, Paragraph and Answering Blossoms Questions':'sim-c8bi21.html'},'Geography':{'Interior of the Earth':'sim-c8bj32.html','Unstable Earth':'sim-c8bk43.html','Rocks':'sim-c8bl54.html','Pressure Belts and Winds':'sim-c8bm65.html','Cloud and Rain':'sim-c8bn76.html','Climatic Regions':'sim-c8bo87.html','Human Activities and Environmental Degradation':'sim-c8bp98.html','Neighbouring Countries of India and Relations with Them':'sim-c8bq09.html','North America':'sim-c8br10.html','South America':'sim-c8bs21.html','Oceania':'sim-c8bt32.html'},'History':{'Concept of History':'sim-c8bu43.html','Rise of Regional Powers':'sim-c8bv54.html','Establishment of Colonial Authority':'sim-c8bw65.html','Character of the Colonial Economy':'sim-c8bx76.html','Reaction to Colonial Rule: Cooperation and Rebellion':'sim-c8by87.html','Early Development of Nationalism':'sim-c8bz98.html',"Ideals and Evolution of India's National Movement":'sim-c8ca09.html','From Communalism to Partition':'sim-c8cb10.html',"Indian Constitution: Democratic Structure and Citizen's Rights":'sim-c8cc21.html'}},
    'Class IX':{'Physical Science':{'Measurement':'sim-c9a11a.html','Force and Motion':'sim-c9b22b.html','Matter: Structure and Properties':'sim-c9c33c.html','Atomic Structure':'sim-c9d44d.html','Mole Concept':'sim-c9e55e.html','Solution':'sim-c9f66f.html','Acids, Bases and Salts':'sim-c9g77a.html','Separation of Components of a Mixture':'sim-c9h88b.html','Water':'sim-c9i99c.html','Work, Power and Energy':'sim-c9j10d.html','Heat':'sim-c9k21e.html','Sound':'sim-c9l32f.html'},'Life Science':{'Life and Its Diversity':'sim-c9m43a.html','Levels of Organisation of Life':'sim-c9n54b.html','Physiological Processes of Life':'sim-c9o65c.html','Biology and Human Welfare':'sim-c9p76d.html','Environment and Its Resources':'sim-c9q87e.html'},'Mathematics':{'Real Numbers':'sim-c9r98f.html','Theory of Indices':'sim-c9s09a.html','Logarithm':'sim-c9t10b.html','Polynomials':'sim-c9u21c.html','Factorization':'sim-c9v32d.html','Two Dimensional Graph':'sim-c9w43e.html','Solution of Linear Simultaneous Equation':'sim-c9x54f.html','Profit and Loss':'sim-c9y65a.html','Different Properties of Parallelogram':'sim-c9z76b.html','Theorems Regarding Intercepts and Mid-points':'sim-c9aa87.html','Theorems on Area':'sim-c9ab98.html','Theorems of Concurrency':'sim-c9ac09.html','Application of Pythagoras Theorem':'sim-c9ad10.html','Construction':'sim-c9ae21.html','Formula of Distance Between Points':'sim-c9af32.html','Rectangle, Square and Triangle':'sim-c9ag43.html','Perimeter and Area of Circle':'sim-c9ah54.html','Frequency Distribution':'sim-c9ai65.html','Graphs and Charts':'sim-c9aj76.html','Theory of Sets':'sim-c9ak87.html','Theory of Probability':'sim-c9al98.html'},'Bengali':{'Dhwani and Dhwani Paribartan (ধ্বনি ও ধ্বনি পরিবর্তন)':'sim-c9am09.html','Sandhi (সন্ধি)':'sim-c9an10.html','Shabda Gathan: Upsarga and Pratyay (শব্দগঠন)':'sim-c9ao21.html','Bangla Shabda Bhandar (বাংলা শব্দভাণ্ডার)':'sim-c9ap32.html','Shabda and Pad (শব্দ ও পদ)':'sim-c9aq43.html','Bhabartha Likhan (ভাবার্থ লিখন)':'sim-c9ar54.html','Bhabsamprasaran (ভাবসম্প্রসারণ)':'sim-c9as65.html','Sarangsha Likhan (সারাংশ লিখন)':'sim-c9at76.html','Galpo Likhan (গল্প লিখন)':'sim-c9au87.html','Prabandha Rachana (প্রবন্ধ রচনা)':'sim-c9av98.html','Answering Prose Questions (Sahitya Sanchayan)':'sim-c9aw09.html','Answering Poetry Questions':'sim-c9ax10.html','Supplementary Reader: How to Answer':'sim-c9ay21.html'},'English':{'Nouns: Kinds, Number and Gender':'sim-c9az32.html','Pronouns and Adjectives':'sim-c9ba43.html','Tense and Verb Forms':'sim-c9bb54.html','Narration Change':'sim-c9bc65.html','Transformation of Sentences':'sim-c9bd76.html','Phrasal Verbs':'sim-c9be87.html','Clauses and Sentence Types':'sim-c9bf98.html','Paragraph Writing':'sim-c9bg09.html','Letter Writing: Formal and Informal':'sim-c9bh10.html','Notice and Report Writing':'sim-c9bi21.html','Story and Dialogue Writing':'sim-c9bj32.html','Process, Biography and Summary Writing':'sim-c9bk43.html','Seen Comprehension: How to Answer':'sim-c9bl54.html'},'Geography':{'Earth as a Planet':'sim-c9bm65.html','Movements of the Earth':'sim-c9bn76.html','Determination of Location of a Place on the Earth Surface':'sim-c9bo87.html','Geomorphic Processes and Landforms of the Earth':'sim-c9bp98.html','Weathering':'sim-c9bq09.html','Hazards and Disasters':'sim-c9br10.html','Resources of India':'sim-c9bs21.html','West Bengal':'sim-c9bt32.html','Maps and Scale':'sim-c9bu43.html'},'History':{'Some Aspects of the French Revolution':'sim-c9bv54.html','Revolutionary Ideals, Napoleonic Empire and Nationalism':'sim-c9bw65.html','Europe in the 19th Century: Conflict of Monarchical and Nationalist Ideas':'sim-c9bx76.html','Industrial Revolution, Colonialism and Imperialism':'sim-c9by87.html','Europe in the Twentieth Century':'sim-c9bz98.html','The Second World War and its Aftermath':'sim-c9ca09.html','The League of Nations and the United Nations Organisation':'sim-c9cb10.html'}},
    'Class X':{'Physical Science':{'Concerns About Our Environment':'sim-c10a11a.html','Behaviour of Gases':'sim-c10b22b.html','Chemical Calculations':'sim-c10c33c.html','Thermal Phenomena':'sim-c10d44d.html','Light':'sim-c10e55e.html','Current Electricity':'sim-c10f66f.html','Atomic Nucleus':'sim-c10g77a.html','Periodic Table and Periodicity':'sim-c10h88b.html','Ionic and Covalent Bonding':'sim-c10i99c.html','Electricity and Chemical Reactions':'sim-c10j10d.html','Inorganic Chemistry in Laboratory and Industry':'sim-c10k21e.html','Metallurgy':'sim-c10l32f.html'}}
  };
  var SIMS=[
    {cls:'Class V',sub:'পরিবেশ',ch:'সূর্য ও চাঁদের ছায়া',file:'sim-c5a7f3.html',icon:'🌍',desc:'আহ্নিক/বার্ষিক গতি, ঋতু, সূর্যগ্রহণ, চন্দ্রগ্রহণ, জোয়ারভাটা — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'Human Body (মানবদেহ)',file:'sim-c5d41a.html',icon:'❤️',desc:'হৃৎপিণ্ড, ফুসফুস, পঞ্চেন্দ্রিয়, সুষম খাবার — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'মাটি, জল ও জীববৈচিত্র্য',file:'sim-c5e72b.html',icon:'🌱',desc:'মাটির স্তর, কেঁচো, প্রজাপতি, বন — 4K colourful 3D'},
    {cls:'Class V',sub:'Geography',ch:'পশ্চিমবঙ্গ: নদী, পাহাড় ও সমভূমি',file:'sim-c5f93c.html',icon:'🏔️',desc:'পাহাড় থেকে নদী সাগরে, ছয় ঋতু, বন — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'ভগ্নাংশ ও দশমাংশ',file:'sim-c5a84d.html',icon:'🍕',desc:'লব-হর, ১/২, ৩/৪, দশমিক — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'জ্যামিতি, পরিসীমা ও ক্ষেত্রফল',file:'sim-c5b65e.html',icon:'📐',desc:'আকৃতি, কোণ, মাঠের পরিসীমা-ক্ষেত্রফল — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'পরিবেশ ও পরিবহন',file:'sim-c5c26f.html',icon:'🚌',desc:'সড়ক-জলপথ, বায়ুদূষণ, পরিবেশ রক্ষা — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'কৃষি ও মৎস্য',file:'sim-c5g31a.html',icon:'🌾',desc:'ধানক্ষেত, মাছ চাষ, ঋতু ও ফসল — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'খনিজ ও শক্তি',file:'sim-c5h42b.html',icon:'⛏️',desc:'কয়লা-লোহা, সৌর ও বায়ুশক্তি — 4K colourful 3D'},
    {cls:'Class V',sub:'Geography',ch:'আকাশ, আবহাওয়া ও ঋতু',file:'sim-c5i53c.html',icon:'🌤️',desc:'সূর্য-চাঁদ-তারা, মেঘ-বৃষ্টি, ছয় ঋতু — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'বড় সংখ্যা',file:'sim-c5j64d.html',icon:'🔢',desc:'স্থানীয় মান, তুলনা, বিস্তার — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'গুণনীয়ক, গ.সা.গু. ও ল.সা.গু.',file:'sim-c5k75e.html',icon:'🧮',desc:'Factors, HCF, LCM — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'শতকরা',file:'sim-c5l86f.html',icon:'💯',desc:'১০০-এর মধ্যে কত, ছাড়ের হিসাব — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'চার প্রক্রিয়া',file:'sim-c5m97a.html',icon:'➕',desc:'যোগ-বিয়োগ-গুণ-ভাগ — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'গড়',file:'sim-c5n08b.html',icon:'📊',desc:'যোগফল ÷ সংখ্যা, গড় রেখা — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'ঐকিক নিয়ম',file:'sim-c5o19c.html',icon:'🍎',desc:'একটার দাম থেকে অনেকগুলোর — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'পরিমাপ',file:'sim-c5p20d.html',icon:'📏',desc:'স্কেল, সেমি-মিটার-কিমি — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'তথ্য ও স্তম্ভচিত্র',file:'sim-c5q31e.html',icon:'📈',desc:'Bar graph দিয়ে তুলনা — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'মানব বসতি',file:'sim-c5r42f.html',icon:'🏠',desc:'নদীর ধারে গ্রাম, গ্রাম-শহর — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'পশ্চিমবঙ্গ পরিচিতি',file:'sim-c5s53a.html',icon:'🗺️',desc:'হিমালয়, গঙ্গা, বঙ্গোপসাগর — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'পরিবেশ ও সম্পদ',file:'sim-c5t64b.html',icon:'🌍',desc:'আলো, বাতাস, জল, গাছ — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'বনভূমি',file:'sim-c5u75c.html',icon:'🌳',desc:'গাছ, প্রাণী, বৃষ্টি, সুন্দরবন — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'মানব অধিকার',file:'sim-c5v86d.html',icon:'🤝',desc:'খাদ্য, শিক্ষা, সবার সমান অধিকার — 4K colourful 3D'},
    {cls:'Class V',sub:'Geography',ch:'মাটি ও জল',file:'sim-c5w97e.html',icon:'💧',desc:'মাটির স্তর, ভূগর্ভস্থ জল — 4K colourful 3D'},
    {cls:'Class V',sub:'Geography',ch:'মানব বসতি',file:'sim-c5x08f.html',icon:'🏙️',desc:'গ্রাম ও শহরের বসতি — 4K colourful 3D'},
    {cls:'Class V',sub:'Bengali',ch:'ধ্বনি, বর্ণ ও শব্দ',file:'sim-c5y19a.html',icon:'🔤',desc:'স্বরবর্ণ, ব্যঞ্জনবর্ণ, শব্দ — 4K colourful 3D'},
    {cls:'Class V',sub:'Bengali',ch:'পদ পরিচয়',file:'sim-c5z20b.html',icon:'📖',desc:'বিশেষ্য ও সর্বনাম — 4K colourful 3D'},
    {cls:'Class V',sub:'Bengali',ch:'বিশেষণ ও ক্রিয়া',file:'sim-c5aa31.html',icon:'🌸',desc:'গুণ আর কাজ বোঝানো পদ — 4K colourful 3D'},
    {cls:'Class V',sub:'Bengali',ch:'লিঙ্গ ও বচন',file:'sim-c5ab42.html',icon:'👧',desc:'পুংলিঙ্গ-স্ত্রীলিঙ্গ, একবচন-বহুবচন — 4K colourful 3D'},
    {cls:'Class V',sub:'Bengali',ch:'পুরুষ ও ক্রিয়ার কাল',file:'sim-c5ac53.html',icon:'🕐',desc:'আমি-তুমি-সে, তিন কাল — 4K colourful 3D'},
    {cls:'Class V',sub:'Bengali',ch:'বাক্য ও বিরামচিহ্ন',file:'sim-c5ad64.html',icon:'✍️',desc:'দাঁড়ি, প্রশ্নচিহ্ন, কমা — 4K colourful 3D'},
    {cls:'Class V',sub:'Bengali',ch:'সমার্থক, বিপরীত ও এককথায় প্রকাশ',file:'sim-c5ah08.html',icon:'🔄',desc:'সমার্থক, বিপরীত, এককথায় প্রকাশ — 4K colourful 3D'},
    {cls:'Class V',sub:'Bengali',ch:'অনুচ্ছেদ লিখন',file:'sim-c5ba11.html',icon:'📝',desc:'শিরোনাম, ভূমিকা, মূল কথা, উপসংহার — 4K colourful 3D'},
    {cls:'Class V',sub:'Bengali',ch:'চিঠি ও গল্প লিখন',file:'sim-c5bb22.html',icon:'💌',desc:'চিঠির অংশ, গল্প ও নীতি — 4K colourful 3D'},
    {cls:'Class V',sub:'Bengali',ch:'পাতাবাহার প্রশ্নোত্তর',file:'sim-c5bc33.html',icon:'📚',desc:'গদ্য-কবিতা পড়ে প্রশ্নের উত্তর — 4K colourful 3D'},
    {cls:'Class V',sub:'Geography',ch:'পশ্চিমবঙ্গের বনভূমি',file:'sim-c5ai19.html',icon:'🌳',desc:'সুন্দরবন, পাহাড়ি বন, শাল বন — 4K colourful 3D'},
    {cls:'Class V',sub:'Geography',ch:'খনিজ ও শক্তি',file:'sim-c5aj20.html',icon:'⛏️',desc:'কয়লা, সৌর ও বায়ুশক্তি — 4K colourful 3D'},
    {cls:'Class V',sub:'English',ch:'Parts of Speech',file:'sim-c5ak31.html',icon:'🔤',desc:'Noun, Pronoun, Verb — 4K colourful 3D'},
    {cls:'Class V',sub:'English',ch:'Adjective, Adverb and Preposition',file:'sim-c5al42.html',icon:'🎨',desc:'a big house, run quickly, in/on/at — 4K colourful 3D'},
    {cls:'Class V',sub:'English',ch:'Articles: A, An and The',file:'sim-c5am53.html',icon:'🅰️',desc:'a book, an apple, the sun — 4K colourful 3D'},
    {cls:'Class V',sub:'English',ch:'Singular, Plural and Subject-Verb',file:'sim-c5an64.html',icon:'👥',desc:'book–books, He plays, They play — 4K colourful 3D'},
    {cls:'Class V',sub:'English',ch:'Tense: Present and Past',file:'sim-c5ao75.html',icon:'🕐',desc:'every day, now, yesterday — 4K colourful 3D'},
    {cls:'Class V',sub:'English',ch:'Sentence Types and Punctuation',file:'sim-c5ap86.html',icon:'❓',desc:'Full stop, question mark, exclamation — 4K colourful 3D'},
    {cls:'Class V',sub:'English',ch:'Vocabulary: Opposites and Synonyms',file:'sim-c5aq97.html',icon:'🧩',desc:'hot–cold, big–large, unkind, helpful — 4K colourful 3D'},
    {cls:'Class V',sub:'English',ch:'Seen Comprehension: How to Answer',file:'sim-c5ar08.html',icon:'📖',desc:'Read, find the line, full-sentence answer — 4K colourful 3D'},
    {cls:'Class V',sub:'English',ch:'Paragraph Writing',file:'sim-c5as19.html',icon:'✏️',desc:'My School, 8–10 sentences in order — 4K colourful 3D'},
    {cls:'Class V',sub:'English',ch:'Personal Letter and Story Writing',file:'sim-c5at20.html',icon:'💌',desc:'Dear Mother, hints in order, moral — 4K colourful 3D'},
    {cls:'Class V',sub:'History',ch:'পশ্চিমবঙ্গ: ভূমি ও মানুষের অতীত',file:'sim-c5au31.html',icon:'🏛️',desc:'নদীর ধারে বসতি, কলকাতা, মুদ্রা-প্রমাণ — 4K colourful 3D'},
    {cls:'Class V',sub:'History',ch:'বাংলার সমাজ সংস্কারক',file:'sim-c5av42.html',icon:'🕯️',desc:'রামমোহন রায়, বিদ্যাসাগর — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'দশমাংশ',file:'sim-c5a84d.html',icon:'🔢',desc:'ভগ্নাংশ ও দশমাংশ একসাথে — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'পরিসীমা ও ক্ষেত্রফল',file:'sim-c5b65e.html',icon:'📐',desc:'জ্যামিতি, পরিসীমা ও ক্ষেত্রফল একসাথে — 4K colourful 3D'},
    {cls:'Class V',sub:'History',ch:'ভারতের মহান ব্যক্তিত্ব',file:'sim-c5aw53.html',icon:'🌟',desc:'গান্ধীজি, নেতাজি, রবীন্দ্রনাথ — 4K colourful 3D'},
    {cls:'Class V',sub:'History',ch:'যুগে যুগে চাষ ও মাছ ধরা',file:'sim-c5ax64.html',icon:'🌾',desc:'ধানক্ষেত, পুকুরের মাছ — 4K colourful 3D'},
    {cls:'Class V',sub:'History',ch:'পরিবহন: তখন ও এখন',file:'sim-c5ay75.html',icon:'🚂',desc:'গরুর গাড়ি থেকে বিমান — 4K colourful 3D'},
    {cls:'Class V',sub:'History',ch:'সমাজে মানব অধিকার ও মূল্যবোধ',file:'sim-c5az86.html',icon:'❤️',desc:'সবার সমান অধিকার, সম্মান — 4K colourful 3D'},
    {cls:'Class VI',sub:'পরিবেশ ও বিজ্ঞান',ch:'জলচক্র',file:'sim-c6b9e1.html',icon:'🌧️',desc:'বাষ্পীভবন, মেঘ, বৃষ্টি, নদী, ভূগর্ভস্থ জল — 4K colourful 3D'},
    {cls:'Class VI',sub:'Physical Science',ch:'আমাদের চারপাশের ঘটনা',file:'sim-c6c11a.html',icon:'🌅',desc:'ভৌত ও রাসায়নিক পরিবর্তন — 4K colourful 3D'},
    {cls:'Class VI',sub:'Physical Science',ch:'মৌল, যৌগ ও মিশ্রণ',file:'sim-c6d22b.html',icon:'⚛️',desc:'পরমাণু, H₂O, মিশ্রণ আলাদা করা — 4K colourful 3D'},
    {cls:'Class VI',sub:'Physical Science',ch:'শিলা ও খনিজ',file:'sim-c6e33c.html',icon:'🪨',desc:'আগ্নেয়-পাললিক-রূপান্তরিত, সোনা-লোহা-কয়লা — 4K colourful 3D'},
    {cls:'Class VI',sub:'Physical Science',ch:'পরিমাপ',file:'sim-c6f44d.html',icon:'📏',desc:'স্কেল, তুলা, মাপনী চোঙ — 4K colourful 3D'},
    {cls:'Class VI',sub:'Physical Science',ch:'বল ও শক্তি',file:'sim-c6g55e.html',icon:'💪',desc:'ঠেলা-টানা, শক্তির রূপ, সোলার — 4K colourful 3D'},
    {cls:'Class VI',sub:'Physical Science',ch:'তরল ও গ্যাসের ধর্ম',file:'sim-c6h66f.html',icon:'💧',desc:'চাপ, প্লবতা, বায়ুচাপ — 4K colourful 3D'},
    {cls:'Class VI',sub:'Physical Science',ch:'সাধারণ যন্ত্র',file:'sim-c6i77a.html',icon:'⚙️',desc:'লিভার, কপিকল, ঢালু তল — 4K colourful 3D'},
    {cls:'Class VI',sub:'Life Science',ch:'জীব ও পরিবেশের পারস্পরিক নির্ভরতা',file:'sim-c6j88b.html',icon:'🌿',desc:'খাদ্য শৃঙ্খল, গাছ-হরিণ-বাঘ — 4K colourful 3D'},
    {cls:'Class VI',sub:'Life Science',ch:'মানবদেহ',file:'sim-c6k99c.html',icon:'🫀',desc:'হৃৎপিণ্ড, ফুসফুস, পাকস্থলী, হাড় — 4K colourful 3D'},
    {cls:'Class VI',sub:'Life Science',ch:'জীববৈচিত্র্য ও শ্রেণিবিন্যাস',file:'sim-c6l10d.html',icon:'🦋',desc:'মেরুদণ্ডী ও অমেরুদণ্ডী — 4K colourful 3D'},
    {cls:'Class VI',sub:'Life Science',ch:'কয়েকটি প্রাণীর অভ্যাস ও বাসস্থান',file:'sim-c6m21e.html',icon:'🐪',desc:'মাছ, বানর, উটের অভিযোজন — 4K colourful 3D'},
    {cls:'Class VI',sub:'Life Science',ch:'বর্জ্য পদার্থ',file:'sim-c6n32f.html',icon:'♻️',desc:'পচনশীল, অপচনশীল, ক্ষতিকর বর্জ্য — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'সাত ও আট অঙ্কের সংখ্যা',file:'sim-c6o43a.html',icon:'🔢',desc:'কোটি পর্যন্ত স্থানীয় মান, কমা — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'আসন্ন মান',file:'sim-c6p54b.html',icon:'🎯',desc:'নিকটতম দশক-শতক-হাজার — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'রোমান সংখ্যা',file:'sim-c6q65c.html',icon:'🏛️',desc:'I V X L C, IV=৪, IX=৯ — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'বীজগণিতের চলরাশি',file:'sim-c6r76d.html',icon:'🔤',desc:'x, y অজানা সংখ্যা, x+৫ — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'ভগ্নাংশের গুণ ও ভাগ',file:'sim-c6s87e.html',icon:'🍕',desc:'১/২×১/৩=১/৬, উল্টে গুণ — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'দশমিক ভগ্নাংশের গুণ ও ভাগ',file:'sim-c6t98f.html',icon:'💠',desc:'দশমিক বিন্দুর সরণ — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'মেট্রিক পদ্ধতি',file:'sim-c6u09a.html',icon:'📏',desc:'কিমি-মিটার-কেজি-লিটার — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'শতকরা',file:'sim-c6v10b.html',icon:'💯',desc:'১০০-র মধ্যে কত — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'আবৃত্ত দশমিক',file:'sim-c6w21c.html',icon:'♾️',desc:'০.৩৩৩... শেষ হয় না — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'ঘনবস্তু',file:'sim-c6x32d.html',icon:'🧊',desc:'তল, ধার, শীর্ষ — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'তিন সংখ্যার গ.সা.গু. ও ল.সা.গু.',file:'sim-c6y43e.html',icon:'🧮',desc:'মৌলিক উৎপাদক — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'তথ্য ও স্তম্ভচিত্র',file:'sim-c6z54f.html',icon:'📊',desc:'পরিসংখ্যা, স্তম্ভচিত্র — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'বিন্দু, রেখাংশ, রশ্মি ও রেখা',file:'sim-c6aa65.html',icon:'📍',desc:'কার প্রান্ত কোথায় — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'ক্ষেত্রফল ও পরিসীমা',file:'sim-c6ab76.html',icon:'⬛',desc:'আয়তক্ষেত্র ও বর্গক্ষেত্র — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'নির্দেশিত সংখ্যা ও সংখ্যারেখা',file:'sim-c6ac87.html',icon:'➖',desc:'ধনাত্মক, ঋণাত্মক, শূন্য — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'জ্যামিতি বাক্সের যন্ত্র',file:'sim-c6ad98.html',icon:'📐',desc:'স্কেল, চাঁদা, কম্পাস — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'বর্গমূল',file:'sim-c6ae09.html',icon:'√',desc:'√১৬ = ৪ — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'সময় পরিমাপ',file:'sim-c6af10.html',icon:'🕐',desc:'ঘণ্টা, মিনিট, AM/PM — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'বৃত্ত',file:'sim-c6ag21.html',icon:'⭕',desc:'কেন্দ্র, ব্যাসার্ধ, ব্যাস, জ্যা — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'অনুপাত ও সমানুপাত',file:'sim-c6ah32.html',icon:'⚖️',desc:'৩ : ২ তুলনার ভাষা — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'জ্যামিতিক চিত্র অঙ্কন',file:'sim-c6ai43.html',icon:'✏️',desc:'ত্রিভুজ, বর্গক্ষেত্র, বৃত্ত — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'প্রতিসাম্য',file:'sim-c6aj54.html',icon:'🦋',desc:'ভাঁজ করলে দুই অর্ধেক মেলে — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'বিভিন্ন দিক থেকে ঘনবস্তু',file:'sim-c6ak65.html',icon:'🧊',desc:'সামনে, পাশে, উপর থেকে — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'সংখ্যা নিয়ে মজা',file:'sim-c6al76.html',icon:'🎲',desc:'প্যাটার্ন খুঁজো — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'ঘনবস্তুর খোলা আকৃতি',file:'sim-c6am87.html',icon:'📦',desc:'ভাঁজ করলেই ঘনক — 4K colourful 3D'},
    {cls:'Class VI',sub:'Mathematics',ch:'ভগ্নাংশ-দশমিক-শতকরা-অনুপাতের সমতা',file:'sim-c6an98.html',icon:'🔄',desc:'রূপ বদলায়, মান নয় — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'সন্ধি পরিচয়',file:'sim-c6ao09.html',icon:'🔗',desc:'বিদ্যা + আলয় = বিদ্যালয় — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'কারক ও বিভক্তি',file:'sim-c6ap10.html',icon:'🏃',desc:'কর্তা, কর্ম, বিভক্তি — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'সমাস পরিচয়',file:'sim-c6aq21.html',icon:'🧱',desc:'মা-বাবা, রাজপুত্র — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'উপসর্গ ও প্রত্যয়',file:'sim-c6ar32.html',icon:'🧩',desc:'উপকার, অপকার, খেলোয়াড় — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'শব্দভাণ্ডার',file:'sim-c6as43.html',icon:'📚',desc:'সমার্থক ও বিপরীত শব্দ — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'বাক্য',file:'sim-c6at54.html',icon:'✍️',desc:'কর্তা, কর্ম, ক্রিয়া — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'সাধু ও চলিত ভাষা',file:'sim-c6au65.html',icon:'🗣️',desc:'করিয়া বনাম করে — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'বাগধারা ও প্রবাদ',file:'sim-c6av76.html',icon:'💬',desc:'অগস্ত্য যাত্রা, আকাশকুসুম — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'ভাবার্থ ও সারাংশ',file:'sim-c6aw87.html',icon:'💡',desc:'মূল ভাব নিজের ভাষায় — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'অনুচ্ছেদ, চিঠি ও গল্প লিখন',file:'sim-c6ax98.html',icon:'📝',desc:'ভূমিকা, মূল কথা, উপসংহার — 4K colourful 3D'},
    {cls:'Class VI',sub:'Bengali',ch:'সাহিত্য মেলা প্রশ্নোত্তর',file:'sim-c6ay09.html',icon:'📖',desc:'গদ্য-কবিতা প্রশ্নোত্তর — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Nouns: Kinds, Number and Gender',file:'sim-c6az20.html',icon:'🔤',desc:'Common, proper, abstract nouns — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Pronouns and Adjectives',file:'sim-c6ba31.html',icon:'👥',desc:'I, he, they; big, red, happy — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Tense and Verb Forms',file:'sim-c6bb42.html',icon:'🕐',desc:'Present, past, future — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Subject-Verb Agreement and Auxiliaries',file:'sim-c6bc53.html',icon:'✅',desc:'He plays, they play — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Articles and Prepositions',file:'sim-c6bd64.html',icon:'🅰️',desc:'a, an, the; in, on, under — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Sentence Kinds and Linkers',file:'sim-c6be75.html',icon:'💬',desc:'Assertive, interrogative, imperative — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Vocabulary: Prefix, Suffix, Synonyms and Antonyms',file:'sim-c6bf86.html',icon:'🧩',desc:'unhappy, careful, begin–start — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Seen and Unseen Comprehension',file:'sim-c6bg97.html',icon:'📖',desc:'Skim, scan, answer — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Paragraph Writing',file:'sim-c6bh08.html',icon:'✏️',desc:'Topic sentence to conclusion — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Story and Dialogue Writing',file:'sim-c6bi19.html',icon:'📚',desc:'Beginning, middle, end — 4K colourful 3D'},
    {cls:'Class VI',sub:'English',ch:'Answering Prose and Poetry Questions',file:'sim-c6bj20.html',icon:'🌸',desc:'Blossoms prose and poetry — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Sky Full of Sun and Stars: Solar System',file:'sim-c6bk31.html',icon:'🪐',desc:'সূর্য, গ্রহ ও তারা — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Shape of the Earth',file:'sim-c6bl42.html',icon:'🌍',desc:'অভিগত গোলক, মেরু, বিষুবরেখা — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Rotation of the Earth',file:'sim-c6bm53.html',icon:'🌗',desc:'আহ্নিক গতি ও দিন-রাত — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Revolution of the Earth and Change of Seasons',file:'sim-c6bn64.html',icon:'🍂',desc:'বার্ষিক গতি ও ঋতু — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Maps and Scales',file:'sim-c6bo75.html',icon:'🗺️',desc:'মানচিত্র, স্কেল, নির্দেশিকা — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Land, Water and Air of the Earth',file:'sim-c6bp86.html',icon:'🌊',desc:'মহাদেশ, মহাসাগর, বায়ুমণ্ডল — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Antarctica: The Ice-Covered Continent',file:'sim-c6bq97.html',icon:'🧊',desc:'বরফে ঢাকা মহাদেশ, পেঙ্গুইন — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Air Pollution and Water Pollution',file:'sim-c6br08.html',icon:'🏭',desc:'ধোঁয়া, ময়লা জল ও প্রতিকার — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Our Country India: Relief and Rivers',file:'sim-c6bs19.html',icon:'🇮🇳',desc:'হিমালয়, সমভূমি, গঙ্গা — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Climate, Soil and Natural Vegetation of India',file:'sim-c6bt20.html',icon:'🌦️',desc:'ঋতু, মাটি ও বন — 4K colourful 3D'},
    {cls:'Class VI',sub:'Geography',ch:'Economy and Life of the People of India',file:'sim-c6bu31.html',icon:'🌾',desc:'কৃষি, শিল্প ও সেবা — 4K colourful 3D'},
    {cls:'Class VI',sub:'History',ch:'Concept of History',file:'sim-c6bv42.html',icon:'🏛️',desc:'প্রমাণ দেখে অতীত জানা — 4K colourful 3D'},
    {cls:'Class VI',sub:'History',ch:'Primitive Humans in the Indian Subcontinent',file:'sim-c6bw53.html',icon:'🪨',desc:'গুহা, আগুন, হাতিয়ার, চাষের শুরু — 4K colourful 3D'},
    {cls:'Class VI',sub:'History',ch:'Harappan Civilization',file:'sim-c6bx64.html',icon:'🏙️',desc:'পরিকল্পিত শহর, নর্দমা, সিল — 4K colourful 3D'},
    {cls:'Class VI',sub:'History',ch:'Ancient India: Early and Later Vedic Age',file:'sim-c6by75.html',icon:'🕯️',desc:'বেদ, গ্রাম, গরু-সম্পদ — 4K colourful 3D'},
    {cls:'Class VI',sub:'History',ch:'Sixteen Mahajanapadas and Protest Movements',file:'sim-c6bz86.html',icon:'👑',desc:'১৬ রাজ্য, বুদ্ধ ও মহাবীর — 4K colourful 3D'},
    {cls:'Class VI',sub:'History',ch:'Empire and Administration: Maurya and Kushana Age',file:'sim-c6ca11.html',icon:'🦁',desc:'অশোক স্তম্ভ, শিলালিপি, ধম্ম — 4K colourful 3D'},
    {cls:'Class VI',sub:'History',ch:'Gupta and Post-Gupta Age',file:'sim-c6cb22.html',icon:'🌟',desc:'সোনার মুদ্রা, কালিদাস, আর্যভট্ট — 4K colourful 3D'},
    {cls:'Class VI',sub:'History',ch:'Economy and Society of Ancient India',file:'sim-c6cc33.html',icon:'🌾',desc:'কৃষি, কারিগর, বাণিজ্য, মুদ্রা — 4K colourful 3D'},
    {cls:'Class VI',sub:'History',ch:'India and the World: Cultural Exchange',file:'sim-c6cd44.html',icon:'🌏',desc:'রেশম পথ, বৌদ্ধ ধর্ম, নালন্দা — 4K colourful 3D'},
    {cls:'Class VII',sub:'Physical Science',ch:'তাপ',file:'sim-c7a11a.html',icon:'🌡️',desc:'থার্মোমিটার, লীন তাপ, ঘামে ঠান্ডা — 4K colourful 3D'},
    {cls:'Class VII',sub:'Physical Science',ch:'আলো',file:'sim-c7b22b.html',icon:'🔦',desc:'সরলরেখা, দর্পণ, প্রতিসরণ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Physical Science',ch:'তড়িৎ',file:'sim-c7c33c.html',icon:'🔋',desc:'কোষ, বন্ধ বর্তনী, পরিবাহী — 4K colourful 3D'},
    {cls:'Class VII',sub:'Physical Science',ch:'চুম্বক',file:'sim-c7d44d.html',icon:'🧲',desc:'মেরু, আকর্ষণ-বিকর্ষণ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Physical Science',ch:'পরিবেশবান্ধব শক্তি',file:'sim-c7e55e.html',icon:'☀️',desc:'সোলার, উইন্ডমিল, নবীকরণযোগ্য — 4K colourful 3D'},
    {cls:'Class VII',sub:'Physical Science',ch:'সময় ও গতি',file:'sim-c7f66f.html',icon:'🚗',desc:'দ্রুতি = দূরত্ব ÷ সময় — 4K colourful 3D'},
    {cls:'Class VII',sub:'Physical Science',ch:'পরমাণু, অণু ও বিক্রিয়া',file:'sim-c7g77a.html',icon:'⚛️',desc:'নিউক্লিয়াস, ইলেকট্রন, H₂O — 4K colourful 3D'},
    {cls:'Class VII',sub:'Physical Science',ch:'পরিবেশে পদার্থ',file:'sim-c7h88b.html',icon:'🧪',desc:'জল, দূষণ, প্লাস্টিক — 4K colourful 3D'},
    {cls:'Class VII',sub:'Life Science',ch:'জীবের বৈচিত্র্য',file:'sim-c7i99c.html',icon:'🌿',desc:'উদ্ভিদ, প্রাণী, ছত্রাক, খাদ্য শৃঙ্খল — 4K colourful 3D'},
    {cls:'Class VII',sub:'Life Science',ch:'পরিবেশ ও জনস্বাস্থ্য',file:'sim-c7j10d.html',icon:'🏥',desc:'বিশুদ্ধ জল, হাত ধোওয়া, টিকা — 4K colourful 3D'},
    {cls:'Class VII',sub:'Life Science',ch:'মানুষের খাদ্য',file:'sim-c7k21e.html',icon:'🍎',desc:'শর্করা, প্রোটিন, সুষম খাদ্য — 4K colourful 3D'},
    {cls:'Class VII',sub:'Life Science',ch:'পরিবেশ সংকট ও সংরক্ষণ',file:'sim-c7l32f.html',icon:'🌳',desc:'গাছ কাটা, চারা লাগানো — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'পূর্বপাঠের পুনরালোচনা',file:'sim-c7m43a.html',icon:'🔁',desc:'সংখ্যা, ভগ্নাংশ, বীজগণিত ঝালাই — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'অনুপাত',file:'sim-c7n54b.html',icon:'⚖️',desc:'৩ : ২ তুলনা — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'সমানুপাত',file:'sim-c7o65c.html',icon:'🔗',desc:'৩:২ = ৬:৪ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'পূর্ণসংখ্যার চার প্রক্রিয়া',file:'sim-c7p76d.html',icon:'➖',desc:'সংখ্যারেখা, চিহ্নের নিয়ম — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'সূচক',file:'sim-c7q87e.html',icon:'🔢',desc:'২³ = ৮, ভিত্তি ও সূচক — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'বীজগাণিতিক প্রক্রিয়া',file:'sim-c7r98f.html',icon:'🧮',desc:'সদৃশ পদ, ৩x + ২x = ৫x — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'কম্পাসে নির্দিষ্ট কোণ অঙ্কন',file:'sim-c7s09a.html',icon:'📐',desc:'৩০°, ৪৫°, ৬০°, ৯০° কোণ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'ত্রিভুজ অঙ্কন',file:'sim-c7t10b.html',icon:'🔺',desc:'তিন বাহু, দুই বাহু ও কোণ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'সর্বসমতা',file:'sim-c7u21c.html',icon:'🪞',desc:'একই মাপ, একই আকার — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'আসন্ন মান',file:'sim-c7v32d.html',icon:'🎯',desc:'৪৭৫ ≈ ৫০০ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'ভগ্নাংশের বর্গমূল',file:'sim-c7w43e.html',icon:'√',desc:'√(৯/১৬) = ৩/৪ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'বীজগাণিতিক সূত্র',file:'sim-c7x54f.html',icon:'🧮',desc:'(a+b)² = a²+২ab+b² — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'সমান্তরাল রেখা ও ভেদক',file:'sim-c7y65a.html',icon:'〰️',desc:'অনুরূপ ও একান্তর কোণ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'ত্রিভুজের ধর্ম',file:'sim-c7z76b.html',icon:'🔺',desc:'তিন কোণের যোগ ১৮০° — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'সময় ও দূরত্ব',file:'sim-c7aa87.html',icon:'🚗',desc:'দূরত্ব = দ্রুতি × সময় — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'দ্বিস্তম্ভচিত্র',file:'sim-c7ab98.html',icon:'📊',desc:'দুটি তথ্য পাশাপাশি তুলনা — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'আয়ত ও বর্গক্ষেত্রের ক্ষেত্রফল',file:'sim-c7ac09.html',icon:'⬛',desc:'ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'প্রতিসাম্য',file:'sim-c7ad10.html',icon:'🦋',desc:'ভাঁজে দুই অর্ধেক মেলে — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'উৎপাদকে বিশ্লেষণ',file:'sim-c7ae21.html',icon:'🧩',desc:'x²+৫x+৬ = (x+২)(x+৩) — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'চতুর্ভুজের শ্রেণিবিভাগ',file:'sim-c7af32.html',icon:'⬛',desc:'আয়ত, বর্গ, রম্বস, সামান্তরিক — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'চতুর্ভুজ অঙ্কন',file:'sim-c7ag43.html',icon:'✏️',desc:'পাঁচটি মাপে চতুর্ভুজ অঙ্কন — 4K colourful 3D'},
    {cls:'Class VII',sub:'Mathematics',ch:'সমীকরণ গঠন ও সমাধান',file:'sim-c7ah54.html',icon:'⚖️',desc:'২x+৩=১১ হলে x=৪ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'সন্ধি: স্বর ও ব্যঞ্জন',file:'sim-c7ai65.html',icon:'🔗',desc:'বিদ্যা + আলয় = বিদ্যালয় — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'শব্দগঠন: তৎসম, তদ্ভব, দেশি, বিদেশি',file:'sim-c7aj76.html',icon:'📚',desc:'উৎস অনুযায়ী শব্দের ভাগ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'সমার্থক ও বিপরীত শব্দ',file:'sim-c7ak87.html',icon:'🔄',desc:'জল = পানি, দিন ≠ রাত — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'পদ পরিচয় ও রূপান্তর',file:'sim-c7al98.html',icon:'🧩',desc:'বিশেষ্য, সর্বনাম, বিশেষণ, ক্রিয়া — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'কারক ও বিভক্তি',file:'sim-c7am09.html',icon:'🏃',desc:'কর্তা, কর্ম, করণ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'ক্রিয়া: কাল, পুরুষ ও ভাব',file:'sim-c7an10.html',icon:'🕐',desc:'অতীত, বর্তমান, ভবিষ্যৎ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'বাক্য গঠন ও বিরামচিহ্ন',file:'sim-c7ao21.html',icon:'✍️',desc:'উদ্দেশ্য, বিধেয়, দাঁড়ি, প্রশ্নচিহ্ন — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'এককথায় প্রকাশ ও বাগধারা',file:'sim-c7ap32.html',icon:'💬',desc:'অনাথ, আকাশকুসুম — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'ভাবার্থ, ভাবসম্প্রসারণ ও সারাংশ',file:'sim-c7aq43.html',icon:'💡',desc:'মূল ভাব নিজের ভাষায় — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'অনুচ্ছেদ, চিঠি ও গল্প লিখন',file:'sim-c7ar54.html',icon:'📝',desc:'ভূমিকা, মূল কথা, উপসংহার — 4K colourful 3D'},
    {cls:'Class VII',sub:'Bengali',ch:'সাহিত্য মেলা ও মাকু প্রশ্নোত্তর',file:'sim-c7as65.html',icon:'📖',desc:'গদ্যের চরিত্র, কবিতার মূলভাব — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Parts of Speech and Noun Classification',file:'sim-c7at76.html',icon:'🔤',desc:'Noun, Pronoun, Verb, Adjective — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Tense: Simple, Continuous and Perfect',file:'sim-c7au87.html',icon:'🕐',desc:'I play, I am playing, I have played — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Modals and Subject-Verb Agreement',file:'sim-c7av98.html',icon:'✅',desc:'can, must, may — He plays, They play — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Voice Change: Introduction',file:'sim-c7aw09.html',icon:'🔄',desc:'Active and passive voice — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Narration: Direct and Indirect Speech',file:'sim-c7ax10.html',icon:'💬',desc:'He said that he was ill — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Joining Sentences and Linkers',file:'sim-c7ay21.html',icon:'🔗',desc:'and, but, because, so — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Articles, Prepositions and Phrasal Verbs',file:'sim-c7az32.html',icon:'🅰️',desc:'a book, an egg, the sun — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Vocabulary: Word Formation and Opposites',file:'sim-c7ba43.html',icon:'🧩',desc:'unhappy, careful, synonyms — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Seen and Unseen Comprehension',file:'sim-c7bb54.html',icon:'📖',desc:'skim, scan, own words — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Paragraph, Letter and Biography Writing',file:'sim-c7bc65.html',icon:'✏️',desc:'topic sentence, points, conclusion — 4K colourful 3D'},
    {cls:'Class VII',sub:'English',ch:'Story, Dialogue and Answering Blossoms Questions',file:'sim-c7bd76.html',icon:'📚',desc:'beginning, middle, end, moral — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:"Earth's Revolution",file:'sim-c7be87.html',icon:'🌍',desc:'বার্ষিক গতি, ঋতু বদল — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:"Location of a Place on the Earth's Surface",file:'sim-c7bf98.html',icon:'📍',desc:'অক্ষাংশ, দ্রাঘিমাংশ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:'Air Pressure',file:'sim-c7bg09.html',icon:'🌡️',desc:'উচ্চচাপ, নিম্নচাপ, বায়ুপ্রবাহ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:'Landforms',file:'sim-c7bh10.html',icon:'⛰️',desc:'পর্বত, মালভূমি, সমভূমি — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:'River',file:'sim-c7bi21.html',icon:'🏞️',desc:'উৎস, তিন গতি, ব-দ্বীপ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:'Rock and Soil',file:'sim-c7bj32.html',icon:'🪨',desc:'তিন প্রকার শিলা, মাটি — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:'Water Pollution',file:'sim-c7bk43.html',icon:'🚱',desc:'কারণ, ফল, প্রতিকার — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:'Soil Pollution',file:'sim-c7bl54.html',icon:'🌱',desc:'কারণ, ফল, প্রতিকার — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:'Continent of Asia',file:'sim-c7bm65.html',icon:'🌏',desc:'বৃহত্তম মহাদেশ, হিমালয় — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:'Continent of Africa',file:'sim-c7bn76.html',icon:'🦁',desc:'সাহারা, নীল নদ — 4K colourful 3D'},
    {cls:'Class VII',sub:'Geography',ch:'Continent of Europe',file:'sim-c7bo87.html',icon:'🏰',desc:'আল্পস, দানিয়ুব, মৃদু জলবায়ু — 4K colourful 3D'},
    {cls:'Class VII',sub:'History',ch:'Concept of History',file:'sim-c7bp98.html',icon:'🏛️',desc:'প্রমাণ থেকে অতীত জানা — 4K colourful 3D'},
    {cls:'Class VII',sub:'History',ch:'Indian Political History: 7th-12th Century',file:'sim-c7bq09.html',icon:'👑',desc:'পাল, প্রতিহার, রাষ্ট্রকূট, চোল — 4K colourful 3D'},
    {cls:'Class VII',sub:'History',ch:'Indian Society, Economy and Culture: 7th-12th Century',file:'sim-c7br10.html',icon:'🌾',desc:'গ্রাম, মন্দির-নগর, ভক্তি — 4K colourful 3D'},
    {cls:'Class VII',sub:'History',ch:'The Delhi Sultanate: Turko-Afghan Rule',file:'sim-c7bs21.html',icon:'🕌',desc:'১২০৬-১৫২৬, পাঁচ বংশ — 4K colourful 3D'},
    {cls:'Class VII',sub:'History',ch:'The Mughal Empire',file:'sim-c7bt32.html',icon:'🕌',desc:'বাবর থেকে আওরঙ্গজেব — 4K colourful 3D'},
    {cls:'Class VII',sub:'History',ch:'Cities, Merchants and Trade',file:'sim-c7bu43.html',icon:'🏙️',desc:'মধ্যযুগের নগর, বণিক, বন্দর — 4K colourful 3D'},
    {cls:'Class VII',sub:'History',ch:'Lifestyle and Culture: Sultanate and Mughal Period',file:'sim-c7bv54.html',icon:'🎨',desc:'স্থাপত্য, সংগীত, ভক্তি-সুফি — 4K colourful 3D'},
    {cls:'Class VII',sub:'History',ch:'Crisis of the Mughal Empire',file:'sim-c7bw65.html',icon:'📉',desc:'১৭০৭-এর পর সাম্রাজ্যের ভাঙন — 4K colourful 3D'},
    {cls:'Class VII',sub:'History',ch:"Today's India: Government, Democracy and Self-Governance",file:'sim-c7bx76.html',icon:'🗳️',desc:'সংবিধান, নির্বাচন, পঞ্চায়েত — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Physical Science',ch:'Physical Environment: Force and Pressure',file:'sim-c8a11a.html',icon:'💪',desc:'বল, চাপ, ঘর্ষণ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Physical Science',ch:'Physical Environment: Forces Active Without Contact',file:'sim-c8b22b.html',icon:'🧲',desc:'অভিকর্ষ, চুম্বক, স্থির তড়িৎ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Physical Science',ch:'Physical Environment: Heat',file:'sim-c8c33c.html',icon:'🌡️',desc:'পরিবহণ, পরিচলন, বিকিরণ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Physical Science',ch:'Physical Environment: Light',file:'sim-c8d44d.html',icon:'🔦',desc:'প্রতিফলন, প্রতিসরণ, প্রিজম — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Physical Science',ch:'Element, Compound and Chemical Reaction',file:'sim-c8e55e.html',icon:'⚗️',desc:'মৌল, যৌগ, বিক্রিয়া — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Physical Science',ch:'Know About Some Common Gases',file:'sim-c8f66f.html',icon:'🧪',desc:'অক্সিজেন, হাইড্রোজেন, CO₂ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Physical Science',ch:'Occurrence of Carbon and its Compounds in Nature',file:'sim-c8g77a.html',icon:'💎',desc:'হীরে, গ্রাফাইট, জীবাশ্ম জ্বালানি — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Physical Science',ch:'Analysis of Natural Phenomenon',file:'sim-c8h88b.html',icon:'⚡',desc:'বজ্রপাত, ভূমিকম্প, বন্যা — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Life Science',ch:'Structure of Living Organisms',file:'sim-c8i99c.html',icon:'🔬',desc:'কোষ, কলা, অঙ্গ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Life Science',ch:'World of Microbes',file:'sim-c8j10d.html',icon:'🦠',desc:'ব্যাকটেরিয়া, ভাইরাস, ছত্রাক — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Life Science',ch:'Human Food and Food Production',file:'sim-c8k21e.html',icon:'🍎',desc:'সুষম খাদ্য, পুষ্টি — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Life Science',ch:'Endocrine System and Adolescence',file:'sim-c8l32f.html',icon:'🧠',desc:'হরমোন, গ্রন্থি, বয়ঃসন্ধি — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Life Science',ch:'Biodiversity, Environmental Crisis and Conservation of Endangered Animals',file:'sim-c8m43a.html',icon:'🦁',desc:'জীববৈচিত্র্য, বিপন্ন প্রাণী — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Life Science',ch:'Environment Around Us and Plant Kingdom',file:'sim-c8n54b.html',icon:'🌳',desc:'শৈবাল থেকে গুপ্তবীজী — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Revision of Previous Lessons',file:'sim-c8o65c.html',icon:'🔁',desc:'সংখ্যা, বীজগণিত, জ্যামিতি ঝালাই — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Pie Chart',file:'sim-c8p76d.html',icon:'🥧',desc:'বৃত্তে তথ্য, কেন্দ্রীয় কোণ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Concept of Rational Numbers',file:'sim-c8q87e.html',icon:'➗',desc:'p/q আকার, সংখ্যারেখা — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Multiplication and Division of Polynomials',file:'sim-c8r98f.html',icon:'🧮',desc:'বহুপদীর গুণ ও ভাগ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Determination of Cube',file:'sim-c8s09a.html',icon:'🧊',desc:'ঘন, পূর্ণঘন, ঘনমূল — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Complementary, Supplementary and Adjacent Angles',file:'sim-c8t10b.html',icon:'📐',desc:'পূরক ৯০°, সম্পূরক ১৮০° — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Concept of Vertically Opposite Angles',file:'sim-c8u21c.html',icon:'✖️',desc:'বিপ্রতীপ কোণ সমান — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Properties of Parallel Lines and Transversals',file:'sim-c8v32d.html',icon:'〰️',desc:'অনুরূপ, একান্তর কোণ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Relation between Two Sides of a Triangle and their Opposite Angles',file:'sim-c8w43e.html',icon:'🔺',desc:'বড় বাহু, বড় কোণ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Rule of Three',file:'sim-c8x54f.html',icon:'⚖️',desc:'সরল ও ব্যস্ত সমানুপাত — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Percentage',file:'sim-c8y65a.html',icon:'💯',desc:'লাভ-ক্ষতি, ছাড়, সরল সুদ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Mixture',file:'sim-c8z76b.html',icon:'🧪',desc:'গড় দাম ও মেশানোর অনুপাত — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Factorization of Algebraic Expressions',file:'sim-c8aa87.html',icon:'🧩',desc:'সাধারণ উৎপাদক, দল, সূত্র — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'HCF and LCM of Algebraic Expressions',file:'sim-c8ab98.html',icon:'🔢',desc:'সাধারণ ছোট ঘাত, সব বড় ঘাত — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Simplification of Algebraic Expressions',file:'sim-c8ac09.html',icon:'✂️',desc:'বন্ধনী, সদৃশ পদ, ল.সা.গু. — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Verification of the Relation between Angles and Sides of a Triangle',file:'sim-c8ad10.html',icon:'📏',desc:'মেপে যাচাই — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Time and Work',file:'sim-c8ae21.html',icon:'⏰',desc:'১ দিনের কাজ, একসঙ্গে সময় — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Graph',file:'sim-c8af32.html',icon:'📈',desc:'x-অক্ষ, y-অক্ষ, বিন্দু (x, y) — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Formation and Solution of Equations',file:'sim-c8ag43.html',icon:'⚖️',desc:'অজানা x, পক্ষান্তর, যাচাই — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Geometric Proofs',file:'sim-c8ah54.html',icon:'🧾',desc:'দত্ত, প্রমাণ্য, ধাপে ধাপে কারণ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Construction of Triangles',file:'sim-c8ai65.html',icon:'📐',desc:'বাহু, কোণ, পরিসীমা, উচ্চতা — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Construction of Parallel Lines',file:'sim-c8aj76.html',icon:'〰️',desc:'অনুরূপ কোণ সমান, দূরত্ব সমান — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Mathematics',ch:'Division of a Line Segment into Equal Parts',file:'sim-c8ak87.html',icon:'📏',desc:'সহায়ক রশ্মি, সমান দাগ, সমান্তরাল রেখা — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Dal Bishleshan and Dhwani Paribartan (দল বিশ্লেষণ)',file:'sim-c8al98.html',icon:'🔤',desc:'মুক্ত দল, রুদ্ধ দল, ধ্বনি বদল — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Samas: All Types (সমাস)',file:'sim-c8am09.html',icon:'🧱',desc:'দ্বন্দ্ব, তৎপুরুষ, কর্মধারয়, দ্বিগু, বহুব্রীহি — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Sadhu-Chalit Rupantar (সাধু-চলিত রূপান্তর)',file:'sim-c8an10.html',icon:'🗣️',desc:'করিয়া থেকে করে, হইল থেকে হল — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Bakya Sankochan: Ek Kathay Prakash',file:'sim-c8ao21.html',icon:'💬',desc:'অনেক কথা এক শব্দে — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Bakya Paribartan: Saral, Jatil, Jougik',file:'sim-c8ap32.html',icon:'✍️',desc:'সরল, জটিল, যৌগিক — অর্থ একই — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Karak, Bibhakti and Anusarga',file:'sim-c8aq43.html',icon:'🔗',desc:'কে, কী, দিয়ে, থেকে — প্রশ্ন করে কারক চেনো — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Shabda Gathan: Upsarga, Pratyay, Sandhi Revision',file:'sim-c8ar54.html',icon:'🧩',desc:'উপসর্গ আগে, প্রত্যয় শেষে, সন্ধিতে ধ্বনি মেলে — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Bachya Paribartan Parichay (বাচ্য)',file:'sim-c8as65.html',icon:'🔄',desc:'কর্তা, কর্ম না ভাব — কার প্রাধান্য — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Bhabartha, Sarangsha and Bhabsamprasaran',file:'sim-c8at76.html',icon:'💡',desc:'ভাবার্থ, সারাংশ, ভাবসম্প্রসারণ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Prabandha Rachana (প্রবন্ধ রচনা)',file:'sim-c8au87.html',icon:'📝',desc:'ভূমিকা, মূল অংশ, উপসংহার — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Patra, Pratibedan and Sanglap',file:'sim-c8av98.html',icon:'✉️',desc:'পত্র, প্রতিবেদন, সংলাপের কাঠামো — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Bengali',ch:'Answering Sahitya Mela and Pather Panchali Questions',file:'sim-c8aw09.html',icon:'📖',desc:'গদ্য, কবিতা, সহায়ক পাঠ — প্রশ্নোত্তরের কৌশল — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Tense and Verb Forms: Advanced Practice',file:'sim-c8ax10.html',icon:'⏳',desc:'Since, for, while — সময় বুঝে tense বাছো — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Clauses and Sentence Types',file:'sim-c8ay21.html',icon:'🧱',desc:'Main ও subordinate clause — simple, compound, complex — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Voice Change',file:'sim-c8az32.html',icon:'🔁',desc:'Passive = be + past participle, tense একই — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Narration Change',file:'sim-c8ba43.html',icon:'💬',desc:'That, if/whether, to-infinitive — narration বদলের নিয়ম — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Infinitives, Gerunds and Participles',file:'sim-c8bb54.html',icon:'🌱',desc:'To read, reading, broken — রূপ নয়, কাজ দেখে চেনো — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Articles, Prepositions and Phrasal Verbs',file:'sim-c8bc65.html',icon:'🔤',desc:'A/an ধ্বনিতে, the নির্দিষ্টে — ছোট শব্দের বড় কাজ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Transformation of Sentences',file:'sim-c8bd76.html',icon:'🔄',desc:'অর্থ একই, গঠন বদল — too-to, no sooner, despite — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Vocabulary: Synonyms, Antonyms and Homophones',file:'sim-c8be87.html',icon:'📚',desc:'একই অর্থ, বিপরীত অর্থ, একই উচ্চারণ — শব্দভাণ্ডার — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Seen and Unseen Comprehension',file:'sim-c8bf98.html',icon:'🔍',desc:'প্রশ্ন আগে, মূল শব্দ ধরে উত্তর খোঁজো — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Notice and Summary Writing',file:'sim-c8bg09.html',icon:'📌',desc:'কে, কী, কখন, কোথায় — কম কথায় পরিষ্কার বার্তা — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Dialogue and Letter Writing',file:'sim-c8bh10.html',icon:'✉️',desc:'স্বাভাবিক সংলাপ আর চিঠির সঠিক কাঠামো — 4K colourful 3D'},
    {cls:'Class VIII',sub:'English',ch:'Story, Paragraph and Answering Blossoms Questions',file:'sim-c8bi21.html',icon:'📖',desc:'সংকেত ধরে গল্প, এক ভাবে অনুচ্ছেদ, পাঠ থেকে উত্তর — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'Interior of the Earth',file:'sim-c8bj32.html',icon:'🌋',desc:'ভূত্বক, গুরুমণ্ডল, কেন্দ্রমণ্ডল — পৃথিবীর ভিতরের স্তর — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'Unstable Earth',file:'sim-c8bk43.html',icon:'🌐',desc:'পাত সঞ্চালন, ভূমিকম্প, আগ্নেয়গিরি, সুনামি — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'Rocks',file:'sim-c8bl54.html',icon:'🪨',desc:'আগ্নেয়, পাললিক, রূপান্তরিত — তিন রকম শিলা ও শিলাচক্র — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'Pressure Belts and Winds',file:'sim-c8bm65.html',icon:'🌬️',desc:'নিম্নচাপ-উচ্চচাপ বলয় আর নিয়ত বায়ু — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'Cloud and Rain',file:'sim-c8bn76.html',icon:'🌧️',desc:'বাষ্পীভবন, ঘনীভবন, মেঘ আর বৃষ্টি — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'Climatic Regions',file:'sim-c8bo87.html',icon:'🌦️',desc:'নিরক্ষীয়, মৌসুমি, মরু, ভূমধ্যসাগরীয়, মেরু জলবায়ু — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'Human Activities and Environmental Degradation',file:'sim-c8bp98.html',icon:'🏭',desc:'বন কাটা, দূষণ, বিশ্ব উষ্ণায়ন আর প্রতিকার — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'Neighbouring Countries of India and Relations with Them',file:'sim-c8bq09.html',icon:'🤝',desc:'ভারতের প্রতিবেশী দেশ আর তাদের সঙ্গে সম্পর্ক — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'North America',file:'sim-c8br10.html',icon:'🗽',desc:'রকি পর্বত, মিসিসিপি, পঞ্চ হ্রদ, প্রেইরি — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'South America',file:'sim-c8bs21.html',icon:'🌴',desc:'আন্দিজ, আমাজন, আতাকামা, পম্পাস — 4K colourful 3D'},
    {cls:'Class VIII',sub:'Geography',ch:'Oceania',file:'sim-c8bt32.html',icon:'🦘',desc:'অস্ট্রেলিয়া, নিউজিল্যান্ড, প্রশান্ত মহাসাগরের দ্বীপ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'History',ch:'Concept of History',file:'sim-c8bu43.html',icon:'🏛️',desc:'লিখিত ও বস্তুগত প্রমাণ, যাচাই — 4K colourful 3D'},
    {cls:'Class VIII',sub:'History',ch:'Rise of Regional Powers',file:'sim-c8bv54.html',icon:'👑',desc:'মুঘল পতনের পর আঞ্চলিক রাজ্যের উত্থান — 4K colourful 3D'},
    {cls:'Class VIII',sub:'History',ch:'Establishment of Colonial Authority',file:'sim-c8bw65.html',icon:'⚔️',desc:'পলাশি, বক্সার, দেওয়ানি, অধীনতামূলক মিত্রতা — 4K colourful 3D'},
    {cls:'Class VIII',sub:'History',ch:'Character of the Colonial Economy',file:'sim-c8bx76.html',icon:'💰',desc:'ভূমিরাজস্ব, কাঁচামাল রপ্তানি, শিল্পের পতন — 4K colourful 3D'},
    {cls:'Class VIII',sub:'History',ch:'Reaction to Colonial Rule: Cooperation and Rebellion',file:'sim-c8by87.html',icon:'🔥',desc:'সিপাহি, সাঁওতাল ও নীল বিদ্রোহ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'History',ch:'Early Development of Nationalism',file:'sim-c8bz98.html',icon:'🇮🇳',desc:'সমাজসংস্কার, সভা-সমিতি, কংগ্রেস ১৮৮৫ — 4K colourful 3D'},
    {cls:'Class VIII',sub:'History',ch:"Ideals and Evolution of India's National Movement",file:'sim-c8ca09.html',icon:'✊',desc:'স্বদেশি, গান্ধীজির আন্দোলন, বিপ্লবী ধারা — 4K colourful 3D'},
    {cls:'Class VIII',sub:'History',ch:'From Communalism to Partition',file:'sim-c8cb10.html',icon:'🕊️',desc:'সাম্প্রদায়িক রাজনীতি, দেশভাগ ১৯৪৭, উদ্বাস্তু সমস্যা — 4K colourful 3D'},
    {cls:'Class VIII',sub:'History',ch:"Indian Constitution: Democratic Structure and Citizen's Rights",file:'sim-c8cc21.html',icon:'📜',desc:'সংবিধান, গণতন্ত্র, মৌলিক অধিকার ও কর্তব্য — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Measurement',file:'sim-c9a11a.html',icon:'📏',desc:'দৈর্ঘ্য, ভর, সময়, SI একক — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Force and Motion',file:'sim-c9b22b.html',icon:'🚀',desc:'বেগ, ত্বরণ, নিউটনের সূত্র, ভরবেগ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Matter: Structure and Properties',file:'sim-c9c33c.html',icon:'🧊',desc:'কঠিন, তরল, গ্যাস, অবস্থান্তর — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Atomic Structure',file:'sim-c9d44d.html',icon:'⚛️',desc:'প্রোটন, নিউট্রন, ইলেকট্রন, কক্ষপথ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Mole Concept',file:'sim-c9e55e.html',icon:'🧮',desc:'অ্যাভোগাড্রো সংখ্যা, মোলার ভর, 22.4 L — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Solution',file:'sim-c9f66f.html',icon:'🥤',desc:'দ্রাব, দ্রাবক, গাঢ়ত্ব, সম্পৃক্ত দ্রবণ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Acids, Bases and Salts',file:'sim-c9g77a.html',icon:'🧪',desc:'pH স্কেল, লিটমাস, প্রশমন বিক্রিয়া — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Separation of Components of a Mixture',file:'sim-c9h88b.html',icon:'⚗️',desc:'পরিস্রাবণ, পাতন, ঊর্ধ্বপাতন, কেলাসন — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Water',file:'sim-c9i99c.html',icon:'💧',desc:'খর ও মৃদু জল, দূষণ, পরিশোধন — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Work, Power and Energy',file:'sim-c9j10d.html',icon:'⚡',desc:'W = Fs, ক্ষমতা, গতিশক্তি ও স্থিতিশক্তি — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Heat',file:'sim-c9k21e.html',icon:'🌡️',desc:'আপেক্ষিক তাপ, প্রসারণ, তাপ সঞ্চালন — 4K colourful 3D'},
    {cls:'Class IX',sub:'Physical Science',ch:'Sound',file:'sim-c9l32f.html',icon:'🔊',desc:'কম্পাঙ্ক, প্রাবল্য, প্রতিধ্বনি, বেগ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Life Science',ch:'Life and Its Diversity',file:'sim-c9m43a.html',icon:'🦠',desc:'জীবের লক্ষণ, পাঁচ রাজ্য, দ্বিপদ নামকরণ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Life Science',ch:'Levels of Organisation of Life',file:'sim-c9n54b.html',icon:'🔬',desc:'কোষ, কলা, অঙ্গ, তন্ত্র, জীবদেহ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Life Science',ch:'Physiological Processes of Life',file:'sim-c9o65c.html',icon:'🫀',desc:'পুষ্টি, শ্বসন, সংবহন, রেচন, সমন্বয় — 4K colourful 3D'},
    {cls:'Class IX',sub:'Life Science',ch:'Biology and Human Welfare',file:'sim-c9p76d.html',icon:'💉',desc:'টিকা, অ্যান্টিবায়োটিক, উপকারী জীবাণু, স্বাস্থ্য — 4K colourful 3D'},
    {cls:'Class IX',sub:'Life Science',ch:'Environment and Its Resources',file:'sim-c9q87e.html',icon:'🌍',desc:'সম্পদ, খাদ্য শৃঙ্খল, দূষণ, সংরক্ষণ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Real Numbers',file:'sim-c9r98f.html',icon:'🔢',desc:'মূলদ, অমূলদ, সংখ্যারেখা, দশমিক বিস্তার — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Theory of Indices',file:'sim-c9s09a.html',icon:'🔼',desc:'aᵐ×aⁿ, a⁰=1, ঋণাত্মক ও ভগ্নাংশ সূচক — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Logarithm',file:'sim-c9t10b.html',icon:'🪵',desc:'log(mn), log(m/n), log aⁿ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Polynomials',file:'sim-c9u21c.html',icon:'🧮',desc:'মাত্রা, শূন্য, ভাগশেষ উপপাদ্য — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Factorization',file:'sim-c9v32d.html',icon:'🧩',desc:'সাধারণ উৎপাদক, মাঝের পদ, a²−b² — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Two Dimensional Graph',file:'sim-c9w43e.html',icon:'📈',desc:'অক্ষ, বিন্দু (x,y), চার পাদ, সরলরেখা — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Solution of Linear Simultaneous Equation',file:'sim-c9x54f.html',icon:'⚖️',desc:'পরিবর্ত, অপনয়ন, ছেদবিন্দু — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Profit and Loss',file:'sim-c9y65a.html',icon:'💰',desc:'ক্রয়মূল্য, লাভ%, ছাড় — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Different Properties of Parallelogram',file:'sim-c9z76b.html',icon:'▱',desc:'বিপরীত বাহু-কোণ, কর্ণ সমদ্বিখণ্ডন — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Theorems Regarding Intercepts and Mid-points',file:'sim-c9aa87.html',icon:'📐',desc:'মধ্যবিন্দু উপপাদ্য, সমান ছেদ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Theorems on Area',file:'sim-c9ab98.html',icon:'🟧',desc:'একই ভূমি-সমান্তরালে ক্ষেত্রফল সমান — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Theorems of Concurrency',file:'sim-c9ac09.html',icon:'✳️',desc:'ভরকেন্দ্র, পরিকেন্দ্র, অন্তঃকেন্দ্র, লম্ববিন্দু — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Application of Pythagoras Theorem',file:'sim-c9ad10.html',icon:'📏',desc:'অতিভুজ² = বাহুদ্বয়ের বর্গের যোগ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Construction',file:'sim-c9ae21.html',icon:'🧭',desc:'রুলার-কম্পাসে ত্রিভুজ, লম্ব, কোণ সমদ্বিখণ্ডন — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Formula of Distance Between Points',file:'sim-c9af32.html',icon:'📍',desc:'√[(x₂−x₁)²+(y₂−y₁)²] — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Rectangle, Square and Triangle',file:'sim-c9ag43.html',icon:'🟦',desc:'ক্ষেত্রফল, কর্ণ, হেরনের সূত্র — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Perimeter and Area of Circle',file:'sim-c9ah54.html',icon:'⭕',desc:'পরিধি 2πr, ক্ষেত্রফল πr² — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Frequency Distribution',file:'sim-c9ai65.html',icon:'📊',desc:'শ্রেণি, মধ্যমান, গড় Σfx/Σf — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Graphs and Charts',file:'sim-c9aj76.html',icon:'📈',desc:'স্তম্ভচিত্র, আয়তলেখ, পাই চিত্র — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Theory of Sets',file:'sim-c9ak87.html',icon:'⭕',desc:'সেট, উপাদান, সংযোগ-ছেদ, ভেন চিত্র — 4K colourful 3D'},
    {cls:'Class IX',sub:'Mathematics',ch:'Theory of Probability',file:'sim-c9al98.html',icon:'🎲',desc:'অনুকূল ফল ÷ মোট ফল, 0 থেকে 1 — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Dhwani and Dhwani Paribartan (ধ্বনি ও ধ্বনি পরিবর্তন)',file:'sim-c9am09.html',icon:'🔊',desc:'স্বর-ব্যঞ্জন, স্বরসঙ্গতি, অপিনিহিতি — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Sandhi (সন্ধি)',file:'sim-c9an10.html',icon:'🔗',desc:'স্বরসন্ধি, ব্যঞ্জনসন্ধি, বিসর্গসন্ধি — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Shabda Gathan: Upsarga and Pratyay (শব্দগঠন)',file:'sim-c9ao21.html',icon:'🧩',desc:'উপসর্গ আগে, প্রত্যয় শেষে — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Bangla Shabda Bhandar (বাংলা শব্দভাণ্ডার)',file:'sim-c9ap32.html',icon:'📚',desc:'তৎসম, তদ্ভব, দেশি, বিদেশি — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Shabda and Pad (শব্দ ও পদ)',file:'sim-c9aq43.html',icon:'🧱',desc:'শব্দ থেকে পদ, পাঁচ প্রকার পদ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Bhabartha Likhan (ভাবার্থ লিখন)',file:'sim-c9ar54.html',icon:'💡',desc:'মূল ভাব নিজের ভাষায়, লাইন তোলা নয় — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Bhabsamprasaran (ভাবসম্প্রসারণ)',file:'sim-c9as65.html',icon:'🌱',desc:'সংক্ষিপ্ত ভাবকে বিস্তারিত করে ফোটানো — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Sarangsha Likhan (সারাংশ লিখন)',file:'sim-c9at76.html',icon:'✂️',desc:'মূল কথা এক-তৃতীয়াংশে, নিজের ভাষায় — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Galpo Likhan (গল্প লিখন)',file:'sim-c9au87.html',icon:'📖',desc:'সংকেত ধরে আরম্ভ-মধ্য-পরিণতি — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Prabandha Rachana (প্রবন্ধ রচনা)',file:'sim-c9av98.html',icon:'📝',desc:'ভূমিকা, মূল অংশ, উপসংহার — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Answering Prose Questions (Sahitya Sanchayan)',file:'sim-c9aw09.html',icon:'📖',desc:'ঘটনা-চরিত্র-দ্বন্দ্ব ধরে উত্তর — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Answering Poetry Questions',file:'sim-c9ax10.html',icon:'🌸',desc:'মূল ভাব আগে, তারপর চিত্রকল্প — 4K colourful 3D'},
    {cls:'Class IX',sub:'Bengali',ch:'Supplementary Reader: How to Answer',file:'sim-c9ay21.html',icon:'📚',desc:'গল্প-চরিত্র-বার্তা ধরে সংক্ষিপ্ত উত্তর — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Nouns: Kinds, Number and Gender',file:'sim-c9az32.html',icon:'🏷️',desc:'Proper থেকে Abstract, singular-plural — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Pronouns and Adjectives',file:'sim-c9ba43.html',icon:'🔤',desc:'Noun-এর বদলে pronoun, গুণ বলে adjective — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Tense and Verb Forms',file:'sim-c9bb54.html',icon:'⏳',desc:'Present-Past-Future, সময়ের চিহ্ন ধরে — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Narration Change',file:'sim-c9bc65.html',icon:'💬',desc:'Direct থেকে Indirect — pronoun, tense, সময় বদল — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Transformation of Sentences',file:'sim-c9bd76.html',icon:'🔄',desc:'অর্থ এক রেখে গঠন বদল — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Phrasal Verbs',file:'sim-c9be87.html',icon:'🧩',desc:'Verb + ছোট শব্দ = সম্পূর্ণ নতুন অর্থ — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Clauses and Sentence Types',file:'sim-c9bf98.html',icon:'🧱',desc:'Main ও subordinate clause, তিন ধরনের বাক্য — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Paragraph Writing',file:'sim-c9bg09.html',icon:'📝',desc:'এক অনুচ্ছেদে এক মূল ভাব — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Letter Writing: Formal and Informal',file:'sim-c9bh10.html',icon:'✉️',desc:'Formal ও informal চিঠির কাঠামো — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Notice and Report Writing',file:'sim-c9bi21.html',icon:'📌',desc:'Notice-এ তথ্য, report-এ ঘটনা — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Story and Dialogue Writing',file:'sim-c9bj32.html',icon:'📖',desc:'সংকেত থেকে গল্প, স্বাভাবিক সংলাপ — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Process, Biography and Summary Writing',file:'sim-c9bk43.html',icon:'🧾',desc:'ধাপ, জীবনী ও সারাংশের কাঠামো — 4K colourful 3D'},
    {cls:'Class IX',sub:'English',ch:'Seen Comprehension: How to Answer',file:'sim-c9bl54.html',icon:'🔍',desc:'Passage পড়ে সঠিক উত্তরের কৌশল — 4K colourful 3D'},
    {cls:'Class IX',sub:'Geography',ch:'Earth as a Planet',file:'sim-c9bm65.html',icon:'🌍',desc:'নীল গ্রহ, প্রাণের উপযোগী পরিবেশ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Geography',ch:'Movements of the Earth',file:'sim-c9bn76.html',icon:'🔄',desc:'আহ্নিক ও বার্ষিক গতি, ঋতু পরিবর্তন — 4K colourful 3D'},
    {cls:'Class IX',sub:'Geography',ch:'Determination of Location of a Place on the Earth Surface',file:'sim-c9bo87.html',icon:'🧭',desc:'অক্ষরেখা, দ্রাঘিমারেখা ও সময় — 4K colourful 3D'},
    {cls:'Class IX',sub:'Geography',ch:'Geomorphic Processes and Landforms of the Earth',file:'sim-c9bp98.html',icon:'⛰️',desc:'ভূমিরূপ গঠনের শক্তি — 4K colourful 3D'},
    {cls:'Class IX',sub:'Geography',ch:'Weathering',file:'sim-c9bq09.html',icon:'🪨',desc:'শিলা ভেঙে মাটি হওয়ার প্রক্রিয়া — 4K colourful 3D'},
    {cls:'Class IX',sub:'Geography',ch:'Hazards and Disasters',file:'sim-c9br10.html',icon:'🌪️',desc:'প্রাকৃতিক দুর্যোগ ও মোকাবিলা — 4K colourful 3D'},
    {cls:'Class IX',sub:'Geography',ch:'Resources of India',file:'sim-c9bs21.html',icon:'💎',desc:'জল, বন, খনিজ ও শক্তি সম্পদ — 4K colourful 3D'},
    {cls:'Class IX',sub:'Geography',ch:'West Bengal',file:'sim-c9bt32.html',icon:'🌾',desc:'নিজের রাজ্যের ভূগোল — 4K colourful 3D'},
    {cls:'Class IX',sub:'Geography',ch:'Maps and Scale',file:'sim-c9bu43.html',icon:'🗺️',desc:'মানচিত্র, স্কেল ও দূরত্ব মাপা — 4K colourful 3D'},
    {cls:'Class IX',sub:'History',ch:'Some Aspects of the French Revolution',file:'sim-c9bv54.html',icon:'🏰',desc:'1789-এর বিপ্লব ও তার আদর্শ — 4K colourful 3D'},
    {cls:'Class IX',sub:'History',ch:'Revolutionary Ideals, Napoleonic Empire and Nationalism',file:'sim-c9bw65.html',icon:'👑',desc:'নেপোলিয়ন ও জাতীয়তাবাদের বিস্তার — 4K colourful 3D'},
    {cls:'Class IX',sub:'History',ch:'Europe in the 19th Century: Conflict of Monarchical and Nationalist Ideas',file:'sim-c9bx76.html',icon:'⚔️',desc:'রাজতন্ত্র বনাম জাতীয়তাবাদ — 4K colourful 3D'},
    {cls:'Class IX',sub:'History',ch:'Industrial Revolution, Colonialism and Imperialism',file:'sim-c9by87.html',icon:'🏭',desc:'কারখানা থেকে উপনিবেশ দখল — 4K colourful 3D'},
    {cls:'Class IX',sub:'History',ch:'Europe in the Twentieth Century',file:'sim-c9bz98.html',icon:'🌍',desc:'বিশ্বযুদ্ধ, বিপ্লব ও মহামন্দা — 4K colourful 3D'},
    {cls:'Class IX',sub:'History',ch:'The Second World War and its Aftermath',file:'sim-c9ca09.html',icon:'🕊️',desc:'1939-45-এর যুদ্ধ ও তার পরের বিশ্ব — 4K colourful 3D'},
    {cls:'Class IX',sub:'History',ch:'The League of Nations and the United Nations Organisation',file:'sim-c9cb10.html',icon:'🇺🇳',desc:'বিশ্বশান্তির দুই সংস্থা — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Concerns About Our Environment',file:'sim-c10a11a.html',icon:'🌍',desc:'গ্রিনহাউস, বিশ্ব উষ্ণায়ন, ওজোন স্তর — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Behaviour of Gases',file:'sim-c10b22b.html',icon:'🎈',desc:'বয়েল, চার্লস, অ্যাভোগাড্রো, PV=nRT — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Chemical Calculations',file:'sim-c10c33c.html',icon:'🧮',desc:'মোল, ভর সংরক্ষণ, STP 22.4 L — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Thermal Phenomena',file:'sim-c10d44d.html',icon:'🌡️',desc:'প্রসারণ, আপেক্ষিক তাপ, লীন তাপ — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Light',file:'sim-c10e55e.html',icon:'🔦',desc:'দর্পণ, লেন্স, প্রিজম, মানব চোখ — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Current Electricity',file:'sim-c10f66f.html',icon:'⚡',desc:'ওহমের সূত্র, বর্তনী, তাপীয় ফল — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Atomic Nucleus',file:'sim-c10g77a.html',icon:'☢️',desc:'তেজস্ক্রিয়তা, অর্ধায়ু, ফিশন-ফিউশন — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Periodic Table and Periodicity',file:'sim-c10h88b.html',icon:'🧪',desc:'শ্রেণি-পর্যায় ও পর্যায়বৃত্ত ধর্ম — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Ionic and Covalent Bonding',file:'sim-c10i99c.html',icon:'🔗',desc:'ইলেকট্রন দান-গ্রহণ বনাম ভাগাভাগি — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Electricity and Chemical Reactions',file:'sim-c10j10d.html',icon:'🔋',desc:'তড়িৎবিশ্লেষণ ও তড়িৎলেপন — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Inorganic Chemistry in Laboratory and Industry',file:'sim-c10k21e.html',icon:'🏭',desc:'হেবার ও স্পর্শ পদ্ধতি, অ্যাসিড শিল্প — 4K colourful 3D'},
    {cls:'Class X',sub:'Physical Science',ch:'Metallurgy',file:'sim-c10l32f.html',icon:'⚒️',desc:'আকরিক থেকে ধাতু নিষ্কাশন — 4K colourful 3D'}
  ];
  function loggedIn(){
    try{ return !!(localStorage.getItem('aeh_session')||localStorage.getItem('aeh_session_backup')||sessionStorage.getItem('aeh_session')); }catch(e){ return false; }
  }
  window.AEH_SIM={
    open:function(i){
      var s=SIMS[i]; if(!s) return;
      var old=document.getElementById('aehSimOverlay'); if(old) old.remove();
      var ov=document.createElement('div'); ov.id='aehSimOverlay';
      ov.style.cssText='position:fixed;inset:0;z-index:99999;background:#0b1026;display:flex;flex-direction:column';
      ov.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;color:#fff;font-family:system-ui">'
        +'<button id="aehSimBack" style="min-height:42px;padding:8px 16px;border:0;border-radius:12px;background:#f59e0b;color:#111;font-weight:700">← ফিরে যান</button>'
        +'<div style="font-weight:700">'+s.icon+' '+s.cls+' '+s.sub+' — '+s.ch+'<div style="font-size:12px;opacity:.8">AL AMEEN EDU HELP • App-এর ভিতরেই দেখুন</div></div></div>'
        +'<iframe id="aehSimFrame" title="3D Simulation" style="flex:1;width:100%;border:0;background:#fff" sandbox="allow-scripts allow-same-origin allow-fullscreen" allowfullscreen></iframe>';
      document.body.appendChild(ov);
      document.getElementById('aehSimFrame').src=s.file;
      document.getElementById('aehSimBack').onclick=function(){ ov.remove(); };
      ov.addEventListener('contextmenu',function(e){e.preventDefault();});
    },
    html:function(){
      return '<div id="aehSimSection" style="margin:14px 0"><h2>🎬 3D Simulation (Chapter-wise)</h2>'
        +'<p class="muted-s" style="margin-top:0">Chapter অনুযায়ী simulation — app-এর ভিতরেই চলবে, zoom ও Full Page আছে।</p>'
        +'<div class="grid c3">'+SIMS.map(function(s,i){
          return '<div class="card" style="padding:16px"><div style="font-size:34px">'+s.icon+'</div>'
            +'<div style="font-weight:800;margin:6px 0">'+s.cls+' • '+s.sub+'</div>'
            +'<div style="font-weight:700">'+s.ch+'</div><p class="muted-s">'+s.desc+'</p>'
            +'<button class="btn gold" style="min-height:44px;width:100%" onclick="AEH_SIM.open('+i+')">▶ Simulation খুলুন</button></div>';
        }).join('')+'</div></div>';
    },
    inject:function(){
      ['stu-courses','adm-courses'].forEach(function(id){
        var host=document.getElementById(id); if(!host) return;
        var ex=host.querySelector('#aehSimSection');
        if(ex){ if(ex.querySelectorAll('.card').length>=SIMS.length) return; ex.remove(); }
        var d=document.createElement('div'); d.innerHTML=window.AEH_SIM.html();
        host.insertBefore(d.firstChild, host.firstChild);
      });
    }
  };
  /* protection on app shell for sim section */
  document.addEventListener('contextmenu',function(e){ if(e.target.closest&&e.target.closest('#aehSimOverlay,#aehSimSection')) e.preventDefault(); });
  var t=setInterval(function(){ window.AEH_SIM.inject(); },1500);
  document.addEventListener('DOMContentLoaded',function(){ window.AEH_SIM.inject(); });
  setTimeout(function(){ window.AEH_SIM.inject(); },800);
  /* ===== v292: prominent separate "3D Simulation" menu + dashboard tile + chapter-wise page ===== */
  var simFilter={cls:'All',sub:'All',q:''};
  function escH(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function uniq(a){var o=[],s={};a.forEach(function(x){if(!s[x]){s[x]=1;o.push(x);}});return o;}
  window.AEH_SIM.count=function(){return SIMS.length;};
  window.AEH_SIM.setFilter=function(k,v){simFilter[k]=v;if(k==='cls')simFilter.sub='All';window.AEH_SIM.renderPage();};
  window.AEH_SIM.renderPage=function(){
    var host=document.getElementById('aehSimPageBody'); if(!host) return;
    var classes=['All'].concat(uniq(SIMS.map(function(s){return s.cls;})));
    var subs=['All'].concat(uniq(SIMS.filter(function(s){return simFilter.cls==='All'||s.cls===simFilter.cls;}).map(function(s){return s.sub;})));
    var list=SIMS.map(function(s,i){return {s:s,i:i};}).filter(function(x){
      var s=x.s,q=simFilter.q.toLowerCase();
      return (simFilter.cls==='All'||s.cls===simFilter.cls)&&(simFilter.sub==='All'||s.sub===simFilter.sub)
        &&(!q||(s.cls+' '+s.sub+' '+s.ch+' '+s.desc).toLowerCase().indexOf(q)>=0);
    });
    function chip(k,v,label){var on=simFilter[k]===v;
      return '<button onclick="AEH_SIM.setFilter(\''+k+'\',\''+escH(v).replace(/'/g,"\\'")+'\')" style="min-height:42px;padding:8px 14px;border-radius:999px;border:2px solid '+(on?'#f59e0b':'#cbd5e1')+';background:'+(on?'#f59e0b':'#fff')+';color:#111;font-weight:800;cursor:pointer">'+escH(label)+'</button>';}
    host.innerHTML=
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">'+classes.map(function(c){return chip('cls',c,c==='All'?'সব Class':c);}).join('')+'</div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">'+subs.map(function(c){return chip('sub',c,c==='All'?'সব Subject':c);}).join('')+'</div>'
      +'<input id="aehSimSearch" type="search" placeholder="🔍 Chapter খুঁজুন… (যেমন: জলচক্র, ভগ্নাংশ, Tense)" value="'+escH(simFilter.q)+'" '
      +'oninput="AEH_SIM.setFilter(\'q\',this.value);var e=document.getElementById(\'aehSimSearch\');e.focus();e.setSelectionRange(e.value.length,e.value.length)" '
      +'style="width:100%;min-height:48px;padding:10px 14px;border-radius:12px;border:2px solid #cbd5e1;font-size:16px;box-sizing:border-box">'
      +'<p style="font-weight:700;margin:12px 2px">'+list.length+'টা chapter simulation</p>'
      +(list.length?'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px">'
        +list.map(function(x){var s=x.s;
          return '<div style="background:#fff;border-radius:16px;padding:16px;box-shadow:0 2px 10px rgba(0,0,0,.08)">'
            +'<div style="font-size:34px">'+s.icon+'</div>'
            +'<div style="font-weight:800;margin:6px 0;color:#b45309">'+escH(s.cls)+' • '+escH(s.sub)+'</div>'
            +'<div style="font-weight:700;color:#111">'+escH(s.ch)+'</div>'
            +'<p style="color:#475569;font-size:13px">'+escH(s.desc)+'</p>'
            +'<button onclick="AEH_SIM.open('+x.i+')" style="min-height:46px;width:100%;border:0;border-radius:12px;background:linear-gradient(90deg,#f59e0b,#f97316);color:#fff;font-weight:800;font-size:15px;cursor:pointer">▶ Simulation খুলুন</button></div>';
        }).join('')+'</div>'
        :'<p style="padding:20px;text-align:center;color:#475569">কোনো chapter পাওয়া যায়নি — অন্য নামে খুঁজুন।</p>');
  };
  window.AEH_SIM.openPage=function(){
    var old=document.getElementById('aehSimPage'); if(old) old.remove();
    var ov=document.createElement('div'); ov.id='aehSimPage';
    ov.style.cssText='position:fixed;inset:0;z-index:99998;background:#f1f5f9;overflow-y:auto;font-family:system-ui';
    ov.innerHTML='<div style="position:sticky;top:0;z-index:2;background:linear-gradient(90deg,#1e1b4b,#7c2d12);color:#fff;padding:12px;display:flex;align-items:center;gap:10px">'
      +'<button id="aehSimPageBack" style="min-height:44px;padding:8px 16px;border:0;border-radius:12px;background:#f59e0b;color:#111;font-weight:800;cursor:pointer">← ফিরে যান</button>'
      +'<div><div style="font-size:20px;font-weight:900">🎬 3D Simulation</div>'
      +'<div style="font-size:12px;opacity:.9">Class → Subject → Chapter অনুযায়ী • মোট '+SIMS.length+'টা • AL AMEEN EDU HELP</div></div></div>'
      +'<div id="aehSimPageBody" style="max-width:1100px;margin:0 auto;padding:14px"></div>';
    document.body.appendChild(ov);
    document.getElementById('aehSimPageBack').onclick=function(){ov.remove();};
    ov.addEventListener('contextmenu',function(e){e.preventDefault();});
    window.AEH_SIM.renderPage();
  };
  function injectMenu(){
    /* sidebar menu item (student + admin): after every Study Center side-link */
    document.querySelectorAll('a.side-link').forEach(function(a){
      if(a.dataset.aehSimMenu) return;
      var lbl=(a.textContent||'').trim();
      if(lbl.indexOf('Study Center')!==0) return;
      a.dataset.aehSimMenu='1';
      var item=document.createElement('a');
      item.className='side-link aeh-sim-menu-item';
      item.setAttribute('data-sv','simulation');
      item.style.cssText='background:linear-gradient(90deg,#fef3c7,#ffedd5);border:2px solid #f59e0b;border-radius:12px;font-weight:800;cursor:pointer';
      item.innerHTML='<span class="ic g9">🎬</span><span class="lbl">3D Simulation</span>';
      item.onclick=function(){window.AEH_SIM.openPage();};
      a.parentNode.insertBefore(item,a.nextSibling);
    });
    /* big dashboard tile (student + admin), first thing on dashboard */
    ['stu-dash','adm-dashboard'].forEach(function(id){
      var host=document.getElementById(id); if(!host||host.querySelector('.aeh-sim-tile')) return;
      var tile=document.createElement('button');
      tile.className='aeh-sim-tile';
      tile.style.cssText='display:block;width:100%;text-align:left;border:0;cursor:pointer;margin:0 0 14px;padding:18px;border-radius:18px;color:#fff;background:linear-gradient(120deg,#4f46e5,#db2777 55%,#f97316);box-shadow:0 8px 24px rgba(219,39,119,.35);font-family:system-ui';
      tile.innerHTML='<div style="font-size:26px;font-weight:900">🎬 3D Simulation</div>'
        +'<div style="font-size:14px;margin-top:4px">Class → Subject → Chapter অনুযায়ী চলমান 3D simulation — মোট '+SIMS.length+'টা chapter</div>'
        +'<div style="margin-top:10px;display:inline-block;background:#fff;color:#9a3412;font-weight:900;padding:8px 16px;border-radius:999px">▶ এখনই খুলুন</div>';
      tile.onclick=function(){window.AEH_SIM.openPage();};
      host.insertBefore(tile,host.firstChild);
    });
  }
  var t2=setInterval(injectMenu,1200);
  document.addEventListener('DOMContentLoaded',injectMenu);
  setTimeout(injectMenu,600);


  /* ===== v292: EASY FIND placement (AL, 2026-12-30) =====
     1) Big "🎬 3D Simulation Learning" banner at the TOP of
        Study Center / Video Library (stu-library hub, stu-courses,
        stu-videolib, adm-videolib, adm-courses, chapterLibrary)
        and inside Study Notes (stu-studynotes, stu-materials, adm-notes).
     2) Chapter page: when a chapter is opened (class -> subject ->
        chapter) its own 3D Simulation card sits at the top of the
        chapter detail, above Video/Note/3D tabs.
     Hosts are re-rendered by the app, so injection re-runs on a timer
     and is idempotent. Nothing is injected into an empty/gated host. */
  function normT(x){
    return String(x==null?'':x).toLowerCase()
      .replace(/\([^)]*\)/g,' ')
      .replace(/[^a-z0-9\u0980-\u09FF]+/g,' ')
      .replace(/\s+/g,' ').trim();
  }
  window.AEH_SIM.find=function(cls,sub,ch){
    var wantCls=String(cls||'').replace(/^Class\s+/i,'').trim().toUpperCase();
    var wantCh=normT(ch), wantSub=normT(sub);
    if(!wantCh) return -1;
    var best=-1,bestScore=0;
    SIMS.forEach(function(s,i){
      var sCls=String(s.cls||'').replace(/^Class\s+/i,'').trim().toUpperCase();
      if(wantCls && sCls!==wantCls) return;
      var sCh=normT(s.ch), score=0;
      if(sCh===wantCh) score=100;
      else if(sCh && wantCh && (sCh.indexOf(wantCh)===0||wantCh.indexOf(sCh)===0)) score=80;
      else if(sCh && wantCh && (sCh.indexOf(wantCh)>=0||wantCh.indexOf(sCh)>=0)) score=60;
      if(!score) return;
      var sSub=normT(s.sub);
      if(wantSub && sSub===wantSub) score+=20;
      else if(wantSub && sSub && (sSub.indexOf(wantSub)>=0||wantSub.indexOf(sSub)>=0)) score+=8;
      if(score>bestScore){bestScore=score;best=i;}
    });
    return bestScore>=60?best:-1;
  };
  window.AEH_SIM.openFor=function(cls,sub,ch){
    var i=window.AEH_SIM.find(cls,sub,ch);
    if(i>=0) window.AEH_SIM.open(i); else window.AEH_SIM.openPage();
    return i;
  };
  function simBanner(){
    var b=document.createElement('button');
    b.type='button'; b.className='aeh-sim-topbanner';
    b.style.cssText='display:block;width:100%;box-sizing:border-box;text-align:left;border:0;cursor:pointer;margin:0 0 14px;padding:18px;border-radius:18px;color:#fff;background:linear-gradient(120deg,#4f46e5,#db2777 55%,#f97316);box-shadow:0 8px 24px rgba(219,39,119,.35);font-family:system-ui';
    b.innerHTML='<div style="font-size:26px;font-weight:900">🎬 3D Simulation Learning</div>'
      +'<div style="font-size:14px;margin-top:4px">এখানে ট্যাপ করুন — Class → Subject → Chapter অনুযায়ী চলমান 3D simulation, মোট '+SIMS.length+'টা chapter</div>'
      +'<div style="margin-top:10px;display:inline-block;background:#fff;color:#9a3412;font-weight:900;padding:8px 16px;border-radius:999px">▶ 3D Simulation খুলুন</div>';
    b.onclick=function(){window.AEH_SIM.openPage();};
    return b;
  }
  function chapterCard(i){
    var s=SIMS[i];
    var d=document.createElement('div');
    d.className='aeh-sim-chapter-card'; d.setAttribute('data-sim-index',String(i));
    d.style.cssText='margin:14px 0;padding:16px;border-radius:16px;color:#fff;background:linear-gradient(120deg,#312e81,#9d174d 60%,#ea580c);box-shadow:0 8px 24px rgba(157,23,77,.35);font-family:system-ui';
    d.innerHTML='<div style="font-size:22px;font-weight:900">🎬 এই Chapter-এর 3D Simulation</div>'
      +'<div style="font-size:14px;margin-top:4px">'+escH(s.icon)+' '+escH(s.cls)+' • '+escH(s.sub)+' — '+escH(s.ch)+'</div>'
      +'<div style="font-size:13px;opacity:.92;margin-top:2px">'+escH(s.desc)+'</div>'
      +'<button type="button" class="aeh-sim-chapter-btn" style="margin-top:12px;min-height:50px;width:100%;border:0;border-radius:12px;background:#fff;color:#9a3412;font-weight:900;font-size:16px;cursor:pointer">▶ 3D Simulation খুলুন</button>';
    var _btn=d.querySelector('.aeh-sim-chapter-btn'); if(_btn) _btn.onclick=function(){window.AEH_SIM.open(i);};
    return d;
  }
  function currentChapter(){
    /* returns {cls,sub,ch,host} for whichever chapter page is open */
    try{
      var A=window.AEH; if(!A) return null;
      /* student Study Center hub: subjects -> chapters -> chapter */
      if(A._stuHubView==='chapter' && A._stuHub){
        var st=A._stuHub, list=(A.clibChapters?A.clibChapters(st.cls,st.subject):[])||[];
        var c=list[st.index];
        var host=document.querySelector('#stu-library .clib-detail');
        if(c&&host) return {cls:st.cls,sub:st.subject,ch:c.t,host:host};
      }
      /* student Video Library / Materials chapter lists */
      var kinds=[['_stuVid','stu-videolib'],['_stuMat','stu-materials']];
      for(var k=0;k<kinds.length;k++){
        var st2=A[kinds[k][0]]; if(!st2||!st2.subject) continue;
        var host2=document.querySelector('#'+kinds[k][1]+' .clib-detail');
        if(!host2) continue;
        var list2=(A.clibChapters?A.clibChapters(st2.cls,st2.subject):[])||[];
        var c2=list2[st2.index];
        if(c2) return {cls:st2.cls,sub:st2.subject,ch:c2.t,host:host2};
      }
      /* admin / study-material chapter library */
      if(A._clibView==='chapter' && A.clibCurrent){
        var c3=A.clibCurrent();
        var host3=document.querySelector('#clibDetail .clib-detail');
        if(c3&&host3) return {cls:A._clibCls,sub:A._clibSubject,ch:c3.t,host:host3};
      }
    }catch(e){}
    return null;
  }
  function injectPlacement(){
    try{
      /* 1) top banner in Study Center / Video Library / Study Notes */
      ['stu-library','stu-videolib','stu-materials','stu-studynotes','stu-courses',
       'adm-videolib','adm-notes','adm-courses','chapterLibrary'].forEach(function(id){
        var host=document.getElementById(id); if(!host) return;
        if(!host.children.length) return; /* gated/empty: inject nothing */
        if(host.querySelector(':scope > .aeh-sim-topbanner')) return;
        host.insertBefore(simBanner(), host.firstChild);
      });
      /* 2) this chapter's own simulation card on the chapter page */
      var cur=currentChapter();
      if(cur){
        var i=window.AEH_SIM.find(cur.cls,cur.sub,cur.ch);
        var ex=cur.host.querySelector(':scope > .aeh-sim-chapter-card');
        if(i<0){ if(ex) ex.remove(); }
        else if(!ex || ex.getAttribute('data-sim-index')!==String(i)){
          if(ex) ex.remove();
          /* after the chapter title/badges, before tabs/video/notes */
          var anchor=cur.host.children[2]||null;
          cur.host.insertBefore(chapterCard(i), anchor);
        }
      }
    }catch(e){}
  }
  window.AEH_SIM.injectPlacement=injectPlacement;
  var t3=setInterval(injectPlacement,700);
  document.addEventListener('DOMContentLoaded',injectPlacement);
  setTimeout(injectPlacement,400);

})();
