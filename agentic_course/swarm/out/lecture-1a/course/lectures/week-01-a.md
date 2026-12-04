---
week: 1
lecture: a
title: Welcome, how the course works, and the Pulse Fitness case
status: deck-based
minutes: 60
objectives: CO-1, CO-11
---

## Overview

IST 420 teaches systems analysis and design: the craft of understanding a business problem well enough to specify, model and design the information system that solves it. This first lecture explains how the course runs, so that the weekly rhythm, the graded work and the policies hold no surprises later. It then introduces Pulse Fitness, a fictional chain of four boutique fitness studios that serves as the single case for the whole semester. Pulse is about to lose the app that runs its class bookings, and it already operates on three tools that do not talk to each other. You will play the systems analyst who helps Pulse replace that patchwork with one system, the Pulse Booking & Membership System (PBMS), before a deadline eight months away that does not move. By the end you can plan your own weeks of work and summarize the case accurately from its numbers.

## Why it matters

A systems analyst is hired into a situation that already exists: a company, a deadline, a budget and a set of people with competing interests. The first professional skill is to read that situation accurately, separating what is known from what is assumed and what nobody has decided yet. This lecture lets you practice that skill on the case packet before any modeling begins, because every later diagram inherits whatever misreading you make now. The second skill is managing your own work against a calendar of overlapping deliverables, which every analyst does on a real project. A clear course map and an honest look at workload turn the semester from a surprise into a plan.

## Learning objectives

- Use the weekly rhythm and the week overview to plan when each lab and assignment opens and falls due, and identify the weeks that carry the most work at once. (CO-1)
- Describe the course as the four phases of the systems development life cycle (SDLC) and name the kind of Pulse Fitness artifact each phase produces. (CO-1)
- Summarize Pulse Fitness (company, four studios, three disconnected tools, the eight-month ClassSpot deadline and the PBMS scope) using figures from the case packet. (CO-11)
- Classify statements in the case packet as fact, constraint, assumption or open decision, and name a stakeholder whose interests each one affects. (CO-11)

## Key terms

- **Systems analyst**: the person who investigates a business need, models it precisely, and translates between the business and the people who build the system.
- **Systems development life cycle (SDLC)**: the repeating process of working out how an information system can serve a business need, then designing, building and delivering it; its four phases are planning, analysis, design and implementation.
- **Stakeholder**: any person or group affected by the system or able to affect the project, whether or not they hold formal power.
- **Sponsor**: the stakeholder who authorizes and funds the project and expects its results; at Pulse Fitness this is the owner and general manager, Renee Okafor.
- **Pulse Booking & Membership System (PBMS)**: the single integrated system the course project designs, covering membership, class booking, check-in, equipment tracking and reporting.
- **Scope**: the boundary of what the project will and will not deliver, written down so that stakeholders stop assuming different ones.
- **Constraint**: a limit the project must live within and cannot change, such as a fixed date or budget ceiling.
- **Assumption**: something the project treats as true without having confirmed it, so it carries risk until it is checked.
- **Case packet**: the shared document that states the Pulse Fitness facts, numbers and rules; every assignment, lab and exam draws on it.
- **Work window**: the stretch of weeks from the week a lab or assignment is assigned to the week it is due, during which you can do the work.

## How the course works: the weekly rhythm

Every week has two lectures, labeled A and B. A lecture is a package, and each piece does a different job.

| Piece | What it is | Graded? |
|---|---|---|
| Lecture page | The notes you are reading: overview, key terms, concepts, a worked Pulse Fitness example, common mistakes | No, but quizzes draw on it |
| Narrated video | A walkthrough of about an hour that follows the page in the same order, with a script and transcript | No |
| Check yourself | Three to five questions with instant feedback and an explanation of every answer | No, deliberately |
| Interactive figure | A widget or diagram you can manipulate, such as the course map below | No |
| Team activity | A 30-minute Pulse Fitness exercise done with a team in class, scored out of 25 | Yes, in the participation component |

Around the lectures sit the other pieces of the course. A weekly quiz draws on both lectures of its week. Labs are short Python projects that build the kind of tool an analyst relies on. Assignments are written Pulse Fitness deliverables. A discussion prompt on Canvas, the learning management system, asks one question a week. Two exams, a midterm and a final, close out the first half and the whole course.

The check-yourself questions are ungraded on purpose. Answering them costs nothing, and a wrong answer there is information about what you do not know yet, delivered while you can still fix it. The quiz is where the same ideas count, so treat the check-yourself block as a free rehearsal.

### A sensible order for a week

1. Read or watch both lectures before the matching class, so the team activity is practice and not first contact.
2. Answer the check-yourself questions and reread any section you missed.
3. Bring your questions to class and do the team activity with full effort, since it is scored.
4. Take the weekly quiz after Lecture B, while the material is fresh.
5. Start the open lab or assignment on the day it is assigned, not the day it is due.
6. Post your discussion response, and read a classmate's.

A three-credit course expects roughly nine hours a week in total: about two and a half in class and about six and a half outside it. Weeks with a major deliverable run higher, which is why the course-map widget later in this lecture matters.

### This week

Week 1 is light on content and heavy on setup. Lab 00, the environment setup, and Quiz 1 belong to this week; the week overview shows exact due times. The discussion prompt asks you to pick a system you use daily and name its boundary, two inputs, two outputs and one thing that sits in its environment instead of inside it. Lecture 1B supplies the vocabulary to answer it.

## The course map: one case, one arc

The course follows the systems development life cycle. The SDLC is the repeating process of working out how an information system can serve a business need, then designing, building and delivering it. It has four phases. **Planning** asks why the system should be built, whether it is feasible and who authorizes it. **Analysis** asks what the system must do and models that precisely. **Design** decides how it will do it: architecture, data and interface. **Implementation** builds, tests, installs and supports it. These phases are not strictly sequential in practice, and in Week 4 you will compare methodologies that run them in very different orders. Every methodology still has to answer the four questions.

{{svg: w01a-course-map.svg | A strip of numbered weeks grouped into Foundations, Planning, Analysis, Design and Implementation, with a box under each group naming what is taught and the Pulse Fitness artifacts produced, and a banner listing what happens every week | The semester as the SDLC. Weeks 1 and 2 build vocabulary, then each phase produces a Pulse Fitness artifact; the midterm sits in Week 9 and the final follows Week 15.}}

Walk through the map from left to right.

- **Foundations (Weeks 1 and 2).** You learn the vocabulary of systems and technology, and how technologies spread through organizations and society. No Pulse artifact yet; you set up your tools and learn the case.
- **Planning (Week 3).** The SDLC in context, feasibility and the business case. The first assignment turns these into a feasibility analysis and project charter.
- **Analysis (Weeks 4 to 7).** Methodologies, then requirements determination, then models. You will draw use-case diagrams, class diagrams and behavioral diagrams in the Unified Modeling Language (UML), a standard notation that is a family of diagram types, not one diagram. Each type answers a different question about the same system. The course takes the object-oriented approach: it models a system as interacting objects with attributes, operations and states.
- **Design (Weeks 8 to 13).** Verifying the models, then layers, coupling and cohesion, design strategy (build, buy or outsource), class and method design, data management, the human-computer interaction layer and physical architecture. The midterm exam falls in Week 9 and covers Weeks 1 to 8.
- **Implementation (Weeks 14 and 15).** Construction and testing, then installation, conversion, change management and the social side of introducing technology. The final exam is cumulative and leans toward the second half.

The map is useful because the artifacts feed each other. Follow one requirement all the way through: *when a member cancels, the next waitlisted member is confirmed automatically.* It is written as a requirement in Week 4, becomes part of a use case in Week 5, shapes the Booking and ClassSession classes in Week 6, and appears as the transition from Waitlisted to Confirmed in the Booking state machine in Week 7. In Week 10 it becomes a method with a contract, in Week 11 a rule about how waitlist order is stored, in Week 12 a screen that shows a member's place in line, and in Week 14 a test. An error in the Week 4 wording travels the whole way down, which is why early weeks matter more than their light workload suggests.

## Assessments, weights and policies

The syllabus is the authority on every number below; this table summarizes it.

| Component | Weight | How it works |
|---|---|---|
| Weekly quizzes | 10% | [[plan:quizzes]] quizzes; about ten items each from both lectures of the week; shuffled and varied per attempt; auto-graded. The lowest [[plan:quiz_drop_word]] are dropped. |
| Assignments | 25% | [[plan:assignments]] written Pulse Fitness deliverables, graded by rubric, building the analysis and design in order. |
| Labs | 25% | [[plan:labs]] labs: Lab 00 is a credit/no-credit setup; Labs 01 to 06 are Python projects graded by an autograder (about 70 percent) plus a rubric for code quality and write-up (about 30 percent). |
| Midterm exam | 15% | Week [[plan:midterm_week]]; covers Weeks 1 to 8; about 40 items in 75 minutes; one double-sided page of notes, no devices. |
| Final exam | 20% | Finals week; cumulative, about 65 percent weighted toward Weeks 9 to 15; about 60 items in 110 minutes; two double-sided pages of notes. |
| Participation and discussion | 5% | Canvas discussion (3 percent: [[plan:discussion_prompts]] prompts, lowest [[plan:discussion_drop_word]] dropped) plus in-class team activities (2 percent, each scored out of 25). |

Auto-graded short answers use keyword rules, and when the rules cannot decide, the answer is marked for instructor review instead of guessed.

### Policies in brief

- **Late work.** Assignments and labs are accepted up to 72 hours late at a penalty of 10 percent of the earned score per 24 hours or part of one. Quizzes accept no late submissions, which is what the dropped quizzes are for. Request an extension at least 48 hours before the deadline; a first extension of up to 72 hours is granted routinely.
- **Generative AI.** Permitted with attribution on labs and assignments: add a short note saying which tool, what you asked for and what you changed. Prohibited on quizzes and exams. You are responsible for everything you submit, and an answer you cannot explain in your own words is an integrity problem, not a defense.
- **Academic integrity.** Assignments and exams are individual unless labeled otherwise. Discuss lab approaches freely, but submit your own code and write-up, and cite anything you adapt.
- **Grading questions.** Wait 24 hours after a grade posts, then write with a specific description of what you want reviewed.

### Read the course map by workload

The widget below draws the semester from the course plan. Its idea is the **work window**: every lab and assignment is assigned some weeks before it is due, so the load you carry in a given week is the set of deliverables that are open, not only those that fall due. Two weeks can have the same number of due dates and very different amounts of work in flight. Before you press anything, use the predict-first control: guess which week carries the most open work, then check the guess. Afterward, turn off work windows to see how light a map of due dates alone appears.

{{widget: course-map | Pick a week to see what is assigned, open and due; guess the heaviest week, check it, and switch between full work windows and due dates only}}

## Meet Pulse Fitness: the company

**Pulse Fitness** is a boutique fitness chain with four locations in a mid-size metro area: Riverside, Uptown, Harbor and Eastgate. It was founded in 2014 and now has roughly 9,000 active members, about 2,000 to 2,600 per studio. A fifth studio, Northside, is planned to open in about ten months. The case is fictional and built for coursework.

{{svg: w01a-pulse-one-pager.svg | A one-page summary of Pulse Fitness showing four studio boxes and a dashed fifth box for Northside, panels for what members buy, who works there and the membership tiers, and a footer naming the three tools in use today | Pulse Fitness at a glance. Every figure comes from the case packet.}}

What members buy: group classes (yoga, cycling, high-intensity interval training or HIIT, strength and Pilates), personal training, and open access to equipment. The staff is about 20 front-desk associates, about 35 instructors (mostly part-time or contract), about 12 personal trainers, four equipment and facilities coordinators (one per studio), four studio managers and a small corporate team: the owner and general manager, two operations staff and one bookkeeper. Each studio runs about 40 group classes a week at an average capacity of 20, and the packet gives illustrative tiers of Basic, Premium and Elite.

Numbers on their own are only half the picture. The case packet's culture notes matter as much, because they tell you what a successful system must feel like to use.

- **Instructors** are loyal to the brand but skeptical of corporate software. Several built personal followings on the current booking app and worry that a new system will disrupt their regulars.
- **Front-desk associates** are often part-time college students and turn over frequently, so software for them must be fast to learn.
- **Studio managers** want a view across the company that corporate cannot give them today.

A derived figure shows why scale matters. About 40 classes a week at each of four studios is about 160 classes a week; at an average capacity of 20 that is about 3,200 class seats a week. Treat that as an estimate built from rounded numbers, not a fact from the packet.

## The problem and the PBMS project

Why now? The case packet gives five reasons, and they interlock.

1. **A vendor sunset with a forced timeline.** Class booking runs on **ClassSpot**, a consumer-grade scheduling app never designed for multi-location businesses. ClassSpot is discontinuing its small-business tier in eight months. After that date Pulse has no booking system unless it migrates.
2. **Booking chaos.** ClassSpot has no real waitlist and no cross-studio visibility. Members double-book, popular classes silently overfill, and the front desk fields an estimated 150 or more booking complaints a month. The no-show rate is about 12 percent, partly because there is no reliable cancellation and waitlist flow.
3. **No equipment visibility.** Each studio tracks equipment condition in a paper binder plus an occasionally updated spreadsheet. Corporate cannot see what is broken, under warranty or due for replacement, and members sometimes find broken equipment before staff do.
4. **Three disconnected tools.** Membership billing runs on **FitBill**, a payments-focused package. Booking runs on ClassSpot. Equipment lives on paper. None of the three talk to each other, and front-desk staff retype the same member into two systems.
5. **Growth is blocked.** The planned Northside studio cannot launch on this patchwork, and corporate wants one system that scales to a fifth and eventual sixth location.

{{svg: w01a-three-tools.svg | Three disconnected tool boxes (ClassSpot, FitBill, paper binder and spreadsheet) with no links between them, a front-desk associate retyping the same member into two of them, a result box listing the costs, and a strip showing month 1 kickoff, the month 8 ClassSpot deadline and the Northside opening near month 10 | Pulse Fitness today: the associate is the only link between tools, and the eight-month deadline does not move.}}

### What the project builds

The project is the **Pulse Booking & Membership System (PBMS)**, sponsored by Renee Okafor, owner and general manager. You occupy the role of systems analyst and project lead, reporting to the sponsor. Steering stakeholders are the four studio managers, the corporate operations lead and, once selected, a vendor or development partner.

Inside the scope is a single integrated system with five parts: membership management (signup, tier changes among Basic, Premium and Elite, freezes, cancellations and renewal billing), class scheduling and booking with real waitlists and cross-studio visibility, a front-desk check-in console, equipment tracking with condition status and maintenance history, and cross-studio reporting. Explicitly out of scope are rebuilding payment and card processing (PBMS integrates with Pulse's existing payment gateway instead), a public marketing website, a loyalty program, support for multiple owners, and nutrition or wellness tracking.

### The limits you work within

- **The deadline.** Booking must be live at all locations before the ClassSpot tier sunsets, eight months from project start. The packet says this date does not move.
- **The budget.** A one-time ceiling of $310,000. Ongoing hosting and subscription costs are a separate operating line.
- **No disruption.** Members must not lose existing reservations at go-live, so conversion is phased or run in parallel, not a single flip.
- **Northside.** The data model and architecture must add a fifth location, and later ones, without redesign.

The packet also states assumptions: the payment gateway has a usable programming interface, staff have basic computer literacy but little patience for complex software, and Wi-Fi at the studios was not built for a business-critical system. And it leaves one decision open on purpose: whether to build a custom system, buy a package or outsource. That choice is made in Week 8, not before.

## Your role, the stakeholders and your team

The systems analyst sits between the business and the build. The analyst is not the programmer who also talks to people, nor the business person who also knows some database work. The job is structured investigation, precise modeling and translation in both directions. Its goal is not a wonderful system for its own sake but value for the organization, which at Pulse means retaining members, avoiding lost bookings and hitting the date.

### The stakeholder roster

The case packet starts a roster that later assignments expand. Notice that interest and power rarely match.

| Stakeholder | Interest | Note |
|---|---|---|
| Renee Okafor, sponsor | Hit the ClassSpot deadline, retain members, watch the budget | Authorizes the work |
| Studio managers (4) | Daily operations and cross-studio visibility | Want a system that does not slow the front desk |
| Front-desk associates (about 20) | Use the check-in console constantly | High interest, low formal power, high turnover |
| Instructors (about 35) | Teach classes; some manage their own following | Attached to ClassSpot |
| Members (about 9,000) | Use the booking experience | High interest, no formal power; leave if it gets worse |
| Payment gateway provider | External dependency | PBMS integrates with it |

### Four kinds of statement

A case packet mixes four kinds of statement, and treating them alike is a classic analyst error.

- A **fact** is stated as true: Pulse has four studios.
- A **constraint** is a limit that cannot change: the ClassSpot date and the budget ceiling.
- An **assumption** is believed but unchecked, so it must be verified: the gateway interface.
- An **open decision** is a choice nobody has made yet: build, buy or outsource.

The packet is version 1.0 and later assignments add detail without contradicting it. When an assignment gives a number that conflicts with your assumptions, the assignment wins. When you find a gap, say so and ask; do not silently invent a rule.

### Your team

In-class activities are team based. Teams of three or four work best. Give each person a role and rotate it each lecture: a facilitator who keeps the team on the steps, a recorder who writes the deliverable, a reporter who speaks for the team and a timekeeper who watches the 30 minutes. Agree a short working agreement in the first activity: how you will communicate, how you will handle disagreement, and what happens when someone is absent.

## Pulse Fitness worked example

Task: read the Pulse Fitness case packet as an analyst would on day one, and produce a short company brief, a classification of its statements and a list of questions for the sponsor.

**1. The one-sentence problem.** "Pulse Fitness, a four-studio chain of about 9,000 members, must replace its booking, billing and equipment tools with one system, PBMS, live at every studio before ClassSpot ends its small-business tier in eight months, within a $310,000 one-time budget and without losing any active booking." That sentence names the company, the scale, the deadline, the budget and the hardest constraint.

**2. Classify the statements.**

| Statement from the packet | Kind | Why | Affects |
|---|---|---|---|
| ClassSpot ends its small-business tier in eight months | Constraint | The packet says the date does not move | Sponsor, members |
| About 9,000 active members | Fact (approximate) | Stated as a count, rounded | Everyone |
| The payment gateway has a usable API | Assumption | Listed as key assumption; design depends on it | Sponsor, gateway provider |
| One-time budget ceiling of $310,000 | Constraint | A hard limit on spending | Sponsor |
| Build, buy or outsource is undecided | Open decision | Deferred to Week 8 | Sponsor, vendors |
| About 150 or more booking complaints a month | Fact (estimate) | The packet labels it an estimate | Front desk, members |
| Staff have limited patience; training time is real | Assumption that acts as a constraint | Listed as an assumption, but it limits design | Front desk, instructors |
| Rebuilding payment processing is out of scope | Constraint on scope | A boundary decision, not a fact about the world | Sponsor, gateway provider |

**3. Do the arithmetic, and label it.** About 160 classes a week at capacity 20 is about 3,200 seats a week. If every class were full and the 12 percent no-show rate applied, about 384 reserved seats a week would go unused; at the 6 to 8 percent target that falls to about 192 to 256. Because classes are not all full, treat 384 as an upper bound. The complaint target of under 40 a month, against about 150, is a cut of roughly 73 percent or more.

**4. Notice what does not add up.** Check-ins are about 180 per studio per weekday and about 250 on weekends. Assuming five weekdays and two weekend days, that is 1,400 per studio and about 5,600 a week across four studios, well above 3,200 class seats. The packet does not say why. Open equipment access and personal training also need check-in, but the packet does not give those volumes, so this is a question, not a finding.

**5. Questions for the sponsor.** (a) Is the Northside opening of about ten months counted from the same start date as the eight-month deadline? (b) Does the 12 percent no-show rate count only classes, or also personal training? (c) What counts as a complaint when the front desk estimates 150? Each question comes from a gap, names a stakeholder who can answer it and changes a later decision if answered differently.

## Common mistakes

- **Treating the deadline as a target.** The ClassSpot date is a constraint. Planning as if it could slip, or leaving the conversion plan for last, ignores that it is the one thing that cannot give.
- **Reading due dates as start dates.** Work for a lab or assignment begins when it is assigned. Judging a week light because little falls due in it hides the deliverables already open.
- **Adding precision the packet does not have.** The packet says "about 9,000" and "an estimated 150 or more." Quoting 9,000 as exact, or inventing a decimal, makes your models look more certain than the evidence is.
- **Treating an assumption as a fact.** The gateway interface is believed, not confirmed. Designing around it without flagging the risk is how an unverified belief becomes a failed project.
- **Skipping the scope line.** Starting to model a loyalty program or rebuilding payment processing, both explicitly out of scope, spends effort on things the project will not deliver.

## Check yourself

{{check
q: The packet says ClassSpot ends its small-business tier in eight months and that this date does not move. What kind of statement is this?
a: An assumption
a: A constraint | correct
a: An open decision
why: A constraint is a limit the project must live within and cannot change. An assumption would be unchecked, and an open decision would still be undecided.
}}

{{check
q: A student scans the course map and concludes that a week is light because nothing is due in it. What does the work-window view add?
a: Nothing, because only due dates matter
a: Deliverables assigned earlier may still be open, so the week can carry real work | correct
a: Quizzes are the only work that spans several weeks
a: Open work is always lighter than due work
why: A due date is when you hand work in. A deliverable is open from the week it is assigned, so a week with no due dates can still carry work in progress.
}}

{{check
q: Pulse Fitness assumes its payment gateway has a usable API. How should an analyst treat this?
a: As a fact, so no checking is needed
a: As an assumption to confirm early, because the design depends on it | correct
a: As a constraint that cannot change
why: An assumption is believed but unchecked, so it carries risk until verified. The design relies on integrating with the gateway, so it should be tested early.
}}

{{check
q: The packet gives about 40 classes a week per studio, four studios, and an average capacity of 20. Which figure follows?
a: About 800 class seats a week
a: About 3,200 class seats a week | correct
a: About 9,000 class seats a week
a: About 160 class seats a week
why: Forty classes times four studios is about 160 classes, and 160 classes times 20 seats is about 3,200. The figure is an estimate built from rounded numbers.
}}

{{check
q: Which of these is explicitly out of scope for PBMS?
a: Rebuilding payment and card processing | correct
a: Equipment tracking
a: Real waitlists for classes
why: Pulse keeps its existing payment gateway relationship, so PBMS integrates with it rather than replacing it. Equipment tracking and waitlists are both in scope.
}}

## In-class activity

**Team size:** 3 or 4 students. **Time:** 30 minutes. Use the Pulse Fitness case packet.

**Steps:**

1. (4 min) Form your team and assign four rotating roles: facilitator, recorder, reporter and timekeeper. Write a one-line working agreement.
2. (7 min) Build a one-page company brief from the packet: four studio names, member count, staff groups, offerings, the three tools and a one-sentence problem statement like the worked example.
3. (7 min) Classify these six statements as fact, constraint, assumption or open decision, and name one stakeholder each affects: (a) members must not lose existing bookings at go-live; (b) the Northside studio opens in about ten months; (c) front-desk associates turn over often; (d) Wi-Fi exists at all studios but was not built for a business-critical system; (e) the industry-typical no-show target with a working waitlist is 6 to 8 percent; (f) the indicative cost total is about $310,000.
4. (6 min) Draw the as-is tool map: the three tools, what each holds, which pairs share no link, and where a person retypes data.
5. (4 min) Write three questions for the sponsor that the packet cannot answer, each tied to a named stakeholder.
6. (2 min) The reporter reads the problem statement aloud; hand in the sheet.

**Deliverable:** one page with the company brief, the six classifications, the tool map and the three questions, handed in with all names.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Facts match the packet, classifications are defensible and approximate numbers stay approximate | 10 |
| Pulse Fitness fit | Brief, map and questions use real Pulse details and named stakeholders | 8 |
| Clarity | One-sentence problem statement, readable map and concise questions | 7 |

The activity counts toward the 2% in-class participation component, not the quizzes.

## Summary

IST 420 runs on a weekly rhythm: two lectures, ungraded practice, a team activity, a quiz, a discussion prompt, and labs and assignments that open well before they are due. Reading the course map by work windows, not only by due dates, shows when your load is real. The semester follows the four phases of the SDLC, and the Pulse Fitness artifacts feed each other, so early wording carries all the way to testing. Pulse Fitness is a four-studio chain with about 9,000 members, three disconnected tools, and an eight-month deadline set by ClassSpot ending its small-business tier. PBMS is the single system you will analyze and design, within a $310,000 ceiling and without losing active bookings. A good analyst separates facts, constraints, assumptions and open decisions, and asks about gaps instead of inventing rules.

## What's next

Lecture 1B, "Fundamentals: technology, systems and information systems," gives you the vocabulary that every later diagram uses: form and function, systems and their boundaries, inputs and outputs, system characteristics, systems thinking and the three views of an information system. It will also let you answer this week's discussion prompt and begin to draw the boundary around PBMS.

## Sources & further reading

- Pulse Fitness case packet, version 1.0 (course materials). The source of every company figure, constraint and assumption on this page.
- IST 420 syllabus. The authority for grading weights, drop rules, exam formats and policies summarized above.
- Dennis, A., Wixom, B. H., & Tegarden, D. (DWT). *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 1. Background on the analyst's role and the SDLC; chapter numbering varies by edition, so confirm against yours.
- Krupczak, J. (2024). *Understanding Technological Systems*. Springer. Assigned for this week; Lecture 1B builds on it.
