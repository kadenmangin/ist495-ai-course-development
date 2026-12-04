# Midterm Exam

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Administered** | Week 8, Meeting 2 |
| **Time** | 75 minutes |
| **Points** | 100 |
| **Coverage** | Weeks 1–7 (SDLC/OO intro through behavioral modeling) |
| **Allowed** | One double-sided page of handwritten or typed notes. No phones, laptops, or smartwatches. |
| **Format** | Section I multiple choice / short answer (38 pts) · Section II diagram diagnosis (37 pts) · Section III scenario essay (25 pts) |

Write your name on every page. For Section II, explain your reasoning, not just your answer — a correct fix with no explanation earns partial credit only.

---

## Section I — Multiple Choice & Short Answer (38 points)

*Questions 1–14 are 2 points each (28 pts). Questions 15–16 are short answer, 5 points each (10 pts).*

**1.** The systems analyst's role is best described as:
- A. Writing all the system's code personally
- B. Translating between business needs and the technical build
- C. Managing the budget and schedule exclusively
- D. Designing marketing materials

**2.** The object-oriented modeling stance contrasts with the process/data-flow tradition primarily in that it models:
- A. A flow of data through transforming processes
- B. Interacting objects — structure and behavior over time
- C. A database schema with no behavior
- D. A list of unordered user stories

**3.** Waterfall's defining characteristic is:
- A. Short, fixed-length iterations with continuous reprioritization
- B. Sequential phases, each completed and signed off before the next
- C. Heavy user involvement building throwaway prototypes
- D. Merging development and operations responsibility

**4.** Scrum is best described as:
- A. An engineering-discipline-heavy practice (pairing, TDD, CI)
- B. A lightweight project-management skeleton: Sprints, a Product Backlog, a daily check-in, Review and Retrospective
- C. A synonym for "Agile" with no further specificity
- D. A four-phase iterative process named Inception/Elaboration/Construction/Transition

**5.** Which factor is **not** part of this course's methodology-selection framework?
- A. Requirements clarity/stability
- B. Technical risk/novelty
- C. Customer/user availability
- D. The instructor's personal preference

**6.** Technical feasibility asks primarily:
- A. Do the benefits justify the cost?
- B. Can this be built/acquired with available technology and skills in time?
- C. Will people actually accept and use it?
- D. Is it aligned with strategy?

**7.** A system is technically sound and economically justified, but staff quietly avoid using it. This is a failure of:
- A. Technical feasibility
- B. Economic feasibility
- C. Organizational feasibility
- D. Scope definition

**8.** A business case must always include, among its options:
- A. A fixed-price contract option
- B. A do-nothing option, explicitly scored
- C. A packaged-software-only option
- D. A complete class diagram

**9.** Which correctly distinguishes a constraint from an assumption?
- A. A constraint is a hard limit; an assumption is taken as true for planning but could be wrong
- B. They are interchangeable
- C. Constraints are always about money
- D. Assumptions never appear in a charter

**10.** Which technique is best for **depth** on one role's detailed workflow?
- A. Questionnaire
- B. Interview
- C. Document analysis alone
- D. None — depth isn't obtainable before construction

**11.** Interviewing only managers and never front-line staff risks:
- A. Self-selection bias
- B. Loudest-voice / hierarchy bias
- C. No real risk
- D. An academic integrity violation

**12.** Which correctly distinguishes a functional from a nonfunctional requirement?
- A. Functional = what the system must do; nonfunctional = a quality/constraint on how well or under what conditions
- B. They are interchangeable
- C. Functional requirements are always more important
- D. Nonfunctional requirements are never testable

**13.** A use case is best described as:
- A. A single button click
- B. A coherent, complete interaction that delivers value to an actor
- C. An entire subsystem
- D. A database table

**14.** In a use-case diagram, «include» versus «extend» primarily distinguishes:
- A. Sequencing ("happens after") versus no relationship at all
- B. Shared/required behavior versus optional/conditional behavior
- C. Actor relationships versus use-case relationships
- D. Nothing — they are interchangeable notations

**15. (Short answer, 5 pts.)** In two or three sentences, explain why "which methodology is best" is the wrong question, and what question this course's framework asks instead.

**16. (Short answer, 5 pts.)** A requirements-determination plan uses only a company-wide questionnaire. In two or three sentences, explain the flaw in relying on this technique alone.

---

## Section II — Diagram Diagnosis (37 points)

### Problem A — Use-case diagram fragment (12 points)

You are shown this (flawed) description of part of a use-case diagram:
- "Join Waitlist" «include»s "Book a Class."
- "Verify Active Membership" «extend»s both "Book a Class" and "Schedule a Personal Training Session," at the extension point "before any booking step."
- The Payment Gateway (a supporting actor) has an association directly to "Check In at Front Desk."
- "Cancel a Booking" has a generalization arrow pointing to "Book a Class."

**A1 (6).** At least three of the four items above are modeled with the wrong relationship type or make no structural sense. Identify **three** of them and explain what's wrong with each (1 pt identification + 1 pt explanation, per item).
**A2 (6).** For the same three items, state the corrected relationship (or state that no relationship should exist at all) — 2 pts each.

### Problem B — Class diagram fragment (15 points)

You are shown this (flawed) fragment:
- `Booking "0..*" —— "1" ClassSession` (one association)
- `ClassSession "0..*" —— "1" Booking` (a second, separate association between the same two classes)
- A generalization arrow from `Equipment` to `MaintenanceRecord`
- An aggregation (hollow diamond) drawn at the `MaintenanceRecord` end of the `Equipment —— MaintenanceRecord` association

**B1 (5).** Identify the multiplicity problem between `Booking` and `ClassSession` and state the single correct association with correct multiplicity.
**B2 (5).** Explain why the `Equipment`→`MaintenanceRecord` generalization is a misuse of generalization, and state what relationship type (from Week 6) should be used instead.
**B3 (5).** The aggregation diamond is placed at the wrong end. Explain which end it belongs on and why (referencing which object is the "whole" and which is the "part").

### Problem C — State machine fragment (10 points)

The Booking state machine (Week 7) is given, plus one added transition: **Confirmed → Waitlisted**, event `spotFull`. Separately, from **Confirmed**, two transitions are shown: → Cancelled, guard `[memberCancels, before class start]`; and → Cancelled, guard `[memberCancels]` (no further condition).

**C1 (5).** Explain why **Confirmed → Waitlisted** is not a valid transition in this state machine, referencing what the state machine is supposed to represent.
**C2 (5).** Explain the specific problem with the two Confirmed → Cancelled transitions shown, and how you would fix it.

---

## Section III — Scenario Essay (25 points)

Answer **two** of the following three. Each is worth 12.5 points. Mark which two you are answering. Aim for 200–300 words each.

**S1. Methodology selection.** A university library wants new self-checkout kiosk software. Requirements are fairly well understood (checkout/return/renew is a known workflow), risk is low (mature technology), urgency is moderate (no hard deadline), and library staff are available to consult periodically but not daily. Apply this course's selection framework (four factors) and recommend a methodology, explaining your reasoning factor by factor.

**S2. Feasibility.** A mid-size retailer wants to replace its in-store gift-card system with a unified app-based loyalty program. Assess technical, economic, and organizational feasibility for this project in a plausible, specific way (you may invent reasonable details), and name the biggest feasibility risk among the three.

**S3. Why one diagram isn't enough.** Explain, using a concrete example (Pulse's Booking object or a system of your choosing), why a class diagram alone cannot fully specify how a system behaves — referencing specifically what a state machine diagram and a sequence diagram each add that the class diagram cannot show.

---

*End of exam. Confirm your name is on every page and you've marked which two Section III essays you answered.*
