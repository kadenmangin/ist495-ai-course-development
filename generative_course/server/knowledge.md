# Knowledge for the IST 420 Troubleshooting helper

Everything below is the course's own stated rules, generated from the course files. If something is not here, it is not known.

## The course
IST 420: Systems Analysis and Design (An Object-Oriented Approach). Running case: Pulse Fitness. Textbook: Dennis, Wixom & Tegarden (DWT), Systems Analysis and Design: An Object-Oriented Approach with UML.
The course has 15 weeks with two lectures each (Lecture A and Lecture B), then a final exam in Finals week.

## Grading weights
- Weekly quizzes: 10% of the course grade
- Assignments: 25% of the course grade
- Labs: 25% of the course grade
- Midterm exam: 15% of the course grade
- Final exam: 20% of the course grade
- Participation & discussion: 5% of the course grade
The lowest 2 weekly quizzes are dropped. The Grades page on this site is a practice tracker kept in the student's own browser; official grades are in Canvas.

## Policies (from the syllabus)
### Attendance and participation
Attendance is expected. The in-class-engagement portion of participation (2%) is scored on hands-on class segments; 4+ unexcused absences from a day with a graded in-class exercise will reduce it. Excused absences (illness, university-sanctioned travel, religious observance, family emergency) do not count against you — notify the instructor in advance when possible. A missed in-class exercise can be made up within one week for full credit.

### Late work
- Assignments and labs: accepted up to 72 hours late at 10% of the earned score per 24 hours (or part thereof). After 72 hours, submit anyway — a late-but-only-missing submission at semester's end may still earn up to 50%, instructor discretion, one-time.
- Quizzes: no late submissions (the dropped-quizzes rule covers this). A documented emergency during a quiz window is handled individually.
- Exams: makeups only for documented, university-recognized conflicts, arranged in advance.
- Extensions: request at least 48 hours before the deadline; a first extension of up to 72 hours is granted routinely, no penalty.

### Academic integrity
Governed by the Penn State Academic Integrity policy and the College of IST honor code. Assignments and exams are individual work unless labeled otherwise. Labs may be discussed in approach, but the code and write-up submitted must be your own — do not share solution files. Cite any source you quote, paraphrase, or adapt code or diagrams from.

### Generative AI
Generative AI tools are permitted with attribution on labs and assignments (add a short "AI Use" note: tool, what you asked for, what you changed), and prohibited on quizzes and exams. You are responsible for everything you submit — an AI-generated diagram or answer you cannot explain in your own words is treated as an integrity issue, not a shield.

### Accommodations
Contact Student Disability Resources (SDR) to establish accommodations, then share your accommodation letter with the instructor as early as possible. Accommodations are not retroactive.

### Communication
Email is the primary channel (reply within 1 business day, Mon–Fri; put the course code in the subject). Announcements go through Canvas. Grading questions: wait 24 hours after a grade posts, then email within one week with a specific description of what you want re-reviewed.

### Weekly time
A 3-credit course expects roughly 9 hours/week total: ~2.5 in class, ~6.5 outside (reading, quiz, lab or assignment work, discussion). Weeks with a major deliverable due run higher.

## Weekly schedule: what is due and assigned (week by week)
- Week 1: Foundations of technological and information systems. due Environment Setup; quiz
- Week 2: Technology, society and organizational adoption. quiz
- Week 3: Planning the project and meeting the SDLC. assigned Feasibility Analysis & Project Charter; quiz
- Week 4: Methodologies and requirements determination. due Feasibility Analysis & Project Charter; assigned Requirements Determination Plan & Findings; quiz
- Week 5: Requirements follow-through and business modelling with UML. assigned Use-Case Model Validator; due Requirements Determination Plan & Findings; assigned Use-Case Model; quiz
- Week 6: Structural modelling: classes and class diagrams. due Use-Case Model Validator; assigned Class Diagram Checker; due Use-Case Model; assigned Class Diagram (Structural Model); quiz
- Week 7: Behavioral modelling: activities, interactions and state. due Class Diagram Checker; assigned State Machine Engine; quiz
- Week 8: Moving into design: verification, layers, coupling, cohesion and strategy. due State Machine Engine; assigned Coupling & Cohesion Analyzer; due Class Diagram (Structural Model); quiz
- Week 9: Midterm review and midterm exam. midterm exam
- Week 10: Class and method design. due Coupling & Cohesion Analyzer; quiz
- Week 11: Data management and data access layers. assigned CRUD/DAL Prototype (SQLite); assigned Architecture & Data Design; quiz
- Week 12: Human-computer interaction layer design. due CRUD/DAL Prototype (SQLite); assigned UI Wireframe & Form Validator; quiz
- Week 13: Physical architecture layer design. due UI Wireframe & Form Validator; assigned UI Design & Installation/Conversion Plan; quiz
- Week 14: System construction and testing. due Architecture & Data Design; quiz
- Week 15: Installation, change and social informatics. Nothing due or assigned.
- Finals week: due UI Design & Installation/Conversion Plan; final exam.
Weekly quizzes are in Weeks 1-8, 10-14. The midterm exam is in Week 9 and covers Weeks 1-8 (75 minutes). The final exam is cumulative and weighted toward Weeks 9-15 (110 minutes).

## How quizzes work
- Each attempt is a randomized paper: the order of questions and answer choices is shuffled and each question has several variants. A seed (shown on the page) fixes the paper. Adding ?seed=XXXXXXXX to the address, or the link on the results screen, reopens the same paper.
- Answers are saved in the browser as the student works. A quiz has a timer and is submitted automatically at 0:00. Pressing Submit is what records a score; an attempt that is saved but not submitted has no score yet.
- A quiz shows its score and explanations after Submit. The results screen has a button to download the result as a JSON file.
- Submitted quizzes and exams are recorded on the Grades page in the same browser on the same device. Private windows, cleared site data or blocked storage mean nothing is saved. The Grades page can export and import its data.
- The Grades page counts the best attempt by default, with a switch for the latest attempt.
- Short written answers on weekly quizzes are graded by an AI model when the quiz is submitted, if the grading service is available; that score is labelled AI-graded practice score and is provisional. If the service is unavailable, the answer is marked for instructor review and the results page offers a retry. Exams are not AI-graded.

## Labs and the autograder
- Lab 00, Environment Setup: assigned Week 1, end of the assigned week. credit/no-credit: all tests must pass. Run: cd course && source .venv/bin/activate && pytest labs/lab-00/tests -v
- Lab 01, Use-Case Model Validator: assigned Week 5, due Week 6. autograder 70 points over 17 tests (partial credit per test), code quality 15 points, write-up 15 points. Run: cd course && source .venv/bin/activate && pytest labs/lab-01/tests -v
- Lab 02, Class Diagram Checker: assigned Week 6, due Week 7. autograder 70 points over 28 tests (partial credit per test), code quality 15 points, write-up 15 points. Run: cd course && source .venv/bin/activate && pytest labs/lab-02/tests -v
- Lab 03, State Machine Engine: assigned Week 7, due Week 8. autograder 70 points over 20 tests (partial credit per test), code quality 15 points, write-up 15 points. Run: cd course && source .venv/bin/activate && pytest labs/lab-03/tests -v
- Lab 04, Coupling & Cohesion Analyzer: assigned Week 8, due Week 10. autograder 70 points over 13 tests (partial credit per test), code quality 15 points, write-up 15 points. Run: cd course && source .venv/bin/activate && pytest labs/lab-04/tests -v
- Lab 05, CRUD/DAL Prototype (SQLite): assigned Week 11, due Week 12. autograder 70 points over 18 tests (partial credit per test), code quality 15 points, write-up 15 points. Run: cd course && source .venv/bin/activate && pytest labs/lab-05/tests -v
- Lab 06, UI Wireframe & Form Validator: assigned Week 12, due Week 13. autograder 70 points over 27 tests (partial credit per test), code quality 15 points, write-up 15 points. Run: cd course && source .venv/bin/activate && pytest labs/lab-06/tests -v
A lab's tests run on the student's own computer against the starter file they edit. A failing test prints its name and the reason; fix the first failure first and re-run. The lab README lists what to implement. Do not copy anyone else's solution: that is an academic integrity issue.

## Assignments
- Assignment 1, Feasibility Analysis & Project Charter: 100 points, assigned Week 3, due Week 4. Submission: One PDF, 4–6 pages (excluding a title page). 11‑pt body font, 1‑inch margins.
  Rubric criteria: A1 Problem statement (10); A2 Three-lens feasibility (20); A3 Options (15); A4 Recommendation (10); B2 Measurable objectives (12); B3 Scope incl. exclusions (8); B1/B4/B5 Charter completeness (17); B6 Stakeholders & authority (8); Professionalism & clarity (10 max penalty)
- Assignment 2, Requirements Determination Plan & Findings: 100 points, assigned Week 4, due Week 5. Submission: One PDF, 3–5 pages.
  Rubric criteria: A1 Technique coverage (18); A2 Sequence & combination (12); B1 Technique attribution (25); B2 Requirement derivation (15); C1 Requirements table (20); C2 Nonfunctional targets (10); Professionalism (10 max penalty)
- Assignment 3, Use-Case Model: 100 points, assigned Week 5, due Week 6. Submission: One PDF: the use-case diagram (drawn in draw.io/diagrams.net or any UML tool, or clearly hand-drawn and scanned/photographed) plus the written descriptions.
  Rubric criteria: A1 Actors (10); A2 Use cases (15); A3 Relationships (10); B Five descriptions (50); C1 Traceability (10); C2 Reflection (5); Professionalism (10 max penalty)
- Assignment 4, Class Diagram (Structural Model): 100 points, assigned Week 6, due Week 8. Submission: One PDF: the class diagram (draw.io/diagrams.net or any UML tool, or a clear table-based representation per the format note below) plus CRC cards.
  Rubric criteria: A1 CRC cards (20); B1 Classes (15); B2 Associations & multiplicity (20); B3 Aggregation/composition (10); B4 Generalization (10); C1 Traceability (15); C2 Consistency check (10); Professionalism (10 max penalty)
- Assignment 5, Architecture & Data Design: 100 points, assigned Week 11, due Week 14. Submission: One PDF.
  Rubric criteria: A1 Instability calc (12); A2 Diagnostic read (8); A3 Cohesion read (10); B1 Patterns applied (15); B2 Physical architecture (15); C1 Schema (25); C2 Normalization (10); C3 Junction table (5); Professionalism (10 max penalty)
- Assignment 6, UI Design & Installation/Conversion Plan: 100 points, assigned Week 13, due the final exam week. Submission: One PDF, 5–7 pages. This is the course's capstone deliverable — synthesize, don't just list.
  Rubric criteria: A1 Wireframes (15); A2 Principles (10); A3 Form validation (10); B1 Conversion strategy (15); B2 Rollout sequence (15); B3 Training plan (10); C1 Change-management risks (15); C2 Reflection (10); Professionalism (10 max penalty)
Each assignment page has a rubric self-scoring tool that estimates a score; it is an estimate only. Assignments are submitted on Canvas.

## Lectures and videos
- Each lecture page has a video panel. Where a recorded video exists it is split into parts: a list of Part buttons under the player, the next part starts automatically, and the video can be scrubbed. Where no video is published yet the panel says Video coming soon.
- Lectures with recorded video parts: Week 1 Lecture A, Week 1 Lecture B, Week 3 Lecture A, Week 3 Lecture B, Week 4 Lecture A, Week 4 Lecture B, Week 5 Lecture A, Week 5 Lecture B, Week 6 Lecture A, Week 6 Lecture B, Week 7 Lecture A, Week 7 Lecture B, Week 8 Lecture A, Week 8 Lecture B, Week 9 Lecture A, Week 10 Lecture A, Week 10 Lecture B, Week 11 Lecture A, Week 11 Lecture B, Week 12 Lecture A, Week 12 Lecture B, Week 13 Lecture A, Week 13 Lecture B, Week 14 Lecture A, Week 14 Lecture B, Week 15 Lecture A.
- Each lecture page lists Lecture materials at the bottom, including a script and a transcript page. Recorded video parts may not carry a caption track.
- Each week's pages are meant to be followed in order with the Next button at the bottom of each page: overview, Lecture A, Lecture B, assignment, lab, quiz, then the next week.

## The site and common technical problems
- The site is plain pages that work offline once running. Serve it with python3 scripts/serve.py (the plain python http.server cannot scrub videos) and open http://localhost:8420.
- A blank or broken page: refresh with a hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows), open the site through its address and not by double-clicking a file, and make sure JavaScript is on.
- An old version showing: hard refresh, or clear the site's cached files.
- Dark mode: use the half-circle button in the page header. The layout adapts to phone width.
- Quiz progress and grades are stored only in this browser and device. They disappear in a private window, after clearing site data, or on another device. Export from the Grades page keeps a copy.

## Who decides what
The helper explains stated policy only. Grade changes, extensions, accommodations and late penalties are decided by the instructor. Questions about a grade: Email is the primary channel (reply within 1 business day, Mon–Fri; put the course code in the subject). Announcements go through Canvas. Grading questions: wait 24 hours after a grade posts, then email within one week with a specific description of what you want re-reviewed.

## Pages the helper may link to (site-relative)
- Course home: index.html
- Syllabus: syllabus.html
- Grades: grades.html
- Troubleshooting: troubleshooting.html
- Week 1 overview: lectures/week-01.html
- Week 1 Lecture A: lectures/week-01-a.html
- Week 1 Lecture B: lectures/week-01-b.html
- Lab 00: labs/lab-00.html
- Week 1 quiz: quizzes/week-01-quiz.html
- Week 2 overview: lectures/week-02.html
- Week 2 Lecture A: lectures/week-02-a.html
- Week 2 Lecture B: lectures/week-02-b.html
- Week 2 quiz: quizzes/week-02-quiz.html
- Week 3 overview: lectures/week-03.html
- Week 3 Lecture A: lectures/week-03-a.html
- Week 3 Lecture B: lectures/week-03-b.html
- Assignment 1: assignments/assignment-01.html
- Week 3 quiz: quizzes/week-03-quiz.html
- Week 4 overview: lectures/week-04.html
- Week 4 Lecture A: lectures/week-04-a.html
- Week 4 Lecture B: lectures/week-04-b.html
- Assignment 2: assignments/assignment-02.html
- Week 4 quiz: quizzes/week-04-quiz.html
- Week 5 overview: lectures/week-05.html
- Week 5 Lecture A: lectures/week-05-a.html
- Week 5 Lecture B: lectures/week-05-b.html
- Assignment 3: assignments/assignment-03.html
- Lab 01: labs/lab-01.html
- Week 5 quiz: quizzes/week-05-quiz.html
- Week 6 overview: lectures/week-06.html
- Week 6 Lecture A: lectures/week-06-a.html
- Week 6 Lecture B: lectures/week-06-b.html
- Assignment 4: assignments/assignment-04.html
- Lab 02: labs/lab-02.html
- Week 6 quiz: quizzes/week-06-quiz.html
- Week 7 overview: lectures/week-07.html
- Week 7 Lecture A: lectures/week-07-a.html
- Week 7 Lecture B: lectures/week-07-b.html
- Lab 03: labs/lab-03.html
- Week 7 quiz: quizzes/week-07-quiz.html
- Week 8 overview: lectures/week-08.html
- Week 8 Lecture A: lectures/week-08-a.html
- Week 8 Lecture B: lectures/week-08-b.html
- Lab 04: labs/lab-04.html
- Week 8 quiz: quizzes/week-08-quiz.html
- Week 9 overview: lectures/week-09.html
- Week 9 Lecture A: lectures/week-09-a.html
- Week 9 Lecture B: lectures/week-09-b.html
- Midterm exam: exams/midterm.html
- Week 10 overview: lectures/week-10.html
- Week 10 Lecture A: lectures/week-10-a.html
- Week 10 Lecture B: lectures/week-10-b.html
- Week 10 quiz: quizzes/week-10-quiz.html
- Week 11 overview: lectures/week-11.html
- Week 11 Lecture A: lectures/week-11-a.html
- Week 11 Lecture B: lectures/week-11-b.html
- Assignment 5: assignments/assignment-05.html
- Lab 05: labs/lab-05.html
- Week 11 quiz: quizzes/week-11-quiz.html
- Week 12 overview: lectures/week-12.html
- Week 12 Lecture A: lectures/week-12-a.html
- Week 12 Lecture B: lectures/week-12-b.html
- Lab 06: labs/lab-06.html
- Week 12 quiz: quizzes/week-12-quiz.html
- Week 13 overview: lectures/week-13.html
- Week 13 Lecture A: lectures/week-13-a.html
- Week 13 Lecture B: lectures/week-13-b.html
- Assignment 6: assignments/assignment-06.html
- Week 13 quiz: quizzes/week-13-quiz.html
- Week 14 overview: lectures/week-14.html
- Week 14 Lecture A: lectures/week-14-a.html
- Week 14 Lecture B: lectures/week-14-b.html
- Week 14 quiz: quizzes/week-14-quiz.html
- Week 15 overview: lectures/week-15.html
- Week 15 Lecture A: lectures/week-15-a.html
- Week 15 Lecture B: lectures/week-15-b.html
- Final exam: exams/final.html
