---
week: 9
lecture: a
title: Midterm review: Weeks 1 to 8
status: gap-filled
minutes: 60
objectives: CO-1, CO-2, CO-3, CO-4, CO-5, CO-6, CO-7, CO-8, CO-11
---

## Overview

This lecture reviews everything the midterm can ask, from the first week's systems vocabulary to the design-strategy decision of Week 8. It does not replay the lectures. It reorganizes them around the one skill an exam keeps testing: given a situation at Pulse Fitness, pick the right tool, apply it correctly and say why. We walk the material in five passes: context and planning, requirements, the choice of diagram with use cases and class models, behavior with activity, sequence and state machine diagrams, and the bridge to design. Each pass ends with worked problems that have answers, including small calculations such as payback, instability and a cohesion score. Along the way you will see a concept map of the weeks and use the which-diagram quiz, the one decision students most often get wrong under time pressure. The worked example traces a single Pulse Fitness promise through every week's tool, and it exposes a real gap in the case materials that an analyst would take to the sponsor. This lecture is gap-filled, so treat the worked problems as practice rather than as a preview of exact exam items.

## Why it matters

A systems analyst rarely gets to choose a problem that arrives labeled with the right tool. A sponsor asks "is it in the plan?", a developer asks "can a cancelled booking be checked in?", a manager asks "can we afford it?", and each question needs a different model or measure from a different week. Knowing the vocabulary is not enough: the working skill is recognizing which question you were just asked. Reviewing by question type, rather than by week, trains that recognition. It is also the fastest way to find the holes in your own understanding before they cost you points.

## Learning objectives

- Choose the planning, requirements, modeling or design tool that answers a given Pulse Fitness question, and justify the choice in a sentence. (CO-1)
- Classify requirements, select gathering techniques and read a traceability matrix for gaps and orphans. (CO-3)
- Select the correct UML diagram for a scenario, and read use-case, class and state machine diagrams accurately, including multiplicity, include versus extend and guards. (CO-6)
- Calculate and interpret payback, return on investment, instability and a simple cohesion score from given figures. (CO-8)
- Apply design-strategy screens and a weighted matrix, and explain what the matrix cannot capture. (CO-7)

## Key terms

- **Systems analyst**: the person who works between the business and the technical team to work out what a system must do and to model it.
- **System boundary**: the line separating a system from its environment; flows that cross it are inputs and outputs.
- **SDLC**: the systems development life cycle, whose four phases are planning, analysis, design and implementation.
- **Functional and non-functional requirement**: a function the system performs or information it holds, versus a measurable quality such as speed or security.
- **Traceability matrix**: a table linking requirements to the models that satisfy them, read for gaps (nothing satisfies a requirement) and orphans (nothing justifies a model element).
- **Include and extend**: include is mandatory, reusable behavior of the base use case; extend is optional or conditional behavior added at an extension point.
- **Multiplicity**: the number or range at one end of an association, counting the objects at that end for one object at the other end.
- **Guard**: a condition in square brackets that must be true for a transition or flow to be taken; guards from one source and event must be mutually exclusive.
- **Fidelity and balancing**: agreement between models of the same system, for example every sequence message having a matching class operation.
- **Coupling and cohesion**: dependence between modules (keep it low) and how well the parts inside one module belong together (keep it high).
- **Instability**: I = Ce / (Ca + Ce), where Ce counts modules this one depends on and Ca counts modules that depend on it.
- **Hard constraint screen**: a pass or fail test, such as the ClassSpot deadline, applied to design options before any scoring.

## Weeks 1 to 3: systems, society, planning and the SDLC

{{svg: w09a-concept-map.svg | Concept map in four columns: context and planning in Weeks 1 to 3, requirements in Weeks 4 and 5, models in Weeks 5 to 7, and the bridge to design in Week 8, with traceability and the Pulse Fitness case underneath | The first eight weeks as one flow. Each column feeds the next, and traceability runs under the last three.}}

Start with the map. Weeks 1 to 3 answer "should we do this, and in what frame?" Weeks 4 and 5 answer "what must it do?" Weeks 5 to 7 answer "how do we describe it precisely?" and Week 8 answers "is that description sound enough to build from, and how will we get it built?" A question on the exam usually sits in one box of this map. Your first move is to find the box.

### Systems and boundaries

A **system** is interacting elements organized as a whole with a purpose. Its **boundary** separates it from its **environment**, and inputs and outputs are the flows that cross the boundary. The review habit: for any element named in a scenario, ask whether the system controls it. The Pulse payment gateway is outside the Pulse Booking and Membership System (PBMS) boundary, because the case packet says PBMS integrates with the gateway and does not replace it. It is therefore part of the environment: a charge request is an output that crosses the boundary, and a payment confirmation is an input that crosses back. An **open system** exchanges flows with its environment, and every real information system is open. A feedback loop returns part of the output to influence later behavior, such as a rising no-show rate leading to reminder messages that lower it.

### Technology, society and adoption

Technology and society shape each other (mutual shaping). Adoption of a new technology follows an S-curve, with adopter categories from innovators to laggards. The **TOE framework** from Tornatzky and Fleischer explains an organization's adoption through three contexts: technology (fit and complexity), organization (size, skills, absorptive capacity) and environment (competitors, vendors, regulation). At Pulse, the ClassSpot sunset is an environment factor, the corporate team's lack of developers is an organization factor, and the maturity of booking products is a technology factor. Gartner's hype cycle has five phases in order: Innovation Trigger, Peak of Inflated Expectations, Trough of Disillusionment, Slope of Enlightenment and Plateau of Productivity. Spell the Trough correctly, because it is a named phase. Social informatics adds winners and losers: a system that helps the front desk can cost instructors a flexibility they valued, and an analyst plans a mitigation for each group that loses.

### Planning, feasibility and the SDLC

The SDLC has four phases, and each answers one question. Planning asks why build this and how to organize the project. Analysis asks who uses it, what it does, and where and when it is used. Design asks how it will work. Implementation builds it, delivers it and keeps it running. Each phase produces deliverables that the next phase refines: the system request and project plan, then the system proposal, then the system specification, then the working system and support plan.

A **feasibility analysis** has three lenses. **Technical** feasibility asks whether it can be built or bought with the skills and technology available. **Economic** feasibility asks whether benefits justify costs, and uses measures such as payback period and **return on investment (ROI)**. **Organizational** feasibility asks whether the people affected will accept it. A **constraint** is a hard limit that holds unless formally changed (the 8-month ClassSpot deadline, the $310,000 one-time ceiling), while an **assumption** is treated as true for planning and could be wrong (the payment gateway's API is usable).

### Worked problem: payback and ROI

Suppose, as an illustrative assumption for practice, a phone check-in add-on costs $30,000 once and saves $2,000 per month in front-desk time. The payback period is cost divided by monthly net benefit: 30,000 / 2,000 = 15 months. Over 36 months the benefit is 36 x 2,000 = 72,000, so net benefit is 72,000 - 30,000 = 42,000 and ROI is 42,000 / 30,000 = 140 percent. Economic feasibility passes only if the assumed saving is believable, so the organizational question follows: will a high-turnover front desk actually use it?

**Check the habit.** A figure invented for practice must be labeled as an assumption, and the verdict must name the assumption it depends on.

## Weeks 4 and 5: methodologies, requirements and traceability

### Choosing a methodology

A **methodology** specifies the order of work, deliverables, techniques, roles and tools. Process-centered and data-centered methodologies build around the process model or the data model, while the object-oriented approach builds around objects that bundle both. Waterfall finishes each phase and gets approval before the next starts, which suits stable, well-understood needs with signed documents. Parallel and phased development split the system into parts. Prototyping and throwaway prototyping put something in front of users early. The **Agile Manifesto** values working software, collaboration and responding to change, and it is the root of Extreme Programming (XP) and Scrum. **Scrum** is a lightweight framework with three accountabilities (Product Owner, Scrum Master, developers), fixed-length sprints and self-managing teams. The Unified Process is use-case driven, architecture-centric and iterative. DevOps joins development and operations through automation.

The selection logic compares the situation to the method: how clear the requirements are, how risky the project is, how much schedule pressure there is, how big the team is, how available users are, and whether signed documents are required. For Pulse, the member booking experience has fuzzy requirements, ready users and a tight date, so an agile method fits. Billing and payment integration has understood rules, a fixed gateway contract and a need for documentation, so a specification-driven approach fits. The program as a whole is a hybrid, because different workstreams call for different methods.

### Requirements: three levels, two kinds

A **requirement** states what the system must do or what quality it must have, written so it can be checked. A business requirement says why the organization needs something. A **functional requirement** (FR) describes a process or information. A **non-functional requirement** (NFR) describes a quality such as performance, security, usability or reliability. The test for a good requirement is that someone could check it: "check-in is fast" cannot be tested, but "front-desk check-in completes in under 5 seconds per member during peak hours" can, and it is NFR-01 in the Pulse model. Requirements should also be singular. A statement that bundles purchase, renew, freeze and cancel into one row hides four behaviors, and splitting it makes each one traceable.

Sorting practice. "The system shall place a member on a waitlist when a class is full" is functional (FR-02). "Booking status at the front desk shall never lag the member's latest action by more than a few seconds" is non-functional. "Corporate needs cross-studio equipment visibility" is a business requirement, because it states a need and no system feature.

### Gathering techniques

There are five: document analysis, observation, questionnaires, interviews and **Joint Application Development (JAD)** sessions. Each has a strength and a risk. Interviews give depth on one role but invite loudest-voice bias if only managers are interviewed. JAD resolves conflicts between stakeholder groups live, and it degenerates without a neutral facilitator. Questionnaires reach many people cheaply, with self-selection risk, since the most frustrated respond first. Document analysis shows what current tools capture without waiting for anyone, but it shows designed-for workflow, not actual behavior. Observation shows the gap between stated and actual work, but it is time-limited, and the **Hawthorne effect** means people behave differently when watched. A sensible plan orders them: documents first, then interviews, then a JAD session to settle conflicts, then a questionnaire for breadth, then observation as ground truth.

Matching practice. "How widespread is waitlist frustration across about 9,000 members?" calls for a questionnaire, with a note about self-selection. "Do instructors and the front desk agree on how flexible booking should be?" calls for JAD. "What does the front desk really do when a booking does not appear?" calls for observation.

### Following requirements through

The requirements definition document lists requirements with identifiers, priorities and sources. Once the sponsor approves it, it is a **baseline**, and changes go through a formal change request. **Traceability** links a requirement forward to the use cases, models and tests that satisfy it and backward to the need that justifies it. A **traceability matrix** puts requirements in rows and use cases in columns. An empty row is a **gap**: nothing delivers that requirement. An empty column is an **orphan**: a use case nobody asked for, which is either missing a requirement or is gold plating. A requirement that applies to the whole system, such as NFR-02 about supporting a fifth studio, may correctly have no use case.

An **as-is** system is the current way of working and a **to-be** system is the future way. **Gap analysis** lists what must change and ties each change to a requirement. Analysis strategy ranges from business process automation (computerize what exists), to improvement (make it more efficient or effective), to reengineering (redesign from scratch). The **system request** opens the project and the **system proposal** closes analysis as a decision package.

## Weeks 5 and 6: choosing the diagram, use cases and class models

### Which diagram would you draw?

UML (the Unified Modeling Language) is a standard notation, and each diagram family answers a different question. The Week 5 to 8 set is structure (class diagram, plus the package diagram for layers) and behavior (use case, activity, sequence, state machine). Read the question and name the one thing it asks you to show.

{{svg: w09a-which-diagram.svg | A six-row decision chart pairing a question with the diagram that answers it and cue words: use-case diagram for who and what goal, class diagram for what exists and how linked, activity diagram for order of work, sequence diagram for messages between parties, state machine diagram for one object's conditions, package diagram for layers and dependencies | Six questions, six diagrams. Cue words help, but read the whole question before you decide.}}

Two pairs are confused most. Activity versus sequence: an activity diagram follows the work, including who does each step, while a sequence diagram follows the messages between named participants in one scenario. Class versus state machine: a class diagram can hold a `status` attribute, but only a state machine says which status may follow which and what event causes it. Practice the choice until it is automatic.

{{widget: which-diagram | Read a Pulse Fitness question and pick the diagram that answers it. Use the cue button, filter to tricky scenarios, and read why a tempting wrong diagram does not fit.}}

### Use-case diagrams

An **actor** is a role outside the system, played by a person or another system. A **use case** is a goal an actor can achieve, ending in a result of value. The **system boundary** box contains the use cases and leaves actors outside. The four relationships are association (actor to use case), generalization, include and extend. Keep the definitions exact: **include** is mandatory, reusable behavior of the base use case; **extend** is optional or conditional behavior added at an extension point. The test: can the base use case reach its goal without the other one? If not, it is include. If yes, and the other runs only under a condition, it is extend.

At Pulse, Book a Class includes Verify Active Membership, because every booking needs it and Schedule a Personal Training Session needs it too. Join Waitlist extends Book a Class at the extension point "class is full", because it happens only then. Neither relationship means "happens after". A member who books on Monday and checks in on Thursday has done two use cases linked by the Booking record, so there is no arrow between Book a Class and Check In at Front Desk. Neither is a way to chop a big use case into steps.

**Worked problem.** A student draws Check In at Front Desk as an extension of Book a Class "because it comes next". The answer is that this is wrong twice: sequence is not an extend relationship, and Book a Class reaches its goal without the check-in at all.

### Classes, attributes and relationships

An **object** is one particular thing, such as Tuesday's 6 pm cycling session at Riverside, and a **class** is the description shared by objects of one kind. An attribute is a named, typed fact. If a thing has its own attributes or relationships, it is a class, not an attribute: `instructor : String` on ClassSession hides an Instructor with certifications who teaches many sessions. Textual analysis reads use-case descriptions, with nouns suggesting classes and attributes and verbs suggesting operations. CRC cards (class, responsibility, collaborator) test the result by role play.

The canonical Pulse class model has 11 classes and 9 associations: Member, Membership, Studio, ClassSession, Booking, StaffMember (a superclass) with Instructor and PersonalTrainer, PersonalTrainingSession, Equipment and MaintenanceRecord.

**Reading multiplicity.** Multiplicity counts objects at the end where it is written, for one object at the other end. Member 1 to 0..* Booking says one member has zero or more bookings, and each booking belongs to exactly one member. If a student writes 1..* beside Booking on the ClassSession line, the diagram claims every class session must already have a booking, so a brand new session could never be created. The fix is 0..*.

**Choosing the symbol.** Use the lifetime test. In **aggregation** (hollow diamond at the whole) the part can exist without the whole, and in **composition** (filled diamond) it cannot. The Assignment 4 key models Studio to Equipment as aggregation, because equipment could be reassigned or sold while the studio record remains. The **is-a test** for generalization asks whether every instance of the subclass is, in every way that matters, an instance of the superclass: an Instructor is a StaffMember, but a MaintenanceRecord is not a kind of Equipment. A **derived attribute**, written with a leading slash, such as `/bookedCount`, can be computed and should not be stored in the analysis model.

Seven defects explain most errors: contradictory duplicate associations, backwards multiplicity, generalization used for has-a, the diamond on the wrong end, an attribute that is really a class, a missing association class and a redundant derived attribute. A **coverage check** compares the class diagram with the use cases in both directions: does every step have a home, and does every class earn its place?

## Week 7: reading behavior with activity, sequence and state machine diagrams

### Activity and sequence diagrams

An **activity diagram** shows actions connected by flows. A **decision** is a diamond with guarded exits, exactly one of which is taken, and a **merge** brings paths back together without waiting. A **fork** starts parallel flows and a **join** waits until every incoming flow has arrived. A **swimlane** groups actions by who performs them. Guards on a decision must be exclusive and cover every case.

A **sequence diagram** shows messages between participants over time for one scenario. A **lifeline** is the dashed line under a participant, a **message** is an arrow (synchronous calls have a filled head, replies are dashed), and an **activation bar** shows when a participant is executing. Combined fragments such as alt, opt and loop mark conditional or repeated messages. In the Book a Class scenario, the booking service asks ClassSession whether it has space, and the alt fragment covers seats available versus class full. Each message should correspond to an operation on the receiving class, which is the balancing check that ties the sequence diagram to the class diagram.

The same use case yields three artifacts: the description, the activity diagram and the sequence diagram. Review them for consistency. If a requirement changes, every artifact that mentions it changes together.

### State machines and the Booking machine

A **state machine** describes one object's life: states, transitions, events, guards and effects. A transition label reads `event [guard] / effect`. **Entry**, **do** and **exit** activities run on arrival, during and on leaving a state. A **deferred event** is held in the event pool until a state that can handle it, and an **internal transition** runs an effect without leaving the state, so no exit or entry runs. For guards, exclusivity is the rule: two transitions from the same state on the same event must have guards that cannot both be true.

The canonical Booking machine has seven states (Requested is initial, then Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow) and eight transitions:

| From | Event | Guard | To |
|---|---|---|---|
| Requested | capacityChecked | seats available | Confirmed |
| Requested | capacityChecked | class full | Waitlisted |
| Waitlisted | spotOpened | next in line | Confirmed |
| Waitlisted | memberCancels | none | Cancelled |
| Confirmed | memberCancels | before class start | Cancelled |
| Confirmed | checkIn | on class day, before class end | CheckedIn |
| Confirmed | classEnds | never checked in | NoShow |
| CheckedIn | classEnds | none | Completed |

{{svg: w09a-booking-grid.svg | A grid of seven states against five events with seven filled cells holding eight transitions and 28 empty cells | The Booking machine as a grid. Seven of the 35 state and event pairs have a transition, and Requested has two on one event.}}

**Counting pairs.** With 7 states and 5 events (capacityChecked, spotOpened, memberCancels, checkIn, classEnds) there are 35 state and event pairs. Seven pairs have a transition (Requested on capacityChecked carries two, with exclusive guards), so 35 - 7 = 28 pairs have none. An event with no transition in that state is discarded, and the state is unchanged. That is why a member who tries to cancel after class start changes nothing: the guard [before class start] is false.

**Gaps you can find.** Completed, Cancelled and NoShow have no outgoing transitions, which is right for ending states. The guard [never checked in] on the NoShow arrow only restates what being in Confirmed means, so it is redundant but harmless. Two empty pairs deserve a question for the sponsor, not a guess: a Waitlisted booking when the class ends (nothing moves it out of Waitlisted), and a member cancelling while still Requested. The case materials do not say what should happen, and an analyst raises the gap instead of inventing a rule.

**Alternate flows and transitions.** A flow becomes a transition only if it changes the state of an object that has a machine. A refused booking because the membership is not active creates no Booking, so no Booking transition results. A blocked check-in leaves the booking Confirmed.

## Week 8: verification, layers, coupling, cohesion and strategy

### Verify, factor and layer

Before design starts, verify the models. **Fidelity** means the use case, activity, sequence and class models describe the same requirements without contradiction. **Balancing** means they stay in step, for example every message has an operation. **Factoring** lifts shared structure into one place: StaffMember holds what Instructor and PersonalTrainer share. A **partition** groups related classes. **Layers** separate concerns: foundation, problem domain, data management, human-computer interaction and physical architecture. The dependency rule is that the problem domain does not depend on screens, storage or gateways. Domain classes such as Booking stay in the problem domain, repositories go to data management, screens go to human-computer interaction, and NotificationGateway goes to physical architecture.

### Coupling, cohesion and connascence

**Coupling** is how strongly a module depends on others. Interaction coupling runs from content (reaching into another module's internals, the worst) through common, control and stamp, to data (passing only the values needed, the best). **Cohesion** is how closely the parts of one module belong together, at the levels of method, class and generalization. The goal is low coupling between modules and high cohesion inside each. The exact lists of kinds and their names differ between sources, so check your edition of DWT (the course textbook by Dennis, Wixom and Tegarden) when an exam asks for a specific list.

**Connascence** generalizes both ideas: two components are connascent if a change to one requires a change to the other to preserve correctness. It is described by strength, locality and degree. Stronger forms across larger distances are worse, and you improve a design by weakening the form, shrinking the distance or reducing the number of components involved. Converting "status code 3" into a named value `Waitlisted` turns connascence of meaning into connascence of name. Verify against DWT: sources order the middle connascence forms slightly differently, so learn the principle, strength and distance, before you memorize an ordering.

### Worked problem: instability

Instability is I = Ce / (Ca + Ce). Suppose a WaitlistService depends on 2 modules and 3 modules depend on it. Then Ce = 2 and Ca = 3, so I = 2 / (3 + 2) = 0.40. A module with Ce = 0 has I = 0 (stable, hard to change because many modules would feel it), and a module with Ca = 0 has I = 1 (unstable, easy to change). The warning sign is a dependency that points from a stable module toward an unstable one. A value of 1.00 is not a defect, because screens and reports naturally sit there.

### Worked problem: a cohesion score

Count pairs of methods in a class that share an attribute (Q) and pairs that share none (P), and compute LCOM = max(0, P - Q). Take a hypothetical class with `confirm()` using status and seatsLeft, `waitlist()` using status and waitlistPosition, and `printReceipt()` using printerName. There are three pairs. Confirm and waitlist share status, so Q = 1. The other two pairs share nothing, so P = 2. LCOM = max(0, 2 - 1) = 1. The score flags a suspect: printing a receipt does not belong with booking status.

### Design strategy

The three pure options are custom development, packaged software and outsourcing, and a hybrid mixes them. Compare them on control and fit, time to value, total cost of ownership, integration, risk, skills and lock-in. The sound order is **screens before scores**: apply hard constraints first (the deadline, the one-time ceiling, the scope), because failing a hard constraint removes an option however well it scores. Then score the survivors with a weighted matrix, run a sensitivity check, and write down what no matrix holds.

**Worked problem.** In the Lecture 8B illustrative matrix, the packaged option sums to 135 and the hybrid to 130, out of a total weight of 39, giving 135 / 39 = 3.46 and 130 / 39 = 3.33. On scores alone the package wins. But in that lecture's screens the package fails the scope screen, because it has no equipment tracking, and the custom and outsourced options fail the deadline and budget screens. Only the hybrid passes all three, so the hybrid goes forward. The lesson is that a matrix summarizes judgment and does not replace the screens.

## Pulse Fitness worked example

Renee Okafor, the Pulse Fitness owner, writes: "Our Elite members pay for priority on the waitlist. Show me it is in the plan." One promise, followed through each tool, is the best review problem there is, because every step uses a different week.

| Tool | Question asked | What you find |
|---|---|---|
| Case packet and business need | Is the promise real? | Yes: the packet defines Elite as any class plus priority waitlist plus a larger personal training discount |
| Requirements | Which requirement carries it? | FR-02 places a member on a waitlist and FR-03 auto-promotes the next waitlisted member, but neither mentions priority |
| Traceability matrix | Is the chain complete? | Waitlist use cases trace to FR-02 and FR-03, but no requirement states the priority rule: a gap |
| Use-case model | Where does it happen? | Join Waitlist extends Book a Class at "class is full" |
| Class model | Where does the data live? | Membership holds the tier as an attribute, and Booking holds its status; tier is not a state |
| State machine | How does it fire? | Waitlisted to Confirmed on spotOpened with the guard [next in line]; that guard is the only place the rule can live |
| Sequence and balancing | Which operation decides? | The waitlist promotion message needs an operation that orders the queue by tier |
| Layers | Which layer owns it? | The problem domain, not a screen or a database query |
| Strategy | Can a package do it? | A fit-gap question to ask every vendor in the demo |

The honest conclusion has two parts. The promise is feasible, because the model has a place for it (the tier attribute and the [next in line] guard). But the written requirement is missing and the rule is not defined: how a Premium member who joined the waitlist earlier ranks against an Elite member who joined later is not stated in the case packet or the Assignment 2 table. An analyst does not invent the answer. The gap goes to the sponsor as a question, and when the answer arrives it becomes a new requirement, a change to the [next in line] guard text and a test. Notice also what stays unchanged: the Booking machine keeps its seven states and eight transitions, because priority changes who is next in line, not which states exist.

## Common mistakes

- Reviewing by memorizing definitions without practicing the choice of tool. The exam gives you a situation, so practice naming the question first and the diagram or measure second.
- Using include or extend to mean "happens after", or treating an alternate flow as automatically a state transition. Both need the exact test: is it shared mandatory behavior, is it conditional, and does it change an object's state?
- Reading multiplicity backwards, or putting the diamond at the part. Say the line aloud from each end before you commit.
- Treating a metric as a grade: instability 1.00 is not bad, and a low LCOM does not prove a class is well named. Look for dependencies pointing the wrong way and for strong connascence stretched over long distances.
- Picking the highest matrix score without applying the hard constraints first, or presenting a practice number as a fact instead of labeling it as an assumption.

## Check yourself

{{check
q: A scenario asks which messages the check-in console, the booking service and the Booking object exchange when a member is checked in. Which diagram answers it?
a: Activity diagram
a: Sequence diagram | correct
a: Class diagram
a: Package diagram
why: Messages between named participants in time order for one scenario is a sequence diagram. An activity diagram follows the work, not the messages.
}}

{{check
q: The Booking machine has 7 states and 5 events. Seven state and event pairs have a transition. How many pairs have none?
a: 21
a: 28 | correct
a: 35
a: 8
why: There are 7 x 5 = 35 pairs and 7 of them have a transition, so 35 - 7 = 28 do not. Requested on capacityChecked holds two transitions in one pair.
}}

{{check
q: A traceability matrix has a use case column with no marks at all, and the case packet puts reporting in scope. What is the best reading?
a: A gap: a requirement is undelivered
a: An orphan: the use case lacks a requirement, so check for a missing requirement before deleting it | correct
a: A normal cross-cutting non-functional requirement
a: Proof that the use case is gold plating and must be dropped
why: An empty column is an orphan. Because reporting is in scope, the likelier fix is a missing requirement, not removal.
}}

{{check
q: A module has Ce = 1 and Ca = 3. What is its instability?
a: 0.25 | correct
a: 0.33
a: 0.75
a: 1.00
why: I = Ce / (Ca + Ce) = 1 / (3 + 1) = 0.25. It is fairly stable because three modules depend on it.
}}

{{check
q: Which statement is correct about screens and the weighted matrix?
a: Score every option first, then check whether the winner meets the deadline
a: The highest weighted score always wins
a: Apply hard constraints first, then score the options that survive | correct
a: A matrix removes the need for judgment about risk
why: A hard constraint removes an option however well it scores. The matrix then ranks survivors, and a sensitivity check tests whether the ranking is fragile.
}}

## In-class activity

**Team size:** 3 or 4 students. **Time:** 30 minutes.

**Steps:**

1. (5 min) Set the widget to the tricky scenarios. Each person works through the first six alone and writes down their picks without talking.
2. (8 min) Compare answers. For every disagreement, find the cue words in the scenario and agree on one sentence explaining why the diagram fits and which other diagram is tempting.
3. (10 min) Write one new exam-style question about your team's weakest topic from Weeks 1 to 8, using a Pulse Fitness fact from the case packet, with a model answer and a calculation if the topic allows one.
4. (5 min) Swap your question with another team, answer theirs, and mark the answer against its model.
5. (2 min) Write the three topics your team will restudy before the exam.

**Deliverable:** one page with six diagram choices and reasons, the exam-style question and model answer, and the restudy list.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Diagram choices, reasons and the model answer are correct, and any calculation is shown and checked | 10 |
| Pulse Fitness fit | The question uses real case packet facts, labels assumptions and does not invent numbers or rules | 8 |
| Clarity | One page, plain English, reasons in a sentence each, and a specific restudy list | 7 |

## Summary

The first eight weeks make one chain: decide whether the project is worth doing, find out what the system must do, describe it with the right diagram, verify the description and choose how to get it built. The exam skill is recognizing which question you were asked. Use a systems view for boundaries, the SDLC and feasibility for planning, the requirement types, techniques and traceability for requirements, and the six-diagram choice for models. Read multiplicity from both ends, apply the exact include and extend tests, count state and event pairs, and make sure guards from one state and event are exclusive. Calculate instability and a cohesion score from the formulas, and apply hard constraints before a weighted matrix. Where the case materials are silent, raise the gap instead of inventing a rule.

## What's next

Lecture 9B is the midterm exam session. It has no lecture video: it is an exam information page with the format, the allowed materials and the link to the exam. Read it before you start, and use the practice questions you wrote in the activity to guide your last review. The lecture after the exam, Lecture 10A, moves into class and method design.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*: the course textbook; see it for the exact lists of coupling and cohesion kinds and for connascence.
- Tornatzky and Fleischer (1990), *The Processes of Technological Innovation*: the technology, organization and environment contexts.
- Gartner Hype Cycle: the five phases of expectations for a new technology.
- The Agile Manifesto (2001): the four values and twelve principles behind Scrum and Extreme Programming.
- The lecture pages for Weeks 1 to 8 and the case packet: the source for every Pulse Fitness fact used here.
