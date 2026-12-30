/* AL AMEEN v247 — 3D Simulations inside login Study Center, chapter-wise.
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
    'Class VI':{'পরিবেশ ও বিজ্ঞান':{'জলচক্র':'sim-c6b9e1.html'},'Physical Science':{'Phenomena Around Us':'sim-c6c11a.html','Element, Compound and Mixture':'sim-c6d22b.html','Rocks and Minerals':'sim-c6e33c.html','Measurement':'sim-c6f44d.html','Primary Concept of Force and Energy':'sim-c6g55e.html','Statics and Dynamics of Fluids':'sim-c6h66f.html','Common Machines':'sim-c6i77a.html'},'Life Science':{'Interdependence of Organisms and the Environment':'sim-c6j88b.html','Human Body':'sim-c6k99c.html','Biodiversity and Its Classification':'sim-c6l10d.html','Habits and Habitats of Some Animals':'sim-c6m21e.html','Waste Products':'sim-c6n32f.html'},'Mathematics':{'Concept of Seven and Eight Digit Numbers':'sim-c6o43a.html','Logical Approximation of Number':'sim-c6p54b.html','Roman Numbers and Numbers Upto Hundred':'sim-c6q65c.html','Concept of Algebraic Variables':'sim-c6r76d.html','Multiplication and Division of a Fraction by Whole Number and by Fraction':'sim-c6s87e.html','Multiplication and Division of Decimal Fraction by Whole Number and by Decimal Fraction':'sim-c6t98f.html','Metric System':'sim-c6u09a.html','Percentage':'sim-c6v10b.html','Recurring Decimal Number':'sim-c6w21c.html','Geometrical Concepts Related to Regular Solids':'sim-c6x32d.html','HCF and LCM of Three Numbers':'sim-c6y43e.html','Data Handling and Analysis':'sim-c6z54f.html','Concept of Line, Line Segment, Ray and Point':'sim-c6aa65.html','Determine Area and Perimeter':'sim-c6ab76.html','Concept of Directed Numbers and Number Line':'sim-c6ac87.html','Geometrical Concepts Based on Different Instruments of Geometry Box':'sim-c6ad98.html','Square Root':'sim-c6ae09.html','Measurement of Time':'sim-c6af10.html','Geometrical Concept of Circle':'sim-c6ag21.html','Fundamental Concept of Ratio and Proportion':'sim-c6ah32.html','Drawing of Different Geometrical Figures':'sim-c6ai43.html','Symmetry':'sim-c6aj54.html','Solids from Different Sides (Perspective)':'sim-c6ak65.html','Fun with Numbers':'sim-c6al76.html','Open Shapes of Regular Solids':'sim-c6am87.html','Equivalence of Fraction, Decimal Fraction, Percentage and Ratio':'sim-c6an98.html'},'Bengali':{'Sandhi Parichay (সন্ধি পরিচয়)':'sim-c6ao09.html','Karak and Bibhakti (কারক ও বিভক্তি)':'sim-c6ap10.html','Samas Parichay (সমাস পরিচয়)':'sim-c6aq21.html','Upsarga and Pratyay (উপসর্গ ও প্রত্যয়)':'sim-c6ar32.html','Shabda Bhandar (শব্দভাণ্ডার)':'sim-c6as43.html','Bakya: Gathan and Prakar (বাক্য)':'sim-c6at54.html','Sadhu and Chalit Bhasha (সাধু ও চলিত ভাষা)':'sim-c6au65.html','Bagdhara and Prabad (বাগধারা ও প্রবাদ)':'sim-c6av76.html','Bhabartha and Sarangsha (ভাবার্থ ও সারাংশ)':'sim-c6aw87.html','Paragraph, Letter and Story Writing':'sim-c6ax98.html','Answering Sahitya Mela Questions':'sim-c6ay09.html'},'English':{'Nouns: Kinds, Number and Gender':'sim-c6az20.html','Pronouns and Adjectives':'sim-c6ba31.html','Tense and Verb Forms':'sim-c6bb42.html','Subject-Verb Agreement and Auxiliaries':'sim-c6bc53.html','Articles and Prepositions':'sim-c6bd64.html','Sentence Kinds and Linkers':'sim-c6be75.html','Vocabulary: Prefix, Suffix, Synonyms and Antonyms':'sim-c6bf86.html','Seen and Unseen Comprehension':'sim-c6bg97.html','Paragraph Writing':'sim-c6bh08.html','Story and Dialogue Writing':'sim-c6bi19.html','Answering Prose and Poetry Questions':'sim-c6bj20.html'},'Geography':{'Sky Full of Sun and Stars: Solar System':'sim-c6bk31.html','Shape of the Earth':'sim-c6bl42.html','Rotation of the Earth':'sim-c6bm53.html','Revolution of the Earth and Change of Seasons':'sim-c6bn64.html','Maps and Scales':'sim-c6bo75.html','Land, Water and Air of the Earth':'sim-c6bp86.html','Antarctica: The Ice-Covered Continent':'sim-c6bq97.html','Air Pollution and Water Pollution':'sim-c6br08.html','Our Country India: Relief and Rivers':'sim-c6bs19.html','Climate, Soil and Natural Vegetation of India':'sim-c6bt20.html','Economy and Life of the People of India':'sim-c6bu31.html'},'History':{'Concept of History':'sim-c6bv42.html','Primitive Humans in the Indian Subcontinent':'sim-c6bw53.html','Harappan Civilization':'sim-c6bx64.html','Ancient India: Early and Later Vedic Age':'sim-c6by75.html','Sixteen Mahajanapadas and Protest Movements':'sim-c6bz86.html','Empire and Administration: Maurya and Kushana Age':'sim-c6ca11.html','Gupta and Post-Gupta Age':'sim-c6cb22.html','Economy and Society of Ancient India':'sim-c6cc33.html','India and the World: Cultural Exchange':'sim-c6cd44.html'}}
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
    {cls:'Class VI',sub:'History',ch:'India and the World: Cultural Exchange',file:'sim-c6cd44.html',icon:'🌏',desc:'রেশম পথ, বৌদ্ধ ধর্ম, নালন্দা — 4K colourful 3D'}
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
})();
