# Chapter Library

Chapter-wise class notes, interactive 3D models and video lessons for
WBBSE Classes V–X, shown in the public **3D Interactive Learning** section
of `index.html` (the "Chapter Library" card under the 3D Lab).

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

## Final coverage (batches 1–5, 455 chapters)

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
- Class IX Bengali — 13 entries and Class X Bengali — 12 entries
  (grammar, writing, literature-answering skills)
- Class IX English — 13 entries and Class X English — 12 entries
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

- Students reach the library from the gold **📚 Study Material** button
  in the hero, the **📚 Study Material** link in the top navigation, or
  the **📚 Study Material** button in the public bottom navigation; all
  scroll to the Chapter Library card (`#chapterLibrary`).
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
- First published video: Class X Physical Science, **Light** —
  https://youtu.be/jeshIKLS5ho (Al Ameen Edu Help channel). As more
  chapter videos are published, add their `videoId` to the matching
  chapter entry in `chapterLibraryData()`.
