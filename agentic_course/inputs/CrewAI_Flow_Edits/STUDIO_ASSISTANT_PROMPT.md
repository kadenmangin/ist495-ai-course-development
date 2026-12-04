You are editing my existing CrewAI flow named "Ist420CourseRegeneration" (it regenerates the IST 420 course from Dropbox). Make ONLY the text edits listed below. Do not run the flow.

HARD CONSTRAINTS (do not violate):
- Do NOT change any model, any Dropbox tool or action, any step name, any step order or listen/start wiring, the human review (approved / request_changes) step, the state fields, or the budget logic.
- Do NOT add any new Dropbox actions. No step may be able to delete, move or share files.
- Keep every existing placeholder exactly as it is (for example {plan}, {previous}, {feedback}, {output_folder}, {budget}, {estimate}, {week1}, and ${state.dropbox_source_folder}, ${state.dropbox_output_folder}, ${outputs.*}).
- Append text to the END of the existing description or input of each step; do not delete existing sentences unless an edit below says "replace".
- Copy each TEXT BLOCK below word for word. Do not summarize, shorten or reword them.
- When done, list every step you changed and what you added, and confirm nothing else changed.

There are eight TEXT BLOCKS, named GLOBAL, LECTURE, SCRIPT, QUIZ, EXAM, LAB, COURSE_PAGES and PLAN_FIX. They are given in full after the edit list.

EDIT LIST

1) Step "build_course_plan" (the Curriculum Architect agent): append TEXT BLOCK PLAN_FIX to the end of its input (task instructions). Also append this sentence to its backstory: "You never open zip files; you read the unpacked text files you are told about."

2) Step "generate_week1" (a crew with six tasks). Append to the END of each task description (put a blank line before the appended text):
   - task "draft_pages": GLOBAL, then LECTURE.
   - task "align_scripts": GLOBAL, then SCRIPT.
   - task "write_quiz": first REPLACE the sentence "Structure each item as YAML: id, objective, stem, options, answer, explanation, variant_of." with "Write it as ONE JSON bank file in the quiz bank format below (it replaces the YAML structure)." Then append GLOBAL, then QUIZ.
   - task "write_lab": first REPLACE the words "each with a rubric in YAML (criterion, points, levels)" with "each with a rubric in the format below". Then append GLOBAL, then LAB.
   - task "fact_check": append this sentence first: "Also check the house rules below were followed (no em dashes, no hard-coded counts, plan tokens used, correct formats) and list each violation." Then append GLOBAL.
   - task "revise_once": append GLOBAL, then the sentence "Keep every file in the formats below.", then LECTURE, QUIZ, LAB.

3) Step "generate_remaining_weeks" (a crew with four tasks):
   - Add a new input to this crew named source_folder with the value ${state.dropbox_source_folder} (keep all existing inputs).
   - task "save_week1_and_write_lectures": append this paragraph, then GLOBAL, LECTURE, SCRIPT: "SOURCE FOR EACH LECTURE: before writing a lecture, read its six scripts and its fact sheet text from lecture_text/WeekNNX/ under the SOURCE folder ({source_folder}); do not open zips. Read one lecture at a time and write it before reading the next. Mark lectures whose pack is missing (2B, 9B, 15B) 'pack missing, needs Kaden review' and write only what the plan supports."
   - task "write_assessments": REPLACE "(shuffled options, at least two variants per question, YAML items with id, objective, stem, options, answer, explanation, variant_of)" with "as ONE JSON bank file per quiz week in the quiz bank format below", and REPLACE "YAML rubrics (criterion, points, levels)" with "rubrics in the format below". Then append GLOBAL, QUIZ, LAB.
   - task "fact_check_weeks": append the sentence "Also list each violation of the house rules below." then GLOBAL.
   - task "revise_and_report": append GLOBAL, then the sentence "Keep every file in the formats below.", then LECTURE, QUIZ.

4) Step "write_exams_and_course_pages": in its input, REPLACE "randomized variants, YAML items;" with "randomized variants, as JSON bank files in the exam format below;". Then append GLOBAL, EXAM, COURSE_PAGES.

5) Step "build_and_check_site": append this to the end of its input: "NOTE: this step only builds a simple HTML PREVIEW and checks links. The official site is built later from the same course/ files by the course's own fixed builder, so do not try to match any final design, and do not report preview-only layout choices as course content."

If a "replace" sentence is not found exactly, tell me which one, and append the new wording instead of guessing.

TEXT BLOCKS (copy exactly)

----- BEGIN GLOBAL (house rules for everything) -----
HOUSE RULES (apply to everything you write):
- Rewrite everything in your own words. Never copy instructor slides or text. The course is called "IST 420"; never name an instructor, term or section.
- Never invent numbers, dates, statistics or quotes. Pulse Fitness numbers come only from the fact sheets. Anything you cannot trace: mark it "needs Kaden review".
- No em dashes anywhere (use commas, colons, periods or parentheses). Define every acronym on first use. Upper-undergraduate reading level, plain confident English, no filler, no TODO.
- Never hard-code counts of weeks, lectures, quizzes, labs or assignments in prose; write the plan token instead, for example [[plan:weeks_word]], [[plan:quizzes]], [[plan:labs]], [[plan:assignments]].
- Canon: Pulse Fitness is a four-studio chain (Riverside, Uptown, Harbor, Eastgate), about 9,000 members, the ClassSpot vendor sunset in 8 months, three disconnected tools (ClassSpot, FitBill, paper equipment binder), PBMS the new system. Booking states: Requested (initial), Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow. Class model: 11 classes (Member, Membership, Studio, ClassSession, Booking, StaffMember with Instructor and PersonalTrainer, PersonalTrainingSession, Equipment, MaintenanceRecord).
- Teach these corrections: Trough (not Through) of Disillusionment; server-based vs client-based vs client-server (two-tier, three-tier, n-tier; three-tier and n-tier are mainstream); MongoDB is a document store with JSON-like documents; Hawthorne effect; conversion plan; include = mandatory reusable behavior, extend = optional or conditional; Scrum is a lightweight framework (Product Owner, Scrum Master, developers).
- Course objectives are CO-1 to CO-11 (see the plan). Tag every learning objective and every quiz item with its CO.
----- END GLOBAL -----

----- BEGIN LECTURE (lecture page format) -----
LECTURE PAGE FORMAT (markdown, one file per lecture, saved as course/lectures/week-NN-a.md or week-NN-b.md):
Start with front matter, exactly these keys, one per line between --- lines: week, lecture (a or b), title, status (deck-based or gap-filled), minutes (60), objectives (for example CO-3, CO-1).
Then H2 sections in EXACTLY this order: Overview (5 to 8 sentences); Why it matters (tie to a real analyst task); Learning objectives (3 to 5 measurable items, each ending with a tag like (CO-3)); Key terms (6 to 12 lines, each "- **Term**: short exact definition."); then one or more concept sections with free titles (H3 allowed; tables and lists allowed); Pulse Fitness worked example (150+ words, one concrete accurate model or table); Common mistakes (3 to 5 items); Check yourself (3 to 5 questions, each with 3 or 4 options, exactly one correct, and a one-line reason); In-class activity (30 minutes, team based: Team size, numbered Steps with minute marks adding to 30, Deliverable, and a Rubric table whose points sum to exactly 25); Summary; What's next; Sources & further reading (at least 2 bullets).
The page must have at least 1,500 words of notes. Add a line "Video: Part 1 to Part 6" with the six video links or "video pending" from the plan. Where a diagram or interactive element belongs, write a directive line such as {{svg: wNNx-name.svg | alt text | caption}} or {{widget: name | caption}} and list it under "needs Kaden review: diagram or widget to be produced separately". Do not write SVG or widget code.
----- END LECTURE -----

----- BEGIN SCRIPT (script and scene notes format) -----
SCRIPT AND SCENE NOTES FORMAT: the six videos already exist, so do NOT write a new 60-minute script. For each lecture write six blocks, one per video part, in order: "PART n: title"; the three to five key points of that part as they appear in the pack script; the figures the pack names for that part (file names from figures_list.txt) and the moment each appears; the matching section of the lecture page. Then a list of mismatches (page sections with no video part, video parts with no page section). Mark any missing video "video pending".
----- END SCRIPT -----

----- BEGIN QUIZ (quiz bank format) -----
QUIZ BANK FORMAT (one JSON file per quiz week, saved as course/quizbank/week-NN.json, covering BOTH lectures of that week, about 10 items, 10 points total):
{"id": "week-04-quiz", "kind": "quiz", "week": 4, "title": "Week 4 Quiz: <topic>", "minutes": 15, "items": [ {"id": "w04-q01", "type": "mc", "points": 1, "week": 4, "lecture": "4a", "ref": "week-04-a#<heading-slug>", "objective": "CO-1", "difficulty": "Comprehension", "variants": [ {"id": "w04-q01-v1", "prompt": "...", "options": [{"id": "a", "t": "..."}, {"id": "b", "t": "..."}, {"id": "c", "t": "..."}], "answer": "b", "explain": "One or two sentences why, naming the lecture section, e.g. See Week 4 Lecture A, Choosing a methodology.", "feedback": {"a": "why a is wrong"}} ] } ]}
Rules: type is mc (one correct id), multi (a list of 2 or more correct ids, never all), numeric (answer, tolerance, unit) or short (grading with groups of keywords, full, review_min, and a model answer). Every item has 2 or 3 variants (changed numbers or scenario, same concept and difficulty) with exactly one correct answer each. 3 to 6 options, unique ids, no duplicate option texts, never "all of the above", "none of the above" or "both a and b", and never refer to an option by letter or position. difficulty is Recall, Comprehension, Application or Analysis (mostly Comprehension and Application, at least one Analysis). ref must be week-NN-x#heading-slug where the slug is the lowercase hyphenated H2 or H3 heading that exists on that lecture page. Mix about 6 mc, 1 or 2 multi, 1 or 2 numeric, 1 short. Scenario-based with Pulse Fitness where possible, never trick questions.
----- END QUIZ -----

----- BEGIN EXAM (exam bank format) -----
EXAM BANK FORMAT: same JSON item format as the quiz bank but "kind": "exam", saved as course/quizbank/midterm.json and final.json, each with a "section" field on every item and points that sum to exactly 100 per exam (items worth 1.5, 2 or 2.5 points). Midterm: about 40 items, 75 minutes, Weeks 1 to 8 only. Final: about 60 items, 110 minutes, cumulative, about 65 percent of points from Weeks 9 to 15. Use new wording and new variants, not copies of the weekly quiz items. Each item still needs ref, objective, difficulty, 2 or 3 variants and an explain that names the lecture section. Only cover weeks that were actually completed.
----- END EXAM -----

----- BEGIN LAB (assignment and lab format) -----
ASSIGNMENT AND LAB FORMAT. Assignment (course/assignments/assignment-0N.md, 100 points, individual, 2 to 5 page deliverable on the Pulse Fitness case): title; a header table (Points, Weight, Assigned, Due, Estimated effort, Objectives assessed, Reading, Submission, Resources); Scenario; Parts A, B, C with point values; a deliverable checklist ("- [ ]" items); a "## Grading rubric (100 points)" table with columns Criterion | Exemplary | Proficient | Developing | Beginning | Pts (the final column numeric, a penalty row written like "-10 max penalty" is allowed); an academic-integrity and AI-use note (AI allowed with a short AI Use note on labs and assignments). Lab (course/labs/lab-0N/README.md and rubric.md): background tied to a lecture; what to implement as a table of functions; how it is graded; how to run the tests; what to submit. Lab grading is 100 points: autograder 70 (score = 70 x tests passing / total), code quality 15, write-up 15, plus a Common deductions list. Labs are Python, standard library only. The grading key is private and must never be placed in a lecture page or quiz.
----- END LAB -----

----- BEGIN COURSE_PAGES (syllabus, schedule and grade weights) -----
SYLLABUS, SCHEDULE AND GRADE-WEIGHT PAGES (derive every number from the course config, never hard-code counts in prose). Grade weights: weekly quizzes 10 percent (lowest 2 dropped), assignments 25 percent, labs 25 percent, midterm 15 percent, final 20 percent, participation and discussion 5 percent (discussion 3 percent with the lowest 1 of 13 prompts dropped, in-class activity 2 percent). Letter grades: A 93 to 100, A- 90 to 92.9, B+ 87 to 89.9, B 83 to 86.9, B- 80 to 82.9, C+ 77 to 79.9, C 70 to 76.9, D 60 to 69.9, F below 60; not curved, may be adjusted upward, never downward. Late work: assignments and labs up to 72 hours late at 10 percent per 24 hours; quizzes no late submissions; exams makeups only for documented conflicts. Generative AI: allowed with attribution on labs and assignments, prohibited on quizzes and exams. Troubleshooting rules (course/troubleshooting/rules.json) are written separately and are not part of this run.
----- END COURSE_PAGES -----

----- BEGIN PLAN_FIX (source layout for the plan step) -----
SOURCE LAYOUT FOR THIS RUN (overrides the file list above where they differ): the lecture packs are ALREADY UNPACKED under ${state.dropbox_source_folder}/lecture_text/. Do not try to open any zip. For each lecture WeekNNX there is a folder lecture_text/WeekNNX/ holding 1_Script_Part1.txt to 1_Script_Part6.txt, figures_list.txt, Pulse_Fitness_Fact_Sheet_LectureNNX.txt (the six fact sheets as text) and the same as a PDF. The course config is course_config.json in the source folder (weeks, lectures, quizzes, assignments, labs, exams, grade weights, objectives). videos.yaml lists the video parts. Read 00_source_index.md in lecture_text/ first. Do NOT read the large file IST420_Course_Spec_for_CrewAI.md; the rules you need are in the house rules the writers receive.
To stay within your context window: read course_config.json, videos.yaml and lecture_text/00_source_index.md in full. For each lecture read ONLY its Pulse_Fitness_Fact_Sheet_LectureNNX.txt and figures_list.txt, and write that lecture's plan entry and digest immediately before moving on. Read a lecture's part scripts only when its fact sheet is missing or too short to digest a part. Packs may be missing for some lectures (2B, 9B, 15B): mark those lectures 'pack missing' and 'needs Kaden review'.
----- END PLAN_FIX -----

After the edits, show me a short summary table: step name, what was added, and confirm the placeholders and models are unchanged.
