---
week: 3
lecture: b
title: Introduction to systems analysis and design: the SDLC and analyst roles
status: deck-based
minutes: 60
objectives: CO-1, CO-2
---

## Overview

Every information system that an organization builds, buys or replaces moves along the same four-phase path, called the systems development life cycle (SDLC): planning, analysis, design and implementation. This lecture tours all four phases and shows, for each one, the question it answers, the steps inside it and the deliverable it hands to the next phase. You will see that the phases refine one idea gradually, using a single Pulse Fitness requirement, a real waitlist, that starts as a sentence and ends as tested software. You will then meet the five analyst roles (business analyst, systems analyst, project manager, infrastructure analyst and change management analyst) and learn which kind of problem each one owns. Finally, you will examine the goal that ties everything together: the analyst's job is to create value for the organization, not to build the most impressive system. The interactive element at the end lets you walk the cycle, match tasks to roles and test features against real Pulse problems. Lecture 3A covered the planning phase in depth, so this lecture is the map of the whole journey.

## Why it matters

On the first day of a project, the owner does not ask for a class diagram. She asks what happens next, who is needed and when she will be able to say yes or no. The SDLC gives you the answer: four phases, each ending in a deliverable that decision makers can review. The role list tells you whom to bring in and when, because forgetting the infrastructure analyst until the Wi-Fi fails, or the change management analyst until the instructors push back, are ordinary and expensive mistakes. The value test keeps you from spending a fixed budget and a fixed deadline on features that answer no problem. At Pulse, with eight months, a $310,000 ceiling and four studios of staff to win over, a shared map of phases, roles and value is what lets a very small team stay organized.

## Learning objectives

- Name the four SDLC phases and state, for each one, the question it answers, its steps and its deliverable. (CO-1)
- Explain gradual refinement by tracing one Pulse requirement through all four phases, and say why the phases overlap and repeat in practice. (CO-1)
- Distinguish the five analyst roles by focus and core skills, and assign a Pulse task to the role that task needs. (CO-1)
- Apply the value test to a feature request and explain why the analyst's goal is organizational value rather than a wonderful system. (CO-2)

## Key terms

- **Systems development life cycle (SDLC)**: the process of figuring out the ways an information system (IS) can serve business needs, then designing it, building it and delivering it to its users, organized into four phases.
- **Deliverable**: a tangible product of a step or phase, such as a feasibility analysis or a system specification, that others can review and build on.
- **Gradual refinement**: the property of the SDLC by which each phase makes the answer from the earlier phase more specific, and later phases revisit and sharpen earlier estimates.
- **Business value**: the benefit an organization gets from a system, which for most companies means more profit through higher revenue or lower cost and for government and not-for-profit bodies means mission results measured in their own terms.
- **System proposal**: the analysis-phase deliverable, a statement of the requirements and business models for the new system, presented to the sponsor and other senior stakeholders.
- **System specification**: the design-phase deliverable, the collected design documents handed to the programmers (or to a vendor) for construction.
- **Business analyst**: the analyst who focuses on the business issues around a system, such as the value it will create and how processes could improve.
- **Systems analyst**: the analyst who focuses on the information-system issues, such as how IS can improve the business, how the new system will work and whether IS standards are met.
- **Infrastructure analyst**: the analyst who focuses on how the system fits the organization's technical infrastructure of hardware, software, networks and databases.
- **Change management analyst**: the analyst who focuses on the people issues of installation: documentation, support, training and overcoming resistance to change.
- **Project manager**: the person responsible for delivering the project on time and on budget, with the benefits the sponsor expects, by planning, staffing and leading the team.
- **Methodology**: an organization's formalized approach for carrying out the SDLC, which differs from other methodologies in the order and emphasis it gives the phases.

## The SDLC and the analyst's real goal

Every system project answers the same big question in four stages: why build it, what must it do, how will it work, and how do we get it into people's hands. The SDLC is the name for those stages. Each **phase** is made of **steps**, each step uses **techniques** (interviews, models, tests and so on), and the techniques produce **deliverables**. That ladder, phase to step to technique to deliverable, is worth remembering, because every phase you meet in this lecture follows it.

{{svg: w03b-sdlc-phases.svg | Four columns for the SDLC phases planning, analysis, design and implementation. Each column shows the phase question, its steps and its green deliverable box. A band under the columns reads gradual refinement, from a need to a requirement and a model, a specification and a working system, and a dashed arrow returns from implementation to planning | The four SDLC phases with their steps and deliverables. The dashed arrow reminds you that a live system keeps changing and starts new passes.}}

The person at the center of this process is the **systems analyst** in the broad sense: someone who studies a business situation, spots opportunities for improvement and designs an information system to capture them. Notice the order. The analyst starts from the business, not from the technology. When Renee Okafor, the owner of Pulse Fitness, learns that ClassSpot will end its small-business tier in eight months, she does not ask for a database. She asks what the company should do. The analyst's first job is to turn that pressure into a decision she can make.

That brings us to the most important idea in this lecture. **The analyst's goal is to create value for the organization, not to deliver a wonderful system.** For most companies, value means more profit: more revenue, lower costs or both. Government agencies and not-for-profit organizations measure value differently, for example in services delivered or mission outcomes, but the principle holds. A technically elegant system that nobody uses, or whose cost exceeds what it brings in, has created no value. A modest system that removes about 150 booking complaints a month, keeps members from leaving and lets Pulse open its Northside studio has created plenty.

Why does this need saying? Because analysts and developers are drawn to impressive things. Imagine an instructor asks for wearable heart-rate sync so members can see their data after class. It would be a pleasant feature, and it might make the system more wonderful. But the Pulse case lists the problems that justify the project: the ClassSpot deadline, booking chaos, no equipment visibility, three disconnected tools and growth blocked. Wearable sync answers none of them, and it would draw on the same $310,000 and the same eight months. The value question is not "is it good?" but "which problem does it answer, and how will we know?" We will turn that into a small test at the end of the lecture.

How would Pulse know the system created value? Value comes in two forms. *Tangible* value can be measured, usually in money or in counts that stand in for money. The case gives two: booking complaints, now about 150 a month with a target under 40 after the new system, and the no-show rate, now about 12 percent with a typical target of 6 to 8 percent once a working waitlist and reminders exist. Every empty seat that a waitlisted member fills is revenue that was walking out the door. *Intangible* value, such as member goodwill, instructor confidence and the ability to open Northside without a patchwork of tools, is real but harder to price. Record both, and never let the intangibles excuse a lack of measures. Notice that these targets are set in planning, before any requirement exists. They are the yardstick that everything built later is judged against.

One more reason for a life cycle: it creates checkpoints. At the end of each phase a deliverable exists that decision makers can read, question and approve or stop. Problems found at a checkpoint are cheaper to fix than the same problems found after construction, because less has been built on top of the mistake. The SDLC is a way of making decisions at the right time with the right amount of information, not a paperwork ritual.

## Planning and analysis: the why, the who and the what

### Planning: why build it, and how will we go about it?

Planning answers two linked questions. The first is why the organization should build a system at all, and the second is how the team will go about building it. The phase has two steps. **Project initiation** identifies the business value, asks for a feasibility analysis, and ends with an approval decision. **Project management** begins once the project is approved: the project manager builds a workplan, staffs the project and puts the supporting tools in place. The deliverables are a system request with its feasibility analysis, and then the project plan.

Lecture 3A went through initiation, feasibility and the business case in detail, so here we only need the shape. For Pulse, planning runs in the first two months of the case timeline. It produces a request that names Renee as sponsor, a feasibility analysis that compares doing nothing with a stopgap and the full Pulse Booking and Membership System (PBMS), and a project plan built around two facts that do not move: the eight-month ClassSpot deadline and the $310,000 one-time budget ceiling.

### Analysis: who, what, where and when

Analysis asks who the users are, which tasks the system must handle, and the places and times of use. It does not yet ask how the system will be built. It has three steps:

1. **Analysis strategy.** The team decides how to study the problem. A key move is to describe the current process, the **as-is** system, and the wanted process, the **to-be** system, and to decide how much weight each deserves. At Pulse the as-is system is ClassSpot, FitBill and a paper equipment binder; the to-be system is one integrated system.
2. **Requirements gathering.** The team elicits what is needed, develops a concept for the new system and builds business models that show how the work will run if the system exists. Lecture 4B covers the gathering techniques, and the lectures after it cover the models.
3. **System proposal.** The concept and models go to the sponsor and other senior stakeholders, who rule on whether the project goes forward.

The deliverable is the **system proposal**. Notice that it contains requirements and models and is addressed to decision makers, not programmers. It is a business document first.

Here is how the three questions play out at Pulse. *Who?* Members, front-desk associates, instructors, personal trainers, equipment coordinators, studio managers and corporate operations. *What?* Book a class with a waitlist, check a member in quickly, log an equipment problem, see utilization across studios. *Where and when?* Four studios, with a front desk that handles about 180 check-ins on a weekday and about 250 on a weekend day, on tablets or kiosks.

Three documents with similar names cause constant confusion, so keep them apart by asking who reads each one and what that reader decides. The **system request** comes out of planning; the business sponsor writes it, the approval committee reads it, and the decision is whether to spend effort on a feasibility analysis. The **system proposal** comes out of analysis; the sponsor and other senior stakeholders read it, and the decision is whether the project continues. The **system specification** comes out of design; the programmers or the vendor read it, and the decision it supports is how to build or configure the system. Ask for a study, ask for a go, hand over a blueprint.

A habit worth building early is keeping analysis at the level of what, not how. "The system promotes the first waitlisted member when a spot opens" is an analysis statement. "A database trigger updates a table" is a design decision. The distinction matters because requirements stated as technology choices close off options before anyone has compared them, and because the sponsor can judge the first statement and cannot judge the second.

## Design and implementation: the how and the build

### Design: how will the system operate?

Design turns the approved concept into a specification of how the system will operate: the hardware, software and network, the user interface, the forms and reports, and the databases and files it needs. The deliverable is the **system specification**, a collection of design documents handed to the programmers (or, for a purchased package, to the vendor and the configuration team). The pieces of design work, in a typical order, are:

- **Design strategy**: will the system be built in-house, outsourced to another company, or bought as a packaged product? This is where Pulse's open build, buy or outsource question gets answered, which the case places around Month 4.
- **Architecture design**: the hardware, software and network infrastructure the system will run on.
- **Interface design**: the screens, forms and reports people will use.
- **Database and file specification**: what data is stored and how it is organized.
- **Program design**: what each program or class must do, so that programmers can write it.

Textbooks group these slightly differently, so see the course textbook for its exact list of design steps; the pieces above are what matters. Pulse gives design some sharp constraints. Wi-Fi exists at all studios but was not built for a business-critical system, so the architecture cannot assume enterprise-grade connectivity. The data model must add a fifth studio without a redesign. Front-desk staff turn over often, so the interface must be fast to learn.

### Implementation: built, installed and supported

Implementation is where the system is actually built or purchased and put to work. It has three steps:

1. **Construction.** The system is built and tested to confirm that it performs as designed.
2. **Installation.** The old system is switched off and the new one switched on. This step includes a conversion plan (how the organization moves from the old system to the new one), training, and a change management plan.
3. **Support plan.** The plan for keeping the system supported and repaired once it is live.

The deliverable is the working system together with its support plan. Implementation usually draws the most attention because it is often the largest share of the effort and money, but that is a reason to protect the earlier phases rather than to hurry them: a requirement misunderstood in analysis becomes code written, tested and trained before anyone notices.

Pulse shows why installation is a real step and not an afterthought. The case forbids disruption to active bookings during go-live, so the conversion has to be phased or run in parallel rather than flipped overnight. About twenty front-desk associates and about thirty-five instructors must learn the new tools, and the front desk turns over often, so the training must be easy to repeat. And someone has to own the question "who do we call when the check-in console fails during a busy weekend?" That is the support plan.

## Gradual refinement: one idea through four phases

Two points about the SDLC are easy to miss. First, it describes in general how information-system projects move from start to finish; it is a map, not a rigid script. Second, it is a process of **gradual refinement**: every phase takes what the previous phase produced and makes it more specific, and later phases revisit and sharpen the estimates and decisions made earlier.

The best way to see this is to follow one idea all the way through. Take the waitlist, the feature Pulse's members and managers complain about most.

{{svg: w03b-waitlist-thread.svg | Four stacked rows for the four SDLC phases, all about the Pulse waitlist. Planning states a one-sentence business need. Analysis states requirement FR-03 with an excerpt of the Booking state machine: Requested to Waitlisted on capacityChecked when the class is full, and Waitlisted to Confirmed on spotOpened when the member is next in line. Design records an ordering rule and a promoteNext step. Implementation records a test and training | One idea, four levels of detail. Each phase turns the previous deliverable into something more specific and more testable.}}

- **Planning.** The system request says that ClassSpot has no real waitlist, so classes silently overfill and members complain. It is a business need in a sentence. Nobody could build from it yet.
- **Analysis.** The need becomes requirement FR-03 (the "FR" stands for functional requirement): the system promotes the first waitlisted member when a spot opens and notifies them. A model adds the Booking transition Waitlisted to Confirmed on the event spotOpened, with the guard [next in line]. Now two analysts could check it and test it.
- **Design.** The requirement becomes a specification: how the waitlist is ordered, which step runs when a booking is cancelled, what the booking screen shows a waiting member. A programmer could code from this.
- **Implementation.** The specification becomes software and a test: fill a class, cancel one booking, check that the first member in line is confirmed and notified. Training tells the desk what a waitlisted member sees.

Look closely at the analysis row and you can spot a **gap in the case**. The case packet says Elite members get a priority waitlist, and the Booking machine says a spot goes to the member who is "next in line," but nothing says how the order is set. Is it purely first come, first served, or does tier come first? An analyst cannot silently invent that rule. The gap has to be raised with the sponsor and recorded as an open requirement, and it has to be closed before design, because the design (the row below) needs the answer. That is gradual refinement in action: a vague phrase from an early phase turns into a question the next phase cannot avoid.

There is a practical reason the requirement carries a number. As an idea is refined it changes form: a sentence in the request, a requirement and a model in analysis, a specification in design, a test in implementation. If those pieces are not connected, nobody can later answer "which test checks this requirement?" or "if the sponsor changes this requirement, what else must change?" A stable identifier such as FR-03 is the thread that ties them together. Lecture 5A calls this practice traceability, and the worked example below shows its payoff.

### Phases overlap and repeat

Drawn on a slide, the phases look like four boxes in a row. In a real project they overlap. The case's indicative timeline shows it:

| SDLC phase | Case timeline entries | Window |
|---|---|---|
| Planning | Project initiation, feasibility, planning | Months 1 to 2 |
| Analysis | Requirements determination; use-case, class and behavioral models | Months 2 to 4 |
| Design | Design-strategy decision; architecture, data and interface design | Months 4 to 6 |
| Implementation | Construction and testing; installation and conversion by studio | Months 5 to 8 |

Requirements work starts in Month 2 while planning is finishing; the design-strategy decision lands in Month 4 while the analysis models are being completed; construction begins in Month 5 while design is still going. The overlaps are deliberate, not sloppy, because waiting for a perfect finish to each phase would cost months Pulse does not have. The cycle also repeats: after go-live, Pulse will want changes, and the Northside studio will bring a new round of requests. Each of those starts another pass, with the live system as the starting point. How much the phases overlap and how often they repeat is exactly what separates one development methodology from another, and Lecture 4A takes that up.

## The five analyst roles

Large projects split analysis work across several specialists. The textbook describes five roles. In a small team one person often wears several hats, as the Pulse analyst will, but you still need to know which hat a task calls for, because each role asks a different question.

| Role | Focus | Core skills | A Pulse task |
|---|---|---|---|
| Business analyst | Business issues: the value the system creates and how processes could improve | Business knowledge, process thinking, interviewing, building a business case | Estimating what a working waitlist is worth in kept members and refilled seats |
| Systems analyst | Information-system issues: how IS can improve the business, how the new system works, and keeping to IS standards | Modeling, requirements, design, knowledge of IS standards | Deciding how one member record will flow between booking and billing |
| Infrastructure analyst | Fit with the technical infrastructure: hardware, software, networks and databases | Networking, databases, hardware and software products, performance | Checking that tablets at the Harbor studio can reach the booking database over its Wi-Fi |
| Change management analyst | The people side of installation: documentation, support, training and resistance to change | Communication, training, documentation, facilitation, stakeholder management | Planning how to win over instructors who worry about losing their regulars |
| Project manager | Delivery: on time, on budget, with the benefits the sponsor expects | Planning, scheduling, leading a team, budget and risk control, reporting | Telling Renee whether the Month 8 date still holds when analysis runs two weeks late |

Two cautions. First, a role is a hat, not a person and not a rank. A five-person team may have six hats; a one-person team has all five. Second, the same word "analyst" is used both for the whole family and for the systems analyst specifically, and different employers use different titles. Read the focus, not the title.

## Roles working together and the value test

No role can finish its work alone, and the phases show why. The matrix below is a teaching guide to which role usually carries the most weight in which phase. It is not a rule from the textbook, and real teams vary.

{{svg: w03b-role-matrix.svg | A grid of five analyst roles by four SDLC phases. The business analyst leads planning and analysis. The systems analyst leads analysis and design. The infrastructure analyst leads design and implementation. The change management analyst leads implementation. The project manager manages the whole project in every phase | Typical emphasis of each role by phase. The project manager spans every phase; the others rise and fall.}}

Notice that every role has a stake in more than one phase, so there are hand-offs. The business analyst's value estimate in planning feeds the systems analyst's requirements in analysis. The infrastructure analyst needs the requirements early, not at the end, because a performance target such as check-in speed shapes the network and hardware choices. The change management analyst needs to be in analysis, not just in implementation, because instructor resistance is cheaper to address when a requirement is still being shaped.

### What makes the roles work together

You can reason your way to the success factors from what goes wrong. Teams struggle when they do not share a goal, so the first factor is a goal stated as business value, in terms the sponsor would recognize. They struggle when words mean different things to different people, so the second factor is a common vocabulary: shared models and numbered requirements such as FR-03 give everyone the same thing to point at. They struggle at hand-offs, so the third is explicit deliverables: each role knows what it receives and what it must hand on. They struggle when the awkward roles join late, so the fourth is early involvement of the infrastructure and change management analysts. And they struggle when nobody is accountable, so the fifth is a project manager who owns the schedule and a sponsor who owns the value.

### The value test

Because the goal is value, a feature request should pass three questions before it earns a place in the plan:

1. **Which problem does it answer?** Point to a stated problem in the case or the business case. If you cannot, the request may be a nice idea, but it is not yet justified.
2. **How will we know?** Name a measure: a complaint count, a no-show rate, hours saved, a studio opened. A benefit nobody can check is only a hope.
3. **What does it cost?** Every feature competes for the same budget, the same calendar and the same attention. At Pulse, that means $310,000 and eight months.

Apply it to the loyalty points program someone will inevitably suggest. It answers none of the five case problems, so it fails the first question, and the case lists it as out of scope. It is not a terrible idea, but it is not a value-creating part of this project. Note what the test does not say: it does not say that quality, usability or design polish are worthless. An interface that a new front-desk associate can learn in an afternoon directly reduces training cost, so that quality creates value. What the test rejects is quality, or features, pursued for their own sake.

Finally, a word that links to the next lecture. A **methodology** is an organization's formalized way of carrying out the SDLC. All of them go through planning, analysis, design and implementation in some form; they differ in the order they give the phases and how much they overlap and repeat them. Lecture 4A surveys the families.

{{widget: sdlc-cycle | Three tabs: walk the four SDLC phases and watch the Pulse waitlist idea get more specific; match eight Pulse situations to the analyst role they need, with a role-skill matrix; and tick features to see which case problems they answer and which answer none}}

## Pulse Fitness worked example

This example follows a real request through the SDLC and the roles. Start with the whole project, then zoom in on one change.

| Phase | Question at Pulse Fitness | Deliverable at Pulse Fitness | Usually led by | Window |
|---|---|---|---|---|
| Planning | Is replacing ClassSpot worth it, and what is the plan? | System request, feasibility analysis, business case, project plan | Business analyst, project manager | Months 1 to 2 |
| Analysis | Whom must PBMS serve and what must it do? | System proposal: requirements such as FR-03, as-is and to-be views, models | Business analyst, systems analyst | Months 2 to 4 |
| Design | Build, buy or outsource? How do architecture, screens and data work? | System specification | Systems analyst, infrastructure analyst | Months 4 to 6 |
| Implementation | Is PBMS built, tested, installed studio by studio and supported? | Working PBMS, conversion and training plans, support plan | Infrastructure analyst, change management analyst, project manager | Months 5 to 8 |

Now suppose that in Month 3 the instructors ask that their regular students get first claim on spots freed from a full class. How does the analyst respond?

**Value test.** Which problem does it answer? Instructors are worried about losing regulars, which touches adoption, but the request also pulls against the Elite tier's priority waitlist and against fairness to other members. How will we know it helps? Pulse could track instructor retention and member complaints. What does it cost? It complicates the ordering rule behind FR-03, which the case has not yet defined.

**Where the change lands.** The request is not a small tweak, because it travels through every phase:

| Phase | What changes | Role most involved |
|---|---|---|
| Planning | The sponsor must decide whether this is in scope; it may shift the schedule or budget | Project manager, with Renee Okafor |
| Analysis | FR-03 and the guard [next in line] must be redefined, and the rule written down | Business analyst, systems analyst |
| Design | The waitlist ordering and promoteNext logic must change | Systems analyst |
| Implementation | New tests; training for desk staff who must explain the rule to members | Change management analyst |

**Recommendation.** The analyst does not say yes or no alone. She records the request as a change to FR-03, lays out the choices (tier first, first come first served, or a limited regulars rule), notes the effect on each stakeholder group, and brings the decision to the sponsor with her recommendation. The decision is Renee's because the rule shifts value between groups of members and instructors. Until she decides, the open question stays visible in the requirements, not buried in code. That one request touched four phases and four roles, and it started from a sentence about regulars, which is a good picture of the SDLC.

## Common mistakes

- **Treating the phases as sealed walls.** Students draw four boxes and assume each must be 100 percent finished before the next begins. Real projects overlap phases, as the Pulse timeline does, and later phases routinely send questions back to earlier ones.
- **Treating implementation as "writing the code."** Construction is one of three steps. Installation, which includes conversion and training, and the support plan are part of the same phase, and at Pulse they carry the most organizational risk.
- **Mixing up analysis and design.** Analysis says what the system must do and who it serves; design says how it will do it. Writing "stored in a relational table" into a requirement is a design decision made too early.
- **Measuring success by how impressive the system is.** The goal is value. A feature that answers no problem, such as loyalty points or wearable sync at Pulse, spends the budget without creating value, however good it looks.
- **Assuming one role means one person, or that only the systems analyst matters.** Roles are hats. The infrastructure and change management roles are often the ones forgotten until late, and forgetting them is a common cause of rework and rejected systems.

## Check yourself

{{check
q: Which deliverable ends the analysis phase?
a: The system request with its feasibility analysis
a: The system proposal | correct
a: The system specification
a: The support plan
why: Analysis ends with the system proposal, which holds the requirements and business models and goes to the sponsor, who decides whether the project continues. The system request belongs to planning, the specification to design and the support plan to implementation.
}}

{{check
q: Instructors fear losing their regulars, and someone must plan training, user guides and a strategy for resistance before go-live. Which role does this task need?
a: Business analyst
a: Infrastructure analyst
a: Change management analyst | correct
a: Project manager
why: Training, documentation, support and overcoming resistance to change are the focus of the change management analyst. The project manager would schedule the work, but the people-side content belongs to this role.
}}

{{check
q: A team member proposes adding a loyalty points program because members would enjoy it. Which response best reflects the analyst's goal?
a: Add it, because a more impressive system is a better system
a: Ask which listed problem it answers, how we would measure it, and what it costs the budget and schedule | correct
a: Reject it, because new features are never worth adding
why: The analyst's goal is organizational value. The value test asks which problem a feature answers, how the benefit will be measured and what it costs, so a feature can be judged on evidence rather than on how appealing it is.
}}

{{check
q: What does it mean to say the SDLC is a process of gradual refinement?
a: Each phase must be fully finished before the next may start
a: Each phase makes the previous deliverable more specific, and later phases revisit and sharpen earlier estimates | correct
a: The phases are repeated until the system has no defects
a: Early phases are rough drafts that later phases discard
why: Planning gives a need, analysis a testable requirement and model, design a specification and implementation working software, and each later phase can send questions back. It is a progression of detail, not sealed steps and not throwaway drafts.
}}

## In-class activity

**Scenario.** It is Month 2 at Pulse Fitness. The steering group meets next week, and you are the only analyst. You have a pile of project artifacts, a list of tasks to hand out, and four feature requests that arrived by email. Use only the case packet plus clearly labeled assumptions.

**Team size:** 3 to 4 students.

**Steps** (30 minutes):

1. (Minutes 0 to 7) Place these eight artifacts in the SDLC phase that produces them and name the deliverable each belongs to: the system request, a description of how the front desk checks in members today, the Booking state machine, a wireframe of the check-in console, a training plan for instructors, the project plan, a recommendation to build or buy, and a test of waitlist promotion after a cancellation.
2. (Minutes 7 to 15) Assign each of six tasks to the analyst role it needs and name one other role that must be consulted: estimating the value of fewer no-shows; checking whether the studio Wi-Fi can carry tablet check-ins; deciding how booking and billing share a member record; planning how to introduce the system to front-desk staff; re-planning after analysis falls two weeks behind; writing the requirement for waitlist promotion.
3. (Minutes 15 to 22) Run the three-question value test on the four emailed requests: a member notification when a waitlist spot opens, loyalty points, wearable heart-rate sync, and a one-page equipment problem log for coordinators. Rank them and say which problem each answers.
4. (Minutes 22 to 27) Choose the phase that deserves the most scrutiny if the owner later proposes a feature that predicts which members will not show up, and defend your choice using Pulse facts. Then write one success factor for the five roles working together, tied to a specific Pulse risk.
5. (Minutes 27 to 30) Swap with another team and mark one place where their reasoning is generic rather than Pulse-specific.

**Deliverable:** one page with the artifact-to-phase table, the task-to-role table, the value-test ranking, the scrutiny choice with its reasons, and one success factor, submitted by the team.

**Rubric** (25 points):

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Artifacts match the right phase and deliverable; roles match each task's focus; the value test is applied with all three questions | 10 |
| Pulse Fitness fit | Uses case facts such as the Month 8 deadline, the $310,000 ceiling, the Wi-Fi limitation, instructor attachment and front-desk turnover; labels any assumption | 8 |
| Clarity | Choices are justified in plain sentences; the success factor names a specific risk; the page is concise and organized | 7 |

## Summary

The SDLC is the shared map of an information-system project. Planning asks why and how, and produces a feasibility analysis and a project plan. Analysis asks who, what, where and when, and produces the system proposal. Design asks how the system will operate and produces the system specification. Implementation builds, installs and supports the system, and produces the working system and a support plan. The phases refine one idea gradually, as the Pulse waitlist showed, and in practice they overlap and repeat. Five roles share the work: the business analyst on value, the systems analyst on the information system, the infrastructure analyst on the technical fit, the change management analyst on people and the project manager on delivery. Underneath it all sits one goal: create value for the organization, tested by asking which problem a feature answers, how we will know and what it costs.

## What's next

Lecture 4A, Systems development methodologies, takes the SDLC you now know and asks how organizations actually run it. You will meet the families of methodology, from sequential approaches to rapid and adaptive ones, and learn how they differ in the order, overlap and repetition of the four phases, and how to justify a choice for a given project. Before then, read the textbook chapters for this week and bring questions about Assignment 1, which is due at the start of the next week.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the assigned reading for this week: the SDLC and its four phases, the steps and deliverables of each phase, and the analyst roles.
- Pulse Fitness Case Packet v1.0 for every company fact, the project timeline, the constraints and the stakeholder list used here; the Pulse design decisions in the waitlist example are illustrative.
