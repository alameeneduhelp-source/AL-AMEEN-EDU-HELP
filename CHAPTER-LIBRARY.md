# Chapter Library

Chapter-wise class notes, interactive 3D models and video lessons for
WBBSE Classes V–X, shown **inside the student panel only**
(**📚 Study Material / Library** after student login). The public homepage
has no Study Material / 3D Learning / Online Exam entry; the sections are
hidden and unrendered for public visitors (`AEH.applyStudyGate()` moves
them into the student panel on student login; admin/staff login also
unlocks them). Note this is client-side gating in a static app.

## What students see

- Class selector (V–X) and subject selector (subjects come from the
  existing `AEH.wbbseSubjects()` list for the chosen class).
- Chapter buttons for the selected class/subject. Subjects with no
  chapters yet show a "coming soon" message.
- Chapter detail: title, class/subject badges, class notes (bullet
  points), a drag-to-rotate 3D model on a `<canvas>`, and a video lesson
  player that steps through the notes as scenes with optional
  `speechSynthesis` narration, plus a "Watch on YouTube" search link for
  the chapter.

## Data structure

All content lives in one method in `index.html`:

```js
chapterLibraryData(){ return {
  "X": {
    "Physical Science": [
      { "t": "Light", "m": "prism", "n": ["note point 1", "note point 2"] }
    ],
    "Life Science": [ /* ... */ ]
  },
  "IX": { "Physical Science": [ /* ... */ ], "Life Science": [ /* ... */ ] }
}; }
```

- Keys are class (`"V"` … `"X"`) then subject name. Subject names must
  match `wbbseSubjects()` exactly (e.g. `"Physical Science"`,
  `"Life Science"`, `"Mathematics"`, `"Bengali"`).
- Each chapter: `t` = title, `m` = 3D model type, `n` = array of note
  bullet strings (simple English, original wording — do not copy
  textbook text).
- Model types: `atom`, `orbit`, `cell`, `globe`, `prism`, `circuit`,
  `molecule`, `dna`, `wave`, `cube`. Unknown types fall back to a sphere.
- Optional `videoId` (alias `youtubeId`): YouTube ID of the published
  chapter video; when set, the chapter plays that video inside the app
  (see "Published chapter videos" below).

## Adding chapters (next batches)

1. Find `chapterLibraryData()` in `index.html`.
2. Add the class/subject key if needed, then append chapter objects in
   syllabus order. Aim for 4–6 accurate note bullets per chapter
   (minimum 3).
3. Pick the closest model type for the chapter.
4. Reload the page: select the class/subject and open the chapter.
   Check the notes, drag the model, and play the video lesson.
5. Bengali and English entries (Classes V–X) cover grammar, writing
   skills, comprehension and literature-answering technique (no
   textbook prose or poetry copied).

## Final coverage (batches 1–5, 478 chapters)

- Class X Physical Science — 13 chapters
- Class X Life Science — 5 chapters
- Class X History — 8 chapters
- Class X Geography — 7 chapters (6 syllabus chapters + Map Work)
- Class IX Physical Science — 12 chapters
- Class IX Life Science — 5 chapters
- Class IX History — 7 chapters
- Class IX Geography — 9 chapters
- Class VIII Science (Paribesh o Bigyan) — 14 chapters, mapped onto
  the app's existing subject names: 8 under Physical Science and
  6 under Life Science
- Class VII Science (Paribesh o Bigyan) — 12 chapters, mapped the
  same way: 8 under Physical Science and 4 under Life Science
- Class X Mathematics — 26 chapters (Ganit Prakash)
- Class IX Mathematics — 21 chapters
- Class VIII History — 9 chapters; Class VIII Geography — 11 chapters
- Class VII History — 9 chapters; Class VII Geography — 11 chapters
- Class VI Science (Paribesh o Bigyan) — 12 chapters, split as
  7 under Physical Science and 5 under Life Science
- Class V Science (Amader Paribesh) — 11 chapters, under the single
  "Science" selector for Class V
- Class V Mathematics — 12 topics (Amar Ganit); Class VI Mathematics
  — 26 chapters, Class VII Mathematics — 22 chapters, Class VIII
  Mathematics — 23 chapters (Ganit Prabha)
- Class V History — 6 topics and Class V Geography — 6 topics, drawn
  from Amader Paribesh (Science-History-Geography)
- Class VI History — 9 chapters (Atit O Aitihya); Class VI Geography
  — 11 chapters (Amader Prithibi)
- Class IX Bengali — 13 entries and Class X Bengali — 28 entries
  (grammar, writing, literature-answering skills; Sahitya Sanchayan Chapters 1-16 with embedded videos)
- Class IX English — 13 entries and Class X English — 19 entries
  (grammar, writing, comprehension skills)
- Class V Bengali — 10 entries and Class V English — 10 entries
  (Patabahar/Bhasha Path and Butterfly: grammar, vocabulary, writing,
  comprehension and literature-answering skills)
- Class VI Bengali — 11 entries and Class VI English — 11 entries
  (Sahitya Mela/Bhasha Charcha and Blossoms)
- Class VII Bengali — 11 entries and Class VII English — 11 entries
  (Sahitya Mela/Maku/Bhasha Charcha and Blossoms)
- Class VIII Bengali — 12 entries and Class VIII English — 12 entries
  (Sahitya Mela/Pather Panchali/Bhasha Charcha and Blossoms)

Completeness audit (batch 5): every class (V–X) × subject listed in
`AEH.wbbseSubjects()` — 41 class/subject combinations — now has
chapters in `chapterLibraryData()`. No gaps remain; the "coming soon"
message no longer appears for any listed subject.

Note: in Classes VI–VIII the board subject is the single
"Paribesh o Bigyan" (Environment and Science); its chapters are split
between the app's Physical Science / Life Science selectors to match
`wbbseSubjects()`.

Rendering is wired through `AEH.render3dSection()` →
`AEH.renderChapterLibrary()`. All DOM lookups are guarded, so admin and
student views are unaffected. No extra files or libraries are needed;
the feature works offline inside the single `index.html`.

## Study Material entry, search and diagrams

- Students login, then open **📚 Study Material / Library** in the student
  panel (sidebar or dashboard tile). There are no public homepage buttons.
- A search box at the top of the card searches chapter titles (then
  subject, then notes) across all classes/subjects. Tapping a result
  opens that chapter directly. Class/subject selectors still work as
  before.
- Every chapter detail now has a **Diagram / ছবি আঁকা** section after
  the class notes: one or two labelled SVG diagrams chosen by
  subject/title/keyword mapping (`AEH.clibDiagramsFor`), each with
  4–6 step-by-step how-to-draw points for exam practice.
- Diagram library (`AEH.clibDiagramLibrary`, 24 dependency-free SVG
  diagrams): human heart, human eye, neuron, nephron, plant cell, DNA,
  atom, convex lens ray diagram, prism dispersion, electric circuit,
  solar system, Earth layers, volcano, water cycle, flower, digestive
  system, brain, periodic table mini-map, water molecule, coordinate
  graph, triangle & circle, map skills, transverse wave, and a
  writing/grammar map. Labels are large for phones, in English with
  Bengali terms where helpful.

## Published chapter videos (in-app YouTube playback)

- A chapter entry may carry an optional `videoId` (alias `youtubeId`)
  field with the YouTube video ID of the published chapter video class,
  e.g. `{ "t": "Light", "m": "prism", "n": [...], "videoId": "jeshIKLS5ho" }`.
- When `videoId` is present, the chapter detail shows a responsive
  16:9 embedded player (`youtube-nocookie.com/embed/<videoId>`) labelled
  **Chapter Video Class / ভিডিও ক্লাস**, after the notes and diagram
  section and before the 3D model, plus a "Watch on YouTube" link to
  `https://youtu.be/<videoId>`. Students can watch the full class inside
  the app. The animated lesson stays below, relabelled
  **Quick Revision — Animated Lesson**.
- Chapters without `videoId` are unchanged: animated video lesson plus a
  YouTube search link for the chapter.
- Embedded chapter videos (Al Ameen Edu Help channel), all reachable
  only inside the student panel Study Material, in WBBSE chapter order:
  - Class X Physical Science, **Concerns About Our Environment** —
    https://youtu.be/Aiz3UGC7jtA (unlisted, app students only)
  - Class X Physical Science, **Behaviour of Gases** —
    https://youtu.be/ZjNy7NrhioM (unlisted, app students only)
  - Class X Physical Science, **Chemical Calculations** —
    https://youtu.be/9gB4NxxcoGo (unlisted, app students only)
  - Class X Physical Science, **Thermal Phenomena** —
    https://youtu.be/_stOckDGUnE (unlisted, app students only)
  - Class X Physical Science, **Light** — https://youtu.be/jeshIKLS5ho
    (public sample video)
  - Class X Physical Science, **Current Electricity** —
    https://youtu.be/aRMT3mtzFHI (public sample video)
  - Class X Physical Science, **Atomic Nucleus** —
    https://youtu.be/ui_yZAQLMLk (unlisted, app students only)
  - Class X Physical Science, **Periodic Table and Periodicity** —
    https://youtu.be/fv8VydLa064 (unlisted, app students only)
  - Class X Physical Science, **Ionic and Covalent Bonding** —
    https://youtu.be/rd7P2AwqIPQ (unlisted, app students only)
  - Class X Physical Science, **Electricity and Chemical Reactions** —
    https://youtu.be/boEDhjxipN4 (unlisted, app students only)
  - Class X Physical Science, **Inorganic Chemistry in Laboratory and
    Industry** — https://youtu.be/MonBMTSWQPk (unlisted, app students only)
  - Class X Physical Science, **Metallurgy** —
    https://youtu.be/GLE6CqSehJg (unlisted, app students only)
  - Class X Physical Science, **Organic Chemistry** —
    https://youtu.be/ldOUTiYcrJo (unlisted, app students only)
    Class X Physical Science is now complete: all 13 chapters have
    embedded videos in WBBSE chapter order.
  - Class X Life Science, **Continuity of Life** —
    https://youtu.be/bcb5qFSI3BI (unlisted, app students only)
  - Class X Life Science, **Control and Coordination in Living
    Organisms** — https://youtu.be/eEqAj5fgjIc (unlisted, app students only)
  - Class X Life Science, **Heredity and Common Genetic Diseases** —
    https://youtu.be/k0lblgMO_fk (unlisted, app students only)
  - Class X Life Science, **Evolution and Adaptation** —
    https://youtu.be/W646dOWRjR8 (unlisted, app students only)
  - Class X Life Science, **Environment, Its Resources and Their
    Conservation** — https://youtu.be/OWHKphfrpuw (unlisted, app
    students only)
    Class X Life Science is now complete: all 5 chapters have embedded
    videos in WBBSE chapter order.
  - Also on the channel (playlist only, not a chapter embed): Class X
    Life Science **Full Revision** — https://youtu.be/JlEpD24U1E4
    (unlisted, in the Class X Life Science playlist).
  - Class X Mathematics, **Quadratic Equations in One Variable** —
    https://youtu.be/ZaoiA9NhJhA (unlisted, app students only)
  - Class X Mathematics, **Simple Interest** —
    https://youtu.be/Bu9lDzzuj1g (unlisted, app students only)
  - Class X Mathematics, **Theorems Related to Circle** —
    https://youtu.be/5bt-t24TReM (unlisted, app students only)
  - Class X Mathematics, **Rectangular Parallelopiped or Cuboid** —
    https://youtu.be/jWqqlcHCZoI (unlisted, app students only)
  - Class X Mathematics, **Ratio and Proportion** —
    https://youtu.be/M0zgq3RHHuE (unlisted, app students only)
  - Class X Mathematics, **Compound Interest and Uniform Rate of
    Increase or Decrease** — https://youtu.be/w1PV-uvokiA (unlisted,
    app students only)
  - Class X Mathematics, **Theorems Related to Angles in a Circle** —
    https://youtu.be/fUyEKoDM5Dc (unlisted, app students only)
  - Class X Mathematics, **Right Circular Cylinder** —
    https://youtu.be/Zf_gkyPCUS0 (unlisted, app students only)
  - Class X Mathematics, **Quadratic Surds** —
    https://youtu.be/9oudjV5NGoU (unlisted, app students only)
  - Class X Mathematics, **Theorems Related to Cyclic
    Quadrilaterals** — https://youtu.be/8061W7Sm2sQ (unlisted, app
    students only)
  - Class X Mathematics, **Construction: Circumcircle and Incircle
    of a Triangle** — https://youtu.be/ybXvVVXr59Q (unlisted, app
    students only)
  - Class X Mathematics, **Sphere** —
    https://youtu.be/seVA-uv3h7U (unlisted, app students only)
  - Class X Mathematics, **Variation** —
    https://youtu.be/MJ2LXJAR-UA (unlisted, app students only)
  - Class X Mathematics, **Partnership Business** —
    https://youtu.be/MAFLk3B8R0U (unlisted, app students only)
  - Class X Mathematics, **Theorems Related to Tangent of a
    Circle** — https://youtu.be/Iqp516LEXjI (unlisted, app students
    only)
  - Class X Mathematics, **Right Circular Cone** —
    https://youtu.be/pujENxgm7Sc (unlisted, app students only)
  - Class X Mathematics, **Construction: Tangent to a Circle** —
    https://youtu.be/4d7svY07c3c (unlisted, app students only)
  - Class X Mathematics, **Similarity** —
    https://youtu.be/3ZU8XnqG-Sk (unlisted, app students only)
  - Class X Mathematics, **Problems Related to Different Solid
    Objects** — https://youtu.be/kHgbbJbbYqM (unlisted, app students
    only)
  - Class X Mathematics, **Trigonometry: Concept of Measurement of
    Angle** — https://youtu.be/inb31qvO814 (unlisted, app students
    only)
  - Class X Mathematics, **Construction: Determination of Mean
    Proportional** — https://youtu.be/MzasmXa1_T8 (unlisted, app
    students only)
  - Class X Mathematics, **Pythagoras Theorem** —
    https://youtu.be/Zu_dmNbBeys (unlisted, app students only)
  - Class X Mathematics, **Trigonometric Ratios and Trigonometric
    Identities** — https://youtu.be/k3IAfkrx3Po (unlisted, app students
    only)
  - Class X Mathematics, **Trigonometric Ratios of Complementary
    Angles** — https://youtu.be/JEA0pl4f6Hc (unlisted, app students
    only)
  - Class X Mathematics, **Application of Trigonometric Ratios:
    Heights and Distances** — https://youtu.be/fDQQ7YLIgAs (unlisted,
    app students only)
  - Class X Mathematics, **Statistics: Mean, Median, Ogive, Mode** —
    https://youtu.be/PF1H5e5vnao (unlisted, app students only)
  Class X Mathematics is now complete: all 26 chapters have embedded
  videos.
  - Class X History, **Ideas of History** —
    https://youtu.be/7t28jga0wow (unlisted, app students only)
  - Class X History, **Reform: Characteristics and Observations** —
    https://youtu.be/smOWAuHUIEQ (unlisted, app students only)
  - Class X History, **Resistance and Rebellion: Characteristics and Analyses** —
    https://youtu.be/i7eGfaO6XeQ (unlisted, app students only)
  - Class X History, **Early Stages of Collective Action: Characteristics and Analyses** —
    https://youtu.be/QzP_wABxIjI (unlisted, app students only)
  - Class X History, **Alternative Ideas and Initiatives** —
    https://youtu.be/4gDYlPBcRsc (unlisted, app students only)
  - Class X History, **Peasant, Working Class and Left Movements in 20th Century India** —
    https://youtu.be/XLbOHY4H2_0 (unlisted, app students only)
  - Class X History, **Movements Organized by Women, Students and
    Marginal People in 20th Century India** —
    https://youtu.be/XizEnLqMuBA (unlisted, app students only)
  - Class X History, **Post-Colonial India: Second Half of the 20th
    Century (1947-1964)** — https://youtu.be/jjnP91yq4TU (unlisted, app
    students only)
  Class X History is now complete: all 8 chapters have embedded videos
  in WBBSE chapter order.
  - Class X Geography, **Exogenetic Processes and Resultant
    Landforms** — https://youtu.be/t2f-r0u7ivs (unlisted, app students
    only)
  - Class X Geography, **Atmosphere** —
    https://youtu.be/HiXkDN4j2EU (unlisted, app students only)
  - Class X Geography, **Hydrosphere** —
    https://youtu.be/TJIiQG86UyE (unlisted, app students only)
  - Class X Geography, **Waste Management** —
    https://youtu.be/pf2oMtrcEDA (unlisted, app students only)
  - Class X Geography, **India: Physical and Economic Environment** —
    https://youtu.be/TRRzQSqWJi0 (unlisted, app students only)
  - Class X Geography, **Satellite Imagery and Topographical Map** —
    https://youtu.be/uuBsRnQkMec (unlisted, app students only)
  - Class X Geography, **Map Work (India)** —
    https://youtu.be/S2f9QaBQqQ8 (unlisted, app students only)
  Class X Geography is now complete: all 7 chapters have embedded videos
  in WBBSE chapter order.
  - Class X Bengali, **Karak and Akarak Samparka (কারক ও অকারক
    সম্পর্ক)** — https://youtu.be/cjyvCaXiOdY (public on YouTube,
    embedded in the app)
  - Class X Bengali, **Samas (সমাস)** — https://youtu.be/XYN6DLSjxF4
    (public on YouTube, embedded in the app)
  - Class X Bengali, **Bakya: Types and Transformation (বাক্য)** —
    https://youtu.be/X9EKQETroEg (public on YouTube, embedded in the
    app)
  - Class X Bengali, **Bachya Paribartan (বাচ্য পরিবর্তন)** —
    https://youtu.be/l37Egvdtp6w (public on YouTube, embedded in the app)
  - Class X Bengali, **Sandhi and Shabda Gathan Revision** —
    https://youtu.be/s-gZDPAJeFI (public on YouTube, embedded in the app)
  - Class X Bengali, **Prabandha Rachana (প্রবন্ধ রচনা)** —
    https://youtu.be/ViCN1_GXqv4 (public on YouTube, embedded in the app)
  - Class X Bengali, **Pratibedan Rachana (প্রতিবেদন)** —
    https://youtu.be/zK5eQke0hzQ (public on YouTube, embedded in the app)
  - Class X Bengali, **Kalpanik Sanglap (কাল্পনিক সংলাপ)** —
    https://youtu.be/ohHqDp9A-v4 (public on YouTube, embedded in the app)
  - Class X Bengali, **Anubad (অনুবাদ)** —
    https://youtu.be/41nFgQs4P6I (public on YouTube, embedded in the app)
  - Class X Bengali, **Answering Prose and Story Questions** —
    https://youtu.be/3r2-59dQcQk (public on YouTube, embedded in the app)
  - Class X Bengali, **Answering Poetry Questions** —
    https://youtu.be/VkhK3GIH0H0 (public on YouTube, embedded in the app)
  - Class X Bengali, **Drama and Supplementary Reader: How to Answer** —
    https://youtu.be/PQdhdJIt3yU (public on YouTube, embedded in the app)
  - Class X Bengali, **জ্ঞানচক্ষু — আশাপূর্ণা দেবী (সাহিত্য সঞ্চয়ন ১)** —
  https://youtu.be/LmEcnARsAuE (public on YouTube, embedded in the app)
- Class X Bengali, **বহুরূপী — সুবোধ ঘোষ (সাহিত্য সঞ্চয়ন ২)** —
  https://youtu.be/Wb0F_dWBoFM (public on YouTube, embedded in the app)
- Class X Bengali, **পথের দাবী — শরৎচন্দ্র চট্টোপাধ্যায় (সাহিত্য সঞ্চয়ন ৩)** —
  https://youtu.be/rtW6iYH-O8A (public on YouTube, embedded in the app)
- Class X Bengali, **অদল বদল — পান্নালাল পটেল (সাহিত্য সঞ্চয়ন ৪)** —
  https://youtu.be/s3qznGDw8Kc (public on YouTube, embedded in the app)
- Class X Bengali, **নদীর বিদ্রোহ — মানিক বন্দ্যোপাধ্যায় (সাহিত্য সঞ্চয়ন ৫)** —
  https://youtu.be/k56g5v4SNOg (public on YouTube, embedded in the app)
- Class X Bengali, **অসুখী একজন — পাবলো নেরুদা (সাহিত্য সঞ্চয়ন ৬)** —
  https://youtu.be/CaT5ZhtdR08 (public on YouTube, embedded in the app)
- Class X Bengali, **আয় আরও বেঁধে বেঁধে থাকি — শঙ্খ ঘোষ (সাহিত্য সঞ্চয়ন ৭)** —
  https://youtu.be/ABxxmGbilDI (public on YouTube, embedded in the app)
- Class X Bengali, **আফ্রিকা — রবীন্দ্রনাথ ঠাকুর (সাহিত্য সঞ্চয়ন ৮)** —
  https://youtu.be/dYnJL9hQ6VU (public on YouTube, embedded in the app)
- Class X Bengali, **অভিষেক — মাইকেল মধুসূদন দত্ত (সাহিত্য সঞ্চয়ন ৯)** —
  https://youtu.be/EvFxyEseplE (public on YouTube, embedded in the app)
- Class X Bengali, **প্রলয়োল্লাস — কাজী নজরুল ইসলাম (সাহিত্য সঞ্চয়ন ১০)** —
  https://youtu.be/Q7257bB9sxs (public on YouTube, embedded in the app)
- Class X Bengali, **সিন্ধুতীরে — সৈয়দ আলাওল (সাহিত্য সঞ্চয়ন ১১)** —
  https://youtu.be/zMhugXvpZn4 (public on YouTube, embedded in the app)
- Class X Bengali, **অস্ত্রের বিরুদ্ধে গান — জয় গোস্বামী (সাহিত্য সঞ্চয়ন ১২)** —
  https://youtu.be/XzvN9ivPmS0 (public on YouTube, embedded in the app)
- Class X Bengali, **হারিয়ে যাওয়া কালি কলম — শ্রীপান্থ (সাহিত্য সঞ্চয়ন ১৩)** —
  https://youtu.be/diV7RWWL2ow (public on YouTube, embedded in the app)
- Class X Bengali, **বাংলা ভাষায় বিজ্ঞান — রাজশেখর বসু (সাহিত্য সঞ্চয়ন ১৪)** —
  https://youtu.be/OGU2TdM0ujI (public on YouTube, embedded in the app)
- Class X Bengali, **সিরাজউদ্দৌলা — শচীন্দ্রনাথ সেনগুপ্ত (সাহিত্য সঞ্চয়ন ১৫)** —
  https://youtu.be/wkmxj0fhHgU (public on YouTube, embedded in the app)
- Class X Bengali, **কোনি — মতি নন্দী (সাহিত্য সঞ্চয়ন ১৬)** —
  https://youtu.be/qEqtMy6EZ4o (public on YouTube, embedded in the app)
Class X Bengali is now complete: all 28 chapters have embedded videos
  in WBBSE chapter order.
  - Class X English, **Tense and Verb Forms: Madhyamik Practice** —
    https://youtu.be/N6RFEEkBr94 (public on YouTube, embedded in the app)
  - Class X English, **Articles, Prepositions and Phrasal Verbs** —
    https://youtu.be/MBn4yFAz5ig (public on YouTube, embedded in the app)
  - Class X English, **Voice Change: Advanced** —
    https://youtu.be/xcQdOTZuFL8 (public on YouTube, embedded in the app)
  - Class X English, **Narration Change: Advanced** —
    https://youtu.be/7KCElCamEOM (public on YouTube, embedded in the app)
  - Class X English, **Transformation: Degrees, Too-To and Joining-Splitting** —
    https://youtu.be/pIu6hRi-bcU (public on YouTube, embedded in the app)
  - Class X English, **Clauses and Sentence Transformation** —
    https://youtu.be/qmLr2jQ4Lhc (public on YouTube, embedded in the app)
  - Class X English, **Paragraph Writing** —
    https://youtu.be/wGV4modu6kI (public on YouTube, embedded in the app)
  - Class X English, **Letter Writing: Official and Editorial** —
    https://youtu.be/3VaZkXJdZI4 (public on YouTube, embedded in the app)
  - Class X English, **Notice and Newspaper Report Writing** —
    https://youtu.be/BXNqOtIb3zs (public on YouTube, embedded in the app)
  - Class X English, **Story, Dialogue and Diary Writing** —
    https://youtu.be/j3AZcxEe-B0 (public on YouTube, embedded in the app)
  - Class X English, **Summary and Precis Writing** —
    https://youtu.be/pGyldE-b0uE (public on YouTube, embedded in the app)
  - Class X English, **Unseen Comprehension: How to Answer** —
    https://youtu.be/hMpLkc__IW0 (public on YouTube, embedded in the app)
- Class X English, **Father's Help (Bliss Lesson 1)** — embed only xswKaPi7Sz4 (embedOnly, no external button; v128 chapter order: Bliss 1-8 first, Bengali Sahitya 1-16 first)
- Class X English, **Fable (Bliss Lesson 2)** — https://youtu.be/7_Aj48F3TF4 (public on YouTube, embedded in the app)
- Class X English, **The Passing Away of Bapu (Bliss Lesson 3)** — https://youtu.be/nlwq0zj40L0 (public on YouTube, embedded in the app)
- Class X English, **My Own True Family (Bliss Lesson 4)** — https://youtu.be/BN5iQ_JbKRE (public on YouTube, embedded in the app)
- Class X English, **Our Runaway Kite (Bliss Lesson 5)** — https://youtu.be/RcjafxjgrE0 (public on YouTube, embedded in the app)
- Class X English, **Sea Fever (Bliss Lesson 6)** — https://youtu.be/N90bl-axubU (public on YouTube, embedded in the app)
- Class X English, **The Cat (Bliss Lesson 7)** — https://youtu.be/FM-AQtzI7eA (public on YouTube, embedded in the app)
- Class X English, **The Snail (Bliss Lesson 8)** — https://youtu.be/lkzZACtS3U0 (public on YouTube, embedded in the app)
  Class X English chapters 1–12 and Bliss Lessons 1–8 are embedded; English is complete and
  Class X chapter videos are complete.
  - Class IX Bengali, **Dhwani and Dhwani Paribartan (ধ্বনি ও ধ্বনি পরিবর্তন)** —
    https://youtu.be/41yVOaKpglk (public on YouTube, embedded in the app)
  - Class IX Bengali, **Sandhi (সন্ধি)** —
    https://youtu.be/7w2nBsBzsP8 (public on YouTube, embedded in the app)
  - Class IX Bengali, **Shabda Gathan: Upsarga and Pratyay (শব্দগঠন)** —
    https://youtu.be/PRBYBRR6NFI (public on YouTube, embedded in the app)
  - Class IX Bengali, **Bangla Shabda Bhandar (বাংলা শব্দভাণ্ডার)** —
    https://youtu.be/KG0I2qzdO3E (public on YouTube, embedded in the app)
  - Class IX Bengali, **Shabda and Pad (শব্দ ও পদ)** —
    https://youtu.be/bg9Yad3qQI0 (public on YouTube, embedded in the app)
  - Class IX Bengali, **Bhabartha Likhan (ভাবার্থ লিখন)** —
    https://youtu.be/v7c_SHHmc5U (public on YouTube, embedded in the app)
  - Class IX Bengali, **Bhabsamprasaran (ভাবসম্প্রসারণ)** —
    https://youtu.be/S8mu8gXe4I8 (public on YouTube, embedded in the app)
  - Class IX Bengali, **Sarangsha Likhan (সারাংশ লিখন)** —
    https://youtu.be/XoMvFEtlZUE (public on YouTube, embedded in the app)
  - Class IX Bengali, **Galpo Likhan (গল্প লিখন)** —
    https://youtu.be/UuZDYPKG8Lg (public on YouTube, embedded in the app)
  - Class IX Bengali chapter 10 — https://youtu.be/pfYy2-YcqRg (public, embedded)
  - Class IX Bengali chapter 11 — https://youtu.be/-nTsd1nwv4k (public, embedded)
  - Class IX Bengali chapter 12 — https://youtu.be/YCMZO1AVThI (public, embedded)
  - Class IX Bengali chapter 13, **Supplementary Reader: How to Answer** —
    https://youtu.be/vfSJzO5shYU (public, embedded)
  Class IX Bengali is now complete: all 13 chapters have embedded videos.
  - Class IX English chapter 1, **Nouns: Kinds, Number and Gender** — https://youtu.be/d0PwAtbCD94 (public, embedded)
  - Class IX English chapter 2, **Pronouns and Adjectives** — https://youtu.be/TFnDMEsapNs (public, embedded)
  - Class IX English chapter 3, **Tense and Verb Forms** — https://youtu.be/TGVZwFp8t0E (public, embedded)
  Class IX English chapters 1–3 are embedded; chapters 4–13 remain.
  That is 122 embedded chapter videos in total.
  Chapter videos are published public on YouTube and embedded inside the
  app; only one sample video plus its 3D interactive note shows outside
  the app. As more chapter videos are made, upload public, add their
  `videoId` to the matching chapter entry in `chapterLibraryData()`, and
  list them here. (The earlier Light video containing a religious
  greeting was deleted and replaced by the neutral jeshIKLS5ho.)
