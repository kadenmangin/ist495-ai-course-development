# IST 420 Systems Analysis and Design: Complete Course Specification for the CrewAI Regeneration Flow

Compiled November 30, 2026 from the finished IST 420 course website (Pulse Fitness case). This single file describes everything the agents need to rebuild the whole course in the same shape: the facts, the page layouts, the rules for every content type, the quizzes and exams, the grading, the troubleshooting helper, and the checks that decide whether generated work is acceptable.

## How to use this file (read first)

**Goal.** Regenerate the whole course (all lectures, scripts, quizzes, exams, assignments, labs, syllabus, grading, troubleshooting) from the source materials in the Dropbox folder, in the same format as the existing course, so the existing fixed site builder can render it.

**Source-of-truth order (when two things disagree, the higher one wins):**
1. The video files and `videos.yaml` (what was actually recorded).
2. The lecture fact sheets, overview pages and lecture zips in the Dropbox folder (what each lecture teaches).
3. Part 4 of this file (the course plan and the Pulse Fitness canon).
4. The authoring contract in Part B (the exact format of every file).
5. The existing course pages, used only to compare (never copied word for word).

**Rules for the agents:**
- Write **content files only** (markdown, JSON, SVG, widget JS) in the formats in this file. Do **not** write HTML or CSS for the site. A fixed builder turns the content files into pages, so the layout stays identical.
- Never invent numbers, dates, statistics or quotes. Pulse Fitness numbers come only from the case packet in Part C. If something cannot be traced to a fact sheet or the case packet, write it and mark it **"needs Kaden review"**.
- Rewrite everything in your own words. Never copy slide text or the instructor's examples. Never put the instructor's name or a term/section on a page. The course is called "IST 420".
- Never put keys, passwords or tokens in any file. Never publish anything. Never overwrite source files; write to a new output folder.
- No em dashes anywhere in written output (use commas, colons, periods or parentheses).
- Quiz banks and their rubrics are **coupled**: if a written-answer (short) question is added, moved or reworded, its rubric must be regenerated with it. A previous test run showed that rewriting one bank alone breaks the rubric consistency check.
- Run the acceptance checks in Part 12 on the output and report PASS or FAIL per file. A file that fails is not accepted.

**Contents.** Part A: what the course is and how it is organised. Part B: the authoring contract (verbatim). Part C: the Pulse Fitness case (verbatim). Part D: the full syllabus (verbatim). Then the plan tables, per-lecture content map, site layout, quizzes, exams, grading, assignments and labs, troubleshooting, videos, checks and golden examples.

# PART A. COURSE OVERVIEW AND THE COURSE PLAN

## 1. Identity

- **Course:** IST 420 Systems Analysis and Design: An Object-Oriented Approach (Penn State, College of IST). Three credits, fifteen weeks, finals week after.
- **Anchor text:** Dennis, Wixom & Tegarden (DWT), Systems Analysis and Design: An Object-Oriented Approach with UML.
- **Running case (used in every lecture, assignment, lab and exam):** Pulse Fitness, a four-location boutique fitness chain replacing three disconnected tools with one system, PBMS (Pulse Booking & Membership System). Full canon in Part C.
- **Shape:** every week has two lectures (A and B). Each lecture has a six-part narrated video of about one hour in total, a script, a lecture page with diagrams and an interactive widget, ungraded check-yourself questions and a 30-minute team activity. The course has 30 lecture sessions (29 narrated plus the midterm exam session page).
- **Narration pace:** 145 words per minute; target lecture length 60 minutes.
- **Midterm:** Week 9. **Final:** Finals week. Lowest 2 quizzes dropped; lowest 1 discussion post dropped.
- **Plan file:** `course/plan.json` is the single source of truth for the shape. Counts and due dates in text are never typed by hand; pages use tokens like `[[plan:weeks_word]]` (see Part B section 11).

## 2. Course objectives (CO-1 to CO-11)

| Objective | Statement |
|---|---|
| CO-1 | Explain SDLC phases and compare predictive and adaptive methodologies; justify a methodology choice for a context. |
| CO-2 | Assess feasibility (technical, economic, organizational) and produce a business case and project charter. |
| CO-3 | Elicit and document requirements with the five gathering techniques and evaluate their trade-offs. |
| CO-4 | Model functionality with UML use-case diagrams and fully dressed use-case descriptions. |
| CO-5 | Build an object-oriented structural model (class diagram) with attributes, operations, associations, multiplicity and generalization. |
| CO-6 | Build behavioral models (activity, sequence and state machine diagrams) that specify process, interaction and lifecycle. |
| CO-7 | Evaluate custom-build, packaged and outsourced alternatives and justify a design strategy. |
| CO-8 | Design architecture and class/method specifications: layers, coupling, cohesion, connascence, design patterns, contracts, and physical architecture (client-server, cloud, IoT). |
| CO-9 | Design the data management layer (persistence, data access layer, CRUD, ORM) and a usable human-computer interaction layer (wireframes, navigation, input validation). |
| CO-10 | Plan construction, testing, documentation, installation, conversion and organizational change. |
| CO-11 | Analyze the social and organizational context of technology: adoption and diffusion, technology and society, and the social informatics ideas. |

## 3. Weekly plan: every week, its lectures, readings, discussion prompt and what is due

### Week 1: Foundations of technological and information systems

- **Reading:** DWT Ch. 1; Krupczak (2024)
- **Discussion prompt:** Pick a system you use daily. Name its boundary, two inputs and two outputs, and one thing that sits in its environment instead of inside it.
- **Assessment slot:** Quiz 1
- **Assigned:** lab-00 assigned
- **Due:** lab-00 due
- **Lecture 1A: Welcome, how the course works, and the Pulse Fitness case** (source: class deck; 6 video parts, 50 min total)
- **Lecture 1B: Fundamentals: technology, systems and information systems** (source: class deck; 6 video parts, 45 min total)

### Week 2: Technology, society and organizational adoption

- **Reading:** Tornatzky & Fleischer (1990); DWT Ch. 1 (build vs. buy)
- **Discussion prompt:** Think of a technology that was hyped and then disappointed. Where on the hype cycle is it now, and what would move it to the plateau?
- **Assessment slot:** Quiz 2
- **Assigned:** none
- **Due:** none
- **Lecture 2A: Technology and society, diffusion, TOE and the hype cycle** (source: class deck; video pending)
- **Lecture 2B: Social informatics lead-in: technology and society as a two-way process** (source: gap-filled, no deck; video pending)

### Week 3: Planning the project and meeting the SDLC

- **Reading:** DWT Ch. 2, Ch. 1
- **Discussion prompt:** Describe a project at work, school or in your life that was approved without a clear business case. What would a feasibility check have flagged?
- **Assessment slot:** Quiz 3
- **Assigned:** assignment-01 assigned
- **Due:** none
- **Lecture 3A: SDLC context: planning, project initiation, feasibility and the business case** (source: gap-filled, no deck; 6 video parts, 48 min total)
- **Lecture 3B: Introduction to systems analysis and design: the SDLC and analyst roles** (source: class deck; 6 video parts, 51 min total)

### Week 4: Methodologies and requirements determination

- **Reading:** DWT Ch. 1 (methodologies); DWT Ch. 3
- **Discussion prompt:** Which gathering technique would you trust least for a system used by customers outside your company, and why?
- **Assessment slot:** Quiz 4
- **Assigned:** assignment-02 assigned
- **Due:** assignment-01 due
- **Lecture 4A: Systems development methodologies** (source: class deck; 6 video parts, 54 min total)
- **Lecture 4B: Requirements determination** (source: class deck; 6 video parts, 52 min total)

### Week 5: Requirements follow-through and business modelling with UML

- **Reading:** DWT Ch. 3, Ch. 4
- **Discussion prompt:** Pick an everyday service (food delivery, a library, a gym). List two actors and three use cases, and say which one is a system rather than a person.
- **Assessment slot:** Quiz 5
- **Assigned:** assignment-03 assigned, lab-01 assigned
- **Due:** assignment-02 due
- **Lecture 5A: Requirements follow-through: definition document, traceability and as-is vs to-be** (source: gap-filled, no deck; 6 video parts, 50 min total)
- **Lecture 5B: Business modelling and UML: object-oriented ideas and use-case diagrams** (source: class deck; 6 video parts, 54 min total)

### Week 6: Structural modelling: classes and class diagrams

- **Reading:** DWT Ch. 5
- **Discussion prompt:** Choose a noun from your last use case description. Argue whether it should be a class, an attribute or neither.
- **Assessment slot:** Quiz 6
- **Assigned:** assignment-04 assigned, lab-02 assigned
- **Due:** assignment-03 due, lab-01 due
- **Lecture 6A: Structural modelling: objects, classes and class diagrams** (source: class deck; 6 video parts, 50 min total)
- **Lecture 6B: Class diagram practice: CRC cards, aggregation, generalization and common mistakes** (source: gap-filled, no deck; 6 video parts, 49 min total)

### Week 7: Behavioral modelling: activities, interactions and state

- **Reading:** DWT Ch. 4, Ch. 6
- **Discussion prompt:** Describe an object in your life that has a lifecycle (an order, an application, a library book). List its states and one guarded transition.
- **Assessment slot:** Quiz 7
- **Assigned:** lab-03 assigned
- **Due:** lab-02 due
- **Lecture 7A: Behavioral modelling: activity diagrams and sequence diagrams** (source: class deck; 6 video parts, 58 min total)
- **Lecture 7B: State machine diagrams** (source: class deck; 6 video parts, 58 min total)

### Week 8: Moving into design: verification, layers, coupling, cohesion and strategy

- **Reading:** DWT Ch. 7
- **Discussion prompt:** Think of a program or app that broke when one small thing changed. Which design criterion (coupling, cohesion, connascence) explains why?
- **Assessment slot:** Quiz 8
- **Assigned:** lab-04 assigned
- **Due:** assignment-04 due, lab-03 due
- **Lecture 8A: Moving to design: verifying models, layers, coupling, cohesion and design strategies** (source: class deck; 6 video parts, 54 min total)
- **Lecture 8B: Design strategy in depth and design-model review workshop** (source: gap-filled, no deck; 6 video parts, 54 min total)

### Week 9: Midterm review and midterm exam

- **Reading:** Review Weeks 1 to 8
- **Discussion prompt:** 
- **Assessment slot:** Midterm exam
- **Assigned:** none
- **Due:** none
- **Lecture 9A: Midterm review: Weeks 1 to 8** (source: gap-filled, no deck; 6 video parts, 53 min total)
- **Lecture 9B: Midterm exam session** (source: gap-filled, no deck; video pending)

### Week 10: Class and method design

- **Reading:** DWT Ch. 8
- **Discussion prompt:** Write one precondition and one postcondition for a method you have written or used. What happens when the precondition is violated?
- **Assessment slot:** Quiz 10
- **Assigned:** none
- **Due:** lab-04 due
- **Lecture 10A: Class and method design: specifications, patterns, contracts** (source: class deck; 6 video parts, 55 min total)
- **Lecture 10B: Applying patterns and writing method specifications (workshop)** (source: gap-filled, no deck; 6 video parts, 47 min total)

### Week 11: Data management and data access layers

- **Reading:** DWT Ch. 9
- **Discussion prompt:** Pick a data type from your life (photos, grades, messages). Which storage format fits it and which would be a mistake?
- **Assessment slot:** Quiz 11
- **Assigned:** assignment-05 assigned, lab-05 assigned
- **Due:** none
- **Lecture 11A: Data management layer: persistence, files, relational and NoSQL databases** (source: class deck; 6 video parts, 55 min total)
- **Lecture 11B: Data access layer: separation of concerns, mapping, ORM and CRUD** (source: class deck; 6 video parts, 54 min total)

### Week 12: Human-computer interaction layer design

- **Reading:** DWT Ch. 10
- **Discussion prompt:** Pick a form or screen that frustrated you. Which of the six interface principles did it break most?
- **Assessment slot:** Quiz 12
- **Assigned:** lab-06 assigned
- **Due:** lab-05 due
- **Lecture 12A: Human-computer interaction layer: interface principles, navigation, input and output** (source: class deck; 6 video parts, 58 min total)
- **Lecture 12B: Wireframes** (source: class deck; 6 video parts, 49 min total)

### Week 13: Physical architecture layer design

- **Reading:** DWT Ch. 11
- **Discussion prompt:** Name an app you use that must work offline or on a slow connection. Which tier would you keep logic in, and why?
- **Assessment slot:** Quiz 13
- **Assigned:** assignment-06 assigned
- **Due:** lab-06 due
- **Lecture 13A: Physical architecture layer: server-based, client-based and client-server, cloud and IoT** (source: class deck; 6 video parts, 57 min total)
- **Lecture 13B: Deployment diagram workshop and nonfunctional requirements to architecture decisions** (source: gap-filled, no deck; 6 video parts, 53 min total)

### Week 14: System construction and testing

- **Reading:** DWT Ch. 12
- **Discussion prompt:** Think of a bug you hit as a user. At which level of testing (unit, integration, system, acceptance) should it have been caught?
- **Assessment slot:** Quiz 14
- **Assigned:** none
- **Due:** assignment-05 due
- **Lecture 14A: System construction: programming, documentation and testing** (source: class deck; 6 video parts, 61 min total)
- **Lecture 14B: Test planning and defect tracking workshop** (source: gap-filled, no deck; 6 video parts, 57 min total)

### Week 15: Installation, change and social informatics

- **Reading:** DWT Ch. 13; Social informatics readings
- **Discussion prompt:** 
- **Assessment slot:** no quiz
- **Assigned:** none
- **Due:** none
- **Lecture 15A: Installation and operation: conversion, change management and post-implementation** (source: class deck; 6 video parts, 52 min total)
- **Lecture 15B: Social informatics and course synthesis** (source: gap-filled, no deck; video pending)

### Finals week
- **Final exam** (cumulative). **Assignment 06** due. See exams and assignments below.

## 4. Assignments and labs at a glance

| Item | Title | Assigned (week) | Due | Objectives |
|---|---|---|---|---|
| assignment-01 | Feasibility Analysis & Project Charter | 3 | 4 | CO-2 |
| assignment-02 | Requirements Determination Plan & Findings | 4 | 5 | CO-3 |
| assignment-03 | Use-Case Model | 5 | 6 | CO-4 |
| assignment-04 | Class Diagram (Structural Model) | 6 | 8 | CO-5 |
| assignment-05 | Architecture & Data Design | 11 | 14 | CO-8, CO-9 |
| assignment-06 | UI Design & Installation/Conversion Plan | 13 | finals | CO-9, CO-10, CO-11 |
| lab-00 | Environment Setup | 1 | 1 | (setup, credit/no-credit) |
| lab-01 | Use-Case Model Validator | 5 | 6 | CO-4 |
| lab-02 | Class Diagram Checker | 6 | 7 | CO-5 |
| lab-03 | State Machine Engine | 7 | 8 | CO-6 |
| lab-04 | Coupling & Cohesion Analyzer | 8 | 10 | CO-8 |
| lab-05 | CRUD/DAL Prototype (SQLite) | 11 | 12 | CO-9 |
| lab-06 | UI Wireframe & Form Validator | 12 | 13 | CO-9 |


# PART B. AUTHORING CONTRACT (VERBATIM: THE EXACT FORMAT OF EVERY CONTENT FILE)

This is the contract the existing course was built to and checked against. Follow it exactly. Where it says `scripts/site/...` it names a checker that can be run on your output (see Part 12).

## Authoring contract text

This is the contract for everything under `course/lectures/`, `course/quizbank/` and the lecture widgets and diagrams. It exists so any author (human or agent) can write one lecture and have it pass the same checks as the others. `course/plan.json` is the single source of truth for the course shape; counts, weeks and due dates are derived from it. Never hand-type a count in prose.

## 0. Quick start for one lecture

For lecture `4b` you write these files and nothing else:

| File | What |
|---|---|
| `course/lectures/week-04-b.md` | the lecture page (section 3) |
| `course/lectures/scripts/week-04-b-script.md` | the 60-minute video script (section 6) |
| `course/lectures/diagrams/w04b-*.svg` | one or more static diagrams (section 4) |
| `docs/assets/widgets/<widget-name>.js` | the interactive element(s) (section 5) |
| `course/quizbank/week-04.json` | once per week, covering both lectures (section 7) |

Run these until clean:

```bash
source course/.venv/bin/activate
python3 scripts/site/lecture_check.py 4a 4b      # lecture markdown contract
python3 scripts/site/script_tools.py 4a 4b       # script contract; also writes scenes.json, narration.txt, .vtt
python3 scripts/site/bank.py week-04             # quiz bank contract
node scripts/dev/widget_smoke.js <widget-name>   # mounts the widget in jsdom, clicks every control, fails on errors or network use
```

The widget smoke test needs the dev dependencies once: `cd scripts/dev && npm install`. They are already installed in this checkout.

Do not edit `course/plan.json`, `scripts/site/*`, `docs/assets/style.css`, `docs/assets/lecture.css`, `docs/assets/widgets-core.js` or another lecture's files. If you need something changed there, say so in your final report instead of editing.

## 1. Sources, originality and accuracy

- Topics, sequence and depth come from the instructor's class decks and notes in `reference/class_decks/*.txt` and `reference/my_notes.txt` (not published; local only). Gap-filled lectures (`source: gap` in plan.json) have no deck: draft them from the notes, from our existing course content in `course/legacy/lectures/`, and from the textbook topics.
- **Rewrite everything in your own words.** Do not copy slide text, slide images or the instructor's examples. Draw your own diagrams. A checker (`scripts/site/check_originality.py`) compares published text against the reference files and fails on shared runs of eight or more words.
- Never put the instructor's name, a term, or section branding on any page. The course is "IST 420".
- Where the deck cites a source, cite the same source in "Sources & further reading". Known sources: Dennis, Wixom & Tegarden (DWT) *Systems Analysis and Design: An Object-Oriented Approach with UML*; Krupczak (2024) *Understanding Technological Systems*; Arnold & Wade (2015) systems thinking definition; Boell & Cecez-Kecmanovic (2015) what is an information system; Tornatzky & Fleischer (1990) *The Processes of Technological Innovation*; Gartner Hype Cycle; the Agile Manifesto; the Gang of Four design patterns; Hofstede's cultural dimensions. Cite only what you actually use and describe each in a few words.
- **Do not invent facts, statistics, dates or quotes.** If a number is not in a source or in the Pulse Fitness case packet, do not add it. Our case is fictional, so Pulse Fitness numbers must come from `course/assignments/CASE-pulse-fitness.md` or be clearly labeled as an illustrative assumption for the exercise.
- Teach the corrected versions listed in section 8.

## 2. The running case: Pulse Fitness (canon)

Read `course/assignments/CASE-pulse-fitness.md` first. The canonical models are fixed and must stay consistent everywhere:

- **Class model** (11 classes, 9 associations): Member, Membership, Studio, ClassSession, Booking, StaffMember (superclass) with Instructor and PersonalTrainer, PersonalTrainingSession, Equipment, MaintenanceRecord. See `course/assignments/assignment-04-solutions.md`.
- **Booking state machine** (also Lab 03): states Requested (initial), Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow. Transitions: Requested to Confirmed on capacityChecked [seats available]; Requested to Waitlisted on capacityChecked [class full]; Waitlisted to Confirmed on spotOpened [next in line]; Waitlisted to Cancelled on memberCancels; Confirmed to Cancelled on memberCancels [before class start]; Confirmed to CheckedIn on checkIn [on class day, before class end]; Confirmed to NoShow on classEnds [never checked in]; CheckedIn to Completed on classEnds. A *Membership* lifecycle (for Week 7B) is new; keep it consistent with the case packet's membership tiers and do not contradict the Booking machine.
- **Use cases and actors:** see `course/assignments/assignment-03-solutions.md`.
- Mirror the structure of the real class's in-class activities, but always with Pulse Fitness scenarios. Never switch to a library case.
- Other canon: four studios, ClassSpot sunset deadline of 8 months, the PBMS project, the three disconnected tools, the stakeholder roster. Use `course/legacy/lectures/` for earlier phrasing of the same facts.

## 3. Lecture page contract (`week-NN-a.md` / `week-NN-b.md`)

Front matter first (exactly these keys, one per line):

```
---
week: 4
lecture: b
title: Requirements determination
status: deck-based
minutes: 60
objectives: CO-3, CO-1
---
```

`status` is `deck-based` or `gap-filled` (must match plan.json `source`). `objectives` lists the course objectives (keys of `objectives` in plan.json) the lecture advances. The page builder adds the title bar, badge, video panel, in-page navigation and the links to the script, transcript and outline; do not write those.

Body: H2 sections in **exactly this order**. Concept sections (any number, at least one, free titles) go between Key terms and the worked example, in the same order as the script's segments.

1. `## Overview` : 5 to 8 sentences, plain language.
2. `## Why it matters` : tie to a real analyst task.
3. `## Learning objectives` : 3 to 5 measurable objectives as a list; **each ends with a tag** like `(CO-3)`.
4. `## Key terms` : 6 to 12 lines, each `- **Term**: short exact definition.`
5. `## <concept section>` ... : the teaching content. H3 sub-headings allowed. Tables and lists allowed. Fenced code allowed.
6. `## Pulse Fitness worked example` : one concrete, accurate model or table, 150+ words, mentions Pulse Fitness.
7. `## Common mistakes` : 3 to 5 list items.
8. `## Check yourself` : 3 to 5 `{{check}}` blocks (below).
9. `## In-class activity` : see below.
10. `## Summary`
11. `## What's next`
12. `## Sources & further reading` : at least 2 bullets.

Whole page: at least 1,500 words of notes, no em dashes anywhere (use commas, colons, periods or parentheses), define every acronym on first use, upper-undergraduate reading level, confident plain English with no filler. No images by markdown or `<img>`; use directives. No `TODO`, `TBD` or lorem ipsum. No external `src` or scripts.

### Directives (each on its own line)

```
{{svg: w04b-technique-heatmap.svg | Alt text describing the diagram | Caption shown under the figure}}
{{widget: requirement-sorter | Caption describing what the learner can do}}
```

- svg: a file in `course/lectures/diagrams/`. Needs a real alt text and caption. At least **one svg** per lecture.
- widget: a file `docs/assets/widgets/<name>.js` that registers `<name>`. At least **one widget** per lecture (an interactive or animated element). Anchors created: `fig-<file stem>` and `widget-<name>`.

### Check yourself blocks (ungraded, instant feedback)

```
{{check
q: Which statement describes a non-functional requirement?
a: The system lets a member cancel a booking
a: Check-in must complete in under two seconds | correct
a: The system sends a confirmation email
why: Response time is a quality of how the system behaves, not a function it performs.
}}
```

Exactly one `| correct`; 3 or 4 options; `why:` is required.

### In-class activity

30 minutes, team based, Pulse Fitness. Use these labels so the checker and students can find them: **Team size**, **Steps** (numbered, with minute marks adding to 30), **Deliverable**, and a **Rubric** table whose last column is numeric points summing to exactly **25**:

```
| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | ... | 10 |
| Pulse Fitness fit | ... | 8 |
| Clarity | ... | 7 |
```

The activity counts toward the 2% in-class participation component, not the quizzes.

### Anchors

Every H2 and H3 heading becomes an anchor id (lowercase, hyphenated, punctuation removed): `## Pulse Fitness worked example` is `#pulse-fitness-worked-example`. Quiz items link to these.

## 4. Static diagrams (SVG)

Draw your own. Use accurate UML notation (open/hollow arrowheads, correct multiplicity placement, guards in brackets, stereotype guillemets). Use `scripts/site/svgkit.py`, which draws classes, actors, use cases, states, activity nodes, lifelines, nodes, components and every UML arrow kind with the site's theme classes:

```python
import sys; sys.path.insert(0, "scripts/site")
from svgkit import Diagram
d = Diagram(640, 260, title="Member books a class", desc="Use-case diagram: Member association to Book a class")
m = d.actor(70, 130, "Member")
uc = d.usecase(330, 130, 110, 34, "Book a class")
d.arrow(m, uc, kind="association")
d.save("course/lectures/diagrams/w05b-example.svg")
```

Keep generator scripts you write in `course/lectures/diagrams/src/` (optional) and commit the resulting `.svg`. Rules: `viewBox` present, `<title>` and `<desc>` present, no fixed width or height, **no hard-coded colours** (use classes `dg-box`, `dg-accent`, `dg-good`, `dg-bad`, `dg-warn`, `dg-text`, `dg-muted`, `dg-mono`, `dg-line`, `dg-dash`), no images, scripts or external URLs. Text must stay readable at phone width: font sizes of 12 to 14 in a viewBox no wider than about 760.

## 5. Widgets (interactive or animated)

One JS file per widget in `docs/assets/widgets/<name>.js`, registered with `ISTW.register("<name>", function (root, ctx) {...})`. Study `docs/assets/widgets/_reference.js` and `docs/assets/widgets-core.js`. `ctx` gives `el`, `svg`, `clear`, `css` (inject styles once), `store` (safe localStorage), `slider`, `button`, `reduced` (prefers-reduced-motion), `uid`.

Requirements:

- Fully offline: no network, no CDN, no external fonts or images. Vanilla JS only.
- Works in light and dark mode: colour only through CSS variables (`var(--accent)`, `var(--surface-2)`, `var(--ink)`, `var(--correct)`, `var(--incorrect)`, `var(--partial)` and friends) or the `dg-*` classes. Inline SVG, not canvas, unless you have a reason.
- Works at 375 px width: use `viewBox` and `width:100%`, wrap controls, no horizontal page scroll.
- Keyboard operable: real `<button>`s, labels on inputs, visible focus (the site provides it), result text in an `aria-live="polite"` element.
- Respect `ctx.reduced`: no looping animation when it is true (step instead of animate).
- Never hard-code schedule facts in a widget (weeks, due dates, quiz weeks, counts). Read `window.ISTW_PLAN` (injected by the page builder from plan.json: `weeks`, `quiz_weeks`, `labs`, `assignments`, `midterm_week`, `final_label`, `final_late_weeks`).
- Teach something specific from this lecture with Pulse Fitness content; not decoration. Show a one-line instruction (`widget-help`) and a result line (`widget-out`).
- Must not throw on load or on any interaction, and must contain at least one real control (button, slider, select, checkbox). The smoke test (`node scripts/dev/widget_smoke.js <name>`) enforces this and also rejects `fetch`, `XMLHttpRequest`, external URLs, `getBBox` and `getComputedTextLength` (jsdom cannot measure text; size things yourself). Drag and drop is welcome but every drag action needs a button or keyboard equivalent.

If two lectures want the same widget, only the lecture named in plan.json for that widget writes it.

## 6. Script contract (`course/lectures/scripts/week-NN-a-script.md`)

The script is what the 60-minute video is made from. Narration is spoken text; the checker computes word counts, runtimes and timestamps and rewrites the header, scene headings and chapter list for you (`script_tools.py` runs in fix mode by default), then generates `-scenes.json`, `-narration.txt` and a placeholder `.vtt`.

Format (the parser is strict about the `##` and `###` lines and the `FIELD:` labels):

```
# Week 04 · Lecture B script: Requirements determination

STATUS: deck-based
WORDS: 0
RUNTIME: 0:00

## SEGMENT 1 [cold-open]: A phone call from the front desk
### Scene 1
VISUAL: [slide] Title card, then the front-desk photo placeholder with a missed-booking alert.
MOTION: Title builds in on "Pulse Fitness"; the alert slides in on "missed booking".
AVATAR: Picture-in-picture bottom-right, warm and direct.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Expand PBMS on first use.
NARRATION: Monday morning at the Riverside studio...
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
...
## ON-SCREEN TEXT INVENTORY
- Title card: ...
## ASSETS NEEDED
- Export diagram w04b-technique-heatmap.svg from the site
## CHAPTER LIST
(generated)
```

**Segment kinds and order:** `[cold-open]` (about 60 to 90 s), `[objectives]` (about 45 s), then 5 to 7 `[content]` segments of about 6 to 9 minutes each, **exactly two** `[pause]` segments placed between content segments, one `[example]` (Pulse Fitness worked example, 6 to 10 min), one `[mistakes]` (about 3 min), one `[summary]` (about 2 min, with a preview of the next lecture). Segment numbers run 1..N.

**Every content segment ends with a recap scene** marked `ROLE: recap` (about 20 seconds, 40 to 70 words).

**Pause scenes** (inside a `[pause]` segment) add three fields: `PAUSE:` (seconds of silent countdown, 90 to 150), `QUESTION:` (shown on screen), `REVEAL:` (the answer revealed on screen at the end). The pause scene's own NARRATION is only a short setup (under 80 words) like "Pause the video and try this." The next scene's narration explains the answer.

**Scenes:** numbered 1..N across the whole script. Narration per scene: 45 to 120 seconds (about 110 to 200 words) and **at most 1,200 characters**, so each scene can be pasted into an avatar or text-to-speech tool alone. Recap scenes are 12 to 30 seconds.

**Fields (all required, none empty):** `VISUAL:` starts with a type tag in square brackets, one of `[slide] [diagram-build] [side-by-side] [whiteboard] [flow-animation] [screen-recording] [chart] [timeline] [pause-card] [avatar-only]`; then what is on screen. `MOTION:` how it moves, with cues written like `on "phrase"` (at least **three cues per content and example segment**). `AVATAR:` layout (full-screen presenter, picture-in-picture bottom-right, or voice-only over visuals) plus expression note. `CAPTION NOTES:` terms to spell exactly and acronyms to expand on first use. `NARRATION:` the exact words. `TRANSITION:` cut, dissolve or push.

**Narration rules:** written to be spoken: contractions fine, short sentences, no bullet fragments, **no parentheses, no em dashes, no markdown, no URLs, no tables**. Spell out numbers and symbols the way they are said ("two-tier", "plus or minus"). Expand acronyms on first use.

**Mix the visuals on purpose:** use at least **four different visual types** in a lecture: slides, diagram build-ups, side-by-side comparisons, a running Pulse Fitness whiteboard that grows across the lecture, animated flows (message arrows, data moving through tiers), screen recordings of the site's own widgets (name the widget), and timelines or charts where numbers help.

**Budget:** 7,500 to 8,500 narrated words in total (about 145 words per minute) plus the two silent pauses gives a runtime of 57 to 63 minutes. Segment lengths must fall inside the limits in `script_tools.py` (`LIMITS`). No padding: the length must come from real teaching (worked reasoning, Pulse Fitness examples, contrasts, short stories), not repetition.

**Bottom sections, written by you:** `## ON-SCREEN TEXT INVENTORY` (at least 5 bullets) and `## ASSETS NEEDED` (at least 3 bullets: diagrams to export from the site, widgets to screen-record, B-roll ideas). `## CHAPTER LIST` is generated.

`STATUS:` is `deck-based` or `gap-filled, review needed`, matching the plan.

Write long scripts in several chunks if needed (for example `week-04-b-script.part1.md`, `.part2.md`, ... then `cat` them into the final file and delete the parts). Only the final `week-NN-x-script.md` may remain.

## 7. Quiz and exam banks (`course/quizbank/*.json`)

One bank per quiz week (`week-NN.json`, about 10 items covering **both lectures of that week**), plus `midterm.json` (about 40 items from Weeks 1 to 8) and `final.json` (about 60 items, about 65% of points from Weeks 9 to 15). Quiz weeks come from `quiz_weeks` in plan.json.

```json
{
  "id": "week-04-quiz",
  "kind": "quiz",
  "week": 4,
  "title": "Week 4 Quiz: Methodologies and requirements",
  "minutes": 15,
  "items": [
    {
      "id": "w04-q01",
      "type": "mc",
      "points": 1,
      "week": 4,
      "lecture": "4a",
      "ref": "week-04-a#methodology-picker",
      "objective": "CO-1",
      "difficulty": "Comprehension",
      "variants": [
        {
          "id": "w04-q01-v1",
          "prompt": "Pulse Fitness has fuzzy requirements and a user group available every day. Which approach fits best?",
          "options": [{"id": "a", "t": "Waterfall"}, {"id": "b", "t": "Agile"}, {"id": "c", "t": "Throwaway prototyping only"}],
          "answer": "b",
          "explain": "Fuzzy requirements with constant user access favor an adaptive method. See Week 4 Lecture A, the methodology picker.",
          "feedback": {"a": "Waterfall assumes stable requirements fixed up front.", "c": "Prototypes help but do not by themselves deliver a system."}
        },
        { "id": "w04-q01-v2", "...": "a second variant with new numbers or scenario, same concept and difficulty" }
      ]
    }
  ]
}
```

Rules (checked by `scripts/site/bank.py` and the pytest suite):

- `type`: `mc` (one correct option id), `multi` (a list of 2 or more correct ids, never all), `numeric` (`answer` number, `tolerance`, `unit`, use `""` for unitless), `short`.
- Every item has **2 or 3 variants**: changed numbers, scenario wording or example, same concept and difficulty, exactly one correct answer each. Where an item reads a diagram, put the diagram in the variant's `context` (inline SVG or a small HTML table) and change the diagram between variants.
- MC and multi: 3 to 6 options per variant, ids unique within the variant, **no duplicate option texts, no "all of the above", "none of the above", "both a and b"** (they break shuffling). Options are shuffled per attempt, so never refer to an option by letter or position in prompts or explanations.
- `explain` is required on every variant: one or two sentences saying why the answer is right and **naming the lecture section** ("See Week 4 Lecture B, Requirement quality"). `feedback` (optional) maps wrong option ids to a short reason.
- `ref` must be `week-NN-x#anchor` and the anchor must exist in that lecture (H2 or H3 slug, `fig-...`, or `widget-...`). `lecture` matches the ref.
- `objective` is a valid key from plan.json `objectives`. `difficulty` is Recall, Comprehension, Application or Analysis (mostly Comprehension and Application; at least one Analysis per quiz).
- Short answer: `grading` has `groups` (a list of keyword groups, each a list of synonyms matched case-insensitively as substrings), `full` (number of groups that must match for full credit) and optional `review_min` (default 1): matching at least `review_min` but fewer than `full` groups marks the answer **needs instructor review**; matching fewer than `review_min` is incorrect. Also give a `model` answer (HTML allowed).
- Quizzes sum to 10 points (usually ten 1-point items). Midterm and final items sum to 100 points per exam (mix of 1.5, 2 and 2.5 point items); the final's points weight Weeks 9 to 15 at about 65%.
- No em dashes, no TODO. Keep prompts self-contained, scenario-based where possible (Pulse Fitness), never trick questions. Do not copy the instructor's examples.
- Midterm and final may reuse concepts from the weekly banks but use new wording and new variants.

## 8. Corrections to teach (the instructor's notes and some slides contain errors)

Apply these in every lecture, script and bank where the topic comes up. If you disagree with one, say why in your report instead of skipping it.

- It is the **Trough** of Disillusionment (not "Through").
- Architectures: **server-based**; **client-based** (clients do presentation, application and data-access logic; the file server only stores files); **client-server**, which comes as two-tier, three-tier and n-tier. The notes labelled the two-tier client-server layout "client-based" and called it "most common today". The mainstream pattern today is three-tier or n-tier client-server (and cloud).
- NoSQL document stores: **MongoDB** (not "Mango"), **JSON-like** documents, **time-series** databases. MongoDB is a document store, not an "object-oriented database".
- Scrum: a lightweight framework with defined roles (Product Owner, Scrum Master, developers) and self-managing teams. Do not teach "the most chaotic SDLC"; that is an opinion.
- **Hawthorne** effect (spelling). **Conversion plan** (not "conversation plan").
- Hardware specification examples must use realistic specs (for example Intel Core i5 or i7). Never repeat impossible values.
- Connascence and the levels of encapsulation are garbled in the notes. Check against DWT's definition (connascence: two components are connascent if a change to one requires a change to the other to preserve correctness; strength, locality and degree; static versus dynamic forms; stronger forms across larger distances are worse). If you cannot confirm a detail, write a visible note "verify against DWT" in the page rather than inventing.
- **Include** = mandatory, reusable behavior of the base use case. **Extend** = optional or conditional behavior added at an extension point. Keep these exactly.
- State machine **defer** events are held in a pool until a state that can handle them.
- Anything else you find inaccurate while writing: fix it and list it in your report.

## 9. Style

Confident, plain English, no filler. Define every acronym on first use. Upper-undergraduate reading level. No em dashes (use commas, colons, periods, parentheses). Use accurate UML notation in every diagram. Say "systems analyst", "stakeholder", "use case" consistently. Prefer short paragraphs, concrete Pulse Fitness examples and worked reasoning over lists of definitions.

## 10. Reporting

When you finish, reply with a short report: files written, checker results (paste the last lines of `lecture_check.py`, `script_tools.py`, `bank.py`), anything you were unsure about, any accuracy problems you found in the source material, and any change you want made to shared files.

## 11. Course counts: use plan tokens, never hand-type them

Lecture pages and scripts must not hard-code course facts that come from `course/plan.json` (number of weeks, lectures, quizzes, labs, assignments, dropped quizzes, and so on). Write a token instead and the build fills it in (in the page, in `scenes.json` and in `narration.txt`; the token stays in your source file):

```
The semester has [[plan:weeks_word]] weeks. There are [[plan:quizzes]] quizzes and the lowest [[plan:quiz_drop_word]] are dropped.
```

Keys: `weeks`, `lectures`, `video_lectures`, `quizzes`, `quiz_drop`, `quizzes_counted`, `assignments`, `labs`, `gap_lectures`, `deck_lectures`, `midterm_week`, `final_week`, `discussion_prompts`, `discussion_drop`, `course_code`, `case`. Every numeric key also has a spoken-word twin with the `_word` suffix (`weeks_word` gives "fifteen"). `lecture_check.py` flags hand-typed counts that equal a real plan value (for example "fifteen weeks" or "13 quizzes"). Which week a topic is taught or something is due is not a count: write it plainly (but prefer pointing at "the week overview" for due dates, which are generated).


# PART C. THE PULSE FITNESS CASE PACKET (VERBATIM: CANON FOR EVERY FACT)

# Case Packet — Pulse Fitness "Booking & Membership System" Project

**IST 420: Systems Analysis and Design** · Shared case for all assignments, labs, and exams
**Version 1.0 — posted Week 1.** Later assignments add detail; nothing here is contradicted later. When an assignment gives a number that conflicts with your assumptions, the assignment wins.

> This is a fictional company built for coursework. Any resemblance to a real fitness chain is coincidental.

---

## 1. The company

**Pulse Fitness** is a boutique fitness studio chain with **four locations** in a mid-size metro area: **Riverside**, **Uptown**, **Harbor**, and **Eastgate**. Founded in 2014, Pulse now has roughly **9,000 active members** across all four studios.

| Attribute | Value |
|---|---|
| Locations | 4 (Riverside, Uptown, Harbor, Eastgate); a 5th (**Northside**) is planned to open in ~10 months |
| Active members | ~9,000 total, roughly 2,000–2,600 per studio |
| Offerings | Group classes (yoga, cycling, HIIT, strength, Pilates), personal training, open equipment access |
| Staff | ~20 front-desk associates, ~35 instructors (mostly part-time/contract), ~12 personal trainers, 4 equipment/facilities coordinators (one per studio), 4 studio managers, a small corporate team (owner/GM, 2 ops staff, 1 bookkeeper) |
| Classes | ~40 group classes/week per studio, average capacity 20 |

Culture notes: instructors are loyal to the brand but skeptical of "corporate software" — several built personal followings on the current consumer booking app and worry a new system will disrupt their regulars. Front-desk staff turn over often (mostly part-time college students) and need software that is fast to learn. Studio managers want visibility corporate currently can't give them.

---

## 2. Why now — the problem

1. **Vendor sunset, forced timeline.** Class booking currently runs on **ClassSpot**, a consumer-grade scheduling app never designed for multi-location businesses. ClassSpot is discontinuing its small-business tier in **8 months**; after that date Pulse has no booking system unless it migrates.
2. **Booking chaos.** ClassSpot has no real waitlist or cross-studio visibility. Members double-book, popular classes silently overfill, and the front desk fields an estimated **150+ complaints per month** about booking problems. Class no-show rate is ~12%, partly because there's no reliable cancellation/waitlist flow.
3. **No equipment visibility.** Each studio tracks equipment condition on a paper binder plus an occasionally-updated spreadsheet. Corporate has no company-wide view of what's broken, what's under warranty, or what needs replacing; members sometimes discover broken equipment before staff do.
4. **Three disconnected tools.** Membership billing runs on **FitBill** (a payments-focused package), booking on ClassSpot, equipment on paper — none of the three talk to each other. Front-desk staff re-enter the same member information in two systems.
5. **Growth is blocked on this.** The planned Northside studio can't reasonably launch on the current patchwork; corporate wants one system that scales to a 5th (and eventual 6th) location.

---

## 3. The project

**Name:** Pulse Booking & Membership System (**PBMS**).
**Sponsor:** Renee Okafor, Owner/GM.
**Systems analyst / project lead (the role you occupy in the assignments):** reports to the sponsor.
**Steering stakeholders:** the 4 studio managers, the corporate ops lead, and (once selected) a vendor or development partner.

### Scope (a single integrated system)
- **Membership management** — signup, plan/tier changes (Basic / Premium / Elite), freezes, cancellations, renewal billing (billing *processing* may still integrate with a payment gateway; Pulse does not want to rebuild payment processing itself).
- **Class scheduling & booking** — a member-facing booking experience (app or mobile-responsive web) with real waitlists and cross-studio visibility; an instructor/manager-facing schedule-management view.
- **Front-desk check-in console** — fast check-in against a member's booking, walk-in handling, personal-training session check-in.
- **Equipment tracking** — an inventory of major equipment per studio with condition status and maintenance history, replacing the paper binder.
- **Reporting** — cross-studio utilization (class fill rates, no-show rates, equipment downtime) for corporate.

### Explicitly out of scope
Rebuilding payment/card processing (Pulse keeps its existing payment gateway relationship and PBMS integrates with it, not replaces it), a public marketing website, a loyalty/rewards points program, franchise/multi-owner support (Pulse is single-owner), and nutrition/wellness-tracking features. These may be revisited in a future phase.

### Hard constraints
- **Booking must be live at all locations before ClassSpot's small-business tier sunsets — 8 months from project start.** This date does not move.
- **One-time project budget ceiling: $310,000.** Ongoing hosting/subscription costs are a separate operating line, out of the one-time budget.
- **No disruption to active bookings during go-live** — members must not lose existing reservations; conversion must be phased or parallel-run, not a single flip.
- **Must support the Northside studio opening** (~10 months out), meaning the data model and architecture must add a 5th (and future) location without a redesign.

### Key assumptions (as of Version 1.0)
- Pulse's existing payment gateway (assume a Stripe-like provider) has a usable API; PBMS integrates with it rather than replacing it.
- Front-desk and instructor staff have basic computer literacy but limited patience for complex software — training time is a real constraint, not an afterthought.
- Corporate has **not yet decided** custom-build vs. packaged vs. outsourced — that decision is explicitly Week 8 (Lectures A and B, design strategy) territory, not pre-made in this packet.
- Wi-Fi and basic networking exist at all studios but were not built with a business-critical system in mind; architecture decisions should not assume enterprise-grade connectivity.

---

## 4. Timeline shape (indicative, not a schedule)

| Phase | Rough window |
|---|---|
| Project initiation, feasibility, planning | Months 1–2 |
| Requirements determination | Months 2–3 |
| Analysis (use-case, class, behavioral models) | Months 3–4 |
| Design-strategy decision (build/buy/outsource) | Month 4 |
| Architecture, data, and UI design | Months 4–6 |
| Construction and testing | Months 5–7 |
| Installation & conversion (phased by studio) | Months 7–8 |

Assume the project starts **Month 1 = project kickoff**; the hard ClassSpot deadline falls at **Month 8**.

---

## 5. Indicative cost picture (for planning; refine in your assignments)

| Category | Rough one-time cost |
|---|---|
| Analysis & design effort | $55,000 |
| Core build or license (build/buy/outsource dependent) | $140,000 |
| Data migration (membership, booking history, equipment records) | $30,000 |
| Front-desk hardware (tablets/kiosks, 4 studios) | $18,000 |
| Testing & QA | $25,000 |
| Training & change management | $20,000 |
| Project management & contingency | $22,000 |
| **Indicative total** | **≈ $310,000** (against the $310K ceiling) |

---

## 6. Stakeholder roster (starter — expand in later assignments)

| Stakeholder | Role / interest | Notes |
|---|---|---|
| Renee Okafor | Sponsor, Owner/GM | Wants the ClassSpot deadline hit and members retained; watching the budget closely |
| Studio managers (4) | Run day-to-day operations per location | Want visibility and a system that doesn't slow down the front desk |
| Front-desk associates (~20) | Use the check-in console constantly | High interest, low formal power; fast turnover means training must be simple |
| Instructors (~35) | Teach classes, some manage their own following | Attached to ClassSpot; worried about losing regulars or flexibility |
| Personal trainers (~12) | Book 1:1 sessions | Want session scheduling that doesn't conflict with class bookings |
| Equipment/facilities coordinators (4) | Track and maintain equipment | Currently invisible to corporate; want the new system to reduce paperwork, not add it |
| Members (~9,000) | End users of the booking experience | High interest, no formal power; vote with their feet (cancel membership) if the experience gets worse |
| Corporate ops lead | Wants cross-studio reporting | Needs utilization and equipment-downtime visibility |
| Payment gateway provider | External dependency | PBMS integrates with, does not replace |
| Candidate vendors / dev partners | Packaged-software vendors and outsourcing firms bidding for the build-vs-buy decision | Introduced formally in Week 8 Lectures A and B |

---

## 7. A few concrete numbers you may reuse

- Classes per week (all studios): **~160** (≈40/studio); average class capacity: **20**.
- Current monthly booking-related complaints: **~150**; target after PBMS: **under 40**.
- Current no-show rate: **~12%**; industry-typical target with a working waitlist/reminder system: **~6–8%**.
- Major equipment items per studio: **~35** (treadmills, bikes, racks, benches, specialty machines).
- Membership tiers (illustrative): **Basic** (off-peak, no personal training discount), **Premium** (any class, small PT discount), **Elite** (any class + priority waitlist + larger PT discount).
- Front-desk check-ins per studio per day: **~180** on weekdays, **~250** on weekends.

---

*End of Case Packet v1.0.*


# PART D. THE FULL SYLLABUS (VERBATIM: POLICIES, GRADING, SCHEDULE)

Bracketed placeholders ([Instructor Name], [Term Year], and so on) stay as placeholders; the instructor fills them in before publishing.

# IST 420: Systems Analysis and Design — An Object-Oriented Approach

**College of Information Sciences and Technology, The Pennsylvania State University**
Instructor: [Instructor Name]
Term: [Term Year] · Credits: 3 · Format: [In person, 2 × 75 min/week] · Prerequisites: [an introductory programming course; junior standing in IST or a related major]

> Placeholders in brackets (term, meeting times, room, instructor, office hours, LMS links) are set by
> the instructor before publishing. Course content is modeled on Penn State IST 420; everything else
> is complete.

---

## 1. Course Description

Every information system starts as a business problem someone has to understand before anyone can build anything. This course teaches the discipline of **systems analysis and design** — how to investigate a business need, model it precisely using the Unified Modeling Language (UML), and turn that model into an architecture, a database, an interface, and a working, tested, installed system.

The course follows the **object-oriented approach**: systems are modeled as interacting objects (use cases, classes, states, sequences) rather than as flowcharts of data moving between processes. Students practice the full systems development life cycle (SDLC) — planning, analysis, design, implementation — on a single running case study: **Pulse Fitness**, a four-location boutique fitness studio chain (group classes, personal training, equipment) replacing its patchwork of spreadsheets, a consumer scheduling app never meant for business use, and a paper equipment-maintenance log with a custom-built **Pulse Booking & Membership System (PBMS)** — one system for membership, class booking, and equipment tracking across all four studios.

The course is methodology-aware rather than methodology-dogmatic: students compare Waterfall, Rapid Application Development (RAD), Agile approaches (XP, Scrum), DevOps, and the Unified Process, and learn to justify a methodology choice rather than assume one is universally correct. Several labs use short Python programs to build the kind of tooling a systems analyst or developer relies on (a use-case model validator, a class-diagram checker, a finite-state-machine engine, a coupling/cohesion analyzer, a minimal data access layer). No prior Python beyond one introductory programming course is assumed; every lab ships with starter code and a worked solution.

<!-- BEGIN:course-shape -->
The course runs fifteen weeks. Every week has two lectures (A and B), and each lecture has a narrated one-hour video, a script, interactive diagrams, ungraded check-yourself questions and a 30-minute team activity. That is 29 narrated lectures plus an exam session. 11 of the 30 sessions were drafted without a class deck and are marked as gap-filled drafts until reviewed.
<!-- END:course-shape -->

**Anchor text:** Alan Dennis, Barbara Haley Wixom, and David Tegarden, *Systems Analysis and Design: An Object-Oriented Approach with UML* (Wiley), 5th or 6th edition. **Chapter numbers in this syllabus follow the common 5th/6th edition layout but are not held with high confidence** — this textbook has reorganized its chapters across editions, so verify chapter references against the edition you adopt before publishing. Supplemental readings (Krupczak, *Understanding Technological Systems*; Tornatzky & Fleischer on technology adoption; social informatics papers; the OMG UML plain-language guides) are listed in each lecture's *Sources & further reading* block.

---

## 2. Learning Objectives

<!-- BEGIN:objectives -->
By the end of the course, a successful student can:

1. **CO-1.** Explain SDLC phases and compare predictive and adaptive methodologies; justify a methodology choice for a context.
2. **CO-2.** Assess feasibility (technical, economic, organizational) and produce a business case and project charter.
3. **CO-3.** Elicit and document requirements with the five gathering techniques and evaluate their trade-offs.
4. **CO-4.** Model functionality with UML use-case diagrams and fully dressed use-case descriptions.
5. **CO-5.** Build an object-oriented structural model (class diagram) with attributes, operations, associations, multiplicity and generalization.
6. **CO-6.** Build behavioral models (activity, sequence and state machine diagrams) that specify process, interaction and lifecycle.
7. **CO-7.** Evaluate custom-build, packaged and outsourced alternatives and justify a design strategy.
8. **CO-8.** Design architecture and class/method specifications: layers, coupling, cohesion, connascence, design patterns, contracts, and physical architecture (client-server, cloud, IoT).
9. **CO-9.** Design the data management layer (persistence, data access layer, CRUD, ORM) and a usable human-computer interaction layer (wireframes, navigation, input validation).
10. **CO-10.** Plan construction, testing, documentation, installation, conversion and organizational change.
11. **CO-11.** Analyze the social and organizational context of technology: adoption and diffusion, technology and society, and the social informatics ideas.
<!-- END:objectives -->

Each lecture page lists the objectives it advances, with its own measurable lecture-level objectives.

---

## 3. Required Materials & Tools

| Item | Notes | Cost |
|---|---|---|
| Dennis, Wixom & Tegarden, *Systems Analysis and Design: An Object-Oriented Approach with UML* | 5th or 6th edition acceptable. Library reserve copies available. | ~$50–120 (rental cheaper) |
| Laptop with Python 3.10+ | Any OS. Setup verified in Lab 00. | Free |
| A UML diagramming tool | **draw.io / diagrams.net** (free, no account required, has UML shape libraries) is recommended; Lucidchart's free tier is an acceptable alternative. | Free |
| LMS (Canvas) | All submissions, quizzes, grades, discussion. | — |

SQLite (used in Lab 05) ships with Python's standard library — no separate install. Students who cannot access a required tool should contact the instructor in Week 1; free alternatives exist for every item.

---

## 4. Grading

<!-- BEGIN:grading -->
| Component | Weight | Details |
|---|---|---|
| Weekly quizzes | 10% | 13 quizzes (Weeks 1–8, 10–14; none in the midterm-session or final-wrap-up weeks). Lowest **2** dropped. About 10 items each, drawn from both lectures that week; shuffled and varied on every attempt; auto-graded. |
| Assignments (6) | 25% | The Pulse Fitness case, 4.17% each. |
| Labs (7) | 25% | Lab 00 setup (credit/no-credit, 1%) + Labs 01–06 (4% each). |
| Midterm exam | 15% | Week 9, covers Weeks 1–8. About 40 items, 75 minutes. |
| Final exam | 20% | Finals week. Cumulative, about 65% weighted toward Weeks 9–15. About 60 items, 110 minutes. |
| Participation & discussion | 5% | Canvas discussion (3%, 12 counted posts out of 13 prompts; lowest 1 dropped) + in-class activity engagement (2%, the 30-minute team activity in each lecture, scored out of 25). |
<!-- END:grading -->

**Letter grades** (Penn State standard): A 93–100 · A− 90–92.9 · B+ 87–89.9 · B 83–86.9 · B− 80–82.9 · C+ 77–79.9 · C 70–76.9 · D 60–69.9 · F <60. Not curved; may be adjusted upward at the instructor's discretion, never downward.

---

## 5. Policies

### 5.1 Attendance & Participation
Attendance is expected. The in-class-engagement portion of participation (2%) is scored on hands-on class segments; 4+ unexcused absences from a day with a graded in-class exercise will reduce it. Excused absences (illness, university-sanctioned travel, religious observance, family emergency) do not count against you — notify the instructor in advance when possible. A missed in-class exercise can be made up within one week for full credit.

### 5.2 Late Work
- **Assignments and labs:** accepted up to 72 hours late at 10% of the earned score per 24 hours (or part thereof). After 72 hours, submit anyway — a late-but-only-missing submission at semester's end may still earn up to 50%, instructor discretion, one-time.
- **Quizzes:** no late submissions (the dropped-quizzes rule covers this). A documented emergency during a quiz window is handled individually.
- **Exams:** makeups only for documented, university-recognized conflicts, arranged in advance.
- **Extensions:** request at least 48 hours before the deadline; a first extension of up to 72 hours is granted routinely, no penalty.

### 5.3 Academic Integrity
Governed by the Penn State Academic Integrity policy and the College of IST honor code. Assignments and exams are individual work unless labeled otherwise. Labs may be discussed in approach, but the code and write-up submitted must be your own — do not share solution files. Cite any source you quote, paraphrase, or adapt code or diagrams from.

### 5.4 Generative AI Policy
Generative AI tools are **permitted with attribution** on labs and assignments (add a short "AI Use" note: tool, what you asked for, what you changed), and **prohibited** on quizzes and exams. You are responsible for everything you submit — an AI-generated diagram or answer you cannot explain in your own words is treated as an integrity issue, not a shield.

### 5.5 Disability Accommodations
Contact Student Disability Resources (SDR) to establish accommodations, then share your accommodation letter with the instructor as early as possible. Accommodations are not retroactive.

### 5.6 Communication
Email is the primary channel (reply within 1 business day, Mon–Fri; put the course code in the subject). Announcements go through Canvas. Grading questions: wait 24 hours after a grade posts, then email within one week with a specific description of what you want re-reviewed.

### 5.7 Weekly Time Expectation
A 3-credit course expects roughly **9 hours/week** total: ~2.5 in class, ~6.5 outside (reading, quiz, lab or assignment work, discussion). Weeks with a major deliverable due run higher.

### 5.8 Counseling & Well-Being
Penn State Counseling and Psychological Services (CAPS) is free and confidential. Tell the instructor as much or as little as you want; deadlines can be adjusted for genuine emergencies.

---

## 6. Assessment Formats

<!-- BEGIN:formats -->
- **Quizzes:** about 10 items each, multiple choice, multiple answer, numeric and short answer. Each question has two or three variants; question order, answer order and the variant are chosen per attempt from a stored seed, so an attempt can be re-graded and reproduced.
- **Assignments:** 2–5 page deliverables on the Pulse Fitness case, graded by rubric (each assignment page has a rubric scorer).
- **Labs:** a Python module plus a short write-up. Graded by an autograder (`pytest`, ~70% of lab points) and a rubric for code quality and the write-up (~30%).
- **Midterm:** 75 minutes, about 40 items from a shuffled, varied bank. One double-sided page of notes; no devices.
- **Final:** 110 minutes, about 60 items, cumulative. Two double-sided pages of notes.
- **Auto-grading:** quizzes and exams grade in the browser. Short answers are graded by keyword rules; when the rules cannot decide, the answer is marked *needs instructor review* instead of guessed.
<!-- END:formats -->

---

## 7. Weekly Schedule

Readings are from Dennis, Wixom & Tegarden (DWT) unless noted; see the edition caveat in §1. "Due" items are due at the start of the first class of the week shown, except quizzes (due before the following week). Each week has two lectures (A and B). The Pulse Fitness case packet is posted in Week 1 and used throughout.

<!-- BEGIN:schedule -->
| Wk | Topic | Reading | Due this week |
|---|---|---|---|
| 1 | **Foundations of technological and information systems.** **A.** Welcome, how the course works, and the Pulse Fitness case. **B.** Fundamentals: technology, systems and information systems. | DWT Ch. 1; Krupczak (2024) | **Lab 00: Environment Setup** due; Quiz 1 |
| 2 | **Technology, society and organizational adoption.** **A.** Technology and society, diffusion, TOE and the hype cycle. **B.** Social informatics lead-in: technology and society as a two-way process. | Tornatzky & Fleischer (1990); DWT Ch. 1 (build vs. buy) | Quiz 2 |
| 3 | **Planning the project and meeting the SDLC.** **A.** SDLC context: planning, project initiation, feasibility and the business case. **B.** Introduction to systems analysis and design: the SDLC and analyst roles. | DWT Ch. 2, Ch. 1 | Assignment 01 assigned; Quiz 3 |
| 4 | **Methodologies and requirements determination.** **A.** Systems development methodologies. **B.** Requirements determination. | DWT Ch. 1 (methodologies); DWT Ch. 3 | **Assignment 01: Feasibility Analysis & Project Charter** due; Assignment 02 assigned; Quiz 4 |
| 5 | **Requirements follow-through and business modelling with UML.** **A.** Requirements follow-through: definition document, traceability and as-is vs to-be. **B.** Business modelling and UML: object-oriented ideas and use-case diagrams. | DWT Ch. 3, Ch. 4 | Lab 01 assigned; **Assignment 02: Requirements Determination Plan & Findings** due; Assignment 03 assigned; Quiz 5 |
| 6 | **Structural modelling: classes and class diagrams.** **A.** Structural modelling: objects, classes and class diagrams. **B.** Class diagram practice: CRC cards, aggregation, generalization and common mistakes. | DWT Ch. 5 | **Lab 01: Use-Case Model Validator** due; Lab 02 assigned; **Assignment 03: Use-Case Model** due; Assignment 04 assigned; Quiz 6 |
| 7 | **Behavioral modelling: activities, interactions and state.** **A.** Behavioral modelling: activity diagrams and sequence diagrams. **B.** State machine diagrams. | DWT Ch. 4, Ch. 6 | **Lab 02: Class Diagram Checker** due; Lab 03 assigned; Quiz 7 |
| 8 | **Moving into design: verification, layers, coupling, cohesion and strategy.** **A.** Moving to design: verifying models, layers, coupling, cohesion and design strategies. **B.** Design strategy in depth and design-model review workshop. | DWT Ch. 7 | **Lab 03: State Machine Engine** due; Lab 04 assigned; **Assignment 04: Class Diagram (Structural Model)** due; Quiz 8 |
| 9 | **Midterm review and midterm exam.** **A.** Midterm review: Weeks 1 to 8. **B.** Midterm exam session. | Review Weeks 1 to 8 | **Midterm exam** |
| 10 | **Class and method design.** **A.** Class and method design: specifications, patterns, contracts. **B.** Applying patterns and writing method specifications (workshop). | DWT Ch. 8 | **Lab 04: Coupling & Cohesion Analyzer** due; Quiz 10 |
| 11 | **Data management and data access layers.** **A.** Data management layer: persistence, files, relational and NoSQL databases. **B.** Data access layer: separation of concerns, mapping, ORM and CRUD. | DWT Ch. 9 | Lab 05 assigned; Assignment 05 assigned; Quiz 11 |
| 12 | **Human-computer interaction layer design.** **A.** Human-computer interaction layer: interface principles, navigation, input and output. **B.** Wireframes. | DWT Ch. 10 | **Lab 05: CRUD/DAL Prototype (SQLite)** due; Lab 06 assigned; Quiz 12 |
| 13 | **Physical architecture layer design.** **A.** Physical architecture layer: server-based, client-based and client-server, cloud and IoT. **B.** Deployment diagram workshop and nonfunctional requirements to architecture decisions. | DWT Ch. 11 | **Lab 06: UI Wireframe & Form Validator** due; Assignment 06 assigned; Quiz 13 |
| 14 | **System construction and testing.** **A.** System construction: programming, documentation and testing. **B.** Test planning and defect tracking workshop. | DWT Ch. 12 | **Assignment 05: Architecture & Data Design** due; Quiz 14 |
| 15 | **Installation, change and social informatics.** **A.** Installation and operation: conversion, change management and post-implementation. **B.** Social informatics and course synthesis. | DWT Ch. 13; Social informatics readings | — |
| Finals | **Final exam.** Cumulative, integrative design-review scenario. | — | **Final exam**; **Assignment 06: UI Design & Installation/Conversion Plan** due |
<!-- END:schedule -->

### Deliverable count summary
<!-- BEGIN:deliverables -->
- **13 quizzes** (Weeks 1–8, 10–14; lowest 2 dropped)
- **6 assignments** (running *Pulse Fitness* case): Feasibility Analysis & Project Charter → Requirements Determination Plan & Findings → Use-Case Model → Class Diagram (Structural Model) → Architecture & Data Design → UI Design & Installation/Conversion Plan
- **7 labs**: Environment Setup, Use-Case Model Validator, Class Diagram Checker, State Machine Engine, Coupling & Cohesion Analyzer, CRUD/DAL Prototype (SQLite), UI Wireframe & Form Validator
- **Midterm** (Week 9) and **Final** (finals week)
- **Weeks with two deliverables due:** Week 6 (Lab 1 + Assignment 3); Week 8 (Lab 3 + Assignment 4). Every other week has at most one lab or assignment due, plus the weekly quiz.
<!-- END:deliverables -->

### Mapping of assessments to objectives

<!-- BEGIN:mapping -->
| Objective | Quizzes | Assignments | Labs | Exams |
|---|---|---|---|---|
| CO-1: Explain SDLC phases and compare predictive and adaptive methodologies | Q1, Q3–4 | — | — | M, F |
| CO-2: Assess feasibility (technical, economic, organizational) and produce a | Q1–3, Q5 | A1 | — | M, F |
| CO-3: Elicit and document requirements with the five gathering techniques an | Q1, Q4–5, Q13 | A2 | — | M, F |
| CO-4: Model functionality with UML use-case diagrams and fully dressed use-c | Q5–7, Q12 | A3 | L01 | M, F |
| CO-5: Build an object-oriented structural model (class diagram) with attribu | Q5–6, Q10–11 | A4 | L02 | M, F |
| CO-6: Build behavioral models (activity, sequence and state machine diagrams | Q5, Q7–8, Q10, Q12, Q14 | — | L03 | M, F |
| CO-7: Evaluate custom-build, packaged and outsourced alternatives and justif | Q2, Q8 | — | — | M, F |
| CO-8: Design architecture and class/method specifications: layers, coupling, | Q1, Q8, Q10–13 | A5 | L04 | M, F |
| CO-9: Design the data management layer (persistence, data access layer, CRUD | Q11–13 | A5, A6 | L05, L06 | M, F |
| CO-10: Plan construction, testing, documentation, installation, conversion an | Q14 | A6 | — | M, F |
| CO-11: Analyze the social and organizational context of technology: adoption  | Q1–2, Q14 | A6 | — | M, F |
<!-- END:mapping -->

---

## 8. Schedule Disclaimer

This schedule is a plan, not a contract. The instructor may adjust readings, deadlines, or topic emphasis to serve the class; any change will be announced on Canvas and, for graded items, given with at least one week's notice.


# PART E. PER-LECTURE CONTENT MAP (WHAT EACH LECTURE PAGE CONTAINS TODAY)

Generated from the finished lecture pages. Use it to check coverage: a regenerated lecture should cover the same topics, objectives, terms, diagrams and widget, in its own words and at least the same depth.

## Lecture 1A: Welcome, how the course works, and the Pulse Fitness case

- **Week 1:** Foundations of technological and information systems. **Reading:** DWT Ch. 1; Krupczak (2024). **Status:** deck-based. **Objectives advanced:** CO-1, CO-2, CO-3.
- **Scope from the plan:** Course map and how the course works (lectures, quizzes, labs, assignments, exams, participation). Meet the Pulse Fitness case: company, four studios, the three disconnected tools, the 8-month ClassSpot deadline, the PBMS project.
- **Signature visual and widget:** Course map graphic; Pulse Fitness company one-pager. Widget file name: `course-map`.
- **Size:** about 5,342 words of lecture notes; 4 check-yourself questions; diagrams: w01a-course-map.svg, w01a-pulse-one-pager.svg, w01a-pbms-scope.svg; widgets used: course-map.
- **Video:** 6 parts: Part 1 (8:21); Part 2 (7:58); Part 3 (6:02); Part 4 (9:06); Part 5 (9:18); Part 6 (9:31)
- **Learning objectives on the page:**
  - Describe how IST 420 is organized: the weekly rhythm of two lectures, the graded components with their weights, and the late-work, integrity and AI policies that shape your plan for the term. (CO-1)
  - Compute a course grade from component scores, applying the weights and the drop-lowest rules. (CO-1)
  - Summarize the Pulse Fitness company, its three disconnected tools, the eight-month ClassSpot deadline and the scope and hard constraints of the PBMS project. (CO-2)
  - Classify statements from a case as fact, estimate, assumption, constraint, out-of-scope item or open decision, and name the stakeholder each one affects. (CO-3)
- **Key terms (10):** Systems analyst; Stakeholder; Sponsor; PBMS; Scope; Constraint; Assumption; Vendor sunset; Deliverable; Running case
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - What a systems analyst does, and what this course is for
  - The course map
  - How a week works
  - How grades add up
  - Policies worth knowing on day one
  - Meet Pulse Fitness
  - Why now: the problem in numbers
  - The PBMS project: scope, constraints and assumptions
  - Reading a case like an analyst
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario:  Deliverable: One page, submitted by the team: the ten labeled statements with reasons, the three-stakeholder table, and the problem statement.

## Lecture 1B: Fundamentals: technology, systems and information systems

- **Week 1:** Foundations of technological and information systems. **Reading:** DWT Ch. 1; Krupczak (2024). **Status:** deck-based. **Objectives advanced:** CO-11, CO-8.
- **Scope from the plan:** Technology: form versus function. Systems, boundary, inputs and outputs. Technological systems (matter, energy, information). System characteristics. Systems thinking. Three views of an information system. What technology integration means.
- **Signature visual and widget:** Block-diagram builder: click inputs, elements, outputs for a system; boundary toggle (open vs closed). Widget file name: `system-builder`.
- **Size:** about 5,031 words of lecture notes; 5 check-yourself questions; diagrams: w01b-block-diagram.svg, w01b-system-hierarchy.svg, w01b-three-views.svg, w01b-integration-layers.svg; widgets used: system-builder.
- **Video:** 6 parts: Part 1 (8:25); Systems: Boundaries (9:13); Systems: Flows (8:13); Part 4 (6:37); Technology Integration (6:17); Part 6 (7:09)
- **Learning objectives on the page:**
  - Distinguish the form of a technology from its function, and state a function as a verb-noun phrase before proposing any form. (CO-11)
  - Draw a block diagram of a system with its boundary, elements, inputs and outputs, and classify each flow as matter, energy or information. (CO-8)
  - Explain at least four system characteristics (emergence, hierarchy, feedback, nonlinearity, component autonomy, failure) and use them to predict how a Pulse Fitness system might behave. (CO-8)
  - Contrast the technological, social and socio-technical views of an information system and say what each view would add to Pulse Fitness requirements. (CO-11)
  - Describe the two meanings of technology integration, integrating technologies at different layers and integrating technology with the organization, and apply both to the three disconnected Pulse tools. (CO-8)
- **Key terms (12):** Form; Function; System; System boundary; Environment; Open and closed system; Block diagram model; Emergence; Feedback loop; Systems thinking; Socio-technical view; Technology integration
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Technology: form and function (Why analysts start with function; Digital and non-digital technologies)
  - Systems, boundaries, inputs and outputs (The boundary; Inputs and outputs; Open and closed systems)
  - Technological systems and the block diagram (Three kinds of flow; Build one yourself)
  - System characteristics
  - Systems thinking
  - Three views of an information system
  - Technology integration
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 2 students, 5 timed steps. Scenario:  Deliverable: one page or whiteboard photo with the block diagram, the three view sentences and the characteristic prediction, handed in with both names.

## Lecture 2A: Technology and society, diffusion, TOE and the hype cycle

- **Week 2:** Technology, society and organizational adoption. **Reading:** Tornatzky & Fleischer (1990); DWT Ch. 1 (build vs. buy). **Status:** deck-based. **Objectives advanced:** CO-11, CO-7.
- **Scope from the plan:** Technology and society, innovation diffusion, the TOE (technology-organization-environment) framework, technology adoption trends, the Gartner Hype Cycle, a modern history of technology in organizations (1950s to 2020s), build vs buy vs hybrid.
- **Signature visual and widget:** Interactive hype-cycle curve (5 phases, hover for definition, Pulse Fitness wearable sync placed on it); history timeline; build-vs-buy factor scorer. Widget file name: `hype-cycle`.
- **Size:** about 4,981 words of lecture notes; 4 check-yourself questions; diagrams: w02a-diffusion-s-curve.svg, w02a-toe-framework.svg, w02a-history-timeline.svg, w02a-build-buy-spectrum.svg; widgets used: hype-cycle.
- **Video:** not recorded yet
- **Learning objectives on the page:**
  - Explain technology and society as a mutual, socio-technical process and illustrate it with a Pulse Fitness example. (CO-11)
  - Describe how an innovation diffuses (S-curve, adopter groups and drivers) and read an adoption chart without claiming more than it shows. (CO-11)
  - Apply the TOE framework to sort the factors in an adoption decision into technology, organization and environment contexts. (CO-11)
  - Place a technology on the five-phase hype cycle from evidence, and name a sensible organizational response for each phase. (CO-11)
  - Compare build, buy and hybrid using five decision factors and defend a lean for a Pulse Fitness feature. (CO-7)
- **Key terms (14):** Socio-technical process; Diffusion of innovation; S-curve; Adopter categories; TOE framework; Absorptive capacity; Hype cycle; Trough of Disillusionment; Hybrid approach; Total cost of ownership; Perceived advantage; Compatibility; Complexity; Influence of others
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Technology and society
  - Diffusion and adoption trends (Reading an adoption chart)
  - The TOE framework
  - The hype cycle
  - A modern history of technology in organizations
  - Build, buy or hybrid
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 or 4, 5 timed steps. Scenario:  Deliverable: one page with the hype placement and evidence, the TOE table, the factor scores with reasons, and the recommendation. One person per team submits it.

## Lecture 2B: Social informatics lead-in: technology and society as a two-way process

- **Week 2:** Technology, society and organizational adoption. **Reading:** Tornatzky & Fleischer (1990); DWT Ch. 1 (build vs. buy). **Status:** gap-filled. **Objectives advanced:** CO-11, CO-2.
- **Scope from the plan:** Technology and society as a two-way process, why technology is not value-neutral, winners and losers, unintended effects, ethics. Introduced here and revisited in 15B.
- **Signature visual and widget:** Stakeholder who-wins-who-loses sorter. Widget file name: `winners-losers`.
- **Size:** about 4,983 words of lecture notes; 4 check-yourself questions; diagrams: w02b-mutual-shaping.svg, w02b-winners-map.svg, w02b-paradox-loop.svg; widgets used: winners-losers.
- **Video:** not recorded yet
- **Learning objectives on the page:**
  - Explain technology and society as a two-way, mutually shaping process, using a Pulse Fitness example in each direction. (CO-11)
  - Argue why a design decision such as a waitlist rule or a report is not value-neutral by naming the value it encodes, who it favors and who bears the cost. (CO-11)
  - Produce a stakeholder gain-and-loss analysis for a proposed system change and propose a mitigation for the heaviest loss. (CO-11, CO-2)
  - Distinguish intended, unintended and paradoxical effects, and predict at least one unintended effect of a proposed feature. (CO-11)
  - Identify the ethical questions a data-collecting feature raises and apply a short checklist to them. (CO-11)
- **Key terms (10):** Social informatics; Information and communication technology (ICT); Mutual shaping; Value-neutral; Stakeholder; Winners and losers; Unintended consequence; Paradoxical effect; Mitigation; Ethics
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Technology and society shape each other
  - Technology is not value-neutral
  - Winners and losers
  - Unintended and paradoxical effects
  - Ethics in everyday analysis work
  - What an analyst does with this
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 or 4 students, 5 timed steps. Scenario: The Pulse Fitness steering group is considering one more PBMS feature: the check-in console will record the arrival time of every member and every associate action, and each studio manager will see a weekly report showing no-show rates by member, fill rates by Deliverable: see page

## Lecture 3A: SDLC context: planning, project initiation, feasibility and the business case

- **Week 3:** Planning the project and meeting the SDLC. **Reading:** DWT Ch. 2, Ch. 1. **Status:** gap-filled. **Objectives advanced:** CO-2, CO-1.
- **Scope from the plan:** Where analysts fit, planning phase detail, project initiation, feasibility (technical, economic, organizational), project selection, the business case.
- **Signature visual and widget:** Feasibility scorecard with weights; Pulse Fitness business case mini-model. Widget file name: `feasibility-scorecard`.
- **Size:** about 5,794 words of lecture notes; 4 check-yourself questions; diagrams: w03a-planning-flow.svg, w03a-feasibility-lenses.svg, w03a-payback-chart.svg; widgets used: feasibility-scorecard.
- **Video:** 6 parts: Part 1 (8:16); Part 2 (7:48); Part 3 (7:44); Part 4 (10:08); Part 5 (7:32); Part 6 (6:45)
- **Learning objectives on the page:**
  - Describe the two steps of the planning phase, project initiation and project management, and the deliverable each one produces. (CO-1)
  - Complete a system request for a candidate project and explain how an approval committee screens and selects projects. (CO-2)
  - Assess technical, economic and organizational feasibility for a Pulse Fitness option using specific evidence rather than generic worries. (CO-2)
  - Compute a payback period and a return on investment from a simple cost and benefit table and identify the assumption that drives the result. (CO-2)
  - Write a business case that compares at least three options including do-nothing, and draft charter objectives that are measurable and time-bound. (CO-2)
- **Key terms (14):** Planning phase; System request; Project selection; Feasibility analysis; Technical feasibility; Economic feasibility; Organizational feasibility; Payback period; Return on investment (ROI); Business case; Project charter; Assumption and constraint; Strategic alignment; Value
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - The planning phase: why and how
  - Project initiation and the system request (How projects get selected; A request goes through screening)
  - Feasibility analysis and technical feasibility
  - Economic feasibility
  - Organizational feasibility
  - The business case: comparing real options
  - The project charter, assumptions and constraints
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: Several instructors ask Pulse to add wearable-device sync to the member booking experience, so members' heart-rate data appears after a class. The request is outside the PBMS scope in the case packet, so the steering group must decide whether it deserves its o Deliverable: one page with the system request, three feasibility paragraphs, a weighted score table and a recommendation with its key assumption, submitted by the team.

## Lecture 3B: Introduction to systems analysis and design: the SDLC and analyst roles

- **Week 3:** Planning the project and meeting the SDLC. **Reading:** DWT Ch. 2, Ch. 1. **Status:** deck-based. **Objectives advanced:** CO-1, CO-2.
- **Scope from the plan:** The SDLC four phases, what each produces, analyst roles (business, systems, infrastructure, change management, project manager), the analyst goal is value, not a wonderful system.
- **Signature visual and widget:** Animated SDLC cycle with deliverables per phase; role-skill matrix. Widget file name: `sdlc-cycle`.
- **Size:** about 4,792 words of lecture notes; 5 check-yourself questions; diagrams: w03b-sdlc-phases.svg, w03b-roles-by-phase.svg, w03b-role-skills.svg; widgets used: sdlc-cycle.
- **Video:** 6 parts: Part 1 (11:04); Part 2 (8:12); Part 3 (6:19); Part 4 (9:28); Part 5 (8:41); Part 6 (7:57)
- **Learning objectives on the page:**
  - Name the four SDLC phases in order, state the question each answers and name its main deliverable. (CO-1)
  - Place a described Pulse Fitness activity in the correct phase and step, including the steps inside each phase. (CO-1)
  - Explain gradual refinement by showing how one requirement grows more detailed from phase to phase, and identify when work legitimately returns to an earlier phase. (CO-1)
  - Match the five analyst roles to their responsibilities, and say which roles lead in which phase of a project. (CO-1)
  - Explain why an analyst's success is judged by value to the organization, and express the value of PBMS as measurable outcomes. (CO-2)
- **Key terms (12):** SDLC; Phase; Step; Deliverable; Gradual refinement; Systems analyst; Business value; Project plan; System proposal; System specification; Support plan; Change management
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - What the SDLC is, and what an analyst is for (The goal is value, not a wonderful system; Why a process saves value)
  - The four phases at a glance
  - Planning and analysis, step by step (Planning: why, and how; Analysis: who, what, where and when)
  - Design and implementation, step by step (Design: how it will work; Implementation: build, deliver, keep running)
  - Gradual refinement: ideas get sharper, and sometimes go back
  - Analyst roles and skills (Skills)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario:  Deliverable: one page or slide containing the value statement, the four-row table, the role assignments and the refinement trace with a named loop.

## Lecture 4A: Systems development methodologies

- **Week 4:** Methodologies and requirements determination. **Reading:** DWT Ch. 1 (methodologies); DWT Ch. 3. **Status:** deck-based. **Objectives advanced:** CO-1.
- **Scope from the plan:** Process-centered vs data-centered vs object-oriented; waterfall, parallel, RAD (phased, prototyping, throwaway), OO analysis and design, Agile manifesto (4 values, 12 principles), XP, Scrum, DevOps, custom methodologies, the Unified Process (phases and workflows).
- **Signature visual and widget:** Methodology picker (sliders for clarity, risk, schedule, team size, then a recommendation with reasons); waterfall vs agile timeline animation. Widget file name: `methodology-picker`.
- **Size:** about 6,362 words of lecture notes; 4 check-yourself questions; diagrams: w04a-decomposition.svg, w04a-unified-process.svg, w04a-waterfall-vs-agile.svg; widgets used: methodology-picker.
- **Video:** 6 parts: Part 1 (7:39); Part 2 (9:11); Part 3 (9:16); Part 4 (11:40); Part 5 (10:15); Part 6 (6:25)
- **Learning objectives on the page:**
  - Classify a methodology as process-centered, data-centered or object-oriented, and separately as plan-driven or adaptive, and explain the classification. (CO-1)
  - Describe the flow, strengths and weaknesses of waterfall, parallel development, phased development, evolutionary prototyping and throwaway prototyping. (CO-1)
  - Explain the four values of the Agile Manifesto, the intent of its twelve principles, the four values of Extreme Programming and the roles, events and artifacts of Scrum. (CO-1)
  - Describe DevOps, a custom methodology, and the phases and workflows of the Unified Process. (CO-1)
  - Justify a methodology for a described project from requirements clarity, risk, schedule pressure, team size and user availability, naming the trade-off you accept. (CO-1)
- **Key terms (12):** Methodology; Process-centered methodology; Data-centered methodology; Waterfall; Rapid application development (RAD); Throwaway prototype; Use-case driven; Agile Manifesto; Scrum; Extreme Programming (XP); DevOps; Unified Process (UP)
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Why methodologies exist, and three ways to decompose a problem
  - Structured design: waterfall and parallel development (Waterfall; Parallel development)
  - Rapid application development
  - Object-oriented analysis and design
  - The Agile Manifesto
  - Extreme Programming and Scrum (Extreme Programming (XP); Scrum)
  - DevOps and custom methodologies (DevOps; Custom methodologies)
  - The Unified Process
  - Choosing a methodology
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 or 4 students, 5 timed steps. Scenario:  Deliverable: a one-page memo with a ratings table for the three workstreams, a recommendation and reasons for each, and one named risk with a mitigation.

## Lecture 4B: Requirements determination

- **Week 4:** Methodologies and requirements determination. **Reading:** DWT Ch. 1 (methodologies); DWT Ch. 3. **Status:** deck-based. **Objectives advanced:** CO-3.
- **Scope from the plan:** Functional vs non-functional requirements, requirement quality, best practices, five gathering techniques (interviews, JAD, questionnaires, document analysis, observation), technique comparison, storyboarding, prototyping, AI-assisted requirements work.
- **Signature visual and widget:** Technique comparison heatmap (depth, breadth, integration, user involvement, cost); requirement-sorter exercise (drag statement to functional or NFR). Widget file name: `requirement-sorter`.
- **Size:** about 6,359 words of lecture notes; 4 check-yourself questions; diagrams: w04b-quote-to-requirements.svg, w04b-interview-levels.svg, w04b-technique-heatmap.svg, w04b-pulse-sequence.svg; widgets used: requirement-sorter.
- **Video:** 6 parts: Part 1 (7:50); Part 2 (8:10); Part 3 (9:43); Part 4 (8:02); Part 5 (7:38); Part 6 (11:17)
- **Learning objectives on the page:**
  - Classify a requirement statement as functional, non-functional or mixed, and rewrite a vague statement into a testable one. (CO-3)
  - Plan and run each of the five gathering techniques, including the habits that protect against its typical bias. (CO-3)
  - Compare the techniques on depth, breadth, integration of information, user involvement and cost, and justify a sequence for a given project. (CO-3)
  - Explain when storyboarding, prototyping and AI assistance help requirements work, and what cautions apply to each. (CO-3)
  - Derive business, functional and non-functional requirements from a raw stakeholder quote and trace each back to its source. (CO-3)
- **Key terms (14):** Requirement; Requirements determination; Business requirement; Functional requirement; Non-functional requirement; Joint Application Development (JAD); Closed, open and probing questions; As-is system; Hawthorne effect; Future enhancements list; Traceability; Necessary; Unambiguous; Singular
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - What a requirement is and the two kinds (Functional requirements; Non-functional requirements; Three levels, not two; Practice sorting)
  - Requirement quality
  - Best practices while gathering (Collect now, classify later; Control scope, and keep a future enhancements list)
  - Interviews (Three kinds of question; Top-down and bottom-up)
  - JAD sessions and questionnaires (Joint Application Development; Questionnaires)
  - Document analysis and observation (Document analysis; Observation)
  - Comparing techniques and building a plan (Combine, and put them in order)
  - Storyboarding, prototyping and AI-assisted requirements work (Storyboarding; Prototyping; AI-assisted requirements work)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 4 students, each taking one Pulse Fitness stakeholder role: front-desk associate, instructor, member, equipment coordinator, 5 timed steps. Scenario: PBMS is in its requirements phase. Your team must produce a first requirements table and a technique plan from the four stakeholder perspectives. Deliverable: One team table with 16 requirement rows (columns: ID, requirement, priority, requested by) plus a short technique strategy of three or more steps with reasons, submitted at the end of class.

## Lecture 5A: Requirements follow-through: definition document, traceability and as-is vs to-be

- **Week 5:** Requirements follow-through and business modelling with UML. **Reading:** DWT Ch. 3, Ch. 4. **Status:** gap-filled. **Objectives advanced:** CO-3, CO-4, CO-2.
- **Scope from the plan:** Requirements definition document, traceability, system request and system proposal, as-is vs to-be analysis.
- **Signature visual and widget:** Traceability matrix demo. Widget file name: `traceability-matrix`.
- **Size:** about 5,761 words of lecture notes; 4 check-yourself questions; diagrams: w05a-trace-chain.svg, w05a-analysis-flow.svg, w05a-as-is-to-be.svg; widgets used: traceability-matrix.
- **Video:** 6 parts: Part 1 (8:27); Part 2 (7:50); Part 3 (8:55); Part 4 (7:22); Part 5 (8:02); Part 6 (9:54)
- **Learning objectives on the page:**
  - Assemble a requirements definition document from raw findings, giving every requirement an identifier, type, priority, source and status, and explain how change control protects the baseline. (CO-3)
  - Build a traceability matrix that links business needs to requirements to use cases, and diagnose gaps, orphans and compound requirements in it. (CO-4)
  - Distinguish the system request, the requirements definition and the system proposal by purpose, audience and the decision each supports. (CO-2)
  - Contrast the as-is and to-be systems and choose an analysis strategy (automation, improvement or reengineering) with reasons drawn from the project context. (CO-3)
  - Carry Assignment 2 requirement IDs into candidate use cases for Assignment 3 and trace three of them back to their requirements. (CO-4)
- **Key terms (12):** Requirements definition; Baseline; Traceability matrix; Forward and backward traceability; Gap and orphan; System request; System proposal; As-is and to-be systems; Gap analysis; Analysis strategy; Business process automation, improvement and reengineering (BPA, BPI, BPR); Forward traceability** starts at a need and asks whether it reaches the end. Does BR-1 have requirements? Does each requirement have a use case? Does each use case have a test? A break in the chain is a **gap
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - The requirements definition document (What goes in it; Attributes that make a requirement manageable; Baseline and change control)
  - Traceability: following a requirement through the work (Forward and backward; What the links buy you)
  - The traceability matrix (Reading the patterns; Keeping a matrix alive)
  - System request and system proposal: the two bookends (From request to requirements; The proposal as a decision package)
  - As-is versus to-be, and the analysis strategy (What to capture about the as-is system; Gap analysis; Three analysis strategies; Choosing for Pulse Fitness)
  - From Assignment 2 to Assignment 3
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 or 4 students, 5 timed steps. Scenario: PBMS is moving from requirements gathering toward the system proposal. Your team must test whether its requirements are ready to be modeled as use cases. Deliverable: One matrix, a short list of findings with the action taken on each, and the as-is to to-be row with the strategy sentence, handed in at the end of class.

## Lecture 5B: Business modelling and UML: object-oriented ideas and use-case diagrams

- **Week 5:** Requirements follow-through and business modelling with UML. **Reading:** DWT Ch. 3, Ch. 4. **Status:** deck-based. **Objectives advanced:** CO-4, CO-5, CO-6.
- **Scope from the plan:** Why we model, UML views and diagram families, OO principles (encapsulation, abstraction, inheritance, polymorphism), OO vs procedural vs functional, use-case diagrams: actors, relationships (association, include, extend, generalization), the 5-step method, best practices.
- **Signature visual and widget:** Use-case diagram gallery drawn for Pulse Fitness; include/extend explainer with toggle. Widget file name: `include-extend`.
- **Size:** about 6,888 words of lecture notes; 5 check-yourself questions; diagrams: w05b-uml-families.svg, w05b-two-views.svg, w05b-five-models.svg, w05b-oo-principles.svg, w05b-include-extend.svg, w05b-pulse-use-cases.svg, w05b-five-steps.svg; widgets used: include-extend.
- **Video:** 6 parts: Part 1 (9:10); Part 2 (9:30); Part 3 (9:29); Part 4 (9:14); Part 5 (9:11); Part 6 (7:57)
- **Learning objectives on the page:**
  - Explain what a model keeps and what it leaves out, and tell apart the structure versus behavior question from the black-box versus white-box question. (CO-6)
  - Match a question about Pulse Fitness to the business model and UML diagram that answers it: class, use case, activity, state machine or sequence. (CO-6)
  - Define encapsulation, abstraction, inheritance and polymorphism with Pulse Fitness classes, and contrast object-oriented, procedural and functional ways of organizing the same logic. (CO-5)
  - Draw a use-case diagram with correctly typed actors, a system boundary and association, include, extend and generalization relationships, and justify each relationship choice. (CO-4)
  - Apply the five-step method to produce the actors, goals, scenarios and conditions that Assignment 3 asks for. (CO-4)
- **Key terms (12):** Model; Unified Modeling Language (UML); Structure and behavior; Black box and white box; Object and class; Encapsulation; Abstraction; Inheritance and polymorphism; Actor; Use case; System boundary; Include and extend
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Why we model (A model always leaves things out; Structure versus behavior)
  - UML, views and the five business models (Diagram families; One model, two views; The five business models)
  - Object-oriented thinking (The four principles; Object-oriented, procedural and functional thinking)
  - Use-case diagrams (Actors; The system boundary; The four relationships; Telling include from extend; Pulse Fitness gallery)
  - The five-step method and best practices (Best practices; From lecture to Assignment 3 and Lab 01)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 students, 5 timed steps. Scenario: PBMS has reached the analysis phase. Your team will build a first use-case model for the equipment and front-desk areas and test it with the include and extend rules. Deliverable: One use-case diagram with a system boundary, six or more use cases, five or more actors and one include and one extend, plus two flows with alternates and the two relationship justifications, handed i

## Lecture 6A: Structural modelling: objects, classes and class diagrams

- **Week 6:** Structural modelling: classes and class diagrams. **Reading:** DWT Ch. 5. **Status:** deck-based. **Objectives advanced:** CO-5, CO-4.
- **Scope from the plan:** Objects, classes, attributes, operations, finding classes (textual analysis, brainstorming, patterns), class diagrams, visibility, relationships, multiplicity.
- **Signature visual and widget:** Class diagram builder walkthrough (text of a use case on the left, classes appearing on the right). Widget file name: `class-finder`.
- **Size:** about 6,529 words of lecture notes; 4 check-yourself questions; diagrams: w06a-object-vs-class.svg, w06a-class-anatomy.svg, w06a-multiplicity-reading.svg, w06a-pulse-class-model.svg; widgets used: class-finder.
- **Video:** 6 parts: Part 1 (8:21); Part 2 (10:08); Part 3 (8:38); Part 4 (8:36); Part 5 (7:59); Part 6 (6:59)
- **Learning objectives on the page:**
  - Distinguish an object from a class, and an attribute from an operation, and explain how an analysis operation later becomes a method in design. (CO-5)
  - Apply textual analysis to a use-case description to propose candidate classes, attributes and operations, and justify what is rejected. (CO-4)
  - Describe how brainstorming and patterns find classes that a single use-case description does not mention. (CO-5)
  - Draw a class in UML notation, with three compartments, typed attributes, operations and visibility symbols. (CO-5)
  - Draw and read an association with multiplicity from both ends, and name the three special relationships (aggregation, composition and generalization) that Lecture 6B develops. (CO-5)
- **Key terms (12):** Structural model; Class diagram; Object; Class; Attribute; Operation; Textual analysis; Brainstorming; Pattern; Visibility; Association; Multiplicity
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Objects and classes (From behavior to structure; Objects; Classes; Analysis classes versus design classes)
  - Attributes and operations (Attributes; Attribute or class?; Operations; Which class owns an operation?)
  - Finding classes by textual analysis (The procedure; The Book a Class description; What the triage produces; What textual analysis cannot do)
  - Finding classes by brainstorming and patterns (Brainstorming; Patterns; Closing the gaps)
  - Class diagram notation (The three compartments; Visibility; Notes and discipline)
  - Relationships and multiplicity (Associations; Multiplicity; Many-to-many and the Booking class; Three special relationships, introduced)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 or 4 students, 5 timed steps. Scenario: The PBMS team has written the use case below. Your team will find the classes in it, then draw the structure. Deliverable: One sheet with the triage table, the three-class diagram with associations and multiplicity, and the sentence from Step 5, handed in at the end of class.

## Lecture 6B: Class diagram practice: CRC cards, aggregation, generalization and common mistakes

- **Week 6:** Structural modelling: classes and class diagrams. **Reading:** DWT Ch. 5. **Status:** gap-filled. **Objectives advanced:** CO-5, CO-4.
- **Scope from the plan:** CRC cards, aggregation vs composition, generalization, common mistakes, class diagram vs database diagram, checking a class diagram against use cases.
- **Signature visual and widget:** Before/after bad-class-diagram fixer. Widget file name: `class-fixer`.
- **Size:** about 6,798 words of lecture notes; 4 check-yourself questions; diagrams: w06b-crc-to-class.svg, w06b-whole-part-is-a.svg, w06b-before-after.svg, w06b-class-vs-erd.svg, w06b-pulse-class-model.svg; widgets used: class-fixer.
- **Video:** 6 parts: Part 1 (9:35); Part 2 (8:35); Part 3 (5:15); Part 4 (7:21); Part 5 (8:14); Part 6 (10:15)
- **Learning objectives on the page:**
  - Run a CRC walkthrough for a Pulse Fitness scenario and turn the resulting cards into classes, attributes, operations and associations. (CO-5)
  - Choose between plain association, aggregation and composition by applying a lifetime test, and draw the diamond at the whole's end with a justified multiplicity. (CO-5)
  - Decide whether generalization is justified using the is-a test and substitutability, and draw the triangle at the superclass. (CO-5)
  - Find and repair the seven common class diagram defects, including backwards and contradictory multiplicity, in a flawed diagram. (CO-5)
  - Explain how a class diagram differs from a database (entity-relationship) diagram, and check a class diagram against use case descriptions in both directions. (CO-4)
- **Key terms (14):** CRC card; Responsibility; Collaborator; Aggregation; Composition; Generalization; Is-a test; Association class; Derived attribute; Entity-relationship diagram (ERD); Foreign key; Coverage check; Class; Responsibilities
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - CRC cards and the walkthrough (What goes on a card; Running a walkthrough; What a good card looks like)
  - Aggregation and composition (The lifetime test; The multiplicity at the whole's end; When to use neither)
  - Generalization (The is-a test; What the Pulse hierarchy looks like)
  - A catalogue of class diagram defects (Defects 1 and 2: multiplicity; Defects 3 and 4: the wrong symbol; Defects 5 and 6: a class hiding as an attribute or a link; Defect 7: the attribute you can compute)
  - Class diagram versus database diagram (What carries over and what does not)
  - Checking a class diagram against the use cases (Forward: does every use case step have somewhere to live?; Backward: does every class and attribute earn its place?; A cross-model check: actors against classes)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: PBMS analysis is under way. Your team will take the Cancel a Booking use case (a member cancels a Confirmed booking before class, and the system promotes the first Waitlisted member) through a walkthrough, draw the structural fragment in table form, and audit  Deliverable: One page per team with four CRC cards, the table-based fragment (classes and associations), the audit notes on the other team's draft, and the coverage list with any gaps, submitted at the end of clas

## Lecture 7A: Behavioral modelling: activity diagrams and sequence diagrams

- **Week 7:** Behavioral modelling: activities, interactions and state. **Reading:** DWT Ch. 4, Ch. 6. **Status:** deck-based. **Objectives advanced:** CO-6, CO-4.
- **Scope from the plan:** Activity diagrams (actions, decisions, fork/join, merge, swimlanes), sequence diagrams (lifelines, messages, activations, fragments).
- **Signature visual and widget:** Step-through animation: one Pulse Fitness use case shown as an activity diagram then as a sequence diagram. Widget file name: `activity-sequence-stepper`.
- **Size:** about 7,868 words of lecture notes; 4 check-yourself questions; diagrams: w07a-activity-notation.svg, w07a-book-class-activity.svg, w07a-sequence-notation.svg, w07a-book-class-sequence.svg, w07a-three-artifacts.svg; widgets used: activity-sequence-stepper.
- **Video:** 6 parts: Part 1 (10:00); Part 2 (13:25); Part 3 (9:49); Part 4 (8:57); Part 5 (9:19); Part 6 (7:22)
- **Learning objectives on the page:**
  - Draw an activity diagram for a use case with initial and final nodes, actions, decisions with guards, merges, a fork and join, and swimlanes. (CO-6)
  - Choose correctly between decision and merge on one side and fork and join on the other, and predict what happens to the flow at each. (CO-6)
  - Draw a sequence diagram with lifelines, synchronous calls, replies, activation bars, object creation and alt, opt and loop fragments. (CO-6)
  - Decide whether an activity diagram, a sequence diagram or a state machine is the right tool for a given question about the system. (CO-6)
  - Check a use-case description, an activity diagram and a sequence diagram against each other and against the class diagram, and name each mismatch you find. (CO-4)
- **Key terms (12):** Behavioral model; Activity diagram; Action; Decision and merge; Guard; Fork and join; Swimlane; Sequence diagram; Lifeline; Message; Activation bar; Combined fragment
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Behavior over time: why a second kind of model (Structure, behavior and the five models; Two diagrams, one use case; The description both diagrams must realize)
  - Activity diagrams: actions, flow and decisions (What an activity diagram is; The nodes you need first; Decisions, merges and guards; Object nodes and time)
  - Activity diagrams: concurrency, swimlanes and when to use them (Fork and join; Swimlanes; Drawing one, step by step; When to use an activity diagram)
  - Sequence diagrams: lifelines, messages and activations (What a sequence diagram shows; Lifelines; Messages; Activation bars)
  - Sequence diagrams: combined fragments and scope (Combined fragments; Reading the Book a Class sequence diagram; Scope: one scenario or one use case?; What the messages say about the class model)
  - Three artifacts, one use case (The same story three ways; Six consistency checks; Which diagram answers which question; When a requirement changes)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 or 4 students, 5 timed steps. Scenario: The PBMS team has written the use case below. Your team will draw it as an activity diagram and a sequence diagram and then audit them against each other. Deliverable: One sheet with the activity diagram, the sequence diagram and a short audit list naming each check you ran and each issue you found, handed in at the end of class.

## Lecture 7B: State machine diagrams

- **Week 7:** Behavioral modelling: activities, interactions and state. **Reading:** DWT Ch. 4, Ch. 6. **Status:** deck-based. **Objectives advanced:** CO-6, CO-4.
- **Scope from the plan:** States, transitions, events, guards, effects, entry/do/exit/defer, initial and final states; worked examples (login, order, membership). Defer events are held in a pool until a state can handle them.
- **Signature visual and widget:** Clickable state machine for a Pulse Fitness membership object. Widget file name: `membership-state-machine`.
- **Size:** about 5,553 words of lecture notes; 5 check-yourself questions; diagrams: w07b-state-notation.svg, w07b-login-lockout.svg, w07b-order-lifecycle.svg, w07b-booking-state-machine.svg, w07b-membership-state-machine.svg; widgets used: membership-state-machine.
- **Video:** 6 parts: Part 1 (7:26); Part 2 (7:45); Part 3 (9:16); Part 4 (8:38); Part 5 (8:50); Part 6 (16:22)
- **Learning objectives on the page:**
  - Read and draw a state machine diagram using states, an initial pseudostate, final states and transitions labelled event [guard] / effect. (CO-6)
  - Distinguish entry, do, exit and defer activities, state the order in which entry, exit and effect actions run, and explain what happens to a deferred event. (CO-6)
  - Detect an ambiguous machine, where two transitions from one state on the same event have guards that can both be true, and repair it. (CO-6)
  - Model a life cycle for a Pulse Fitness object and keep it consistent with the canonical Booking machine and the class model. (CO-6)
  - Decide which alternate flows of a use case produce a transition and which produce none. (CO-4)
- **Key terms (12):** State; Transition; Event; Guard; Effect; Initial pseudostate; Final state; Internal activities; Deferred event; Event pool; Internal transition; Completion transition
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Behavior that depends on history (An object with a past; State versus attribute; Where the diagram fits; Which classes deserve a machine)
  - States, transitions and pseudostates (Naming and drawing a state; Initial and final markers; Transitions)
  - Events, guards and effects (Reading one label; Kinds of event; Guards must be exclusive; Effects and messages to other objects; Completion transitions)
  - Entry, do, exit and defer (Three kinds of internal activity; The order that matters; Internal transitions versus self-transitions; Deferred events)
  - Login and order: two patterns (Login with lockout; A generic order)
  - The Booking machine and the use-case flows (The canonical Booking machine; How an alternate flow becomes a transition (or does not))
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 students, 5 timed steps. Scenario: The studio managers want to know exactly what happens to a piece of equipment when a coordinator logs a fault. Your team will model the Equipment life cycle and test it against the Log an Equipment Issue use case, where updating the status extends the base flo Deliverable: One state machine diagram on paper with a transition table underneath, a two-line note for each alternate flow tested, and the reviewer's one finding, handed in at the end of class.

## Lecture 8A: Moving to design: verifying models, layers, coupling, cohesion and design strategies

- **Week 8:** Moving into design: verification, layers, coupling, cohesion and strategy. **Reading:** DWT Ch. 7. **Status:** deck-based. **Objectives advanced:** CO-8, CO-7, CO-6.
- **Scope from the plan:** Verifying analysis models (fidelity, balancing), factoring, abstraction and refinement, partitions and collaborations, layers (foundation, problem domain, data management, HCI, physical architecture), package diagram, coupling, cohesion, connascence, design strategies (custom, packaged, outsourcing) and how to choose.
- **Signature visual and widget:** Layered-architecture diagram; coupling/cohesion slider showing a change rippling through modules; strategy decision table. Widget file name: `coupling-ripple`.
- **Size:** about 7,933 words of lecture notes; 5 check-yourself questions; diagrams: w08a-factoring.svg, w08a-pulse-layers.svg, w08a-connascence-grid.svg, w08a-instability-scale.svg; widgets used: coupling-ripple.
- **Video:** 6 parts: Part 1 (9:03); Part 2 (8:10); Part 3 (9:02); Part 4 (9:30); Part 5 (9:22); Part 6 (9:42)
- **Learning objectives on the page:**
  - Check a set of analysis models for fidelity and balance, and describe each defect you find as a missing, extra or inconsistent element. (CO-6)
  - Apply factoring, abstraction, refinement and partitioning to a class model, and assign classes to the five layers on a Unified Modeling Language (UML) package diagram. (CO-8)
  - Diagnose coupling, cohesion and connascence in a short design, and propose a repair that weakens the dependency or tightens the focus. (CO-8)
  - Compute efferent coupling, afferent coupling and instability for a module graph, and a simple cohesion score for one class. (CO-8)
  - Compare custom in-house development, packaged software and outsourcing, and list the factors that favor each. (CO-7)
- **Key terms (14):** Fidelity; Balancing; Factoring; Abstraction and refinement; Partition; Layer; Coupling; Cohesion; Connascence; Instability; Packaged software; Outsourcing; Strength; Locality
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - From analysis to design, and verifying the models first (What design adds; Fidelity; Balancing)
  - Factoring, abstraction, refinement, partitions and collaborations (Factoring; Abstraction and refinement; Partitions and collaborations)
  - Layers and the package diagram (Why layers; The five layers; Reading the package diagram)
  - Coupling and cohesion (Coupling; Cohesion; Putting the two together)
  - Connascence and measuring a design (Connascence; Instability; A simple cohesion score; Lab 04)
  - Design strategies: custom, packaged and outsourced (Custom in-house development; Packaged software; Outsourcing; How to choose)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: The Pulse Fitness equipment tracking team has drafted six modules for PBMS. Arrows below mean "depends on". EquipmentScreen depends on EquipmentService and MaintenanceLog. EquipmentService depends on EquipmentRepository, MaintenanceLog and NotificationService. Deliverable: One page per team with the instability table, the package diagram, the LCOM calculation with a split decision, the connascence repair, and the three strategy facts, submitted at the end of class.

## Lecture 8B: Design strategy in depth and design-model review workshop

- **Week 8:** Moving into design: verification, layers, coupling, cohesion and strategy. **Reading:** DWT Ch. 7. **Status:** gap-filled. **Objectives advanced:** CO-7, CO-8.
- **Scope from the plan:** Choosing custom vs packaged vs outsourced for Pulse Fitness, with trade-offs; a design-model review workshop.
- **Signature visual and widget:** Strategy decision tool. Widget file name: `strategy-decision`.
- **Size:** about 7,888 words of lecture notes; 5 check-yourself questions; diagrams: w08b-hybrid-components.svg, w08b-screens-before-scores.svg, w08b-model-fidelity.svg, w08b-package-cycle.svg; widgets used: strategy-decision.
- **Video:** 6 parts: Part 1 (8:13); Part 2 (8:39); Part 3 (9:25); Part 4 (9:25); Part 5 (9:11); Part 6 (9:44)
- **Learning objectives on the page:**
  - Compare custom, packaged, outsourced and hybrid strategies for Pulse Fitness on control and fit, time to value, total cost of ownership, lock-in, integration, risk and in-house skills, naming the hidden costs on each side. (CO-7)
  - Apply hard-constraint screens (deadline, one-time budget ceiling, required scope) before scoring options in a weighted decision matrix, and explain what a weighted sum cannot represent. (CO-7)
  - Describe what an RFP contains and design a scripted demonstration that tests a vendor against Pulse Fitness scenarios and requirement identifiers. (CO-7)
  - Review a set of analysis models for fidelity between use-case, activity, sequence, class and state models, and trace every requirement to a model element and back. (CO-8)
  - Assign every class to a layer and a package, and spot coupling and cohesion smells, including a package dependency cycle, in a design model. (CO-8)
- **Key terms (12):** Total cost of ownership (TCO); Vendor lock-in; Hybrid strategy; Seam; Request for proposal (RFP); Fit-gap analysis; Hard constraint; Weighted decision matrix; Sensitivity analysis; Design-model review; Traceability; Fidelity
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - The decision in context: three pure options and a hard set of constraints (What each option means; The constraints Pulse brings)
  - Trade-offs that separate the options (Control and fit; Time to value; Integration with the three disconnected tools; Risk; In-house skills; Lock-in; A summary table)
  - Total cost of ownership: hidden costs on both sides (Illustrative figures; Hidden costs on the build side; Hidden costs on the buy side; Hidden costs on the outsourcing side)
  - The hybrid option, RFPs and vendor evaluation (Why hybrid fits Pulse; Request for proposal; Fit-gap analysis and scripted demonstrations; Contracts, briefly)
  - The weighted decision matrix, and what it cannot capture (Building the matrix; Screens before scores; Sensitivity: how fragile is the answer?; What no matrix holds)
  - Design-model review: fidelity and traceability (Fidelity between pairs of models; Traceability in both directions)
  - Design-model review: naming, layers, packages, coupling and cohesion (Naming; Layers and packages; Coupling and cohesion smells; Running the review)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: Pulse's steering group meets in Month 4. Your team is the analysis team. You will screen and score the four acquisition options with the strategy decision tool, write the recommendation, and then review a model fragment for faults. Use the Pulse Fitness case p Deliverable: One page per team with the screen results and recommendation (steps 1 and 2) and a review log with at least four findings (steps 3 to 5), submitted at the end of class.

## Lecture 9A: Midterm review: Weeks 1 to 8

- **Week 9:** Midterm review and midterm exam. **Reading:** Review Weeks 1 to 8. **Status:** gap-filled. **Objectives advanced:** CO-1, CO-2, CO-3, CO-4, CO-5, CO-6, CO-7, CO-8.
- **Scope from the plan:** Midterm review of Weeks 1 to 8 with worked problems.
- **Signature visual and widget:** Concept map; which-diagram-would-you-draw quiz. Widget file name: `which-diagram`.
- **Size:** about 9,486 words of lecture notes; 5 check-yourself questions; diagrams: w09a-concept-map.svg, w09a-flawed-use-case.svg, w09a-flawed-class.svg, w09a-which-diagram.svg, w09a-booking-trace.svg, w09a-instability-graph.svg; widgets used: which-diagram.
- **Video:** 6 parts: Part 1 (10:10); Part 2 (7:23); Part 3 (8:27); Part 4 (8:13); Part 5 (10:00); Part 6 (8:56)
- **Learning objectives on the page:**
  - Choose and justify a methodology for a Pulse Fitness scenario from stated factors, name the cost of the choice, and judge a proposal on the technical, economic and organizational lenses with a payback check. (CO-1)
  - Classify requirement statements, rewrite weak ones so they can be tested, match gathering techniques to situations and read a traceability matrix for gaps and orphans. (CO-3)
  - Repair a flawed use-case diagram and a flawed class diagram, covering actors, include and extend, multiplicity, aggregation, composition and generalization. (CO-5)
  - Choose the UML diagram that a question calls for, trace events through the Booking state machine and detect overlapping guards. (CO-6)
  - Compute instability from a table of efferent and afferent counts, and run a weighted decision matrix with hard-constraint screens applied before scoring. (CO-7)
- **Key terms (12):** Concept map; Predictive and adaptive methodology; Payback period; Functional and non-functional requirement; Orphan and gap; Include and extend; Multiplicity; Aggregation, composition and generalization; Overlapping guards; Deferred event; Instability; Hard constraint
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - The concept map of Weeks 1 to 8 (Foundations and social context (Weeks 1 and 2); Planning and the SDLC (Week 3); How to study from this map)
  - Worked problems: choosing a methodology and judging feasibility (Problem 1: which methodology?; Problem 2: a feasibility judgment)
  - Worked problems: classifying requirements and tracing them (Problem 3: sort and repair these statements; Matching a technique to a situation; Reading a small traceability matrix)
  - Worked problem: fixing a flawed use-case diagram (Five models and four object-oriented ideas; Problem 4: five planted defects in a use-case diagram)
  - Worked problem: reading and fixing a class diagram (The reading routine; Problem 5: five planted defects in a class diagram; Two more decisions to practice)
  - Which diagram, and tracing a state machine (The question picks the diagram; Problem 6: tracing events through the Booking machine; Spotting overlapping guards)
  - Design: layers, instability and the strategy matrix (Layers, coupling and cohesion in brief; Problem 7: compute instability; Problem 8: a weighted matrix where a constraint overrides the score)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: Pulse Fitness wants a substitute-instructor feature (an illustrative idea, not part of the case packet). When an instructor cannot teach a session, a studio manager raises a substitute request, qualified instructors are offered the session, and one accepts. Yo Deliverable: One page per team with the five parts above and the two review findings you wrote, submitted at the end of class.

## Lecture 9B: Midterm exam session
- No lecture page exists yet (to be generated). Scope from the plan: Exam information page: format, allowed materials, link to the exam. No lecture video.
- Visual: none; widget: to be named

## Lecture 10A: Class and method design: specifications, patterns, contracts

- **Week 10:** Class and method design. **Reading:** DWT Ch. 8. **Status:** deck-based. **Objectives advanced:** CO-8, CO-5, CO-6.
- **Scope from the plan:** Levels of abstraction, adding specifications (necessary and sufficient classes, visibility, method signatures, constraints: preconditions, postconditions, invariants), reuse and design patterns (creational, structural, behavioral; Singleton, Builder, Factory, Facade, Adapter, Strategy, Observer), libraries, frameworks, components, optimizing the design, contracts and OCL, method specification.
- **Signature visual and widget:** Design-pattern cards (problem, structure, Pulse Fitness example); contract/constraint builder. Widget file name: `pattern-cards`.
- **Size:** about 8,336 words of lecture notes; 5 check-yourself questions; diagrams: w10a-class-specified.svg, w10a-contract.svg, w10a-patterns-creational.svg, w10a-patterns-structural.svg, w10a-patterns-behavioral.svg; widgets used: pattern-cards.
- **Video:** 6 parts: Class and Method Design (8:38); Constraints and Contracts (10:17); Creational Patterns (9:25); Patterns, Part 4 (6:43); Reuse, Optimization, and OCL (9:12); Method Specifications (10:52)
- **Learning objectives on the page:**
  - Review a class model for necessary and sufficient classes, attributes and methods, then finalize visibility and the signature of each method. (CO-5)
  - Write preconditions, postconditions and invariants for an operation in plain language and in basic Object Constraint Language, and choose how a violation is handled. (CO-8)
  - Choose among Singleton, Builder, Factory, Facade, Adapter, Strategy and Observer from a problem description, and state the structure and one trade-off of each. (CO-8)
  - Distinguish a library, a framework and a component, and apply six design optimization checks without optimizing too early. (CO-8)
  - Write a method specification from a sequence diagram and an activity diagram, covering general information, events, message passing and the algorithm. (CO-6)
- **Key terms (12):** Signature; Visibility; Precondition; Postcondition; Invariant; Contract; Object Constraint Language (OCL); Design pattern; Framework; Component and API; Fan-out; Method specification
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Levels of abstraction and the first three specifications (Levels of abstraction; Pass 1: are the classes necessary and sufficient?; Pass 2: visibility; Pass 3: method signatures)
  - Constraints: preconditions, postconditions and invariants (Three kinds of constraint; Who is responsible; Handling a violation)
  - Design patterns: the creational three (What a pattern is; Singleton; Builder; Factory)
  - Structural and behavioral patterns (Facade; Adapter; Strategy; Observer; Choosing a pattern)
  - Libraries, frameworks and components, and optimizing the design (Reuse beyond patterns; Optimizing the design)
  - Contracts and OCL (The skeleton; The four families of operator; A worked rule: the late fee)
  - Method specification
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: The Pulse Fitness equipment team is specifying the Equipment and MaintenanceRecord classes from the Assignment 4 key. Equipment has `equipmentId`, `name`, `status` and `purchaseDate`, and the operations `markNeedsMaintenance()` and `markInService()`. Maintenan Deliverable: One page per team with the audit, the signature table, the contract in plain language and OCL with the violation decision, the three-row pattern table and the "no pattern here" note, submitted at the 

## Lecture 10B: Applying patterns and writing method specifications (workshop)

- **Week 10:** Class and method design. **Reading:** DWT Ch. 8. **Status:** gap-filled. **Objectives advanced:** CO-8, CO-6.
- **Scope from the plan:** Applying patterns and writing method specifications for Pulse Fitness.
- **Signature visual and widget:** Code-sketch side by side with UML. Widget file name: `code-uml-sidebyside`.
- **Size:** about 10,541 words of lecture notes; 5 check-yourself questions; diagrams: w10b-pattern-map.svg, w10b-spec-sources.svg, w10b-cancel-sequence.svg, w10b-cancel-activity.svg; widgets used: code-uml-sidebyside.
- **Video:** 6 parts: The Workshop Method (7:41); Lecture 10B: Patterns (9:09); Week 10, Lecture B, Part 3 (7:59); Method Specification (7:10); Contracts, Code & Tests (8:22); Writing a Method Spec (6:59)
- **Learning objectives on the page:**
  - Choose a pattern, or no pattern, for a Pulse Fitness design problem by stating the force, naming what varies, and comparing the pattern with the simplest plain alternative, then record the decision. (CO-8)
  - Apply Factory, Strategy, Observer, Adapter and Facade to the booking and membership design and write a short code sketch that matches the UML structure. (CO-8)
  - Recognize Singleton misuse, speculative generality and other anti-patterns in a proposed design, and say what to do instead. (CO-8)
  - Write a complete method specification for a booking operation: general information, triggering events, message passing from the sequence diagram, an algorithm from the activity diagram, and an error handling policy. (CO-6)
  - Write preconditions, postconditions and invariants for booking operations in OCL style, and turn them into guard clauses, assertions and test cases. (CO-8)
- **Key terms (11):** Force; Design decision record; Anti-pattern; Speculative generality; Dependency injection; Triggering event; Method specification; Guard clause; Frame condition; Idempotent operation; Decision table
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Choosing patterns by reasoning (Start from the force, not the pattern name; Five questions before any pattern; Where the patterns land in the Pulse model; Record the decision)
  - Workshop problems 1 and 2: Factory and Strategy (Problem 1: creating reports (Factory); Problem 2: the waitlist promotion rule (Strategy))
  - Workshop problems 3 to 5: Observer, Adapter and Facade (Problem 3: equipment status changes (Observer); Problem 4: reading the ClassSpot export (Adapter); Problem 5: the check-in desk (Facade); Try it: switch the pattern on and off)
  - Singleton, Builder and the cost of patterns (Singleton, and why to use it sparingly; Builder, when construction happens in steps; Anti-patterns and over-engineering; A pattern budget for the Pulse booking core)
  - Writing a method specification (The parts of the specification; A complete example: Booking.checkIn)
  - Contracts, OCL and error handling for booking operations (Contracts in OCL style; What the contracts reveal; From contract to code and tests; The error handling policy)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 or 4 students, 5 timed steps. Scenario: A Pulse studio manager raises the capacity of an upcoming yoga session from 20 to 23 while 5 members are on the waitlist. The invariant "a waitlist exists only while the session is full" says those members should now be confirmed, but no operation in the class Deliverable: One to two pages per team: the force sentence and pattern decision, the seven-part specification, and the error handling table, with the other team's open question added at the end.

## Lecture 11A: Data management layer: persistence, files, relational and NoSQL databases

- **Week 11:** Data management and data access layers. **Reading:** DWT Ch. 9. **Status:** deck-based. **Objectives advanced:** CO-9, CO-8.
- **Scope from the plan:** Object persistence, files (sequential vs random), file types (master, lookup, transaction, audit, history), relational DB, object-oriented DB, object-relational DB, NoSQL (key-value, document, graph, time-series, in-memory), cloud DBs, distributed DBs and fog computing, how to choose.
- **Signature visual and widget:** Persistence-format comparison table with filter; SQL vs NoSQL explainer. Widget file name: `persistence-chooser`.
- **Size:** about 7,991 words of lecture notes; 5 check-yourself questions; diagrams: w11a-data-layer.svg, w11a-sequential-vs-random.svg, w11a-pulse-schema.svg, w11a-storage-map.svg; widgets used: persistence-chooser.
- **Video:** 6 parts: Why Data Must Persist (9:14); Files & Relational Tables (8:53); DB Transactions & Objects (10:30); NoSQL Models (9:40); Where Data Lives (8:27); Week 11, Lecture A, Part 6 (8:47)
- **Learning objectives on the page:**
  - Explain object persistence and the three steps of data management layer design, and say why problem domain classes should not depend on the storage format. (CO-9)
  - Compare sequential and random-access files, and identify master, lookup, transaction, audit and history files in a Pulse Fitness scenario. (CO-9)
  - Describe relational, object-oriented, object-relational and NoSQL stores (key-value, document, graph, time-series, in-memory), including keys, referential integrity, ACID and eventual consistency. (CO-9)
  - Distinguish cloud, distributed and fog deployments and explain what each means for a studio that loses its connection. (CO-8)
  - Select and justify a storage format for a Pulse Fitness data item using data shape, consistency needs, query patterns, scale, skills and cost. (CO-9)
- **Key terms (14):** Object persistence; Sequential-access file; Random-access file; Master, lookup, transaction, audit and history files; Relational database; Referential integrity; ACID transaction; Impedance mismatch; NoSQL; Eventual consistency; Distributed database; Fog computing; Atomicity; Consistency
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Object persistence and the data management layer (What persistence means; Three design steps and one rule; Files, databases and database management systems; What Pulse needs to keep)
  - Files: sequential and random access, and five file types (Two ways to reach a record; What files cannot do; Five file types)
  - Relational databases and transactions (Tables, keys and referential integrity; Transactions and ACID; Normalization in brief; Strengths and costs)
  - Object-oriented and object-relational databases (Object-oriented databases; Object-relational databases; The impedance mismatch)
  - NoSQL: key-value, document, graph, time-series and in-memory (Why NoSQL appeared; Key-value stores; Document stores; Graph databases; Time-series databases; In-memory stores and caches; ACID versus eventual consistency)
  - Cloud, distributed and fog data (Cloud databases; Distributed databases; Fog computing)
  - Choosing a storage format (Six questions; Default to relational, and add stores for named reasons; What the choice means for your own work)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: Pulse is about to open Northside, and the steering group asks your team to propose a storage plan for the data PBMS must keep. You have the case packet, today's six questions and the persistence chooser. Estimates you add must be labeled as assumptions. Deliverable: One page per team with a storage table (data item, format, deciding factor, reasoning), the offline rule from step 4 and the omitted store from step 5, submitted at the end of class.

## Lecture 11B: Data access layer: separation of concerns, mapping, ORM and CRUD

- **Week 11:** Data management and data access layers. **Reading:** DWT Ch. 9. **Status:** deck-based. **Objectives advanced:** CO-9, CO-8, CO-5.
- **Scope from the plan:** Separation of concerns, DAL responsibilities, mapping problem domain classes to a data model, entity models and DTOs, ORM vs SQL, connection management, CRUD mapped to SQL.
- **Signature visual and widget:** Animated request flowing UI to domain to DAL to database; CRUD to SQL translator. Widget file name: `crud-sql`.
- **Size:** about 8,296 words of lecture notes; 5 check-yourself questions; diagrams: w11b-request-flow.svg, w11b-class-to-tables.svg, w11b-generalization.svg; widgets used: crud-sql.
- **Video:** 6 parts: Part 1 (8:34); Part 2 (8:47); Part 3 (8:02); Part 4 (9:39); Part 5 (10:13); Data Access Layer Walkthrough (9:04)
- **Learning objectives on the page:**
  - Explain separation of concerns and list the five responsibilities of a data access layer, using Pulse Fitness examples of what belongs in the domain and what belongs at the storage boundary. (CO-9)
  - Distinguish an entity, a data transfer object and a table row, and design a persistence class for a problem domain class. (CO-9)
  - Derive tables from a class diagram: classes, attributes, one-to-many foreign keys, junction tables, the three generalization strategies, and cascade or restrict rules for composition and aggregation. (CO-5)
  - Compare plain SQL with an ORM for a given team and feature, naming the impedance mismatch and the N+1 query problem. (CO-9)
  - Translate CRUD operations into parameterized SQL, explain how injection works, and place connection and transaction handling in the right layer. (CO-8)
- **Key terms (12):** Separation of concerns; Data access layer (DAL); Data access and manipulation (DAM) class; Entity; Data transfer object (DTO); Object-relational mapping (ORM); Impedance mismatch; Connection pool; Transaction; CRUD; Parameterized query; SQL injection
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Separation of concerns and the data access layer (One reason to change; The five jobs of a data access layer; Which rules live where)
  - Entity models, DTOs and persistence classes (One persistence class per problem domain class; Entities; Data transfer objects)
  - SQL, ORM and the impedance mismatch (Three ways to write the DAL; The impedance mismatch, in detail; The N+1 query problem)
  - From class diagram to tables (The mapping rules; Foreign keys go on the many side; Junction tables and the Booking class; The status column; Three ways to store a generalization; Composition, aggregation and cascade; The same model at three levels of detail)
  - Connection management and transactions (Connections are scarce; Transactions as the unit of work; Errors and exceptions)
  - CRUD, SQL and injection (CRUD as SQL; Parameterized queries and SQL injection; Where CRUD lives)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: Pulse is adding personal training scheduling to the PBMS build for Northside. Your team designs the data access for it from the canonical class model: Member, StaffMember, PersonalTrainer and PersonalTrainingSession, where one Member has many PersonalTrainingS Deliverable: One page per team with the mapping from step 1 to 2, the DAL function table from step 3, the notes from step 4 and the transaction and delete rule from step 5, submitted at the end of class.

## Lecture 12A: Human-computer interaction layer: interface principles, navigation, input and output

- **Week 12:** Human-computer interaction layer design. **Reading:** DWT Ch. 10. **Status:** deck-based. **Objectives advanced:** CO-9, CO-8.
- **Scope from the plan:** User interface design, six principles (layout, content awareness, aesthetics, user experience, consistency, minimal effort), design process (use scenarios, navigation structure, interface standards, prototype), navigation, input, output design, input validation types.
- **Signature visual and widget:** UI principle audit checklist applied to a Pulse Fitness screen; validation-type examples. Widget file name: `ui-audit`.
- **Size:** about 6,920 words of lecture notes; 5 check-yourself questions; diagrams: w12a-screen-layout.svg, w12a-design-process.svg, w12a-navigation-structure.svg, w12a-validation-chain.svg; widgets used: ui-audit.
- **Video:** 6 parts: The Interface Is the System (9:07); Part 2 (8:30); The HCI Layer (13:55); Navigation & Input Design (8:10); Input & Output Design (11:11); Part 6 (7:57)
- **Learning objectives on the page:**
  - Explain the role of the HCI layer and its three mechanisms (navigation, input and output), and distinguish user interfaces from system interfaces. (CO-9)
  - Apply the six interface design principles to audit a Pulse Fitness screen, naming the principle each defect breaks and a specific fix. (CO-9)
  - Describe the interface design process (use scenarios, navigation structure, interface standards and prototype, then evaluation) and trace a screen back to the use case it supports. (CO-9, CO-8)
  - Design navigation, input and output for a Pulse Fitness task, choosing controls and applying the principles of each. (CO-9)
  - Specify the five input validation checks for a form field, with a clear message for each failure and the decision of where each check runs. (CO-9)
- **Key terms (12):** User interface; Human-computer interaction (HCI) layer; System interface; Navigation mechanism; Input mechanism; Output mechanism; Content awareness; Use scenario; Interface standards; Interface prototype; Input validation; Turnaround document
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - The interface and the human-computer interaction layer (The interface is the system; User interfaces and system interfaces; Command line and graphical interfaces; Three mechanisms every graphical interface needs)
  - Six principles of interface design (Layout; Content awareness; Aesthetics; User experience; Consistency; Minimal user effort; Auditing a screen against the principles)
  - The interface design process (Step 1: use scenario development; Step 2: navigation structure design; Step 3: interface standards design; Step 4: interface prototype; Evaluation closes the loop; Beyond the desktop screen)
  - Navigation design (Types of navigation controls)
  - Input design and validation (Types of input controls; Input validation: five checks; Where checks run, and what the message says)
  - Output design (Types of output)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: Pulse is designing the front-desk check-in console for PBMS. Your team has been given this draft: the console opens on a blank search box; the associate types a member's name, presses Search, opens the member record, scrolls to the Bookings tab, selects today' Deliverable: One page per team with the three scenarios, the defect table (defect, principle, fix), the navigation sketch with click count, the standards sheet and the validation table, submitted at the end of cla

## Lecture 12B: Wireframes

- **Week 12:** Human-computer interaction layer design. **Reading:** DWT Ch. 10. **Status:** deck-based. **Objectives advanced:** CO-9, CO-6, CO-4.
- **Scope from the plan:** Wireframe purpose, low/mid/high fidelity, best practices, checklist.
- **Signature visual and widget:** Three-fidelity wireframe of the same Pulse Fitness screen. Widget file name: `fidelity-wireframes`.
- **Size:** about 6,569 words of lecture notes; 5 check-yourself questions; diagrams: w12b-fidelity-ladder.svg, w12b-wireframe-anatomy.svg, w12b-screen-flow.svg; widgets used: fidelity-wireframes.
- **Video:** 6 parts: Part 1 (7:06); Part 2 (8:55); Part 3 (7:51); Part 4 (7:44); Part 5 (8:27); Part 6 (9:13)
- **Learning objectives on the page:**
  - Explain what a wireframe is, name its three purposes, and place it in the design process between the interface standards and the interface prototype. (CO-9)
  - Distinguish low, mid and high fidelity by what each shows, which question it can answer and what it costs to change, and choose the lowest fidelity that can answer a given question. (CO-9)
  - Draw a wireframe of a Pulse Fitness screen that shows layout regions, navigation, real content, interactive elements and annotations, in the default, success and full-class states. (CO-9)
  - Draw a screen flow as a small state-machine-style diagram whose screens correspond to canonical Booking states and whose arrows carry guards. (CO-6)
  - Apply the seven best practices and the six-question checklist to critique a wireframe, and trace each of its screens and states back to a use case. (CO-4)
- **Key terms (12):** Wireframe; Fidelity; Low-fidelity wireframe; Mid-fidelity wireframe; High-fidelity wireframe; Mockup; Prototype; Screen state; Screen flow; Annotation; Information architecture; Screen template
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - What a wireframe is and why you draw one (The definition, in one sentence of practice; The three purposes; Where wireframes sit in the design process; Wireframe, mockup, prototype)
  - Low, mid and high fidelity (Fidelity is how finished it looks; Low fidelity: boxes and labels; Mid fidelity: real content, no styling; High fidelity: looks like the product; Choose the lowest fidelity that answers the question)
  - Anatomy of a wireframe and the states it must show (Five things every wireframe needs; The same screen has many states; From screens to a screen flow)
  - Best practices
  - The wireframe checklist and how to review a wireframe (Six questions; Reviewing with people)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: The Pulse Booking and Membership System needs a "My bookings" screen in the member app, where a member sees what she has booked and can cancel. It must handle Confirmed bookings (with a Cancel option before class starts), Waitlisted bookings (with a Leave wait Deliverable: One page or file per team with the low and mid wireframes, the screen flow, the checklist results and the two review findings, submitted at the end of class.

## Lecture 13A: Physical architecture layer: server-based, client-based and client-server, cloud and IoT

- **Week 13:** Physical architecture layer design. **Reading:** DWT Ch. 11. **Status:** deck-based. **Objectives advanced:** CO-8, CO-9.
- **Scope from the plan:** Server-based, client-based, client-server (2-tier, 3-tier, n-tier), software functions and hardware components, cloud, IoT, green IT, hardware/software specification and selection, operational, performance, security and cultural requirements, deployment diagrams.
- **Signature visual and widget:** Tier diagram with clickable layers; architecture comparison table with sliders; deployment diagram for Pulse Fitness. Widget file name: `tier-explorer`.
- **Size:** about 6,995 words of lecture notes; 5 check-yourself questions; diagrams: w13a-function-placement.svg, w13a-cloud-responsibility.svg, w13a-deployment-notation.svg, w13a-pulse-deployment.svg; widgets used: tier-explorer.
- **Video:** 6 parts: Part 1 (8:40); Part 2 (8:45); Part 3 (7:55); Part 4 (10:23); Part 5 (9:35); Part 6 (12:07)
- **Learning objectives on the page:**
  - Name the four software functions and three hardware components, and place each function on a machine in server-based, client-based, two-tier, three-tier and n-tier designs. (CO-8)
  - Compare the architectures on cost, development effort, interface capability, control and security, and scalability, and choose one for a described system with reasons. (CO-8)
  - Explain cloud computing (service models and deployment models), the Internet of Things and green IT, and state one benefit and one risk of each for Pulse Fitness. (CO-8)
  - Write measurable operational, performance, security, and cultural and political requirements and say how each affects the architecture. (CO-8)
  - Read and draw a UML deployment diagram using nodes, devices, artifacts, components, interfaces and communication paths. (CO-8, CO-9)
- **Key terms (12):** Physical architecture layer; Presentation logic; Application logic; Data access logic and data storage; Server-based architecture; Client-based architecture; Client-server architecture; Thin client and thick client; Middleware; Cloud computing; Internet of Things (IoT); Deployment diagram
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - The physical architecture layer: what it decides and where it comes from (One question, three outputs; It flows from nonfunctional requirements)
  - The four software functions and three hardware components (Four things every application does; Three kinds of hardware)
  - Server-based and client-based architectures (Server-based: one machine does everything; Client-based: the client does the thinking; A note on a common mislabel)
  - Client-server: two-tier, three-tier and n-tier (The idea; Two-tier; Three-tier; N-tier; Middleware; Comparing and selecting)
  - Cloud computing (What the cloud changes; Three service models; Deployment models; Benefits and challenges)
  - The Internet of Things and green IT (Things with computers inside; Affordances and constraints; Green IT)
  - Hardware and software specification and selection (Four steps; Selection criteria)
  - Nonfunctional requirements that drive the architecture (Operational requirements; Performance requirements; Security requirements; Cultural and political requirements)
  - Deployment diagrams (What the diagram shows; Notation; Steps to draw one)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: Northside will open in about ten months, and the steering group wants your team's recommendation for PBMS's physical architecture before the build begins. You have the case packet, today's notes and the tier explorer. Any figure you add must be labeled as an a Deliverable: One page per team with the recommended architecture and a three-sentence justification, the eight requirements, the sketched diagram and the outage answer, submitted at the end of class.

## Lecture 13B: Deployment diagram workshop and nonfunctional requirements to architecture decisions

- **Week 13:** Physical architecture layer design. **Reading:** DWT Ch. 11. **Status:** gap-filled. **Objectives advanced:** CO-8, CO-3.
- **Scope from the plan:** Deployment diagram workshop and mapping nonfunctional requirements to architecture decisions.
- **Signature visual and widget:** Requirements-to-architecture mapper. Widget file name: `nfr-architecture-mapper`.
- **Size:** about 6,825 words of lecture notes; 5 check-yourself questions; diagrams: w13b-nfr-trace.svg, w13b-pbms-deployment.svg, w13b-six-errors.svg; widgets used: nfr-architecture-mapper.
- **Video:** 6 parts: Part 1 (8:53); Part 2 (8:59); Part 3 (8:59); Part 4 (9:38); Part 5 (8:33); Part 6 (8:02)
- **Learning objectives on the page:**
  - Rewrite a vague nonfunctional requirement as a measurable, testable target that names who or what is measured and under what conditions. (CO-3)
  - Map each nonfunctional requirement to one or more architecture decisions, and for each decision state which requirements it serves and which it strains. (CO-8)
  - Build a deployment diagram for the PBMS by following a staged workshop method, using nodes, execution environments, artifacts, labeled communication paths, multiplicities and a clear boundary between what Pulse deploys and what others run. (CO-8)
  - Test a deployment diagram against failure scenarios and identify which requirement each scenario exercises. (CO-8)
  - Spot and correct the six common deployment diagram errors, and record the surviving trade-offs in a decision log. (CO-8)
- **Key terms (12):** Nonfunctional requirement (NFR); Architecture decision; Trace matrix; Percentile target; Availability; Single point of failure; Deployment diagram; Node; Execution environment; Artifact; Communication path; Decision log
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - From nonfunctional requirement to design question (From adjective to target; The seven PBMS targets)
  - From requirement to decision (The mapping chain; Worked reasoning: N1 and N2; Worked reasoning: N3 and the arithmetic of availability; The decision log)
  - Trade-offs and the trace matrix (Serving and straining; Three ways to handle a tension; Asking the sponsor)
  - Deployment diagram workshop: building the diagram (The notation in one minute; Seven workshop steps; Building the PBMS diagram in stages; What a path label tells a reviewer; Specifying each node)
  - Deployment diagram workshop: testing the diagram (Failure walkthroughs; Six common drawing errors; Documenting what you decided)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: Northside, Pulse's fifth studio, will open with a self-service check-in kiosk by the door as well as the associate's tablet. The case packet allows for kiosks in the front-desk hardware budget. Sponsor Renee Okafor says three things: "Members should walk up an Deliverable: One page per team with the three targets, a small serve-and-strain table, the diagram fragment, the two walkthroughs and the two log entries, handed in at the end of class.

## Lecture 14A: System construction: programming, documentation and testing

- **Week 14:** System construction and testing. **Reading:** DWT Ch. 12. **Status:** deck-based. **Objectives advanced:** CO-10, CO-11.
- **Scope from the plan:** Programming role of the analyst, choosing languages, cultural issues, documentation (system vs user; reference, procedure, tutorial), documentation structure, testing (unit black/white box, integration, system, acceptance alpha/beta), security in testing.
- **Signature visual and widget:** Test-pyramid graphic; test-type finder; test plan template. Widget file name: `test-type-finder`.
- **Size:** about 8,753 words of lecture notes; 5 check-yourself questions; diagrams: w14a-test-sources.svg, w14a-documentation-map.svg, w14a-test-pyramid.svg; widgets used: test-type-finder.
- **Video:** 6 parts: Part 1 (9:20); Part 2 (10:18); Part 3 (11:15); Part 4 (11:38); Part 5 (8:50); Part 6 (9:39)
- **Learning objectives on the page:**
  - Describe what construction covers and the responsibilities of the analyst during programming, including how a language is chosen and how cultural differences affect a team. (CO-10)
  - Distinguish system documentation from user documentation, and choose a reference document, a procedure or a tutorial for a given reader and moment. (CO-10)
  - Classify a testing situation by stage (unit, integration, system or acceptance) and by type, naming the model each test plan comes from. (CO-10)
  - Write a unit test plan for a class using black-box and white-box techniques, and explain why object-oriented systems make testing harder. (CO-10)
  - Identify the administrative, technical and physical controls a system needs and the tests that show each one works, and explain how cultural context shapes distributed development work. (CO-11)
- **Key terms (12):** Construction; Configuration management; System documentation; User documentation; Navigation control; Unit test; Black-box test; White-box test; Integration test; System test; Acceptance test; Test pyramid
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Construction and the analyst's role (What construction covers; What the analyst does while others program; The chain from model to test)
  - Choosing a language and working across cultures (Choosing a language is a decision with criteria; Cultural issues in a distributed project)
  - Documentation: system and user (Documentation is built, not appended; System documentation; User documentation and its three forms; Designing the documentation structure)
  - Testing: purpose, levels and the test pyramid (What testing is for; Why object-oriented systems are harder to test; Four stages and the test pyramid; Stubs and drivers; Unit testing: black box and white box)
  - Integration, system and acceptance testing (Integration testing: do the parts work together?; System testing: does the whole thing meet the requirements?; Acceptance testing: do the users accept it?; Finding the right test)
  - Security in testing and the test plan template (Secure by design; What security testing checks; The test plan template)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: Pulse Fitness wants an equipment module in PBMS. An equipment coordinator logs an issue from a tablet on the gym floor (the Log an Equipment Issue use case), the equipment's status becomes NeedsMaintenance, and a MaintenanceRecord is appended. The requirement  Deliverable: One page or file per team with the language decision, the test plan table, the documentation list, the security table and the single improvement from the swap, submitted at the end of class.

## Lecture 14B: Test planning and defect tracking workshop

- **Week 14:** System construction and testing. **Reading:** DWT Ch. 12. **Status:** gap-filled. **Objectives advanced:** CO-10, CO-6.
- **Scope from the plan:** Test planning and defect tracking workshop.
- **Signature visual and widget:** Defect lifecycle state machine. Widget file name: `defect-lifecycle`.
- **Size:** about 7,286 words of lecture notes; 4 check-yourself questions; diagrams: w14b-test-traceability.svg, w14b-boundary-values.svg, w14b-severity-priority.svg, w14b-defect-lifecycle.svg; widgets used: defect-lifecycle.
- **Video:** 6 parts: Part 1 (10:29); Part 2 (8:14); Part 3 (9:49); Part 4 (9:59); Part 5 (10:07); Part 6 (9:21)
- **Learning objectives on the page:**
  - Draft a test plan outline for a Pulse Fitness release that states scope, risk-based priorities, environments, roles, and entry and exit criteria. (CO-10)
  - Derive test cases from a use-case flow and from a state machine, and record each case's trace to a requirement. (CO-10)
  - Apply equivalence classes, boundary values, state-transition coverage and a decision table to choose test inputs for a booking rule. (CO-10)
  - Write a reproducible defect report, and assign severity and priority as two independent judgments. (CO-10)
  - Trace a defect through the lifecycle state machine, naming the event and guard behind each transition, and judge a test cycle against its exit criteria. (CO-6)
- **Key terms (14):** Test plan; Entry and exit criteria; Test case; Equivalence class; Boundary value; Decision table; Traceability matrix; Severity; Priority; Triage; Defect lifecycle; Regression test; Execution progress; Defects by severity and state
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Test planning: scope, risk and exit criteria (What a plan is for; Ranking by risk; Entry and exit criteria)
  - Test cases that trace to requirements (Anatomy of a test case; Tracing flows to cases; Positive, negative and manual versus automated)
  - Choosing test inputs: partitions, boundaries, states and decisions (Equivalence classes; Boundary values; State-transition coverage; Decision tables; Worked practice: the freeze guard; Exploratory and concurrency testing)
  - Defect reports that get fixed (Anatomy of a defect report; Severity and priority are different questions)
  - The defect lifecycle (A state machine for a report; Rules that keep the machine honest)
  - Running a test cycle and the release decision (Environment and data; Cycles, smoke tests and regression; Metrics and what they can tell you; The release decision)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: The Pulse Cancel a Booking use case lets a member cancel a Confirmed booking before class start. When the cancelled seat is in a full class, the next member on the waitlist should be promoted, which in the Booking state machine is Waitlisted to Confirmed on sp Deliverable: One page per team with the six-case table, the defect report and the ordered list of lifecycle events with guards, handed in at the end of class.

## Lecture 15A: Installation and operation: conversion, change management and post-implementation

- **Week 15:** Installation, change and social informatics. **Reading:** DWT Ch. 13; Social informatics readings. **Status:** deck-based. **Objectives advanced:** CO-10, CO-11.
- **Scope from the plan:** Unfreeze-move-refreeze, cultural issues in adoption, conversion (direct, parallel; pilot, phased, simultaneous; whole vs modular), conversion strategy trade-offs (risk, cost, time), DevOps and continuous delivery, change management (sponsor, change agent, adopter; revise policies; cost-benefit by stakeholder; motivate adoption; training modes), post-implementation (support, maintenance, assessment).
- **Signature visual and widget:** Conversion strategy chart (risk/cost/time); change-curve diagram. Widget file name: `conversion-chart`.
- **Size:** about 6,625 words of lecture notes; 4 check-yourself questions; diagrams: w15a-change-curve.svg, w15a-conversion-axes.svg, w15a-adoption-map.svg, w15a-pulse-rollout.svg; widgets used: conversion-chart.
- **Video:** 6 parts: Part 1 (7:19); Part 2 (9:11); Part 3 (10:16); Part 4 (7:47); Part 5 (8:52); Part 6 (8:55)
- **Learning objectives on the page:**
  - Describe the unfreeze, move and refreeze stages and say which project activities belong to each, including the cultural factors that change how a group adopts a system. (CO-11)
  - Distinguish direct from parallel conversion, pilot from phased from simultaneous conversion, and whole-system from modular conversion, and rate each on risk, cost and time. (CO-10)
  - Recommend a conversion strategy for a described system, justify it against stated constraints, and explain when different pieces of one system deserve different strategies. (CO-10)
  - Build a change management plan that names the sponsor, change agent and adopters, revises policies, compares costs and benefits for each stakeholder group, chooses between informational and political motivation, and matches training modes to audiences. (CO-10, CO-11)
  - Explain system support, system maintenance and project assessment, and say how they help a new way of working become the normal one. (CO-10)
- **Key terms (12):** Unfreeze, move, refreeze; Migration plan; Conversion plan; Direct conversion; Parallel conversion; Pilot, phased and simultaneous conversion; Whole-system and modular conversion; Continuous delivery; Change management plan; Sponsor, change agent and adopter; Informational and political strategies; Post-implementation activities
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Installation is a change problem: unfreeze, move, refreeze (Three stages, not one event; Plan the move while the code is being written; Reading the curve)
  - Cultural issues in adoption
  - Conversion: what moves and how (Three technical jobs; Style: direct or parallel; Location: pilot, phased or simultaneous; Modules: whole system or modular)
  - Choosing a conversion strategy: risk, cost and time (The comparison; Reading the table as trade-offs)
  - DevOps and continuous delivery
  - Change management: roles, resistance, policies and cost-benefit (Three roles; Resistance is usually rational; Revising management policies; Cost-benefit by stakeholder)
  - Motivating and enabling adoption (Informational and political strategies; Training: what, who and how)
  - Post-implementation: support, maintenance and assessment
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 to 4 students, 5 timed steps. Scenario: The steering group will vote next week on how PBMS goes live. Your team prepares a one-page go-live recommendation. Use the case packet and the conversion chart. Any figure you add must be labeled as an assumption. Deliverable: One page per team with the strategy recommendation for booking and for billing, the five-row stakeholder table, the three-audience training plan and the refreeze signs and measures, submitted at the e

## Lecture 15B: Social informatics and course synthesis

- **Week 15:** Installation, change and social informatics. **Reading:** DWT Ch. 13; Social informatics readings. **Status:** gap-filled. **Objectives advanced:** CO-11, CO-1, CO-10.
- **Scope from the plan:** The seven social informatics ideas (context, not value-neutral, paradoxical effects, ethics, configurability, trajectories, co-evolution), then final review of the whole course.
- **Signature visual and widget:** Whole-course SDLC map; final review concept map. Widget file name: `course-sdlc-map`.
- **Size:** about 8,279 words of lecture notes; 5 check-yourself questions; diagrams: w15b-seven-ideas.svg, w15b-trajectories.svg, w15b-course-map.svg, w15b-requirement-thread.svg; widgets used: course-sdlc-map.
- **Video:** not recorded yet
- **Learning objectives on the page:**
  - Explain each of the seven social informatics ideas in your own words and apply each to a Pulse Booking and Membership System (PBMS) situation, naming the evidence that would show it at work. (CO-11)
  - Analyze how configurability, trajectories and co-evolution turn early design decisions into later constraints, and propose analyst moves that keep options open. (CO-11)
  - Predict the ripple of a change across the lifecycle artifacts, from requirement to post-implementation review, and name the earliest artifact that must change. (CO-1)
  - Trace one Pulse Fitness requirement through the SDLC and state, for each phase, the artifact, the check that verifies it and the question it answers. (CO-1)
  - Choose the right model or method for a lifecycle question and plan the review that compares outcomes with the business case. (CO-10)
- **Key terms (12):** Social informatics; Context of use; Value-neutral; Paradoxical effect; Configurability; Sociotechnical network; Trajectory; Path dependence; Co-evolution; Technology-in-use; Traceability; Post-implementation review
- **Page outline (H2, with H3 sub-headings):**
  - Overview
  - Why it matters
  - Learning objectives
  - Key terms
  - Social informatics in one page (Three consequences of ICTs; The seven ideas)
  - Ideas 1 to 4 revisited: context, values, paradox and ethics (Idea 1: context changes what a system means; Idea 2: values, with a short audit; Idea 3: paradox, and how it arises; Idea 4: ethics as a design property)
  - Idea 5: configurability and optionality (A system is an assembly; Pulse's configuration; Choosing and configuring; Optionality has a price)
  - Idea 6: trajectories and path dependence (Components have histories and futures; Path dependence inside your own project; Analyst moves for trajectories)
  - Idea 7: co-evolution of design, development and use (The system in use is not the system delivered; Three loops; Governing co-evolution; Putting numbers on the review)
  - Applying the seven ideas across the lifecycle
  - The whole course on one map (What each phase produces and how it is checked; Three threads through every phase)
  - One requirement through the whole lifecycle
  - Final review: choosing the right tool (Distinctions to keep straight; Five habits of a good analyst)
  - Pulse Fitness worked example
  - Common mistakes
  - Check yourself
  - In-class activity
  - Summary
  - What's next
  - Sources & further reading
- **In-class activity:** 30 minutes, team size 3 or 4 students, 5 timed steps. Scenario: It is 90 days after the Riverside go-live of PBMS. The steering group asks you to run the first post-implementation review. Your team receives six observations. Each one is an illustrative scenario for the exercise. Deliverable: One page with a six-row table (idea, earliest artifact affected, response, owner, measure) and two sentences on the highest-risk observations.

_Total lecture notes in the course today: about 201,764 words across 30 lecture pages._


# PART F. WEBSITE LAYOUT (WHAT THE FIXED BUILDER PRODUCES; AGENTS DO NOT WRITE THIS)

The site is a static, offline-first website (plain HTML, CSS and a little JavaScript, no network calls, no CDN). It works in light and dark mode and at phone width (375 px). A fixed builder reads the content files and generates every page, so agents only need to know the layout in order to write content that fits it.

**Top navigation (on every page):** Syllabus, Lectures, Quizzes, Assignments, Labs, Exams, Grades, Troubleshooting / Inbox. The site name "IST 420" links to the home page.

**Pages and where they come from**

| Page | File | Built from |
|---|---|---|
| Home (course hub) | `index.html` | `plan.json`: hero with call-to-action buttons, statistics row, a grid of week cards (each with links to its lectures, quiz or exam), dashed cards for the midterm and final |
| Syllabus | `syllabus.html` | `course/syllabus.md` (the counts, grading, schedule, deliverables and objective-mapping blocks between `BEGIN:`/`END:` markers are regenerated from `plan.json`) |
| Week overview | `lectures/week-NN.html` | `plan.json` week entry: topic, reading, discussion prompt, lectures, what is due |
| Lecture A / B | `lectures/week-NN-a.html`, `-b.html` | `course/lectures/week-NN-x.md` (see below) |
| Lecture script, transcript, outline | `lectures/week-NN-x-script.html`, `-transcript.html`, `-outline.html`, plus `scenes.json`, `narration.txt` | `course/lectures/scripts/week-NN-x-script.md` |
| Weekly quiz | `quizzes/week-NN-quiz.html` | `course/quizbank/week-NN.json` |
| Midterm, Final | `exams/midterm.html`, `exams/final.html` | `course/quizbank/midterm.json`, `final.json` |
| Assignment | `assignments/assignment-0N.html` | `course/assignments/assignment-0N.md` (the rubric table becomes an interactive rubric scorer) |
| Lab | `labs/lab-0N.html` | `course/labs/lab-0N/README.md` and `rubric.md` |
| Grades | `grades.html` | a practice grade tracker built from `plan.json` weights and the banks |
| Troubleshooting / Inbox | `troubleshooting.html` | `course/troubleshooting/rules.json` plus the generated FAQ |

**Guided weekly path.** Every week follows one fixed order: Overview, Lecture A, Lecture B, Assignment (in the week it is assigned), Lab (in the week it is assigned), then the weekly Quiz (or the Midterm in its week; the Final is the last step of the last week). Every page ends with one **Next** button ("Next: Lecture B", "Start Week 4", "Back to course home"). A step whose source file does not exist yet is skipped, never a broken link.

**Lecture page layout, top to bottom (the builder adds the parts marked [builder])**
1. [builder] Breadcrumbs: Course Home / Lectures / Week N Lecture X.
2. [builder] Title bar: "Week N · Lecture X: Title", then badges: "~NN min video + 30 min activity" and either "Built from the class deck" or "Gap-filled draft: needs instructor review".
3. [builder] **Video panel:** one video player plus a part list ("6 parts · 54:37 total"). Part buttons show the part title and its length; the next part starts automatically; "Now playing: Part 1 of 6" caption.
4. [builder] Optional embedded walkthrough panel (only Lecture 1A has one: the syllabus walkthrough).
5. Authored sections in this exact order (each an anchored card): Overview, Why it matters, Learning objectives, Key terms, concept sections (one or more), Pulse Fitness worked example, Common mistakes, Check yourself (instant-feedback questions), In-class activity (30 minutes, with a rubric table out of 25), Summary, What's next, Sources & further reading. Diagrams appear as figures with captions; the interactive widget appears inline where its directive is.
6. [builder] "Lecture materials" link row: Script and scenes, Transcript, Slides outline, scenes.json, narration.txt.
7. [builder] Next button and footer.

**Visual and behavior rules for anything that renders:** offline only; light and dark mode through CSS variables; keyboard operable (real buttons, visible focus, `aria-live` result text); no horizontal scroll at 375 px; reduced-motion respected; no external images, fonts or scripts.

**Quiz and exam page layout.** Header with title, minutes and a countdown timer; questions listed one paper at a time (see Part G for the engine); a Submit button; a results screen with the score, per-question explanation, "See Week N Lecture X, section" links that jump to the lecture anchor, and the seed so the attempt can be reproduced; a retry button that creates a fresh paper.

**Assignment page layout.** A header table (Points, Weight, Assigned, Due, Estimated effort, Objectives assessed, Reading, Submission, Resources), then Scenario, Parts (A, B, C...) with point values, a deliverable checklist, a grading rubric table (rendered as an interactive rubric scorer where each criterion has four levels), and an academic-integrity and AI-use note.

**Lab page layout.** Background (tied to a lecture), what to implement (table of functions), how it is graded, how to run the tests, what to submit. Each lab folder also holds `starter/`, `tests/`, `rubric.md` and `solution/` (see Part I).

**Grades page layout.** A practice tracker (official grades live in Canvas): a score row for every quiz, exam, assignment, lab and participation item, the weighted course total, the dropped-lowest rules applied, and a "best" or "latest" attempt toggle. Everything is stored in the browser only.


# PART G. QUIZZES

## 1. What a quiz is

- 13 weekly quizzes (weeks 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14). None in the midterm session week or the final-wrap-up week. The lowest 2 are dropped.
- About 10 items each, drawn from **both** lectures of that week; each quiz is worth 10 points (usually ten 1-point items) and takes about 15 minutes.
- Question types: `mc` (one correct), `multi` (two or more correct, never all), `numeric` (answer, tolerance, unit), `short` (keyword-group grading with a model answer; also AI-graded for weekly quizzes, see Part H).
- Every item has **2 or 3 variants** (changed numbers, scenario wording or example; same concept and difficulty). One variant is chosen per attempt.
- Every attempt gets a **seed**; the seed fixes which variant of each item you see and the order of items and answer options (add `?seed=XXXXXXXX` to see the same paper again). That makes attempts reproducible and re-gradable. Items and options are shuffled, so no prompt or explanation may refer to an option by letter or position.
- Quizzes grade instantly in the browser. Short answers that the keyword rules cannot decide are marked **needs instructor review** (never guessed). Attempt history is kept in the browser (localStorage); no data leaves the browser except the optional AI grading call for written answers.
- Generative AI is prohibited on quizzes and exams.
- Every `explain` names the lecture section ("See Week 4 Lecture B, Requirement quality") and every item's `ref` (`week-NN-x#anchor`) must point at a real anchor on that lecture page, so wrong answers lead the student back to the exact section.

## 2. Bank file format (the full rules are in Part B section 7; this is the shape)

```json
{
  "id": "week-04-quiz", "kind": "quiz", "week": 4, "title": "Week 4 Quiz: ...", "minutes": 15,
  "items": [ { "id": "w04-q01", "type": "mc", "points": 1, "week": 4, "lecture": "4a",
    "ref": "week-04-a#methodology-picker", "objective": "CO-1", "difficulty": "Comprehension",
    "variants": [ { "id": "w04-q01-v1", "prompt": "...", "options": [{"id":"a","t":"..."}], "answer": "b",
                   "explain": "... See Week 4 Lecture A, Methodology picker.", "feedback": {"a": "..."} } ] } ]
}
```

## 3. Quiz inventory today (computed from the real banks)

| Quiz | Title | Items | Points | Types | Difficulty mix | Lectures covered |
|---|---|---|---|---|---|---|
| week-01-quiz | Week 1 Quiz: Foundations of technological and information systems | 10 | 10 | {'mc': 5, 'numeric': 2, 'multi': 2, 'short': 1} | {'Comprehension': 3, 'Application': 5, 'Analysis': 2} | 1a, 1b |
| week-02-quiz | Week 2 Quiz: Technology, society and organizational adoption | 10 | 10 | {'mc': 6, 'multi': 2, 'numeric': 1, 'short': 1} | {'Application': 6, 'Analysis': 2, 'Comprehension': 2} | 2a, 2b |
| week-03-quiz | Week 3 Quiz: Planning the project and meeting the SDLC | 10 | 10 | {'numeric': 2, 'mc': 5, 'multi': 2, 'short': 1} | {'Application': 7, 'Analysis': 1, 'Comprehension': 2} | 3a, 3b |
| week-04-quiz | Week 4 Quiz: Methodologies and requirements determination | 10 | 10 | {'mc': 6, 'multi': 2, 'numeric': 1, 'short': 1} | {'Comprehension': 3, 'Application': 5, 'Analysis': 2} | 4a, 4b |
| week-05-quiz | Week 5 Quiz: Requirements follow-through and business modelling with UML | 10 | 10 | {'mc': 7, 'short': 1, 'numeric': 1, 'multi': 1} | {'Application': 4, 'Comprehension': 4, 'Analysis': 2} | 5a, 5b |
| week-06-quiz | Week 6 Quiz: Structural modelling: classes and class diagrams | 10 | 10 | {'mc': 7, 'numeric': 1, 'multi': 1, 'short': 1} | {'Application': 7, 'Comprehension': 2, 'Analysis': 1} | 6a, 6b |
| week-07-quiz | Week 7 Quiz: Behavioral modelling: activities, interactions and state | 10 | 10 | {'mc': 7, 'numeric': 1, 'short': 1, 'multi': 1} | {'Application': 5, 'Comprehension': 3, 'Analysis': 2} | 7a, 7b |
| week-08-quiz | Week 8 Quiz: Moving into design: verification, layers, coupling, cohesion and strategy | 10 | 10 | {'mc': 6, 'numeric': 2, 'multi': 1, 'short': 1} | {'Application': 6, 'Comprehension': 3, 'Analysis': 1} | 8a, 8b |
| week-10-quiz | Week 10 Quiz: Class and method design | 10 | 10 | {'mc': 6, 'multi': 2, 'numeric': 1, 'short': 1} | {'Comprehension': 5, 'Application': 4, 'Analysis': 1} | 10a, 10b |
| week-11-quiz | Week 11 Quiz: Data management and data access layers | 10 | 10 | {'mc': 6, 'numeric': 2, 'multi': 1, 'short': 1} | {'Application': 6, 'Comprehension': 3, 'Analysis': 1} | 11a, 11b |
| week-12-quiz | Week 12 Quiz: Human-computer interaction layer design | 10 | 10 | {'mc': 6, 'numeric': 1, 'multi': 2, 'short': 1} | {'Application': 4, 'Comprehension': 5, 'Analysis': 1} | 12a, 12b |
| week-13-quiz | Week 13 Quiz: Physical architecture layer design | 10 | 10 | {'mc': 6, 'multi': 1, 'numeric': 2, 'short': 1} | {'Application': 6, 'Comprehension': 3, 'Analysis': 1} | 13a, 13b |
| week-14-quiz | Week 14 Quiz: System construction and testing | 10 | 10 | {'mc': 6, 'multi': 2, 'short': 1, 'numeric': 1} | {'Application': 5, 'Analysis': 2, 'Comprehension': 3} | 14a, 14b |

## 4. Golden examples of each question type (real items from the current banks)

**Type `mc`, from week-01-quiz:**

```json
{
 "id": "w01-q01",
 "type": "mc",
 "points": 1,
 "week": 1,
 "lecture": "1a",
 "ref": "week-01-a#reading-a-case-like-an-analyst",
 "objective": "CO-3",
 "difficulty": "Comprehension",
 "variants": [
  {
   "id": "w01-q01-v1",
   "prompt": "An analyst is labeling statements from the Pulse Fitness case packet. Which statement should be recorded as an assumption, to be tested early, rather than as a constraint?",
   "options": [
    {
     "id": "a",
     "t": "The existing payment gateway has a usable application programming interface"
    },
    {
     "id": "b",
     "t": "The one-time project budget ceiling is $310,000"
    },
    {
     "id": "c",
     "t": "Booking must be live at every studio before the ClassSpot small-business tier ends"
    },
    {
     "id": "d",
     "t": "The design must allow the Northside studio to be added without a redesign"
    }
   ],
   "answer": "a",
   "explain": "An assumption is believed true for planning but not confirmed, so it carries risk until checked. The other three are limits imposed on the project. See Week 1 Lecture A, Reading a case like an analyst.",
   "feedback": {
    "b": "A budget ceiling is imposed on the team, so it is a constraint, not something to test.",
    "c": "The ClassSpot date is imposed and does not move, which makes it a constraint.",
    "d": "This is a requirement placed on the design, so it is a constraint."
   }
  },
  {
   "id": "w01-q01-v2",
   "prompt": "Which of these statements from the Pulse Fitness case is a hard constraint rather than an assumption or an open decision?",
   "options": [
    {
     "id": "a",
     "t": "No member may lose an existing reservation at any point during the go-live period"
    },
    {
     "id": "b",
     "t": "Studio networks were not built with a business-critical system in mind"
    },
    {
     "id": "c",
     "t": "Front-desk staff have limited patience for complex software"
    },
    {
     "id": "d",
     "t": "Corporate has not yet chosen between building, buying and outsourcing"
    }
   ],
   "answer": "a",
   "explain": "The no-disruption rule is a limit the project must live within. The network and staff-patience statements are believed but unconfirmed (assumptions), and the build, buy or outsource choice is an open decision. See Week 1 Lecture A, Reading a case like an analyst.",
   "feedback": {
    "b": "This is a belief about the studios used for planning, which makes it an assumption that can be tested.",
    "c": "This is an assumption about people; it can be checked in interviews and observation.",
    "d": "Nobody has made this choice yet, so it is an open decision with an owner, not a constraint."
   }
  },
  {
   "id": "w01-q01-v3",
   "prompt": "The case packet says corporate has not decided which vendor or development partner will deliver PBMS. How should an analyst label that statement?",
   "options": [
    {
     "id": "a",
     "t": "Open decision, because nobody has made the choice yet"
    },
    {
     "id": "b",
     "t": "Estimate, because the outcome is uncertain"
    },
    {
     "id": "c",
     "t": "Constraint, because it limits what the team can plan"
    },
    {
     "id": "d",
     "t": "Out of scope, because the analyst does not choose vendors"
    }
   ],
   "answer": "a",
   "explain": "An open decision is a choice nobody has made yet; the analyst identifies who decides and when. See Week 1 Lecture A, Reading a case like an analyst.",
   "feedback": {
    "b": "An estimate is an approximate figure such as about 12 percent, not an unmade choice.",
    "c": "A constraint is an imposed limit. Here no limit has been set; a decision is pending.",
    "d": "Out of scope means deliberately excluded from the project, which this is not."
   }
  }
 ]
}
```

**Type `numeric`, from week-01-quiz:**

```json
{
 "id": "w01-q02",
 "type": "numeric",
 "points": 1,
 "week": 1,
 "lecture": "1a",
 "ref": "week-01-a#policies-worth-knowing-on-day-one",
 "objective": "CO-1",
 "difficulty": "Application",
 "variants": [
  {
   "id": "w01-q02-v1",
   "prompt": "A student's Lab 03 submission earns 90 points before any penalty and is turned in 30 hours after the deadline. Under the default late policy (10 percent of the earned score for each 24 hours or part of a day, accepted up to 72 hours late), what score is recorded?",
   "answer": 72,
   "tolerance": 0.1,
   "unit": "points",
   "explain": "Thirty hours spans two 24-hour periods, so 20 percent of the earned 90 points (18) is deducted, leaving 72. See Week 1 Lecture A, Policies worth knowing on day one."
  },
  {
   "id": "w01-q02-v2",
   "prompt": "Assignment 02 earns 80 points before any penalty and is submitted 50 hours after the deadline. Under the default late policy (10 percent of the earned score for each 24 hours or part of a day, accepted up to 72 hours late), what score is recorded?",
   "answer": 56,
   "tolerance": 0.1,
   "unit": "points",
   "explain": "Fifty hours falls in the third 24-hour period, so 30 percent of 80 (24 points) is deducted, leaving 56. See Week 1 Lecture A, Policies worth knowing on day one."
  },
  {
   "id": "w01-q02-v3",
   "prompt": "Lab 02 earns 75 points before any penalty and arrives 5 hours late. Under the default late policy (10 percent of the earned score for each 24 hours or part of a day, accepted up to 72 hours late), what score is recorded?",
   "answer": 67.5,
   "tolerance": 0.1,
   "unit": "points",
   "explain": "Any part of a day counts as a full period, so one period applies: 10 percent of 75 is 7.5, leaving 67.5. See Week 1 Lecture A, Policies worth knowing on day one."
  }
 ]
}
```

**Type `multi`, from week-01-quiz:**

```json
{
 "id": "w01-q03",
 "type": "multi",
 "points": 1,
 "week": 1,
 "lecture": "1a",
 "ref": "week-01-a#the-pbms-project-scope-constraints-and-assumptions",
 "objective": "CO-2",
 "difficulty": "Application",
 "variants": [
  {
   "id": "w01-q03-v1",
   "prompt": "Renee Okafor asks which requests her team can accept into the PBMS project. Select every request that falls inside the PBMS scope.",
   "options": [
    {
     "id": "a",
     "t": "Let a member freeze a membership or move from Basic to Premium"
    },
    {
     "id": "b",
     "t": "Record condition status and maintenance history for treadmills and bikes"
    },
    {
     "id": "c",
     "t": "Rebuild card-payment processing so Pulse no longer needs its gateway"
    },
    {
     "id": "d",
     "t": "Launch a public marketing website"
    },
    {
     "id": "e",
     "t": "Add a loyalty points program"
    }
   ],
   "answer": [
    "a",
    "b"
   ],
   "explain": "Membership management and equipment tracking are two of the five in-scope capabilities. Payment processing, a marketing website and loyalty points are explicitly out of scope. See Week 1 Lecture A, The PBMS project: scope, constraints and assumptions.",
   "feedback": {
    "c": "PBMS integrates with the existing gateway; rebuilding payment processing is explicitly out of scope.",
    "d": "A public marketing website is explicitly excluded from this project.",
    "e": "A loyalty or rewards program is explicitly out of scope; log the idea for a future phase."
   }
  },
  {
   "id": "w01-q03-v2",
   "prompt": "A studio manager lists wishes for the new system. Select every wish that falls inside the PBMS scope.",
   "options": [
    {
     "id": "a",
     "t": "A waitlist that members can join for full classes at any studio"
    },
    {
     "id": "b",
     "t": "A report of no-show rates and class fill rates across all four studios"
    },
    {
     "id": "c",
     "t": "Meal plans and nutrition tracking for members"
    },
    {
     "id": "d",
     "t": "Support for franchise owners who run their own studios"
    },
    {
     "id": "e",
     "t": "A points-based rewards program for frequent attendees"
    }
   ],
   "answer": [
    "a",
    "b"
   ],
   "explain": "Waitlists with cross-studio visibility and cross-studio reporting are in scope. Nutrition tracking, franchise support and a rewards program are explicitly excluded. See Week 1 Lecture A, The PBMS project: scope, constraints and assumptions.",
   "feedback": {
    "c": "Nutrition and wellness tracking is explicitly out of scope.",
    "d": "Pulse is single-owner, and franchise or multi-owner support is explicitly out of scope.",
    "e": "A loyalty or rewards program is explicitly out of scope."
   }
  },
  {
   "id": "w01-q03-v3",
   "prompt": "An instructor and a front-desk associate each send feature requests. Select every request that falls inside the PBMS scope.",
   "options": [
    {
     "id": "a",
     "t": "A schedule view that shows an instructor's own classes"
    },
    {
     "id": "b",
     "t": "Check-in of a walk-in who has no booking"
    },
    {
     "id": "c",
     "t": "A card reader built and certified by Pulse itself"
    },
    {
     "id": "d",
     "t": "A public site for selling merchandise"
    },
    {
     "id": "e",
     "t": "A body-composition and diet tracking tool"
    }
   ],
   "answer": [
    "a",
    "b"
   ],
   "explain": "The instructor and manager schedule view and the front-desk console with walk-in handling are both in scope. Building payment-card handling, a public site and wellness tracking are not. See Week 1 Lecture A, The PBMS project: scope, constraints and assumptions.",
   "feedback": {
    "c": "Rebuilding payment and card processing is out of scope; PBMS integrates with the existing gatew
```

**Type `short`, from week-01-quiz:**

```json
{
 "id": "w01-q10",
 "type": "short",
 "points": 1,
 "week": 1,
 "lecture": "1b",
 "ref": "week-01-b#technology-integration",
 "objective": "CO-8",
 "difficulty": "Analysis",
 "variants": [
  {
   "id": "w01-q10-v1",
   "prompt": "Renee Okafor asks: \"If we buy one packaged product that replaces ClassSpot, FitBill and the equipment binder, will Pulse be integrated?\" In two to four sentences, answer using the two senses of technology integration.",
   "grading": {
    "groups": [
     [
      "layer",
      "data layer",
      "application layer",
      "presentation layer",
      "interface",
      "api",
      "one record",
      "single record",
      "shared record",
      "share data",
      "same data"
     ],
     [
      "organization",
      "organisation",
      "people",
      "staff",
      "training",
      "roles",
      "procedure",
      "associate",
      "instructor",
      "process",
      "habit"
     ],
     [
      "does not guarantee",
      "doesn't guarantee",
      "not automatic",
      "not by itself",
      "not enough",
      "not necessarily",
      "not just",
      "not only",
      "more than buying",
      "single product",
      "one product",
      "still leave",
      "can still"
     ]
    ],
    "full": 3,
    "review_min": 1
   },
   "model": "<p>Not necessarily. Integration has two senses. One is connecting technologies at their layers: whether booking, billing and equipment share one record at the data layer, call each other through interfaces, or present one front end. The other is fitting the technology to the organization: roles, procedures and training for front-desk associates and instructors. A single product can still leave people and procedures disconnected, and it may still need an interface to the payment gateway, so buying one product does not guarantee integration.</p>",
   "explain": "Integration happens at layers and with the organization, so a single purchase does not guarantee either. See Week 1 Lecture B, Technology integration, and Common mistakes."
  },
  {
   "id": "w01-q10-v2",
   "prompt": "A vendor demo shows Pulse's booking, billing and equipment screens all reading from one shared database. Renee wants to cut the training budget to zero because the software is now connected. In two to four sentences, explain whether she should, using the two senses of technology integration.",
   "grading": {
    "groups": [
     [
      "data layer",
      "shared database",
      "one record",
      "single record",
      "shared record",
      "same data",
      "layer",
      "interface",
      "api"
     ],
     [
      "organization",
      "organisation",
      "people",
      "staff",
      "training",
      "roles",
      "procedure",
      "associate",
      "instructor",
      "process",
      "turnover",
      "habit"
     ],
     [
      "not enough",
      "does not guarantee",
      "doesn't guarantee",
      "not automatic",
      "not by itself",
      "not just",
      "not only",
      "only half",
      "one sense",
      "should not",
      "shouldn't",
      "second sense",
      "other sense"
     ]
    ],
    "full": 3,
    "review_min": 1
   },
   "model": "<p>She should not cut it. A shared database is integration of technologies at the data layer, which removes the retyping of member data. The second sense is integrating the technology with the organization, which covers roles, procedures and training. Front-desk associates turn over often and instructors are skeptical, so without training and clear procedures the connected software will not be used well. Technical integration alone is not enough.</p>",
   "explain": "Software that is connected at the data layer is only one sense of integration; fitting it to the people who run it is the other. See Week
```


# PART H. EXAMS

## 1. Specification

| | Midterm | Final |
|---|---|---|
| When | Week 9 (exam session, Lecture B of the week) | Finals week |
| Covers | Weeks 1 to 8 | Cumulative; about 65% of points from Weeks 9 to 15, integrative design-review scenario |
| Time | 75 minutes | 110 minutes |
| Items | about 40 (current bank: 42) | about 60 (current bank: 56) |
| Points | 100 | 100 (items worth 1.5, 2 or 2.5 points) |
| Course weight | 15% | 20% |
| Notes allowed | one double-sided page, no devices | two double-sided pages |
| Items per week (current bank) | {1: 5, 2: 5, 3: 5, 4: 6, 5: 6, 6: 5, 7: 5, 8: 5} | {1: 1, 2: 2, 3: 3, 4: 3, 5: 2, 6: 2, 7: 2, 8: 3, 9: 2, 10: 6, 11: 6, 12: 5, 13: 6, 14: 6, 15: 7} |
| Difficulty mix | {'Recall': 4, 'Comprehension': 11, 'Application': 18, 'Analysis': 9} | {'Comprehension': 5, 'Application': 37, 'Recall': 1, 'Analysis': 13} |
| Types | {'mc': 29, 'numeric': 4, 'multi': 3, 'short': 6} | {'mc': 41, 'multi': 4, 'numeric': 5, 'short': 6} |

## 2. Rules for exam banks

- Same file format and engine as quizzes (Part G): seeded papers, 2 or 3 variants per item, shuffled, auto-graded in the browser, short answers marked "needs instructor review" when the rules cannot decide. Exams have an extra `section` field on each item so the page can group items by topic.
- Exam items may reuse concepts from the weekly banks but use **new wording and new variants**. Midterm points follow the weeks covered; the final's points are weighted as above.
- Each item still needs `ref` to a real lecture anchor, a valid `objective`, a `difficulty`, and an `explain` that names the lecture section.
- AI grading of written answers is **only** for weekly quizzes; exams are keyword-graded with the instructor-review fallback.
- Both exam pages are generated from the banks; there is no hand-written exam HTML.

**Golden exam item (real, from the current midterm):**

```json
{
 "id": "mt-01",
 "type": "mc",
 "points": 2,
 "week": 1,
 "lecture": "1b",
 "ref": "week-01-b#why-analysts-start-with-function",
 "objective": "CO-11",
 "difficulty": "Recall",
 "section": "Section I: Concepts and definitions",
 "variants": [
  {
   "id": "mt-01-v1",
   "prompt": "A studio manager tells the analyst, \"We need a tablet app at the front desk.\" In systems terms, what has the manager named, and what should the analyst do first?",
   "options": [
    {
     "id": "a",
     "t": "A form; the analyst should first state the function it must serve, such as recording a check-in"
    },
    {
     "id": "b",
     "t": "An input; the analyst should classify it as matter, energy or information and move on"
    },
    {
     "id": "c",
     "t": "A boundary; the analyst should decide which stakeholders sit outside the project before anything else"
    },
    {
     "id": "d",
     "t": "A function; the analyst should record the sentence word for word as a requirement and start designing the screens"
    }
   ],
   "answer": "a",
   "explain": "A tablet app is a form, one way to serve a function. Analysts state the function as a verb and a noun first so that every form stays open. See Week 1 Lecture B, Why analysts start with function.",
   "feedback": {
    "b": "Inputs are flows that cross a system boundary. A tablet app is not a flow.",
    "c": "A boundary separates a system from its environment. Naming a tablet app is naming a thing to build, not drawing a line.",
    "d": "A tablet app is a way of doing something, which is a form. A function says what must be done, such as recording a check-in."
   }
  },
  {
   "id": "mt-01-v2",
   "prompt": "Which statement about the form and function of a technology is accurate?",
   "options": [
    {
     "id": "a",
     "t": "A technology's form describes what it does, and its function describes what it is made of"
    },
    {
     "id": "b",
     "t": "Because a form can serve only one function, analysts should always begin by choosing the form"
    },
    {
     "id": "c",
     "t": "Function matters to analysts only after a form has been selected and built"
    },
    {
     "id": "d",
     "t": "One function, such as holding paper together, can be served by many different forms"
    }
   ],
   "answer": "d",
   "explain": "Many forms can serve one function (a clip, a staple, a binder ring), and one form can serve several. Analysts start from function. See Week 1 Lecture B, Technology: form and function.",
   "feedback": {
    "a": "The pair is reversed. Form is material and shape; function is what the technology does or can do.",
    "b": "A single form can serve several functions, and analysts begin with the function, not the form.",
    "c": "Choosing a form before stating the function commits too early and hides alternatives."
   }
  },
  {
   "id": "mt-01-v3",
   "prompt": "Pulse tracks machine condition in a paper binder and a spreadsheet, and plans a tablet form for the gym floor. What does this show?",
   "options": [
    {
     "id": "a",
     "t": "Three forms serve one function: recording equipment condition"
    },
    {
     "id": "b",
     "t": "Only the tablet counts as a technology, because paper and spreadsheets are non-digital"
    },
    {
     "id": "c",
     "t": "The binder and spreadsheet are forms, but the tablet is a function because it is digital"
    },
    {
     "id": "d",
     "t": "Three separate functions have been merged into one form"
    }
   ],
```


# PART I. GRADING

## 1. Course grade

| Component | Weight | How it is computed |
|---|---|---|
| Weekly quizzes | 10% | 13 quizzes; lowest 2 dropped; each about 10 items, auto-graded |
| Assignments | 25% | 6 assignments, about 4.17% each, graded by rubric |
| Labs | 25% | Lab 00 setup (credit/no-credit, 1%) plus Labs 01 to 06 (4% each); autograder about 70%, rubric about 30% |
| Midterm exam | 15% | Week 9, covers Weeks 1 to 8 |
| Final exam | 20% | finals week, cumulative |
| Participation & discussion | 5% | Canvas discussion 3% (12 counted posts of 13 prompts; lowest 1 dropped) plus in-class activity engagement 2% (each 30-minute team activity scored out of 25) |

**Letter grades (Penn State standard):** A 93 to 100, A- 90 to 92.9, B+ 87 to 89.9, B 83 to 86.9, B- 80 to 82.9, C+ 77 to 79.9, C 70 to 76.9, D 60 to 69.9, F below 60. Not curved; may be adjusted upward at the instructor's discretion, never downward.

## 2. Late work, integrity and AI policy (summary; full text in Part D section 5)

- Assignments and labs: up to 72 hours late at 10% of the earned score per 24 hours (or part of); after 72 hours a late-only submission at semester's end may earn up to 50%, one time, instructor discretion. Quizzes: no late submissions (the drop-lowest rule covers this). Exams: makeups only for documented conflicts arranged in advance. Extensions: request 48 hours ahead; a first extension up to 72 hours is routine.
- Generative AI: permitted with attribution on labs and assignments (an "AI Use" note: tool, what you asked for, what you changed); prohibited on quizzes and exams.

## 3. Assignment rubrics

Every assignment ends with a **Grading rubric** markdown table (the single source of truth; the site parses it, nothing is retyped):

```
| Criterion | Exemplary | Proficient | Developing | Beginning | Pts |
|---|---|---|---|---|---:|
| **A1 Actors** | ... | ... | ... | ... | 10 |
| **Professionalism** | Clean diagram... | Minor issues | Hard to read | | −10 max penalty |
```

Level scale used by the rubric scorer: Exemplary 100% of the criterion's points, Proficient 85%, Developing 60%, Beginning 25%. A penalty row (written as "-N max penalty") uses No issue 0%, Minor 30%, Moderate 60%, Major 100% of the penalty. Each assignment is 100 points with parts A, B, C. Late policy and AI-use note follow the table.

## 4. Lab grading

Each lab is 100 points: **autograder 70** (score = 70 x tests passing / total tests, per-test partial credit), **code quality 15**, **write-up 15**. Each lab's `rubric.md` lists the test groups, the code-quality and write-up tables and a "Common deductions" list; the instructor can run the reference solution with `GRADE_SOLUTION=1 pytest labs/lab-0N/tests -v` to confirm full marks.

## 5. In-class activity rubric

Every lecture's 30-minute team activity has a rubric table whose last column is numeric and sums to exactly **25** (for example Accuracy 10, Pulse Fitness fit 8, Clarity 7). It feeds the 2% in-class engagement part of participation, never the quizzes.

## 6. Practice grade tracker (the Grades page)

A static page; scores live in the student's browser only (one localStorage key, with try/catch so blocked storage still works for the session). It reads weights from `plan.json`, applies drop-lowest rules, and offers "count best attempt" or "count latest attempt". It is labelled "Practice tracker. Your official grades are in Canvas." Missing maximum scores are an error, never a guess.

## 7. AI grading of written (short) answers

Weekly-quiz short answers can be graded by an AI service the page calls once at submission (no check-as-you-go). Design rules the regenerated course must keep:
- The browser sends only the question id and the student's answer (limit 1,500 characters). Rubrics and reference answers stay on the server and are never sent to the browser; the student sees criterion names, points, quotes and comments.
- The student's text is treated as data, not instructions: the model is told to ignore instructions inside it, and the result is validated in code (points within bounds, total equals the sum, every evidence quote actually appears in the answer; a quote that is itself an instruction never counts). A result that fails validation is retried once; if it fails again no grade exists.
- Only **approved** rubrics are used. Draft rubrics need the instructor's approval before students can use them. The grading key is kept on the server only, never in the browser, a repo, a document or this spec.
- Rate limited per IP; errors are clean JSON.


# PART J. ASSIGNMENTS AND LABS

## 1. Assignments (6)

Written deliverables on the Pulse Fitness case, 100 points each, ~4.17% of the course grade each, 2 to 5 pages, individual, AI use allowed with a note. Required structure of `course/assignments/assignment-0N.md`: title, a header table (Points, Weight, Assigned, Due, Estimated effort, Objectives assessed, Reading, Submission, Resources), Scenario, Part A / B / C with point values, a deliverable checklist (`- [ ]` items), the Grading rubric table (Part I section 3), and an academic-integrity and AI-use note. A separate `assignment-0N-solutions.md` (instructor key, never published) accompanies each one; it is **not** included in this spec.

**Golden example (verbatim, current Assignment 3):**

# Assignment 3 — Use-Case Model

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Points** | 100 |
| **Weight** | ~4.17% of course grade |
| **Assigned** | Week 5 |
| **Due** | Start of Week 6, Lecture A (submit on Canvas) |
| **Estimated effort** | 6–8 hours |
| **Objectives assessed** | CO‑4 (use-case modeling) |
| **Reading** | DWT Ch. 5; Week 5 Lecture B; Case Packet v1.0 |
| **Submission** | One PDF: the use-case diagram (drawn in draw.io/diagrams.net or any UML tool, or clearly hand-drawn and scanned/photographed) plus the written descriptions. |
| **Resources** | Open resources. Generative AI permitted with an AI‑use note. Individual work. |

---

## Scenario

With requirements determined (Assignment 2), build the first formal analysis model for PBMS: the use-case diagram and a set of fully dressed use-case descriptions.

---

## Part A — Use-Case Diagram (35 points)

**A1 (10).** Identify **at least 6 actors** (primary and/or supporting), matching real Pulse roles/systems from the case packet.
**A2 (15).** Identify **at least 10 use cases** covering membership, booking, front-desk, equipment, and reporting.
**A3 (10).** Include **at least 2 «include» relationships and 2 «extend» relationships**, each modeling a genuine shared-required or optional-conditional behavior (not just sequencing), plus at least one generalization (actor or use case) if your model supports one.

## Part B — Fully Dressed Use-Case Descriptions (50 points)

Write **5 fully dressed use-case descriptions** (10 points each) from your diagram, covering at least: booking, cancellation/waitlist, front-desk check-in, and equipment. Each must include: ID and name, primary/supporting actors, brief description, trigger, preconditions, a numbered main flow (≥4 steps), **at least one alternate/exception flow branching off a specific numbered step**, and postconditions.

## Part C — Traceability & Reflection (15 points)

**C1 (10).** For **3** of your use cases, name which Assignment 2 requirement(s) (by ID) each one satisfies.
**C2 (5).** In ~100 words, identify one use case you initially scoped wrong (too big or too small) and how you fixed it.

---

## Deliverable checklist

- [ ] ≥6 actors matching real Pulse roles/systems
- [ ] ≥10 use cases spanning membership/booking/front-desk/equipment/reporting
- [ ] ≥2 «include», ≥2 «extend», correctly modeling shared/conditional behavior (not sequencing)
- [ ] 5 fully dressed descriptions with all required fields, each with a specific alternate flow
- [ ] Traceability for 3 use cases to Assignment 2 requirement IDs
- [ ] A reflection on a scoping correction
- [ ] AI-use note if applicable

## Grading rubric (100 points)

| Criterion | Exemplary | Proficient | Developing | Beginning | Pts |
|---|---|---|---|---|---:|
| **A1 Actors** | ≥6, all real Pulse roles/systems, primary/supporting distinguished | 5 | 3–4 | ≤2 | 10 |
| **A2 Use cases** | ≥10, well-scoped (not fragments or subsystems), spanning all 5 areas | 8–9 or one area missing | 5–7 | <5 | 15 |
| **A3 Relationships** | ≥2 include + ≥2 extend, correctly distinguished, ≥1 generalization | One category short | Relationships present but misused (sequencing, not shared/conditional) | Missing/absent | 10 |
| **B Five descriptions** | All 5 complete, correct fields, specific alternate flows | 4 complete | 2–3 | ≤1 | 50 |
| **C1 Traceability** | 3 correct, specific traces to real requirement IDs | 2 correct | 1 correct | None | 10 |
| **C2 Reflection** | A real, specific scoping correction described | Vague correction | Describes a non-scoping issue | Not attempted | 5 |
| **Professionalism** | Clean diagram, consistent notation, within length | Minor issues | Hard to read | — | −10 max penalty |

*Late policy per syllabus §5.2. AI-use note required if AI used (§5.4).*

## Academic integrity & AI use
Individual work. AI may help format the diagram or descriptions; the actor/use-case identification and relationship choices must be yours and defensible. AI-use note required if used.


## 2. Labs (7)

Python, standard library only (Lab 05 uses `sqlite3`), graded by `pytest` plus a rubric. Each lab folder: `README.md` (background, what to implement as a table of functions, how it is graded, how to run, what to submit), `starter/` (the files students edit, with stubs and docstrings), `tests/` (the autograder; never edited by students), `rubric.md` (point breakdown and common deductions), `solution/` (reference solution, released after the due date). Labs reproduce canonical models from lectures (for example Lab 03 uses the Booking state machine exactly as taught in Week 7 Lecture B).

**Golden example: Lab 03 README (verbatim):**

# Lab 03 — State Machine Engine

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 8 · **Tied to:** Week 7 Lecture B (State Machine Diagrams)

## Background

Week 7 Lecture B gave you the Booking state machine on the board. A state machine diagram is only a *model* until something actually drives an object through it. In this lab you build a small, general finite-state-machine engine, then configure it with the **exact** Booking state machine from lecture — and you make the engine itself reject the one thing Week 7 Lecture B called out as a real modeling defect: **two transitions from the same state, on the same event, whose guards can both be true at once** (ambiguous — which one actually fires?).

## The canonical Booking state machine (reproduced from Week 7 Lecture B)

- **States:** `Requested` (initial), `Confirmed`, `Waitlisted`, `CheckedIn`, `Completed` (final), `Cancelled` (final), `NoShow` (final).
- **Transitions** — event, guard key (the exact string your context dict should use), target:

| Source | Event | Guard key | Target |
|---|---|---|---|
| Requested | `capacityChecked` | `seats_available` | Confirmed |
| Requested | `capacityChecked` | `class_full` | Waitlisted |
| Waitlisted | `spotOpened` | `next_in_line` | Confirmed |
| Waitlisted | `memberCancels` | *(none)* | Cancelled |
| Confirmed | `memberCancels` | `before_class_start` | Cancelled |
| Confirmed | `checkIn` | `on_class_day_before_end` | CheckedIn |
| Confirmed | `classEnds` | `never_checked_in` | NoShow |
| CheckedIn | `classEnds` | *(none)* | Completed |

A transition with **no guard** always fires when its (source, event) is matched. A transition **with** a guard fires only when the caller-supplied `context` dict has that key set to `True`.

## What to implement

Edit `starter/state_machine.py`. Implement every function per its docstring:

| Function | Does |
|---|---|
| `build_machine(states, initial, final_states, transitions)` | Validates and returns a machine dict; raises `StateMachineError` on an unknown state referenced anywhere, or `initial` not in `states`. |
| `available_transitions(machine, state, event, context)` | Every transition matching `(state, event)` whose guard is `None` or `context.get(guard)` is `True`. |
| `fire(machine, state, event, context=None)` | The new state after firing. Raises `StateMachineError` if zero transitions match ("no transition"), or if **more than one** matches ("ambiguous transition") — this is the guard-overlap rejection Week 7 Lecture B asked for. |
| `is_final(machine, state)` | `True` if `state` is in the machine's final states. |
| `run(machine, state, events)` | Fires a list of `(event, context)` pairs in order starting from `state`; returns the list of states visited (including the start state). Stops and re-raises on the first invalid firing. |
| `reachable_states(machine)` | Every state reachable from `initial` by following transitions, **ignoring guards** (i.e., treat every transition as available) — used to catch states nobody can ever reach. |
| `booking_machine()` | Returns the canonical Booking state machine above, built via `build_machine`. |

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-03/tests -v
```

## Submit

- `starter/state_machine.py`
- `WRITEUP.md` (≈ ½ page): explain, in your own words, why `fire` treats "more than one matching transition" as an error rather than just picking the first match — connect it to Week 7 Lecture B's discussion of overlapping guards. AI-use note if applicable.

## Rubric

See `rubric.md`.


**Golden example: Lab 03 rubric (verbatim):**

# Lab 03 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 20). The 20 tests, grouped:

| Group | Tests | Focus |
|---|---:|---|
| `build_machine` | 4 | basic construction; unknown initial/final/transition-state rejected |
| `available_transitions` / `fire` basics | 3 | unguarded match; happy-path firing; no-match error |
| ambiguity rejection | 2 | two unconditional transitions on the same (state, event); two guarded transitions both true at once |
| `is_final` | 1 | final vs. non-final |
| `run` | 2 | multi-step happy path; propagates an error on a bad event |
| `reachable_states` | 2 | toy machine; a deliberately unreachable state is excluded |
| the canonical Booking machine | 6 | states/initial/final match Week 7 Lecture B exactly; confirmed path; waitlist path; no-show path; overlapping capacity guards rejected; every state reachable |

Partial credit is automatic (per-test). Getting `build_machine`, `available_transitions`, and `fire` right earns the bulk of the points even before `booking_machine` is attempted.

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| `fire` is implemented in terms of `available_transitions` (not a second, separate matching loop) | 5 |
| Readable names, short functions, docstrings kept or improved | 5 |
| Errors raised as `StateMachineError` with a message naming the state and event | 5 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Correctly explains why "more than one match" is treated as an error, not resolved by picking the first | 6 |
| Explicitly connects this to Week 7 Lecture B's overlapping-guard discussion (for example two Confirmed→Cancelled transitions with overlapping guards) | 6 |
| AI-use note present if AI was used; clarity | 3 |

## Common deductions
- `fire` re-implements the (state, event, guard) matching logic separately from `available_transitions` → −5 code quality even if tests pass.
- `reachable_states` that only looks one hop deep instead of traversing the whole graph → autograder test fails (already counted).
- Guard keys hardcoded with different spelling than the table in the README (e.g., `seatsAvailable` instead of `seats_available`) → every Booking-machine test fails; check spelling first if that whole group is red.

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-03/tests -v` runs the reference solution (20/20).


**Shared lab setup text (`course/labs/README.md`, verbatim):**

# Labs — Overview and Setup

**IST 420: Systems Analysis and Design**

The labs build the small analytical tools a systems analyst relies on: a use-case model validator, a class-diagram checker, a finite-state-machine engine, a coupling/cohesion analyzer, a minimal data access layer over SQLite, and a UI/form validator. They are **Python**, standard library only (Lab 05 uses `sqlite3`, which ships with Python), graded by an autograder (`pytest`) plus a short rubric for code quality and a write-up.

You do **not** need to be a strong programmer. Every lab ships with:
- `README.md` — what to build, how it's graded, how to run the tests
- `starter/` — the file(s) you edit, with function stubs and docstrings
- `tests/` — the autograder; run it as often as you like
- `rubric.md` — the point breakdown
- `solution/` — a reference solution (released after the due date; instructors have it now)

## One-time setup (Lab 00 verifies this)

From the `course/` directory:

```bash
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r labs/requirements.txt
```

Python **3.10 or newer** is required (`python3 --version`).

## Running a lab's tests

```bash
cd course
source .venv/bin/activate
pytest labs/lab-02/tests -v
```

Green = that check passes. The autograder score is the fraction of tests passing (see each `rubric.md` for the exact split with the code-quality/write-up points).

## What you submit

Per each lab's README — normally the edited file(s) from `starter/` plus a short `WRITEUP.md`. Do **not** edit files in `tests/`. Do not submit `solution/`.

## Academic integrity

Labs are individual. You may discuss approach with classmates; the code and write-up you submit must be your own. Generative AI is permitted **with an AI-use note in your `WRITEUP.md`** (which tool, what for, what you changed). You must be able to explain every line you submit. See syllabus §5.3–5.4.

## Lab index

| Lab | Title | Tied to | Assigned | Due |
|---|---|---|---|---|
| 00 | Environment Setup | Week 1 Lecture A | Week 1 | Week 1 (credit/no-credit) |
| 01 | Use-Case Model Validator | Week 5 Lecture B | Week 5 | Week 6 |
| 02 | Class Diagram Checker | Week 6 Lectures A and B | Week 6 | Week 7 |
| 03 | State Machine Engine | Week 7 Lecture B | Week 7 | Week 8 |
| 04 | Coupling & Cohesion Analyzer | Week 8 Lecture A | Week 8 | Week 10 |
| 05 | CRUD/DAL Prototype (SQLite) | Week 11 Lectures A and B | Week 11 | Week 12 |
| 06 | UI Wireframe & Form Validator | Week 12 Lectures A and B | Week 12 | Week 13 |


# PART K. TROUBLESHOOTING / INBOX

## 1. Purpose

The Troubleshooting / Inbox page helps students solve problems with the site itself (grades not showing, quiz not saving, a lab test failing, a video that will not play) and routes everything else to the instructor. It works in tiers:

- **Tier 1 (offline, always available):** a rules engine in the browser that matches the student's question against `course/troubleshooting/rules.json` and the generated FAQ, using the student's own browser state (which quizzes are started, submitted or missing from Grades, whether storage works). No network, no data sent anywhere.
- **Tier 2 (optional):** if the site owner sets a service address in `docs/config.json`, an AI helper answers from a server-only knowledge file generated from the course data (schedule, weights, labs, assignment rubric criteria, syllabus policies). It never receives answer keys, lab solutions, student data or secrets, and it may only link to pages listed in `kb_links.json`.
- **Student inbox draft agent:** a local tool that reads sample student questions and writes a **draft** reply for each, grounded in the current syllabus text. It runs in `draft_only` mode and must stay in `draft_only`; nothing is ever sent anywhere (no email, no network). A second mode exists only as a clearly marked local simulation.

Topic groups on the page: Grades and quizzes; Labs and autograder; Assignments and rubrics; Lectures and videos; Site not working; Other.

## 2. Rule file format (`rules.json`, version 1, 18 rules)

Note in the file: Tier 1 rules for the Troubleshooting helper. Rules are data: docs/assets/troubleshoot.js evaluates them offline. Each rule has tests (positive and negative) that tests/test_troubleshoot.py runs.

Each rule has: `id`; `topics` (one or more of the groups above); `keywords_any` (a match needs at least one); `keywords_all` (all must appear, may be empty); `requires` (conditions on the student's browser state, for example `unsubmitted_with_blanks`); `priority` (higher wins); `needs_instructor` (true means the answer tells the student to email the instructor); `answer` (text with placeholders such as `{quiz}`, `{blank}`, `{total}` filled from the state); `links` (label and href, placeholders allowed); and `tests` (example questions with a simulated state and `expect: match` or `nomatch`, plus `contains` text). Tests are checked by the build and are not shipped to students.

## 3. The current rules (id, topics, priority, condition, answer)

| id | topics | priority | requires | needs instructor | sample keywords | answer |
|---|---|---|---|---|---|---|
| grade-not-showing-unsubmitted-blanks | grades | 90 | unsubmitted_with_blanks | False | grade, grades, score, scores, showing, show up | Your {quiz} attempt is saved but not submitted: {blank} of {total} questions are blank. Answer them, press Submit, and your score will appear on the Grades page. If it still doesn't show, tell me what the results screen says. |
| grade-not-showing-unsubmitted-complete | grades | 89 | unsubmitted_all_answered | False | grade, grades, score, scores, showing, show up | Every question on your {quiz} attempt is answered, but it has not been submitted yet, so there is no score. Scroll to the bottom of the quiz and press Submit. Your score will then appear on the Grades page. |
| grade-not-showing-submitted-unrecorded | grades | 88 | submitted_not_in_grades | False | grade, grades, score, scores, showing, show up | Your {quiz} was submitted, but this browser has no record of it on the Grades page. Check that you are in the same browser and device you took it on, not in a private window, and that site storage is not blocked. Open the quiz and use the Download my result bu |
| storage-blocked | grades, site | 95 | storage_blocked | False | grade, grades, score, scores, showing, show up | This browser is blocking site storage, so quiz progress and grades cannot be saved here. Allow site data for this site (or leave private browsing), then reload the page. Until then, use Export on the Grades page to keep a copy. |
| grade-not-showing-no-attempts | grades | 70 | nothing_started | False | grade, grades, score, scores, showing, show up | I don't see any quiz attempts on this device yet. A score appears on the Grades page only after you press Submit on a quiz, in the same browser on the same device. If you took quizzes somewhere else, they won't show here, and your official grades are in Canvas |
| grade-not-showing-general | grades | 20 | (none) | False | grade, grades, score, showing, show up, shows up | Scores appear on the Grades page after you press Submit on a quiz, in the same browser on the same device. Your submitted quizzes are recorded there; the Grades page is a practice tracker and your official grades are in Canvas. Tell me which quiz it is and wha |
| quiz-graded-wrong | grades | 60 | (none) | True | graded wrong, marked wrong, wrong grade, incorrect, unfair, mistake | Every quiz result explains each question and links to the lecture section it comes from, so re-read that first. The seed on the results screen reopens the exact same paper, and you can download the result as a file. If you still think a question was marked wro |
| quiz-answers-request | grades, other | 99 | (none) | False | what is the answer, what's the answer, give me the answer, give me the answers, answers to the quiz, quiz answers | I can't give out quiz or exam answers, but I can help you learn the idea. After you submit a quiz, each question explains its answer and points to the lecture section to review. Tell me which concept is confusing and I'll point you to the right lecture page. |
| grade-change-request | grades, other | 98 | (none) | True | change my grade, raise my grade, bump my grade, give me a 100, give me an a, give me full | I can't change grades or make grading exceptions: your instructor decides those. I can tell you the stated policy, which is in the syllabus. If you'd like to ask for a change, use the Draft a message button below and send the draft to your instructor yourself. |
| extension-or-accommodation | other, assignments | 80 | (none) | True | extension, more time, accommodation, accommodations, excused, sick | Extensions, make-ups, late penalties and accommodations are decided by your instructor, and I can only share what the syllabus says. Late work, extensions and make-ups are covered in the syllabus policies, including how far ahead to ask. Use the Draft a messag |
| due-date | assignments, labs, grades, other | 75 | mentions_item | False | due, deadline, when is, when do, when does, what week | {item_text} Check the weekly overview page for everything due that week, and the syllabus for the late-work policy. |
| lab-autograder-failing | labs | 65 | (none) | False | autograder, tests fail, test fails, tests failing, test failing, failing test | Read the first failing test: it prints the test name and why it failed. Fix that one first, then run the tests again with {run}. You can run a single test with pytest -k and part of its name. The lab README's What to implement section says what each function m |
| lab-where-to-start | labs | 64 | mentions_lab | False | don't understand, dont understand, where to start, confused, stuck, how do i start | {lab} builds on {tied_to}. If it feels unfamiliar, review those lecture pages first, then re-read the lab README's What to implement section and run the tests to see what is still failing. {uses} |
| lab-setup | labs, site | 66 | (none) | False | install, venv, pip, modulenotfound, no module, python not found | You need Python 3.10 or newer. From the course folder create a virtual environment, activate it, and install the lab requirements, then run the lab's tests again. Lab 00 is the setup check: all of its tests must pass for credit. If a command is not found, chec |
| video-not-playing | lectures, site | 60 | (none) | False | video, videos, won't play, wont play, not playing, black screen | Recorded lectures are split into parts: use the Part buttons under the player, and the next part starts by itself. If scrubbing snaps back to the start, the site is being served without range support: run python3 scripts/serve.py instead of python3 -m http.ser |
| blank-page | site | 58 | (none) | False | blank, white page, nothing loads, not loading, broken, won't load | Try a hard refresh first: Cmd+Shift+R on a Mac, Ctrl+Shift+R on Windows. Open the site by its address instead of double-clicking a file, and make sure JavaScript is on. If it still looks wrong, try another browser and tell me what you see. |
| stale-cache | site | 57 | (none) | False | old version, outdated, stale, not updating, didn't update, didnt update | Your browser may be showing saved copies of old files. Do a hard refresh: Cmd+Shift+R on a Mac, Ctrl+Shift+R on Windows. If it still shows the old version, clear this site's cached files in your browser settings. |
| dark-or-phone | site | 56 | (none) | False | dark mode, light mode, theme, phone, mobile, small screen | Use the half-circle button in the page header to switch between light and dark. The pages adapt to phone width; if a table is wide, scroll it sideways inside its box. If something still looks wrong, tell me the page and your device. |

**One complete rule with its tests (golden example):**

```json
{
 "id": "grade-not-showing-unsubmitted-blanks",
 "topics": [
  "grades"
 ],
 "keywords_any": [
  "grade",
  "grades",
  "score",
  "scores",
  "showing",
  "show up",
  "shows up",
  "missing",
  "appear",
  "not there",
  "recorded",
  "tracker"
 ],
 "keywords_all": [],
 "requires": [
  "unsubmitted_with_blanks"
 ],
 "priority": 90,
 "needs_instructor": false,
 "answer": "Your {quiz} attempt is saved but not submitted: {blank} of {total} questions are blank. Answer them, press Submit, and your score will appear on the Grades page. If it still doesn't show, tell me what the results screen says.",
 "links": [
  {
   "label": "Grades",
   "href": "grades.html"
  },
  {
   "label": "{quiz}",
   "href": "{quiz_href}"
  }
 ],
 "tests": [
  {
   "question": "why isnt my grade showing up",
   "state": {
    "storage": "ok",
    "quizzes": [
     {
      "id": "week-03-quiz",
      "label": "Week 3 quiz",
      "week": 3,
      "started": true,
      "submitted": false,
      "answered": 8,
      "total": 10,
      "attempts": 0,
      "inGrades": false,
      "at": "2026-10-20T15:00:00Z"
     }
    ],
    "labs": []
   },
   "expect": "match",
   "contains": "2 of 10 questions are blank"
  },
  {
   "question": "why isnt my grade showing up",
   "state": {
    "storage": "ok",
    "quizzes": [
     {
      "id": "week-03-quiz",
      "label": "Week 3 quiz",
      "week": 3,
      "started": true,
      "submitted": true,
      "answered": 10,
      "total": 10,
      "attempts": 1,
      "inGrades": true,
      "at": "2026-10-20T15:00:00Z"
     }
    ],
    "labs": []
   },
   "expect": "nomatch"
  },
  {
   "question": "how do I change dark mode",
   "state": {
    "storage": "ok",
    "quizzes": [
     {
      "id": "week-03-quiz",
      "label": "Week 3 quiz",
      "week": 3,
      "started": true,
      "submitted": false,
      "answered": 8,
      "total": 10,
      "attempts": 0,
      "inGrades": false,
      "at": "2026-10-20T15:00:00Z"
     }
    ],
    "labs": []
   },
   "expect": "nomatch"
  }
 ]
}
```

## 4. Knowledge builder and safety rules

Build the knowledge for the Troubleshooting helper from the course data.

Writes three files:
  server/knowledge.md      the helper's knowledge (server-only: never published, never sent to the browser)
  server/kb_links.json     the site pages the helper is allowed to link to
  docs/assets/faq.json     the public FAQ (also used by the offline Tier 1 helper)

Sources: course/plan.json (schedule, weights, labs, assignments), course/syllabus.md (policies), each assignment's
rubric table (criterion names and points only), each lab's README and rubric.md (how to run, how it is graded), and
the generated flow of pages. Nothing is hand-typed twice, and no count is written into prose: every number comes from
the data. The knowledge holds NO answer keys, NO lab solutions, NO student data and NO secrets (a test checks it).

Usage:  python3 scripts/site/build_kb.py

Safety rules for anything generated for this page: never include answer keys, lab solutions, student data, or secrets; never hard-code counts (derive them from `plan.json`); Tier 1 must keep working offline with no service configured; the inbox draft agent stays in `draft_only`.

## 5. FAQ shape (2 public entries generated from the course data)

```json
[
 [
  "topics",
  [
   "grades",
   "labs",
   "assignments",
   "lectures",
   "site",
   "other"
  ]
 ],
 [
  "faq",
  [
   {
    "id": "faq-01",
    "topic": "grades",
    "q": "Why isn't my quiz score showing on the Grades page?",
    "a": "A quiz score is recorded only when you press Submit on the quiz, in the same browser on the same device. If the attempt is saved but not submitted, or some questions are blank, there is no score yet: finish it and press Submit. If you did submit, check that you are in the same browser and device, not in a private window, and that site storage is not blocked. The results screen also has a button to download your result.",
    "keywords": [
     "grade",
     "grades",
     "score",
     "showing",
     "missing",
     "not showing",
     "appear",
     "tracker",
     "submitted",
     "quiz"
    ],
    "links": [
     {
      "label": "Grades",
      "href": "grades.html"
     }
    ]
   },
   {
    "id": "faq-02",
    "topic": "grades",
    "q": "Is the Grades page my official grade?",
    "a": "No. It is a practice tracker kept in your own browser. Your official grades are in Canvas.",
    "keywords": [
     "official",
     "canvas",
     "real grade",
     "grades page",
     "tracker"
    ],
    "links": [
     {
      "label": "Grades",
      "href": "grades.html"
     }
    ]
   },
   {
    "id": "faq-03",
    "topic": "grades",
    "q": "How is my course percentage worked out?",
    "a": "The Grades page uses the syllabus weights (weekly quizzes 10%, assignments 25%, labs 25%, midterm exam 15%, final exam 20%, participation & discussion 5%). It averages only the work you have scores for, so it moves as you add scores. The lowest 2 weekly quizzes are dropped once enough quizzes are in.",
    "keywords": [
     "percentage",
     "percent",
     "weights",
     "weighted",
     "calculate",
     "average",
     "drop",
     "lowest"
    ],
    "links": [
     {
      "label": "Grades",
      "href": "grades.html"
     },
     {
      "label": "Syllabus",
      "href": "syllabus.html"
     }
    ]
   },
   {
    "id": "faq-04",
    "topic": "grades",
    "q": "Which quiz attempt counts on the Grades page?",
    "a": "The Grades page counts your best attempt by default. A switch lets you count your latest attempt instead. Which attempts count for your official grade is decided in Canvas by your instructor.",
    "keywords": [
     "attempt",
     "best",
     "latest",
     "retake",
     "which attempt",
     "counts"
    ],
    "links": [
     {
      "label": "Grades",
      "href": "grades.html"
     }
```


# PART L. VIDEOS

## 1. How videos attach to lectures

- Each lecture video is delivered as **six parts** (one file per part), about one hour in total. They are generated outside this flow (NotebookLM has no API), so the flow only **registers** them.
- Registration lives in `plan.json` on the lecture entry as `parts`: `[{ "file": "week-08/week-08-b-part-1.mp4", "title": "Part 1", "seconds": 493 }, ...]`. Files are `media/week-NN/week-NN-x-part-N.mp4`; durations come from the file. A lecture with no parts shows "Video coming soon".
- Part order: use the number in the file name; if a file has a topic name instead (for example "Systems_Boundaries"), order by the lecture outline and then file save time, and record the assumption in the report.
- The page shows one player, a part list and a header such as "6 parts · 54:37 total". Parts auto-advance.
- Videos are large and are **never committed** to the code repository.
- Suggested `videos.yaml` shape for the Dropbox folder: lecture id, folder or file name per part, order, a title per part (topic name if known, else "Part N"), and duration in seconds.

## 2. Current video coverage (from `plan.json`)

| Lecture | Parts | Total | Part titles |
|---|---|---|---|
| 1A | 6 | 50 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 1B | 6 | 45 min | Part 1; Systems: Boundaries; Systems: Flows; Part 4; Technology Integration; Part 6 |
| 2A | pending |  |  |
| 2B | pending |  |  |
| 3A | 6 | 48 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 3B | 6 | 51 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 4A | 6 | 54 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 4B | 6 | 52 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 5A | 6 | 50 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 5B | 6 | 54 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 6A | 6 | 50 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 6B | 6 | 49 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 7A | 6 | 58 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 7B | 6 | 58 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 8A | 6 | 54 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 8B | 6 | 54 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 9A | 6 | 53 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 9B | pending |  |  |
| 10A | 6 | 55 min | Class and Method Design; Constraints and Contracts; Creational Patterns; Patterns, Part 4; Reuse, Optimization, and OCL; Method Specifications |
| 10B | 6 | 47 min | The Workshop Method; Lecture 10B: Patterns; Week 10, Lecture B, Part 3; Method Specification; Contracts, Code & Tests; Writing a Method Spec |
| 11A | 6 | 55 min | Why Data Must Persist; Files & Relational Tables; DB Transactions & Objects; NoSQL Models; Where Data Lives; Week 11, Lecture A, Part 6 |
| 11B | 6 | 54 min | Part 1; Part 2; Part 3; Part 4; Part 5; Data Access Layer Walkthrough |
| 12A | 6 | 58 min | The Interface Is the System; Part 2; The HCI Layer; Navigation & Input Design; Input & Output Design; Part 6 |
| 12B | 6 | 49 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 13A | 6 | 57 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 13B | 6 | 53 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 14A | 6 | 61 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 14B | 6 | 57 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 15A | 6 | 52 min | Part 1; Part 2; Part 3; Part 4; Part 5; Part 6 |
| 15B | pending |  |  |

## 3. Lecture video pack inputs (for the writer agents)

For each lecture the Dropbox holds a zip of six parts: a cleaned script per part (`1_Script_PartN.txt`, about 1,300 to 2,000 words), seven 1920x1080 figures per part (`2_` to `8_`), and a one-page fact sheet per part (`9_Fact_Sheet.pdf`), plus a standalone fact sheet PDF per lecture. These are the **content source** for the lecture page, the script and the quiz questions; the video itself follows the script.


# PART M. ACCEPTANCE CHECKS (RUN THESE ON THE OUTPUT)

Each generated file is accepted only if the matching check passes. These are the same checks that gate the current course. The builder repo can run them on your output folder; if they cannot be run, apply the rule list by hand and mark the file "unchecked".

| File type | Check | What it enforces |
|---|---|---|
| Lecture page (`week-NN-x.md`) | lecture_check | exact front matter keys; H2 order; at least 1,500 words; 3 to 5 objectives each tagged with CO-N; 6 to 12 key terms; at least one svg and one widget directive; 3 to 5 check-yourself blocks with exactly one correct answer and a `why`; activity with Team size, numbered Steps adding to 30 minutes, Deliverable and a rubric summing to 25; no em dashes, TODO or lorem ipsum; acronyms defined; no hand-typed plan counts |
| Script (`scripts/week-NN-x-script.md`) | script_tools | strict `##`/`###` structure and field labels; segment kinds and order; exactly two pause segments; every content segment ends with a recap; scene narration 45 to 120 seconds and at most 1,200 characters; 7,500 to 8,500 narrated words; runtime 57 to 63 minutes; at least four visual types; no parentheses, em dashes, markdown, URLs or tables in narration |
| Diagrams (`.svg`) | part of lecture_check | `viewBox`, `<title>`, `<desc>`, no fixed width/height, no hard-coded colours (theme classes only), no images or scripts |
| Widgets (`.js`) | widget_smoke | mounts in a headless browser, clicks every control, throws nothing, uses no network, has at least one real control |
| Quiz and exam banks | bank | schema, 2 to 3 variants per item, exactly one correct answer, no duplicate options, no "all of the above", valid `ref` anchors and objectives, explain names the lecture section, quiz totals 10 points, exam totals 100 |
| All published text | originality | fails on shared runs of eight or more words with the instructor's reference material |
| Whole site | site test suite + link check | all internal links resolve; counts match `plan.json`; grading, grades, troubleshooting and rubric files agree with the banks |

**Coupling to remember:** the rubric file for written answers is keyed to specific question ids in the banks. Regenerating a bank without its rubric fails the consistency test.


# PART N. KNOWN CANON INCONSISTENCIES (DO NOT COPY THESE; FLAG THEM)

The existing course has a few unresolved inconsistencies. Do not silently copy either side. Where a regenerated page touches one, follow the Pulse Fitness case packet (Part C) and the canonical models in Part B section 2 (the Booking state machine and the 11-class model), and add a note "needs Kaden review".

- Assignment 3 UC-06 (check-in) says the class has not yet started; the canonical Booking machine and Lab 03 allow check-in on class day, before class end. Its alternate flow 2b blocks frozen or cancelled memberships; the state machine has no membership guard.
- Waitlist "next in line" is undefined; the class model has no priority data for the Elite tier.
- `status` is a free string in the class model while the state machine names seven states.
- FR-10 (cross-studio utilization report) has no owning class; Assignment 4 C2 mentions a ReportingService that is not one of the 11 classes.
- Assignment 3 key makes Personal Trainer a specialization of Instructor; Assignment 4 key makes both siblings under StaffMember.
- Equipment to MaintenanceRecord: Assignment 4 key says association; the legacy midterm key said association or composition.
- Requirement IDs: Week 4B uses NFR-01 and NFR-04 for the same check-in target in different places; Week 5A uses NFR-01 (matches the Assignment 2 key).
- Use-case numbering differs across files (UC-01 vs UC-04); lectures mark numbering as illustrative.
- DWT chapter numbers disagree between plan.json and assignment texts for Weeks 3, 4, 5 and 6.
- Assignment 6 timing: plan.json has it assigned in Week 13; the legacy Week 11 and 12 notes say Week 12 (and Assignment 5 due start of Week 13; plan.json says Week 14). Lectures name only Lab 06 as assigned in Week 12 and point to the week overview for dates.
- Legacy week-13 notes number Book a Class as UC-04, give a 5-second check-in target and put construction in Week 13; Assignment 4 uses UC-01, Week 13B requirement N1 says 2 seconds at 95 percent, and plan.json puts construction in Week 14.
- 12A adds interface evaluation as a fifth design-process step from DWT; verify against DWT.
- 15A adds the four maintenance types (corrective, adaptive, perfective, preventive), which are not in the deck. 15A's pilot at Riverside comes from the Assignment 6 key and is labeled an assumption.
- The 14A Hofstede note (original survey drawn from one multinational's employees) is from the author's own knowledge; verify.


## Corrections the instructor's notes needed (also in Part B section 8)

Trough (not Through); client-based vs client-server (two-tier, three-tier, n-tier; three-tier and n-tier are mainstream); MongoDB is a document store with JSON-like documents; time-series databases; Scrum is a lightweight framework with Product Owner, Scrum Master, developers and self-managing teams; Hawthorne effect; conversion plan; realistic hardware specs; connascence per DWT with "verify against DWT" notes; include = mandatory, extend = optional or conditional; deferred events are held in a pool; UML dated to the 1990s, not the 1980s; RAD taught as a pacing choice, not "data-centric"; DAD and SAFe described as agile scaling frameworks. Further fixes found while writing are listed in each agent's report in the git history of the lecture files.

# PART O. WHAT THE FLOW SHOULD OUTPUT

Mirror the repository paths so the fixed builder can render the result:

```
course/plan.json                          (only if the course shape changes; otherwise unchanged)
course/syllabus.md
course/lectures/week-NN-a.md, week-NN-b.md
course/lectures/scripts/week-NN-x-script.md
course/lectures/diagrams/wNNx-*.svg
docs/assets/widgets/<widget-name>.js
course/quizbank/week-NN.json, midterm.json, final.json
course/assignments/assignment-0N.md
course/labs/lab-0N/README.md, rubric.md (starter, tests and solution only if requested)
course/troubleshooting/rules.json
reports/: weekly report, coverage table (lecture x objective x quiz item), comparison with the existing pages, cost summary
```

Rules: write to a **new** folder, never over the source; mark anything not traceable to a fact sheet as "needs Kaden review"; do not publish; do not include keys or secrets; the Week 1 output is reviewed and approved before the rest is generated.


# PART P. GOLDEN LECTURE PAGE (VERBATIM: Week 4 Lecture B, a complete passing example)

Use this as the model for structure, depth, tone and the directives. Your lectures should match it in shape and rigor, not in wording.

---
week: 4
lecture: b
title: Requirements determination
status: deck-based
minutes: 60
objectives: CO-3
---

## Overview

Requirements determination is the work of finding out what a new system must do and how well it must do it, then writing that down so everyone can build, test and judge the system against it. A requirement is a statement about the system, and it answers a "what" question rather than a "how" question. Requirements come in two broad kinds: functional requirements describe things the system does or holds, and non-functional requirements describe qualities such as speed, security and ease of use. Analysts gather them with five core techniques (interviews, Joint Application Development (JAD) sessions, questionnaires, document analysis and observation), and each technique sees the problem from a different angle with its own blind spots. Storyboarding and prototyping help stakeholders react to something concrete, and artificial intelligence (AI) tools can speed up the paperwork if you verify every output. This lecture follows the Pulse Fitness Booking and Membership System (PBMS) project from raw complaints to testable requirement statements. It also prepares you for Assignment 2, the Requirements Determination Plan and Findings, which is due at the start of Week 5.

## Why it matters

A systems analyst is hired to turn vague organizational pain into something a team can build. At Pulse Fitness nobody walks in and says "we need a waitlist state machine"; they say "booking is a mess" or "I shout names across the lobby." The quality of what the analyst writes down in the next few weeks decides whether the design, the code and the tests aim at the right target. A missed requirement found late is expensive because models, screens and data structures already depend on the wrong assumption. Choosing the wrong technique is just as costly: ask only the studio managers and you will design for the people who watch the problem instead of the people who live inside it. The same skills carry into every later assignment, because use cases, class models and test plans all start from the requirement list you build now.

## Learning objectives

- Classify a requirement statement as functional, non-functional or mixed, and rewrite a vague statement into a testable one. (CO-3)
- Plan and run each of the five gathering techniques, including the habits that protect against its typical bias. (CO-3)
- Compare the techniques on depth, breadth, integration of information, user involvement and cost, and justify a sequence for a given project. (CO-3)
- Explain when storyboarding, prototyping and AI assistance help requirements work, and what cautions apply to each. (CO-3)
- Derive business, functional and non-functional requirements from a raw stakeholder quote and trace each back to its source. (CO-3)

## Key terms

- **Requirement**: A statement of what a system must do or what quality it must have, written so it can be checked.
- **Requirements determination**: The process of gathering, analyzing and documenting what stakeholders need from a new system.
- **Business requirement**: A statement of why the organization needs something, written in business terms and independent of any system feature.
- **Functional requirement**: A requirement for a process the system performs or information it must contain.
- **Non-functional requirement**: A requirement for a behavioral property or quality of the system, such as performance, security, usability or reliability.
- **Joint Application Development (JAD)**: A structured, facilitated working session that brings many stakeholders and analysts together to define requirements.
- **Closed, open and probing questions**: Questions that ask for a specific fact, invite a broad answer, or dig deeper into an earlier answer.
- **As-is system**: The current way work is done, with its tools, forms and workarounds, as opposed to the to-be system that will replace it.
- **Hawthorne effect**: The tendency of people to change their behavior because they know they are being observed.
- **Future enhancements list**: A parking lot for valid needs that fall outside the current project scope.
- **Traceability**: The ability to follow a requirement back to its source and forward to the models, code and tests that satisfy it.

## What a requirement is and the two kinds

A requirement is a statement about the system that you could, in principle, check. "The system lets a member cancel a booking" can be checked by trying it. "Members love the app" cannot. Requirements determination is the work of gathering, analyzing and documenting these statements from the people who will use, pay for, run and be affected by the system. Its purpose is to turn the high-level business need that justified the project (the system request and the charter you wrote for Assignment 1) into detailed statements precise enough to feed models, screens and code.

Notice what a requirement is not. It is not a design. "A dropdown lists the waitlisted members" is a screen decision; "the front desk can see who is on the waitlist for a class" is the need behind it. Keeping to the "what" leaves the design team free to find a good "how."

### Functional requirements

A **functional requirement** describes something the system does or something it must hold. It names an action, a calculation, a rule, an output or a piece of information. The usual test is whether you could demonstrate it by walking someone through the system. Pulse Fitness examples:

- A member can join the waitlist when a class is full.
- When a Confirmed booking is cancelled, the system promotes the first Waitlisted member and notifies them.
- An equipment coordinator can record that a treadmill is out of service and add a note about the fault.
- A studio manager can produce a report of class fill rates across all four studios.

### Non-functional requirements

A **non-functional requirement** describes how well the system must do its work or under what conditions. Textbooks group them into families, and the groups give you a checklist of questions to ask stakeholders:

| Family | What it asks | Pulse Fitness example (illustrative targets) |
|---|---|---|
| Performance | How fast, how many at once? | Check-in takes 5 seconds or less for 95 percent of members at peak. |
| Usability and accessibility | How easy, for whom? | A new front-desk associate completes check-in unaided after 30 minutes of training. Booking screens meet WCAG 2.1 level AA, the Web Content Accessibility Guidelines. |
| Reliability and availability | How dependable? | Booking is available 99.9 percent of studio opening hours. |
| Security | Who may see or do what, and how is data protected? | Card numbers are encrypted in storage and in transit. |
| Scalability and maintainability | Can it grow and be changed cheaply? | Northside, the fifth studio, can be added without redesigning the data model. |
| Constraints and environment | What must it fit into? | PBMS integrates with the existing payment gateway instead of replacing it. |

The numbers above are starting points chosen for teaching; in a real project you would agree each number with the stakeholders who will live with it. Case packet facts (four studios, a fifth planned, the existing payment gateway) are real parts of the Pulse Fitness case.

### Three levels, not two

Assignment 2 asks for business, functional and non-functional requirements, so keep the three levels straight. A **business requirement** states why: "Members should start classes on time." A functional requirement states what the system does to serve that goal. A non-functional requirement states the quality that makes the function acceptable. One complaint can produce all three, as the figure shows.

{{svg: w04b-quote-to-requirements.svg | A quote from a front-desk associate on the left with arrows to three boxes: a business requirement about queues at peak, a functional requirement to find and check in a member by typing the first letters of a name, and a non-functional requirement of five seconds or less for ninety-five percent of members at peak | One raw quote can yield a business requirement (why), a functional requirement (what) and a non-functional requirement (how well), each traceable to the same source.}}

### Practice sorting

Sorting is easier than it sounds until a sentence hides two requirements. Try the sorter, and watch for the "mixed" statements.

{{widget: requirement-sorter | Classify fifteen Pulse Fitness statements as functional, non-functional or mixed; each answer shows the reasoning and, for vague or mixed statements, a better wording.}}

## Requirement quality

Gathering statements is not enough; each one has to be good enough to design and test against. Standards for requirements engineering, such as ISO/IEC/IEEE 29148, describe the same set of qualities in slightly different words. A practical version for this course:

- **Necessary**: someone with authority needs it, and dropping it would leave a real gap.
- **Unambiguous**: two readers cannot reasonably understand it differently.
- **Singular**: one statement carries one requirement, so it can be accepted, rejected, tested and traced on its own.
- **Verifiable**: you can describe a test, a measurement or a demonstration that would show it is met.
- **Feasible**: it can be built within the budget, the schedule and the technology available.
- **Free of design**: it states the need, not the screen layout or the database table.
- **Traceable**: it has an identifier and a known source.

Vague words are the most common quality failure. Compare:

| Weak statement | Problem | Stronger version |
|---|---|---|
| The system should be fast. | No measure; "fast" is a feeling. | Class search results appear within 2 seconds for 95 percent of searches during peak hours. |
| The system handles waitlists. | Verb is too broad to test. | When a Confirmed booking is cancelled and the class has Waitlisted bookings, the system moves the first Waitlisted booking to Confirmed and notifies the member. |
| The front desk can check members in quickly and the screen is easy to read. | Two requirements, one vague. | FR: the front desk can check in a member from the class roster. NFR: roster text is legible at arm's length on the front-desk tablet. |
| Use a dropdown to choose the class. | A design decision posing as a need. | A member can select a class session to book. |

Two habits make this practical. First, write every non-functional requirement with a number and a condition, because "how well" can only be checked against a measure. Second, give each statement an identifier, a priority, and a source, so later work can point back to it. A minimal requirements table looks like this:

| ID | Statement | Type | Priority | Source |
|---|---|---|---|---|
| FR-03 | The system promotes the first Waitlisted member when a spot opens and notifies them. | Functional | High | Case packet |
| NFR-01 | Check-in takes 5 seconds or less for 95 percent of members at peak. | Non-functional | High | Q1, front-desk interview |

Use "shall" for statements that are mandatory, and keep the same verb throughout a document so readers can tell requirements from commentary.

## Best practices while gathering

### Collect now, classify later

Know the difference between the two kinds, but do not make stakeholders wrestle with it. If you stop a studio manager mid-sentence to ask "is that functional or non-functional?", you interrupt the flow of ideas, and the manager has no reason to care about the answer. Write the statement in their words, keep the source, and sort it afterward in your own notes. The sorter above is the later step; it is for you, not for them. The same logic lets you split mixed statements after the meeting rather than during it.

### Control scope, and keep a future enhancements list

Requirements gathering continues through the analysis phase, because answers raise new questions. That openness has a danger: every conversation can add wishes, and a project with a fixed budget and a fixed date cannot absorb them all. The antidote is the scope in your charter. For Pulse Fitness the case packet already lists what is out of scope: rebuilding payment processing, a public marketing website, a loyalty or rewards program, support for multiple owners and nutrition tracking.

When a member says "I'd love points for attending classes," the right response is not "no" and not "yes." It is: record it, note who asked, and place it on a **future enhancements list**. A need that is valid but outside the current scope should be visible, dated and revisited at the next planning point. Everyone who raised an idea can see it was heard, and the project boundary holds.

## Interviews

An interview is the most familiar technique: ask a stakeholder questions and listen. It is flexible, produces depth, and lets you follow surprises. It also costs real hours, because you must schedule people, talk with them one at a time, and write the notes up. The process has five steps.

1. **Select the people and build a schedule.** Cover the hierarchy, not just the top. At Pulse Fitness that means front-desk associates, instructors, personal trainers, equipment coordinators and studio managers, plus the sponsor. Managers see the problem from a distance; associates fight with it every shift.
2. **Design the questions.** Decide the goals of this particular interview and choose the mix of question types below.
3. **Prepare.** Decide how structured the session will be. An unstructured interview has goals but few set questions and suits early exploration. A structured interview follows a prepared list in a logical order and suits comparison across many people. Read the documents first, so you do not waste an hour asking what a form already says. Prepare the person too: tell them the purpose and how long it will take.
4. **Conduct.** Explain why you are there, listen more than you speak, and take notes (or record with permission). Choose an order, top-down or bottom-up, as described below.
5. **Follow up.** Write up your notes while memory is fresh, send a short summary back, and ask the interviewee to correct anything you misunderstood. Corrections at this stage cost minutes; the same corrections after design cost weeks.

### Three kinds of question

| Kind | What it does | Pulse Fitness example | Watch out for |
|---|---|---|---|
| Closed | Asks for a specific fact or a choice. | How many classes at Uptown fill up in a typical week? | Gives exact answers but nothing beyond what you thought to ask. |
| Open | Invites a broad answer in the person's words. | What parts of your shift take longer than they should? | Answers wander; you have to steer without leading. |
| Probing | Follows up on what was just said. | Can you give me an example? What happens next? | Needs a listener who is paying attention rather than reading the next question. |

A good interview mixes all three: open questions to discover, closed questions to pin down numbers, and probing questions to reach the reason beneath an offhand remark. Avoid leading questions such as "Wouldn't a waitlist fix this?"; they teach the person what you want to hear.

### Top-down and bottom-up

In a **top-down** interview you begin with broad, general questions and narrow to specifics. In a **bottom-up** interview you begin with specific, concrete questions and work toward the bigger picture. Top-down suits a person who has a clear view of goals and wants to talk about them; bottom-up suits someone who is nervous or who lives in the details, such as a front-desk associate who would rather describe yesterday's rush than discuss strategy. Many interviews start one way and switch.

{{svg: w04b-interview-levels.svg | Three stacked boxes from very general to very specific with Pulse Fitness questions, a downward arrow labeled top-down on the left and an upward arrow labeled bottom-up on the right | The same topic asked at three levels. Top-down moves from the general question to the specific one; bottom-up moves the other way.}}

The loudest-voice trap applies here. If you only interview people who are easy to schedule or high in the organization, your requirements will reflect their view. Plan the interview list deliberately.

## JAD sessions and questionnaires

### Joint Application Development

**Joint Application Development** (JAD) replaces a string of separate interviews with one structured, facilitated meeting where analysts and stakeholders work on requirements together. The strength is integration: when the instructor who wants flexible booking rules hears the front-desk lead explain what flexibility costs at the desk, the conflict is surfaced and negotiated in the room, and the whole group hears the same debate.

The elements that make a JAD session work:

- **A trained facilitator** who stays neutral, keeps to the agenda, draws out quiet participants and stops one voice from dominating. This is the hardest skill in the technique.
- **About 10 to 20 users**, chosen to represent the roles that matter. Fewer and you miss perspectives; many more and nobody gets to speak.
- **One or two scribes** who record decisions and open issues so the facilitator can concentrate on the conversation.
- **Ground rules** agreed at the start: stay on the agenda, one conversation at a time, criticize ideas rather than people, decisions are recorded, open issues are parked.
- **Careful planning**: a clear purpose, a published agenda, advance reading, and participants who bring the documents or manuals they actually use.
- **Remote options.** If people cannot meet in one place, video-based sessions work, but the facilitator must work harder to manage turn-taking and to keep documents visible.

At Pulse Fitness, a JAD session might include two front-desk associates, two instructors, a personal trainer, an equipment coordinator, two studio managers and the corporate operations lead, with the analyst as facilitator or with an outside facilitator and the analyst as a scribe. It is expensive in people-hours, so it earns its place when there are real conflicts to resolve.

### Questionnaires

A **questionnaire** is a written set of questions given to many people. It can be paper or electronic. Its strengths are reach and cost per respondent: you can ask all roughly 20 front-desk associates, or a sample of the roughly 9,000 members, at the same time. It suits situations where you need both facts and opinions from a large group, and it is often the only practical option when the users are outside the organization, as members are.

Its weaknesses are shallowness and no chance to probe. Respondents interpret questions their own way and you cannot ask them what they meant. A questionnaire also cannot surface what nobody thought to put on it. Good practice:

- Write mostly closed questions (multiple choice, rating scales, rankings) so answers can be tallied, and add one or two open comment boxes.
- Keep it short and ask one thing per question.
- Pilot it with a few people before sending; ambiguity is easy to see from outside.
- Plan who you will send it to and how you will follow up. Watch for **self-selection**: if only the most annoyed members reply, the results overstate the pain.

## Document analysis and observation

### Document analysis

**Document analysis** studies the artifacts of the current system to learn how work is really done today, the as-is system. Technical documents (if any exist) and user documents both help: forms, reports, internal messages, policy manuals, and logs. At Pulse Fitness the candidates are the ClassSpot configuration and exports, FitBill's report templates, the paper equipment binder and spreadsheet, the complaint log, and any written policies for cancellations.

What to look for:

- **Fields people added.** A hand-written note in a margin, a sticky note stuck to a form, or an extra column in the equipment spreadsheet shows a need the official system never served.
- **Fields nobody uses.** A box that is always blank may reflect a requirement that no longer exists.
- **Rules in writing.** A cancellation policy may say members can cancel up to two hours before class; check whether that is what the front desk really does.
- **Data you will need to migrate.** The documents reveal what information exists and how clean it is.

Document analysis needs no one's time and no special training, so it is a good first step. Its limit is that documents record the designed process, not the lived one. They tell you what, not why, and they can be out of date.

### Observation

**Observation** means watching people do the work, either from the side or by shadowing them for part of a shift. People forget parts of their routine, describe the official version, or do things so automatically they never mention them. Observation catches the gap between what people say and what they do, and it is a useful check on information from interviews and questionnaires. Watching a Saturday-morning rush at one studio would likely show a workaround, a shouted head count or a sticky note, that nobody would think to describe.

Observation has its own cautions:

- **The Hawthorne effect.** People who know they are being watched often change their behavior, usually by working more carefully or following the official procedure. The name comes from productivity studies at the Hawthorne Works, a Western Electric factory, in the early twentieth century; how those studies should be interpreted is debated, but the practical lesson is sound. Reduce the effect by explaining your purpose, staying in the background, observing for long enough that people relax, and not interrupting or correcting.
- **Periodic activity.** A single shift misses what happens weekly, monthly or seasonally. Month-end billing runs, the January membership surge and the quarterly equipment inspection do not appear on a random Tuesday. Ask what happens at other times, and schedule observation to catch the rare but important events.
- **Limited breadth.** You can only be in one place at a time, so a day at one studio does not tell you how Eastgate differs.

## Comparing techniques and building a plan

No technique does everything. To compare them, ask five questions about how each works:

- **Depth**: How much detail and reasoning does it give about each topic?
- **Breadth**: How many people or how much of the organization does it reach?
- **Integration of information**: Does it bring different views together and resolve conflicts, or leave you to reconcile separate pieces afterward?
- **User involvement**: How much do users take part in shaping the requirements rather than being asked or watched?
- **Cost**: How much analyst and stakeholder time and money does it consume?

The heatmap shows a reasoned rating for each. These are relative and typical; how you run a technique shifts them, and you should be able to defend any rating by explaining why it follows from how the technique works.

{{svg: w04b-technique-heatmap.svg | A grid of five techniques against depth, breadth, integration, user involvement and cost, each cell labeled low, medium or high and shaded by amount. Interviews and JAD are high on depth; questionnaires and document analysis are high on breadth; JAD is high on integration and user involvement. | Technique comparison. Darker cells mean more of the quantity (for cost, more expensive).}}

Reasoning behind the cells:

- **Interviews** are deep because you can probe, but narrow because each takes an hour of one person's time. Notes from separate interviews are not reconciled until you do it yourself, so integration is low. User involvement is medium: people answer your questions but do not shape the agenda. Cost is medium because of analyst hours.
- **JAD** is deep and involves users heavily because they work on requirements themselves. It is the best at integration because disagreements surface live. Breadth is medium: more people than an interview, but only the 10 to 20 who attend. Cost is medium: many people-hours at once and a facilitator, offset by replacing many separate interviews.
- **Questionnaires** have the widest reach for the lowest cost per respondent, but depth is low and users are only answering, not collaborating.
- **Document analysis** covers the whole formal process, often years of history across all studios, at low cost. It is shallow about people's reasons and involves no users.
- **Observation** gives fairly rich insight into actual behavior, though only about what happens to occur in the observed window. Breadth is low and, for analyst time spent waiting, cost is medium.

Where information comes from also differs. Document analysis and observation describe the as-is system. Interviews, JAD and questionnaires can also ask about problems and improvements, and interviews and JAD can explore the to-be system.

### Combine, and put them in order

A plan combines techniques so that the strengths of one cover the weaknesses of another, and the order matters because early steps make later ones cheaper. A defensible sequence for Pulse Fitness, which is the kind of reasoning Assignment 2 Part A2 asks for:

{{svg: w04b-pulse-sequence.svg | A five-step vertical chain: document analysis, interviews, JAD session, questionnaire, observation, each with a one-line reason | A suggested order for PBMS, with a reason for each position.}}

1. **Document analysis first**: it costs the least, needs no one's calendar, and gives you the vocabulary and questions for the interviews.
2. **Interviews next**: depth by role, across the hierarchy.
3. **JAD**: bring the conflicts to one room (instructor flexibility versus front-desk speed).
4. **Questionnaire**: test how widespread each need is among members and staff.
5. **Observation**: confirm what you believe against real behavior at a peak shift.

There are good arguments for other orders. You might observe earlier if you suspect the documents are far from reality, or run the questionnaire first to decide where interviews should dig. What matters is that the order is reasoned, mentions cost, speed, depth or breadth, and says what each step feeds into the next.

The right plan also depends on who the users are. For a system customers use from outside the organization, as members do, a questionnaire or a prototype test with real members matters more, because you cannot put 9,000 customers in a JAD room.

Every technique also carries a specific bias risk, which you must name in Assignment 2 Part A1: loudest-voice or hierarchy bias for interviews, facilitator dependency and dominance for JAD, self-selection for questionnaires, designed-versus-actual behavior for document analysis, and the Hawthorne effect and periodic activity for observation.

## Storyboarding, prototyping and AI-assisted requirements work

### Storyboarding

A **storyboard** is a short sequence of sketches or screens that shows a user moving through a task, like a comic strip. It makes a requirement visible before any code exists. A Pulse Fitness storyboard might show a member opening the app, finding a full cycling class, tapping to join the waitlist, receiving a notification when a spot opens, and confirming. Showing it to a few members and instructors reveals missing steps quickly, for example "I would want to see my place in line." It is cheap and fast, but it shows only the path you drew.

### Prototyping

A **prototype** is an early, partial version of the system, from paper sketches and wireframes to a clickable mock-up. People who cannot describe what they want can usually tell you what is wrong with something in front of them. A paper prototype of the front-desk check-in screen, tried by two associates during a quiet hour, can expose layout and wording problems that an interview would never find. Lecture 4A covered prototyping as a development methodology; here the point is narrower: a prototype is an elicitation tool.

Cautions: a polished prototype makes stakeholders believe the system is nearly finished; people react to colors and fonts rather than function; and each reaction can sneak a new feature past your scope. Use the lowest fidelity that answers the question, say clearly what the prototype does not cover, and record every request on the requirements list or the future enhancements list.

### AI-assisted requirements work

Generative AI tools can help with several gathering techniques, particularly where there is a lot of text. Uses worth knowing:

- **Summarize** a meeting or interview transcript.
- **Extract** the questions that were asked, the questions still open, and action items.
- **Organize** findings into tables, for example a candidate requirements table with columns for statement, type, priority and source.
- **Support traceability** by linking each draft requirement to the passage that produced it.
- **Draft documents**, such as a first version of a requirements definition or an interview guide.

The same tools create new risks, and you remain accountable for the result:

- **Verify.** An AI summary can drop a qualification, smooth a disagreement into false consensus, or invent a requirement nobody stated. Imagine an assistant summarizing a front-desk interview and adding "the system shall support wallet-pass check-in" when the associate never mentioned it. Treat each AI-drafted requirement as unconfirmed until you can point to the source passage. If you cannot, delete it.
- **Protect privacy.** Transcripts contain names, opinions and sometimes member information. Use only tools your organization or course approves, remove or mask identifying detail where you can, and get consent before recording or uploading someone's words.
- **Beware of hallucinated detail.** Numbers, standards and technical claims in AI output need checking against real sources, especially performance targets.
- **Disclose.** Assignment 2 requires an AI-use note describing what you used and how you checked it.

AI speeds up the clerical work of requirements. It does not replace talking to stakeholders, watching real work, or the judgment about what matters.

## Pulse Fitness worked example

Here is one pass through the workflow for Pulse Fitness, from a raw observation to traceable requirements and a technique choice. Suppose the analyst shadows a front-desk associate at Uptown on a Saturday morning (observation) and then follows up in an interview. The associate says: "When the rush hits I call names across the lobby, because the tablet takes forever to find anyone." The analyst also reads the ClassSpot export (document analysis) and notices a free-text "notes" field where associates have typed phone numbers, a workaround for a missing field.

**Step 1: capture.** Record the quote verbatim as Q1 with its source (front-desk associate, Uptown, observation plus interview) and date. Do not classify it yet.

**Step 2: derive and classify.**

| ID | Statement | Level | Priority | Source |
|---|---|---|---|---|
| BR-1 | Members start classes on time, so check-in must not create a queue at peak. | Business | High | Q1 |
| FR-12 | An associate can find a member's booking by typing the first letters of the member's name and check the member in. | Functional | High | Q1 |
| NFR-04 | From search to confirmation, check-in takes 5 seconds or less for 95 percent of members at peak (illustrative target). | Non-functional | High | Q1, case packet check-in volumes |
| FR-13 | The system stores a member's phone number as its own field. | Functional | Moderate | ClassSpot notes field |
| FE-01 | A member earns points for attending classes. | Future enhancement | Low | Member comment; outside scope |

**Step 3: check quality.** FR-12 is singular and verifiable. NFR-04 has a measure, a percentage and a condition. The original quote said "forever", which is feeling, so the number is a proposal to confirm with the studio managers; mark it as provisional.

**Step 4: pick the next technique.** A single associate's view at a single studio is thin. A short questionnaire to all front-desk staff would test whether slow lookup is common (breadth), and a JAD session with associates and instructors would settle what information the roster should show first (integration). The plan feeds back: the numbers and wording from this step become questions in the next.

Notice what happened. One complaint produced three levels of requirement, a data requirement came from a document workaround, a nice idea went to the future list without derailing scope, and every row can be traced to a source. That decomposition is the skill Assignment 2 grades.

## Common mistakes

- Writing non-functional requirements with vague quality words ("fast", "easy", "secure") and no measure. If you cannot imagine the test, you have not written a requirement.
- Stopping stakeholders to classify what they say, or arguing over labels, instead of collecting first and sorting later.
- Putting a design decision into a requirement ("use a dropdown") or packing two requirements into one sentence, which makes testing and tracing ambiguous.
- Relying on one technique or one level of the organization, for instance only interviewing managers, which hides how work is actually done and gives you the loudest voice instead of the whole picture.
- Pasting AI-generated requirements into a document without checking each against a source, or uploading transcripts that identify people to an unapproved tool.

## Check yourself

{{check
q: Which Pulse Fitness statement is a non-functional requirement?
a: A member can join the waitlist when a class is full
a: The system sends a confirmation message when a booking is Confirmed
a: Check-in takes 5 seconds or less for 95 percent of members at peak | correct
a: An equipment coordinator can record that a treadmill is out of service
why: A measurable response-time target says how well check-in must perform. The other statements describe things the system does.
}}

{{check
q: A studio manager says, "The booking page must let members book a class and respond quickly." What is the best response from the analyst?
a: Ask the manager to decide whether it is functional or non-functional before continuing
a: Record it in the manager's words, then later split it into a booking function and a response-time requirement with a number | correct
a: Discard it because it contains the word "quickly"
a: Copy it into the requirements table as one functional requirement
why: Collect now and classify later. The statement hides two requirements, and splitting them after the meeting keeps each testable and traceable without interrupting the stakeholder.
}}

{{check
q: Instructors and front-desk staff disagree about how flexible booking rules should be. Which technique is best at resolving this directly?
a: Questionnaire sent to all staff
a: Document analysis of the ClassSpot export
a: Observation of one Saturday shift
a: A JAD session with both groups in the room and a neutral facilitator | correct
why: JAD scores highest on integration of information because conflicting views are raised and negotiated live. A questionnaire or document review cannot resolve a disagreement, and observation only shows current behavior.
}}

{{check
q: An analyst watches a front-desk associate for ten minutes, and the associate follows every step of the official procedure perfectly. What is the most likely explanation to consider first?
a: The Hawthorne effect, because the associate knows they are being watched | correct
a: The official procedure is already ideal
a: Document analysis would have shown the same behavior
a: Periodic activity, because the associate works every day
why: People often change their behavior when observed, typically by being more careful. Extend the observation, stay unobtrusive and compare it with interviews and documents.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 4 students, each taking one Pulse Fitness stakeholder role: front-desk associate, instructor, member, equipment coordinator.

**Scenario.** PBMS is in its requirements phase. Your team must produce a first requirements table and a technique plan from the four stakeholder perspectives.

**Steps**

1. (0 to 5 minutes) Assign roles. Each person rereads the stakeholder row for their role in the case packet and jots two pain points in that person's voice.
2. (5 to 15 minutes) Each person writes two functional and two non-functional requirements for their role, giving every statement an ID, a priority (High, Moderate or Low) and a source ("Requested by"). Non-functional statements need a number and a condition.
3. (15 to 20 minutes) Swap tables clockwise. Check each statement against the quality list: singular, verifiable, free of design, necessary. Fix or flag any that fail, and move one out-of-scope wish onto a future enhancements list.
4. (20 to 27 minutes) As a team, choose a sequence of at least three of the five techniques to firm up these requirements. Write one sentence of reasoning per step referencing depth, breadth, integration, involvement or cost, and one named bias risk.
5. (27 to 30 minutes) Pick your best functional and non-functional requirement to share with the class.

**Deliverable:** One team table with 16 requirement rows (columns: ID, requirement, priority, requested by) plus a short technique strategy of three or more steps with reasons, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Statements are correctly typed, singular and testable; non-functional statements carry numbers and conditions. | 10 |
| Pulse Fitness fit | Requirements come from the case packet roles and facts, and out-of-scope items go to the future list. | 8 |
| Clarity | IDs, priorities and sources are complete; the technique plan has a reasoned order and names at least one bias risk. | 7 |

## Summary

Requirements determination turns organizational pain into statements a team can design, build and test. Functional requirements describe what the system does or holds; non-functional requirements describe how well and under what conditions; business requirements explain why. Good statements are singular, verifiable, free of design and traceable, and non-functional ones carry numbers. While gathering, collect first and classify later, and protect the project with a scope and a future enhancements list. Interviews give depth, JAD gives integration, questionnaires give breadth, document analysis shows the as-is system cheaply, and observation reveals what people actually do, subject to the Hawthorne effect and periodic activity. Plans combine techniques in a reasoned order. Storyboards and prototypes let people react to something concrete, and AI can speed up summaries and tables when every output is verified, privacy is protected and use is disclosed.

## What's next

Lecture 5A, Requirements follow-through, takes the raw findings from this week into a requirements definition document and develops traceability and the difference between the as-is and to-be systems. Before then, complete Assignment 2, due at the start of Week 5: the plan for the five techniques, five simulated quotes with derived requirements, and a table with at least ten functional requirements and three testable non-functional ones.

## Sources & further reading

- Dennis, Wixom and Tegarden, *Systems Analysis and Design: An Object-Oriented Approach with UML* (DWT): the chapter on requirements determination, for the techniques, the interview and JAD process, and the technique comparison.
- ISO/IEC/IEEE 29148, *Systems and software engineering: Life cycle processes: Requirements engineering*: the characteristics of well-formed requirements and the vocabulary used in industry.
- World Wide Web Consortium, *Web Content Accessibility Guidelines (WCAG) 2.1*: the published accessibility standard used as an example of a testable non-functional target.
- Pulse Fitness Case Packet v1.0 and Assignment 2 (Requirements Determination Plan and Findings): the facts and tasks used throughout this lecture.


# PART Q. GOLDEN SCRIPT EXCERPT (first two segments of the Week 4 Lecture B script)

# Week 04 · Lecture B script: Requirements determination

STATUS: deck-based
WORDS: 7834
RUNTIME: 57:32

## SEGMENT 1 [cold-open]: Shouting names across the lobby
### Scene 1  ·  00:00 to 01:15  ·  75 sec  ·  ~181 words
VISUAL: [slide] Title card "Requirements determination", then a stylized Uptown lobby illustration with a tablet, a queue of members and a sticky note of names.
MOTION: Title builds in on "Requirements determination"; queue figures slide in on "the lobby is full"; the sticky note pops up on "ticks them off".
AVATAR: Full-screen presenter for the first sentence, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" and "Uptown" exactly. Keep "systems analyst" as two words.
NARRATION: It is nine fifteen on a Saturday morning at the Uptown studio, and the lobby is full. Two cycling classes start in ten minutes. A front-desk associate is standing behind a tablet that takes ages to find each member, so she does what people do when software lets them down. She calls names across the room and ticks them off on a sticky note. Now imagine you are the systems analyst, and you ask her what the new Pulse Fitness system should do. She sighs and says, just make it fast and make it work. That answer is honest, and it is nearly useless. You cannot build it, you cannot test it, and two people would read it two different ways. Today is about the craft of turning that sigh into statements a team can design against. We will learn what a requirement is, how to write one that survives scrutiny, five techniques for gathering them, and how to choose among those techniques. We will also see where storyboards, prototypes and AI assistants help, and where they can quietly hurt you.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:15 to 02:09  ·  54 sec  ·  ~131 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with an Assignment 2 badge in the corner.
MOTION: Each objective builds in on its number; the badge appears on "assignment two".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "non-functional" with the hyphen. Expand JAD as "Joint Application Development" if it is mentioned.
NARRATION: By the end of this lecture you should be able to do five things. First, sort a requirement statement into functional, non-functional or mixed, and rewrite a vague one so that it can be tested. Second, plan and run each of the five gathering techniques, including the habits that guard against its typical bias. Third, compare the techniques on depth, breadth, integration, user involvement and cost, and defend an order for a real project. Fourth, explain what storyboarding, prototyping and AI assistance add, and what cautions come with them. Fifth, take a raw stakeholder quote and derive business, functional and non-functional requirements that trace back to their source. Assignment two, your requirements determination plan and findings, uses all five of these, and it is due at the start of week five.
TRANSITION: Cut.

