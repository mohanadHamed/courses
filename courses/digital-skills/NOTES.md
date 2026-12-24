# Digital Skills (01101154) — course notes

Course-specific rules only. Global rules are in the root `AUTHORING.md`.

## Audience: every diploma student, not only technology students

This course is taught to the diploma students of the whole Technical
College. Most of them do not study technology (for example supply
management, medical sterilization, facility assessment). So this course is
**simpler than every other course**, and its examples are **general**.

- **Examples everyone knows:** daily life (a phone, a message, a photo, an
  online form, a bill), study (homework, the e-learning platform, a class
  report) and common jobs (an office, a shop, a bank, a school). Never the
  games industry, and never one specialization (no supply chains, no
  hospitals as the main setting). Made-up workplaces are ordinary ones
  (Sunrise Company, a small office).
- **English: A2** in the notes, the page and the slides. Sentences of about
  12 words at most, one idea each; the 1000 most common English words where
  possible; no idioms, no passive voice. Every computer word is explained in
  plain words the first time (an "app" is a program on a phone).
- **Less theory than the other courses:** one short definition per section
  at most, one worked example per section, small steps. Leave out names,
  dates and numbers that no task needs.
- **Notes:** at most about 2 000 words without exercises; exercises are short
  and answered in one line. With the worksheet they are a short reference.
- **Lab tasks and experiments** use only the lab computer, a browser and the
  student's own phone, with steps written as a numbered list.
- The ILOs and the lecture titles follow the course syllabus **v4**
  (2026-11-14): the official course description of the study plan
  (digital skills and the labour market, devices and technologies, digital
  content, data analysis, databases, a digital service, website design,
  e-marketing) merged with *Smart Digital Skills* (01101151: Microsoft
  Office and AI tools). Ask the teacher before a syllabus title is changed.
- **As easy as possible** (the teacher's request of 2026-11-13): the
  students come from every diploma, most with no IT background and weak
  computer skills, and their English is very weak. Each ILO is covered at
  its minimum; every text is very short; no task asks for English writing
  (no e-mail, no text of their own): the student chooses, matches, orders,
  sorts, or types a letter, a number or a given text. Graded online tasks
  give all the facts (the four project services) and ask for letters,
  numbers, links, files or screenshots.

## Timing and textbook: a blended course

- 2 credit hours, **fully practical** (the study plan: 2 hours in the
  computer lab) and **blended**: every week has one face-to-face lab session
  (60 min) and one online activity (asynchronous, about 60 min of work, on
  the university e-learning platform: an interactive lesson with
  simulators, or a video, and practical tasks to submit). No seminars.
  `course.blended: true` in `_metadata.yml`; `schedule.yml` has 12 weeks
  (plan v5): 11 units (core: Lecture N and its online activity) and 1
  practice week (flexible: Practice 1 and Online activity 7, the review of
  row 8; no new ideas). Online activities are numbered 1–12 in teaching
  order.
- **Face-to-face lecture: two cases, one lesson** (since 2026-11-08;
  AUTHORING.md, "The page is taught in class" and "Lecture worksheets").
  The computer labs of the college are not ready yet, and the classrooms
  have smart screens. So every lecture works in both cases:
  - *Without a lab* (now): the teacher teaches from the **interactive
    page** on the smart screen, about **40 minutes**. Each section is the
    idea in a few points, its simulator, its experiment and one applied Try
    it question. The teacher does Part A of the experiment on the
    simulator of the section (it holds the data of the start file) or in
    the app on the teacher's laptop, runs each AI prompt (**Copy prompt**)
    in an AI assistant in another tab, and the class answers the check of
    every step. Students can open the page on their phones and do Part B.
  - *In the lab* (later): the students follow the **worksheet** (PDF, the
    manual): Part A in Word, Excel, PowerPoint or an AI assistant, Part B
    on a simulator; they write each result, and the teacher checks the
    table of results.
  The worksheet has 3 experiments (`## Experiment N · …`: "The idea:",
  "Aim:", Part A and Part B as `{.part}` labels, 2–3 steps in Part A and 1
  in Part B), taken from the face-to-face version; the page leaves out
  "The idea:". The notes (PDF) are a short reference with one section per
  experiment; the slides are a reference of the lecture in the
  face-to-face model (concepts, Live demos, Try it, Summary, Your
  worksheet, Results of the worksheet, the Game challenge).
- **Real apps and simulators:** Part A in Word, Excel, PowerPoint or an AI
  tool, Part B on the simulators of the page. A simulator of an Office task
  is the lab of a class without computers, so give it the data of the
  start file (Formula Lab and `shop-start.xlsx`, Bill Check and the bill of
  Lecture 2).
- **Practice session** (`practice-NN*`, flexible, in a practice week):
  hands-on work on earlier lectures in Word, Excel, PowerPoint or an AI
  tool, in the seminar format (AUTHORING.md, "What a seminar looks like");
  no new ideas; every answer on its page.
- **Online activity:** `online-NN.qmd` with `online: N` and `due:`
  ("before lecture N", the next face-to-face lecture); no marks, no notes
  and no slides. It **practises its unit** and never repeats the
  face-to-face lecture; in a unit it may add a skill of the unit's syllabus
  row; in a practice week it adds nothing new. From Online activity 4 it is
  a **light online activity** (below): Steps on simulators, and tasks that
  are only questions in the tasks PDF. Start from
  `shared/templates/online-template.qmd`. The Steps are hidden on paper:
  "Tasks PDF to fill in" gives only the tasks (`homework_pdf.py` prints the
  page as a form).
- The online activity **replaces the homework**: no `homework-UU.qmd` in
  this course. Model answers and marking notes go to `courses-private`
  (`courses/digital-skills/week-WW/online-NN-solutions.md`).
- Textbook: Evans, Martin and Poatsy, *Technology in Action*, Global Edition,
  18th ed. References (syllabus v4): Lambert and Frye, *Microsoft Office Step
  by Step (Office 2021 and Microsoft 365)*, 2022; Chaffey and
  Ellis-Chadwick, *Digital Marketing*, 8th ed., 2022; Duckett, *HTML and
  CSS*, 2011; *DigComp 2.2*, 2022; Microsoft 365 Training
  (support.microsoft.com/training).
- **The course project (D1)** runs through the core, with no project week
  (light since 2026-11-24): Online activity 10 (the student chooses one of
  four given services, A–D, and learns the form on a simulator), 11 (the
  website, on a simulator), 12 (the post and the marketing plan on
  simulators, and the only file of the project: `project.pptx`, three
  slides of the service with the AI-use statement).

## The lab model (since 2026-11-20; every lecture)

The college now has a **computer lab** for this course: Windows computers
with Microsoft Office. On 2026-11-20 the teacher asked to rewrite Unit 4 for
the lab, as a trial; the same day, after the preview, the teacher asked for
**every lecture from Unit 4 to the end** (Lectures 4–11) in the same way,
and for the online activities in the same style (below, "The online
activity in the lab style"). **Every new or rewritten lecture of this
course follows the lab model.** A lecture in the lab model
(`lab: true` in the front matter of the page and the worksheet) has two parts:

1. **About 15 minutes on the interactive page** (`lesson-NN.qmd`), on the
   smart screen. Every section has two parts, clearly apart:
   `### On the simulator` (the idea in 3–4 short points and a simulator that
   looks like the real app, with the same steps as the worksheet) and
   `### In Word: worksheet Tasks …` (a `:::: {.word-part}` box with the
   drawn screens of the worksheet: the teacher shows the same steps in the
   real app on the laptop when time allows). One Try it question per section;
   no Game challenge; `check_size.py` plans at most 20 minutes (the In Word
   boxes are not counted).
2. **About 35 minutes in the lab:** each student gets the **printed
   worksheet** (`lesson-NN-sheet.qmd`) and follows it alone in the real app.

**The worksheet is a guide, not a test** (the teacher's words: it tells the
student what to do, like a crib sheet). Its only aim is that every student,
even the weakest, does the steps alone, fast and right:

- `## Task N · …` sections (3–8), each with numbered steps; every step has a
  box to tick, says exactly what to click (the button names in bold) and
  shows **its screen beside it**: a picture drawn close to the real app
  (Windows, Word of Microsoft 365 and 2021, the classic ribbon), zoomed in on
  the buttons, with the orange numbered circles of the step
  (`tools/lab_screens.py`, the `#step(...)` helper of the worksheet).
- **No questions, no results to record, no table of results.**
- **No files to download:** the student types a short text (five lines, a
  small table). Only the Extra needs the Internet (tutudocs.com).
- **Clarity first, then length:** the teacher prefers one sheet, but two or
  three are fine when one would make the steps less clear. Every task stays
  on one page (`#pagebreak(weak: true)` before a task that would split).
- No goal card and no card of the page on the worksheet (banner.lua): the
  first task starts on the first page. It ends with "Show your teacher" (a
  picture of the finished file and a short list to tick), then the
  **Extra** on its own page: the AI of tutudocs.com changes the student's
  file (below, "AI tools").

**The page shown like slides** (every interactive page of every course
since 2026-11-20; AUTHORING.md, "Every interactive page is shown like
slides"): the
smart screen shows one part at a time (the start, then every `##` section,
one page for each `###` part). Previous and Next stand side by side in one
bottom corner, with the number and the title of the page between them; a tap
on it opens the list of all the pages, to jump back three pages at once; ⇄
moves the bar to the other corner. The arrow keys and a presenter's clicker
work too, and `#page-N` in the address opens the same page after a reload
(`lesson-script.html`, "paged").

### The light online activity (since 2026-11-24)

The teacher's request of 2026-11-24, after preparing Online activity 4: the
teacher records a **screen video in Arabic** that goes through the
interactive page and solves it, so the page must be short and practical,
and the tasks so easy that a student who watched the video once can answer
them all. Online activities 4–12 were rewritten this way (`tasks:
questions`, `content: sims`); it replaced "the online activity in the lab
style" of 2026-11-20.

- **Only what the syllabus and the course plan ask for.** Nothing optional
  (the CV and the cover letter of row 5 went: neither the course plan nor
  the programme plan asks for them, and the students are in their first
  semester).
- **2–4 Steps, one page each:** 2–4 short points (the words of the
  lecture, the buttons in bold), then **one simulator that looks like the
  real app**, with the data of a model, and at most one Try it. No "On your
  own computer" box, no figures that the simulator already shows, no
  `###` parts; at most 12 pages when the page is shown like slides.
- **AI is shown, never required:** a Step may show it on Tutu Lab
  ("Only look and try here: the tasks do not need AI."). No task asks the
  student to use an AI tool.
- **Tasks to submit: only questions,** answered in the tasks PDF (a form):
  "Task 1 · Tap the answer" (`{.pick}`) and "Task 2 · Type the answer" (one
  word, one number, a name or a formula, `{{< answer-space lines=1 >}}`),
  5–8 questions, at least two of each kind, with the facts in the question
  (the numbers of the model). No file, no screenshot, no real app. The
  course project keeps one file (`project: true`, Online activity 12).
  "How to submit" is one line: answer in the PDF, save it, upload it.
- **The tasks test the computer skill, never arithmetic** (the teacher's
  request of 2026-12-24). No question gives numbers and asks for their
  total, a count, a difference or the biggest one: that is primary-school
  mathematics. Ask what to click, which cells to select, which formula to
  type, what a filter does to the other rows, which chart fits. Not "Paper
  206, Drinks 71, Bags 78: what is the total?" but "Type the formula that
  adds the totals in column C." `check_size.py` warns (`ARITHMETIC_RE`).
- The tasks PDF fits on one A4 page. A small sheet that the questions are
  about goes in `::: {.mini-sheet}` (Online activity 8).
- The simulators: Word Lab (`week-04/sims/word-lab.js`: also `toc`,
  `header` and `pdf` on a short report), Excel Lab, PowerPoint Lab, Access
  Shop, Forms Lab, Sites Lab and Tutu Lab, each with its own data
  (`window.SIM_DONE` for its last message).

## A face-to-face version (prepared, not published)

The course may become fully face-to-face if the students ask for it. That
version is written in advance in `face-to-face/` (two sessions of 60
minutes in the lab each week, each with slides, a worksheet and an
interactive lesson; no online activities and no notes), numbered in one
sequence: Lectures 1–30, two in each week. It is never built
for the site (`_quarto-site.yml`); preview it with `--profile f2f`. Its
`README.md` has the model, the rules, the progress and the steps to switch
the site. On 2026-11-08 the teacher decided that the course stays blended
and that this version stays hidden as it is. The blended Lectures 2–10 then
took its worksheets, pages and slides (Part A and Part B) and were sized
for a class on the smart screen, with three experiments each and prompts to
copy, so they now differ from it. Leave the face-to-face version as it was
on 2026-11-06; if the course is ever switched, first bring it in line with
the blended lectures (`face-to-face/schedule.yml`, `from`).

## Practical first: many simulators

The teacher wants every lesson and every online activity to be practical and
interactive: students try each idea at once on something that works like the
real tool.

- **2–4 simulators or mini-games** in every face-to-face lesson. In an
  online activity the content type decides (AUTHORING.md, "Blended
  courses"; the table in `plan.md`): a simulator in every Step of a `sims`
  activity, at least one in a `mix`, and simulators where they help in a
  `lesson`, a `video` or a `course-video` activity. Prefer simulators of the real tools:
  a folder window, a Word page with a ribbon, an Excel grid that computes, a
  slide editor, an AI chat with fixed answers. Draw them as simple generic
  interfaces (no Microsoft logos, no screenshots).
- **The AI chat simulator gives fixed, prepared answers** (no AI service, no
  Internet): the student picks a prompt and sees what a typical assistant
  answers, including typical mistakes to find.
- Simulators check the student's work and say what is right or wrong
  (a path, a file name, a formula, a prompt with task, context and format).
- Everything works on a phone: many students do the online activity at home
  on a phone.
- **The screens of the real apps** (AUTHORING.md, "Screens of every app
  step"; not in the light online activities, whose Steps are done on
  simulators): an online activity is done alone, so every Step that has the
  student work in an app shows its screens, one drawn picture per step,
  with Android and iPhone in two tabs for a phone app (Online activity 2:
  Google Calendar and Calendar, Google Drive and Files). A simulator lets
  the student try the idea; the screens show where the buttons of the real
  app are. The other online activities get their screens when they are
  next written or rewritten.

## AI tools

**Direct use, never a check (the teacher's rule of 2026-11-20; it
overrides the older points below where they differ).** The students use AI
every day; showing them AI sentences and asking what is wrong, missing or
true is theory, and it bores them. So:

- AI is the **Extra** at the end of the face-to-face worksheet, done after
  the required tasks, on **tutudocs.com** (below): the student opens **the
  file made in the same lecture**, asks the AI Assistant for **one change**
  in a sentence given on the sheet (a colour, a short paragraph), and
  downloads the file for Word. On the page, a simulator shows the same
  steps (Word Lab, the "ai" part: the drop box, AI Assistant, File ›
  Download; fixed answers).
- **No questions about AI output:** no "keep, fix or delete", no "what is
  wrong in this answer", no prompt to evaluate. The student sees the change
  in the new file; that is all the check there is.
- In the online activities (light since 2026-11-24) AI is only shown on
  Tutu Lab (Online 4: the spelling of a report; 5: a slide; 8: a total
  row; 11: the welcome text; 12: a last slide); no task needs AI. The
  AI-use statement stays in the project slides (Online activity 12).
- **The AI tool of every Digital Skills lesson: tutudocs.com** (the
  teacher's choice of 2026-11-20, tried in class conditions by the
  teacher). It works **with no sign-in**: the home page has the box "Drop a
  file anywhere on this page, or click to choose" (Word, Excel, PPT, PDF,
  CSV and TXT open); the file opens in an online editor (File, Edit, View,
  Insert, Format, Tools, Help); the **AI Assistant** button opens a panel on
  the right with the box "Ask AI anything…", and the AI edits the open
  document itself (about 15 seconds for a simple request); **File ›
  Download › Microsoft Word (.docx)** (or PDF, …) gives the file back. Keep
  the requests short and simple: a request on a table took the AI more than
  a minute and a half; a colour or a short paragraph takes seconds. One
  request at a time: a second one waits in a queue. ChatGPT, Gemini,
  Copilot and Claude are not used: none of them takes a file without an
  account. The screens of the worksheet are drawn from the site
  (`tools/lab_screens.py`, `lab-tutu-*`).

- Name the idea and two or three common free tools (Microsoft Copilot with
  the university account, ChatGPT, Gemini), never one product only. No task
  needs a paid plan. Copilot inside Word, Excel or PowerPoint is "if your
  account has it"; the tasks also work by copying from an AI chat.
- Never ask students to type real personal data (ID numbers, phone numbers,
  addresses, grades) into an AI tool: use made-up details.
- The final project (Online activity 12) has the AI-use statement where
  AI helped. (Before 2026-11-20 every unit had an AI step with a check of
  the output, for B2 of syllabus v4; the rule above replaced the checks
  with direct use.) AI stays a tool, never the topic of a session.
- AI is a tool for documents, data and presentations here; how AI works is
  the subject of *AI Applications* (01101153). Keep to what a user needs.
- **Practical, never AI alone** (the teacher's request of 2026-11-08: the
  students know AI already, and Lecture 2 felt theoretical in class). Every
  AI step of a worksheet gives its complete prompt in `::: {.prompt}` (the
  page adds "Copy prompt"; a prompt that needs a text holds the text, so it
  works without the start file), and its result goes into an Office task: a
  draft corrected in Word, a total checked in a spreadsheet, a fair advert
  with an AI-use statement in Word, an AI summary checked against a
  PivotTable. No more than three prompts in a lecture: each one takes about
  two minutes in class.

## Lab sessions

- Keep lab tasks independent of one product's menus where possible: name the
  concept (version history, sharing permission) and the common tools
  (Microsoft 365 / Google Workspace), because the lab software may change.
- Never ask students to enter real passwords or personal data into a page of
  this site. Self-assessments stay in the student's browser.
- In the guidance plan of the diploma the course is in semester 2; the
  2026-2027 syllabus and the timetable put it in semester 1.
- File sizes count in steps of **1024**, as Windows on the lab computers
  does: 1 KB = 1024 bytes, 1 MB = 1024 KB, 1 GB = 1024 MB. One-step
  conversions (2 GB = 2048 MB) are fine; 1024 is not hard for the students.

## On the e-learning platform (Moodle)

The teacher fills one section of the university e-learning platform for
every calendar week, by hand, with the university's template.

- **Language:** the section text is in Arabic (the platform is in Arabic);
  the linked pages and the files stay in English, as on this site. Never
  write "مختبر": the face-to-face lecture may be in an ordinary classroom.
- **The template, part by part:**
  1. Title: "الأسبوع … (date): topic".
  2. "في هذا الأسبوع سوف نعمل على": a short paragraph.
  3. "في نهاية هذا الأسبوع ستكون قادرا على": the outcomes, numbered.
  4. "المطلوب من الطالب القيام به خلال الأسبوع": numbered steps.
  5. "الأنشطة غير المتزامنة": the links and the submission.
- **Parts 1–3 describe the whole week,** the face-to-face lecture
  included: they are descriptions and ask nothing of the student.
- **Parts 4–5 are only the online (blended) lecture** ("المحاضرة المدمجة"):
  its steps (the Steps of the online activity, its videos and simulators,
  then the tasks to submit), the link to its page and its submission.
  Never the face-to-face lecture: students get its instructions in class,
  and a second list of work would confuse them.
- **No marks and no due dates in the text.** The due date is set as an
  option of the Moodle assignment, and the platform reminds the students.
- A lost week stays on the platform as a real week with a role of its own
  (for example "getting ready": accounts, tools, how the course works),
  never as a copy of the next week. Its activities are moved to the week in
  which they are done, not deleted, so that submissions are kept.
- **The weeks of fall 2026-2027.** Lecture 1 was given in platform week 4
  (1/11/2026) and Lecture 2 in week 5. From week 6 (15/11/2026, plan v5)
  each platform week holds one unit: Units 3–11 in weeks 6–14 (week 14,
  10–14/1/2027, is the last teaching week: Unit 11 and the final
  submission of the project); week 15 is the final exams. Practice 1 and
  Online activity 7 (review) are linked for self-study before the midterm.
  The texts of weeks 5–14, with their links, are in `courses-private`
  (`moodle/digital-skills-weeks.md`).

## Lessons learned

- 2026-12-24 (the teacher's request, at Unit 7): the tasks of Online
  activity 8 asked for the sum of given prices and for the biggest number,
  which tests no digital skill. Its tasks are now about Excel: a filter, the
  fields of a PivotTable, the cells and the type of a chart, a formula and
  conditional formatting, on one small list. The one or two questions of the
  same kind in Online activities 9–12 were replaced too. Online activities
  5–7 were already given and keep their tasks this semester
  (`BEFORE_NO_ARITHMETIC` in `check_size.py`). Rule above ("The
  light online activity").

- 2026-11-24 (the teacher's request, while preparing the video of Online
  activity 4): the online activity had 17 pages, a CV and a cover letter
  that no plan asks for, and tasks with much text, files to make and AI to
  use on tutudocs.com. Online activities 4–12 are now light (above): Online
  activity 4 is "A Word Report: a Table of Contents, a Header, Page
  Numbers and a PDF" (row 4 of the syllabus), on three new parts of Word
  Lab; every task is a question tapped or typed in the tasks PDF; the
  project ends with `project.pptx` (Online activity 12). The face-to-face
  lectures, liked in class, did not change. Removed from the pages: the
  boxes "On your own computer", the official videos of Online activity 8
  and its start file, and the course video of Online activity 6 (its files
  stay in `week-07/videos/`).

- 2026-11-20 (the teacher's request, after the preview of Unit 4): Lectures
  5–11 follow the lab model, and Online activities 4–12 the lab style
  (above): each Step on simulators that look like the app (new: Excel Lab
  with a PivotTable, Access Shop with a form, a query and a report, Forms
  Lab and Sites Lab with their own data, Insert › Button and Publish), an
  optional box with the screens of the real app, and the AI as direct use
  on tutudocs.com. Their letter questions became `{.pick}` questions (no
  more in `BEFORE_PICKS`). New titles: Unit 4 "Word Documents, and Changes
  with AI"; Online activity 11 "The Service Website: Pages, a Button to the
  Form, and Publishing" (no AI text to check). The post of Online activity
  12 is made in PowerPoint (no Canva account).

- 2026-11-20 (the teacher's review of Unit 4): the paged page and the
  worksheet were liked; the AI part was not (AI sentences to judge, in
  English: theory, and boring). Task 5 "A text from AI: check it" was
  removed; the spelling step moved to Task 5 (spelling and save); the
  worksheet ends with an Extra in which an AI assistant changes the
  student's notice (a blue title, then a short paragraph). The same day
  the teacher found that ChatGPT, Gemini, Copilot and Claude all need an
  account to take or give a file, and chose **tutudocs.com** (no sign-in)
  for every lesson of the course. On the page, section 4.3 is "Ask AI to
  change your file" with Word Lab "ai" (tutudocs.com: open the file, AI
  Assistant, File › Download). The rule is in "AI tools" above.

- 2026-11-20 (the teacher's request): the computer lab is ready (Windows and
  Office). Unit 4 was rewritten in the lab model as a trial (above, "The lab
  model"): the page is 15 minutes on Word Lab (a simulator that looks like
  Word, in three parts: styles and formatting, a table, a text from AI), and
  the worksheet is a guide of six tasks with a drawn screen for every step
  and no start file (the students type the five lines of the Book Fair
  notice). The old experiments, Style Lab, List and Table Lab and Word AI Lab
  stay in `week-04/sims/` (the notes still show them); `book-fair-start.docx`
  and `books.png` were removed. The page is shown like slides (`paged: true`).
  Online activity 4 was not changed.

- 2026-11-17 (teacher's request): the students did not understand the
  tasks of Online activity 3 ("Write its letter", options in one line). Its
  tasks are now five multiple-choice questions (`{.pick}`: tap a circle on
  the page or in the tasks PDF) and one screenshot. Online activities 4–12
  get the same when they are next written or rewritten (`BEFORE_PICKS`).

- 2026-11-14 (syllabus v4, the teacher's request): the syllabus merged the
  official description with *Smart Digital Skills* (Office and AI tools):
  new ILOs A3 (Office), A4 (digital services), B2 (evaluate AI output).
  Plan v5 (`plan.md`; progress in `plans/digital-skills-v3-status.md`):
  11 units in the nine teaching weeks left, no project week (the project,
  D1, is built in Online activities 10–12). Unit 3 adds Office concepts
  (the ribbon, templates, saving and sharing) to communication; Unit 4 is
  Word with an AI draft and a CV with AI help; Unit 5 is PowerPoint, with
  AI and Canva online; Excel (Units 6–7), databases (8), the service (9),
  the website (10) and marketing (11) follow, each with its AI step.

- 2026-11-13 (syllabus v3, the teacher's request): the syllabus was rebuilt
  on the official course description (devices, communication and safety,
  content, data analysis, databases, a digital service, website design,
  e-marketing). Units 1–2 (taught) stay; Units 3–10 were rewritten for the
  nine teaching weeks left (plan v4, `plan.md`; progress in
  `plans/digital-skills-v3-status.md`): three pairs of syllabus rows are
  merged (4–5, 9–10, 12–13), and the course has 10 units and 2 practice
  weeks. New lectures: communication and collaboration (3), databases in
  Access (7), a digital service with Microsoft Forms (8), a website in Google
  Sites with a look at HTML and CSS (9), e-marketing with Canva (10); Word
  (4) and Excel (5–6) were kept. The course project (D1) runs through Online
  activities 9–12. The same day the teacher asked for the simplest possible
  course with no English writing (rule above, "As easy as possible").

- Week 1 (2026-10-19): course started with the new lesson model. Interactive
  parts: DigComp self-check (simulator) and Path Finder (mini-game on paths).
- Week 1 (2026-10-19, applied first): simpler level and English; a Lab task
  in every section instead of one block at the end (DigComp self-check, a
  real job advertisement, single sign-on, extensions and Copy as path,
  course folders, version history and restore). Left out: the 1000 vs 1024
  conversion.
- Week 1 (2026-10-19, level check, about 20 % simpler): the table of 21
  competences (now five areas in simple words), the EU-targets figure,
  relative paths and file-size calculations were removed.
- Week 1 (2026-10-20, teacher review): the slides of lesson 1 felt
  theoretical. The Game challenge is now a mini-game, Hiring Desk (sort the
  tasks of Pixel Harbor's job adverts into DigComp areas, read the
  candidates' levels, hire), played on the projector and on the phones.
  File sizes in lesson 2 now count in 1024 instead of 1000, with one worked
  example (2 GB = 2048 MB) and one exercise.
- Week 1 (2026-10-21, teacher review): the course is for all diploma
  students of the college, most of them not in technology. Both lessons,
  the slides, the homework and the mini-games were rewritten in A2 English
  with general examples: Pixel Harbor (a game studio) became Sunrise Company
  (an office and a shop), game files and trailers became class reports and
  family videos, and the course folders are general ones (English, Arabic).
  Paths are Windows paths (as on the lab computers). The DigComp self-check
  and the figures use plain words ("I check if information is true"), and
  the diploma line of this course is "All diploma programmes" (an override
  of `diploma-line` in `_metadata.yml`).
- 2026-10-23 (new plan): the course was rebuilt on the university course
  description *Smart Digital Skills* (Office and AI), keeping its name,
  number and 2 credit hours. Databases, websites and digital marketing were
  dropped; AI tools take more than a third of the lectures. The course is
  blended: one face-to-face lesson and one online activity per week (no
  separate homework), with many simulators of the real tools in both.
  Lecture 1 is now about the apps that make us productive (AI assistants
  included) and lecture 2 (accounts, files, cloud) became the first online
  activity.
- 2026-10-28 (plan v2, `plans/restructure-19-lectures.md`): 15 units with
  10 core lectures, 5 flexible practice sessions and all 15 online
  activities. Each online activity now practises its unit instead of
  copying the lecture (old 20, 22, 24 and 26 copied 19, 21, 23 and 25), old
  lecture 27 no longer repeats lecture 6, and the course project has no peer
  feedback (it needed classmates). Cut: how AI works (next-word
  probabilities; *AI Applications* teaches it), SUMIF/COUNTIF, the
  know/have/are factors, the 3-2-1 rule and data classes. Lecture 8 adds the
  animations that the syllabus names. The AI-use statement starts in unit 11.
- 2026-10-30 (plan v2 applied to all 15 units): Lectures 1–10, Practice 1–5
  in the short seminar format (two problems, at most 40 planned minutes,
  every answer on the page) and Online activities 1–15 (`online-NN.qmd`,
  due "before lecture N"; Online activity 15 after Lecture 10). Every
  question has a reason and every Lab task a result. The online activities
  practise their unit with their own examples and simulators; Practice 2–5
  and Online activities 10–14 overlap a little because a flexible practice
  may be skipped. Removed: the DigComp self-check, Hiring Desk, Next Word,
  The Right Tool (SUMIF/COUNTIF) and Link Lab, and the figures of how AI works, why AI
  is wrong, summary formulas, the AI workflow, e-mail sharing and peer
  feedback. New: Claim Finder (Online activity 11), Rehearsal Lab (Online
  activity 9 and Lecture 10) and the figures "what AI does well" and
  "animations step by step". Changed: Transition Lab (Appear, Fade, Spin),
  Prompt Cleaner (two prompts for Online activity 12), AI Formula Lab (SUM,
  MAX, AVERAGE), Office Relay (no link round), Presentation Day (no link or
  peer-feedback round). Cut: SUMIF, COUNTIF and AVERAGEIF, linked tables and
  charts (Paste Link, Update Link), sharing with classmates, peer feedback.
  The course project runs through Online activity 14 (plan, data sheet,
  first draft), Lecture 10 (five slides, four checks, a three-minute talk)
  and Online activity 15 (the final files with a table of contents, page
  numbers and one AI-use statement).
- 2026-10-31 (plan v3): the teacher confirmed that the course is fully
  practical and blended, without seminars, with 10–12 core weeks and
  filling weeks without new content. Now 10 units (Lectures 1–10 with their
  online activities) and 5 practice weeks (Practice 1–5 with Online
  activities 8, 10, 12, 14 and 15). Old Practice 4 (PivotTables, new
  content in a flexible session) became Lecture 10 "Excel (3): Summarizing
  Data with AI Help" (week 13: a PivotTable, other questions, an AI summary
  checked number by number); Online activities 9 and 10 swapped places (the
  AI outline in the PowerPoint unit, the five-slide talk in the practice
  week); old Lecture 10 (project presentations) became Practice 5 and old
  Practice 5 became Practice 4. Online activity 13 is due one week after
  Lecture 10, Online activity 14 before Practice 5. Removed: Presentation
  Day and one unused figure.
- 2026-10-31 (teacher's request, lecture worksheets): every lecture is now
  built around a worksheet that students fill in during the lecture, like
  the manual of a lab experiment, with start files (`tools/start_files.py`)
  so that every student has the same data. Lecture 6 (Excel 1) was the
  model: four experiments in Excel with `shop-start.xlsx`, Formula Lab and
  Reference Lab as the teacher's demonstration.
- 2026-11-03 (the platform): the college was not ready in platform week 3
  (25/10/2026), so Lecture 1 was given on 1/11/2026, in platform week 4.
  Week 3 became a "getting ready" week; Lecture 1 and Online activity 1,
  with its submission, moved to week 4. The practice weeks absorb the lost
  weeks. The teacher set the rules for the weekly platform text (above,
  "On the e-learning platform").
- 2026-11-08 (teacher's request, later the same day): Unit 2 was all AI,
  which the students do not like, and writing prompts needs more English
  than they have. Unit 2 is now everyday skills that work on a phone, with
  AI as one third: Lecture 2 finds a fact on its official website (Search
  Lab, new), keeps the part of a screen that matters (Windows + Shift + S,
  the phone's keys, crop) and checks an AI draft and an AI total (Bill
  Check); Online activity 2 adds a reminder in the phone's calendar and a
  page scanned into a PDF, and the prompt step only asks the student to
  choose the missing part (Prompt Doctor). Its answers are files and single
  words. Weak Spots, Right Tool, Prompt Builder and Follow-up Chat stay in
  `week-02/sims/`, unused this semester. In every lecture, AI is a quarter
  to a third of the session, and no task asks for English text.
- 2026-11-08 (teacher's request): the labs are
  not ready, the classrooms have smart screens, and Lecture 2 felt
  theoretical and boring on the page. The course stays blended (the
  face-to-face version stays hidden). Lectures 2–10 now work with and
  without a lab: the page is taught on the screen in about 40 minutes
  (simulators of the Office tasks, prompts to copy into an AI assistant in
  another tab, one applied Try it per section), and the worksheet has Part A
  in the app and Part B on a simulator. Lectures 4, 5 and 9 joined two
  experiments (formatting and styles; rewrite and translate; safe prompts
  and the AI-use statement), and the notes of Lectures 4, 5, 6, 8 and 9
  joined the same sections. Online activities 3–13 got a model in each Step and simpler
  tasks (fixed data, fewer steps, one product each); Online activity 2,
  maybe open already, got the models only.
- 2026-11-10 (teacher's request): Online activity 2 is studied alone at
  home, and its Steps 1 and 2 are done on the phone, but they gave only
  text and one generic figure each. They now show the screens of the apps
  in two tabs, three drawn pictures in each (Android: Google Calendar and
  Google Drive; iPhone: Calendar and Files), with the data of the models
  (Huda's study group, Omar's math homework 3); the two generic figures
  were removed. The screens follow the official help pages and the iOS
  Simulator (iOS 26): the new event has the buttons ✓ and ×, no longer
  Add and Cancel; Drive scans from the camera button at the bottom right
  and asks for the name and for .pdf or .jpg; Files scans from its •••
  button and names the file Scanned Document, which the student renames.
  The other online activities get their screens when they are next written
  or rewritten (AUTHORING.md, "Screens of every app step"). Task 1 now asks
  for the screenshot only, with no file name: an iPhone cannot rename a
  screenshot in Photos (AUTHORING.md, "A task asks only for what the device
  can do").

- 2026-11-26 (the teacher's request, three days before the midterm): a
  midterm preparation page (`midterm-prep.qmd`, linked from the course
  page): a review PDF of Units 1–4 in English and Arabic
  (`midterm/midterm-review.typ` → `week-08/files/digital_skills_midterm_review.pdf`,
  built with `quarto typst compile --root .`) and a practice exam: 30
  random questions (9, 7, 9, 5 by unit, the shares of the exam bank) from a bank of 133 questions; two thirds of each practice exam come from the 45 `core` questions, one for each skill of the exam bank (the same skill from the other side or in a close situation, never the exam question; the teacher's request of 2026-11-27, so that a high practice mark means a high exam mark)
  (`week-08/sims/midterm-bank.js`), 50 minutes, one try per question, the
  reason in English and Arabic, the mark at the end. An exception to "Exams
  are not on the site", asked by the teacher. Only the compulsory topics of
  the course plan: nothing on the optional Extra (the AI of tutudocs.com), no lists, Table Design or Tab in a table (neither syllabus row 4 nor the worksheet of Lecture 4 has them), and no phone calendar or scans (the teacher's decision). Every question (practice and exam) says where it happens ("In Microsoft Word, …"), is a real situation that tests the idea or the basic skill, never where a button is, uses very simple English in short sentences ("In Word: …", about 13 words a question; the questions in English only; the practice reasons also in Arabic), so that a student with very basic English and the digital skills passes. No AI-only question: AI is always joined to an Office skill (a draft edited in Word, a total checked in Excel, no personal data from an Excel list).
  The exam bank (60 questions, 10 medium; Word and an Aiken file for the Moodle import) is private (`courses-private`, `midterm/`). No exam question repeats a practice question (the same situation and answer): the exam asks the same ideas in new situations, or from the other side (the teacher's request of 2026-11-27).

## The HTML worksheet (since 2026-12-12, from Lecture 6)

Every worksheet from Lecture 6 on also comes as one downloadable HTML file
with a copy button on every text to type (code, formulas, prompts, names, a
table to type), so students never select text in the PDF with the mouse;
the PDF stays. The rules (what gets a button, `html-copy:`, `.pdf-only` and
`.html-only`) are in AUTHORING.md, "The lab model", "The HTML worksheet".
