# Medical exam question bank: status and hand-over

Last updated: 2026-12-07. Work branch: `ccr-cfd68d20-drv5hr` (earlier: `ccr-6215346b-w2ta9z`, `claude/epic-feynman-u1w4ek`, `claude/cool-mendel-3ck7pm`).

## What this is

- The page is a hidden practice exam for Jordan's امتحان الامتياز in obstetrics and gynaecology, at `medical/index.html`.
- **Keep it hidden.** It is noindex, not linked from anywhere, and reachable only by its direct URL.
  - Do not link it from any page, sitemap or listing.
  - This folder (`tools/`) is not rendered by Quarto (only `*.qmd` are rendered), so this file is not published.
- **Exam format.** 50 questions (30 obstetrics, 20 gynaecology), 75 minutes, pass mark 60%. Only the **hard** bank (`src: "HARD"`) is used.
- **Level.** The user wants the **hardest level possible** (MRCOG Part 2 or above) at all times.
- **Target.** About **2000** hard questions. **Reached on 2026-12-07 (2014).** Any further rounds are optional and up to the user.

## Current state

- **Hard bank: 2058 questions** (2014 written ones plus the 44 recalled questions of the December 2026 exam). The home page shows rounded-down counts, not exact ones (`approx()` in `exam.js`: tens below 100, fifties below 1000, then five hundreds), so it reads "2000+". Validator: right answer longest in about 21%, shortest in about 6% (chance is about 20%). Mean option length: right answer 48 characters, wrong options 43.
- **Round 3 is complete for all 22 chapters** and was published to main (commit b237f25, cache key `?v=hard6`). The 11 obstetric round-4 files were published with cache key `?v=hard7`.
- **Round 4 is complete for all 22 chapters.** h-g-08-4 to h-g-11-4 were added on 2026-12-07.
- **Round 5 is complete for all 22 chapters** (h-g-07-5 to h-g-11-5 added on 2026-12-07). Goal set by the user: about 2000 questions.
- **Round 6 is complete for all 22 chapters** (h-o-04-6 to h-g-11-6 added on 2026-12-07).
- **Round 7 started:** h-o-01-7 to h-o-04-7 done (15 questions each).
- **Cache key is now `?v=hard16`** (2026-12-12: the time slider, the past-exam chapters, the difficulty review, the absolute-word rewrite and the option-length pass). Bump it to `?v=hard17` at the next publish.
- **Time slider, 2026-12-12.** The settings page has a time slider from 30 to 300 minutes in steps of 10 (default 120 for the default 50 questions). The time follows the question count until the user moves the slider.
- **Past exam, 2026-12-12.** The user sent the recalled December 2026 Jordanian council exam (44 questions) and asked for it to be added as it is. Chapters `h-o-12` (25 obstetric questions) and `h-g-12` (19 gynaecology questions), titled "Past exam questions, December 2026 (recall)". These questions:
  - keep the order of the options and the answer key: `keep: true` (no shuffling; the validator leaves them out of the position and length statistics). Every question has exactly five options, like the real exam: on 2026-12-12 the questions recalled with 6–15 options lost their least plausible wrong options, and those recalled with 3–4 options got close wrong options added;
  - carry a `tag` (for example "December 2026 exam (MRCOG recall)"), shown after Check;
  - have notes in `x` where the recalled key looks doubtful (Q23, Q29, Q30, Q33, Q35, Q37, Q39, Q41, Q43, Q44) or where the recall gave only the answer and the distractors were written (Q21, Q22, Q24).
- **Difficulty review, 2026-12-12.** The user's brother, a doctor, passed a practice exam with 60% unprepared and found the bank easier than the real exam, with hint sentences in the stems. The whole bank was reviewed against the real exam:
  - about 100 stems lost hint sentences (see "Style rules" below);
  - 92 throwaway distractors ("None", "Ignore it", "Not studied" and so on) were replaced by plausible wrong options, with Arabic and reasons;
  - 611 justification clauses ("..., because X") that only wrong options had were removed, in English and Arabic.
  - **Absolute words: done (2026-12-12).** 1,295 wrong options that contained "only", "all", "every", "any", "always", "never", "must" and similar were rewritten by hand, so each stays wrong without the word. Absolute words are now in 1.1% of wrong options and 3.2% of right answers. What remains is frequencies ("every 6 months") and names ("progestogen-only pill", "freeze-all").
  - **Option lengths: done (2026-12-12).** 1,133 wrong options in 895 questions were under 40% of the right answer's length (for example a one-word drug against a full sentence). Each was lengthened by hand into a parallel, still-wrong option (a dose, timing, route or reason added), with matching Arabic; the explanations were not changed. 58 options in 50 questions are still just under 40%, all against a very long right answer. Mean length is now 48 characters for right answers and 43 for wrong ones.
- **The options in Arabic (`oa`), 2026-12-08.** Every hard question has `oa`: the five options in formal medical Arabic, in the same order as `o`. After **Check**, each option is shown in its own card: the option, its Arabic translation under it, and a labelled box saying why it is right or wrong. The right option has a green frame and a "✓ Correct answer" badge; the wrong options have red frames. A "Final result" box at the bottom names the right option and why. Every new question needs its `oa`. An option may stay in English only when it is the same text as `o` (a drug name, a stage code, a number); the validator checks this.
- **The question in Arabic (`qa`), 2026-12-07.** Every hard question has `qa`, the case and the question in formal medical Arabic (abbreviations, guideline, trial and drug names stay in English). The page shows it only after **Check** and in the review: the real exam is in English only, so before the answer everything is in English. Every new question needs its `qa` (the validator checks it for HARD chapters).

| File | State |
|---|---|
| `h-o-01-4.js` (screening, genetics, fetal anomalies) | Done, 15 questions |
| `h-o-02-4.js` (growth, Doppler, alloimmunisation, twins) | Done, 15 questions |
| `h-o-03-4.js` (hypertension, HELLP, liver) | Done, 15 questions |
| `h-o-04-4.js` (diabetes, thyroid, endocrine) | Done, 15 questions |
| `h-o-05-4.js` (cardiac, VTE, renal, neuro, autoimmune) | Done, 15 questions |
| `h-o-06-4.js` (infections) | Done, 15 questions |
| `h-o-07-4.js` (preterm labour, PPROM, APH) | Done, 15 questions |
| `h-o-08-4.js` (labour, monitoring, operative birth) | Done, 15 questions |
| `h-o-09-4.js` (emergencies and collapse) | Done, 15 questions |
| `h-o-10-4.js` (puerperium, mental health, newborn) | Done, 15 questions |
| `h-o-11-4.js` (physiology, anatomy, pharmacology, statistics) | Done, 15 questions |
| `h-g-01-4.js` (reproductive endocrinology, PCOS, DSD) | Done, 15 questions |
| `h-g-02-4.js` (subfertility and assisted reproduction) | Done, 15 questions |
| `h-g-03-4.js` (early pregnancy, ectopic, GTD) | Done, 15 questions |
| `h-g-04-4.js` (contraception, UKMEC, termination) | Done, 15 questions |
| `h-g-05-4.js` (menstrual disorders, fibroids, endometriosis) | Done, 15 questions |
| `h-g-06-4.js` (urogynaecology, prolapse, fistula) | Done, 15 questions |
| `h-g-07-4.js` (genital infections, sexual health, vulval disease) | Done, 15 questions |
| `h-g-08-4.js` (cervical, vulval and vaginal cancer) | Done, 15 questions |
| `h-g-09-4.js` (endometrial and ovarian cancer) | Done, 15 questions |
| `h-g-10-4.js` (menopause, HRT, osteoporosis) | Done, 15 questions |
| `h-g-11-4.js` (surgery, consent, paediatric gynaecology) | Done, 15 questions |
| `h-o-01-5.js` (screening, genetics, fetal anomalies) | Done, 15 questions (round 5) |
| `h-o-02-5.js` (growth, Doppler, alloimmunisation, twins) | Done, 15 questions (round 5) |
| `h-o-03-5.js` (hypertension, HELLP, liver) | Done, 15 questions (round 5) |
| `h-o-04-5.js` (diabetes, thyroid, endocrine) | Done, 15 questions (round 5) |
| `h-o-05-5.js` (medical disorders) | Done, 15 questions (round 5) |
| `h-o-06-5.js` (infections) | Done, 15 questions (round 5) |
| `h-o-07-5.js` (preterm labour, PPROM, APH) | Done, 15 questions (round 5) |
| `h-o-08-5.js` (labour, monitoring, operative birth) | Done, 15 questions (round 5) |
| `h-o-09-5.js` (emergencies, maternal collapse) | Done, 15 questions (round 5) |
| `h-o-10-5.js` (puerperium, mental health, newborn) | Done, 15 questions (round 5) |
| `h-o-11-5.js` (physiology, pharmacology, statistics) | Done, 15 questions (round 5) |
| `h-g-01-5.js` (reproductive endocrinology, PCOS, DSD) | Done, 15 questions (round 5) |
| `h-g-02-5.js` (subfertility, ART) | Done, 15 questions (round 5) |
| `h-g-03-5.js` (early pregnancy, ectopic, GTD) | Done, 15 questions (round 5) |
| `h-g-04-5.js` (contraception, abortion care) | Done, 15 questions (round 5) |
| `h-g-05-5.js` (menstrual disorders, fibroids, endometriosis) | Done, 15 questions (round 5) |
| `h-g-06-5.js` (urogynaecology) | Done, 15 questions (round 5) |
| `h-g-07-5.js` (infections, vulval disease, sexual health) | Done, 15 questions (round 5) |
| `h-g-08-5.js` (cervical, vulval and vaginal cancer) | Done, 15 questions (round 5) |
| `h-g-09-5.js` (endometrial and ovarian cancer) | Done, 15 questions (round 5) |
| `h-g-10-5.js` (menopause, HRT, osteoporosis) | Done, 15 questions (round 5) |
| `h-g-11-5.js` (surgery, consent, paediatric gynaecology) | Done, 15 questions (round 5) |
| `h-o-01-6.js` (screening, genetics, fetal anomalies) | Done, 15 questions (round 6) |
| `h-o-02-6.js` (growth, Doppler, alloimmunisation, twins) | Done, 15 questions (round 6) |
| `h-o-03-6.js` (hypertension, HELLP, liver disease) | Done, 15 questions (round 6) |
| `h-o-04-6` to `h-g-11-6` (round 6) | Done, 15 questions each (round 6 complete) |
| `h-o-01-7` to `h-o-04-7` (round 7) | Done, 15 questions each |
| `h-o-05-7` to `h-g-11-7` (round 7) | Not started |

- **Next file (only if the user wants more): `h-o-05-7.js`** (cardiac, VTE, renal, neurological and autoimmune disease; round 7). Register with `python3 tools/medical_bank/part.py h-o-05 7`. Chapters now have 6–7 parts and are heavily saturated, so screen against every file of the chapter and of related chapters (gynaecology and obstetrics overlap: for example contraception in diabetes and metformin in PCOS were already in h-g files).
- **Duplicate check (lesson from round 5, 14 repeats caught).** Grepping stems for a diagnosis name is not enough: older stems often describe the picture without naming it (for example 'rapidly increasing abdominal distension' for Budd–Chiari). Before writing, score each candidate topic (symptoms + answer words) against every stem and correct option in `h-*.js`, and grep whole files (reasons too) for key drugs and terms. After writing, run a stem-similarity check of the new file against all `h-*.js` stems and read every pair above about 0.2.
- **Exam settings (2026-12-07):** the start button now opens a settings screen: number of questions by slider (20–150, any number, default 50) and pass mark by dropdown (40/50/60/70/80%, default 60%). Time is 1.5 minutes a question. Settings are remembered; each exam stores its own pass mark (history shows it). `tools/medical_bank/test_exam.js` drives the settings screen (env `N`, `PASSMARK`).
- Tip: dump all stems once per session to a scratch file (`grep -oh 'q: "[^"]*' medical/bank/h-o-*.js > stems.txt`) and grep it per topic; keywords found only in reasons or `x` fields are not duplicates.

## Daily sessions

- The user now adds questions **gradually, one session a day**, until the bank reaches about 2000.
- Each session:
  1. Read this file.
  2. Continue from "Next file".
  3. Commit and push after every file.
  4. Report the running count ("N new this session; bank total M") after each file.
  5. **At the end of the session**, update this file, bump the cache key and **open a PR to main** (workflow step 7). The user merges it. Do not push to main directly.
- **Earlier session totals.**
  - Session of 2026-12-05: 225 questions added, from h-o-10-4 to h-g-07-4, taking the bank from 1009 to 1234.
  - Session of 2026-12-06/07: 90 questions added, from h-g-08-4 to h-o-02-5, taking the bank from 1234 to 1324.
  - Session of 2026-12-07 (continued): finished round 5 (to h-g-11-5) and started round 6 (h-o-01-6 to h-o-03-6), taking the bank to 1669. PR #57 merged at the end of the session (cache key `?v=hard9`).
  - Session of 2026-12-07 (continued): h-o-03-5 to h-o-09-5 added, taking the bank from 1324 to 1429 (195 questions added since the start of the 2026-12-06/07 session).
- Session of 2026-12-07 (later): 14 round-5 repeats replaced; h-o-10-5, h-o-11-5 and h-g-01-5 added (bank 1474).
- Session of 2026-12-07 (continued): h-g-02-5 to h-g-06-5 added (bank 1549).
- Session of 2026-12-07 (continued): h-g-07-5 to h-g-11-5 added; round 5 complete (bank 1624).
- Session of 2026-12-07 (goal session): h-o-04-6 to h-g-11-6 (round 6 complete) and h-o-01-7 to h-o-04-7 added, taking the bank from 1669 to **2014** (345 questions). Repeats found by the similarity check were replaced before each commit. Cache key `?v=hard10`; browser test `errors []`; PR opened to main.

## Files

- `medical/bank/chapters.js` lists the chapters.
  - Each hard chapter has `parts: N`, so the loader reads `h-x-NN.js`, `h-x-NN-2.js`, up to `h-x-NN-N.js`.
- **Chapter IDs, obstetrics:**

  | ID | Chapter |
  |---|---|
  | h-o-01 | Screening, genetics and fetal anomalies |
  | h-o-02 | Fetal growth, Doppler, alloimmunisation and twins |
  | h-o-03 | Hypertension, HELLP and liver disease |
  | h-o-04 | Diabetes, thyroid and endocrine disease |
  | h-o-05 | Cardiac, thromboembolic, renal, neurological and autoimmune disease |
  | h-o-06 | Infections in pregnancy and the newborn |
  | h-o-07 | Preterm labour, PPROM and antepartum haemorrhage |
  | h-o-08 | Labour, fetal monitoring and operative birth |
  | h-o-09 | Obstetric emergencies and maternal collapse |
  | h-o-10 | Puerperium, perinatal mental health and the newborn |
  | h-o-11 | Physiology, anatomy, pharmacology and statistics |

- **Chapter IDs, gynaecology:**

  | ID | Chapter |
  |---|---|
  | h-g-01 | Reproductive endocrinology |
  | h-g-02 | Subfertility and ART |
  | h-g-03 | Early pregnancy, ectopic pregnancy and GTD |
  | h-g-04 | Contraception, UKMEC and termination of pregnancy |
  | h-g-05 | Menstrual disorders, fibroids, adenomyosis and endometriosis |
  | h-g-06 | Urogynaecology, prolapse and fistula |
  | h-g-07 | Genital infections, sexual health and vulval disease |
  | h-g-08 | Cervical, vulval and vaginal cancer |
  | h-g-09 | Endometrial and ovarian cancer |
  | h-g-10 | Menopause, HRT and osteoporosis |
  | h-g-11 | Gynaecological surgery, complications, consent and paediatric gynaecology |

- **Question format.** Each question object holds:
  - `q`: the stem
  - `o`: 5 options
  - `a: 1`: the index of the correct option. The correct option is **always at index 1**; the page shuffles options at display.
  - `r`: 5 reasons in English; `r[1]` starts with "Right:"
  - `ra`: the same 5 reasons in Arabic
  - `x` and `xa`: an extra teaching point in English and Arabic
  - `s`: an Arabic summary
- The file ends with `], N);`, where N is the part number.

## Workflow for each new file (15 questions)

1. **Check for duplicates.** Grep `medical/bank/h-*.js` (and `gyn-*.js`, `obs-*.js`, `bp-*.js`) for each candidate topic and list the existing stems:
   ```
   grep -o 'q: "[^"]*' medical/bank/h-o-03*.js
   ```
   The validator also errors on duplicate stems.
2. **Write the file.** Follow the format above.
3. **Register the part** with `python3 tools/medical_bank/part.py h-o-03 4`.
4. **Check it** with `tools/medical_bank/check.sh h-o-03-4`.
5. **Rebalance option lengths** until the LONGEST and SHORTEST lists are empty. Replace exact strings with a short Python script that asserts `s.count(old)==1` before each replace.
   - Keep the five options parallel in form and similar in length; vary which option is longest.
   - Do NOT add explanatory clauses ("..., because X") to distractors, and do NOT add a throwaway distractor ("None", "Ignore it"). Both were removed from the bank in December 2026 because they gave the answer away (see "Style rules").
   - This is the most common defect: the correct answer tends to come out longest.
6. **Commit and push to the branch after every file** (the user asked for continuous pushes). End the commit message with:
   ```
   Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
   Claude-Session: https://claude.ai/code/session_0197deoc9zt9KiNNmePaqRNq
   ```
   (or the attribution lines given in the new session).
7. **Publish through a PR** at the end of each session (the user merges it; do not push to main):
   1. Run the browser test:
      ```
      python3 -m http.server 8765 --bind 127.0.0.1 &
      node tools/medical_bank/test_exam.js
      ```
      It should answer 50 questions with `errors []`.
   2. Bump the cache key in `medical/index.html`: for example `sed -i 's/v=hard8/v=hard9/g' medical/index.html`.
   3. Commit and push the branch. If `git fetch origin main && git log HEAD..origin/main` shows commits, merge origin/main into the branch first.
   4. Open a PR from the branch to `main` with `gh api repos/mohanadHamed/courses/pulls -f head=<branch> -f base=main -f title=... -f body=...`, and give the user the link.
   5. After the user merges it, the "Render and publish" workflow runs on main and takes about 7–10 minutes.

## Helpers in this folder

| Helper | What it does |
|---|---|
| `part.py <chapter-id> <n>` | Sets `parts: n` in chapters.js |
| `check.sh <file-id>` | Runs the validator, lists length cues and prints option lengths |
| `longest.js` | Used by check.sh |
| `fixa.js <file>` | Moves the option whose reason starts with "Right" to index 1 and sets `a=1` |
| `setq.py <spec.json>` | Replaces fields of numbered questions |
| `stems.sh <file-id>` | Prints the numbered English stems of a file, to translate them |
| `setqa.py <file-id> <translations.txt>` | Writes `qa` after every `q` (line k of the text file is the Arabic of question k; replaces old `qa` lines) |
| `opts.sh <file-id> ...` | Prints the numbered options of each file, separated by " \| ", to translate them |
| `setoa.py <file-id> <translations.txt>` | Writes `oa` after every `o` (line k holds the 5 Arabic options of question k, separated by " \| "; replaces old `oa` lines) |
| `test_exam.js` | Playwright run of one full exam (screenshots go to `$SHOTS` or the temp directory) |

## Style rules (from the real exam, December 2026)

The real council exam is short, dry and hard. Write every new question so:

- **No hints in the stem.** No emotional words ("anxious", "worried", "frightened", "distressed"), no hearsay ("she read online", "a friend told her"), no "a colleague / registrar / midwife / GP suggests X" (the suggestion was always wrong), no quoted intent ('to be safe', 'to save time'), and no parentheses that name the diagnosis or interpret the data ("(megacystis)", "(TTTS stage II)").
- **Ask neutrally:** "What is the most appropriate management?", "What does NICE advise about X?".
- **Every option plausible.** No throwaway options; each wrong option is something a doctor might really choose.
- **No cues in the options.** No justification clauses only in wrong options; no absolute words ("only", "all", "always", "never", "must") only in wrong options; the right answer is not always of middle length.

## Content rules

- **Original questions only.** Never copy questions from books, RCOG or past papers. Never commit book PDFs or text. **Exception:** the user asked, on 2026-12-12, for the recalled December 2026 exam that they sent to be added as it is (chapters `h-o-12` and `h-g-12`).
- **Sources.** Base answers on current guidance (RCOG, NICE, FSRH, BASHH, BHIVA, ESHRE, BSGE, BAPM, BMS, WHO) and landmark trials.
- **Bilingual.** Every question has English and Arabic explanations, a reason for every option, an Arabic summary, the question in Arabic (`qa`) and the five options in Arabic (`oa`), both shown only after Check.
- **Jordan context:**
  - Termination is permitted only to protect the mother's life or health.
  - No donor gametes, embryo donation or surrogacy.
  - No posthumous embryo transfer.
  - Kafala rather than adoption.
  - PGT-M is available.
  - Premarital thalassaemia screening is in place.
- **Do not copy** anything from the private repo (courses-private) into this public repo.
- Do not open a PR unless the user asks.

## Plan to reach about 2000

- Round 4 is finished (1294 after round 4).
- Round 5 is finished (1624 after round 5).
- Round 6 (22 files, 330 questions) takes the bank to about 1954; a few round-7 files then reach about 2000.
- Open a PR to main at the end of each session, with a short progress note to the user in Arabic.
