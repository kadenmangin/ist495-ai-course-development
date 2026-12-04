---
week: 5
lecture: a
title: Requirements follow-through: definition document, traceability and as-is vs to-be
status: gap-filled
minutes: 60
objectives: CO-3, CO-2, CO-4
---

## Overview

Requirements work does not end when the interviews do. The statements an analyst collects must be organized into a requirements definition document that stakeholders can review, designers can build from and testers can check against. That document sits inside a chain of paperwork: a system request starts the project, and a system proposal, written at the end of analysis, asks the sponsor to continue or stop. Between the two, the analyst compares the as-is system, the way work is done today, with the to-be system the project should deliver, because the difference between them is where many requirements come from. Traceability then ties every requirement back to its source and forward to the use cases that realize it, so that gaps, orphans and the effect of change become visible. A traceability matrix is the working tool, and you will build and repair one in the interactive element below. The lecture follows the Pulse Fitness Booking and Membership System (PBMS) from the system request to the requirements you wrote for Assignment 2. It ends by handing those requirements to Lecture 5B, where they become a use-case model.

## Why it matters

A requirement that nobody can find, justify or check is a liability. Months into a project, a studio manager will ask for "just one more report", the sponsor will ask whether the team is building what was agreed, and a tester will ask what a failing check is supposed to prove. The analyst who keeps a clean requirements document, a documented as-is and to-be comparison and a traceability matrix can answer each of those questions in minutes, from the record, instead of from memory. The analyst who does not ends up arguing about what was said in a meeting. Because Pulse Fitness has a fixed eight-month deadline and a one-time budget ceiling of $310,000, every unplanned change has to be paid for with something else, and a traceable requirement set is how you show what that something is.

## Learning objectives

- Organize gathered findings into a requirements definition document in which every requirement carries an identifier, a priority, a source and a status. (CO-3)
- Describe what a system request and a system proposal contain and explain how each connects to the requirements work. (CO-2)
- Compare an as-is and a to-be system for a scenario and turn the differences into candidate requirements without copying the old system's limits. (CO-3)
- Build and read a traceability matrix that links requirements to use cases, and identify gaps, orphans and crowded rows, as Assignment 3 part C asks. (CO-4)
- Use baselines, change requests and impact analysis to explain how a requirement change should be handled. (CO-3)

## Key terms

- **Requirements definition document**: The deliverable of requirements determination: a prioritized list of functional and non-functional requirements, usually in outline form, that is detailed enough to feed models, design and tests.
- **System request**: A short document, written at project initiation, that names the sponsor, the business need, the high-level business requirements, the expected business value and any special issues.
- **System proposal**: The deliverable at the end of analysis that gathers the requirements, models and a revised feasibility view so that the sponsor and other decision makers can continue or stop the project.
- **As-is system**: The current way work is done, including its tools, forms and workarounds.
- **To-be system**: The situation the new system should create, described through its requirements and models.
- **Traceability**: The ability to follow a requirement back to its source and forward to the models, design, code and tests that satisfy it.
- **Traceability matrix**: A table that crosses two sets of items, such as requirements and use cases, and marks each link.
- **Gap and orphan**: A gap is a requirement that nothing realizes. An orphan is a downstream item, such as a use case, that no requirement justifies.
- **Baseline**: An agreed version of the requirements that is placed under change control, so later edits go through a recorded process.
- **Change request**: A recorded proposal to add, alter or remove a baselined requirement.
- **Impact analysis**: The step of finding everything a proposed change would touch, such as requirements, use cases, design, tests, cost and schedule, before deciding on it.

## The requirements definition document

### What the document is for

In Lecture 4B you collected statements from interviews, joint application development (JAD) sessions, questionnaires, documents and observation. A pile of statements is not yet a specification. The **requirements definition document** is where they become organized: functional and non-functional requirements listed in outline form, grouped by area and ranked by priority. Its purpose is to convert the high-level business requirements in the system request into detailed requirements that can be used as inputs for models, code and interfaces. It also defines scope, because anything not in the document, or on its future enhancements list, has not been promised.

Several people read the document for different reasons. The sponsor asks "is this what I asked for?" Stakeholders ask "did you hear me?" Analysts use it to build models. Designers and testers use it as the standard to design and check against. If the project later compares a custom build with a packaged product, it is also the list the alternatives are scored against.

### What goes in it

There is no single mandatory outline, and the course textbook gives its own. A practical structure for a project like PBMS looks like this.

| Section | What it holds | Pulse Fitness example |
|---|---|---|
| Purpose and scope | What the system is for and where it stops | One integrated system for membership, booking, check-in, equipment and reporting; payment processing stays with the existing gateway |
| Stakeholders and sources | Who was consulted and how | Sponsor, four studio managers, front desk, instructors, trainers, coordinators, members; interviews, JAD, questionnaire, documents, observation |
| Business requirements | The why, at business level | Fewer booking complaints; keep members; be ready to open Northside |
| Functional requirements | What the system does or holds, grouped by area | Booking, waitlist, front-desk check-in, equipment, membership, reporting |
| Non-functional requirements | How well, with a number and a condition | Check-in in under 5 seconds per member at peak hours |
| Constraints and assumptions | Limits and things taken as true | Live before ClassSpot's small-business tier ends; the payment gateway has a usable interface |
| Out of scope and future enhancements | Valid ideas that are not in this project | A loyalty points program, a public marketing website |
| Glossary | One meaning per term | Booking, Waitlisted, Confirmed, ClassSession |
| Open issues | Questions still unanswered, with an owner | How Elite priority orders the waitlist |
| Revision history | Version, date, what changed | Version 0.3, instructor roster added |

Notice that the table includes things that are not requirements, such as the glossary and the open issues. They are what keeps the requirements readable and honest.

### What each requirement carries

Each requirement is a row with the same attributes, so that anyone can sort, filter and review the list.

| ID | Statement | Type | Priority | Source | Status |
|---|---|---|---|---|---|
| FR-04 | The system shall show the front desk a real-time, authoritative booking list. | Functional | High | Q1, front-desk associate | Approved |
| FR-05 | The system shall provide instructors a live class roster at least 24 hours before class start. | Functional | Moderate | Q2, instructor | Proposed |
| NFR-01 | Check-in shall complete in under 5 seconds per member during peak hours. | Non-functional | High | Q1 and case packet check-in volumes | Proposed |

Three habits matter more than the exact columns. First, **identifiers are permanent**. If FR-05 is dropped, mark it Dropped and never reuse the number, because other documents point to it. New requirements get the next unused number even when they logically belong in the middle. Second, **priority has a definition**. Say once what High, Moderate and Low mean for this project; some teams use must have, should have and could have instead. Third, **status shows where the requirement stands**, for example Proposed, Approved, Changed or Dropped, so a reader can tell a settled requirement from a suggestion. The priority and status values in this lecture's tables are illustrative choices made for the exercise, not facts from the case packet.

Use one verb for obligation, usually "shall", and keep commentary out of the requirement rows. The quality rules from Lecture 4B still apply: each statement is singular, verifiable and free of design. Compare "The system handles waitlists" with "When a Confirmed booking is cancelled and the class has Waitlisted bookings, the system moves the first Waitlisted booking to Confirmed and notifies the member." The first cannot be tested; the second names a trigger, an action and a result. It also exposes a question, what "first" means, and a good document records that question in its open issues section instead of burying a guess in the wording.

> The requirement identifiers used in this lecture (FR-01 to FR-10 and NFR-01, NFR-02) follow the model table from Assignment 2. Your own table will number and word things differently; the habits are what carry over.

## System request and system proposal

### The system request: where the project starts

A project begins as a **system request**, a page or two that a sponsor brings to an approval committee. It has five elements, which you met in Lecture 3A. Here they are for PBMS, using only facts from the case packet.

| Element | Pulse Fitness content |
|---|---|
| Project sponsor | Renee Okafor, owner and general manager |
| Business need | ClassSpot ends its small-business tier in 8 months. Booking problems produce about 150 complaints a month, and the no-show rate is about 12 percent. |
| Business requirements | Membership management, class booking with real waitlists, front-desk check-in, equipment tracking, cross-studio reporting |
| Business value | Tangible: complaints below 40 a month and a no-show rate near 6 to 8 percent (targets from the case packet). Intangible: member and staff goodwill, and the ability to open Northside. |
| Special issues | A deadline that does not move, a one-time budget ceiling of $310,000, no disruption to active bookings during go-live |

The business requirements are deliberately coarse. "Class booking with real waitlists" is a capability, not a statement you can test. The requirements definition document is where that one line is turned into several: a member can book an available class, a member joins a waitlist when the class is full, the next waitlisted member is promoted when a spot opens, and a member can always see whether a booking is Confirmed or Waitlisted. Those are FR-01, FR-02, FR-03 and FR-07 in the model table. Every one of them should be able to point back to the business requirement it refines.

The business value row also feeds the requirements. Tangible value can be counted: the case packet targets fewer than 40 booking complaints a month, down from about 150, and a no-show rate of about 6 to 8 percent, down from about 12 percent. These are targets, not proven forecasts. Intangible value, such as staff and member goodwill and the ability to open Northside, is real but harder to count. Value is the test of whether a requirement earns its place: if no one can say which value a requirement serves, it is a candidate for the future enhancements list.

### The system proposal: where analysis ends

The analysis phase has three steps: planning the analysis strategy, gathering requirements and building models, and then the **system proposal**. The proposal packages what the team learned and takes it to the sponsor and the other people with authority, who decide whether the project goes on. It is a go or no-go moment. A typical proposal carries a summary, the original system request, the requirements definition, the models built so far, a revised feasibility view and an updated work plan; see the course textbook for the outline it prescribes.

The revised feasibility view is the part that makes the proposal more than a summary. When the system request was written, nobody knew the detail. Now the team does, and the numbers may have moved. For Pulse the case packet's indicative one-time costs already add up to about $310,000, which is the ceiling. Any requirement added during analysis must therefore be paid for by deferring or removing something else, and the proposal is where that trade is shown to the sponsor. A proposal is allowed to say "continue with a smaller scope" or "stop"; a proposal that can only say yes is not a decision document.

### How the three documents relate

{{svg: w05a-document-flow.svg | A two-row activity diagram. Planning row: business need, system request, screening and feasibility, then an Approved decision. Analysis row: as-is and to-be strategy, requirements gathering, requirements definition, models and review, system proposal. A dashed return arrow runs from the system proposal back to requirements gathering when gaps are found. Short Pulse Fitness notes sit under each analysis step. | From system request to system proposal. The request says why, the definition says what in detail, and the proposal says whether to go on.}}

Read the figure as three questions answered in order. The system request answers **why** the project deserves attention. The requirements definition answers **what** the system must do and how well. The system proposal answers **whether to continue**, given what is now known. If the proposal review finds gaps, the project loops back to gathering rather than pressing on, which is the dashed arrow.

## As-is and to-be analysis

### Why study the system you will replace

It is tempting to skip straight to the new system, since the old one is the problem. Analysts study the as-is system anyway, for four reasons. It holds needs that work today and must survive the change. It shows where the pain is and gives evidence, such as complaint counts, that you can measure improvement against. It shows the vocabulary and the data the new system will inherit. And it tells you what the people who use it will have to unlearn.

There are two ways to get this wrong. One is analysis paralysis, drawing every detail of a system that is about to be retired. The other is the reverse, copying the as-is system into the requirements because it is the only picture anybody has. The aim is to learn what the old system does and why, and then decide what the new one must do.

### Gathering the as-is picture

The Lecture 4B techniques are the tools. Document analysis is the cheapest way to see the as-is system, because forms, reports, exports and the paper binder show what the current tools capture and what they miss. Observation shows what people actually do, including workarounds. Interviews explain why. For Pulse the as-is picture is three disconnected tools: ClassSpot for booking, FitBill for membership billing and a paper binder plus an occasionally updated spreadsheet for equipment. Front-desk staff re-enter the same member information in two systems. ClassSpot has no real waitlist and no cross-studio visibility, so members double-book and popular classes overfill. Corporate cannot see what equipment is broken or under warranty.

Capture the as-is system as short statements with evidence, not as a full process model. "Associates re-key member data into two systems" is useful if you can name where you saw it.

### Describing the to-be

The to-be system is described by its requirements and models, not by screens. For PBMS the case packet fixes its shape: a single integrated system covering membership, class booking, check-in, equipment tracking and reporting, with the existing payment gateway staying outside it. The to-be description also has to respect what works. Instructors who built a following on ClassSpot, and front-desk staff who need software they can learn quickly, are part of the to-be picture, because a design that ignores them will fail even if every functional requirement is met.

### How much change? Automation, improvement or reengineering

The course textbook describes three strategies for how far the to-be system departs from the as-is. **Business process automation** computerizes the existing process with little change to the process itself. **Business process improvement** changes the process modestly to gain efficiency or quality. **Business process reengineering** redesigns the process radically. Pulse uses all three in different places. Replacing the paper equipment binder is mostly automation. A real waitlist with automatic promotion is an improvement, because it changes how cancellations and no-shows are handled, which is aimed at the 12 percent no-show rate. A single cross-studio view of equipment status is a new capability that the as-is process simply did not have. Knowing which strategy you are in tells you how much stakeholder change management the requirement will need. The textbook lists techniques that support each strategy, such as root cause analysis and duration analysis; see the course textbook for the full list.

### From difference to requirement

{{svg: w05a-as-is-to-be.svg | Two panels. As-is: ClassSpot for booking and FitBill for billing joined by a dashed arrow labeled member data re-keyed by hand, plus a paper binder and spreadsheet for equipment with no link to either. To-be: a PBMS boundary containing membership management, class booking and waitlist, front-desk check-in console, equipment tracking and reporting across studios, with the payment gateway shown outside the boundary. | The as-is and to-be systems for Pulse Fitness. The differences between the panels are the candidate requirements.}}

The comparison becomes useful when it is written as a table whose last column points into the requirements document.

| Area | As-is | To-be | Requirements |
|---|---|---|---|
| Class booking | ClassSpot, no cross-studio visibility; members double-book and classes silently overfill | One booking experience across all four studios, with capacity enforced | FR-01, FR-07 |
| Waitlist | No real waitlist | A waitlist with automatic promotion | FR-02, FR-03 |
| Front-desk check-in | Staff reconcile members' phone bookings with ClassSpot | A real-time, authoritative booking list, fast at peak | FR-04, NFR-01 |
| Equipment | Paper binder and a spreadsheet, no company-wide view | Inventory with status and history, visible to every studio | FR-06, FR-08 |
| Membership | FitBill billing; member data entered twice | Membership management in PBMS; card processing stays at the gateway | FR-09 |
| Reporting | Nothing across studios | A cross-studio utilization report | FR-10 |
| Growth | Patchwork cannot support a fifth studio | Add Northside without redesign | NFR-02 |

Watch for the trap in the middle column. In Lecture 4B's example, associates typed phone numbers into a free-text notes field because ClassSpot had no phone field. The to-be requirement is not "keep a notes field"; it is "store the member's phone number as its own field". The workaround is evidence of a need, not a design to copy.

The as-is system also gives you a yardstick. The roughly 150 complaints a month and the roughly 12 percent no-show rate only prove improvement later if you record now how they were measured: which source counted the complaints, and over which months. As-is analysis is not just a list of problems; it is the starting line for every claim the project will make.

## Requirements traceability

### Forward and backward

**Traceability** is the ability to follow a requirement in both directions. **Forward** tracing starts at a need or a requirement and follows it toward whatever satisfies it: the use case, later the design elements and code, and finally the tests. **Backward** tracing starts at any item and asks why it exists, ending at a requirement and then at its source, such as a stakeholder quote or a line in the case packet.

{{svg: w05a-trace-chain.svg | A chain of five boxes: a source such as the Q1 front-desk quote, requirement FR-04, the use case Check In at Front Desk, design and code, and test cases. Solid arrows run forward along the chain and dashed arrows run backward. Below it, two broken traces: requirement FR-05 has no use case, and the use case Renew Membership has no requirement. | The trace chain. Forward tracing follows solid arrows toward what satisfies a need; backward tracing follows dashed arrows toward why something exists. Broken links are where a matrix earns its keep.}}

The chain is only as strong as its identifiers. FR-04 can be traced because it has an ID, a source column that says "Q1" and a use case, Check In at Front Desk, that names it. If any of those is missing the chain breaks.

### The traceability matrix

A **traceability matrix** puts one set of items in rows and another in columns and marks each link. This week the rows are requirements and the columns are use cases. Later, further columns can hold design elements and test cases. Here is a fragment for Pulse.

| Requirement | Book a Class | Join Waitlist | Cancel a Booking | Check In at Front Desk |
|---|---|---|---|---|
| FR-01 Book an available class | X | | | |
| FR-02 Waitlist when the class is full | X | X | | |
| FR-03 Promote the next waitlisted member | | X | X | |
| FR-04 Real-time booking list at the front desk | | | | X |
| FR-05 Instructor roster 24 hours ahead | | | | |

Links are many-to-many. FR-02 touches two use cases and Join Waitlist serves several requirements. That is normal; the point of the matrix is to see the pattern.

### Reading it: gaps, orphans and crowded rows

Read rows first, then columns. A **row with no marks** is a gap: a requirement that no use case realizes, so nothing would be built or tested for it. In the fragment, FR-05 is a gap. A **column with no marks** is an orphan: a use case that no requirement justifies. An orphan is either gold plating, a feature nobody asked for, or evidence that a requirement was never written down. A **row with many marks** is a warning that the statement may be several requirements in one sentence; split it before it can be traced or tested. A few requirements are legitimately **cross-cutting**. NFR-02, adding a fifth studio without redesign, does not belong to one use case. It constrains the architecture, so it traces to design and test rather than to a single oval.

In practice a spreadsheet or a table in the requirements document is enough for a project the size of PBMS; larger projects use requirements tools that store the links. Three rules keep a matrix useful: one owner, one place with no competing copies, and an update in the same sitting as any change to a requirement or use case. The matrix grows to the right over the project, gaining design-element and test-case columns, so that you can later ask whether every requirement has at least one check.

A matrix shows that a link exists, not that the link is right. A tick between a requirement and a use case is a claim, and someone has to read the use case and confirm it really realizes the requirement.

### What traceability is for

Traceability earns its cost in five ways. It proves **completeness**, since every requirement lands somewhere. It controls **scope**, since orphans are visible. It makes **impact analysis** quick, since you can see what a change touches. It prepares **test coverage**, since later each requirement should map to at least one test. And it gives **accountability**, since a requirement whose source column says "the analyst thought it would be nice" is one nobody needs to defend.

{{widget: traceability-matrix | Trace a requirement forward or a use case backward, edit links, run a gap check to find one gap and one orphan in the Pulse Fitness matrix and repair them, then pick a change request and see which use cases and other requirements it touches.}}

### Impact analysis in practice

Suppose the sponsor asks that Elite members, who the case packet says get a priority waitlist, are promoted ahead of other members when a spot opens. The matrix answers the first questions in seconds. The change touches FR-03. FR-03 links to Cancel a Booking and Join Waitlist. Join Waitlist is also linked to FR-02 and FR-07, so their wording must be checked. Later in the course, the Booking state machine's transition from Waitlisted to Confirmed carries the guard "next in line", and that guard needs a definition. The case packet says Elite has priority but not how priority orders the line, so this is an open issue for the sponsor to settle, not something the analyst should quietly invent.

## Validating, baselining and changing requirements

### Validation: reviewing with stakeholders

Before a requirements document is relied on, the people who gave you the information review it. A walkthrough with each stakeholder group checks four things: the requirements are complete enough, none contradicts another, each meets the quality rules, and each traces to a source. Prototypes and storyboards help, because stakeholders react better to something concrete. Conflicts need explicit decisions. If instructors want flexible bookings and the front desk wants simple ones, the document records which way the decision went and who made it, rather than leaving both requirements in place.

### Baselines and sign-off

When the sponsor and key stakeholders agree, the document is **baselined**: that version is saved, labelled and placed under change control. Baselining does not mean requirements are frozen forever. It means changes are visible and deliberate. Teams using adaptive methods keep a backlog that changes every iteration, and the same discipline still applies in lighter form: each item has an owner, a priority, a source and acceptance checks, and changes are recorded rather than made silently.

### Change requests and impact analysis

After the baseline, every change follows the same path. First, log a **change request** with an identifier, the requester and the reason. Second, run **impact analysis**: use the matrix to list the requirements, use cases and later design and tests the change touches, then estimate cost and schedule effect. Third, a decision maker approves it, defers it to the future enhancements list or rejects it. Fourth, update the document, raise its version, set statuses and tell everyone affected. For Pulse the fixed deadline and the budget ceiling mean that approval is a trade, not a favor: something else moves out, or the sponsor accepts the risk in writing. This is where the priority column pays off. If FR-04 is High and FR-05 is Moderate, a Moderate or Low row is the first candidate to defer or trim when an approved item needs room. Marking everything High removes that information, so define the priority scale, review it with the sponsor and use it to say no. Apply the same steps to a small request such as a text reminder the night before a class: nothing in the requirement set asks for it, so it is a new requirement, and it goes to the sponsor as a change request with its trade-off.

### From requirements to use cases

Lecture 5B turns the requirements into a use-case model. Each use case is a goal an actor can achieve, so the verbs in your requirements, such as book, join, check in and log, are the first draft of the use-case list. Assignment 3 part C then asks you to trace three of your use cases to requirement IDs from Assignment 2, which is exactly the matrix you practiced here, and Lab 01 checks use-case models automatically.

## Pulse Fitness worked example

This example follows two repairs and one change at Pulse Fitness, starting from the model requirement table (FR-01 to FR-10, NFR-01, NFR-02) and a use-case list taken from the Assignment 3 model answer.

**Step 1: write the requirement.** During interviews an instructor says: "I never know who is actually coming until they walk in." The analyst records it as Q2 and writes FR-05: instructors see a live class roster at least 24 hours before class start. Priority is Moderate and status is Proposed (illustrative values).

**Step 2: add it to the matrix and find the gap.** The analyst crosses FR-05 with the use-case list. Check In at Front Desk concerns the front desk, and Book a Class concerns the member. No use case lets an instructor see a roster, so the row is empty. This is a gap. The model answer lists Instructor as an actor but gives that actor no use case, so the matrix has exposed a real hole.

**Step 3: repair.** The analyst proposes a new use case, View Class Roster, with the Instructor as primary actor, and links it to FR-05. The row now has a mark.

**Step 4: find an orphan.** Reading columns, the analyst sees that Renew Membership has no requirement. The case packet's scope names renewal billing, so a requirement is missing, not the use case. The analyst proposes FR-11: a membership renews and the renewal is billed through the payment gateway, with the case packet scope as its source.

| ID | Statement | Source | Priority | Status | Realized by |
|---|---|---|---|---|---|
| FR-05 | Instructors see a live class roster at least 24 hours before class start. | Q2, instructor | Moderate | Proposed | View Class Roster (new) |
| FR-11 | A membership renews and the renewal is billed through the payment gateway. | Case packet scope | Moderate | Proposed | Renew Membership |
| FR-03 | The next waitlisted member is promoted when a spot opens. | Case packet | High | Open issue: Elite priority | Cancel a Booking, Join Waitlist |

**Step 5: handle the change.** The sponsor's Elite-priority request becomes a change request. Impact analysis finds FR-03 plus FR-02 and FR-07, which share Join Waitlist. The analyst records the open question about ordering, asks the sponsor to decide, and notes that any added effort must fit the $310,000 ceiling.

What happened here is the whole lecture in miniature. A quote became a requirement, the matrix revealed a gap and an orphan, each was repaired with a named source, and a later change was assessed from the record.

## Common mistakes

- **Treating the requirements document as finished once it is written.** Without a baseline and change control, requirements drift, and nobody can say which version a design was built from. Baseline it, and route changes through change requests.
- **Copying the as-is system into the to-be requirements, or skipping the as-is system altogether.** Copying turns workarounds into features; skipping loses needs that work today and the evidence you need to measure improvement.
- **Reusing or renumbering identifiers.** If FR-05 is dropped and the number is given to a new requirement, every trace to FR-05 now points at the wrong thing. Retire numbers; never recycle them.
- **Building a matrix once and never updating it, or trusting the ticks.** A stale matrix gives false confidence, and a tick only claims a link. Update it with every change and review that each linked use case truly realizes the requirement.
- **Mixing up the documents.** A system request holds high-level business requirements, not detailed ones, and a system proposal is a decision document for the sponsor, not a copy of the requirements list.

## Check yourself

{{check
q: Which document is taken to the sponsor at the end of analysis so that decision makers can continue or stop the project?
a: The system request
a: The system proposal | correct
a: The traceability matrix
why: The system request starts the project. The system proposal packages the analysis results, including a revised feasibility view, for a go or no-go decision.
}}

{{check
q: In a Pulse Fitness matrix, the column for Renew Membership has no marks in any requirement row. What is the most useful reading?
a: It is an orphan: either a requirement is missing or the use case is gold plating | correct
a: It is a gap, because a requirement has no use case
a: It is cross-cutting, so it needs no requirement
why: A use case with no requirement behind it is an orphan. The case packet scope mentions renewal billing, so here a requirement was never written down.
}}

{{check
q: Front-desk associates type member phone numbers into ClassSpot's free-text notes field. Which to-be requirement is best?
a: The system shall provide a free-text notes field
a: The system shall store a member's phone number as its own field | correct
a: The system shall import every ClassSpot notes field unchanged
why: The workaround shows a need for a phone number. The requirement states the need, not the old system's workaround.
}}

{{check
q: The baseline is agreed, and a studio manager then asks for a new report. What should the analyst do first?
a: Add the report to the requirements document so it is not forgotten
a: Log a change request and use the matrix to assess its impact | correct
a: Refuse, because requirements cannot change after a baseline
why: Baselined requirements can change, but through a recorded process. Impact analysis shows what the change touches before anyone decides on it.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Corporate wants company-wide visibility of equipment. Your team plays the PBMS analysts and must carry the equipment area from the as-is system to a traced, change-ready set of requirements.

**Steps**

1. (0 to 6 minutes) As-is. Reread the equipment parts of the case packet. Write three as-is statements, each with its evidence (a case packet line or a stakeholder role).
2. (6 to 14 minutes) To-be. Write four requirements for equipment, three functional and one non-functional with a number and a condition labelled as an illustrative assumption. Give each an ID, a priority, a source and a status.
3. (14 to 21 minutes) Trace. Choose at least three use cases (for example Log an Equipment Issue, Update Equipment Status and Generate Utilization Report, or your own). Build a matrix of your four requirements against them, run a gap check, and fix one gap or orphan.
4. (21 to 27 minutes) Change. The instructor announces a change request: coordinators want to attach a photo to every issue report. List everything the matrix says to review, then recommend approve, defer or reject, given the fixed deadline and the budget ceiling.
5. (27 to 30 minutes) Swap with another team and find one defect in their matrix.

**Deliverable:** One page per team containing the as-is statements, the requirement table, the matrix with the gap check result, and the change request log entry with your recommendation.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Requirements are singular and verifiable; the matrix marks are defensible; the gap check names a real gap or orphan; impact analysis follows the links | 10 |
| Pulse Fitness fit | As-is evidence comes from the case packet; the change recommendation respects the deadline and budget ceiling | 8 |
| Clarity | IDs, priorities, sources and statuses are complete and the page is easy to scan | 7 |

## Summary

The requirements definition document turns collected statements into an organized, prioritized list in which every requirement has a permanent identifier, a source, a priority and a status. It refines the high-level business requirements of the system request, and it is the core of the system proposal that asks the sponsor to continue or stop. As-is and to-be analysis shows what to keep, what to fix and what to add, and its differences become candidate requirements, as long as workarounds are read as evidence of needs and not copied as designs. Traceability links each requirement back to its source and forward to use cases, design and tests. A traceability matrix exposes gaps, orphans and crowded rows, supports impact analysis and keeps scope honest. Once a baseline is agreed, every change goes through a change request and an impact analysis.

## What's next

Lecture 5B, Business modelling and UML: object-oriented ideas and use-case diagrams, takes the requirements into the first formal model. You will learn why analysts model, how UML organizes its diagrams, the four object-oriented ideas, and how to draw a use-case diagram with actors, a system boundary and the association, include, extend and generalization relationships. Assignment 3, the use-case model, and Lab 01 begin this week, and Assignment 2 is due at the start of the week. Keep your Assignment 2 requirement IDs handy, because you will trace your use cases back to them.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the readings for this week (Ch. 3 and Ch. 4): the requirements definition document, the system request and system proposal, and the as-is and to-be analysis strategies, including automation, improvement and reengineering.
- ISO/IEC/IEEE 29148, *Systems and software engineering: Life cycle processes: Requirements engineering*: the characteristics of well-formed requirements and the vocabulary of requirement attributes and traceability used in industry.
- Pulse Fitness Case Packet v1.0, with Assignment 2 (requirements) and Assignment 3 (use-case model): the facts, identifiers and model answers used in the tables and in the interactive matrix.
