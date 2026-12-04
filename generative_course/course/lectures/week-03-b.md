---
week: 3
lecture: b
title: Introduction to systems analysis and design: the SDLC and analyst roles
status: deck-based
minutes: 60
objectives: CO-1, CO-2
---

## Overview

A systems development life cycle (SDLC) is the path an organization follows to turn a business need into a working information system that people actually use. It has four phases, planning, analysis, design and implementation, and each phase answers a different question and leaves behind a named deliverable. The phases are not sealed rooms: each one refines the decisions of the phase before it, and discoveries sometimes send work backward. Five analyst roles share the effort: the business analyst, the systems analyst, the infrastructure analyst, the change management analyst and the project manager. Behind every role sits the same test of success, which is value for the organization rather than a system admired for its own sake. This lecture builds the map that the rest of the course fills in, using the Pulse Fitness Booking and Membership System (PBMS) project as the running example. Lecture 3A covers the planning phase in depth, and Lecture 4A shows how different methodologies arrange these same four phases.

## Why it matters

Every task a systems analyst performs sits somewhere on this map. When a sponsor asks "where are we?", the honest answer names a phase, a step and a deliverable that exists or does not yet exist. When a team argues about whether to choose a vendor product now or keep interviewing users, the argument is really about which phase the project is in. Knowing the phases also tells you what to produce next, who needs to review it and which decisions are premature. And knowing that the goal is value, not an impressive system, keeps a team from polishing features that no stakeholder will ever miss.

## Learning objectives

- Name the four SDLC phases in order, state the question each answers and name its main deliverable. (CO-1)
- Place a described Pulse Fitness activity in the correct phase and step, including the steps inside each phase. (CO-1)
- Explain gradual refinement by showing how one requirement grows more detailed from phase to phase, and identify when work legitimately returns to an earlier phase. (CO-1)
- Match the five analyst roles to their responsibilities, and say which roles lead in which phase of a project. (CO-1)
- Explain why an analyst's success is judged by value to the organization, and express the value of PBMS as measurable outcomes. (CO-2)

## Key terms

- **SDLC**: the process of working out how an information system can support business needs, designing it, building it and delivering it to users.
- **Phase**: one of the four major stages of the SDLC (planning, analysis, design, implementation), each answering a different question.
- **Step**: a smaller unit of work inside a phase, carried out with techniques that produce deliverables.
- **Deliverable**: a tangible output of a step or phase, such as a plan, a model, a specification or working software, that others can review.
- **Gradual refinement**: the way each phase takes the previous phase's decisions and makes them more detailed and more precise.
- **Systems analyst**: the person who studies a business situation, finds opportunities for improvement and designs an information system to capture them.
- **Business value**: the benefit an organization gains from a system, usually higher profit in a company and a different measure, such as mission impact or service quality, in a government or nonprofit body.
- **Project plan**: the planning deliverable that sets out the workplan, staffing, schedule and controls for building the system.
- **System proposal**: the analysis deliverable that summarizes requirements, business models and a revised feasibility view so decision makers can continue or stop the project.
- **System specification**: the design deliverable, a package of architecture, interface, data and program designs handed to the people who will build the system.
- **Support plan**: the implementation-phase plan for how the system will be supported and maintained after it goes live.
- **Change management**: the work of preparing people for a new system through training, documentation and strategies for resistance.

## What the SDLC is, and what an analyst is for

The SDLC is a process, not a product. It describes how an organization works out how information technology can serve a business need, designs a system, builds or buys it, and puts it in front of the people who will use it. The reason it exists is practical: systems cost real money, involve many people with competing interests, and are painful to change once they are running. A shared process lets everyone know what has been decided, what is still open and who must approve the next move.

The key person in that process is the **systems analyst**. An analyst studies how the business operates now, spots places where a system could help, and then shapes a system that realizes the improvement. Notice what that sentence leaves out. It does not say the analyst writes the software, and it does not say the analyst is judged by how clever the technology is.

### The goal is value, not a wonderful system

The analyst's goal is **value for the organization**. For most companies that ultimately means higher profit, reached through more revenue, lower cost or lower risk. Government agencies and nonprofits measure value differently: reaching more people, meeting a service level, or advancing a mission within a fixed budget. Whatever the measure, the system is a means.

Consider two possible outcomes for Pulse Fitness. In the first, the team ships a beautiful booking app with animated transitions, but the front-desk associates, many of them part-time students, cannot check a member in quickly on a Saturday morning, and the ClassSpot cutoff date has already passed. In the second, the team delivers a plainer system on time, with a real waitlist and a check-in screen that a new hire learns in one shift. The first is the more impressive piece of engineering. The second creates the value: fewer double-bookings, a path toward the case's target of under 40 booking complaints a month, and a booking system that exists on the day ClassSpot's small-business tier ends.

A useful habit is to ask of every proposed feature, "Who is better off, by how much, and how would we know?" If nobody can answer, the feature is a candidate to cut. Value should be stated as a measurable outcome wherever possible, such as the complaint count, the no-show rate or the hours the desk spends re-entering data.

### Why a process saves value

The reason to move through phases in order is the cost of late discovery. Suppose nobody has defined how Elite members get priority on a waitlist. Found during analysis, the gap costs a sentence in a requirement and a conversation with a studio manager. Found during design, it means changing a data layout and redrawing a screen. Found during construction, code and tests must be rewritten. Found after launch, the team is patching a live system while a busy desk and unhappy members look on. Exact costs vary by project, so treat this as a direction rather than a measurement: the later a mistake surfaces, the more of the system stands on top of it.

## The four phases at a glance

The SDLC has four phases, and each can be remembered by the question it answers.

| Phase | Question | Main deliverable | Pulse Fitness example |
|---|---|---|---|
| Planning | Why should we build this, and how will we go about it? | Project plan | A workplan built around the ClassSpot sunset and the one-time budget ceiling |
| Analysis | Who will use it, what will it do, and where and when will it be used? | System proposal | Requirements and models for booking, waitlists, check-in and equipment |
| Design | How exactly will it work? | System specification | The chosen approach, architecture, screens, data layouts and program designs |
| Implementation | How do we build it, deliver it and keep it running? | A working system and a support plan | Tested software installed studio by studio, with training |

{{svg: w03b-sdlc-phases.svg | Four phase boxes labelled Planning, Analysis, Design and Implementation, each with its steps and its deliverable, a long arrow for gradual refinement and a return arrow from Implementation to Planning | The four SDLC phases with their steps and deliverables. The return arrow shows that a system's life continues after launch and feeds the next round.}}

A warning about vocabulary: analysis says what, and design says how. "A member can join the waitlist for a full class" is a statement of need that a studio manager can read and confirm, so it belongs in analysis. "The booking record has a waitlist position field, and a program promotes the next member on each cancellation" is a statement of mechanism that an engineer checks, so it belongs in design. Same idea, different level and different reader.

Each phase is made of **steps**. Each step relies on techniques, such as interviewing, modeling or prototyping, and each technique produces deliverables. That hierarchy matters when you are lost: if you cannot say which step you are in, you cannot say what you should be producing.

Deliverables are also natural meeting points. A project plan, a system proposal and a system specification are the documents a sponsor and steering group can read, challenge and approve. Without them, "progress" is a feeling instead of a fact.

## Planning and analysis, step by step

### Planning: why, and how

Planning is where the organization settles the reason for building a system at all, and the approach the team will take. It has two steps.

- **Project initiation.** Someone identifies the business value a system could create. The team requests a feasibility analysis and the project is approved or declined. Lecture 3A covers initiation, feasibility and the business case in depth.
- **Project management.** Once the project is approved, the project manager creates the workplan, staffs the project and puts supporting tools and controls in place. The deliverable is the **project plan**.

For PBMS, initiation is the story you already know: Renee Okafor sponsors the project, ClassSpot is ending its small-business tier in 8 months, and three disconnected tools are failing the business. Project management turns that into months, milestones, a $310,000 one-time ceiling and a named lead.

### Analysis: who, what, where and when

Analysis is about the business need, not the technology. It identifies the users, the functions the system must perform, and the places and times of use. The word "how" does not belong yet. The phase has three steps.

- **Analysis strategy.** The team plans how the analysis itself will proceed. A central question is how the current situation, called the **as-is** system, compares with the situation the new system should create, the **to-be** system. For Pulse the as-is system is ClassSpot, FitBill and the paper equipment binder. The to-be system is one integrated platform.
- **Requirements gathering.** The team elicits what stakeholders need, forms a concept of the new system and builds business analysis models that describe how the business will run if the system exists. This course models functionality with use cases, structure with a class diagram and behavior with activity, sequence and state machine diagrams. Lecture 4B covers the gathering techniques.
- **System proposal.** The findings are packaged and taken to the sponsor and the other senior people with authority, and they choose whether the project goes on. The proposal is a go or no-go moment and normally includes a revised view of feasibility, now informed by real detail.

A frequent analyst error is to drift into "how" too early, for example arguing about databases while requirements are still unclear. Analysis deliberately postpones those choices to design.

## Design and implementation, step by step

### Design: how it will work

Design settles the way the system will work: the hardware, software and network it runs on, the screens, forms and reports people see, and the databases and files behind them. It has four steps.

1. **Design strategy.** The team decides whether to develop the system in-house, outsource development to another company, or buy an existing packaged product. For PBMS the case packet leaves this open on purpose; the build, buy or outsource decision is scheduled for around month 4.
2. **Architecture design and interface design.** The architecture describes the hardware, software and network infrastructure: what runs where and how the pieces connect. Interface design describes how users move through the system and what the screens, forms and reports look like.
3. **Database and file specifications.** The team defines exactly what data is stored, in what structure and where, including files that will be loaded from old systems.
4. **Program design.** The team defines the programs or modules to be written and what each one must do, in enough detail that programmers can work from it. Some summaries describe this step as choosing programming languages. Language choice is a design decision, but it belongs mainly to the strategy and architecture steps; program design is about the pieces of software and their behavior.

Together these form the **system specification**, the blueprint handed to the people who will construct the system.

### Implementation: build, deliver, keep running

In implementation the system is actually built, or purchased and configured. This phase draws the most attention, since on most projects it consumes the largest share of calendar time and money. The case packet's indicative cost table supports that: grouping its lines by my own reading, the core build or license, data migration, front-desk hardware, testing and training come to $233,000 of the $310,000 total, about three-quarters, while analysis and design effort is $55,000 and project management with contingency is $22,000. That grouping is a teaching illustration, not a rule.

The phase has three steps.

- **Construction.** The system is built and tested to confirm that it performs as designed.
- **Installation.** The organization moves from the old system to the new one. This includes a **conversion plan**, a change management plan and a training plan. People sometimes summarize installation as "turn off the old, turn on the new." For Pulse that is exactly what the case forbids: members must not lose reservations, so the conversion has to be phased by studio or run in parallel.
- **Support plan.** The team defines who will keep the system running and improving after launch, including how problems are reported, how change requests are collected and how the team reviews the system after launch.

## Gradual refinement: ideas get sharper, and sometimes go back

The SDLC is a process of **gradual refinement**. At the start, the idea of the system is broad and fuzzy. Each phase narrows and sharpens it: planning says why the system is worth doing, analysis says precisely what it must do, design says exactly how, and implementation turns the specification into something real. Think of an architect's journey from a napkin sketch to floor plans to construction drawings to a building. No one pours concrete from the sketch.

Here is one Pulse Fitness need traced through all four phases.

| Phase | The waitlist idea at that level of detail |
|---|---|
| Planning | Members double-book and popular classes overfill; there are about 150 booking complaints a month and the target is under 40. |
| Analysis | When a class is full, a member can join an ordered waitlist, and when a seat opens the next member is offered it. A booking can be in a Waitlisted state. |
| Design | A booking record holds a status and a waitlist position; a program promotes the next member in line whenever a cancellation occurs; a screen offers a join-waitlist button. |
| Implementation | The program is built and tested, desk staff are trained, and the support plan says who watches the no-show rate. |

Refinement also gives you a habit worth building: trace any piece of the system up and down the chain. A join-waitlist button on a design sketch traces to the requirement that a member can join an ordered waitlist, and that requirement traces to the value target of fewer double-bookings and complaints. A screen that traces to no requirement may be something nobody needs, and a requirement that traces to no value deserves the question of why it is on the list.

A second Pulse need follows the same ladder. Equipment tracking starts as a vision (corporate cannot see which of the roughly 35 major items at each studio are broken or under warranty), becomes a requirement (record each item's condition and maintenance history, visible company-wide, using the equipment and maintenance record classes), becomes a design (two tables, a tablet form for the gym floor and a downtime report), and becomes real as migrated binder entries, trained coordinators and a named owner for correcting bad data. The case says coordinators want less paperwork, which makes that a test for every field on the form.

{{widget: sdlc-cycle | Step through the four Pulse Fitness phases, switch between deliverables and analyst roles, follow one work item as it gets more detailed, and try a what-if to see work flow backward}}

Refinement is gradual, not strictly one-way. Real projects loop. If design uncovers a missing requirement, work returns to analysis. If the sponsor trims scope when reading the system proposal, the project plan changes. After launch, support requests start a new round, which is why the model is called a life cycle. Going back is a normal part of learning more, not a sign that someone failed.

The four phases are also not a single recipe. A methodology is a formalized approach to carrying out the SDLC, and different methodologies arrange the same kinds of work in different orders and sizes: some run each phase once in sequence, others repeat all four in short rounds. Lecture 4A compares them. What does not change is that someone must still plan, analyze, design and implement.

## Analyst roles and skills

A project team needs more than one kind of analyst. Five roles appear in most descriptions of the SDLC.

| Role | Focus | Pulse Fitness illustration |
|---|---|---|
| Business analyst | The business issues: the value the system will create and how processes could improve | Works out how fewer no-shows turn into retained members and revenue |
| Systems analyst | The information system issues: how the system can improve the business, designing new processes with the business analyst and the new system, and keeping standards | Models booking, waitlist and check-in, and designs how they work in PBMS |
| Infrastructure analyst | How the system fits the organization's technical infrastructure: hardware, software, networks and databases | Judges whether studio Wi-Fi and the payment gateway link can carry a business-critical system |
| Change management analyst | The people and management issues around installation: documentation, support, training and overcoming resistance | Plans how instructors who like ClassSpot and high-turnover desk staff learn the new system |
| Project manager | Finishing on time and within budget while delivering the benefits the sponsor intended, by managing the team, plans, resources and outside contact | Holds the month 8 deadline and the $310,000 ceiling |

On small projects one person often wears several of these hats. In the course assignments you act as the systems analyst and project lead for Pulse Fitness, but the other roles still describe work that must be done.

{{svg: w03b-roles-by-phase.svg | A matrix of five analyst roles against four SDLC phases showing where each role leads, supports or has a light involvement | Where each role typically leads. This is a teaching judgment for a typical project, not a standard, and real projects vary.}}

The shape of the matrix tells a story. The business analyst leads early, when value is being defined. The systems analyst leads in the middle, when requirements become design. The infrastructure and change management analysts lead later, when the system meets hardware and people. The project manager leads at the start and end and supports throughout.

### Skills

The Dennis, Wixom and Tegarden (DWT) textbook groups analyst skills into six families: technical, business, analytical, interpersonal, management and ethical. Technical skill is understanding the technology. Business skill is understanding how the organization works. Analytical skill is solving problems and finding opportunities. Interpersonal skill is communicating, listening and working with people. Management skill is leading a team and handling resources and risk. Ethical skill is dealing honestly and fairly with colleagues and handling confidential information responsibly.

{{svg: w03b-role-skills.svg | A matrix of five analyst roles against six skill families marking each as core or useful | Which skills each role leans on most. The ratings are a teaching judgment; ethical skill is core for every role.}}

Notice how many roles rely on interpersonal skill. Systems fail more often from misunderstood people than from misunderstood technology, which is why the course keeps returning to stakeholders.

## Pulse Fitness worked example

This walkthrough follows the PBMS project through the four phases, using the indicative timeline in the case packet and showing the steps, the deliverables and the lead roles.

| Phase (case window) | Steps in action | Deliverable | Lead roles |
|---|---|---|---|
| Planning (months 1 to 2) | Initiation: Renee Okafor's problem statement and feasibility; management: a workplan with the month 8 sunset as a fixed milestone | Project plan | Project manager, business analyst |
| Analysis (months 2 to 4) | Strategy: compare ClassSpot, FitBill and the binder with a single integrated system; gather requirements from managers, desk staff, instructors and coordinators; assemble the proposal | System proposal | Business analyst, systems analyst |
| Design (months 4 to 6) | Strategy: build, buy or outsource, decided in month 4; architecture and interface; booking and equipment data; program designs for waitlist promotion and check-in | System specification | Systems analyst, infrastructure analyst |
| Implementation (months 5 to 8) | Construction and testing; installation studio by studio with training and a conversion plan; a support plan that includes how Northside is added | Working system and support plan | Infrastructure analyst, change management analyst, project manager |

Notice the overlaps. The case packet itself lets requirements run into month 3, analysis models into month 4, design into month 6 and construction start in month 5. Phases are mostly sequential in emphasis but never perfectly separated, which is gradual refinement in practice.

Now test the project with the value question. Value for Pulse Fitness is a booking system live at all four studios before the sunset, complaints heading from about 150 a month toward under 40, a no-show rate moving from about 12 percent toward the 6 to 8 percent range the case describes, and less duplicated typing at the desk. If a proposed screen or report moves none of those, it needs a reason to exist.

Finally, show a legitimate loop. During design the team starts laying out booking data and learns that Elite members get priority on the waitlist. No requirement mentioned it. The team does not quietly invent a rule in code. It returns to analysis, adds the requirement, updates the booking model, and then resumes design. The project plan notes the small slip.

## Common mistakes

- **Treating the phases as a strict one-way conveyor.** Refinement means detail grows, but discoveries can send work back, and a launched system returns to planning when a new need appears.
- **Equating the SDLC with one methodology.** The four phases appear in every approach; methodologies differ in how they order, size and repeat them. Lecture 4A covers that.
- **Judging success by how impressive the system is.** The analyst's goal is value to the organization, shown through measurable outcomes.
- **Putting work in the wrong phase.** Choosing a database product during analysis, deciding build versus buy before requirements are known, or treating implementation as coding only and forgetting installation, training and the support plan.
- **Assuming one person equals one role.** Roles describe work, not job titles, and skipping change management until the end is how good systems get ignored.

## Check yourself

{{check
q: In the Pulse Fitness project, the team compares ClassSpot, FitBill and the paper binder with the single system the owner wants. Which phase and step is this?
a: Planning, project management
a: Analysis, analysis strategy | correct
a: Design, design strategy
a: Implementation, installation
why: Studying the as-is situation against the to-be system is part of the analysis strategy step, which guides how the analysis will proceed.
}}

{{check
q: A team debates whether to build PBMS in-house, buy a packaged product or hire an outside firm. Which step is this?
a: Design strategy | correct
a: Requirements gathering
a: Support plan
a: Project initiation
why: Choosing among building, buying and outsourcing is the design strategy step, which opens the design phase.
}}

{{check
q: Which statement best matches the analyst's primary goal?
a: Build the most technically advanced system the budget allows
a: Create value for the organization, measured by outcomes such as fewer complaints and a lower no-show rate | correct
a: Finish every deliverable even if no stakeholder will use it
why: Value for the organization is the test. Advanced technology and finished documents matter only when they serve that value.
}}

{{check
q: While designing the booking data, the team discovers a waitlist priority rule that no requirement mentions. What is the sound response?
a: Code the rule quietly and move on
a: Return to analysis, record the requirement, update the models and then resume design | correct
a: Cancel the project and restart planning
a: Wait until the support plan to handle it
why: Gradual refinement allows work to go back when new information appears. The requirement belongs in the analysis models before design continues.
}}

{{check
q: Front-desk associates turn over often, and instructors are attached to ClassSpot. Which role carries most of the responsibility for training and overcoming resistance?
a: Infrastructure analyst
a: Business analyst
a: Change management analyst | correct
a: Systems analyst
why: The change management analyst focuses on the people issues around installation: documentation, training and strategies for resistance.
}}

## In-class activity

**Team size:** 3 to 4 students. **Duration:** 30 minutes.

Scenario: Renee Okafor asks whether members could check in by showing a code on their phone to a tablet at the desk. Treat this as a small new system request for Pulse Fitness and walk it through the SDLC.

**Steps**

1. (5 min) State the value. Who is better off, by how much and how would you measure it? Use case-packet numbers such as the roughly 180 weekday check-ins per studio where they help, and label any assumption as an assumption.
2. (10 min) Build a four-row table: phase, the key step you would perform, the deliverable's name, and one sentence of what that deliverable would contain for this request.
3. (7 min) Assign roles. For each phase, name the lead role from the five and give one risk that role is responsible for watching.
4. (5 min) Trace refinement. Write the request at four levels of detail, one per phase, then invent one surprise that would send the team back and name the phase it returns to.
5. (3 min) Swap with another team and give one improvement.

**Deliverable:** one page or slide containing the value statement, the four-row table, the role assignments and the refinement trace with a named loop.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Phases, steps, deliverables and roles are correct, and the loop returns to a sensible earlier phase | 10 |
| Pulse Fitness fit | Value and details use real case facts and flag assumptions | 8 |
| Clarity | The page is readable by another team in under two minutes | 7 |

## Summary

The SDLC is the process of working out how an information system can support business needs, designing it, building it and delivering it. Its four phases answer four questions: why and how for planning, who, what, where and when for analysis, how it will work for design, and build, deliver and support for implementation. Each phase has steps and produces a deliverable: the project plan, the system proposal, the system specification, and a working system with a support plan. Refinement is gradual, so detail grows phase by phase, and loops back to earlier work are normal. Five roles share the effort, and the analyst's goal throughout is value for the organization, not a wonderful system.

## What's next

Lecture 4A, systems development methodologies, shows how organizations arrange these same four phases in different ways: process-centered, data-centered and object-oriented families, predictive approaches that run the phases in sequence and adaptive approaches that repeat them in short rounds. Lecture 4B then goes deep on the requirements step of analysis. Before then, revisit Lecture 3A on planning, project initiation and feasibility, since those feed everything on this map.

## Sources & further reading

- Dennis, Wixom and Tegarden, *Systems Analysis and Design: An Object-Oriented Approach with UML*: the chapters assigned this week cover the SDLC phases, their steps and deliverables, and the roles and skills of analysts.
- IST 420 Pulse Fitness case packet: the source of every Pulse Fitness number in this lecture, including the timeline windows and the indicative cost table.
