# Authoring rules for all courses

Owner: Mohanad Hamed, Lecturer, Mobile Game Development and Design diploma,
Technical College, Al-Israa University (Jordan). Never write "Dr." anywhere.

This public repo holds the lesson materials for **all** courses I teach.
Site: <https://mohanadhamed.github.io/courses/> (Quarto website → GitHub Pages).

## Courses

Program: Mobile Game Development and Design, Intermediate University Degree
(Diploma), code L6, Technical College. All four courses are year 1, semester 1
(2026-2027 syllabi).

| Slug | Official course name | Code | Credit hours | Per week (as taught) | Textbook |
|---|---|---|---|---|---|
| `game-math` | Mathematics and Computing for Digital Games | 13411131 | 3 | 2 × **90 min** (lecture + seminar) | Dunn & Parberry, *3D Math Primer for Graphics and Game Development*, 2nd ed. |
| `computing-systems` | Fundamentals of Computing Systems and Digital Platforms | 13411133 | 2 | 2 × **60 min** (lecture + seminar) | Tanenbaum & Austin, *Structured Computer Organization*, 6th ed. |
| `digital-media` | Digital Media Technologies and Creative Production for Games | 13411134 | 2 | 2 × **60 min** (lecture + seminar) | Schell, *The Art of Game Design*, 3rd ed. |
| `digital-skills` | Digital Skills | 01101154 | 2 | **blended**: 1 × **60 min** lab lecture + 1 online activity | Evans, Martin & Poatsy, *Technology in Action*, 18th ed. (+ Microsoft Office and AI references) |

`digital-skills` is taught to the diploma students of the whole college,
most of them not in technology: it is simpler than the other courses (A2
English) and uses general examples, never the games industry. Its
`NOTES.md` has the details and overrides "Level and language" below.
Since 2026-11-13 it follows syllabus v3, the official course description
(devices, communication and safety, content, data analysis, databases, a
digital service, website design, e-marketing), and it is made **as easy as
possible**, with no English writing (NOTES.md). It is **fully practical** (2 hours in the computer lab in the study plan) and
**blended**: each week one face-to-face lab session and one online activity
(see "Blended courses: the online activity" below). It has no seminars.

**Core weeks and practice weeks.** The syllabus has 16 weeks: week 8
midterm, week 16 final. The e-learning platform has a 15-week plan. Each
course has **10–12 core weeks** (units, with all the new ideas) and fills
the rest of the 15 weeks with **practice weeks** (filling weeks: revision,
an applied problem set, a case study, a lab practice, project
presentations; no new content) and the midterm week. The materials still
cover every row of each syllabus's weekly table: every semester the dean
asks for them in the official 15-week format (see "The course package").
Use the official course names exactly.
The textbook is in `course.textbook` (`_metadata.yml`). Follow its topics and
level; never copy its text, figures or exercises.

### Units and sessions (what students see)

Jordanian semesters lose the first two or three weeks, the exams and days to
holidays, snow or absences. So each course has **10–12 core weeks** (always
taught) and **practice weeks** (taught when time allows; when a week is
lost, a practice week goes first, and nothing is missing for the students).
Lecture length does not change (90 min Game Math, 60 min the others).

- A **unit** is a core week: **Lecture N and Seminar N** (Game Math,
  Computing Systems, Digital Media: the seminar practises the lecture of the
  same week) or **Lecture N and its online activity** (Digital Skills), and
  **Homework N** (not in Digital Skills). Units are numbered 1, 2, 3 … in
  teaching order, so "Unit 5" holds Lecture 5 and Seminar 5.
- A **practice week** (a filling week) has **no new ideas**: one or two
  Practice sessions (revision, an applied problem set, a case study, project
  presentations; Digital Skills: a lab practice with an online practice
  activity). It is flexible: taught when time allows, else studied at home
  (every answer is on its page). The 15-week plan on the platform is the
  units, the practice weeks and the midterm week.
- **Session types:**

  | Type | Label | Content | Core? |
  |---|---|---|---|
  | Lecture | "Lecture N" | New ideas: the lesson model below. | Always. |
  | Seminar | "Seminar N" | **No new ideas.** Students apply the lecture of the same unit, through activities (see "What a seminar looks like"). Game Math, Computing Systems, Digital Media. | Always. |
  | Practice | "Practice N" | **No new ideas.** A practice week: revision, problems, a case study, presentations; Digital Skills: hands-on lab work. Seminar format. | Flexible. |
  | Online activity | "Online activity N" | Digital Skills: practises its unit, never repeats the lecture. Numbered 1–12 in teaching order. | Core in a unit; flexible in a practice week. |

- Lectures, seminars, practice sessions and online activities are numbered
  separately, each in teaching order; Lecture N and Seminar N are always in
  the same unit. "Which lecture did we reach?" still works.
- Every ILO keeps at least one core section at its Bloom level: no ILO
  depends on a practice week. A second application of the same idea goes to
  the seminar of the unit.
- When a syllabus week has more content than one lecture can hold, merge
  two lectures into one (at most the size of one lecture: see "Size every
  lesson") and move the second applications to the seminar; never move new
  content to a practice week.
- **The site never shows a week.** Absences move each course differently, so
  everything students see counts sessions. The course page lists the units
  ("Unit 3") and the practice weeks ("Practice week", tagged Flexible), each
  with its sessions and, for a unit, its homework.
- **Exams are not on the site.** The university sets them in its own week.
  A quick quiz in the lab (since 2026-12-24) is on the site only as one
  encrypted HTML file (`week-WW/sims/*-quiz.html`): its questions, answers
  and password stay in `courses-private` (`tools/quiz/`), and are never
  written in a file, a commit or a pull request here. Do not edit the built
  file; build it again.
  A revision session is a practice session ("Revision of Lectures 1–7").
- **Homework U** belongs to unit U, practises Lecture U only (never a
  seminar or a practice session), and is due "before lecture N" (the next
  lecture); the last homework is due "one week after lecture N". No
  homework in a practice week.
- Pages, PDFs, slides and download names say "Lecture N", "Seminar N",
  "Practice N", "Online activity N" and "Homework U", never "Week N". Slide
  subtitles: "Lecture N", "Seminar N · practises Lecture N", "Practice N ·
  practises Lectures X–Y".
- **Folders:** `week-WW`, WW = the syllabus week whose row the unit or the
  practice week covers (the first one for a merged unit). The name is
  internal and never shown.
- `courses/<slug>/schedule.yml` lists the weeks in teaching order: units
  (`unit: N`) and practice weeks (`filling: true`), each with `week`
  (folder and syllabus row), `covers` (more syllabus rows of a merged unit)
  and its sessions (`kind`, `n`, `slot` = the syllabus column, `title`,
  `ilos`, `practises`). It is the source for the course page, the banners
  and the course package.

### Mapping the syllabus week to the sessions

- `game-math`: the syllabus has First Lecture + Second Lecture + Seminar;
  taught as one lecture (90 min) and one seminar (90 min) per week. The
  lecture of a unit covers both lecture columns of its syllabus week (two
  old lectures merged into 7 sections where needed); the seminar does the
  syllabus seminar topic. 12 units (syllabus weeks 1–7 and 9–13) and 3
  practice weeks (8: revision; 14 and 15: problem set, case studies, course
  revision).
- `computing-systems`, `digital-media`: Lecture + Seminar per week. 12 units
  (one merged unit covers two syllabus weeks: Computing Systems 5–6, Digital
  Media 13–14) and 2 practice weeks (syllabus week 15: case studies or the
  team workshop, and the presentations), with the midterm week.
- `digital-skills` (blended, fully practical): Lecture 1 of the syllabus is
  the face-to-face lab session (a lecture in a unit, a practice session in a
  practice week); Lecture 2 is the online activity. Plan v4 (syllabus v3,
  2026-11-13): 10 units (three of them merge two rows: 4–5, 9–10, 12–13)
  and 2 practice weeks (8 and 15), 12 weeks for the platform weeks left.
- Exam sessions get no session. Confirm with me when a syllabus week is
  unclear. The maps are in each course's `plan.md`.

## The lesson model: the notes come first

Students turned out to be stronger than expected: the first lessons were too
simple and repeated the same idea many times. Every lesson is now built in
this order.

1. **Lesson notes (PDF)** — `lesson-NN-book.qmd` → `<prefix>_lectureN.pdf`.
   The main study text, written like an applied chapter of a technical
   textbook: simple, clear English (see "Level and language"), numbered
   sections (`## 1.1 …`), precise definitions, worked examples and common
   mistakes, "Do it" tasks (see "Applied first"), figures, tables, short C#
   reading examples where useful, a case study, further reading (textbook
   chapter), exercises and short answers. It is never long on theory.
2. **Interactive lesson (HTML)** — `lesson-NN.qmd`, derived from the notes.
   The same sections (`## 1.1 …`), each with a short, clear summary (plainer
   English than the notes, but not childish), its figures, its simulator or
   mini-game, its Do it task **checked by the page** (see "The page checks
   every task") and **one** short "Try it" set. Then the Game challenge and a
   summary. Everything on the page is done by tapping, ordering or sorting
   cards, typing a number or using a simulator, and the page answers at once.
   Since 2026-11-08 **the page is what the teacher teaches from in class**,
   on the smart screen of the classroom, so it is sized for the lecture (see
   "The page is taught in class").
3. **Slides (PPTX)** — `lesson-NN-slides.qmd`, derived from the notes: a
   visual summary for revision. The teacher no longer teaches from them, but
   they stay on the site as a reference for students and teachers.

The PDF links to the web lesson (QR card under the ILOs, added by
`banner.lua`) and to every simulator and mini-game (QR in the `{{< sim >}}`
box). The web lesson's main button is "Lesson notes (PDF)".

In a fully practical course (now `digital-skills`) every lecture also has a
**worksheet** (`lesson-NN-sheet.qmd`), the main document of the session,
like the manual of a lab experiment; its notes are then a short reference
and its main button is "Worksheet (PDF)" (see "Lecture worksheets").

### The page teaches, the notes test

- **The interactive page is the study version:** a simplified copy of the
  notes in which every question and task has an immediate answer with a
  short reason. No student is left stuck, and no student marks their own
  work: students expect a page they solve by tapping, ordering cards or
  using a simulator, and they understand the lesson in the shortest time.
  - Every Try it question has a `Why:` reason (see "Try it"). After two
    wrong tries the page shows the right answer with its reason.
  - Every Do it, Lab task, Activity, experiment step and Task with AI box
    ends with an **interactive check** that the page marks at once (see
    "The page checks every task"), never with a closed "Check your result"
    to open and compare: that is a paper self-test, and it belongs in the
    PDF.
  - A prose question on the page is answered in the text itself.
- **The PDF is the self-test:** questions inside the lesson, answers at the
  end. `book.lua` moves every `.check` of the notes to "Results of the Do it
  tasks" ("Results of the activities" in a seminar), next to "Answers to the
  exercises"; `Why:` is not printed. The notes and the worksheets keep their
  `.check` boxes and their personal tasks (your phone, your premise: "A good
  answer looks like …" and a 2–3 point self-check list).
- **Graded work stays unanswered:** the homework and the "Tasks to submit"
  of online activities have no `.check`, no interactive check and no
  `Why:`. Their solutions are in `courses-private`.
- `check_size.py` warns about a page task without an interactive check, a
  closed `.check` on a page, an incomplete check, a Try it question without
  `Why:`, a notes task without `.check`, and answers in graded work.

### The page checks every task

Since 2026-11-04 (the teacher's request) a task on the page is never a
self-assessment. The student does the task on the page and the page says at
once if the result is right, with the reason; a wrong answer says why it is
wrong. Four kinds of check (`interact.lua`, `lesson-script.html`), for the
page only (the notes, worksheets and slides leave them out):

```markdown
::: {.choice}
Where does u + v end?

- [x] at (4, 3)

  Why: x: 3 + 1 = 4; y: 1 + 2 = 3.

- [ ] at (3, 4)

  Why: The x-part comes first: 3 + 1 = 4.

- [ ] at 7

  Why: The sum of two vectors is a vector, not a number.
:::

::: {.order}
Put the steps of the instruction cycle in order.

1. Fetch the instruction
2. Decode it
3. Execute it

Why: The CPU fetches, then decodes, then executes.
:::

::: {.sort}
Story or gameplay? Sort each choice of Lina.

Story
:   She saved the fisherman. The next scene is at his house.

    Why: The next scene changes, so the story changes.

Gameplay
:   She picked a blue boat.

    Why: The boat changes only how she plays.

:   She played on the hard level.

    Why: The level changes how hard it is, not what happens.
:::

::: {.fill answer="10" unit="cm" hint="Square each part first."}
How long is the arrow (6, 8)?

Why: √(36 + 64) = √100 = 10.
:::
```

- **choice:** one question, 2–4 options (task-list marks), exactly one
  right (`[x]`). **Every option has its `Why:`**: why it is right, or why a
  tempting answer is wrong (the page shows it under the option the student
  taps). The page mixes the options; `{.choice .fixed}` keeps the written
  order (A, B, C, a scale, yes/no).
- **order:** 3–8 cards written in the right order, then one `Why:`. The page
  mixes them; the student swaps two cards with two taps (or ▲ ▼) and taps
  "Check the order". For a process, a sequence of steps, values from small
  to large.
- **sort:** 2–4 groups (the terms), 3–8 cards (one `:` definition each, with
  its `Why:`). The student taps the group of the card in colour. For a
  classification (input or output, story or gameplay, raster or vector).
- **fill:** a number or a very short answer, typed: `answer=` (the right
  answers, split by `|`), `unit=` (shown after the field and allowed in the
  answer), `tol=` (how far a number may be off), `hint=` (after the first
  wrong try), and one `Why:`. Only where typing is the skill (a
  calculation, a cell reference, a formula, a file name); otherwise a
  choice is faster.
- After two wrong tries every check shows the right answer with its reason;
  a solved check counts in the progress of the page.
- **The task works on the page.** It uses what the page shows: the figure,
  a table, the numbers in the box, or the section's simulator or mini-game.
  A task on the student's own phone or the lab computer gives fixed example
  values on the page ("One lab computer shows: …", a screen in a figure) and
  checks the step on them; the notes (PDF) keep the personal version. An
  outside tool (GeoGebra, Task Manager) may stay as an extra line, but the
  check never needs it.
- **One to three checks in a task box**, the main result first, one check
  per step that has a result. Vary the kinds on a page: order for a
  process, sort for a classification, fill for a calculation, choice for a
  decision with a reason. The checks practise the task; the Try it set
  after it practises the concept: no question twice (see "No repetition").
- Write the checks like a Try it question: self-contained (the numbers in
  the question or the box), exactly one right answer, the words of the
  lesson, A2 English, fixed answers (never what a simulator shows now).
- A seminar Activity on the page: its steps, each with its check (2–4
  checks in an activity), then its Try it. A Task with AI on the page: what
  the student should see is a choice ("Which picture is right?") and each
  change to try is a choice ("What changes?"); the notes keep the closed
  answers.
- A lecture worksheet: each step keeps its `{{< record >}}` and `.check`
  (the PDF) and adds one check for the page; `{{< experiment N >}}` shows
  the check instead of the text field and the closed result (see "Lecture
  worksheets").
- `check_size.py` checks every check: one right option and a reason for
  every option; 3–8 cards with a reason; 2–4 groups, 3–8 cards, a reason
  for every card; an `answer=` and a reason.

### What a seminar looks like

A seminar (and a practice session, in the same format) has **no new
ideas**: students apply the lectures they already had. A seminar practises
the lecture of its unit; a practice session (a practice week) revises or
applies several lectures. It must look like a seminar or a practice session
in its title, label, grouping and slides, so a teacher knows at once that it
is activity-based. Templates: `seminar-template.qmd`,
`seminar-book-template.qmd`, `seminar-slides-template.qmd`.

- **Files:** `seminar-NN.qmd` (page), `seminar-NN-book.qmd` (worksheet,
  PDF), `seminar-NN-slides.qmd`; a practice session `practice-NN*`. Front
  matter `seminar: N` (or `practice: N`); what it practises comes from
  `schedule.yml`. The banner shows "Seminar 2 · practises Lecture 2", or
  "Practice 1 · practises Lectures 1–7" and "Flexible"; a practice page says
  in one line that it is studied at home when it is not held.
- **Short, with room to explain.** Most students cannot solve a seminar
  problem alone, even with its answer on the page: the teacher explains
  almost every problem before and after the students try it. So a seminar
  is **two short problems** (three only when two cannot hold the concepts),
  each with little effort and little time, that **together use every
  concept of the lecture(s) it practises**. The planned time (Recall and the
  activity times) is about **40 minutes of a 60-min seminar** and about
  **60 minutes of a 90-min seminar**; the rest is for the teacher's
  explanations. A problem is short when it has one situation, two to four
  steps and one small product; never a second problem on the same concept.
- **Structure:**
  1. **Recall** (about 5 min): 3 key ideas of the lectures it practises
     and one Try it with 2–3 questions. No new terms and no glossary.
  2. **Activities** (`## Activity N · title`): 2 (at most 3). Each has a
     short game (or workplace) situation, an
     `::: {.callout-note title="Activity N · title · 15 min"}` box with a
     task for each student alone and a concrete product (on the page: its
     steps, each checked by the page, see "The page checks every task"; in
     the worksheet: its `.check`), the picture that its questions are
     about inside that box (see "The picture is in the activity that asks
     about it"), and
     one Try it with 2–3 questions (with `Why:`). Seminars are where the
     syllabus seminar titles are done ("Matrix exercises", "Drawing a
     storyboard from a scene"). The unit's mini-game, when it fits, is the
     tool of an activity; a seminar has no separate Game challenge.
  3. **At home** (optional, `## At home · Task with AI`): at most one Task
     with AI, outside the planned time.
  4. **Wrap-up** (`## Wrap-up {.summary}`): 2–3 lines, "what you can now do".
- **Worksheet (PDF):** Recall, the activities, 3–5 short exercises;
  "Answers to the exercises" and "Results of the activities" at the end.
  No case study.
- **Slides teach by asking:** a Recall slide (questions on the earlier
  lectures, `.answer` cards); per activity a Task slide ("Activity 2 · …
  · 15 min": the situation, the instruction, the product) and a Check slide
  (the result, `.reveal` step by step); a Live demo slide for a simulator
  the activities use; a Wrap-up. `pptx_finish.py` puts a "SEMINAR" (or
  "PRACTICE") mark on every slide.
- **Team work** stays only in the notes or the worksheet of the session that
  `plan.md` names, with an individual alternative.

### Applied first (a diploma, not a bachelor's degree)

The program is an applied diploma (Intermediate University Degree, JNQF;
the syllabi describe every ILO as Knowledge, Skill or Competency). Graduates
are expected to *do* things in a game studio, so students learn mainly by
doing. Theory is taught as far as a task needs it, and every concept ends in
something the student does. This holds for the notes, the page and the
slides.

- **The outcomes come first, the tasks serve them.** Every applied task
  builds the ILO of that week (the course ILOs in the syllabus and the
  ILO–PLO matrix on Drive) at its Bloom level and descriptor, and serves the
  PLO behind it. A "describe" ILO (A, level 1–2, K) still ends with the
  student describing or explaining; the task gives the description a real
  object (their phone, a spec sheet, a game screen). Never add a skill
  that belongs to an ILO of a later week (for example setting up an emulator,
  C1, before week 14 of `computing-systems`), and never drop the knowledge an
  ILO asks for: the midterm and final still test it.
- **Situation → concept → task.** Every section opens with a concrete game
  development situation (a problem a developer meets), gives the concept
  needed to handle it, and ends with the student handling it. Never open a
  section with a definition. Prefer section titles that name the problem or
  the action ("Why the game loads slowly: storage") over abstract ones.
- **One "Do it" task per section** (notes and page:
  `::: {.callout-note title="Do it · short title"}`; in `digital-skills` the
  same box is called "Lab task", and in a lecture with a worksheet it is the
  experiment of the section). Short (2–5 minutes), done alone, on things
  every student has: their phone, the lab computer, a browser, a simulator or
  mini-game of the lesson, a free tool that runs in the lab, or paper. It
  has a concrete product: a number, a filled table, a file, a sketch, a
  decision with a reason. It works on Android and iOS, and on Windows lab
  computers; if a step differs, say how. No programming and no game-engine
  interface (see "Students"). On the page the same task is done on the page
  (the figure, the numbers in the box, the simulator) and checked at once
  (see "The page checks every task").
- **Theory budget.** About one third of a lesson explains; two thirds apply
  (game-based worked examples, Do it tasks, Try it, Game challenge).
  At most one formal definition per section, only for terms the tasks use.
  History, taxonomies and background that no task or ILO needs are left out
  or go to "Further reading".
- **Questions ask students to use the idea.** In every "Try it" set and in
  the exercises, at least two thirds of the questions put the idea into a
  game situation: choose, classify, decide, find the error, or (where the
  ILO needs it) calculate; the rest may check a term or a definition. See
  "Level and language" for the level of thinking.
- **Worked examples are game cases with real numbers** (a load time, a frame
  budget, a sound level, a file name), never abstract ones.
- **The page teaches by showing.** In class the teacher opens the page on
  the smart screen: each section is a short concept and a live
  demonstration (the simulator, the Do it task and its check, an AI answer
  in another tab); each student answers on their own phone or on paper.
  Never "do it together": no group or class activity.

### No repetition (most important)

- Each concept gets **one** section. Explain it once, give it one set of
  questions, then move on to a clearly *different* concept
  (2D coordinates → 3D coordinates → …). Never ask again about something a
  previous section already practised.
- **One "Try it" box per section** (the Game challenge may have 1–3). Inside
  a box, every question tests something different: no lists of near-identical
  questions. `check_size.py` warns when a section has more than one box.
- Do not repeat the same picture on consecutive slides, and do not repeat
  the whole lesson in the summary (5–6 short lines).
- Go deeper, never wider: new cases, the reverse question, precision,
  practical consequences — never the next week's topic.

### Rich and visual

- Every section of the notes and of the page has at least one figure,
  diagram or illustration; every concept slide has a picture.
- Draw figures as SVG (keep the `.svg`, export a `.png` for PDF and slides:
  see `shared/sims/README.md`). Illustrated "game screens" of the made-up
  case-study games are welcome. Never use screenshots of commercial games or
  copyrighted images. The screens of a real app are drawn too (see
  "Screens of every app step").
- No emoji or special symbols inside SVG figures (the PDF engine cannot draw
  them); draw icons as shapes.
- No religious symbols, and nothing that looks like one. Above all, never a
  cross shape: an upright stroke with a crossbar. An antenna is a tower (two
  legs meeting at the top, a light and radio waves), not a mast with bars;
  a kite has two coloured halves, not two sticks; a gamepad's direction pad
  is four small arrows; first aid is a box with a heart or the words "first
  aid", never a red cross. `_extensions/lesson/check_figures.py` (project
  pre-render) warns about cross shapes in every figure, poster and
  simulator; fix every warning before a PR.

### Mini-games

When a concept is tied to an event in a game (a tap to jump, a hit, a sound
that changes with distance, a velocity applied every frame), build a small
playable **mini-game** for it in `week-NN/sims/`, embed it on the page and
link it from the notes and the slides:
`{{< sim file="sims/x.html" poster="sims/x.png" title="…" kind="game" >}}`
(label "Mini-game", QR text "Scan to play"). Same rules as simulators.

### The game of the lesson (playable case study)

When the Case study and the Game challenge of a lesson use a made-up game
(*Harbor Guard*, *Comet Courier*, *Pocket Pets*, …), build its core as a
mini-game: only the part that the lesson teaches (placing objects by their
coordinates, one velocity per frame, sorting player messages by component,
switching the tetrad on and off), with the numbers of the story in its first
round. Then:

- **Page:** the Game challenge embeds it after the story and before the Try
  it boxes (`{{< sim … kind="game" >}}`); it replaces the static illustration.
- **Notes (PDF):** the Case study embeds the same shortcode (poster + QR,
  "Scan to play").
- **Slides:** the Game challenge slide shows the game, its recording and
  QR code, with a `task` line that tells the story in one sentence and what
  to do (`{{< sim … kind="game" task="…" >}}`). The Try it slide after it
  starts with the facts of the story in full sentences.
- If the lesson's mini-game already *is* that game (Tap Runner), reuse it:
  the notes and the page point to it, the slide shows its QR code.
- A story about a studio, a class or a person, not a game, needs no game of
  its own.

`check_size.py` warns when a game of the page's Game challenge is missing in
the notes or on the Game challenge slide.

### Size every lesson for its lecture time

| | 60-min lesson | 90-min lesson (`game-math`) |
|---|---|---|
| Notes: numbered sections (`## 1.1`) | 3–4 | 4–7 |
| Notes: words (without exercises and answers), at most | 3 500 | 6 000 |
| Notes: worked examples | 2+ | 4+ |
| Notes: exercises (with short answers at the end) | 6–10 | 10–16 |
| Page: "Try it" boxes (one per section + Game challenge) | 4–6 | 6–9 |
| Page: questions in all "Try it" boxes | 8–16 | 18–28 |
| Page: planned minutes in class (estimate, see below), at most | 40 | 65 |
| Simulators / mini-games | 0–4 | 1–3 |
| Slides (title slide not counted) | 10–16 | 20–28 |

### Every interactive page is shown like slides (since 2026-11-20)

The teacher asked for it after Digital Skills Unit 4: scrolling a long page
on the smart screen tires the hand. Every interactive page of every course
(lectures, seminars, practice sessions, online activities; not the
homework, which is a form to print) shows **one part at a time**: the
start (the title and the goals), then every `##` section, and one page for
each `###` part of a section (with a page of its own for the text before
the first `###`). Previous and Next stand side by side in one bottom
corner, with the number and the title of the page between them; a tap on it
opens the list of all the pages, to jump to any of them; ⇄ moves the bar
to the other corner. The arrow keys and a presenter's clicker work too, the
links of the page jump to their page, and `#page-N` opens the same page
after a reload. On paper everything is printed. `banner.lua` turns it on
(`paged: false` in the front matter turns it off), `lesson-script.html`
("paged") and `lesson.css` do the rest. So: keep each `##` section (and
each `###` part) about one screen long, and give it a short, clear title,
because the titles are the list of the pages.

### The page is taught in class (since 2026-11-08)

The classrooms of the college now have **smart screens**: a whiteboard and
a browser in one, to which the teacher can also connect a laptop. The
teacher opens the interactive page on the screen and teaches from it
instead of the slides, because the class sees every check answer at once,
every simulator and every AI answer. So a lecture page is sized for the
lecture, not for home:

- **About 40 minutes of a 60-min lecture, about 60–70 of a 90-min lecture**
  (at most 65 planned). The other 20–30 minutes are for the students'
  questions and the delays of a real lecture (a late start, a long question,
  a problem with the screen). The page never shows minutes.
- **What fits in a section:** the idea in 3–5 short points and one figure;
  its simulator; one Do it task with one check (two only when the task has
  two results); and **one Try it of 2–3 questions** that apply the idea.
  The Game challenge: the story, its game and **one** Try it box of 3–4
  questions (the last one harder). Outside tools in a Do it task (GeoGebra,
  Task Manager) stay out of the class plan: one short line at most.
- **The planned minutes** (`check_size.py`, the "plan" column) are estimated
  from what the page shows: 2 to open and close the page; 0.2 for each term
  of the glossary; the words of explanation (points, Watch out, the
  instructions of a task, the challenge story) at 40 words a minute, read on
  the screen and explained in Arabic; 1 for each check of a task; 1 for each
  Try it question; 2 for each simulator or mini-game; 2 for each AI prompt
  that the teacher runs in another tab. A Task with AI box is an extra: it
  is not counted, and the teacher shows it only when time is left.
- **The notes (PDF)** keep the full text, the worked examples and the
  exercises with answers: they are the home study. A page is shortened
  without changing its sections, so the notes and the slides stay right.
- **The slides** stay on the site as a visual summary for revision and for
  a teacher who prefers them. They are not shortened with the page.
- **Taught before the screens:** Game Math Lectures 1–2, Computing Systems
  Lectures 1–3, Digital Media Lectures 1–2 and Digital Skills Lecture 1
  keep their home-study page this semester (`HOME_PAGES` in
  `check_size.py`, the older sizes: 15–28 and 30–45 questions); rewrite them
  for class at the start of the next semester.

**Time plan (90 min):** key terms 3 · sections ~50 (about 7 per section:
the idea 3, the task 2, the Try it 2–3) · Game challenge ~8 · the rest for
questions and delays. **Time plan (60 min):** key terms 2 · sections ~30
(about 8 per section) · Game challenge ~6 · the rest for questions and
delays.

**Seminars and practice sessions** (short, with room for the teacher's
explanations; see "What a seminar looks like"):

| | 60 min | 90 min |
|---|---|---|
| Activities (`## Activity N`) | 2–3 | 2–3 |
| Planned time: Recall 5 min + the activity times, at most | 40 min | 60 min |
| Try it questions | 6–12 | 8–15 |
| Slides (title slide not counted) | 5–9 | 6–10 |
| Worksheet words, at most | 1 200 | 1 600 |

**Lecture worksheets** (a practical course, 60 min): one experiment per
section (3–4), 2–5 steps in each, about 40 minutes of experiments, at most
1 600 words without the results. The slides stay within 10–16.

`_extensions/lesson/check_size.py` (project pre-render) checks these numbers,
that every section of the notes is on the page, the one-box-per-section rule,
one "Do it" (or "Lab task") box in every section of the notes and the page,
the required parts (notes: Key terms, Exercises, Answers to the exercises;
page: Key terms, Game challenge, Summary) and one "Live demo" slide per
simulator. Fix every warning before you open a PR. Full table:
`python3 _extensions/lesson/check_size.py --all`. Keep `SIZES` and this table
the same.

### Lecture worksheets (a practical course)

A lecture of a fully practical course (now `digital-skills`) is built
around a **worksheet**, like the manual of a lab experiment. It is the main
document of the session: students follow it during the lecture, do each
step on the computer and record what they see, as they would record
measurements. Template: `shared/templates/sheet-template.qmd`.

**Two ways in class, the teacher's choice (since 2026-11-08).** For each
experiment the teacher chooses, by the topic and the time: **the simulator**
of the section on the page (nothing to install; the students use the same
simulators at home), or **the real app** on the teacher's laptop, connected
to the smart screen (HDMI), following the steps of Part A that the page
shows. The page says it in its first lines, and it labels the parts:
Part A "a lab computer, or the teacher's laptop on the screen", Part B
"on this page, also at home" (a simulator) or "each student, on a phone"
(`shortcodes.lua`, the page only).

- **File:** `lesson-NN-sheet.qmd` (`format: lesson-typst`, the same
  `lesson:` and `ilos:` as the lecture) → `<prefix>_lectureN_sheet.pdf`.
  The page shows "Worksheet (PDF)" as its first button, and the course page
  a "Worksheet" link (the notes link is then "Notes"). From
  `course.worksheet-html-from` on, also a downloadable HTML worksheet with
  copy buttons (see "The lab model", "The HTML worksheet").
- **Parts:** the goal (the ILO card, added by `banner.lua`, with a QR card
  to the page); `## Before you start` (what you need, what to do without a
  lab computer, how to check, and `{{< start-files >}}`); then **one
  experiment per section** of the notes, `## Experiment N · short title`,
  with `**The idea:**` (the concept in one or two sentences, so the
  worksheet works alone in the lab; the page leaves it out), an `**Aim:**`
  line (no minutes) and **2–5 numbered steps**. After
  each step: a place to record the result, `{{< record "D2 shows" >}}` (a
  value, a formula, a word or two, a file name, a tick; `lines=2` for two
  short results, `box=4` for a sketch; never a reason or a sentence to
  write, see "Answers without written English"), and its `::: {.check}`. At the end
  `## Table of results`: a short table in `::: {.record-table}` (what to
  record, an empty "Your result" column) that the teacher checks before the
  end of the lecture; then one line pointing to the Game challenge.
- **Two cases, one worksheet (since 2026-11-08).** Every experiment has
  **Part A · In the app** (`::: {.part}`: numbered steps in Word, Excel,
  PowerPoint or an AI assistant on a computer) and **Part B · On the
  simulator** (one step on a simulator of the page, with its
  `{{< sim >}}` box: a QR code on paper, a link on the screen; or one short
  step on the phone); the steps are numbered on through the experiment.
  *In the computer lab* the students follow the worksheet: Part A in the
  app, Part B on the simulator. *Without a lab* (the lab is not ready, or
  the lecture is in a classroom) the teacher does every experiment on the
  page on the smart screen: Part A on the simulator of its section, which
  holds the same data as the start file (or in the real app on the
  teacher's laptop), Part B on its simulator, and the class answers each
  check. Every step that asks an AI assistant gives its prompt in
  `::: {.prompt}` (on the page "Copy prompt": the teacher pastes it into an
  AI assistant in another tab, and the class checks the real answer with
  the step's check; in the PDF a dashed box). Size: 3 experiments (4 only
  when they are very short), 2–3 steps in Part A and 1 in Part B, about 8–10
  steps in all, so the page stays within its 40 minutes.
- **Start files:** when the steps need data, every student gets the same
  file. List it in the front matter (`start-files:` with `name` and
  `about`); the file is in `week-WW/files/`, written by
  `tools/start_files.py` (change the numbers there and in the worksheet
  together, then run it).
- **Real apps and simulators:** Part A runs in Word, Excel, PowerPoint or
  an AI tool; Part B on the simulators of the interactive lesson (written in
  `plan.md`). A simulator of an Office task (a grid that computes, a page
  with a ribbon, a slide editor) is the lab of a class without computers:
  give it the data of the start file, so the steps of Part A work on it too.
- **The page teaches, the worksheet tests.** The interactive lesson shows
  each experiment in its section with `{{< experiment N >}}`, read from the
  worksheet (written once). Every step of the worksheet has, after its
  `{{< record >}}` and its `.check` (the PDF), **one interactive check for
  the page** (`.choice`, `.order`, `.sort` or `.fill`, indented like the
  step): the page shows the step and its check, and leaves out the text
  field and the closed result. A step whose result depends on the app or
  the AI ("the AI's answer") checks a fixed example: a typical answer in the
  check, and the question asks what to keep, fix or trust in it.
  `{{< experiment results >}}` shows the table of results. In the PDF,
  `book.lua` moves every result to "Results of the experiments"
  ("Experiment 2 · Step 3"), on a new page, and the page checks are left
  out.
- **Done and checked in class, never uploaded.** The worksheet is not
  homework and has no marks; the online activity is the graded work of
  the unit.
- **The notes are a short reference:** definitions, worked examples, common
  mistakes, the case study, the exercises. Each section ends with one line
  that points to its experiment (*In class: Experiment 2 of the worksheet,
  …*) instead of a Lab task.
- **The slides are a reference of the lecture** (the model of the
  face-to-face version, `courses/digital-skills/face-to-face/README.md`):
  Keywords; for each experiment a concept slide (the idea in at most four
  sentences, with its figure, in columns), the Live demo of its simulator
  and a Try it slide (2–3 questions with `.answer`); the Summary; "Your
  worksheet" (Part A and Part B, the start files, and `{{< page-qr >}}`);
  "Results of the worksheet" (one `.reveal` line for each experiment); the
  Game challenge and its Try it slide. At most 16 slides.
- `check_size.py` checks it: an experiment for every section of the notes,
  an Aim and 2–5 steps in each, a record field and a check after every
  step, the table of results, the start files, the experiments on the page
  and in the notes, the "Your worksheet" and "Results of the worksheet"
  slides, and at most 1 600 words (without the results).

### The lab model (Digital Skills, since 2026-11-20)

A lecture in a computer lab (`lab: true` in the front matter of the page and
the worksheet; every Digital Skills lecture from Unit 4, Lectures 4–11,
and every new one): about 15 minutes of
ideas on the page, on simulators that look like the real app, then each
student follows the printed worksheet alone in the real app. The worksheet
is a **guide, not a test**: tasks with numbered steps, a box to tick and the
drawn screen of every step beside it (`tools/lab_screens.py`), no
questions, no results to record and no files to download. The rules, the
sizes and the page shown like slides (`paged: true`) are in
`courses/digital-skills/NOTES.md`, "The lab model"; `check_size.py` checks
them (`LAB_*`). The sections "Lecture worksheets" and "The page is taught
in class" apply to the other lectures.

**The HTML worksheet: copy buttons, no text selection** (the teacher's
request of 2026-12-12). Selecting text in a PDF with the mouse is slow and
drops words and lines, so from `course.worksheet-html-from: N`
(`courses/<slug>/_metadata.yml`: Digital Skills from Lecture 6, Big Data
from Lab 4) every lecture worksheet also comes as **one self-contained HTML
file**, `<prefix>_lectureN_sheet.html` (the pictures inside it: it opens
from the desktop of a lab computer without the Internet; the teacher
downloads it and sends it to the lab computers). The PDF stays, with the
same name and links (the university platform links it). The page shows
"⬇ Worksheet (HTML, copy buttons)" next to "⬇ Worksheet (PDF)", and the
course page a "Worksheet (HTML)" link; both download the file.
`_extensions/lesson/sheet_html.py` (post-render) makes it from the same
`lesson-NN-sheet.qmd`: `sheet_html.lua` reads the Typst of the worksheet
and writes the same steps in HTML (`sheet-template.html`). **Every text
that the student types in the real app gets a copy button**, so nobody
selects text with the mouse:

- a framed box, `#box(stroke: ...)[text]` (a formula, a prompt for the AI,
  a title), `#typebox[...]` and `#rcode(...)` (code): the box; a box of
  records, one a line with " · " between the fields ("Huda · Amman"): a
  button for each field;
- `#table(...)` (data to type): the whole table, tab-separated, so one paste
  in the first cell fills every cell in Excel;
- the first bold text after "type" or "Go to" in a step: `Type *excel*.`,
  `type *shop-* and your first name`, `Go to *tutudocs.com*` (never a key:
  `*Enter*`, `*Tab*`, `*F12*`, `*Ctrl + S*`);
- other bold text to type, listed in the front matter of the worksheet:
  `html-copy: [City, Chocolate]` (its first time only: "Then the field
  *City*", not the later "Under *City*").

So when you write a worksheet: put every text to type in a framed box, a
table or `#rcode`, or in bold right after "type"; otherwise add it to
`html-copy:`. Text for one version only: `[copy it from the page of
Lab 4]{.pdf-only}`, `[Click **Copy**, then paste it]{.html-only}`. Use only
the Typst helpers of the worksheets (`#step`, `#mk`, `#tick`, `#shot`,
`#box`, `#block`, `#grid`, `#table`, `#align`, `#text`, `#raw`, `#tip`,
`#typebox`, `#rcode`, `#explain`, `#key`, `#h`, `#v`, `#pagebreak`): the
render prints `sheet_html: unknown Typst function(s)` for any other one.
Check the result: `python3 _extensions/lesson/sheet_html.py` after a render
lists the copy buttons of each file.

**The light online activity** (Digital Skills from Online activity 4,
the teacher's request of 2026-11-24; it replaced "the online activity in
the lab style" of 2026-11-20): the teacher records a screen video in Arabic
that goes through the page and solves it, so the page is short and
practical: 2–4 Steps, each a few points and **one simulator** that looks
like the real app (no "On your own computer" box, no `###` parts), AI only
shown on a simulator, and **tasks that are only questions** answered in the
tasks PDF: multiple choice (`{.pick}`) and short typed answers. The details
are in `courses/digital-skills/NOTES.md`, "The light online activity"; the
template is `shared/templates/online-template.qmd` (`tasks: questions`).

### Blended courses: the online activity

A blended course (`course.blended: true`; now `digital-skills`) is fully
practical and has one face-to-face lab session and one online activity in
every week. In a unit the face-to-face session is a lecture (a full lesson
with all three outputs); in a practice week it is a practice session
(seminar format, no new ideas). The online activity (`kind: online` in
`schedule.yml`) is **one page**, `online-NN.qmd` with `online: N` and `due:`
in the front matter, and no marks anywhere on it (template:
`shared/templates/online-template.qmd`).
It **practises its unit** and never repeats the face-to-face lecture; in a
unit it may add a skill of the unit's syllabus row, in a practice week it
adds nothing new:

- "Before you start" (what you need, about how long, what you submit);
- 2–3 short **Steps** marked `{.study}`: what the content type gives (see
  below), one "Try it" each, with `Why:`, and an interactive check where a
  step asks for a result (see "The page checks every task");
- **Tasks to submit** (`{.tasks}`): 2–4 practical tasks with a concrete
  product (a named file, a screenshot, a short answer), with
  `{{< answer-space >}}` for the printed copy; then "How to submit". A
  written answer is a word, a name, a number, yes or no, or a letter of a
  choice (see "Answers without written English").
- **The light online activity** (`tasks: questions`; Digital Skills from
  Online activity 4, since 2026-11-24) changes the last two parts: 2–4
  Steps, each with its simulator and no `###` parts, at most 12 pages when
  the page is shown like slides; and the tasks are **only questions** in
  the tasks PDF: "Tap the answer" (`{.pick}`) and "Type the answer" (one
  word, one number, a name or a formula in `{{< answer-space lines=1 >}}`),
  5–8 questions, at least two of each kind, all answered on the page. Each
  one tests a computer skill, never arithmetic: no sum, count or biggest of
  given numbers (the teacher's request of 2026-12-24). No
  file, no screenshot, no AI in a task (the course project keeps one file
  task: `project: true`). Its Steps are done on the simulators, so they
  need no screens of the real app (below). `check_size.py` checks it
  (`LIGHT_*`, `light_warnings`).

**The student works alone, so the Steps teach every task first** (the
teacher's request of 2026-11-08). Each task to submit has a Step that
shows how: the steps in the app, each with its screen (see "Screens of
every app step" below), and a **model** of the
product in another situation (a finished prompt with its parts marked, a
small sheet with its formulas, a short paragraph made right), never the
data of the task. The tasks are **simple enough to do alone**: one
situation each, 2–4 short steps, one small product, all the data given;
about 30 minutes for all of them. A task names the Step it practises
("Step 1 shows how").

**A task asks only for what the device can do** (the teacher's request of
2026-11-10). A screenshot or a photo taken on a phone keeps the name that
the phone gives it (an iPhone cannot rename it in Photos), so a task asks
for the screenshot or the photo, never for its file name. A task names a
file only when the app that makes it asks for a name or the Step shows how
to rename it (a scan saved from Drive or Files, a Word file). The same
holds for homework. `check_size.py` warns about a task on a phone that
names a screenshot or a photo.

**Screens of every app step** (the teacher's request of 2026-11-10; not in
a light online activity, whose Steps are all done on simulators). The
student works alone and may never have seen the app, so every Step that is
done in an app, on a phone or a computer (the calendar, a scanner, Files,
Word, Excel, PowerPoint, an AI assistant, the e-learning platform), shows
the screens of that app: **one picture for each step**, with a numbered
orange circle on what to tap, and the step under it in one or two short
sentences. A student who sees the buttons can imagine the app and tries
it; text alone does not do that.

- Put the pictures in a `::: {.screens}` div, each with its caption, which
  starts with the number of its circle:
  `![[1]{.step-n} Open **Google Calendar**. Tap **+**.](images/x.png)`.
  They stand side by side on a computer and one under the other on a phone.
- When the steps differ between devices, give each device its tab:
  `::: {.panel-tabset group="phone"}` with `### Android` and `### iPhone`
  (or `group="computer"`: Windows and Mac, or the app and the web). The
  page remembers the student's choice in every Step.
- **Drawn, close to the real app** of the current version: its layout, its
  words and where its buttons are, without logos. Check the app first: its
  official help page, or the app in the iOS Simulator of Xcode for an
  iPhone. Small differences between versions and phone makers are fine;
  name the older word when it changed ("on an older iPhone: **Add**").
  `tools/phone_screens.py` draws phone screens (`@screen`) and computer
  windows of Word, Excel and a browser (`@window`, Online activity 3), one
  function per screen.
- The screens show the **model** of the Step (Huda's study group, Omar's
  homework), never the data of a task.
- `check_size.py` warns about a Step that has the student tap, click or
  press without its screens. `BEFORE_SCREENS` lists the online activities
  written before this rule: each one gets its screens when it is next
  written or rewritten.

**The content type** (`content:` in the front matter, a chip on the page)
varies the weeks, so the activities do not all look the same; it decides
what the Steps hold (the table of each activity is in `plan.md`):

- `lesson`: an interactive lesson: plain explanations, figures and
  simulators where they help;
- `sims`: simulators only: every Step is one short instruction, its
  simulator and its self-check;
- `mix`: text steps and simulator steps;
- `video`: free official videos (Microsoft Support), linked and never
  copied, each with `{{< watch title=… source=… url=… length=… checked=…
  captions=… >}}`; the Steps practise what they show. Check every link
  again before the semester and change `checked=`;
- `course-video`: a short video made for the course (generic interfaces,
  like the simulators), shown with `{{< watch file=… captions=… poster=…
  script=… >}}`. **Its voice-over reads its script word for word**, and its
  English captions are the same words at the same times: the script
  (`videos/<name>-script.txt`, one caption line per line, A2) is written
  first and is the one source of the voice, the captions and the pictures.
  The page shows the script as a transcript.

The page has "Tasks PDF to fill in" and "Print tasks" buttons; on paper only
the tasks are printed (`homework_pdf.py` prints it as
`<prefix>_onlineN_tasks.pdf`), and the PDF is a form: students type their
answers in it, save it and upload it (see "Homework"). The online activity **replaces the
homework** of that course. Its model answers stay private in
`courses-private` (`week-WW/online-NN-solutions.md`). `check_size.py` checks
its parts and its content type (a simulator in every Step of `sims`; the
source, length and date of every official video; the files of a course
video, and captions with the words of its script).

**Independent study first; team work only where the syllabus asks for it.**
Every student must be able to learn from the notes and the page alone.
Interactive pages, slides, lab tasks and homework never need classmates.
A team activity appears **only in the notes (PDF)**, and only in the one or
two lessons where the syllabus or a course ILO names team work (the D1
weeks): one short `::: {.callout-note title="Team activity"}` box with roles,
a product and a presentation, followed by an individual alternative for a
student who works alone. No other lesson has group or pair work or
discussions with classmates. Each course's `plan.md` names these lessons.

**Game challenge (every course; no class activities).** No groups, no paper:
every student works alone on the page, and the teacher shows one part on
the slides. `## Game challenge: <name> {.challenge}`, a short story of one
made-up game or studio (3–5 sentences with fixed numbers), then the game
itself as a playable mini-game when the story is about a game (see "The game
of the lesson"), then "Try it" boxes that combine the sections of the day (the
last one "(harder)"). The notes contain the same story as a "Case study"
section.

Course-specific notes: `courses/<slug>/NOTES.md`. Unit map:
`courses/<slug>/schedule.yml` (sessions, titles, ILOs) and
`courses/<slug>/plan.md`.

## Tasks with AI

**The AI pipeline of every new lesson (the teacher's rule of 2026-11-20).**
AI comes **after** the student finishes the required work of the session,
as an optional extra that is fun to try, and it is **direct use**: never a
question that asks the student to judge, check or correct an AI answer.

- Game Math, Computing Systems, Digital Media (no ILO asks for AI): the
  extra gives a **ready prompt to try** (the "Task with AI" box below).
- Digital Skills: the extra asks an AI assistant for **one change to the
  file that the student made in the same lecture**, always on
  **tutudocs.com** (no sign-in: open the file, AI Assistant, File ›
  Download). Details: `courses/digital-skills/NOTES.md`, "AI tools".
- Where the rest of this section asks for checks of AI output, this rule
  wins for every lesson written or rewritten from now on.

Students have AI assistants, and many of them have never used one to learn.
In Game Math, Computing Systems and Digital Media no ILO or PLO asks for AI:
a "Task with AI" box is an **extra for the curious**, so that students meet
AI as a modern way to learn. It is as simple and as inviting as possible
(the teacher's request of 2026-10-31). On the page (the page checks every
task):

```markdown
::: {.callout-note .ai-task title="Task with AI · Draw the vector to the enemy"}
An extra for the curious: let an AI assistant draw it. Copy the prompt into
an AI assistant that the university allows (for example Microsoft Copilot
with your university account), and look at the result.

::: {.prompt}
A complete prompt: every detail and number of one situation, ready to copy,
that asks for something to look at (a picture, a diagram, a chart, a small
table). For example: Draw a 2D grid from 0 to 10. The player is at (2, 3)
and the enemy at (6, 6). Draw the vector from the player to the enemy as an
arrow, with its x part and its y part, and label them.
:::

::: {.choice}
What should the picture show? The AI can be wrong: compare.

- [x] An arrow from (2, 3) to (6, 6): 4 to the right and 3 up.

  Why: The vector to the enemy is E − P = (6 − 2, 6 − 3) = (4, 3).

- [ ] An arrow from (6, 6) to (2, 3).

  Why: That arrow goes from the enemy to the player, the other way.
:::

::: {.try-change}
**Change:** one number or one word, for example the enemy to (8, 2). Ask
again.

::: {.choice}
What changes in the picture?

- [x] The arrow now goes 6 to the right and 1 down.

  Why: (8 − 2, 2 − 3) = (6, −1).

- [ ] Nothing: the arrow stays the same.

  Why: The enemy moved, so the arrow to it changes too.
:::
:::

::: {.try-change}
**Change:** a second change, with its own choice.
:::

**Your own idea:** change one more number or word, and look again.
:::
```

In the notes (PDF) the same box keeps closed answers: after the prompt
`**What do you see?**` and `::: {.check label="What you should see"}` (the
result in words), and a `::: {.check}` inside each `{.try-change}`;
`book.lua` prints them at the end.

- **A complete prompt** (`::: {.prompt}`; the page adds "Copy prompt"):
  every detail and number of one game or work situation, ready to copy. The
  student never completes or designs it: no brackets, no "add your …".
- **A visual result:** the prompt asks the AI for something to look at: a
  picture, a diagram, a chart, a small table or a small web page.
- **What you should see:** on the page a `::: {.choice}` ("What should the
  picture show?": the right result and a typical wrong one, each with its
  reason), so the student compares the AI's result with the page (the AI
  can be wrong); in the notes `::: {.check label="What you should see"}`.
- **2–3 changes to try** (`::: {.try-change}`): one number or one word
  changed, and on the page a `::: {.choice}` inside ("What changes?"); in
  the notes "What do you notice?" and a closed answer (`::: {.check}`),
  printed at the end. Then one line that invites the student's own idea.
- No heavy check step before the student sees the result: keep it fun.
- **0–2 per session**, only as an extra: the "At home" part of a seminar
  (at most one there), or after the Game challenge of a lecture. Not on the
  slides. Free tools named generally (Microsoft Copilot with the university
  account, ChatGPT, Gemini); no task needs a paid plan. No personal data in
  a prompt. Never AI images, sound or video as a student's media product in
  Digital Media (unclear rights, and it skips the production ILOs).
- **AI is always an optional extra, also in homework** (the teacher's
  decision of 2026-10-31): no graded task needs AI. A homework may end with
  `## Optional · Task with AI {.extra}`: the same kind of box,
  about another situation than the graded tasks, so its closed answers give
  nothing away; it is hidden on paper, and the first line of the page says
  "No task needs AI. The Task with AI at the end is optional."
  (In Digital Skills, AI is in the ILOs: its online tasks to submit may use
  AI on purpose, with the AI-use statement.)
- **Digital Skills** has no "Task with AI" box: AI is in its ILOs (B2 since
  syllabus v4: evaluate AI output), so its experiments and online tasks use
  AI on purpose, with checking and, from Unit 4, the AI-use statement. AI there is always
  **practical** (the teacher's request of 2026-11-08: the students know AI
  already and find talk about it boring): every AI step gives a complete
  prompt in `::: {.prompt}` that the teacher runs in another tab on the
  smart screen, and its result goes into an Office task (a Word notice that
  is corrected, a sum checked in a spreadsheet, a slide made from an
  outline). No lecture is about AI alone: each one also practises Word,
  Excel, PowerPoint, files or search on a simulator or in the app.
- **AI is one part of a Digital Skills session, never most of it** (the
  teacher's request of 2026-11-08): where AI is a topic of the week, it
  takes **a quarter to a third** of the lecture or the online activity
  (one experiment of three, or one step of each), and the rest practises a
  general skill (the phone, Windows, files, search) or Word, Excel and
  PowerPoint. The students never write a prompt in English (see "Answers
  without written English"): every prompt is ready to copy, and a change to
  try is one word or one number. They check, choose and correct what the AI
  gives, in the app.
- The rule "no tool or assistant names" (Site identity) is about how the
  lessons are made, not about the tools students use.
- `check_size.py` warns above 2 per file, about a prompt that is not
  complete or asks for no visual result, about a box without what the
  student should see, about changes to try without their check (a choice
  on the page, a closed answer in the notes), and about a box inside graded
  tasks.

## Source of truth: the Google Drive folder (private, never copy into this repo)

The Google Drive folder **الكلية التقنية** → `02-الأقسام-الأكاديمية/01-قسم-تطوير-ألعاب-الموبايل/`
is the **source of truth** for the Mobile Game Development diploma:
study plan, guidance plan, course descriptions, and
`06-خطط-المواد-ومصفوفات-مخرجات-التعلم/` (English syllabi with weekly topics,
ILO–PLO matrix). Use the newest version of each file.

- **Before creating any lesson, read the course syllabus and ILO–PLO matrix
  from Drive** (Google Drive connector). Base the lesson on that week's topics and ILOs.
- If the Drive and this repo disagree, the Drive wins: update `_metadata.yml`,
  `schedule.yml`, `plan.md` or these rules, and tell me.
- Copy only ILO text into `_metadata.yml`; never commit the documents themselves.

## ILOs and PLOs

- ILO codes follow the syllabus: A1, A2 (knowledge), B1, B2 (intellectual),
  C1, C2, C3 (subject skills), D1 (transferable).
- Official ILO text (with PLO numbers) lives in `courses/<slug>/_metadata.yml`
  under `course.ilos`. Lessons list codes only: `ilos: [A1, B1]`.
  An unknown code is a render error.
- Program PLOs: 1 game programming and development; 2 creative development,
  player experience and UI; 3 industry trends, modern technologies and
  professional development; 4 industry management and quality assurance.
- **Lessons are built from ILOs.** Pick the ILOs from the syllabus week, then
  design sections, examples and exercises that build exactly those ILOs.
- PLOs connect to lessons **through** the ILOs. Do not target PLOs directly,
  but choose examples that serve the PLO behind each ILO (PLO 1 → game
  programming and engines; PLO 2 → player experience; PLO 3 → tools and
  industry; PLO 4 → testing, quality, production).

## Students

- Diploma students, first year. They cope with real concepts when the
  text is simple and clear, but English is their second language.
- I explain in Arabic in class; the bilingual glossary supports them.

### Level and language

The students' starting level is very basic. Since 2026-10-30 the lessons
are **as simple as the outcomes allow**: the estimated limit, about 30 %
simpler than the first applied version of the lessons (October 2026), which
was already slightly easier than a first-year bachelor's course. Beyond it,
syllabus topics, the ILO verb or the practical tasks would be lost. The ILOs
and PLOs stay exactly the same: a lesson is easier in *how* it teaches,
never in *what* the ILO asks for. Explain each idea in the simplest way, and
teach only the simplest concepts that still reach every ILO at its Bloom
level and serve the PLO behind it.

- **Scope: only what the outcomes need.** A topic goes into a lesson only if
  the syllabus week names it, an ILO of the week asks for it, or an ILO of a
  later week builds on it (for example handedness, needed by the cross
  product in week 3). Everything else is left out, even when it is useful in
  practice (for example screen ↔ world conversion formulas, the index of a
  tile grid, Blender ↔ Unity conversion, evaluation criteria before the
  evaluation ILO). Spend the time in class on the Do it tasks and questions,
  not on more examples of the same idea: short notes are better than
  repeated ones. **Since 2026-11-08 (the teacher's request) this is strict:**
  before a lecture is written or rewritten, hold each section, term, task
  and question against the syllabus row of its week and its ILOs; what
  serves none of them is cut, even when it is small. A lecture that holds
  only its outcomes fits its 40 or 65 minutes.

### Answers without written English (since 2026-11-08)

The university asks for lessons fully in English, but the students' first
language is Arabic, and almost none of them can write English text well.
So **no question or task asks the student to write English text**: no
"explain", "describe", "why?", "give the reason", "write a sentence (a
paragraph, an e-mail, a prompt) …". The language of a question stays as
simple as the outcomes allow; the thinking stays at the ILO's level.

- **The student answers by** choosing (an option, a group, true or false,
  yes or no), putting cards or steps in order, matching, ticking or
  circling, drawing, or typing a number, a formula, a cell reference, a
  file or folder name, or a word or two of the lesson (about five words at
  most), like Online activity 1 of Digital Skills (folder names, a corrected
  file name, yes or no).
- **A reason is a choice too:** "Which reason is right? A … B … C …", or
  "Which sign tells you?" with a short answer, never "Give the reason".
- **Everywhere:** the page (its checks already work this way), the
  worksheets (a record field takes a value, a name, a word or a tick, never
  "…, because …"), the exercises of the notes, the homework, the online
  tasks and the seminars. (The notes exercises of the lectures rewritten
  on 2026-11-08 still have some "Why …?" items: see
  `plans/smart-screens-status.md`.)
- **A product made in an app is fine** (a file, a formatted document, a
  sheet, a slide): the student types the text that the task gives, short
  labels or names, never their own paragraph.
- **A prompt for an AI assistant is always given ready to copy**
  (`::: {.prompt}`); the student may change one word or one number in it
  (a name, a date, a topic from a list), never write it.
- `check_size.py` warns about essay words ("explain", "describe", "why?",
  "give a reason", "write a sentence …", "in your own words") in homework
  and tasks to submit, and about a worksheet record that asks for a reason
  ("because") or for long text (`lines=3` or more).

#### Multiple choice in graded work (since 2026-11-17)

Most students did not understand what a task asked ("Write its letter",
options in one line: **A** … · **B** …), because of the English. So a
question of the homework or of the Tasks to submit that has options is a
**multiple choice that the student taps**, on the page and in the PDF:

```markdown
::: {.pick}
**a)** Which password is the **strongest**?

- `sami2005`
- `Blue-Lamp-Rain-58`
- `qwerty`
:::
```

- 2–5 options, one per line; the page adds the letters A, B, C … in the
  written order. **No `[x]`**: graded work shows no answer (the solution
  stays in `courses-private`, as letters: "Question 1: C").
- Start the question with a bold label (`**a)**`), never with `a)` alone:
  Pandoc reads that as a list.
- **On the page** each option is a radio button; nothing is marked right
  or wrong. The choice is kept in the student's browser, so "Print tasks"
  › Save as PDF prints it.
- **In the PDF** (`homework_pdf.py`) each question is a radio-button field
  "Question N": the student taps one circle in the downloaded PDF (Files on
  an iPhone, Drive on Android, any PDF app on a computer), saves it and
  uploads it. On paper it is a circle to tick.
- Prefer a multiple choice over typing whenever the answer is a choice (a
  letter, yes or no, which one, which numbers). Keep a text field only for
  a number, a name or a file name that typing practises, and keep the
  product tasks (a file, a screenshot) as they are.
- Each question: one short sentence (A2) with the key words in **bold**,
  the facts in the task (a picture with numbers, a table), and short
  options. The first line of the tasks says "Tap one answer in each
  question."
- `check_size.py` warns about a question that gives its options in the
  text ("**A** … · **B** …", "(A) … (B) …", "Write its letter") and about a
  `{.pick}` with fewer than 2 or more than 5 options or with a marked
  option. `BEFORE_PICKS` lists the homework and online activities written
  before this rule; each one gets its `{.pick}` questions when it is next
  written or rewritten.
- **Match the thinking to the ILO.** For a knowledge ILO (describe, explain;
  K), questions ask students to recognise, describe, classify or explain a
  game example. Calculations appear only where the ILO or a later ILO needs
  them.
- **Numbers:** small, round numbers (1024 × 1024, 100 reads, 10 ms + 6 ms).
  One step per calculation, no calculator needed. No conversion that needs
  a calculator (1024³ and the like) unless an ILO asks for it.
- **Depth:** one idea at a time; the main idea of a section fits in two
  sentences. Leave out details that the ILO and the tasks do not need
  (cache levels, standards, exceptions); one short sentence is enough when
  a student may meet the detail in practice.
- **English (notes):** CEFR A2–B1. Short sentences (about 15 words at most,
  one idea each), the most common words, active voice ("the CPU reads the
  value", not "the value is read"), no idioms. Explain every technical word
  in plain words the first time it appears, then use the same word every
  time.
- **English (page and slides):** A2: even shorter sentences (about 12
  words) and lists.
- Definitions stay precise, but in the same simple English.
- No programming yet: *Programming Fundamentals (1)* (C#) is in semester 2.
  Code in semester-1 courses is a short C# example to read, never a task,
  and every code word is explained.
- Do not teach a game engine's interface (Inspector, GameObject, …): Unity
  has its own course. Engine conventions (axes, handedness, `Vector3`) are fine
  as examples.

## Writing rules (always enforce)

- **Notes:** simple English (A2–B1, see "Level and language"): short
  paragraphs, direct steps. Precise
  definitions (`::: {.callout-important title="Definition 1.2 — …"}`), worked
  examples with numbered steps (`::: {.callout-note title="Example 1.3 — …"}`),
  common mistakes (`::: {.callout-warning title="Common mistake"}`), code
  (`::: {.callout-caution title="In game code"}`), figures with captions and
  `@fig-` references, tables with captions, `::: {.lead}` opening paragraph,
  `::: {.answers}` for the short answers.
- **Page:** the same content, shorter and plainer (A2): one idea per
  sentence, but no baby talk. "Watch out!" boxes for common mistakes.
- **Slides:** short, complete sentences and pictures; no paragraphs. See
  "Slides explain themselves".
- Picture before formula: game situation → figure → definition → example →
  Do it.
- Every rule or formula gets a worked example in the notes.
- Every lesson starts with a bilingual "Key terms" glossary (8–14 terms).
- Facts must be correct and current (conventions of engines, standards,
  numbers). When unsure, leave it out.

## Glossary

- Master list: `shared/glossary.yml` (`key: {en, ar, def}`); `def` is one
  precise textbook sentence.
- Insert with `{{< glossary key1 key2 ... >}}`. A missing key is a render error
  — add the term to `glossary.yml` first, never inline.
- Same English term and same Arabic translation for a concept everywhere.
  Check `glossary.yml` before adding; reuse existing keys. No `: ` inside a
  value (YAML).

## Three outputs per session

Folder: `courses/<slug>/week-WW/`, one folder for each unit, WW = its
syllabus week (see "Units and sessions"). NN in the file names is the number
of the session within its kind. Figures in `week-WW/images/`, simulators and
mini-games in `week-WW/sims/`. Images and simulators move with their session.

| File | Format | Output |
|---|---|---|
| `lesson-NN-book.qmd` | `lesson-typst` | Lesson notes, PDF (the main text) |
| `lesson-NN.qmd` | `lesson-html` | Interactive lesson page |
| `lesson-NN-slides.qmd` | `lesson-pptx` | Slides (.pptx), public summary |
| `seminar-NN-book.qmd`, `seminar-NN.qmd`, `seminar-NN-slides.qmd` | the same | Seminar worksheet, page and slides (Digital Skills: `practice-NN*`) |
| `lesson-NN-sheet.qmd` | `lesson-typst` | Lecture worksheet, PDF (Digital Skills: the main document of the session) |
| `online-NN.qmd` | `lesson-html` | Online activity (Digital Skills) |
| `homework-UU.qmd` (UU = unit) | `lesson-html` | Take-home task page with Print and Download PDF buttons |

- **Download names.** Files students download have meaningful, unique
  names: `math_lecture5.pdf` (notes), `math_lecture5_slides.pptx` (slides),
  `math_seminar2.pdf`, `math_seminar2_slides.pptx`, `math_homework1.pdf`,
  `digital_skills_practice3.pdf`, `digital_skills_online4_tasks.pdf`,
  `digital_skills_lecture6_sheet.pdf` (a lecture worksheet). N is
  the number without a leading zero; the prefix is `course.file-prefix` in
  `_metadata.yml` (`math`, `computing_systems`, `digital_media`,
  `digital_skills`). `download_names.py` (post-render) renames the rendered
  files; `banner.lua` and `{{< schedule >}}` link the same names. Keep the
  source names (`lesson-NN-book.qmd`) as they are.
- Start from `shared/templates/book-template.qmd`, `lesson-template.qmd`,
  `slides-template.qmd`, the three `seminar-*` templates,
  `online-template.qmd` and `homework-template.qmd`.
- Formats, styles and filters live in the Quarto extension `_extensions/lesson/`
  (Quarto requires `_extensions/` at the project root). Change look and
  behaviour there, once, for every course.
- The formats add the course banner (course name, diploma line, lecture
  number, ILOs) automatically from metadata.
- PDF engine: Typst. Main font Noto Sans; Arabic font Noto Naskh Arabic
  (installed in CI from `fonts-noto-core`). Book filter: `book.lua`
  (`.lead`, `.answers`, `.check` results, `.prompt`); callout styles:
  `typst-body.typ`.

## Design

- One design system for all courses; each course has its own colour theme.
  Light look: near-white backgrounds, the course colour only as accents.
  Never a blue theme. Readable dark text everywhere.
- Course colours: `course.accent` / `course.accent2` / `course.theme` in
  `courses/<slug>/_metadata.yml`. Keep `.theme-*` colours in
  `shared/templates/site.scss` and `shared/sims/sim-base.css` the same.
  game-math: green `#2F9E44` / lime `#A9E34B` (`arcade`);
  computing-systems: gold `#A86700` / yellow `#FFD43B` (`circuit`);
  digital-media: grape `#9C36B5` / pink `#F783AC` (`studio`);
  digital-skills: orange `#D9480F` / peach `#FFC078` (`workshop`).
- Web: `_extensions/lesson/lesson.css` + `lesson-script.html`.
  Site theme and fonts: `shared/templates/site.scss`, fonts in `shared/fonts/`.
- PDF: `typst-template.typ` (title band, header, footer, justified text),
  `typst-show.typ`, `typst-body.typ`.
- Slides: `_extensions/lesson/pptx_finish.py` (project post-render) gives every
  `.pptx` the course look. Never style slides by hand in PowerPoint.
- Mark the last two sections of the page: `## Game challenge: … {.challenge}`
  and `## Summary {.summary}`.

## Try it: match the answer

Every "Try it" box on the page is interactive. Do not write static answers.

```markdown
::: {.callout-tip title="Try it 1 · Short title"}
One instruction.

::: {.match extra="wrong answer|another wrong answer"}
First question.
:   its answer

    Why: one sentence, in the words of the lesson.

Second question.
:   its answer

    Why: one sentence.
:::
:::
```

- Each question is followed by its right answer (`:   answer`). The page shows
  every different answer once as a button, in random order.
- **Every question has a reason** (`Why:`, indented under the answer): one
  sentence in the words of the lesson, why the answer is right (or why a
  tempting answer is wrong). The page shows it after the right answer, or
  after two wrong tries together with the right answer. The notes do not
  print it.
- The same answer may fit several questions; say so: "You can use an answer
  more than once." With few different answers, add wrong ones in `extra`.
- Keep answers short. Escape a backslash as `\\`.
- Answers must be fixed (never about what a simulator shows now).
- **Check every "Try it" before you commit:** self-contained (the picture or
  numbers are in the box or the section above), no changing state, exactly one
  right option per question, the words of the lesson, varied questions (no
  near-duplicates), tried in `quarto preview --profile review`.
- **Every fact a question needs is on the page.** If a question uses a fact
  from the notes (an example, a table, a name such as "Alpha" or "the Switch"),
  the page section shows it too, in a bullet or a figure. When notes or pages
  are shortened, check the questions again.
- **The picture is in the activity that asks about it** (the teacher's
  request of 2026-11-10). A question about objects in a picture (asteroids
  A, B and C, the corners of a triangle) has that picture in the same
  activity, best inside its task box, with exactly the names and numbers of
  the questions; never a picture of another lesson, and never only a
  simulator whose state changes. When the activity uses a simulator or a
  mini-game, its first round shows the same objects with the same numbers.
  The templates put the picture inside the task box. `check_size.py`
  compares the points that a seminar activity or a section of a page names
  with their coordinates ("A (4, 5)", "S = (1, 1)") with the labels of its
  pictures (the SVG) and of its game's poster; `BEFORE_PICTURES` lists the
  older sessions where it found points that no picture shows, to be fixed
  when they are next written or rewritten.
- **No question depends on another one.** Repeat the numbers in each question
  ("The same enemy E = (2, 7) and player P = (6, 4) …"); the student may answer
  in any order.
- **The Game challenge box repeats the key facts** of the story in its first
  line (names, coordinates, sizes), so the box can be answered without
  scrolling back. Names in the questions also appear in the game and its
  poster (Alpha and Beta are labelled on the map).
- **Every slide question can be answered from the slides** (the concept slide
  bullets, a table slide, the Game challenge slide or the facts at the top of
  the Try it slide).
- Filter: `_extensions/lesson/match.lua`; behaviour in `lesson-script.html`.

## Interactive slides

Slides are for a conversation with the class.

### Slides explain themselves (most important for slides)

A teacher who did not prepare the lesson, or a student who missed it, must
understand every slide from the slide alone: what it says, what it asks and
what the class does with it. Short is good; unclear is not.

- **Sentences, not fragments.** Every bullet is a short, complete sentence
  with a verb ("Installing copies the game into storage."), not a fragment
  ("install → storage", "APK · IPA", "CPU: logic"). A formula, a menu path
  (Settings → About) or a file name may stand inside a sentence.
- **A question looks like a question.** It is a complete question with a
  question word (What, Which, Why, How, Where, Who, When, Is, Does, Can …)
  and a "?": "Which part of the phone fills up when you install a game?",
  never "installing fills…?" or "a painted forest background". Give the
  numbers and the situation inside the question, even if it gets longer.
- **The answer is on the same slide**, hidden until the teacher clicks
  (`::: {.answer}` cards or `::: {.reveal}` steps). A slide never asks a
  question that a later slide answers.
- **A statement never hides a question.** A slide that tells a story or
  gives facts says so ("The story: …", "The facts: …"), and a slide that asks
  something asks it in a full question. If the questions about a story come
  on the next slide, that slide repeats the facts it needs.
- **Every slide says what to do.** A Do it bullet is a full instruction for
  one student, labelled only "Do it:" (never "together"; each student works
  alone without being told so), for example "**Do it:** Open Task Manager
  (Ctrl + Shift + Esc). How many logical processors does the CPU have?". Every Live demo and Game
  challenge slide has a `task` in its `{{< sim >}}` shortcode: what the
  teacher shows and what the class is asked ("Show: jump with +0 ms, then
  with +220 ms. Ask: why does the jump feel late?").
- **No unsolved work on a slide** (the teacher's request of 2026-11-04): a
  teacher presents and explains every activity from the slide alone.
  - A Do it bullet has its result right under it, in the same column,
    shown on a click: `::: {.reveal}` with one bullet, "**Result:** …" (a
    fixed task: the result and the short reason) or "**Example:** …" (a
    personal task: one good answer, with fixed values, for example "On one
    lab computer: 6 cores and 12 logical processors.").
  - A `task` that asks something has its `answer="…"`, shown under it on a
    click ("Ask: what happens when k is negative?" → answer="The arrow
    turns around.").
  - A seminar's Activity slide gives the problem with fixed facts; its
    Check slide shows one definite result, step by step. A worksheet's
    Experiment slide is answered by its Check slide.
  - A task that cannot be shown solved on a slide is cut from the slide,
    or replaced by a worked example.
- **Examples state their question** before the steps ("How long does the
  level load on each phone?"); each step is a short sentence that ends with
  the result.
- **Summary lines are sentences** (5–6), one per main idea.
- **Titles fit on one line** (44 characters at most, with the "Try it N"
  label); a second line runs into the text below.
- **Nothing overlaps.** Longer sentences need care: at most four sentences
  and the Do it bullet on a concept slide, 2–3 questions on a Try it slide
  (the answer cards take the lower part of the slide), 3–4 steps in an
  Example. Look at every slide, with all answers shown, before a PR.
- `check_size.py` warns about fragments of one to three words, bullets with
  " · " between keywords, questions without a question word or "?", "…",
  Try it slides without an answer on the slide, Examples without a
  question, simulator slides without a `task`, a Do it bullet without its
  result, a `task` question without its `answer=`, and group work ("Do it
  together", "with a classmate").

### Slide types

- **One "Try it" slide per section**: `## Try it N · short title`, **2–3**
  questions chosen from the page's set, then the answers in `::: {.answer}`.
  Two short sections may share one slide (`## Try it 3–4 · …`).
- **No "Think" slides** (a question before the idea): in class, a question
  without a visible answer leaves the class waiting for one. Every question
  is on a Try it slide or in an Example, with its answer.
- **Key worked examples only** (about one per section in 90 min, fewer in
  60 min): `## Example · short title`, 3–4 steps in `::: {.reveal}`. Common
  mistakes go in a bullet of the concept slide, not on their own slide.
- **Pictures:** every concept slide has a figure. A picture together with
  text must be in columns, or the slide is split in two:
  `:::: {.columns}` / `::: {.column width="50%"}` text / `::: {.column width="50%"}` picture.
  Text in a column with a picture is lost: keep them in separate columns.
  At most four sentences and the Do it bullet with its result; `pptx_finish.py`
  makes long text smaller, but a smaller font is not a reason to write more.
  A table slide has no other text (put a short note in the title).
  Never put `.answer` inside columns; the only `.reveal` inside a column is
  the result of its Do it bullet (one bullet, at the end of the text column).
- One "Live demo · …" slide per simulator or mini-game (same `{{< sim >}}`
  shortcode with a `task`: the task line above the recording of the game
  being played, its `answer` on a click, and a large QR code).
- Game challenge: one slide with the game itself (its recording + QR code,
  `{{< sim … kind="game" task="…" >}}`; the task gives the story in one
  sentence and says what to do), then one "Try it" slide (harder, 2–3
  questions) whose first lines give the key facts of the story in full
  sentences. A story without a game gets one story slide in full sentences
  (columns: text and a picture) that ends with the task.
- Filter: `_extensions/lesson/slides.lua`. Look and animations: `pptx_finish.py`.
  Check a deck in PowerPoint's Slide Show before class.

## Slides for students

- `slides-public: true` in `_quarto.yml` shows a "Lecture slides" button on each
  lesson and a "Slides" link on the course page. Slides are a summary, not
  study material. Set it to `false` to keep slides teacher-only.
- Since 2026-11-08 the teacher teaches from the page on the smart screen,
  but **every deck stays on the site** (the teacher's decision): a reference
  for revision, for a student who missed the lecture and for a teacher who
  prefers slides. Never delete a deck because the page is taught instead.

## Simulators

- **A recording on every slide with a QR code.** Every simulator and
  mini-game that appears on a slide has a short GIF of it being played,
  `sims/<name>.gif` next to `sims/<name>.html`; the slides show it next to the
  QR code instead of the poster (`recording="sims/x.gif"` chooses another
  one). Make it with `shared/sims/recordings/`: a scenario that plays the game
  (`scenarios/<name>.js`), one line in `record-all.sh`, then
  `sh shared/sims/recordings/record-all.sh <name>`. Keep it 7–11 s and under
  about 500 KB. `check_size.py` warns when a slide's simulator has no
  recording. Record again when the simulator changes.
- **Robust game loops.** `requestAnimationFrame` first, then draw inside
  `try/catch`, so one failed frame never stops the game. Use one clock:
  `performance.now()` for the start of an animation and for the frame time.
  In a lesson page the browser can give `requestAnimationFrame` a time many
  seconds behind `performance.now()`, so `sim-base.js` (loaded before the
  simulator's own script) passes `performance.now()` to every frame. Still
  clamp times (`Math.max(0, now − start)`). Never decide a result
  only while drawing (a hidden tab draws nothing): use a timer as well. Never
  ignore a click silently: a button that cannot act now says why.
- Plain HTML + JavaScript. No paid services, no external APIs, nothing loaded
  from the internet. Third-party libraries are copied into `shared/sims/vendor/`
  with their license (three.js r170, MIT). Must work on a phone (pointer
  events, narrow screens). Sound only with Web Audio, after a tap.
- 3D: `shared/sims/viewer3d.js`. Lesson-specific: `courses/<slug>/week-NN/sims/<name>.html`.
  Reusable: `shared/sims/<name>.html`.
- Link `shared/sims/sim-base.css`, load `shared/sims/sim-base.js` (relative
  paths), and put the course theme class on `<body>`.
- Every simulator needs a poster `<name>.png` (keep the `.svg` next to it).
- Embed with `{{< sim … >}}` (see Mini-games). HTML → live iframe; PDF →
  poster + QR; PPTX → poster + large QR. Never hand-write this per format.
- Per-viewer state (a best score, a self-check) may use `localStorage`,
  always inside `try/catch`.

## Course pages and the schedule

- `courses/<slug>/schedule.yml` lists every week in teaching order: units
  and practice weeks (see "Units and sessions"); no exams. The course page
  shows it with `{{< schedule >}}`: one card per unit ("Unit 3") with its
  homework, and one dashed card per practice week ("Practice week", tagged
  Flexible). Each session is labelled "Lecture N", "Seminar N", "Practice N"
  or "Online activity N"; a session whose `.qmd` exists and is not a draft
  is bright, with links (page, PDF, slides); the others are faded ("Coming
  soon").
- Titles in `schedule.yml` follow the syllabus weekly table. Change a title
  there, and in the lesson's front matter, together.

## Build number and fresh pages

- `_extensions/lesson/build_stamp.py` (post-render, last) writes
  `version.json`, adds `?v=<build>` to every local link and file, and puts a
  small "Build N · date · commit" line at the bottom of every page. In CI the
  build number is the GitHub Actions run number.
- Every page checks `version.json` (never cached) when it opens and when the
  tab becomes visible again; if a newer build is online, it reloads once with
  the new build in its address. Students therefore never study an old page.

## Site identity

- Title: **Mohanad Hamed — Courses**.
- Subtitle: *Lecturer, Mobile Game Development and Design — Technical College, Al-Israa University*.
- Every lesson page shows its course name and the diploma/university line.
- `about.qmd` ends with one small muted credit line (`.credit-note`). Keep it
  exactly as it is. Never add a similar line anywhere else.
- No tool or assistant names anywhere: not in pages, source code, comments,
  file names or commit messages. The credit line on the About page is the only exception.

## Homework (take-home assignments)

Homework **tasks are public**, like the lessons (common practice: MIT
OpenCourseWare, Stanford and Harvard CS50 publish their problem sets). Students
can prepare, and the homework is take-home anyway. **Solutions, model answers
and marking notes stay private**, never in this repo: they go in the private
repo `courses-private` (folder `../courses-private`, next to this one), with
the same paths: `courses/<slug>/week-WW/homework-UU-solutions.md`. Change a
homework and its solution together.

- **One homework per unit** (not in a blended course: there the online
  activity takes its place): homework U belongs to unit U
  (`courses/<slug>/week-WW/homework-UU.qmd`), from
  `shared/templates/homework-template.qmd`. None in a practice week;
  computing-systems and digital-media: the project in the practice weeks
  (syllabus).
- Built from the ILOs of the lecture of its unit (`ilos:`): practise exactly
  what it taught, in the same words, never a seminar or a practice session.
  No new content.
- **No task needs AI** (see "Tasks with AI"): the page says "No task needs
  AI." A homework may end with an optional Task with AI, not graded
  (`## Optional · Task with AI {.extra}`, hidden on paper). The
  homework stays light: students who finish it quickly do it.
- Size: **1–2 short, simple tasks, about 10 minutes, never more than 15**,
  in all courses.
  Shorter is better: never make a homework longer than it is. A
  student who has read the notes or gone through the interactive page must be
  able to answer at once; no research, no long calculations. Short homework that students finish is better than long homework
  they skip. I may make it longer later in the course, if the students do it well;
  then I will change this rule.
- **Short, objective answers** (see "Answers without written English"): a
  number, a name, a word or two, yes or no, a tick, an order, a drawing;
  never a sentence to write in English.
- **No marks or grades on the page** (the teacher's request of
  2026-11-08): no marks in the headings, no total, no `marks:` in the front
  matter. The e-learning platform keeps the grades; a marking rule may
  stay in the private solution.
- At least one task in a real game situation (the PLO behind the ILO).
- Written answers only (semester 1: no programming). Code may be read, never written.
- **Fixed numbers only** ("3 steps up", "(8, 4)"): no variables like *n* in a
  task. Classes are small, so copying is not a risk now.
- **Change the numbers and situations every semester.** Old versions stay in
  the git history, and old answers go around.
- `due:` names a lecture ("before lecture 3": the lecture of the next unit;
  the last one "one week after lecture 12"), never a week or a date, so
  the page works every semester and after any delay. Exact dates go on the
  e-learning platform.
- Submission: the university e-learning platform (syllabus). The page says how.
- Release: homework is published together with its unit, when the
  PR is merged (see "Release: no drafts"). Earlier homework stays online.
- No answers on the page: no `.match` boxes, no "Check your answers".
- **A web page that prints well.** Homework belongs to a unit, not to one
  lesson, so it is never in a lesson PDF. The page has "⬇ Download PDF to
  fill in" and "🖨 Print homework" buttons. The PDF is the printed page
  itself: `_extensions/lesson/homework_pdf.py` (post-render) prints each
  homework page with headless Chrome, so the download and the printout are
  the same one A4 page. Only `format: lesson-html`; no Typst version.
- **The PDF is a form to fill in** (the teacher's request of 2026-11-08:
  students tried to type in the PDF instead of printing it). Every
  `{{< answer-space lines=N >}}` and the Name and Student number line
  become text fields (multiline from two lines) in a thin blue frame, so
  the printed lines stay visible; a chip on paper says "Type in the blue
  boxes, save, upload".
  How: on paper each answer space holds an empty link to
  `https://answer.field/N`, Chrome prints it as a link rectangle, and
  `homework_pdf.py` turns each rectangle into a field with **pypdf**
  (installed in CI; without it the PDFs are made without fields). A box for
  a drawing (`box=`) stays a box. The same holds for the tasks PDF of an
  online activity. A multiple choice (`{.pick}`, see "Multiple choice in
  graded work") prints a circle for each option with a link to
  `https://answer.field/pick-N?opt=A`; the circles of one question become
  one radio-button field, and the chip says "Tap one circle in each
  question (or type in a blue box), save, upload".
- **Answer space:** after every question, add space to write the answer:
  `{{< answer-space lines=2 >}}` (dotted lines; as many as a good answer needs)
  or `{{< answer-space box=6 >}}` (an empty box, height in cm, for a drawing).
  They appear only on paper, with a Name / Student number line at the top.
- **One A4 page:** the printed page must fit on one page.
  "How to submit" is one short line; the print layout is tight.
  If it does not fit, cut a question or use fewer lines, never a smaller font.
- The course page lists released homework in its unit card (number, due).
- Check every task like a "Try it": self-contained, one clear answer
  (or a clear marking rule), no changing state, tried before release.

## The course package (for the dean, every semester)

The college asks every semester for the complete materials of each course,
organised by the official weekly plan of its syllabus.

- The weekly table of each syllabus is copied **word for word** into
  `courses-private/courses/<slug>/syllabus-weeks.yml` (private; this repo
  keeps only titles and ILO codes).
- After a full `quarto render`, `python3 tools/course_package.py` writes
  `_package/<slug>/` (not in git): one folder per syllabus week with its
  PDFs, slides, homework and the addresses of its pages, and `index.html` /
  `index.pdf`: the syllabus table exactly as approved, with one added
  **Materials** column (Lecture 8, Seminar 8, Practice 1 (flexible),
  Online activity 5, Homework 5). A merged unit is listed in every row it
  covers; the practice weeks fill the rows of the case studies, revisions
  and presentations.
- The script checks that every teaching row has its material and that every
  session belongs to exactly one row. Fix every problem before sending it.

## The e-learning platform (Moodle)

Every course has one section for each calendar week on the university
platform, in the university template. The section text is in **Arabic**
(the platform is in Arabic); the linked pages and files stay in English.

- The texts are private, in `courses-private/moodle/<slug>-weeks.md`:
  for each week the section text and its links (the interactive pages,
  PDFs, worksheets and slides of the week's sessions), built by
  `moodle/tools/build.py` from `moodle/tools/content_<slug>.py`. Every
  link must answer 200 on the live site.
- **Face-to-face courses** (Game Math, Computing Systems, Digital Media)
  are not monitored on the platform, so all 15 weeks are written in advance
  and students know what comes: week 1 is an introduction without links,
  week N + 1 holds unit N, and the practice weeks fill the rest. A poster
  of the course (`moodle/posters/`) takes the place of the welcome video.
- **Digital Skills** is blended and monitored: see its `NOTES.md` ("On the
  e-learning platform").
- In an Arabic line, write a range of numbers as "من 1 إلى 7", not "1–7":
  a dash range is drawn right to left and is easy to misread.

## Public repo — never commit

Assignment solutions and marking notes, exam questions, question banks, grades,
student data, official internal university documents (also the syllabus
tables of the course package). Those live elsewhere, privately. Homework *tasks* are public (see "Homework").
Nothing unfinished goes to `main`: the PR review is the check (see "Release:
no drafts").

## Way of working

- **The newest rules are the standard** (the teacher's decision of
  2026-11-08). Whenever lessons are written or rewritten, in any course,
  they follow the newest version of this file and of `check_size.py`, not
  the model of an older lesson. Leaving out the sessions already taught
  (`HOME_PAGES`, `FROZEN`) holds for this semester only: at the start of
  the next semester every lecture of every course is rewritten with the
  newest rules.
- **A fix for one session is a rule for all of them** (the teacher's
  request of 2026-11-10). The teacher asks for an improvement in one
  session, often the one about to be taught, because there was no time to
  look at more; but the improvement is meant for every session. So make it
  in that session and, in the same PR, write it into the pipeline: the rule
  in this file (or in the course `NOTES.md`), the templates in
  `shared/templates/`, and a check in `check_size.py` or `check_figures.py`
  where a script can see it. Do not rewrite the other sessions now (it
  costs time and the usage limits): they follow the rule when they are next
  written or rewritten (the bullet above), whether the teacher asks for one
  session, a few, or all of them. When a new check finds older sessions
  that break the rule, list them in the check (like `BEFORE_SCREENS` and
  `BEFORE_PICTURES`) and name them in the PR, so the teacher can choose to
  fix one sooner.
- Build one unit at a time. Never generate all lessons up front.
- Phase 1: `schedule.yml` + `plan.md` per course (the units of the 16-week
  syllabus → sessions → ILOs), approved by me first.
- Phase 2: **a typical work session = the next unit of each course**, each
  session with all its outputs, plus its homework. Start by reading that
  week in the Drive syllabus.
- I review every lesson in its PR before I merge it; merging is the release.
  Ask before big structural decisions.

### Release: no drafts

New lectures, online activities and homework are written **without**
`draft: true` and are published when I merge their PR. The course page then
shows them at once (homework in its unit), so students can study
ahead. Use `draft: true` only when I ask for it for one file; the templates
do not add it. The draft mechanism still works (a draft lecture is faded,
"Coming soon", and `--profile review` shows it).
- After each week I write `courses/<slug>/retro/week-NN.md`. Turn general lessons
  learned into rules here; course-specific ones into the course `NOTES.md`.
- Semesters: improve lessons in place, never copy a course. Tag each finished
  semester (e.g. `git tag 2026-fall`).

### Frozen sessions (kept as sent; rewritten next semester)

When a rule changes in the middle of a semester, every session is rewritten
with it, except the ones the teacher names because the students already
work on them (a page and a tasks PDF that were sent): changing them now would
confuse the students. Those sessions are **frozen**:

- They keep their files as they are (page, notes, worksheet, slides, tasks
  PDF, platform text), with the older rules. The extension still renders
  them (a closed `{.check}` still works on a frozen page).
- `check_size.py` lists them in `FROZEN` and does not check them against
  the newest rules.
- **At the start of the next semester** (or when the teacher asks for all
  lessons to follow the newest rules): rewrite every frozen session with the
  rules of this file, run `check_size.py`, then empty `FROZEN`.

Frozen in fall 2026-2027: Digital Skills **Lecture 1** (`week-01/lesson-01*`)
and **Online activity 1** (`week-01/online-01.qmd`, its tasks PDF and its
platform week), sent to the students before the page checked every task
(2026-11-04). When you rewrite them: give every step of
`week-01/lesson-01-sheet.qmd` its page check, change its "Check:" line and
the page's "What you type …" line like the other lectures, and point the
lecture and its slides to the new figure `week-02/images/worksheet-steps.png`
(it says "on the page: it answers at once"). Then the new figure can take
the place of the old one in `week-01/images/` (delete the copy in week 2),
with every lecture pointing to week 1 again.

Also frozen: the **homework of the units taught before 2026-11-08** (Game
Math Homework 1–2, Computing Systems Homework 1–3, Digital Media Homework
1–2). They were given with written answers ("Why?", "Give the reason"),
before the rule "Answers without written English"; only their marks were
taken off. Rewrite them with short answers next semester.

## Git

- Commit locally as me: author and committer come from my git config
  (`Mohanad Hamed <mohanad_subhi@yahoo.com>`). Never pass `--author`, never set
  another `user.name`/`user.email`.
- Commit messages describe the change only. No tool names, no co-author
  trailers, no "generated by" lines.
- Every commit is signed with my SSH key (global git config:
  `gpg.format ssh`, `commit.gpgsign true`), so GitHub shows it as **Verified**.
  Never pass `--no-gpg-sign`.
- Check with `git log -1 --format='%an <%ae> / %cn <%ce> / sig %G?'` after
  committing. `sig G` means a good signature.
- Never commit or push to `main`. Put every change on a feature branch
  (for example `week-02-lessons`), commit there, push the branch and open a
  pull request into `main`. I review and merge the PR myself.
- PR title and description follow the commit message rules (no tool names,
  no "generated by" lines).

## Build

- Local: `quarto preview` (HTML) or `quarto render` (all outputs → `_site/`).
- Review a PR before merging it: check out the PR branch, run
  `quarto render` once (the preview alone does not build the PDFs), then
  `quarto preview`. Add `--profile review` to both only if a file has
  `draft: true` (`_quarto-review.yml` shows drafts).
- CI: `.github/workflows/publish.yml` renders on push to `main` and deploys to Pages.
- Quarto version is pinned in the workflow; keep local Quarto the same.

## Lessons learned

- 2026-11-24 (teacher's request, Digital Skills Online activity 4): the
  teacher prepares every online activity as a screen video in Arabic that
  goes through the page and solves it. Online activity 4 had 17 pages, a
  CV and a cover letter that neither the course plan nor the programme
  plan asks for (students in their first semester), AI that every student
  had to use, and tasks with much text and files to make on tutudocs.com.
  Online activities 4–12 are now **light**: a few points and one simulator
  per Step (Word Lab got a table of contents, a header and page numbers,
  and Save as PDF), AI only shown on a simulator, and tasks that are only
  questions in the tasks PDF, tapped or typed in one word or number; the
  course project ends with one file (the project slides, Online activity
  12). The face-to-face lectures did not change. The same day a print bug
  of the pages shown like slides was found: a section of half a screen
  pushed every tasks PDF onto a second, empty sheet; the sizes of the
  paged view are now for the screen only.

- 2026-11-17 (teacher's request, Digital Skills Online activity 3): most
  students did not understand the tasks to submit because of the English:
  "Write its letter", and options in one line (**A** … · **B** …). The
  questions are now multiple choice that the student taps (`{.pick}`): a
  radio button on the page and a radio-button field in the tasks PDF, so
  the student writes nothing. The rule ("Multiple choice in graded work")
  is in the templates and in `check_size.py`, which lists the 20 older
  homework and online activities with options in the text in
  `BEFORE_PICKS`, to be changed when they are next written or rewritten.

- 2026-11-10 (teacher's requests, later the same day): Online activity 2
  of Digital Skills is done alone at home, and most of its steps are on the
  phone (a reminder in the calendar, a page scanned into a PDF), but the
  page gave them as text with one generic figure. Its Steps now show the
  screens of the apps, one drawn picture per step with numbered orange
  circles, in a tab for Android and one for iPhone (Google Calendar and
  Calendar, Google Drive and Files), drawn after the official help pages
  and the iOS Simulator with `tools/phone_screens.py`. Every online
  activity gets such screens when it is next written or rewritten (rule
  "Screens of every app step"). The teacher also said how every request
  works: a fix asked for one session is meant for all of them; it goes into
  the pipeline at once, and into the other sessions when they are rewritten
  (rule "A fix for one session is a rule for all of them"). The rule of the
  morning (the picture is in the activity that asks about it) went into the
  seminar templates and into `check_size.py`, which found seven places in
  five Game Math sessions to fix when they are rewritten. Task 1 of the
  same activity asked to name a screenshot, which an iPhone cannot do in
  Photos; it now asks for the screenshot only (rule "A task asks only for
  what the device can do").

- 2026-11-10 (teacher's review of Game Math Seminar 3): Activity 1 asked
  about four asteroids (A to D) that no picture showed: the figure of the
  activity showed other enemies, and round 1 of its game had three other
  asteroids. Now the picture of an activity shows exactly the objects and
  numbers of its questions, inside the activity, and the game's first round
  is the same (rule under "Try it"). In the same review, the teacher found
  the end of Lecture 3 too hard: the parts of a vector along and across a
  direction and the wall slide. The syllabus row names projection, so "how
  far along" stays as one number; the vector split and the slide, which no
  syllabus row or ILO names, became one easier number: how far to the side,
  the 2D cross product with a unit vector.

<!-- Add general rules from weekly retros here, newest first. -->

- 2026-11-08 (teacher's request, the same evening): students tried to type
  their answers in the tasks PDF of an online activity, which they cannot
  edit. The homework and tasks PDFs are now forms: every answer line and the
  Name and Student number line are text fields (`homework_pdf.py`, pypdf).
  Rules above ("Homework", "Blended courses").

- 2026-11-08 (teacher's request, later the same day): the students' first
  language is Arabic and few can write English, but the lessons must be in
  English. No question or task asks for English text any more: answers are
  choices, orders, numbers, names or a few words, in every course and every
  output. Homework and online activities show no marks or grades. Lectures
  hold only what the syllabus week and its ILOs ask for. In Digital Skills
  AI is a quarter to a third of a session, never most of it, and the
  students never write a prompt; Unit 2 practises everyday skills on the
  phone too. The teacher chooses for each experiment between the simulator
  on the page and the real app on the laptop (HDMI). The newest rules are
  the standard for every rewrite; leaving out the taught sessions holds for
  this semester only. Rules above ("Answers without written English",
  "Level and language", "Homework", "Tasks with AI", "Lecture worksheets",
  "Way of working", "Frozen sessions").

- 2026-11-08 (teacher's request, smart screens): the classrooms have smart
  screens (a whiteboard with a browser), so the teacher now teaches from the
  interactive page instead of the slides: the class sees every check, every
  simulator and every AI answer at once. The pages were made for home study
  and were longer than a lecture. Every lecture page that was not taught
  yet (Game Math from Lecture 3, Computing Systems from Lecture 4, Digital
  Media from Lecture 3, Digital Skills from Lecture 2) is now sized for
  class: about 40 minutes of a 60-min lecture and about 65 of a 90-min
  lecture, estimated by `check_size.py`, with one Try it of 2–3 questions
  per section and one challenge box; the rest of the lecture is for
  questions and delays. The notes keep everything for home, and every deck
  stays on the site as a reference. Digital Skills, whose computer labs are
  not ready, now works in both cases: the worksheet has Part A in the app
  (the lab) and Part B on a simulator, the teacher does every experiment on
  the page without a lab, and every AI step has a prompt to run in another
  tab, joined to a Word, Excel or PowerPoint task. Its online activities
  teach every task in their Steps with a model, and their tasks are simpler.
  Rules above ("The page is taught in class", "Lecture worksheets", "Tasks
  with AI", "Blended courses").

- 2026-11-04 (teacher's request): the interactive pages asked students to
  do a task and then open a closed "Check your result" to compare, like a
  paper self-test. Students expect a page that they solve by tapping,
  putting cards in order or using a simulator, and that answers at once.
  Every task on a page now ends with an interactive check (choice, order,
  sort, fill) that marks the answer at once and says why a wrong answer is
  wrong; personal tasks give fixed example values on the page. The notes and
  worksheets (PDF) keep their self-test. On the slides every Do it bullet
  shows its result on a click, and every simulator question its answer.
  Digital Skills Lecture 1 and Online activity 1 were already with the
  students, so they are frozen until next semester. Rules above ("The page
  checks every task", "No unsolved work on a slide", "Frozen sessions").

- 2026-10-17: the first week 1 `game-math` lessons were too short for 90 min
  (12–21 "Try it" questions, fewer than the 60-min lessons). Size by the
  number of questions and worked examples, not only by the number of ideas.
  The size table and `check_size.py` now enforce this.
- 2026-10-17: group work and physical class activities are not always
  possible. Every lesson (both courses) ends with a "Game challenge" that each
  student does alone on the page and slides, instead of a class activity.
- 2026-10-19 (after teaching week 1): the lessons were too simple and
  repeated the same idea (2D/3D coordinates asked again and again), which
  bored teacher and students. New model: the PDF is a textbook-style chapter
  written first, the page and the slides are derived from it; one section and
  one question set per concept; figures and illustrations everywhere,
  including the slides; mini-games for concepts tied to game events. Rules
  above ("The lesson model"). The size table changed accordingly.
- 2026-10-19: a slide with a picture and text outside columns is split into
  two slides by the PPTX writer. Use columns.
- 2026-10-19: the decks were too long for the lecture once the teacher's
  Arabic explanation is counted. Slides are now the class part only (12–16
  for 60 min, 22–28 for 90 min, 2–3 questions per "Try it" slide); the notes
  and the page keep everything for home study.
- 2026-10-19: group activities are rarely done (few students, no time) and
  only look good on paper. Team work stays only where the official outcomes
  require it: one team-activity box in the notes (PDF) of one or two lessons
  per course, with an individual alternative (see each course's `plan.md`).
- 2026-10-19: the week 1 lessons followed a bachelor's model (textbook
  chapter, formal definitions first, recognition questions). The program is
  an applied diploma: lessons are now "applied first" (situation → concept →
  task, one Do it task per section, a theory budget), always within the
  official ILOs and PLOs. Rules above ("Applied first"). Tried first on one
  model lesson before it is applied to all courses.
- 2026-10-19 (model lesson review): the model was right in approach but a
  little too hard, and its English too formal. The level is now slightly
  easier (small numbers, fewer details) and the English simple (B1 in the
  notes, A2–B1 on the page and slides), with the same ILOs and PLOs. Rules
  above ("Level and language").
- 2026-10-19: the made-up game of each case study is now playable: a
  mini-game of its core part in the page's Game challenge, with its QR code
  in the notes and on the Game challenge slide (rule "The game of the
  lesson").
- 2026-10-20: the slides now show a GIF recording of each game or simulator
  being played next to its QR code, so the whole class sees the
  demonstration (rule "A recording on every slide with a QR code").
- 2026-10-20 (after release): Comet Courier sometimes did not animate (a
  negative frame index stopped its draw loop), and some questions used facts
  that the shortened pages no longer showed (Alpha and Beta, the console
  example, typical file sizes). Rules added under "Try it" and "Simulators".
- 2026-10-21: the site counts lectures, not weeks. Absences and delays move
  the courses differently, so a week number confused students and teacher.
  Lectures are numbered without gaps, homework follows every two lectures
  (due "before lecture 2k+1"), and exams are not on the site. Rules above
  ("Lectures, not weeks").
- 2026-10-21 (teacher review of the slides): some slides were keyword
  fragments that hid a question (the Game challenge story of computing
  systems lesson 2 looked like questions whose answers were on the next
  slide), and the "Do it together" bullets suggested group work. All slides
  were rewritten: complete sentences, complete questions with a question
  word and "?", the answer on the same slide, a `task` line on every
  simulator slide, Do it tasks for each student alone. The "Think" slides
  were removed (a question with no visible answer), and the slides stay
  short, so the lecture takes no longer: at most four short sentences on a
  concept slide. Rules above ("Slides explain themselves"); `check_size.py`
  checks them.
- 2026-10-19 (level check): the students' level is very basic. The most the
  lessons can be simplified without losing the ILOs and PLOs was estimated at
  about 30 %; the lessons are now about 20 % simpler, and topics that no
  syllabus week or ILO asks for are left out (rule "Scope: only what the
  outcomes need"). The notes no longer have a minimum word count: short
  notes are better than a second example of the same idea (see "No
  repetition"); only the maximum stays.
- 2026-10-23: Digital Skills became a blended course built on the
  university description *Smart Digital Skills* (Office and AI, at least a
  quarter AI). New page type: the online activity (rules above, "Blended
  courses"), which replaces the homework there. The teacher asked for as
  many simulators as possible, so a 60-min lesson may now have up to four.
- 2026-10-23: no drafts. Lectures and homework are published when their PR is
  merged; the PR review is the check before release. Homework no longer waits
  until its second lecture is taught (rule "Release: no drafts").
- 2026-10-24 (teacher review): most mini-games did not work inside the
  lesson page, only with "Open full screen". In an embedded (lazy) iframe,
  Chrome gave the game loop a frame time about 17 s behind
  `performance.now()`, so animations that started at a click stood still.
  `sim-base.js` now gives every frame `performance.now()`, stops Space and
  the arrow keys from scrolling the page, and keeps `focus()` from scrolling
  the page; on a phone, a simulator takes the whole width of the screen.
  Test every new simulator inside the page, not only on its own.
- 2026-10-28 (plan `plans/restructure-19-lectures.md`): semesters lose two
  or three weeks plus holidays, the students are weaker than expected, and
  the dean checks the materials against the 15-week syllabus. The courses
  are now organised in units (one per syllabus week) with about 19 core
  sessions and flexible seminars or practice sessions; the interactive page
  answers every question and task (`Why:`, `.check`), while the PDF stays a
  self-test; content beyond the ILOs was cut and second applications moved
  to the seminars. Students have AI assistants, so some tasks are now set at
  a higher level and done with AI, with a check step (not "explain it to
  me" prompts, which every student can do alone). Rules above ("Units and
  sessions", "The page teaches, the notes test", "What a seminar looks
  like", "Tasks with AI", "The course package").
- 2026-10-30 (teacher review of the first seminars): the seminars were too
  long for the class. Most students cannot solve a seminar problem alone, so
  the teacher explains almost every problem, and that takes time. A seminar
  is now two short problems (three at most) that together use every concept
  of the lecture it practises, planned for about 40 of 60 minutes (60 of 90),
  with no separate Game challenge or case study; a Task with AI is an
  optional "At home" part. The lessons are now as simple as the outcomes
  allow (the estimated limit, about 30 % simpler than October 2026), with
  A2–B1 English in the notes and A2 on the pages and slides. Rules above
  ("What a seminar looks like", "Level and language").
- 2026-10-31 (Digital Skills, lecture worksheets): the course is fully
  practical, so every lecture is now built around a worksheet, like the
  manual of a lab experiment: 3–4 experiments (one per section), numbered
  steps done on the computer (a real app, a simulator or both), a place to
  record the result of every step, start files with the same data for
  every student, and a table of results that the teacher checks in class.
  The page shows the same experiments with a check after every step; the
  notes became a short reference; the slides demonstrate the worksheet.
  Rules above ("Lecture worksheets").
- 2026-10-31 (teacher's review of the order, plan v3): the seminars were
  scattered (Game Math went Lecture 1, Seminar 1, Lectures 2–7, then a
  seminar), and the 15 units mixed core and flexible sessions. Now every
  week is one lecture and one seminar that practises it (Game Math, Computing
  Systems, Digital Media) or one lab lecture and one online activity
  (Digital Skills, fully practical, no seminars). Each course has 10–12 core
  weeks (units) and practice weeks without new content that fill the
  15-week plan of the platform and are dropped first when weeks are lost.
  Game Math merged the two lectures of four syllabus weeks; Computing
  Systems and Digital Media merged one pair each; Digital Skills turned the
  PivotTable practice into Lecture 10. Rules above ("Units and sessions",
  "Mapping the syllabus week", "What a seminar looks like", "Blended
  courses", "Homework", "Course pages and the schedule").
- 2026-10-31 (teacher's review of the AI boxes): the "Task with AI" boxes
  gave an incomplete prompt for the student to complete, which is not right
  for basic students, many of whom have never learned with AI. In Game
  Math, Computing Systems and Digital Media no ILO asks for AI, so every box
  is now an extra for the curious: a complete prompt that asks for a
  picture, a diagram or a table, what the student should see, and two or
  three changes to try, each with a closed answer. The teacher then decided
  that AI is always an optional extra, also in homework: no graded task
  needs AI. Rules above ("Tasks with AI", "Homework").

