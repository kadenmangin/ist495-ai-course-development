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
