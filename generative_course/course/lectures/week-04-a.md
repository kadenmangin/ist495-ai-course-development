---
week: 4
lecture: a
title: Systems development methodologies
status: deck-based
minutes: 60
objectives: CO-1
---

## Overview

A systems development methodology is an organization's agreed way of moving a project through the systems development life cycle (SDLC): what happens in what order, who takes part, what gets written down, and how often working software reaches users. This lecture surveys the main families of methodology and gives you a way to choose among them. We start by separating three ways of breaking a problem into parts: by process, by data, or by object. Then we walk through structured design (waterfall and parallel development), rapid application development (phased development, prototyping and throwaway prototyping), object-oriented analysis and design, and the agile family with Extreme Programming and Scrum. DevOps, custom methodologies and the Unified Process complete the survey. The lecture closes with a reasoning method for matching a methodology to a project, supported by an interactive picker and a waterfall versus agile timeline. The point is never to crown a winner, because every method is a bet about what will be hard on your project.

## Why it matters

Every project charter you will write as a systems analyst has to say how the work will be organized, and a sponsor will ask why. A confident, reasoned answer protects the budget and the date, while a fashionable answer (we are "doing agile") protects nothing. The choice shapes when users see the system, how requirements are recorded, how change requests are handled, and how many documents you owe people. Pulse Fitness makes the stakes concrete: its booking system must be live in four studios before the ClassSpot small-business tier ends in 8 months, and that date does not move. When the date is fixed, the methodology decides what gives way and when you find out.

## Learning objectives

- Classify a methodology as process-centered, data-centered or object-oriented, and separately as plan-driven or adaptive, and explain the classification. (CO-1)
- Describe the flow, strengths and weaknesses of waterfall, parallel development, phased development, evolutionary prototyping and throwaway prototyping. (CO-1)
- Explain the four values of the Agile Manifesto, the intent of its twelve principles, the four values of Extreme Programming and the roles, events and artifacts of Scrum. (CO-1)
- Describe DevOps, a custom methodology, and the phases and workflows of the Unified Process. (CO-1)
- Justify a methodology for a described project from requirements clarity, risk, schedule pressure, team size and user availability, naming the trade-off you accept. (CO-1)

## Key terms

- **Methodology**: a documented approach to the SDLC that specifies the order of work, the deliverables, the techniques, the roles and the tools.
- **Process-centered methodology**: one that builds the system concept around the process model, meaning what the system does, step by step.
- **Data-centered methodology**: one that builds the system concept around the data model, meaning what the system stores and how records relate.
- **Waterfall**: a plan-driven approach in which analysis, design and implementation each finish and are approved before the next begins.
- **Rapid application development (RAD)**: a family of methodologies that adjust the SDLC to get parts of the system into users' hands quickly, using prototypes, joint sessions with users and incremental delivery.
- **Throwaway prototype**: a quick, disposable model built to explore requirements or design questions, then discarded rather than turned into the product.
- **Use-case driven**: an object-oriented principle in which use cases are the main tool for stating and tracing what the system must do.
- **Agile Manifesto**: a 2001 statement of four values and twelve principles for adaptive software development.
- **Scrum**: a lightweight framework with three accountabilities (Product Owner, Scrum Master, developers), fixed-length sprints and self-managing teams.
- **Extreme Programming (XP)**: an agile approach built on communication, simplicity, feedback and courage, with strong engineering practices such as test-driven development.
- **DevOps**: a set of practices and automation that unite development and operations so changes reach production quickly and reliably.
- **Unified Process (UP)**: a use-case driven, architecture-centric, iterative process organized into four phases and a set of workflows.

## Why methodologies exist, and three ways to decompose a problem

The SDLC from the previous lecture tells you *what* has to happen: plan, analyze, design, implement. A methodology tells you *how* to sequence and pace those activities and which techniques to use inside them. Before methodologies, many teams worked ad hoc, which means each project reinvented its own habits, deliverables were inconsistent, and the knowledge left with the people. A methodology replaces improvisation with a repeatable pattern that a new team member can learn.

Two independent questions sit inside any methodology, and mixing them up causes most of the confusion students have.

**Question one: what do we break the problem into?** This is decomposition, and there are three traditions.

| Family | The core model | The analyst asks | Pulse Fitness illustration |
|---|---|---|---|
| Process-centered | Process model (for example a data flow diagram) | What steps happen, in what order? | Check capacity, record booking, send confirmation |
| Data-centered | Data model (for example an entity-relationship diagram) | What do we store, and how do records relate? | Member, Booking and ClassSession, linked one-to-many |
| Object-oriented | Class model plus use cases | What things exist, and what can each one do? | A Booking object that holds its status and knows how to confirm, cancel and check in |

The process-centered view is natural and easy to explain, but it scatters one piece of data across many processes, so a change to the data touches everything. The data-centered view stabilizes the data, but it can hide behavior. Object orientation (OO) balances the two by bundling data and behavior into objects, which is why the rest of this course uses UML (the Unified Modeling Language) class, state and sequence diagrams.

{{svg: w04a-decomposition.svg | Three panels show the same Pulse Fitness booking problem decomposed as a chain of process steps, as three linked data entities, and as a single Booking class with attributes and operations. | One problem, three decompositions. Process-centered methods start from steps, data-centered methods from stored records, and object-oriented methods from objects that carry both data and behavior.}}

**Question two: how do we order and pace the work?** This is the plan-driven versus adaptive spectrum. A plan-driven (predictive) method completes analysis and design before building and treats change as an exception to be controlled. An adaptive method builds in short cycles, expects requirements to change, and re-plans often. Waterfall and parallel development sit at the predictive end; RAD and agile methods sit toward the adaptive end; the Unified Process sits in the middle as an iterative, risk-driven structure.

A note on terminology. Some course summaries label RAD as "data-centric" because early RAD tool sets were built around data models and code generators. It is more accurate to treat RAD as an answer to question two (get working pieces to users sooner), which can be paired with any decomposition. The picture to keep in mind: decomposition says what your models look like, and pacing says when users see something.

## Structured design: waterfall and parallel development

### Waterfall

Waterfall is the classic structured method. The team finishes planning, then analysis, then design, then implementation, in strict sequence. Each phase produces a substantial deliverable, such as a requirements specification or a design document, that the project sponsor reviews and approves before the project moves on. The image is water falling from one level to the next: once it has gone over, it does not flow back up. Going back is possible but expensive, because later work depends on the approved documents.

Waterfall deserves a fair hearing, because it is the right answer more often than fashion admits.

| Real advantages | Real disadvantages |
|---|---|
| Requirements are identified long before programming starts, so everyone knows what is being built. | Users see no working software until the end, so wrong assumptions are discovered when they are most expensive to fix. |
| Changes to requirements are minimized, which makes budgets and fixed-price contracts easier to write and defend. | The long deliverables are tiring to review, and sponsors can approve what they have not really understood. |
| Approved documents form an audit trail, useful in regulated work and when staff turn over. | Going back is hard, so an early mistake in analysis travels through design and code. |
| Hand-offs between specialist teams are clear, which suits large organizations and outsourced work. | A long gap separates analysis from delivery, and the business may change while the project runs. |

The pattern is that waterfall pays off when requirements are genuinely stable, the technology is familiar and users are hard to reach. It hurts when requirements are fuzzy or likely to move, because it postpones the only evidence that matters: people using the real thing.

### Parallel development

Parallel development targets waterfall's long wait between analysis and delivery. The team does one general design for the entire system, then divides the project into subprojects that are designed and built at the same time by separate sub-teams, and finally integrates the pieces. Two advantages follow: the calendar time shrinks, and the business has less time to change its mind during the project.

The weakness is in the word *independent*. The method only works if the subprojects really are independent. If the pieces share data or rules that were not settled in the general design, integration at the end brings surprises. At Pulse Fitness, splitting booking, the front-desk console, equipment tracking and reporting into four parallel tracks looks efficient, but all four read the same Member and Booking records. If the shared design is vague, the four teams will build four slightly different ideas of what a Booking is.

## Rapid application development

RAD-style methods emerged in response to the pain of long, document-heavy projects. The shared aim is to get working software into users' hands sooner. Most RAD approaches lean on three ingredients: computer-aided software engineering (CASE) tools that generate models and code, joint application design (JAD) sessions where users and analysts make decisions together (Lecture 4B covers JAD properly), and prototypes that users can touch. The characteristic pitfall is managing user expectations: a polished prototype looks finished, so users assume the real system is a week away.

There are three variants, and the differences matter.

| Variant | How it works | Advantage | Main risk | Pulse Fitness fit |
|---|---|---|---|---|
| Phased development | Analysis identifies the whole system, then the system is divided into versions. Version 1 delivers the most important functions; version 2 adds more, and so on. | A useful system arrives quickly, and users learn on real software. | Users work with an incomplete system while later versions are built, and the split into versions must be planned carefully. | Release by studio, or by feature set: booking and waitlist first, equipment and reporting later. |
| Prototyping (evolutionary) | Analysis, design and implementation run together in a cycle. A first prototype with the most important features is built, refined with user feedback, and grows into the final system. | Users interact with a working system very early. | The fast pace can crowd out careful analysis and design, and a quick-and-dirty prototype can quietly become the production system. | An equipment-tracking tool grown with the four facilities coordinators. |
| Throwaway prototyping | A thorough analysis and design phase still happens, but small, disposable prototypes are built inside it to settle hard questions about requirements or design. They are discarded after answering the question. | Balances careful analysis with the benefit of testing ideas before committing. | The prototyping adds time, and teams are tempted to keep the throwaway code. | Mock up the waitlist screen with instructors before deciding how it works. |

The key distinction is purpose. An evolutionary prototype is a first version of the product. A throwaway prototype is a question-answering device: you keep what you learned and discard what you built. Teams that blur the two end up shipping code that was never meant to survive.

## Object-oriented analysis and design

Object-oriented analysis and design (OOAD) is the third decomposition family. Instead of splitting the world into processes or into data, it splits it into objects, each of which bundles data with the behavior that acts on that data. Three principles characterize an OO methodology.

**Use-case driven.** Use cases are the primary modeling tool for the system's behavior. A use case describes how a user interacts with the system to accomplish something, such as Book a Class or Check In at Front Desk. Use cases state requirements in a form that both stakeholders and programmers can read, and later work (tests, design, estimates) traces back to them.

**Architecture-centric.** The evolving software architecture drives how the system is specified, built and documented. Architecture is examined through three complementary views. The *functional* (external) view takes the user's side of the glass and shows what the system offers. The *structural* (internal) view describes classes, attributes, operations and relationships. The *behavioral* (dynamic) view describes how objects exchange messages and change state over time.

**Iterative and incremental.** The system is built in repeated passes. Each pass refines the models, and the system grows in increments, with testing and refinement continuing throughout the project rather than at the end.

The benefits are practical. Large problems break into modules of manageable size; the objects correspond to things in the real business, which makes models easier to discuss with stakeholders; and well-designed classes can be reused in later systems. The caution is that OOAD is mainly a way to *model*. By itself it does not tell you how long to plan or when to release, which is why it is usually combined with an iterative process such as the Unified Process or with agile practices. The three views map to the weeks ahead: use cases in Week 5, the class model in Week 6, and behavioral models such as the Booking state machine in Week 7.

## The Agile Manifesto

In 2001 a group of software practitioners who had each found their own ways around heavyweight processes met and published the Agile Manifesto. It contains four value statements, each of the form "we prefer this to that," and twelve supporting principles. The manifesto itself says there is value in the items on the right but more value in the items on the left, so these are preferences, not prohibitions.

| Value (prefer left over right) | What it means in practice | Misreading to avoid |
|---|---|---|
| Individuals and interactions over processes and tools | A team that talks well beats a team with a perfect tool chain. People adapt; procedures do not. | "Processes and tools do not matter." |
| Working software over comprehensive documentation | Progress is shown by something that runs. Documentation is kept lean and useful. | "Agile teams do not write anything down." |
| Customer collaboration over contract negotiation | The customer is a partner during the work, not a counterparty to be argued with at the end. | "Contracts are irrelevant." |
| Responding to change over following a plan | A plan is a current best guess. Learning something that invalidates it is a reason to change course. | "Agile means no planning." |

The twelve principles can be read as four themes. Here they are in our own words.

| Theme | Principles |
|---|---|
| Deliver value early and often | 1. Satisfying the customer comes first, through useful software delivered early and continuously. 3. Release working software frequently, with a preference for short cycles of weeks. 7. Working software is the main measure of progress. |
| Stay close to the business and welcome change | 2. Treat a requirement change, even a late one, as a chance to help the customer compete. 4. Business people and developers work together every day. 6. Face-to-face conversation is the most efficient way to share information with and within a team. |
| Respect the people and the pace | 5. Build projects around motivated people, give them what they need and trust them. 8. Keep a pace that sponsors, developers and users could sustain indefinitely. |
| Build well and keep learning | 9. Continuing attention to technical excellence and good design makes later change cheaper. 10. Simplicity, which is the art of maximizing the work not done, is essential. 11. The best architectures, requirements and designs emerge from self-organizing teams. 12. At set intervals the team stops, examines its own way of working and tunes it. |

Agile is a family of values, not a single method. Frameworks such as XP, Scrum and Kanban put the values into practice, and each adds its own vocabulary. In particular, *sprints* belong to Scrum, not to Agile in general. Agile began among software developers, but its ideas are now used for many kinds of projects.

## Extreme Programming and Scrum

### Extreme Programming (XP)

XP is an agile approach concentrated on engineering practice. It rests on four values, and each value comes with habits that make it real.

| Value | What it asks of the team | Typical practices |
|---|---|---|
| Communication | Everyone sees the same picture of the system | Pair programming, an on-site customer, shared code ownership |
| Simplicity | Build only what today's need requires ("keep it simple") | Simple design, small steps, frequent refactoring |
| Feedback | Learn quickly whether you are right | Test-driven development, continuous integration, small releases, short planning cycles |
| Courage | Change the code when it needs changing, and tell the truth about progress and estimates | Aggressive refactoring protected by automated tests, discarding code that does not work |

Courage works only because feedback is strong: you can rewrite a risky piece of code boldly if a suite of automated tests will tell you within minutes whether you broke something. XP fits small, co-located teams with motivated people building a system whose requirements will keep shifting. At Pulse Fitness, the waitlist logic is a good XP candidate: a developer would first write a failing test such as "a booking requested for a full class ends in the Waitlisted state," then write the simplest code that passes it.

### Scrum

Scrum is a lightweight framework for developing complex products in short cycles. It is defined by a small number of roles, events and artifacts rather than by engineering practices.

| Element | What it is |
|---|---|
| Product Owner | One person accountable for maximizing the value of the product. Owns and orders the product backlog and speaks for stakeholders. |
| Scrum Master | Accountable for the team's effectiveness in using Scrum. Coaches, removes obstacles, and protects the team's focus. A servant leader, not a project manager who assigns tasks. |
| Developers | The people who do the work of building each increment. Cross-functional and self-managing: they decide how to turn backlog items into working software. |
| Sprint | A fixed-length cycle (one month or less) that produces a usable increment. |
| Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective | The four recurring events inside the sprint: plan the sprint, a brief daily check-in among developers, inspect the increment with stakeholders, then inspect the team's own way of working. |
| Product Backlog, Sprint Backlog, Increment | The ordered list of everything that might be built, the items chosen for this sprint with a plan to deliver them, and the usable result at the end. |

A **correction worth noting**: some course materials call Scrum "the most chaotic" methodology and say it has no leader. Both claims are misleading. Scrum is quite structured, with defined roles, fixed-length sprints, set events and explicit artifacts. What it lacks is a traditional manager who assigns tasks; the team manages itself and the Scrum Master serves the process. The real challenges are practical: scaling beyond a single team of about ten people, keeping a Product Owner available, and managing several teams working on one product.

Scrum and XP complement each other. Scrum manages the cadence and the backlog; XP supplies the engineering discipline. A team running Scrum without engineering discipline can move fast for a few sprints and then slow down under accumulating defects.

For Pulse Fitness, a Scrum team building the member booking experience might take the sprint goal "a member can join the waitlist for a full class." The Product Owner (a studio manager or the corporate operations lead) orders the backlog, instructors review the increment at the Sprint Review, and the retrospective tracks whether the front desk can learn the new screens quickly.

## DevOps and custom methodologies

### DevOps

Development teams traditionally build software and hand it to operations staff to run, and the handoff is where releases get slow and risky. DevOps joins the two groups, so operations staff are part of the team and share responsibility for the system once it is live. It draws on agile ideas and on lean manufacturing, which pursues a steady flow of small batches and the removal of waste. Core practices include:

- **Continuous integration (CI):** developers merge small changes into a shared code base often, and every merge triggers an automatic build and test run.
- **Continuous delivery and deployment:** the software is kept in a releasable state; with continuous deployment, every change that passes the automated checks goes to production without a manual release ceremony.
- **Monitoring and logging:** the running system reports its own health, so problems are found by the team before users report them.
- **Infrastructure as code (IaC):** servers and environments are described in version-controlled files, so they can be rebuilt reliably.

DevOps is a cross-cutting practice, not a replacement for requirements work; it pairs with almost any development approach. Another **correction**: some summaries list the Disciplined Agile Delivery (DAD) framework and the Scaled Agile Framework (SAFe) as the "two main approaches" of DevOps. They are better described as frameworks for scaling agile practices across larger organizations, and either may include DevOps practices. At Pulse Fitness, DevOps matters for the requirement that go-live must not disrupt active bookings: small, automatically tested releases and live monitoring make a studio-by-studio rollout far safer than one large release.

### Custom methodologies

Few organizations follow a textbook method exactly. A custom methodology starts from a high-level framework and adapts it to the context, the system and the team. A common pattern combines OO modeling with agile delivery: use cases and a class model give structure, and short iterations deliver the system. Customizing is legitimate, but it takes discipline. Keep the *purpose* of each practice you adopt, write down what you chose and why, and review the choice at regular retrospectives. The common failure is picking only the comfortable practices (daily meetings, say) while dropping the ones that keep quality up (automated tests).

## The Unified Process

The Unified Process (UP) was developed by Grady Booch, Ivar Jacobson and James Rumbaugh, the same authors who shaped UML. It maps out when and how to use UML techniques in an OO project. It is described as two-dimensional: time runs across the **phases**, and the kind of work runs down the **workflows**. Every phase is made of iterations, and in every iteration the team may touch several workflows.

| Phase | Main purpose | Typical output |
|---|---|---|
| Inception | Decide whether the project is worth doing: make the business case, assess technical, economic and organizational feasibility, set the rough scope | Business case, feasibility findings, initial risk list |
| Elaboration | Establish the vision and architecture; capture most requirements; deal with the biggest risks first; plan in detail | Vision document, architecture baseline, risk assessment, detailed project plan |
| Construction | Build the remaining system, iteration by iteration, with configuration and change management | Working, tested increments of the system |
| Transition | Test with real users, fix defects, train, and deploy | Released system and trained users |

The workflows fall into two groups. **Engineering workflows**: business modeling, requirements, analysis, design, implementation, testing and deployment. **Supporting workflows**: project management, configuration and change management, and environment (the tools and process infrastructure for the team).

{{svg: w04a-unified-process.svg | A grid with the four Unified Process phases across the top and ten workflows down the side, with bars showing stylized emphasis and iteration boxes under each phase. | The Unified Process is two-dimensional. Phases are time; workflows are kinds of work. Requirements work peaks in elaboration but never fully stops, and implementation continues into transition.}}

Two warnings. First, phases are not workflows: Elaboration is a stretch of time, whereas Requirements is a kind of activity that runs across several phases, so "UP is waterfall with UML diagrams" is a misreading. Second, there are enhanced versions of UP that extend it past delivery with a production phase and added enterprise workflows (verify the exact list against the course text, Dennis, Wixom and Tegarden, abbreviated DWT, before you rely on it).

At Pulse Fitness, you have already done Inception work: the feasibility analysis and project charter. Elaboration would test the riskiest parts early, such as whether the payment gateway integration and the Booking state machine really work, before the team commits to building everything else.

## Choosing a methodology

No methodology is best in general. The useful question is which bet fits this project. Five factors do most of the work, and each has a reasoning rule.

1. **Requirements clarity.** Stable, well-understood requirements reward planning up front (waterfall, parallel). Fuzzy requirements need a way to learn fast: prototypes and short agile cycles.
2. **Risk and novelty.** High technical or business risk calls for methods that confront the riskiest parts early: the elaboration phase of UP, throwaway prototypes, or agile's short feedback loops. Routine, low-risk work can be planned in full.
3. **Schedule pressure.** If the business needs value early or the date is firm, favor incremental delivery (phased development, agile). If the work is stable and modular, parallel development shortens the calendar.
4. **Team size.** More people means more coordination, so larger efforts need shared structure (UP, parallel with a strong general design). Very small teams suit XP and prototyping. A single Scrum team is about ten people or fewer, and larger efforts need several teams and a scaling approach.
5. **User availability.** Prototyping and agile methods assume users or a Product Owner can engage every few days. If users are rarely available, documents reviewed at approval gates are a more realistic way to involve them.

A sixth consideration is **documentation obligations**. A fixed-price contract or a regulator that demands signed documents at each stage favors plan-driven methods. Adaptive methods can still work, but you must produce the required documents alongside the increments, and expect friction.

The methodology picker applies exactly these rules. Each of seven methods has a "sweet spot" value for each factor and a weight saying how much that factor matters to the method. For example, waterfall weights clarity heavily, throwaway prototyping weights clarity and user availability heavily, and the Unified Process weights risk heavily. The picker measures the weighted distance between your slider settings and each method's sweet spot, converts it to a fit score from 0 to 100, ranks the methods, and writes reasons for the winner: the factors it matches, and the ones where it is stretched. If the top two scores are within a few points, the picker flags a close call, which is a signal to split the work and use each approach where it fits. The model is a teaching tool built on our own illustrative weights; it makes reasoning visible but does not replace judgment about culture, skills and tools.

{{widget: methodology-picker | Load a Pulse Fitness workstream or move the five sliders, read the ranked fit and the reasons, then press Play to watch when users first see working software under waterfall and under agile delivery.}}

The timeline in the widget illustrates why schedule and feedback interact. Both lanes have eight months and the same fixed sunset date. In the waterfall lane, nobody outside the team sees working software until testing, so a requirement nobody wrote down surfaces at the very end. In the agile lane, the second sprint review already puts working screens in front of instructors, and the same requirement is absorbed in the next sprint. The six-week rework figure is an assumption for illustration, not measured data. The lesson is about *when information arrives*, not about change being cheaper in one method.

{{svg: w04a-waterfall-vs-agile.svg | Two eight-month timelines. The waterfall lane runs plan, analyze, design, build and test in sequence with rework pushing past the sunset date. The agile lane shows a working increment every two weeks with the same request absorbed in the third sprint. | The same Pulse Fitness requirement discovered at two different times. Under waterfall it appears at testing, in week 32. Under agile it appears at the second sprint review, in week 4.}}

Finally, remember that methodology choice can be made per workstream. Most real programs are hybrids: a regulated, well-understood billing integration may run plan-driven while a fast-changing member experience runs agile. A hybrid works only if the points where the workstreams meet, such as the shared Member and Booking records, are agreed early.

## Pulse Fitness worked example

Pulse Fitness has one fixed date (ClassSpot ends in 8 months) and one budget ceiling of $310,000, so the Booking & Membership System (PBMS) project can flex only on scope and method. Score three workstreams and the program as a whole. The slider values below are the analyst's judgments for this exercise; ratings run from 1 to 5, and the fit scores come from the methodology picker.

| Workstream | Clarity | Risk | Schedule pressure | Team size | User availability | Signed documents? | Best fit (score) | Runner-up |
|---|---|---|---|---|---|---|---|---|
| Member booking experience | 2 | 3 | 4 | 2 | 5 | No | Agile, Scrum with XP practices (100) | Evolutionary prototyping (88) |
| Billing and payment integration | 5 | 3 | 3 | 2 | 2 | Yes | Waterfall (94) | Parallel development (79) |
| Equipment tracking | 4 | 1 | 2 | 1 | 5 | No | Evolutionary prototyping (85) | Agile (70) |
| Whole PBMS program | 3 | 4 | 5 | 3 | 3 | No | Phased development (81) | Unified Process (78) |

The reasoning behind each row matters more than the score.

**Booking experience.** Nobody knows which flow cuts the roughly 150 monthly booking complaints, instructors are nearby every day, and the date is tight. Fuzzy requirements plus ready users plus pressure point to short feedback loops. Sensible extra step: a throwaway prototype of the waitlist screen (it scores 83 in the picker) to settle the largest unknown before the first sprint.

**Billing and payment integration.** Billing rules are well understood, the payment gateway's contract is fixed, and finance staff are busy and available only occasionally. Documentation matters because money is involved. Specify carefully and build to the specification, but still run an early technical check against the gateway's interface, the kind of risk test UP puts in elaboration.

**Equipment tracking.** It is a small, familiar inventory problem with four eager coordinators and low risk. Build a working first version with them quickly and refine it.

**The whole program.** The picker returns a close call between phased development and UP, which is the signal for a hybrid. Use UP's phase gates for governance (a go decision after Inception, an architecture baseline after Elaboration) and phased delivery for releases: Riverside first, then the other studios, which also satisfies the rule that conversion must not disrupt active bookings.

The cost of this hybrid is at the seams. Member, Booking and Membership records are shared by all three workstreams, so the shared data and interface decisions must be made early and recorded. If the seams are vague, each method will produce a part that does not fit its neighbors.

## Common mistakes

- Treating "agile" and "Scrum" as synonyms. Scrum is one agile framework; sprints, backlogs and Scrum Masters are Scrum vocabulary, while XP and Kanban are other agile approaches.
- Reading the Agile Manifesto as "no documentation, no planning, no contracts." The manifesto prefers the left-hand items but still values the right-hand ones; agile teams plan constantly, in shorter horizons.
- Declaring waterfall obsolete or agile superior without referring to the project. Waterfall fits stable, regulated or contract-driven work; agile fits uncertain, user-accessible work. Always say which factor drives the choice.
- Confusing the two prototypes. A throwaway prototype is built to answer a question and discarded; an evolutionary prototype is the first version of the product. Shipping a throwaway is a design decision made by accident.
- Mixing up UP phases and workflows. Inception, Elaboration, Construction and Transition are periods of time; requirements, design and testing are kinds of work that recur across them.

## Check yourself

{{check
q: Pulse Fitness has a stable, well-documented billing rule set, a fixed payment-gateway contract, and finance staff who are rarely available. Which approach is the best match for the billing workstream?
a: Throwaway prototyping with weekly user demos
a: A plan-driven approach such as waterfall, with an early technical check of the gateway | correct
a: Extreme Programming with an on-site customer
why: Stable requirements, a fixed external contract and scarce user time are the conditions in which up-front specification works well. The early gateway check handles the one real risk.
}}

{{check
q: Which statement about Scrum is accurate?
a: It has no defined roles, because the team is leaderless
a: It is a lightweight framework with a Product Owner, a Scrum Master and developers, and the team manages itself | correct
a: It requires pair programming and test-driven development
why: Scrum defines roles, events and artifacts but does not prescribe engineering practices; those come from approaches such as XP. Self-managing is not the same as leaderless.
}}

{{check
q: A team builds several small mock-ups of a new screen, shows them to instructors, and then deletes them before analysis and design finish. Which approach is this?
a: Phased development
a: Evolutionary prototyping
a: Throwaway prototyping | correct
a: Parallel development
why: Disposable prototypes built during analysis and design to answer requirement questions are the defining feature of throwaway prototyping.
}}

{{check
q: In the Unified Process, which description of Elaboration is correct?
a: A phase in which most requirements are captured, the architecture is baselined and the biggest risks are addressed | correct
a: A workflow that covers only writing code
a: The phase in which the system is deployed to users
why: Elaboration is a phase. Its purpose is to establish the vision and architecture and reduce risk before heavy construction begins. Deployment belongs to Transition.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 or 4 students.

Renee Okafor has asked the PBMS team for a methodology recommendation on three further workstreams: (1) a waitlist and reminder-notification feature aimed at lowering the roughly 12 percent no-show rate, (2) a cross-studio reporting dashboard for the corporate operations lead, and (3) migration of membership, booking history and equipment records out of ClassSpot, FitBill and the paper binder. Assume the same 8-month fixed date.

**Steps**

1. (0 to 5 minutes) Assign each workstream a rating from 1 to 5 for clarity, risk, schedule pressure, team size and user availability, and decide whether signed documents are required. Write one sentence of justification for each rating. Record your ratings.
2. (5 to 15 minutes) Enter the ratings in the methodology picker, one workstream at a time. Note the best fit, the runner-up and the reasons the picker gives.
3. (15 to 22 minutes) Decide whether you agree with each result. Where you disagree, say which rating or rule you would change and why. Mark any workstream where the top two scores were a close call.
4. (22 to 27 minutes) Write a short recommendation memo to Renee: one method per workstream, the main reason, the main risk and the seam where two workstreams must agree on shared data.
5. (27 to 30 minutes) Swap memos with another team and challenge one recommendation with a question beginning "What if."

**Deliverable:** a one-page memo with a ratings table for the three workstreams, a recommendation and reasons for each, and one named risk with a mitigation.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Each method is described correctly (phases, strengths, limits) and the recommendation follows from the ratings and rules taught in this lecture, including the correct role of each factor. | 10 |
| Pulse Fitness fit | Ratings and reasons are grounded in the case: the fixed date, the budget, stakeholders such as instructors and front-desk staff, and the shared Member and Booking data. | 8 |
| Clarity | The memo is readable by a non-specialist sponsor, names a trade-off honestly, and gives a specific risk with a mitigation. | 7 |

## Summary

A methodology is an agreed pattern for moving through the SDLC, and it answers two separate questions: how the problem is decomposed (by process, by data or by object) and how the work is ordered and paced (plan-driven or adaptive). Waterfall and parallel development are structured and plan-driven, with real advantages in stable, documented, contract-driven work and real costs when requirements move. RAD methods (phased development, evolutionary prototyping and throwaway prototyping) get working pieces to users sooner. Object-oriented analysis and design is use-case driven, architecture-centric and iterative. Agile rests on four values and twelve principles; XP supplies engineering discipline, and Scrum is a lightweight framework with a Product Owner, a Scrum Master, developers and self-managing teams. DevOps joins development and operations, custom methodologies tailor all of this to context, and the Unified Process organizes OO work into four phases and a set of workflows. Choosing among them means weighing clarity, risk, schedule, team size, user availability and documentation duties, and most large programs end up as reasoned hybrids.

## What's next

Lecture 4B, Requirements determination, moves from how to organize a project to what it must do. You will separate functional from non-functional requirements, learn what makes a requirement good, and compare the five main gathering techniques (interviews, joint application design, questionnaires, document analysis and observation). Methodology matters there too: a plan-driven project gathers requirements once and in depth, while an agile project keeps gathering them in every sprint.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*: the chapter on methodologies (course reading for this week) covers structured design, RAD, agile and the Unified Process.
- The Agile Manifesto and its twelve principles (2001): the primary text for the values and principles discussed above.
- Schwaber and Sutherland, *The Scrum Guide*: the authoritative short definition of Scrum's accountabilities, events and artifacts.
- McCarthy, R., *Agile*: an introductory book on agile project management that also touches on Kanban, lean thinking and Scrum.
