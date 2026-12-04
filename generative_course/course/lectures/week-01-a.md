---
week: 1
lecture: a
title: Welcome, how the course works, and the Pulse Fitness case
status: deck-based
minutes: 60
objectives: CO-1, CO-2, CO-3
---

## Overview

IST 420 teaches systems analysis and design: the work of understanding a business problem well enough that a team can build the right system for it. This first lecture does two jobs. It shows you how the course runs, including the weekly rhythm, the six graded components, the policies that affect your workload and the map of all [[plan:weeks_word]] weeks. It also introduces Pulse Fitness, the fictional four-studio fitness chain that serves as the one running case for every assignment, lab, quiz scenario and exam. Pulse is in trouble: its booking tool is being discontinued in eight months, and its billing, booking and equipment records live in three tools that do not talk to each other. The system you will analyze and design across the term, the Pulse Booking & Membership System (PBMS), is the proposed fix. By the end of the hour you should be able to plan your semester, compute a grade, and read the Pulse case the way an analyst reads a client brief.

## Why it matters

A systems analyst's first week on any project looks a lot like your first week in this course: learn how the engagement works, learn the client's situation, and separate what is known from what is merely believed. Analysts who skip that step build the wrong thing quickly. The same habit pays off inside the course, because every deliverable you submit is built on facts, estimates and constraints taken from one case packet, and a misread number in Week 1 will quietly distort a model in Week 6. Knowing how grades, deadlines and policies work also lets you spread effort sensibly across a term in which several deliverables are in progress at once.

## Learning objectives

- Describe how IST 420 is organized: the weekly rhythm of two lectures, the graded components with their weights, and the late-work, integrity and AI policies that shape your plan for the term. (CO-1)
- Compute a course grade from component scores, applying the weights and the drop-lowest rules. (CO-1)
- Summarize the Pulse Fitness company, its three disconnected tools, the eight-month ClassSpot deadline and the scope and hard constraints of the PBMS project. (CO-2)
- Classify statements from a case as fact, estimate, assumption, constraint, out-of-scope item or open decision, and name the stakeholder each one affects. (CO-3)

## Key terms

- **Systems analyst**: the person who investigates a business problem, models what a system must do, and works between the business and the technical team to get the right system built.
- **Stakeholder**: any person or group affected by the system or able to influence it, whether or not they will ever touch the software.
- **Sponsor**: the stakeholder who champions the project and has the authority to fund it; at Pulse Fitness, the owner and general manager (GM).
- **PBMS**: the Pulse Booking & Membership System, the single integrated system the course analyzes and designs.
- **Scope**: the list of capabilities a project will deliver, together with an explicit list of what it will not.
- **Constraint**: a limit the project must live within, such as a fixed date or budget ceiling; it is imposed, not chosen.
- **Assumption**: something the team treats as true in order to plan, without having confirmed it; it carries risk until it is checked.
- **Vendor sunset**: a supplier's decision to stop offering a product or service tier on a stated date.
- **Deliverable**: any graded item with a due date: an assignment, a lab, a quiz or an exam.
- **Running case**: one fictional organization used across every assignment, so each model you build is consistent with the last.

## What a systems analyst does, and what this course is for

Every information system begins as a problem that somebody can describe only roughly. A front-desk associate says members are double-booking. A manager says the numbers never match. An owner says the old tool is going away and something must replace it. The systems analyst turns those rough descriptions into a precise, shared understanding of what the new system must do, then helps the team move from that understanding to a design. The analyst does not need to be the best programmer in the room, or the sharpest businessperson. The skill is structured investigation, careful modeling and translation in both directions, so that the business hears its own needs described accurately and the builders receive instructions they can act on.

This course teaches that skill in four moves. First you learn to *frame* a project: what a system is, what a feasibility study asks, and how development methodologies differ. Next you learn to *discover* requirements by interviewing, observing and surveying people. Then you *model* what you found using the Unified Modeling Language (UML), a standard family of diagrams: use-case diagrams for what the system does for whom, class diagrams for the things the system keeps track of, and behavioral diagrams for how things happen and how they change state over time. Finally you *design and deliver*: architecture, data storage, screens, testing, installation and the human side of change. The textbook, Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, anchors the readings, and each lecture page lists its own sources.

The course is object-oriented, meaning that systems are described as collaborating objects (a member, a booking, a class session) rather than as boxes of processing joined by arrows of data. You will see why that choice matters from Week 5 onward. For now the point is practical: one vocabulary runs from the first interview to the last test case, so the "Booking" you discover in analysis is the same Booking a developer builds.

## The course map

The semester has [[plan:weeks_word]] weeks plus finals week. Each week has two lectures, A and B, which gives [[plan:lectures_word]] sessions. Week 9 contains a review lecture and the midterm exam session, so there are [[plan:video_lectures_word]] narrated lectures. Eleven of the [[plan:lectures_word]] sessions were drafted without a class deck and are flagged as gap-filled drafts until an instructor reviews them; the page badge tells you which.

{{svg: w01a-course-map.svg | Timeline of the [[plan:weeks_word]] weeks plus finals week, grouped into foundations, plan and discover, model, design, and build and deliver, with rows for weekly quizzes, labs and assignments | The semester at a glance. Bars run from the week an item is assigned to the week it is due; green circles mark quiz weeks. Week 6 is the most crowded.}}

Read the map from the top down. The upper band groups the weeks into movements. Foundations (Weeks 1 and 2) covers technology, systems and the social setting in which systems live. Plan and discover (Weeks 3 and 4) covers the development life cycle, feasibility, methodologies and requirements determination. Model (Weeks 5 to 8) is where you draw use-case, class, activity, sequence and state machine diagrams, and where Week 8 begins the bridge into design. The midterm sits alone in Week 9. Design (Weeks 10 to 13) covers class and method design, the data layer, the human-computer interaction layer and physical architecture. Build and deliver (Weeks 14 and 15) covers construction, testing, installation and organizational change, and finals week closes the term.

Below the band, the rows show what you hand in. Notice how the bars overlap. A deliverable is assigned several days or weeks before it is due, so at any moment more than one is usually in progress. The widget below counts them for you.

{{widget: course-map | Pick any week, or press "Find the busiest week", to see its lectures, deliverables and Pulse Fitness focus. Turn labs or assignments off to see how the load changes.}}

The busiest stretch is Week 6, when two labs and two assignments are all in progress at once, even though only Lab 01 and Assignment 03 are due that week. The lesson is that work should start when an item is assigned, not when it is due.

## How a week works

Every lecture comes as a bundle: a lecture page (the notes you are reading now), a narrated video of about an hour, a script and transcript for the video, interactive diagrams, ungraded "check yourself" questions, and a 30-minute team activity with its own rubric. A typical week follows a rhythm.

| Piece | What it is | Graded? |
|---|---|---|
| Lecture A and Lecture B | Page plus video, with a reading from DWT or a supplement | No, but quizzes draw on them |
| Check yourself | Three to five instant-feedback questions on each page | No |
| In-class activity | A 30-minute team exercise on Pulse Fitness, scored out of 25 | Yes, counts toward participation |
| Weekly quiz | About ten questions drawn from both lectures that week | Yes |
| Lab | A short Python tool-building task with an automatic test suite | Yes |
| Assignment | A two-to-five page deliverable on the Pulse case, scored with a rubric | Yes |
| Discussion post | A short Canvas post on that week's prompt | Yes, counts toward participation |

The labs deserve a word, because "Python" can sound alarming. The labs build small tools that analysts and developers rely on, such as a use-case model validator and a class diagram checker. You do not need to be a strong programmer: each lab ships with starter code, an autograder you can run as often as you like, and a reference solution released after the due date. Lab 00, due in Week 1, only checks that your environment works, so you find setup problems early rather than in Week 5.

The assignments follow the project. Assignment 01 asks for a feasibility analysis and charter for PBMS, Assignment 02 a requirements plan and findings, Assignment 03 a use-case model, Assignment 04 a class diagram, Assignment 05 an architecture and data design, and Assignment 06 a user interface design with an installation and conversion plan. By the end you will have a complete, consistent analysis and design for one system.

## How grades add up

Six components make up the grade, and their weights total one hundred percent.

| Component | Weight | How it is counted |
|---|---|---|
| Weekly quizzes | 10% | [[plan:quizzes]] quizzes; the lowest [[plan:quiz_drop]] are dropped, so the best [[plan:quizzes_counted]] count |
| Assignments | 25% | [[plan:assignments]] assignments, about 4.17% each |
| Labs | 25% | Lab 00 is credit or no credit (1%); Labs 01 to 06 are 4% each |
| Midterm exam | 15% | Week 9, covers Weeks 1 to 8, 75 minutes |
| Final exam | 20% | Finals week, cumulative with about 65% of the points from Weeks 9 to 15, 110 minutes |
| Participation and discussion | 5% | Discussion posts 3% (12 counted of 13, lowest 1 dropped) plus in-class activities 2% |

Two things stand out. First, labs and assignments together carry half the grade, and both are about doing the work in the Pulse case, not recalling facts. Second, the drop rules are a safety net, not a plan: dropping two of [[plan:quizzes_word]] quizzes covers one bad week and one missed week, but a student who skips quizzes deliberately gives that cushion away.

Here is a hypothetical student to show the arithmetic. Quizzes: the best [[plan:quizzes_counted_word]] average 85 percent, so 10 x 0.85 = 8.5 points. Assignments average 88 percent: 25 x 0.88 = 22.0. Labs: full credit on Lab 00 (1 point) plus a 90 percent average on Labs 01 to 06: 24 x 0.90 = 21.6, for 22.6. Midterm 78 percent: 15 x 0.78 = 11.7. Final 82 percent: 20 x 0.82 = 16.4. Participation 90 percent: 5 x 0.90 = 4.5. The total is 8.5 + 22.0 + 22.6 + 11.7 + 16.4 + 4.5 = 85.7, which falls in the B band (83 to 86.9). Grades are not curved, and the instructor may adjust them upward but never downward.

## Policies worth knowing on day one

The syllabus is the authority, and your instructor may post adjustments on Canvas, but the course is built around these defaults.

- **Late work.** Assignments and labs are accepted up to 72 hours late, with 10 percent of the earned score deducted for each 24 hours or part of a day. Quizzes cannot be taken late, which is what the dropped-quiz rule is for. Exam makeups need a documented, university-recognized conflict arranged in advance.
- **Extensions.** Ask at least 48 hours before the deadline. A first extension of up to 72 hours is granted routinely, without penalty.
- **Attendance and activities.** Attendance is expected. The 2 percent in-class engagement component rewards the hands-on team activity in each lecture; excused absences do not count against you, and a missed activity can be made up within a week.
- **Academic integrity.** Assignments and exams are individual unless labeled otherwise. You may discuss the approach to a lab, but the code and write-up you submit must be your own.
- **Generative AI.** Permitted with attribution on labs and assignments (a short note naming the tool, what you asked and what you changed). Prohibited on quizzes and exams. You are responsible for everything you submit: a diagram you cannot explain in your own words is an integrity problem.
- **Time.** A three-credit course expects roughly nine hours a week in total, about two and a half in class and six and a half outside it. Weeks with a major deliverable run higher.

## Meet Pulse Fitness

Pulse Fitness is a boutique fitness studio chain founded in 2014 with four locations in a mid-size metro area: Riverside, Uptown, Harbor and Eastgate. It has roughly 9,000 active members, about 2,000 to 2,600 per studio. Members take group classes (yoga, cycling, high-intensity interval training or HIIT, strength and Pilates), book personal training, and use open equipment. The company employs about 20 front-desk associates, about 35 instructors (mostly part-time or contract), about 12 personal trainers, four equipment and facilities coordinators (one per studio), four studio managers and a small corporate team: the owner and general manager, Renee Okafor, two operations staff and one bookkeeper. Each studio runs about 40 group classes a week with an average capacity of 20, and a fifth studio, Northside, is planned to open in roughly ten months.

{{svg: w01a-pulse-one-pager.svg | One-page picture of Pulse Fitness showing four studios plus a planned fifth, three unconnected tools for booking, billing and equipment, and the front desk typing the same member details into two systems | Pulse Fitness on one page. The dashed boxes mark what is planned or missing: Northside is not open yet, and no tool is linked to another.}}

The people matter as much as the numbers. Instructors are loyal to the brand but skeptical of corporate software, and several have built personal followings on the current consumer booking app. Front-desk associates are mostly part-time college students, so turnover is high and the software must be fast to learn. Studio managers want visibility that corporate cannot give them today. These are not decoration. A design that is technically perfect but that instructors refuse to use, or that the front desk cannot learn in a shift, has failed.

## Why now: the problem in numbers

The case packet gives five reasons the project cannot wait.

1. **A forced timeline.** Class booking runs on ClassSpot, a consumer scheduling app never designed for multi-location businesses. ClassSpot is discontinuing its small-business tier in eight months. After that date Pulse has no booking system unless it has migrated.
2. **Booking chaos.** ClassSpot has no real waitlist and no cross-studio visibility. Members double-book, popular classes silently overfill, and the front desk fields an estimated 150 or more complaints a month about booking. About 12 percent of booked class places go unused because members do not show up, partly because there is no reliable cancellation and waitlist flow.
3. **No equipment visibility.** Each studio tracks equipment condition in a paper binder and an occasionally updated spreadsheet. Corporate cannot see what is broken, under warranty or due for replacement, and members sometimes find broken equipment before staff do.
4. **Three disconnected tools.** Billing runs on FitBill, a payments-focused package; booking runs on ClassSpot; equipment is on paper. None of them talks to the others, and front-desk staff re-enter the same member information in two systems.
5. **Growth is blocked.** Northside cannot sensibly launch on this patchwork, and corporate wants one system that can scale to a fifth and eventually a sixth studio.

Notice that the five reasons are not the same kind of statement. The first is an external fact with a date attached. The second contains estimates. The fifth is an intention. Sorting these correctly is a core analyst habit, and the next two sections give you the vocabulary.

## The PBMS project: scope, constraints and assumptions

The sponsor, Renee Okafor, has launched the Pulse Booking & Membership System project. You occupy the role of systems analyst and project lead, reporting to her. The steering group is the four studio managers, the corporate operations lead and, once selected, a vendor or development partner.

{{svg: w01a-pbms-scope.svg | Scope diagram with five capabilities inside the PBMS boundary, an existing payment gateway outside it, a list of out-of-scope items and the three hard constraints | PBMS scope at a glance. This is an informal block diagram, not UML. Billing processing stays with the existing gateway; PBMS integrates with it.}}

**In scope** is a single integrated system with five capabilities. Membership management covers sign-up, tier changes among Basic, Premium and Elite, freezes, cancellations and renewal billing. Class scheduling and booking gives members an app or mobile-responsive web experience with real waitlists and cross-studio visibility, plus a schedule view for instructors and managers. The front-desk check-in console handles fast check-in against a booking, walk-ins and personal-training check-in. Equipment tracking replaces the paper binder with an inventory, condition status and maintenance history. Reporting gives corporate cross-studio class fill rates, no-show rates and equipment downtime.

**Out of scope**, explicitly: rebuilding payment and card processing (PBMS integrates with the existing gateway instead), a public marketing website, a loyalty or rewards program, franchise or multi-owner support, and nutrition or wellness tracking. These may return in a future phase. Writing down what is out matters as much as what is in, because it is how a project resists scope creep.

**Hard constraints** are limits the team did not choose:

- Booking must be live at every studio before ClassSpot's small-business tier ends, eight months after project start. This date does not move.
- The one-time project budget ceiling is $310,000. Ongoing hosting and subscriptions are a separate operating cost.
- Active bookings must not be disrupted during go-live, so conversion must be phased or run in parallel, not flipped in a single step.
- The design must allow the Northside studio, and later ones, to be added without a redesign.

**Key assumptions**, current as of the case packet's first version: the existing payment gateway has a usable application programming interface (API); front-desk and instructor staff have basic computer literacy but limited patience for complex software, so training time is a real constraint; corporate has not yet decided whether to build, buy or outsource, a choice you will analyze later; and Wi-Fi and networking at the studios were not built for a business-critical system, so the architecture should not assume enterprise-grade connectivity.

The indicative one-time cost picture adds up to the ceiling: analysis and design effort $55,000, core build or license $140,000, data migration $30,000, front-desk hardware $18,000, testing and quality assurance $25,000, training and change management $20,000, and project management and contingency $22,000, for about $310,000. The packet also gives an indicative timeline in which the eight months run from initiation through requirements, analysis, a design-strategy decision, architecture, construction and phased installation, ending at the deadline.

## Reading a case like an analyst

A case packet looks like a pile of facts, but it is really a mixture of different kinds of statement, and each kind should be treated differently. Six labels cover almost everything.

| Type | Meaning | Pulse Fitness example | How to treat it |
|---|---|---|---|
| Fact | Verifiable and stated as certain | Pulse has four studios: Riverside, Uptown, Harbor and Eastgate | Use it directly |
| Estimate | An approximate figure ("about", "roughly", "estimated") | About 35 major equipment items per studio | Use it for reasoning, and carry the uncertainty along |
| Assumption | Believed true for planning, not confirmed | Studio Wi-Fi is basic and was not built for a business-critical system | Record it, test it early, and note what breaks if it is wrong |
| Constraint | A limit imposed on the project | The design must add Northside without a redesign | Treat as a requirement on the solution |
| Out of scope | Deliberately excluded | Nutrition and wellness tracking | Do not design for it; log requests for later |
| Open decision | A choice nobody has made yet | Which vendor or development partner will be used | Identify who decides, and when |

Stakeholders deserve the same discipline. A simple way to start is to ask two questions of each group: how much does this system affect them (interest), and how much can they shape or block it (power)? The sponsor has high power and high interest. Members have high interest and almost no formal power, but they vote with their feet by cancelling if the experience gets worse. Front-desk associates also have high interest and low formal power, yet they use the check-in console constantly, so their experience decides whether the system works on a Saturday morning. Instructors have moderate formal power and strong informal influence, because their followings are part of why members come. The payment gateway provider has little interest in Pulse's project but is a dependency: PBMS integrates with it and does not replace it.

You will refine this roster in Assignments 01 and 02 and in Week 2's discussion of adoption. For now the habit to build is simple: before modeling anything, know who is affected, and label each statement you rely on.

## Pulse Fitness worked example

**Task:** turn the case packet's numbers into a first, quantified problem statement, using labels honestly.

Start with the seats. Pulse runs about 160 group classes a week across four studios (about 40 per studio) at an average capacity of 20. Multiplying gives 3,200 class places a week. This is an illustrative assumption for the exercise: it treats every class as full, which the packet does not say. Under that assumption, a no-show rate of about 12 percent means roughly 384 booked places a week go unused (3,200 x 0.12 = 384). The packet gives an industry-typical target of 6 to 8 percent with a working waitlist and reminders, which would be 192 to 256 places (3,200 x 0.06 = 192; 3,200 x 0.08 = 256). Moving from 12 percent to the target range would return between 128 and 192 places a week to members who currently cannot book them.

| Item | Source | Label | Value |
|---|---|---|---|
| Group classes per week, all studios | Packet: about 40 per studio, four studios | Estimate | about 160 |
| Average capacity | Packet | Estimate | 20 |
| Class places per week | 160 x 20 | Derived, assumes full classes | 3,200 |
| Current no-show rate | Packet | Estimate | about 12% |
| Unused booked places per week | 3,200 x 0.12 | Derived | about 384 |
| Target no-show rate | Packet, industry-typical | Estimate | 6 to 8% |
| Complaints per month | Packet, estimated | Estimate | about 150, target under 40 |
| Deadline | Packet | Constraint | 8 months, fixed |
| One-time budget | Packet | Constraint | $310,000 |

The complaint target is a drop from about 150 to under 40 a month, a reduction of more than 73 percent (110 / 150 = 0.733). A first problem statement might read:

> Pulse Fitness must replace ClassSpot at all four studios within eight months. Today, booking runs without a real waitlist or cross-studio view; about 150 booking complaints reach the front desk each month, and about 12 percent of booked class places go unused. PBMS aims to bring complaints under 40 a month and the no-show rate toward 6 to 8 percent, within a one-time budget of $310,000 and without losing any existing booking at go-live.

Notice what the statement does and does not do. It uses only numbers from the packet or clearly derived from it. It names the deadline and budget as constraints rather than aspirations. It states targets as aims, not guarantees. And it says nothing about screens, databases or technology, because the analyst's job at this stage is to state the problem, not to jump to a solution. Later weeks will trace this statement forward: a use case such as "Book a Class" in Week 5, a Booking class in Week 6, and the lifecycle of a Booking in Week 7 each exist because of a sentence in it.

## Common mistakes

- **Starting work in the week it is due.** Deliverables overlap, and the busiest weeks have four items in progress. Begin when an item is assigned.
- **Treating "about" as "exactly".** The packet's figures are approximate. Use them for reasoning, say when a number is derived, and never invent a number the packet does not give.
- **Confusing a constraint with an assumption.** The ClassSpot date is a constraint; the payment gateway having a usable API is an assumption. Mixing them hides risk, because assumptions can be tested and constraints cannot be negotiated.
- **Designing for the loudest stakeholder.** The sponsor and managers are easy to hear. Front-desk associates and members have little formal power but decide whether the system succeeds.
- **Drifting out of scope.** A loyalty program or a nutrition tracker may be appealing, but they are explicitly out of scope. Log the idea; do not model it.

## Check yourself

{{check
q: Which statement from the Pulse Fitness case is a hard constraint?
a: Booking must be live at all studios before ClassSpot's small-business tier ends, and that date does not move | correct
a: The payment gateway has a usable API
a: Front-desk staff have limited patience for complex software
a: Corporate has not yet decided whether to build, buy or outsource
why: A constraint is an imposed limit that the project must live within. The other statements are an assumption, an assumption about people, and an open decision.
}}

{{check
q: The course has [[plan:quizzes]] weekly quizzes and drops the lowest [[plan:quiz_drop]]. How many quizzes count toward the 10% quiz component?
a: 13
a: 11 | correct
a: 10
a: 2
why: Dropping the lowest [[plan:quiz_drop_word]] of thirteen leaves the best [[plan:quizzes_counted_word]]. Each counted quiz is worth a little under one percentage point of the course grade.
}}

{{check
q: A lab is submitted 30 hours after its deadline. Under the default late policy, what happens to the earned score?
a: It is not accepted
a: It loses 10 percent
a: It loses 20 percent | correct
a: It loses 30 percent
why: The deduction is 10 percent of the earned score for each 24 hours or part of a day. Thirty hours covers two such periods, so 20 percent is deducted. Work is accepted up to 72 hours late.
}}

{{check
q: Which item is explicitly out of scope for PBMS?
a: A real waitlist for full classes
a: Condition status and maintenance history for equipment
a: Rebuilding card-payment processing | correct
a: Cross-studio reports of class fill rates
why: Pulse keeps its existing payment gateway, and PBMS integrates with it instead of replacing it. The other three are in scope.
}}

## In-class activity

**Duration:** 30 minutes, team based.

**Team size:** 3 to 4 students.

**Scenario:** You are the Pulse Fitness project team preparing for the first steering meeting. Renee Okafor wants to know, in plain terms, what is known, what is guessed and who needs to be heard.

**Steps:**

1. (5 min) Re-read the "Meet Pulse Fitness" and "Why now" sections. Agree on a one-sentence description of the company and of the project.
2. (10 min) Classify each statement below as Fact, Estimate, Assumption, Constraint, Out of scope or Open decision. Write a one-line reason for each.
   - Booking must be live at all four studios before the ClassSpot tier ends, and the date does not move.
   - Pulse has roughly 9,000 active members.
   - The existing payment gateway has a usable API.
   - Corporate has not yet chosen between building, buying and outsourcing.
   - A loyalty points program is not part of this project.
   - The one-time budget ceiling is $310,000.
   - The class no-show rate is about 12 percent.
   - Front-desk staff have basic computer literacy but little patience for complex software.
   - Pulse offers yoga, cycling, HIIT, strength and Pilates classes.
   - Members must not lose existing reservations during go-live.
3. (8 min) Pick three stakeholders from the roster. For each, write what they need from PBMS, one risk if they are ignored, and whether their interest and power are high or low.
4. (5 min) Write a three-sentence problem statement that uses at least two numbers from the packet and names at least one constraint.
5. (2 min) Swap with another team and mark one place where a label or number could be questioned.

**Deliverable:** One page, submitted by the team: the ten labeled statements with reasons, the three-stakeholder table, and the problem statement.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Each of the ten statements carries a defensible label with a one-line reason; numbers are quoted correctly | 10 |
| Pulse Fitness fit | Stakeholders come from the case roster, needs and risks are specific to Pulse, and the problem statement uses real case figures | 8 |
| Clarity | Page is readable, concise and free of invented facts; constraint is named as a constraint | 7 |

## Summary

IST 420 runs on a weekly rhythm of two lectures, a quiz, regular labs and assignments, and a 30-minute team activity, all pointed at one running case. Six graded components make up the grade, with drop rules for quizzes and discussion posts, a defined late policy, and a rule that generative AI is allowed with attribution on labs and assignments but not on quizzes or exams. Because deliverables overlap, start work when it is assigned. Pulse Fitness is a four-studio chain with three disconnected tools, a booking vendor sunsetting in eight months, a $310,000 one-time budget and a fixed go-live date. PBMS is the single integrated system that fixes this, with five in-scope capabilities and clearly stated exclusions. Reading the case well means labeling each statement as a fact, estimate, assumption, constraint, out-of-scope item or open decision, and keeping track of every stakeholder, including the quiet ones.

## What's next

Lecture 1B, "Fundamentals: technology, systems and information systems," builds the vocabulary under everything that follows. You will separate a technology's form from its function, learn what a system's boundary, inputs and outputs are, see how technological systems move matter, energy and information, and meet three ways of viewing an information system. You will also see what it means to integrate technology. Before it, skim DWT Chapter 1 and the Krupczak (2024) reading, post your first discussion contribution, and start Lab 00.

## Sources & further reading

- Dennis, A., Wixom, B. H., and Tegarden, D. *Systems Analysis and Design: An Object-Oriented Approach with UML* (Wiley). Chapter 1 introduces the analyst's role and the development life cycle. Chapter numbers vary by edition, so confirm against the one you adopt.
- Krupczak, J. (2024). *Understanding Technological Systems*. The Week 1 supplement on technology as a system; it supports Lecture 1B.
- The Pulse Fitness Case Packet (Version 1.0, posted in Week 1): the single source for every company fact and number used in this course. Where a later assignment gives a conflicting number, the assignment wins.
- The IST 420 syllabus: grading weights, policies and the weekly schedule. Treat it as the authority if it differs from anything summarized here.
