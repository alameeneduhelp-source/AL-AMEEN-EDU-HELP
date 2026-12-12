# Online Exams — Built-in Practice Tests

Ready-made practice exams for WBBSE Classes V–X, seeded automatically so
every student sees them without any admin setup. Added 2026-12-12.

## Coverage — 24 exams, 240 questions

Four exams per class: 2 Science + 2 Arts. Each exam has 10 MCQ questions
(4 options, 1 correct), 15 minutes, 10 marks, passing marks 4, no negative
marking, unlimited practice attempts, shuffled options, answers shown after
submitting.

| Class | Science exams | Arts exams |
|---|---|---|
| V | Science: Human Body & Environment; Forests, Agriculture & Resources | History: West Bengal & Great Personalities; Geography: West Bengal — Rivers, Soil & Seasons |
| VI | Physical Science: Matter, Force & Measurement; Life Science: Human Body & Biodiversity | History: Harappa to Maurya Age; Geography: Earth, Solar System & Maps |
| VII | Physical Science: Heat, Light & Electricity; Life Science: Food, Health & Environment | History: Delhi Sultanate & Mughal Empire; Geography: Earth, Air Pressure, Rivers & Rocks |
| VIII | Physical Science: Force, Pressure, Heat & Light; Life Science: Cell, Microbes & Human Food | History: Colonial Rule & Early Nationalism; Geography: Earth Interior, Winds & Climate |
| IX | Physical Science: Motion, Matter & Atoms; Life Science: Life, Organisation & Environment | History: French Revolution to World War; Geography: Earth Movements, Landforms & Hazards |
| X | Physical Science: Light & Current Electricity; Life Science: Control, Heredity & Evolution | History: Reform, Resistance & Movements; Geography: Landforms, Atmosphere & India |

Questions are original, in simple English with Bengali terms where helpful,
based on the Chapter Library notes (`chapterLibraryData()` in `index.html`).

## How students reach them

1. On the public home page, tap **📝 Online Exam / অনলাইন পরীক্ষা** in the
   hero, top navigation, or phone bottom navigation.
2. The **Online Exam** section lists all practice exams; use the class tabs
   (All Classes, V–X) to filter.
3. Tap **Login & Start** — the student login opens. After login, exams for
   the student's own class also appear under **Online Exams** in the student
   panel, where they can be started, resumed, submitted, and the score and
   answers seen immediately (existing exam flow, timer and result screen).

An exam is visible only to students of its class (`examVisibleTo`); board
and batch are left blank so all students of that class can take it.

## How seeding works

- Source data: `AEH.practiceExamData()` in `index.html` (compact JSON,
  one line). Exam IDs are stable, e.g. `PRACTICE-X-SCI-1`,
  `PRACTICE-VII-ARTS-2`; question IDs are `<examId>-Q1` … `-Q10`.
- `AEH.seedPracticeExams(db)` runs inside `AEH.migrate(db)`. It adds any
  missing practice exams to `db.exams` as `Published` with
  `builtinPractice: true`, and repairs stale stored/cloud copies of built-in
  exams (class value normalized to `V`–`X`, duplicated questions removed,
  duration restored to 15 minutes), without touching admin-created exams or
  an exam's Published/unpublished/deleted status. If an admin later
  unpublishes or deletes a practice exam, it stays unpublished/deleted.
- The public list (`AEH.renderPracticeExams()`) renders from the canonical
  `practiceExamData()` (so class filtering and the "10 questions · 15
  minutes · 10 marks" card text can never be broken by a stale stored copy),
  while a stored copy still controls visibility: admin unpublish/delete
  hides the exam. Class values are compared through `AEH.pexNormCls()`,
  which accepts `X`, `Class X` and `10` alike.

## Adding more exams

1. Add an entry to `practiceExamData().exams` with a new stable ID
   (`PRACTICE-<CLASS>-<SCI|ARTS>-<n>`), `cls`, `subject`, `topic`, and
   exactly the questions you want, each
   `{q, options:[4 strings], answer:<0-3>, topic, explanation}`.
2. Bump the seed flag (rename `practiceExamsSeededV1` to `...V2` in both
   `seedPracticeExams` and this file) so existing databases pick up the new
   exams; stable IDs prevent duplicates.
3. Alternatively, admins can create exams normally in the admin Online
   Exams screen — those are untouched by seeding.

## Tests (2026-12-12)

- `node --check` on all 3 extracted script blocks: OK.
- Node DOM-stub test with the real `AEH` object: 455 chapters / 41
  class-subject combos unchanged; seeding adds 24 exams (4 per class,
  12 Science + 12 Arts), re-seeding does not duplicate or overwrite an
  admin edit, admin exam preserved; every question has 4 distinct options,
  a valid correct answer, `Verified` status and passes `hardIssues`;
  Class X student sees exactly the 4 Class X exams with no start problems;
  public list renders 24 cards and class filter renders 4; an all-correct
  simulated attempt scores 10/10, 100%, passed.
- Local serve (`python3 -m http.server`): HTTP 200 with the Online Exam
  section present.

## Limitations

- Taking an exam still requires a student login (existing app flow);
  the public section only lists exams and opens the student login.
- No headless browser was available locally, so the full click-through
  (login → instructions → timer → submit → result) was verified by code
  path and scoring simulation, not visually on a phone.
- Practice exams are chapter-topic tests, not full-syllabus mock tests.
