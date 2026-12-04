---
week: 4
lecture: a
title: Systems development methodologies
status: deck-based
minutes: 60
objectives: CO-1
---

## Overview

A systems development methodology is a formalized approach to carrying out the four phases of the systems development life cycle (SDLC): the same planning, analysis, design and implementation work, arranged in a particular order, size and rhythm. Methodologies differ along two separate lines. One is how they break the problem into parts, either around processes, around data, or around objects that hold both. The other is how they arrange the work in time, either as a sequence of phases done once, as versions delivered one after another, or as short cycles that repeat every phase. This lecture walks through the main families: structured methods such as waterfall and parallel development, rapid application development (RAD) with its phased and prototyping variants, object-oriented analysis and design, agile methods including Extreme Programming (XP), Scrum and DevOps, custom methodologies, and the Unified Process (UP). No family is best everywhere, so the lecture ends with the criteria an analyst uses to choose, and an interactive picker lets you test those criteria on Pulse Fitness situations. The running case is the Pulse Fitness Booking and Membership System (PBMS), where a fixed ClassSpot cut-off, partly known booking rules and a capped budget make the choice real.

## Why it matters

Early in a project, a systems analyst has to say how the team will work, and that answer shapes everything the sponsor sees: when the first screen appears, when requirements are frozen, how a change request is handled, and how many documents must be approved. A wrong choice is expensive in a specific way. Pick a rigid sequence for a project whose requirements are still fuzzy and you discover the gaps after the money is spent. Pick a loose, iterative style for a project with a signed contract and fixed deliverables and you may never satisfy the people who approve payment. Analysts who can name the options, explain what each one assumes, and justify a choice in terms of the project's actual clarity, risk, schedule, team and users make better plans and win more trust from sponsors.

## Learning objectives

- Distinguish process-centered, data-centered and object-oriented decomposition by what each treats as the core model of a problem, and separate that choice from how the work is arranged in time. (CO-1)
- Describe waterfall, parallel development, phased development, evolutionary prototyping and throwaway prototyping by how each arranges the SDLC phases, and state one strength and one weakness of each. (CO-1)
- Explain the four values of the Agile Manifesto and the main themes of its twelve principles, and compare Extreme Programming, Scrum and DevOps by what each one governs. (CO-1)
- Describe the phases and workflows of the Unified Process and explain why teams build custom methodologies. (CO-1)
- Justify a methodology choice for a described project using requirements clarity, technical uncertainty, schedule pressure, team size and user availability. (CO-1)

## Key terms

- **Methodology**: a formalized, repeatable approach to carrying out the SDLC that says which work happens in what order, who does it and what each step produces.
- **Process-centered**: a methodology style that treats the processes of the business, the steps people and systems perform, as the core model of the system.
- **Data-centered**: a methodology style that treats the data the business stores, and the relationships among that data, as the core model of the system.
- **Object-oriented**: a methodology style that models the problem as objects and classes, each bundling data with the behavior that acts on it.
- **Waterfall**: a structured methodology in which the phases run once in sequence and each phase's deliverable is approved before the next begins.
- **Rapid application development (RAD)**: a family of methodologies, from the 1990s onward, that gets working software to users sooner through versions or prototypes.
- **Throwaway prototype**: a quick model built only to explore requirements or design ideas and then discarded, not grown into the real system.
- **Iteration**: a short, fixed-length cycle that passes through analysis, design, build and test and ends with working software.
- **Agile**: a family of adaptive methodologies based on the Agile Manifesto that favors short iterations, working software and close collaboration with users.
- **Scrum**: a lightweight agile framework with defined roles (product owner, Scrum Master and developers), fixed-length sprints and a prioritized product backlog.
- **DevOps**: a set of practices and automation that unites development and operations staff so that software can be built, tested, released and monitored continuously.
- **Unified Process (UP)**: an object-oriented, iterative methodology described in two dimensions, four phases over time and a set of workflows that run across them.

## Methodologies and three ways to decompose a problem

The SDLC from Lecture 3B tells you what kinds of work every project needs. A **methodology** tells you how a particular team will do that work: in what order, in what size of pieces, with which deliverables and which approvals. Think of the SDLC as the list of ingredients every meal needs, and a methodology as a recipe that fixes the order, quantities and timing. Different recipes can use the same ingredients and produce very different experiences for the people waiting to eat.

Methodologies differ on two independent questions, and keeping them apart will save you confusion all semester.

1. **How do we break the problem into parts?** This is the question of decomposition, and it decides what you model first.
2. **How do we arrange the work in time?** This is the question of sequence and rhythm, and it decides when anyone sees working software.

### Decomposition: process, data or object

A **process-centered** methodology starts from what the business does. You list the processes, draw how they flow, and design the system as a set of procedures that transform inputs into outputs. For Pulse Fitness, a process-centered analyst would start from "check capacity, confirm or waitlist, notify the member" and treat the stored information as something those steps read and write.

A **data-centered** methodology starts from what the business needs to remember. You identify the things the business keeps facts about, the attributes of each and the relationships among them, then design the system around a stable data model. A data-centered analyst at Pulse would begin with Member, ClassSession and Booking, with one member related to many bookings and one session related to many bookings, and would let the processes fall out of how the data must change.

An **object-oriented** methodology starts from objects that combine both. A Booking object knows its own status and the member and session it belongs to, and it can confirm, waitlist, cancel and check itself in. The system becomes a society of cooperating objects, which is the approach this course uses for its models.

{{svg: w04a-three-decompositions.svg | Three columns compare how one Pulse Fitness booking problem is decomposed: a chain of process steps, three data entities with one-to-many associations, and a Booking class holding attributes and operations | Process-centered, data-centered and object-oriented decomposition of the same booking problem. The first two separate data from behavior; the third keeps them together.}}

| Style | Core model | First question | Typical Pulse Fitness artifact |
|---|---|---|---|
| Process-centered | Processes and how information flows between them | What steps does the business perform? | A flow of check capacity, confirm or waitlist, notify |
| Data-centered | Data stores and their relationships | What facts must the business remember? | Member, ClassSession and Booking entities with relationships |
| Object-oriented | Objects that hold data and behavior | What things exist, and what does each know and do? | A Booking class with status and operations |

### Arrangement in time: predictive and adaptive

The second question separates **predictive** approaches from **adaptive** ones. A predictive approach plans the whole project up front and then carries out the plan, trusting that requirements and technology will hold still. An adaptive approach plans the next slice, builds it, learns from what users do with it and adjusts the plan. Neither word is a compliment or an insult. Predictive work is efficient when the future is knowable. Adaptive work is efficient when it is not.

Textbooks often line up the families historically: structured methods with process-centered thinking, RAD methods with data-centered thinking, and object-oriented methods with a third wave of thinking that balanced the two. That is a helpful memory aid about when each style became popular, but it is not a rule. An object-oriented team can run a rigid sequence, and a process-centered team can iterate. When you describe a method, say both things: what it models first, and how it arranges the phases.

## Structured methodologies: waterfall and parallel development

The structured methodologies replaced ad hoc, undisciplined development with a formal path in which each phase follows logically from the one before. They are process-oriented in origin and predictive in spirit.

### Waterfall

In **waterfall** development the project proceeds from planning to analysis to design to implementation, one phase after another, like water dropping down a staircase. Each phase ends with a deliverable, often a long document, that the project sponsors review and approve before the next phase begins. Going back is difficult by design: an approved analysis is a baseline, and changing it means reopening documents and approvals.

Waterfall has two real strengths. It identifies requirements long before programming begins, and it holds requirements steady as the project proceeds, which makes cost and schedule easier to estimate. Those strengths are exactly right when the problem is well understood, the technology is familiar and the requirements will not move.

Its weaknesses show up when those conditions fail. Design has to be fully specified on paper before anyone sees working software, so a misunderstanding made in analysis may not be discovered until the build or even the launch. The sponsor and users wait a long time with nothing usable. And because change is costly, the process quietly discourages the business from changing its mind, even when the business has legitimately learned something new.

Imagine Pulse ran all of PBMS as one waterfall over the eight months before the ClassSpot cut-off. Working software would first reach members at the very end. If the waitlist offer rules turned out to be wrong (say, instructors object that Elite priority makes regular attendees lose their seats), nobody would learn that until the system was nearly live and the deadline could not move.

### Parallel development

**Parallel development** tries to shorten the long gap between analysis and delivery. The team first produces one general design that covers the whole system, then divides the project into distinct subprojects, and builds those subprojects at the same time before integrating them at the end. The primary advantage is a shorter calendar. There is also less chance that the business changes enough during the project to force rework, because the project finishes sooner.

The weakness is in the word "distinct." Subprojects are only independent if the pieces have narrow, well-understood interfaces. When they do not, teams make incompatible assumptions that surface painfully at integration, which is the final step and the worst time for surprises.

Pulse gives a clean example. Equipment tracking, with its inventory per studio and maintenance history, hardly touches class booking, so it could be a parallel track. Booking, membership and the check-in console are tangled together: check-in needs a booking, and a frozen membership can block a check-in. A parallel split between those three would need a very carefully agreed interface, and any mistake in that interface would cost every track.

## Rapid application development: phased, prototyping and throwaway

**Rapid application development (RAD)** emerged in the 1990s as a response to the slowness of structured methods. Its aim is to put software into the customer's hands quickly, so that people react to something real instead of to documents. RAD-based methodologies commonly use computer-aided software engineering (CASE) tools, which automate parts of modeling and code generation, and Joint Application Development (JAD) workshops, which gather stakeholders in one room to settle requirements fast. Lecture 4B covers JAD in detail.

RAD has a characteristic pitfall: managing user expectations. When people see a working screen, they tend to assume the system is nearly finished, even if what they saw has no real data behind it, no security and no way to handle failure. Analysts must say clearly what is real and what is a model.

Three RAD variants differ in what they build early and what happens to it.

### Phased development

**Phased development** splits the system into versions and delivers them one after another. The team analyzes the system at a general level, ranks features, and then carries version 1 through design, build and delivery before starting version 2, and so on. Users get a useful, if partial, system quickly, and each version teaches the team something about the next.

The cost is that the early versions are built from an incomplete picture of the whole. If version 3 reveals that a basic design decision in version 1 was wrong, the team must rework what is already in use.

For Pulse, a natural split is booking and waitlist first, since ClassSpot is the system with the deadline, then membership management, then equipment tracking and reporting. That ordering follows the case's hard constraint instead of an engineer's taste.

### Evolutionary prototyping

In **evolutionary prototyping** (the textbook simply calls it prototyping), analysis, design and implementation happen together and repeat in a cycle until the system is finished. The team builds a rough prototype with only the most important features, users try it, and the prototype is refined again and again until it becomes the final system. The big advantage is how fast users get something they can touch. The big disadvantage is that the quick pace makes careful, methodical design hard, and a prototype that grows by accretion can end up with a weak foundation.

### Throwaway prototyping

**Throwaway prototyping** also uses prototypes, but for a different purpose. The prototypes are small, disposable models built during analysis and design to explore ideas, test a risky function or clarify requirements. Once they have taught the team what they needed to learn, they are discarded, and the real system is built with a more careful, structured process. This balances the thinking of structured analysis with the learning power of prototypes. The price is extra time before the real build starts.

A Pulse example: nobody on the team knows what a front-desk associate wants to see at 9:15 on a Saturday when two cycling classes start in ten minutes. Sketching three check-in screens on paper or in a clickable mockup, putting them in front of two associates for an afternoon and throwing them away costs far less than building the wrong check-in console.

| Variant | What is built early | What happens to it | Main risk |
|---|---|---|---|
| Phased | A complete, working first version of the highest-priority features | It stays and later versions add to it | Early versions rest on an incomplete picture |
| Evolutionary prototyping | A rough prototype of the key requirements | It is refined until it becomes the system | Fast pace erodes careful design |
| Throwaway prototyping | Disposable models of risky or unclear parts | They are discarded after the team learns from them | Extra time before the real build starts |

## Object-oriented analysis and design

Object-oriented analysis and design arose as a way to give process and data equal weight. Instead of decomposing the world into processes or into data, it decomposes it into **objects** and **classes**, each of which contains both data and the processes that act on it. A Booking is not just a row of fields, and it is not just a verb. It is a thing that has a status and knows how to confirm, waitlist, cancel and check in.

Three traits describe how object-oriented methods work.

- **Use-case driven.** Use cases are the primary modeling tool for the system's behavior. A use case describes how a user interacts with the system to accomplish something, such as booking a class, and it identifies and communicates requirements to the people who will build the system.
- **Architecture-centric.** The structure of the evolving system drives how it is specified, built and documented. The system is described through three views: a functional (external) view of what users see and do, a structural (internal) view of attributes, operations, classes and relationships, and a behavioral (dynamic) view of messages passed among objects and the state changes inside the system. The course models these with use-case diagrams, class diagrams and the behavioral diagrams that you will meet in later weeks.
- **Iterative and incremental.** The system is developed in repeating rounds that add to what already exists, with continuous testing and refinement through the life of the project.

The benefits that follow are practical. Complex problems break into smaller, more manageable modules that can be integrated later. The decomposition matches real situations: a studio manager can recognize a ClassSession and a Booking in a model, which makes review conversations easier. A modular design is easier to communicate, and well-built modules can be reused in other systems.

Two cautions keep this honest. First, object-oriented work is a way of modeling, not a schedule. It still needs a methodology to say when each model is built. Second, reuse is a possibility, not a guarantee: a Booking class is reusable at Pulse only if it was designed with that in mind. The Unified Process, later in this lecture, is the best-known methodology built on object-oriented ideas.

For Pulse, the object-oriented view will give you the Booking class with its seven lifecycle states (Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow). That lifecycle is a behavioral model, and the methodology you pick decides whether you build it before any code is written or refine it iteration by iteration.

## Agile development: the manifesto and its principles

**Agile** is a modern, flexible approach to managing and building software that breaks big projects into small, manageable pieces completed in short iterations. Each iteration is handled by a cross-functional team, which means people with analysis, design, build and test skills work together, and each iteration ends with working software. Teams that work this way adapt to change and complexity and finish work collaboratively and quickly.

All agile methods trace back to the **Agile Manifesto**, written in 2001 by a group of software practitioners. It states four values. In each, the manifesto says that the items on the right still have value, and then states that the items on the left are valued more.

| Value | What it means in practice | Pulse Fitness illustration | Common misreading |
|---|---|---|---|
| Individuals and interactions over processes and tools | Conversation and collaboration usually solve problems faster than a tool or a procedure does | A front-desk associate and a developer sit together to watch a check-in rush | "Tools and processes do not matter" |
| Working software over comprehensive documentation | A running feature is the best evidence of progress, and documents should be lean and useful | A demo of the waitlist offer, plus a one-page rule summary, instead of a hundred-page specification | "Agile teams do not document" |
| Customer collaboration over contract negotiation | The customer takes part throughout, and the relationship is partnership, not a fight over contract wording | A studio manager reviews each increment and reorders priorities | "Agile has no contracts" |
| Responding to change over following a plan | Change is expected and welcomed because learning is the point | Instructors react to a demo and the waitlist rule changes before launch | "Agile has no plan" |

The twelve principles turn those values into daily behavior. In summary form, grouped by theme:

**Delivering value**

- **Principle 1.** Satisfy the customer by delivering valuable software early and continuously.
- **Principle 2.** Welcome changing requirements, even late in development, because change can create an advantage for the customer.
- **Principle 3.** Deliver working software often, in cycles measured in weeks to a few months, preferring the shorter end.
- **Principle 7.** Treat working software as the main measure of progress.

**People and communication**

- **Principle 4.** Business people and developers work together every day.
- **Principle 5.** Build projects around motivated people, give them what they need and trust them to do the job.
- **Principle 6.** Favor face-to-face conversation as the most efficient way to share information.
- **Principle 8.** Promote a pace that sponsors, developers and users could keep up indefinitely.
- **Principle 11.** The best architectures, requirements and designs come from self-organizing teams.

**Craft and simplicity**

- **Principle 9.** Keep paying attention to technical quality and sound design, because they make later change cheaper.
- **Principle 10.** Keep things simple, and maximize the amount of work that is not done.

**Learning**

- **Principle 12.** At regular intervals, the team steps back, asks how it could work better and then changes its habits.

The numbers follow the manifesto's own order, so you can cite "principle 7" and be understood. Principle 6 deserves a modern footnote: it was written when most teams shared an office, and distributed teams now meet its intent with frequent video conversation rather than email threads.

### What an iteration looks like

An **iteration**, called a sprint in Scrum, is a short cycle of fixed length. In it the team picks a small slice of the highest-value work, analyzes, designs, builds and tests it, shows the result to users, and then reflects on what to change. The length is fixed (the date does not move), and the scope of the slice is what flexes. That is a different bargain from a predictive plan, where scope is fixed and the date flexes. For a project like PBMS, with a cut-off date that does not move and a one-time budget ceiling of $310,000, a method that holds time and cost steady while the scope adapts is a good match, provided the most valuable features are done first.

{{svg: w04a-waterfall-vs-iterative.svg | Two timelines across eight months: a waterfall bar sequence with working software only at month eight, and four two-month iterations each with analysis, design, build and test and a working increment at the end | Waterfall and iterative timelines over an illustrative eight-month window. The difference is when users first see working software, not the amount of work.}}

Agile is not a free pass. Teams still plan, but they plan in layers, with a rough view of the whole and a detailed view of the next iteration. They still document, but only what a reader will actually use. They still design, but they keep the design simple and refactor it as they learn. And agile teams need clear, well-understood roles even when no one is dictating tasks, because people must know who decides what to build next, who removes obstacles and who writes the code.

## Extreme Programming, Scrum and DevOps

Agile is an umbrella. Three specific approaches deserve a closer look, because they govern different things.

### Extreme Programming (XP)

**Extreme Programming (XP)** is a programming-centered agile method built around four values: communication, simplicity, feedback and courage. Some later descriptions add a fifth value, respect. XP asks developers to give users rapid, continuous feedback, to keep designs as simple as the current need allows, to grow the system in small increments, to embrace change instead of resisting it, and to make quality a first concern.

Testing and disciplined coding practices sit at the center. Typical XP practices include pair programming (two developers at one workstation), writing automated tests before the code they check, integrating and testing the whole system many times a day, releasing small increments often, improving the structure of working code without changing its behavior (refactoring), and keeping a representative of the users close to the team. XP works best for small, motivated, co-located teams building new applications and working closely with stakeholders.

A Pulse example of test-first thinking turns a requirement into an executable check before any logic exists. In pseudocode:

```
test "cancelling a Confirmed booking promotes the first Waitlisted member":
    given a class with capacity 1, one Confirmed booking and two Waitlisted bookings
    when the Confirmed member cancels before class start
    then the first Waitlisted booking becomes Confirmed
     and the second Waitlisted booking stays Waitlisted
```

The test is a precise restatement of the waitlist rule, and it fails until the promotion logic is written.

### Scrum

**Scrum** is a lightweight framework, not a full methodology: it defines a small number of roles, events and artifacts and leaves the rest to the team. The roles are the **product owner**, who is accountable for the value of the product and for ordering the work; the **Scrum Master**, who helps the team use Scrum well and removes obstacles; and the **developers**, who do the work of building a usable increment. The team is self-managing, meaning it decides how to do its work, rather than having tasks assigned by a manager.

The central events are the sprint (a fixed-length cycle of one month or less, often two weeks), sprint planning, a short daily meeting, a sprint review where the work is shown to stakeholders, and a sprint retrospective where the team reflects. The central artifacts are the product backlog (an ordered list of everything that might be needed), the sprint backlog (the work chosen for this sprint) and the increment (the usable result).

Some summaries describe Scrum as the most chaotic approach, with no leader and no structure. That is an opinion, and it is also wrong about the framework. Scrum has more defined roles and events than most informal ways of working. The real challenges are practical: scaling beyond a small team, managing team composition and keeping the product owner role genuinely empowered.

For Pulse, a product owner could be the corporate operations lead, who can speak for the four studio managers and is the person who wants cross-studio reporting. That is one defensible choice, not a rule from the case packet. Backlog items would read as outcomes: a member can join a waitlist for a full class, the next member is offered a freed seat, the desk can find a booking by name. The product owner reorders them as the team learns.

### DevOps

**DevOps** joins development and operations. Its premise is that a feature is not valuable until it is running safely in front of users, so the people who build software and the people who run it should work as one team with shared automation. DevOps draws on lean manufacturing ideas as well as agile and object-oriented practice. Its core practices are:

- **Continuous integration.** Developers merge changes into a shared code base frequently and an automated build and test run checks each merge.
- **Continuous delivery.** Every change that passes the checks is kept in a condition that could be released at any time.
- **Continuous deployment.** Every change that passes the checks is released to users automatically, with no manual approval step.
- **Monitoring and logging.** The running system reports its own health so that problems are found by the team before they are found by users.
- **Infrastructure as code.** Servers, networks and settings are described in versioned files and created by automation instead of by hand, so environments are repeatable.

Frameworks such as Disciplined Agile Delivery (DAD) and the Scaled Agile Framework (SAFe) are often mentioned next to DevOps. They are frameworks for applying agile ideas across large organizations, including operations, not the only two forms of DevOps; see the course textbook for how it places them.

Pulse needs DevOps thinking after launch more than before it. Studio Wi-Fi was not built for a business-critical system, and members must not lose reservations when a change goes out. A small automated test suite over booking data, a release that can be rolled back in minutes and monitoring of booking errors at each studio are what make weekly improvements safe.

| Approach | What it governs | Unit of work | Signature practices |
|---|---|---|---|
| Agile (the umbrella) | A set of values and principles | An iteration | Short cycles, working software, close user collaboration |
| XP | Engineering practice inside an agile team | Small releases | Pair programming, test-first development, continuous integration, refactoring |
| Scrum | How the team organizes and manages its work | A sprint | Product owner, Scrum Master, developers, backlog, daily meeting, review, retrospective |
| DevOps | How software reaches and runs in production | A release | Continuous integration and delivery, monitoring, infrastructure as code |

## Custom methodologies, the Unified Process and choosing a method

### Custom methodologies

Real organizations rarely adopt a method exactly as written. A **custom methodology** applies agile and object-oriented ideas but tailors the approach to the context, the system and the team, usually starting from a high-level framework and adding or dropping practices. A sensible team asks what it actually needs: how much documentation does this sponsor require, how often can users give feedback, how risky is the technology, and how large is the team?

For PBMS the honest answer is that different parts of the project have different needs, so one method for everything would fit badly. The worked example below shows a mix.

### The Unified Process (UP)

The **Unified Process (UP)** is associated with Grady Booch, Ivar Jacobson and James Rumbaugh, the people behind the Unified Modeling Language (UML). It lays out when and how to apply the UML techniques within object-oriented analysis and design. It is a two-dimensional process: **phases** run across time, and **workflows** run across the phases.

The four phases answer four questions about the project.

| Phase | Focus | Typical question | Pulse Fitness illustration |
|---|---|---|---|
| Inception | Make the business case: technical, economic and organizational feasibility | Is this worth doing? | Renee Okafor's problem statement, the ClassSpot sunset and the feasibility view |
| Elaboration | Detail the vision, business case, risk assessment and project plans, and settle the architecture | Do we understand the risky parts? | Use cases and a class model, and a test of the payment gateway integration |
| Construction | Heavy programming, with iterations and configuration and change management | Can we build it? | Booking, waitlist and check-in built in iterations |
| Transition | Testing and deployment | Can we deliver it safely? | Phased conversion studio by studio without losing active bookings |

The workflows are the kinds of work performed. The engineering workflows are business modeling, requirements, analysis, design, implementation, testing and deployment. The supporting workflows are project management, configuration and change management, and environment. Every iteration touches several workflows, and the mix shifts by phase: requirements and analysis dominate early, implementation dominates in construction, and testing and deployment dominate in transition.

{{svg: w04a-unified-process.svg | A grid of four Unified Process phases across the top and ten workflows down the side, shaded by relative emphasis, with engineering workflows above a dashed line and supporting workflows below | The Unified Process in two dimensions. Shading shows relative emphasis, not a measurement, and each phase contains one or more iterations.}}

UP is use-case driven, architecture-centric and iterative and incremental, so it sits between the traditional and the agile styles: more structure and documentation than Scrum, much more adaptive than waterfall. The textbook also presents an enhanced version of UP; see the course textbook for what it adds.

### Choosing a method

No one method wins on every project. Five questions do most of the work.

1. **How clear and stable are the requirements?** Clear and stable favors predictive approaches. Fuzzy and shifting favors prototyping and agile.
2. **How uncertain is the technology or solution?** High uncertainty favors approaches that test ideas early: throwaway prototypes, short iterations, UP's elaboration.
3. **How hard is the schedule, and does anything have to ship early?** A hard date with value needed early favors phased and iterative delivery.
4. **How large is the team?** Small teams suit XP and Scrum. Large efforts need more coordination: parallel tracks, UP or a scaling framework.
5. **How available are the users?** Prototyping and agile need frequent feedback. If users are rarely available, plan for a proxy or choose something less feedback-hungry.

Two further considerations adjust the answer: whether live releases must be frequent (which favors DevOps practices), and whether a contract or regulator requires signed-off documents at each phase (which favors structured, phased or UP-style gates).

{{widget: methodology-picker | Set the five sliders and two switches, or load a Pulse Fitness situation, to see eight approaches ranked with reasons and warnings, then play a timeline that compares the pick with a plain waterfall plan and shows what happens to a month-5 requirement change}}

The picker is a teaching model. It scores each approach by how far each slider sits from the value the approach works best at, weighted by how much that factor matters to the approach. It is not the textbook's own comparison table (see the course textbook for that) and the numbers are not measurements. Its job is to make your reasoning visible: if you disagree with a recommendation, find which slider you would set differently, or which rule the model gets wrong, and say why.

## Pulse Fitness worked example

**Choosing methods for PBMS at Pulse Fitness, workstream by workstream.** The case packet fixes four things that any method must respect: booking live at all four studios before the ClassSpot cut-off eight months from kickoff, a one-time budget ceiling of $310,000, no disruption to active bookings during go-live, and a design that can add the Northside studio without redesign. It also leaves one decision open: whether PBMS is built, bought or outsourced is a design strategy decision for Week 8. So the method below is provisional, and the plan should say so.

The analyst's first move is to stop treating PBMS as one project and look at its parts.

| Workstream | Clarity | Uncertainty | Schedule | Users | Method that fits | Why |
|---|---|---|---|---|---|---|
| Class booking and waitlist | Partly clear: the Booking lifecycle is defined, but rules such as Elite priority need confirming | Moderate | Hard cut-off | Studio managers and desk staff available | Phased development, with agile iterations inside each version | Version 1 must exist before the deadline, and iterations let the waitlist rules be corrected by real feedback |
| Front-desk check-in console | Fuzzy: nobody has watched what associates need at peak | Moderate | Tied to booking | Associates available, but busy at peak | Throwaway prototyping first, then build | Cheap paper and clickable models catch design errors before construction |
| Equipment tracking | Clear: inventory, condition and maintenance history | Low | Less urgent | Coordinators available | Short waterfall as a parallel track | It barely touches booking, and a stable list of requirements makes a sequence efficient |
| Payment gateway integration | Interface assumed, details unknown | High on one point | Needed for membership billing | Not user-facing | A throwaway technical prototype early, then normal build | The case assumes the gateway has a usable interface, and a risky assumption should be tested early |
| Operations after launch | Changing as members use it | Moderate | Continuous | Everyone | Agile with DevOps practices | Small, safe, frequent releases of fixes and improvements |

Now run the picker's first preset, which describes the booking core (requirements partly clear, some unknowns, a hard date, a team of six to ten, users reachable several times a week). In the teaching model, phased development scores 85, evolutionary prototyping 80 and agile 79, and the picker flags that the top gap is small, so a mix is reasonable. That matches the table: phased delivery gives the date-driven structure, and agile iterations inside each phase supply the adaptation. The timeline view shows what that structure buys. If a major requirement changes in month 5, a plain waterfall plan has to reopen approved analysis and design, while the phased plan moves the change into a later version.

The reasoning also exposes a dependency worth recording. An Elite member gets priority on the waitlist, which means version 1 of booking needs the member's tier even though membership management is a later version. The team has to decide whether version 1 reads tier from a simple imported list or whether membership moves into version 1. This is a gap in the plan, not a settled answer, and the analyst should raise it with the sponsor.

The plan that results is a custom methodology: Unified Process style phases give the sponsor clear checkpoints (inception, elaboration, construction, transition), versions deliver booking first, each version runs in short iterations, and conversion proceeds studio by studio so no active booking is lost.

## Common mistakes

- **Mixing up the two axes.** Object-oriented, data-centered and process-centered describe what you model first. Waterfall, phased and iterative describe how the work is arranged in time. A team can combine any decomposition with several arrangements.
- **Choosing a method by fashion or habit.** "We are an agile shop" or "we have always used waterfall" is not a justification. State the project's clarity, uncertainty, schedule, team size and user availability, and show how the choice follows.
- **Reading agile as no planning, no documentation and no design.** The manifesto says working software is valued more than comprehensive documentation, not that documentation has no value. Agile teams plan every iteration, document what readers will use and design deliberately.
- **Confusing the two kinds of prototype.** A throwaway prototype is discarded after it has taught the team something. An evolutionary prototype becomes the system. Showing a throwaway model without saying so is how stakeholders end up believing the system is almost finished.
- **Repeating myths about Scrum and DevOps.** Scrum has defined roles (product owner, Scrum Master and developers) and a self-managing team, not no leader and no structure. DevOps is a set of practices that join development and operations, not a single tool, and scaling frameworks such as DAD and SAFe are not its only forms.

## Check yourself

{{check
q: A Pulse analyst models the booking problem by listing Member, ClassSession and Booking, each with attributes, and the relationships among them, but with no behavior attached. Which decomposition style is this?
a: Process-centered
a: Data-centered | correct
a: Object-oriented
why: Starting from stored facts and their relationships is the data-centered style. An object-oriented model would attach operations such as confirm and cancel to the Booking class, and a process-centered model would start from the steps.
}}

{{check
q: A team will test three paper check-in screens with front-desk associates, then discard them and build the real console from careful specifications. Which approach is this?
a: Phased development
a: Evolutionary prototyping
a: Throwaway prototyping | correct
a: Parallel development
why: Prototypes built to explore requirements and then discarded are throwaway prototypes. An evolutionary prototype would be refined until it became the system.
}}

{{check
q: Which statement about Scrum is accurate?
a: It has no defined roles because teams are self-managing
a: It defines a product owner, a Scrum Master and developers, and the team manages its own work | correct
a: It requires every requirement to be fixed before the first sprint
why: Scrum is a lightweight framework with defined roles, fixed-length sprints and a product backlog. Self-managing means the team decides how to do the work, not that roles are absent.
}}

{{check
q: Pulse has a hard ClassSpot cut-off, partly known booking rules and reachable users. Which arrangement is the best match for the booking core?
a: One long waterfall that releases everything at the end
a: Delivery in versions, with short iterations inside each version | correct
a: Open-ended prototyping with no planned release date
why: A hard date with something needed early favors phased delivery, and partly known rules benefit from iterations that let users correct them. A single waterfall would show nothing usable until the end.
}}

{{check
q: In the Unified Process, which phase focuses on building the system through iterations, with heavy programming and configuration and change management?
a: Inception
a: Elaboration
a: Construction | correct
a: Transition
why: Construction is the phase where the system is mostly built. Inception makes the business case, elaboration settles the plans and architecture, and transition focuses on testing and deployment.
}}

## In-class activity

**Team size:** 3 to 4 students. **Duration:** 30 minutes.

Scenario: Pulse Fitness has three upcoming pieces of work. (1) A waitlist offer flow that notifies a member when a seat opens, where the rules are partly known. (2) A front-desk kiosk screen for check-in that nobody has designed, used by high-turnover desk staff. (3) A cross-studio utilization report for the corporate operations lead, where the needed figures are already clear. Choose and justify a method for each.

**Steps**

1. (5 min) For each piece of work, set the five picker values (clarity, uncertainty, schedule pressure, team size, user availability) and write one sentence of evidence from the case packet or a labeled assumption for each value.
2. (8 min) Enter your values in the methodology picker. Record the top two recommendations for each piece of work and any warning the picker raises.
3. (7 min) Decide whether you agree. Where you disagree, name the slider you would move or the rule you think the model gets wrong, and make your final choice with one custom adjustment (for example, adding a throwaway prototype before the build).
4. (5 min) Sketch a timeline for the piece of work you find hardest, showing when users first see working software and where a requirement change in month 5 would land.
5. (5 min) Swap your page with another team and give one specific improvement.

**Deliverable:** one page or slide with three rows (the work item, the five values with evidence, the final method and the reason) and the timeline sketch.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Methods are described correctly, and each choice follows from the stated values and the method's actual assumptions | 10 |
| Pulse Fitness fit | Values rest on case-packet facts or clearly labeled assumptions, and the timeline reflects the fixed ClassSpot date | 8 |
| Clarity | A reader outside the team can follow the reasoning in under two minutes | 7 |

## Summary

A methodology is a formalized way of carrying out the SDLC, and methodologies differ in two independent ways: what they model first (processes, data or objects) and how they arrange the work in time. Structured methods such as waterfall and parallel development run predictive sequences, which are efficient when requirements and technology are stable and costly when they are not. RAD methods (phased development, evolutionary prototyping and throwaway prototyping) get working software or models into users' hands early. Object-oriented analysis and design models objects that hold data and behavior and works through use cases, architecture and iterations. Agile methods rest on four values and twelve principles, and XP, Scrum and DevOps govern engineering practice, team organization and delivery to production. Custom methodologies mix and adapt these ideas, and the Unified Process offers a well-known two-dimensional structure of four phases and ten workflows. The right choice follows from the project's clarity, uncertainty, schedule, team size and user availability.

## What's next

Lecture 4B, requirements determination, picks up the analysis step that every method above depends on. It defines functional and non-functional requirements, shows how to write requirements that can be tested, and compares five ways of gathering requirements: interviews, JAD workshops, questionnaires, reading existing documents and observation. You will also see storyboarding, prototyping and AI-assisted requirements work. Before then, try the methodology picker on your own project idea, since every technique in 4B will be easier to choose once you know which method your team is following.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*: this week's reading for this lecture is Ch. 1 (methodologies). It covers structured, RAD, agile and object-oriented methodologies and the criteria for choosing among them.
- The Agile Manifesto and its twelve principles (2001): the source of the four values and the principles summarized here in our own words.
- Robert McCarthy, *Agile*: a general-audience overview of agile management that also touches Kanban, lean thinking and Scrum, and is cited in the course lecture slides.
- Schwaber and Sutherland, *The Scrum Guide*: the definition of the Scrum roles, events and artifacts used above.
- Kent Beck, *Extreme Programming Explained: Embrace Change*: the original statement of the XP values and practices.
- Jacobson, Booch and Rumbaugh, *The Unified Software Development Process*: the source for the Unified Process phases and workflows.
- IST 420 Pulse Fitness case packet: the source of every Pulse Fitness fact in this lecture, including the ClassSpot cut-off, the budget ceiling and the studio list. Month counts on the timelines and picker are illustrative.
