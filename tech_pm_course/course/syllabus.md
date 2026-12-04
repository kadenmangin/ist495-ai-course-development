# ETI 3XX: Technology Project Management

**College of Information Sciences and Technology, The Pennsylvania State University**
Instructor: Dr. Kaamran Raahemifar
Term: [Fall 2026] · Credits: 3 · Format: [In person, 2 × 75 min/week] · Prerequisites: [junior standing in ETI or a related business-technology major]

> Placeholders in brackets (course number, term, meeting times, room, office hours, LMS links) are set by the instructor before publishing. Everything else is complete.

---

## 1. Course Description

Technology projects fail at a stubbornly high rate — over budget, past deadline, or delivering something the business cannot use. This course teaches the discipline that reduces those failures: **project management applied to enterprise technology and IT integration work.**

Students learn the full project life cycle — chartering, scope definition, scheduling, budgeting, risk management, quality, procurement, and closure — and practice each on a running case study: *Summit Outdoors*, a 120-store outdoor retailer replacing its legacy point-of-sale and inventory systems and integrating them with a new e-commerce platform and a central data warehouse over 14 months.

The course covers both **predictive (plan-driven)** management and **Agile/Scrum**, and the **hybrid** approaches most enterprises actually use. It is not a certification prep course, though it aligns with the PMI framework and the *PMBOK Guide*. It is also not a programming course, but several labs use short Python scripts to build the analytical tools a technology project manager relies on (a critical-path calculator, an earned-value tracker, a Monte Carlo risk simulation). No prior Python is assumed beyond one introductory programming course; every lab ships with starter code and a worked solution.

**Anchor text:** Kathy Schwalbe, *Information Technology Project Management*, 9th edition (Cengage). Earlier editions (7th–8th) are acceptable; chapter numbers match closely and any differences are noted in the weekly schedule. Supplemental readings (PMI, OpenStax, practitioner articles) are posted on the LMS and are free.

---

## 2. Learning Objectives

By the end of the course, a successful student can:

1. **Explain** the role and value of project management in enterprise technology and IT integration contexts, and distinguish predictive, Agile, and hybrid delivery approaches, including when each is appropriate.
2. **Develop** a project charter and a business case that connect a technology project to measurable organizational goals.
3. **Define and control** project scope using requirements analysis, a work breakdown structure (WBS), and formal change control.
4. **Build and analyze** a project schedule using activity sequencing, network diagrams, the critical path method (CPM), and schedule-compression techniques (crashing, fast-tracking).
5. **Estimate** costs, establish a cost baseline, and assess project performance and forecasts using Earned Value Management (EVM).
6. **Identify, analyze** (qualitatively and quantitatively), and **plan responses to** project risks, including expected monetary value and Monte Carlo simulation.
7. **Apply** Scrum and Kanban to plan and track iterative delivery — backlog management, estimation, velocity, and burndown/burnup metrics.
8. **Analyze** stakeholders and **design** communication and engagement strategies for diverse, distributed, and cross-organizational teams.
9. **Plan** for quality, human resources, and procurement in IT integration projects, including data migration, cutover, and vendor selection and contract types.
10. **Evaluate** project monitoring, control, and closure practices — performance reporting, governance/PMO structures, lessons learned — and apply professional and ethical standards.

Each weekly lecture file lists the subset of these objectives it advances, plus week-level objectives.

---

## 3. Required Materials & Tools

| Item | Notes | Cost |
|---|---|---|
| Schwalbe, *IT Project Management*, 9e | 7e/8e acceptable. Library reserve copies available. | ~$60–130 (rental cheaper) |
| Laptop with Python 3.10+ | Any OS. Setup guide posted Week 1; verified in Lab 00. | Free |
| Spreadsheet software | Excel, Google Sheets, or LibreOffice Calc. | Free option available |
| A scheduling tool (optional) | ProjectLibre (free) or MS Project (Azure for Students). Used for one lecture demo and optionally Assignment 3. | Free option available |
| LMS (Canvas) | All submissions, quizzes, grades, discussion. | — |

Students who cannot access a required tool should contact the instructor in Week 1; alternatives are available for every item.

---

## 4. Grading

| Component | Weight | Details |
|---|---|---|
| Weekly quizzes | 10% | 12 quizzes, numbered by week: Weeks 1–7 and 9–13 (there is no Quiz 8 — Week 8 is the midterm). Lowest **2** scores dropped, so up to two missed quizzes cost nothing. Taken on Canvas, 15 min, open-notes, due before the first class meeting of the following week. |
| Assignments (6) | 25% | Analysis/writing deliverables on the *Summit Outdoors* case. Equal weight, ~4.17% each. |
| Labs (7) | 25% | Lab 00 (environment setup) is credit/no-credit and worth **1%**. Labs 01–06 are Python tools worth **4% each** (24% total). |
| Midterm exam | 15% | Week 8, in class. Covers Weeks 1–7. Mixed format (see §6). |
| Final exam | 20% | Finals week. Cumulative, weighted ~65% toward Weeks 8–14. |
| Participation & discussion | 5% | Two parts: **Canvas discussion (3%)** — 11 short posts (~200 words + one reply), one in each of Weeks 1–7 and 9–12; prompts are in the weekly lecture files; graded complete / partial / missing, lowest 1 dropped; and **in-class exercise engagement (2%)** — participating in the hands-on segments. See §5.1 and §5.4. |

**Letter grades** (Penn State standard):

| A | A− | B+ | B | B− | C+ | C | D | F |
|---|---|---|---|---|---|---|---|---|
| 93–100 | 90–92.9 | 87–89.9 | 83–86.9 | 80–82.9 | 77–79.9 | 70–76.9 | 60–69.9 | <60 |

Grades are not curved. They may be adjusted **upward** at the instructor's discretion if aggregate performance indicates an assessment was miscalibrated; they are never adjusted downward.

**Rounding:** final percentages are rounded to one decimal place, then to the nearest whole number only at the letter-grade boundary (e.g., 89.95 → A−; 89.94 → B+).

---

## 5. Policies

### 5.1 Attendance & Participation
Attendance is expected. The in-class-engagement portion of the participation grade (2%) is scored on the hands-on class segments you take part in; **4 or more** unexcused absences from days with a graded in-class exercise will reduce it, and the instructor may also reduce it for chronic lateness or disengagement. Excused absences (illness, university-sanctioned travel, religious observance, family emergency) do not count against you — notify the instructor by email, in advance when possible. An in-class exercise missed for an excused absence can be made up within one week for full credit.

### 5.2 Late Work
- **Assignments and Labs 01–06:** accepted up to **72 hours** late at a penalty of **10% of the earned score per 24 hours** (or part thereof). After 72 hours, a score of 0 is recorded, but you should still submit — a late submission of reasonable quality earns at least 50% if it is the only missing major deliverable at semester's end (instructor discretion, one-time).
- **Quizzes:** no late submissions (the two-lowest-dropped rule covers missed quizzes). A documented emergency spanning a quiz window is handled individually.
- **Exams:** makeups only for documented, university-recognized conflicts, arranged in advance.
- **Extensions:** request at least 48 hours before the deadline for any reason; a first extension of up to 72 hours is granted routinely, no penalty.

### 5.3 Academic Integrity
All work is governed by the Penn State Academic Integrity policy and the College of IST honor code. Violations (plagiarism, unauthorized collaboration, fabrication, submitting another's work) are reported to the College and can result in a failing grade for the course.

- **Assignments & exams:** individual work unless explicitly labeled a group deliverable.
- **Labs:** you may discuss approach with classmates, but the code and write-up you submit must be your own. Do not share solution files.
- **Cite** any source you quote, paraphrase, or adapt code from (including course materials and online sources), using a consistent style.

### 5.4 Generative AI Policy
Generative AI tools (ChatGPT, Claude, Copilot, etc.) are **permitted with attribution** on labs and assignments, and **prohibited** on quizzes and exams.

- When you use an AI tool on a deliverable, add a short **"AI Use" note**: which tool, what you asked it for, and what you changed. One or two sentences is enough.
- You are responsible for everything you submit. AI-generated errors are your errors. AI-generated text that you cannot explain in your own words will be treated as an integrity issue.
- Using AI to complete a quiz or exam, or to write a reflection/discussion post you present as your own thinking, is a violation.

This policy exists because project managers use these tools in practice; the skill being graded is judgment, not typing.

### 5.5 Disability Accommodations
Penn State welcomes students with disabilities. Contact Student Disability Resources (SDR) to establish accommodations, then share your accommodation letter with the instructor as early in the term as possible so arrangements can be made. Accommodations are not retroactive.

### 5.6 Communication
- **Email** is the primary channel; expect a reply within **1 business day** (Mon–Fri). Put "ETI3XX" in the subject line.
- **Announcements** go through Canvas; check at least every 48 hours.
- **Questions about grading:** wait 24 hours after a grade is posted, then email within one week with a specific description of the item you want re-reviewed. Re-grades may move a score in either direction.

### 5.7 Weekly Time Expectation
A 3-credit course expects roughly **9 hours/week** total: ~2.5 in class, ~6.5 outside (reading, quiz, lab or assignment work, discussion). Weeks with a major deliverable due run higher; reading-only weeks run lower.

### 5.8 Counseling & Well-Being
If stress, anxiety, or a personal crisis is affecting your work, Penn State Counseling and Psychological Services (CAPS) is free and confidential. Tell the instructor as much or as little as you want; deadlines can be adjusted for genuine emergencies.

---

## 6. Assessment Formats

- **Quizzes:** ~10 items — multiple choice, multiple answer, numeric entry, and short answer — auto- and hand-graded on Canvas. Test recall and light application of that week's concepts; quantitative weeks (5–7, 9, 11) include calculation items.
- **Assignments:** 2–5 page deliverables (documents, tables, diagrams) on the *Summit Outdoors* case, graded by rubric. Each rubric is attached to the assignment file.
- **Labs:** a Python script or module plus a short write-up. Graded by an autograder (`pytest`, ~70% of lab points) and a rubric for code quality and the write-up (~30%). Every lab file states the split.
- **Midterm:** 75 minutes. ~40% multiple choice/short answer, ~35% quantitative problems (CPM, EVM, estimating), ~25% short essay/scenario analysis. One double-sided page of handwritten or typed notes allowed. A standalone calculator is allowed; phones, laptops, and smartwatches are not.
- **Final:** 110 minutes. Same style and rules as the midterm, cumulative, with an added integrative scenario question. Two double-sided pages of notes allowed.

---

## 7. Weekly Schedule

Readings are from Schwalbe 9e unless noted. "Due" items are due at the start of the first class of the week shown, except quizzes (due before the following week). The *Summit Outdoors* case packet is posted in Week 1 and used throughout.

| Wk | Topic | Reading | Due this week |
|---|---|---|---|
| 1 | **Course intro; what is a project; the value of IT project management.** Project vs. operations; the triple constraint / competing demands; project success criteria and failure statistics; PMI, the *PMBOK Guide*, and the Agile landscape; the PM role. | Ch. 1 | Lab 00 (setup) by end of week; Quiz 1 |
| 2 | **The IT project context.** Systems view of IT projects; organizational structures (functional/matrix/projectized) and culture; project vs. product life cycles; the SDLC; predictive vs. adaptive life cycles; the five process groups. | Ch. 2–3 | Quiz 2 |
| 3 | **Project integration management.** Business case; project charter; assumptions and constraints; the project management plan; kickoff; integrated change control; project governance and the PMO. | Ch. 4 | Quiz 3 · *(Assignment 1 assigned Week 2; Assignment 2 assigned this week)* |
| 4 | **Scope management.** Requirements elicitation and documentation; the scope statement; building a WBS (decomposition, the 100% rule, the WBS dictionary); scope baseline; scope creep; validate vs. control scope. | Ch. 5 | **Assignment 1: Business Case & Project Charter** due; **Lab 01: WBS Builder & Validator** due; Quiz 4 |
| 5 | **Schedule management I.** Activity definition and sequencing; precedence diagramming; estimating durations (analogous, parametric, three-point/PERT); forward and backward pass; the critical path method; float/slack. | Ch. 6 (§6.1–6.5) | **Assignment 2: Scope Statement & WBS**; Quiz 5 |
| 6 | **Schedule management II.** Gantt charts and milestones; schedule baseline; schedule compression (crashing vs. fast-tracking) and their trade-offs; resource loading and leveling; critical chain; scheduling tools (ProjectLibre/MS Project demo). | Ch. 6 (§6.6–6.8), App. A | **Lab 02: Critical Path Method Engine**; Quiz 6 |
| 7 | **Cost management & Earned Value Management.** Cost types and estimating; the cost baseline and S-curve; contingency vs. management reserve; EVM (PV, EV, AC; CV, SV, CPI, SPI); forecasting (EAC, ETC, VAC, TCPI); interpreting an EVM dashboard. | Ch. 7 | **Assignment 3: Schedule & Compression Analysis**; Quiz 7 |
| 8 | **Midterm exam** (Weeks 1–7). Second meeting: **Risk management I** — risk concepts and attitude; risk management planning; risk identification (checklists, SWOT, assumptions analysis); the risk register; qualitative analysis and the probability–impact matrix. | Ch. 11 (§11.1–11.4) | **Midterm** (in class); *no quiz* |
| 9 | **Risk management II.** Quantitative analysis: expected monetary value and decision trees; three-point estimates; Monte Carlo simulation; risk response strategies (avoid/transfer/mitigate/accept; escalate; exploit/share/enhance); reserves; monitoring and control. | Ch. 11 (§11.5–11.7) | **Lab 03: Earned Value Management Tracker**; Quiz 9 |
| 10 | **Agile & Scrum I.** The Agile Manifesto and principles; empirical process control; the Scrum framework — roles, events, artifacts; user stories and acceptance criteria; the product backlog; estimation (story points, planning poker); definition of done. | Ch. 6 Agile sections + posted Scrum Guide | **Assignment 4: Risk Register & Analysis**; Quiz 10 |
| 11 | **Agile & Scrum II; scaling and hybrid.** Sprint execution and flow; Kanban and WIP limits; velocity, burndown/burnup, and forecasting; scaling frameworks (SAFe/LeSS) at a survey level; hybrid / "water-Scrum-fall"; Agile contracting; choosing an approach for integration work. | Posted readings | **Lab 04: Monte Carlo Risk Simulation**; Quiz 11 |
| 12 | **Stakeholder & communications management.** Stakeholder identification and analysis (power–interest grid, salience); the engagement plan and engagement-assessment matrix; communications planning; status reporting and information radiators; managing expectations and conflict; virtual and cross-organizational teams. | Ch. 10, Ch. 13 | **Lab 05: Scrum Metrics & Burndown**; Quiz 12 |
| 13 | **Quality, resources & procurement for IT integration.** Quality planning and control; cost of quality; testing and defect management; resource management and team development (Tuckman); make-or-buy; contract types (FFP, T&M, cost-reimbursable) and risk allocation; vendor selection and the SOW; the specifics of data migration and cutover. | Ch. 8, Ch. 9, Ch. 12 | **Assignment 5: Stakeholder & Communications Plan**; Quiz 13 |
| 14 | **Monitoring, control, closure & professional responsibility.** Integrated performance reporting; managing change during execution; project and phase closure; administrative and contract closeout; lessons learned and the retrospective; portfolio and program context; ethics and the PMI Code of Conduct. Course synthesis and final review. | Ch. 3 (closing), Ch. 4 (closing), posted PMI Code | **Lab 06: Stakeholder Analysis & Comms-Plan Generator** (lightest lab — data processing, no new algorithm); *no quiz* |
| Finals | **Final exam** — cumulative, integrative scenario. | — | **Final exam**; **Assignment 6: Project Closeout & Lessons-Learned Report** (reflective; assigned Week 13, due the day before the final) |

### Deliverable count summary
- **12 quizzes** (Weeks 1–7 and 9–13; lowest 2 dropped)
- **6 assignments** (running *Summit Outdoors* case): Business Case & Charter → Scope & WBS → Schedule → Risk → Stakeholder/Comms → Closeout. Each is **assigned when its topic is taught and due about two weeks later** (A1 due Wk 4, A2 Wk 5, A3 end of Wk 7, A4 Wk 10, A5 Wk 13, A6 finals week). Assignment PDFs on Canvas carry the exact dates.
- **7 labs**: Lab 00 setup (credit/no-credit) + Labs 01–06 Python tools (due Wk 4, 6, 9, 11, 12, 14)
- **Midterm** (Week 8) and **Final** (finals week)
- **Weeks with two major deliverables due:** Week 4 (Assignment 1 + Lab 01). All other weeks have at most one assignment or one lab due, plus the weekly quiz.

### Mapping of assessments to objectives

| Objective | Quizzes | Assignments | Labs | Exams |
|---|---|---|---|---|
| 1 Value / approaches | Q1–2, 10–11 | — | — | M, F |
| 2 Charter / business case | Q3 | A1 | — | M |
| 3 Scope / WBS | Q4 | A2 | L01 | M, F |
| 4 Schedule / CPM | Q5–6 | A3 | L02 | M, F |
| 5 Cost / EVM | Q7 | A3 (light), A6 | L03 | M, F |
| 6 Risk | Q9 | A4 | L03 (reserves), L04 | M, F |
| 7 Agile / Scrum | Q10–11 | A6 (retro) | L05 | F |
| 8 Stakeholders / comms | Q12 | A5 | L06 | F |
| 9 Quality / resources / procurement | Q13 | A5 (light) | — | F |
| 10 Monitoring / closure / ethics | Q13 | A6 | — | F |

---

## 8. Schedule Disclaimer

This schedule is a plan, not a contract. The instructor may adjust readings, deadlines, or topic emphasis to serve the class; any change will be announced on Canvas and, for graded items, given with at least one week's notice.

**End-of-term load:** Lab 06 (the lightest lab) is due in Week 14, and Assignment 6 (a reflective closeout report, assigned in Week 13) is due in finals week before the exam. Both are opened for submission early. Plan Weeks 13–14 accordingly.
