---
week: 5
lecture: a
title: Requirements follow-through: definition document, traceability and as-is vs to-be
status: gap-filled
minutes: 60
objectives: CO-3, CO-4, CO-2
---

## Overview

Gathering requirements is only half of requirements work. The other half is turning a pile of interview notes, survey answers and observed workarounds into a controlled document that a sponsor can approve and a team can build from. That document is the requirements definition, and it only stays trustworthy if every statement can be followed forward to the models and tests that satisfy it and backward to the business need that justified it. This lecture teaches that follow-through. You will see what belongs in a requirements definition document, how a traceability matrix exposes gaps and orphans, how the system request and the system proposal bracket the analysis phase, and how comparing the as-is system with the to-be system leads to an analysis strategy. Pulse Fitness and its Booking and Membership System (PBMS) project supply the examples. The lecture also hands you the bridge from Assignment 2, due now, to Assignment 3, the use-case model, assigned this week.

## Why it matters

A systems analyst who gathers excellent requirements and then loses track of them has done most of the work for nothing. Real projects change: a sponsor trims scope, an instructor lobbies for a rule, a vendor cannot do something. Each change forces someone to ask what else it touches, and without a record of links the honest answer is "we do not know." Traceability is the analyst's tool for answering that question in minutes instead of meetings. The same discipline protects against the opposite failure, building features nobody asked for, because a use case that answers to no requirement is visible on the page. The documents in this lecture also mark decisions. The system proposal is where a sponsor chooses to continue, shrink or stop the project, so an analyst who can write a clear one is the person who gets the project through that door.

## Learning objectives

- Assemble a requirements definition document from raw findings, giving every requirement an identifier, type, priority, source and status, and explain how change control protects the baseline. (CO-3)
- Build a traceability matrix that links business needs to requirements to use cases, and diagnose gaps, orphans and compound requirements in it. (CO-4)
- Distinguish the system request, the requirements definition and the system proposal by purpose, audience and the decision each supports. (CO-2)
- Contrast the as-is and to-be systems and choose an analysis strategy (automation, improvement or reengineering) with reasons drawn from the project context. (CO-3)
- Carry Assignment 2 requirement IDs into candidate use cases for Assignment 3 and trace three of them back to their requirements. (CO-4)

## Key terms

- **Requirements definition**: The document that lists a project's requirements, usually as business, functional and non-functional statements with identifiers, priorities and sources.
- **Baseline**: The agreed version of the requirements, approved by the sponsor, after which changes pass through a formal change request.
- **Traceability matrix**: A table that links items at two levels, such as requirements (rows) and use cases (columns), so coverage and impact can be read at a glance.
- **Forward and backward traceability**: Following an item toward what satisfies it (need to requirement to use case to design to test) or toward what justifies it (the reverse).
- **Gap and orphan**: A gap is a requirement with no downstream item that realizes it; an orphan is a downstream item, such as a use case, with no requirement behind it.
- **System request**: The short planning document that proposes a project by naming the sponsor, business need, business requirements, value and special issues.
- **System proposal**: The analysis-phase deliverable that bundles the requirements, models and a revised feasibility view so decision makers can continue, reshape or stop the project.
- **As-is and to-be systems**: The current way of working, with its tools and workarounds, and the future way of working the new system should create.
- **Gap analysis**: A comparison of the as-is and to-be systems that lists what must change, each gap tied to a requirement.
- **Analysis strategy**: The plan for how the team will study the as-is system and shape the to-be system, ranging from small change to radical redesign.
- **Business process automation, improvement and reengineering (BPA, BPI, BPR)**: Three analysis strategies, from computerizing the current process, to making it more efficient or effective, to redesigning it from scratch.

## The requirements definition document

Lecture 4B ended with raw material: quotes, observations and a handful of requirement rows. The requirements definition is where that material becomes a controlled artifact. It is the written statement of what the system must do and how well, organized so that different readers can find what they need. The sponsor reads the business requirements and the priorities. The designers read the functional and non-functional statements. The testers read for anything they could check. One document serves all three readers, which is why structure matters more than prose style.

### What goes in it

There is no single mandatory template, but a definition that works for a project like PBMS usually contains these parts.

| Part | What it holds | Pulse Fitness example |
|---|---|---|
| Purpose and scope | One paragraph on why the system exists and the boundary of this release | PBMS replaces ClassSpot, FitBill and the paper binder; payment processing stays with the existing gateway |
| Stakeholders and glossary | Who gave input, and the exact meaning of terms | "Booking", "Confirmed", "Waitlisted" defined once and used the same way everywhere |
| Business requirements | Why, in business terms | BR-1: check-in must not create a queue at peak |
| Functional requirements | What the system does or holds | FR-04: the front desk sees a real-time, authoritative booking list |
| Non-functional requirements | How well, with a measure | NFR-01: check-in takes 5 seconds or less for 95 percent of members at peak (illustrative target) |
| Constraints and assumptions | Fixed limits and things taken as true | The ClassSpot sunset in 8 months; a $310,000 one-time ceiling; the gateway offers a usable interface |
| Out of scope and future enhancements | What was heard and deliberately deferred | A loyalty points program, logged as FE-01 with who asked |
| Open issues | Questions still waiting for an answer | Whether guests may book a first class without an account |

The outline format is deliberate. Short numbered statements can be reviewed, prioritized and counted. A narrative essay cannot.

### Attributes that make a requirement manageable

A statement alone is not enough. Each row carries attributes, and the attributes are what let you sort, filter and defend the document later.

- **Identifier.** A stable code such as FR-04. Never reuse a retired number and never renumber to tidy up, because other documents will point at the old one.
- **Type.** Business, functional or non-functional.
- **Priority.** A signal of how badly the business needs it. A three-step scale of High, Moderate and Low works, and many teams use the Must, Should, Could, Won't scale instead; the labels matter less than the habit of ranking. Priority is the sponsor's judgment, not the analyst's, and the fixed ClassSpot deadline gives a useful test: anything without which booking cannot go live at all four studios on time is High.
- **Source.** The quote, document, observation or meeting that produced it. This is what Assignment 2 calls "traces to."
- **Status.** Proposed, agreed, deferred or rejected, so that the document records decisions and not only hopes.

Later you will add columns for the use cases and tests that realize each row. That is the subject of the next two sections.

### Baseline and change control

At some point the sponsor reads the definition and signs it off. That agreed version is the **baseline**. After it, nobody simply edits a requirement; they raise a **change request** saying what changes, who asked, why, and what the change touches. A small review group accepts, defers or rejects it, and the document records the outcome with a new version number.

This is not bureaucracy for its own sake. A project with a fixed date and a fixed budget cannot absorb every good idea, and the baseline is how the team stays honest about trade-offs. It also protects the analyst from an unspoken drift in which the system slowly stops matching the document. Suppose an instructor asks that her regulars get first claim on any spot that opens from the waitlist. That is a legitimate wish, and it collides with FR-03, which promotes the next member in line. The change request process forces the question of cost: which use cases, designs and tests depend on FR-03? Answering that question is exactly what traceability is for.

## Traceability: following a requirement through the work

**Traceability** is the ability to follow an item from where it came from to where it ends up. For requirements, the chain runs from a business need, to a requirement that expresses it, to a use case that delivers it to a user, to a design element that implements it, to a test that proves it. The figure shows one Pulse Fitness thread with identifiers at every stage.

{{svg: w05a-trace-chain.svg | Five boxes in a row labeled business need BR-1, requirement FR-12, use case UC-06, design Booking checkIn operation and test TC-12, with solid arrows pointing forward and dashed arrows pointing backward | One thread traced in both directions. The first three links can be built this week; the design and test links are added in later phases.}}

### Forward and backward

Traceability runs both ways, and each direction answers a different question.

- **Forward traceability** starts at a need and asks whether it reaches the end. Does BR-1 have requirements? Does each requirement have a use case? Does each use case have a test? A break in the chain is a **gap**: a promise nobody will keep.
- **Backward traceability** starts at a built or planned item and asks why it exists. Which requirement does UC-06 answer to? A use case or feature with no requirement behind it is an **orphan**. An orphan is either gold plating (extra scope nobody approved) or a symptom that a real requirement is missing from the document.

### What the links buy you

Four practical uses justify the effort.

1. **Coverage.** Before design starts, you can show the sponsor that every approved requirement is addressed by something in the model.
2. **Justification.** Every use case, class and screen has a reason. When a stakeholder says "why are we building this?", the answer is a row, not an opinion.
3. **Impact analysis.** When a requirement changes, the links tell you which use cases, designs and tests to revisit. The instructor's request about regulars would show up as FR-03 reaching the waitlist and cancellation use cases and, later, the Booking class and its tests.
4. **Test planning and acceptance.** Testers get a list of what must be demonstrated, and the sponsor can see which requirements have passed.

The chain is many-to-many. One requirement can need several use cases, and one use case can serve several requirements. That is normal. What is not normal is a requirement with zero links or a use case with zero links.

## The traceability matrix

The simplest working tool is a **traceability matrix**: requirements down the side, use cases across the top, and a mark in a cell when the use case realizes the requirement. Notice the verb. A link means "this use case delivers that requirement," not "they both mention bookings." A matrix that links everything to everything is noise.

### Reading the patterns

The value of a matrix is that defects have a shape you can see before you read a word.

| Pattern in the matrix | What it means | What to do |
|---|---|---|
| A row with no marks | Gap: a requirement no use case delivers | Write or find the use case, or question whether the requirement is real |
| A column with no marks | Orphan: a use case with no requirement | Decide: gold plating (drop it or log it as a future enhancement) or a missing requirement (add it) |
| A row with many marks | A compound requirement, or a very broad one | Split it into singular statements so each can be traced and tested alone |
| A column with many marks | An oversized use case, a subsystem in disguise | Split it into goals an actor would recognize as separate |
| A non-functional row with few or no use-case marks | Normal: a quality such as scalability cuts across the system | Trace it later to design decisions and tests instead |

Non-functional requirements deserve a note. NFR-01, the check-in time, ties neatly to one use case. NFR-02, adding a fifth studio without redesigning the data model, belongs to no single use case, so forcing a link would be false precision. Trace it to the architecture and data design when those exist.

Try it. The matrix below starts from a deliberately rough first draft of the PBMS requirements against fourteen candidate use cases. Find the red gaps and amber orphans, link and unlink cells to repair them, use the trace menu to see what a change would touch, and compare against the reference when you are done.

{{widget: traceability-matrix | Link Pulse Fitness requirements to use cases, repair gaps and orphans in a rough first draft, trace the impact of one item, and compare your matrix with a reference.}}

### Keeping a matrix alive

A matrix built once at the end of a phase is a document nobody trusts. A few habits keep it useful.

- **Build it as you go.** Add the row when you write the requirement and the column when you name the use case. Doing it later means reconstructing reasons from memory.
- **Keep identifiers stable.** The matrix is only as good as its keys.
- **Link to realize, not to mention.** If you cannot say in a sentence how the use case delivers the requirement, remove the mark.
- **Treat a clean matrix as coverage, not quality.** Full marks show that each requirement has a home. Whether the use case satisfies it completely is checked by reading the use case and, later, by testing.
- **Extend the columns later.** The same matrix gains class, design and test columns as the project advances. A spreadsheet is enough for a project of PBMS size; dedicated requirements tools do the same job with automation.

## System request and system proposal: the two bookends

Two other documents frame the requirements definition, and students often blur them with it. They differ in purpose, altitude and audience.

| | System request | Requirements definition | System proposal |
|---|---|---|---|
| Phase | Planning, at initiation | Analysis, across requirements gathering | Analysis, at the end |
| Written for | An approval committee screening ideas | Analysts, designers, testers and the sponsor | Sponsor and senior decision makers |
| Altitude | High: a page or two | Detailed: dozens of numbered statements | A package with an executive summary on top |
| Contains | Sponsor, business need, business requirements, business value, special issues | Business, functional and non-functional requirements with attributes | Summary, revised request, work plan, revised feasibility, the requirements definition, analysis models |
| Decision it supports | Should we study this project further? | What exactly must be built? | Do we continue, reshape or stop? |

### From request to requirements

The system request you studied in Lecture 3A named five business requirements for PBMS: membership management, class booking with real waitlists, front-desk check-in, equipment tracking and cross-studio reporting. Those five lines are the roots of the requirements tree. Requirements determination is the process of growing detailed branches from them, so every functional requirement should trace back, through a business requirement, to the need in the request. A requirement that does not grow from any of the five either belongs to a sixth need nobody has written down or is out of scope.

### The proposal as a decision package

The **system proposal** is not a new set of facts. It repackages what the team has learned so that busy people can decide. A typical proposal holds an executive summary, the updated system request, a work plan for the remaining phases, a revised feasibility analysis, the requirements definition and the analysis models that describe the current and proposed ways of working. The revised feasibility matters because the project is better understood now than at initiation: costs, risks and the timeline can be restated with real detail. The sponsor typically reads the summary first and the detail only where a question arises, so the summary must state the recommendation and the key risk in plain words.

The decision has more outcomes than yes and no. The sponsor can approve and move to design, approve with reduced scope, send the team back to resolve open issues, or stop or defer the project. The flow below places these documents in the analysis phase.

{{svg: w05a-analysis-flow.svg | UML activity diagram of the analysis phase: analysis strategy, gather requirements, write requirements definition, build analysis models, assemble system proposal, then a decision with branches revise scope back to the definition, approve to design, and stop | The analysis phase as a flow of work and documents. The system request is an input, and the proposal ends in a decision, not just a hand-off.}}

For PBMS, the timeline in the case packet places the decision around month 4, just before the design-strategy decision about building, buying or outsourcing. The proposal can point toward an option, but the formal build-or-buy choice is Week 8 territory, so a good proposal says what the requirements imply for that choice rather than pretending it is settled.

## As-is versus to-be, and the analysis strategy

The **as-is system** is how the work gets done today, including the tools, forms and workarounds nobody wrote down. The **to-be system** is how the work should get done once the new system exists. The analysis phase sits between them. It asks what is wrong with the first, what the second should look like, and how far apart they should be.

### What to capture about the as-is system

You do not need a museum exhibit of the current system. You need enough to do five things:

- understand the real process, including the workarounds, so you do not design them away by accident;
- find the pain points and their causes;
- establish a baseline of volumes and times so improvement can be measured;
- identify the data that must migrate, which feeds the conversion plan in the implementation phase;
- give stakeholders a shared picture they can correct.

For Pulse Fitness the as-is system is three tools that do not talk to each other: ClassSpot for booking, FitBill for membership billing and a paper binder for equipment. Lecture 4B showed that document analysis and observation are the main sources for this picture.

### Gap analysis

A **gap analysis** puts as-is and to-be side by side and lists what must change. Each gap becomes a requirement or confirms one already in the definition. This is where the as-is work earns its keep.

{{svg: w05a-as-is-to-be.svg | Two panels. As-is shows members, front desk and coordinators using ClassSpot, FitBill and a paper binder with no link between them. To-be shows members, front desk, instructors and coordinators using one PBMS that connects to the payment gateway. A strip below lists three gaps with the requirement IDs that close them | As-is and to-be for Pulse Fitness, with each gap tied to requirement identifiers so the comparison feeds the definition.}}

| As-is observation | Why it hurts | To-be intent | Requirements |
|---|---|---|---|
| ClassSpot has no real waitlist, and classes silently overfill | About 150 complaints a month and roughly 12 percent no-shows | Enforced capacity, a waitlist and automatic promotion | FR-02, FR-03, FR-07 |
| Associates retype member details into two tools | Wasted time and mismatched records | One member record, with phone number stored in its own field | FR-09, FR-13 |
| Equipment condition sits in a paper binder | Corporate cannot see broken or under-warranty items | One shared equipment status view and fast issue logging | FR-06, FR-08 |

The two figures in the first row come from the case packet. Notice that every gap names its requirements. A gap with no requirement is an observation you have not yet acted on, and a requirement with no gap behind it may be a wish.

### Three analysis strategies

How much should the to-be system differ from the as-is system? Textbooks describe three strategies, from cautious to bold.

| Strategy | Meaning | Emphasis on the as-is system | Risk | Benefit | Pulse Fitness flavor |
|---|---|---|---|---|---|
| Business process automation (BPA) | Computerize the process largely as it is | Heavy: know it in detail | Low | Small, mostly speed | Move today's booking steps onto a new tool unchanged |
| Business process improvement (BPI) | Keep the process's purpose but make it more efficient or effective | Moderate: study it to find waste | Medium | Moderate | Add a real waitlist and one shared member record; keep how classes are scheduled |
| Business process reengineering (BPR) | Redesign the process from a clean sheet | Light: avoid being anchored by it | High | Potentially large | Rethink the whole booking model, perhaps open-access or dynamic pricing |

Each strategy comes with its own techniques. These names follow the textbook, and you should confirm the exact grouping in your edition (verify against DWT).

- **For automation:** *problem analysis* asks stakeholders what is wrong and what they would like, and *root cause analysis* ranks problems and digs below the symptom. A root cause chain for Pulse: members double-book (symptom), because capacity is not enforced across studios, because ClassSpot was built for single-location use, so the root cause is a tool-design mismatch rather than careless members.
- **For improvement:** *duration analysis* measures how long each step takes and finds the waits, *activity-based costing* attaches cost to each activity, and *informal benchmarking* looks at how other organizations do the same thing. As an illustrative assumption, suppose retyping a new member's details takes about 2 minutes; an associate who signs up ten members in a shift spends 20 minutes on duplicate work.
- **For reengineering:** *outcome analysis* asks what outcome the customer really wants, *technology analysis* asks what new technology makes possible, and *activity elimination* asks which steps could vanish. A member wants a seat in the class they want, and certainty about it; that outcome questions every booking step, not only the waitlist.

### Choosing for Pulse Fitness

Choose from the context, and say why. PBMS has a hard deadline eight months out, a fixed one-time budget and a rule that active bookings must not be disrupted at go-live. Those constraints argue against bold reengineering: a clean-sheet redesign multiplies risk when the date does not move. They also argue against pure automation, because copying ClassSpot's weaknesses into a new tool would waste the forced replacement. The best fit is improvement, with a deliberate boundary: change how waitlists, member records and equipment status work, and leave class programming alone. Two traps await any strategy. One is spending months documenting the as-is system in detail the to-be will discard. The other is the reverse, "paving the cow path," by faithfully reproducing today's workarounds as requirements.

## From Assignment 2 to Assignment 3

Assignment 2 is due now. Its Part C table, with identifiers, statements and a "traces to" column, is the first working version of the requirements definition, and the "traces to" column is backward traceability to quotes. Assignment 3 asks you to add the forward link: model the use cases, then name which requirement IDs three of them satisfy.

A sensible workflow:

1. Keep your Assignment 2 identifiers unchanged. Part C of Assignment 3 asks for traces to real IDs, so a renumbered table breaks the links.
2. Read your functional requirements and group them by the goal of an actor, such as a member booking, a front-desk associate checking in, a coordinator reporting a fault. Each goal is a candidate use case. Lecture 5B supplies the vocabulary of actors and the diagram notation.
3. Draw a matrix of your requirements against your candidate use cases.
4. Fix gaps, orphans and compound rows before you write the descriptions. A row you cannot link tells you a use case is missing; a column you cannot link tells you a use case is invented.
5. Use the matrix to fill in Part C. You need only three traces, but if your whole matrix is clean the three are easy and credible.

Use-case identifiers in this lecture, such as UC-01 for booking a class and UC-06 for checking in at the front desk, are illustrative, and your own numbering may differ so long as it is consistent.

## Pulse Fitness worked example

Here is one pass through the follow-through for Pulse Fitness. The analyst has the Assignment 2 table, a first set of fourteen candidate use cases and the draft matrix from the widget above, and now reads it the way a reviewer would.

**Step 1: read for gaps.** Three requirements have no marks. FR-05 (a live instructor roster at least 24 hours before class), FR-10 (the cross-studio utilization report) and FR-11 (booking a personal training session without a schedule clash) are not delivered by anything.

**Step 2: read for orphans.** Four use cases have no requirement: View Class Roster, Generate Utilization Report, Schedule a Personal Training Session and Redeem Loyalty Points. Reading the names beside the gaps shows the first three belong together: UC-13 delivers FR-05, UC-08 delivers FR-10 and UC-05 delivers FR-11. These were link repairs, not new scope.

**Step 3: judge the last orphan.** Redeem Loyalty Points answers to no requirement, and the case packet lists a loyalty program as out of scope. It is gold plating. The analyst drops it from the model and logs the idea as future enhancement FE-01, with the member who asked.

**Step 4: look for compounds and cross-cutting rows.** FR-09 maps to four use cases (purchase, renew, freeze and cancel a membership). It bundles four behaviors and should be split into singular requirements. NFR-02, the fifth-studio requirement, has no use case, and that is correct because it shapes the architecture.

**Step 5: make the chain explicit.**

| Business need | Requirement | Use case | Later link |
|---|---|---|---|
| BR-1 Check-in must not create a queue | FR-12 find a booking by first letters and check in; NFR-01 under 5 seconds | UC-06 Check In at Front Desk | Booking checkIn() operation; a timed check-in test |
| BR-2 Booking is reliable, with a real waitlist | FR-02 waitlist; FR-03 automatic promotion | UC-02 Join Waitlist; UC-04 Cancel a Booking | Waitlisted-to-Confirmed transition; a spot-opened test |
| BR-4 Equipment condition is visible across studios | FR-06 shared status view; FR-08 log in under 2 minutes | UC-09 Log an Equipment Issue; UC-10 Update Equipment Status | MaintenanceRecord class; a logging-time test |

**Step 6: use the chain.** When the instructor asks that regulars get first claim on freed spots, the analyst looks up FR-03 and finds UC-02 and UC-04, the waitlist transition and its tests. The request is no longer a vague favor; it has a visible price, and the sponsor can decide with it in view.

## Common mistakes

- Building the traceability matrix at the end of a phase from memory, so it records what people think happened instead of what was decided. Add rows and columns as you write.
- Linking a requirement to every use case that mentions the same data. A link means the use case realizes the requirement, so mentioning is not enough, and a matrix full of marks hides real gaps.
- Renumbering or reusing identifiers when tidying a document. Every other artifact points at the old number, so stable keys matter more than neat ones.
- Treating an orphan use case as harmless. It is either unapproved scope that will cost money or a signal that a requirement is missing, and either way someone must decide.
- Blurring the three documents: stuffing screens and tables into the system request, or presenting the whole definition to the sponsor in place of a proposal with a clear summary and decision.

## Check yourself

{{check
q: A traceability matrix has a use case column with no marks in it. What does that most likely signal?
a: The use case is so central that it needs no requirement
a: The requirements list is simply too long
a: An orphan: either unapproved extra scope or evidence that a requirement is missing | correct
a: A cross-cutting use case, like a non-functional requirement
why: A use case with no requirement behind it has no stated justification. Decide whether it is gold plating to drop or log, or whether the requirement list is missing something.
}}

{{check
q: Which document exists to help the sponsor decide, at the end of analysis, whether to continue, reshape or stop the project?
a: System proposal | correct
a: Requirements definition
a: System request
a: Fully dressed use-case description
why: The proposal packages the requirements, models and a revised feasibility view into a decision package. The system request is an earlier screening document, and the definition is one input to the proposal.
}}

{{check
q: Pulse wants a real waitlist and one shared member record but will keep how classes are scheduled, and the go-live date cannot move. Which analysis strategy fits best?
a: Business process reengineering, redesigning booking from a clean sheet
a: Business process automation, copying ClassSpot's steps onto a new tool
a: Skip the as-is analysis because the system is being replaced anyway
a: Business process improvement, changing the weak parts and keeping the rest | correct
why: Moderate change with a hard deadline points to improvement. Reengineering adds risk the date cannot absorb, and pure automation would carry ClassSpot's weaknesses forward.
}}

{{check
q: After the baseline is signed, an instructor asks that regulars get first claim on freed waitlist spots. What should the analyst do first?
a: Approve it, since it is a small rule
a: Look up the links for FR-03 to see which use cases, designs and tests it would touch | correct
a: Delete FR-03 and rewrite it from scratch
a: Ask the front desk to try it informally
why: A change request is judged by its impact. The traceability links show what depends on FR-03, so the sponsor can decide with the cost in view.
}}

## In-class activity

**Team size:** 3 or 4 students. **Duration:** 30 minutes. Bring your Assignment 2 requirements table.

**Scenario.** PBMS is moving from requirements gathering toward the system proposal. Your team must test whether its requirements are ready to be modeled as use cases.

**Steps**

1. (0 to 5 minutes) Pool your tables. Choose 8 functional requirements and 2 non-functional requirements, keeping each author's identifiers. Add the business requirement each one traces to.
2. (5 to 12 minutes) Name 8 candidate use cases, each a complete goal of one actor at Pulse Fitness. Give each an identifier.
3. (12 to 20 minutes) Build a traceability matrix on paper or in a spreadsheet, requirements down the side and use cases across the top. Mark a cell only when the use case realizes the requirement.
4. (20 to 25 minutes) List every gap, orphan and compound row. Resolve each with one action: add a requirement, add or rename a use case, split a row, or drop an item to the future enhancements list.
5. (25 to 30 minutes) Pick one gap from the Pulse as-is system (for example, no waitlist) and write one as-is to to-be row with its requirement IDs. Add one sentence naming the analysis strategy (automation, improvement or reengineering) your team recommends, with a reason.

**Deliverable:** One matrix, a short list of findings with the action taken on each, and the as-is to to-be row with the strategy sentence, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Links mean "realizes"; every gap, orphan and compound row is found and resolved with a sound action; the strategy fits the constraints | 10 |
| Pulse Fitness fit | Requirements, actors and constraints come from the case packet; out-of-scope ideas go to the future list | 8 |
| Clarity | Identifiers are stable and legible; findings and the as-is to to-be row are easy to follow | 7 |

## Summary

The requirements definition turns gathered findings into a controlled document, with identifiers, types, priorities, sources and status, and a baseline protected by change requests. Traceability links business needs to requirements to use cases, and later to design and tests, in both directions. A traceability matrix makes the defects visible: an empty row is a gap, an empty column is an orphan, and a crowded row is usually a compound requirement. The system request opens the analysis story at a high altitude, the definition holds the detail, and the system proposal packages everything for a sponsor's decision to continue, reshape or stop. Comparing the as-is and to-be systems yields a gap analysis, and the size of the change is set by the analysis strategy: automation, improvement or reengineering. For Pulse Fitness, improvement fits a fixed deadline and a no-disruption rule. Keep your identifiers stable as you move from Assignment 2 to Assignment 3.

## What's next

Lecture 5B, Business modelling and UML: object-oriented ideas and use-case diagrams, turns the candidate use cases from today into diagrams. It explains why we model, introduces the UML diagram families and the core object-oriented ideas, and then teaches the actors and relationships of a use-case diagram, including the difference between include and extend. Assignment 3, the use-case model, is assigned this week and uses both lectures, so bring your requirement identifiers with you.

## Sources & further reading

- Dennis, Wixom and Tegarden, *Systems Analysis and Design: An Object-Oriented Approach with UML* (DWT): the requirements determination chapter, for the requirements definition, the system proposal and the analysis strategies with their techniques (confirm technique groupings against your edition).
- ISO/IEC/IEEE 29148, *Systems and software engineering: Life cycle processes: Requirements engineering*: describes traceability and requirement attributes as part of well-formed requirements work.
- Pulse Fitness Case Packet v1.0, Assignment 2 (Requirements Determination Plan and Findings) and Assignment 3 (Use-Case Model): the facts, identifiers and tasks used in this lecture.
- Status note: this page is gap-filled, so the priority scale, the use-case identifiers and the illustrative timings are teaching choices that await instructor review.
