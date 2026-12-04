---
week: 9
lecture: a
title: Midterm review: Weeks 1 to 8
status: gap-filled
minutes: 60
objectives: CO-1, CO-2, CO-3, CO-4, CO-5, CO-6, CO-7, CO-8
---

## Overview

This is the review lecture for the first half of IST 420, and it teaches no new material. It lays the eight stages of Weeks 1 to 8 out as one connected map, then works through problems of the kinds you will meet on the midterm: choosing a methodology, judging feasibility, classifying requirements, repairing a use-case diagram, reading and repairing a class diagram, tracing a Booking through its state machine, computing instability and running a weighted strategy matrix in which a hard constraint overrides the score. Every problem is set at Pulse Fitness, and every solution shows its reasoning, because on an exam the reasoning is where the points are. An interactive element drills the skill that ties the diagram weeks together: reading a question and choosing the Unified Modeling Language (UML) diagram that answers it. The format, timing and rules of the midterm are on the exam page for Week [[plan:midterm_week]], and nothing in this lecture is an actual exam item. Treat the page as a coach: attempt each problem before you read the solution.

## Why it matters

A working systems analyst is rarely asked to recite a definition. The job is to look at a messy situation and decide which tool answers the question in front of you: a feasibility lens, a methodology, a requirement rewrite, a diagram, a metric. A review organized by decision rather than by chapter trains exactly that habit, and it also guards against the most common midterm failure, which is knowing every topic separately and missing the connection between them. A question about which statuses a booking may hold is a state machine question even though the word "class" appears in it, and a question about whether a requirement is covered is a traceability question even though it is written as a use-case question. The connections matter on the job too. A requirement that cannot be traced to a use case, a class that no use case needs and a design that contradicts the lifecycle model are the defects that become expensive when they are found after construction.

## Learning objectives

- Choose and justify a methodology for a Pulse Fitness scenario from stated factors, name the cost of the choice, and judge a proposal on the technical, economic and organizational lenses with a payback check. (CO-1)
- Classify requirement statements, rewrite weak ones so they can be tested, match gathering techniques to situations and read a traceability matrix for gaps and orphans. (CO-3)
- Repair a flawed use-case diagram and a flawed class diagram, covering actors, include and extend, multiplicity, aggregation, composition and generalization. (CO-5)
- Choose the UML diagram that a question calls for, trace events through the Booking state machine and detect overlapping guards. (CO-6)
- Compute instability from a table of efferent and afferent counts, and run a weighted decision matrix with hard-constraint screens applied before scoring. (CO-7)

## Key terms

- **Concept map**: a diagram of the stages of a body of knowledge, each tagged with the question it answers, so that a topic is remembered by its job and not only by its name.
- **Predictive and adaptive methodology**: a predictive method plans the whole effort in advance and changes through formal control; an adaptive method plans in short cycles and expects requirements to move.
- **Payback period**: the time, counted from go-live, for cumulative net benefit to equal the money invested.
- **Functional and non-functional requirement**: a functional requirement states what the system does or holds; a non-functional requirement states how well, or under what conditions, it must do it.
- **Orphan and gap**: in a traceability matrix, an orphan is a downstream item (such as a use case) with no requirement behind it, and a gap is a requirement with nothing that realizes it.
- **Include and extend**: include marks mandatory, reusable behavior of the base use case; extend marks optional or conditional behavior added at an extension point.
- **Multiplicity**: the number or range at one end of an association stating how many objects at that end go with one object at the other end.
- **Aggregation, composition and generalization**: aggregation is a whole-part link whose part can live on without the whole (hollow diamond); composition ties the part's life to one whole (filled diamond); generalization is an is-a link drawn with a hollow triangle at the superclass.
- **Overlapping guards**: two transitions leaving one state on the same event whose guards can both be true, which makes the state machine ambiguous.
- **Deferred event**: an event a state lists with defer; it waits in the event pool until the object reaches a state that can handle it.
- **Instability**: I = Ce / (Ca + Ce), where Ce counts the modules a module depends on and Ca counts the modules that depend on it.
- **Hard constraint**: a condition an option must meet to be acceptable at all; it is applied as a pass or fail screen before any weighted scoring.

## The concept map of Weeks 1 to 8

The first half of the course tells one story. A technology lives inside a society and an organization (Weeks 1 and 2). The organization decides whether a system is worth building and how to run the work (Week 3), and the team chooses how it will work (Week 4A). It finds out what the system must do (Weeks 4B and 5A), models what the system does for whom (Week 5B), what it must know (Week 6) and how it behaves over time (Week 7), and then starts turning the models into a design (Week 8). Read the figure left to right and top to bottom. It adds two things to a list of chapters: each box carries the question that stage answers, and the band underneath shows the thread that runs through every box.

{{svg: w09a-concept-map.svg | Concept map of Weeks 1 to 8 as eight linked boxes in two rows, each with the question it answers and its key ideas, with a band beneath showing the traceability thread from need to requirement, use case, class, behavior model, design element and test | The first half of the course as one map. The shaded boxes are the modelling stages, and the band beneath is the thread that links them.}}

| Stage | The question it answers | What you produce | A typical exam move |
|---|---|---|---|
| Foundations and social context | What is this system, and who does it change? | Block diagram, stakeholder analysis | Place the boundary, name inputs and outputs, name a winner, a loser and a mitigation |
| Planning and the SDLC | Should we build it? | System request, feasibility view, business case, charter | Judge three lenses, compute payback, name the assumption that drives it |
| Methodologies | How will we work? | A methodology choice for a context | Choose, justify with named factors, state the cost |
| Requirements | What must it do? | Requirement statements, matrix, as-is and to-be view | Classify, rewrite, trace |
| Use cases | Who does what? | Actors, use cases, descriptions | Fix actors, boundary, include and extend |
| Class diagrams | What does it know? | Classes and associations | Read multiplicity, choose the symbol, test is-a |
| Behavior models | How does it act? | Activity, sequence and state machine diagrams | Choose the diagram, trace tokens or events |
| Moving to design | How is it built, and by whom? | Layers, packages, metrics, a strategy | Compute instability, apply screens, read dependency direction |

The thread in the band is traceability. A business need leads to a requirement, a requirement to a use case, a use case to classes and behavior, and those to design elements and tests, and you should be able to walk the chain in both directions. Many exam questions are traceability questions in disguise: "which model is missing here?" and "which element has no reason to exist?" are the same question asked from two ends.

### Foundations and social context (Weeks 1 and 2)

The first two weeks give you vocabulary that every later model assumes. Technology has a form (what it is made of) and a function (what it does), and analysts start from function. A system is a set of interacting elements treated as one whole with a purpose; the boundary is a line someone chose, and inputs and outputs are the flows that cross it, each of which is matter, energy or information. Systems nest, send feedback, and show emergent behavior that no single element has. An information system is best seen as socio-technical: the technical and social sides emerge together and have to be studied together.

Week 2 added the context. Technology and society shape each other, so a design is never value-neutral: a waitlist rule favors some members and instructors and costs others. Adoption spreads along an S-curve through innovators, early adopters, the early and late majority and laggards. The technology, organization, environment (TOE) framework sorts the factors behind an adoption decision into the three contexts in its name. The Gartner hype cycle describes expectations in five phases: Innovation Trigger, Peak of Inflated Expectations, Trough of Disillusionment, Slope of Enlightenment and Plateau of Productivity. Build, buy or hybrid is decided on needs, lifetime cost, time to market, skills and future needs.

Try three self-test questions before you move on. First, where is the PBMS boundary, and what crosses it when a membership renews? The payment gateway sits outside, so a charge request leaves PBMS and a confirmation comes back. Second, which TOE context holds each of these: instructors who are loyal to the old booking app, the date on which that app's vendor ends the small-business tier, and the gateway's programming interface? The first is organization (people and culture), the second is environment (a supplier's decision) and the third is technology. Third, who loses when waitlist promotion becomes automatic, and what mitigation would you offer? Instructors who used to manage their regulars informally lose some control, and a rule that lets an instructor hold a few spots for regulars, approved by the studio manager, is one mitigation. The answer to such a question is a pair: a named group and a specific change to the design or plan.

### Planning and the SDLC (Week 3)

The systems development life cycle (SDLC) has four phases, and each answers a different question. Planning asks why build this and how to organize the work, and produces the project plan. Analysis asks who uses the system and what it must do, and produces the system proposal. Design asks how the system will work and produces the system specification. Implementation builds, delivers and supports the system, and produces working software and a support plan. Detail grows by gradual refinement, and loops back to an earlier phase are normal.

Planning starts with a system request: sponsor, business need, business requirements, business value and special issues. Feasibility analysis then asks three separate questions. Technical feasibility asks whether it can be built or bought with the skills, technology and time available. Economic feasibility asks whether the benefits justify the costs and rests on a cost-benefit view. Organizational feasibility asks whether the people affected will accept it and fold it into their work. A business case compares genuinely different options, always including do nothing, and ends in a recommendation that names its key assumption. The project charter authorizes the work with measurable objectives, explicit exclusions, assumptions, constraints and a named decision authority. An assumption is believed but unconfirmed, and a constraint is a limit that holds until formally changed: ClassSpot's end date is a constraint, and the expectation that the payment gateway has a usable interface is an assumption.

### How to study from this map

Reading is the weakest way to prepare. Use the map in three passes instead.

1. **Cold recall.** Close the notes and redraw the map from memory, adding for each stage its question, one artifact and one common error. Gaps show you where to read.
2. **Cold problems.** Redo each worked problem below with the solution covered, writing a full answer as you would on the exam, and only then compare. A correct answer with no reasoning earns less than a reasoned answer with a small slip.
3. **Cross-links.** Pick any two stages that touch and write a sentence about how a change in one reaches the other, for example how a new waitlist rule reaches the use case, the class model and the state machine. The worked example near the end of this page does this for one rule.

For what the exam looks like, how long it runs and what you may bring, see the exam page rather than relying on this lecture or on a classmate.

## Worked problems: choosing a methodology and judging feasibility

These two problems practice the choose-and-justify skill. A grader is not hunting for one right answer so much as for a claim, evidence taken from the scenario, and an honest statement of what the choice costs.

### Problem 1: which methodology?

*Scenario A.* Pulse needs a payroll export that lists every class each instructor taught in a month so the bookkeeper can pay per-class fees. The pay rules are written in signed contracts and are not expected to change this year. The bookkeeper can review once a week, the auditors expect signed specifications, and two developers will build it.

*Scenario B.* Pulse wants a redesigned "find a class" screen for members. Nobody can say which layout members will respond to, the team can put a prototype in front of members at the front desk every few days, and the date set by the vendor's sunset is firm.

Try both before reading on. The method is to rate the five factors and the documentation duty, and then let the ratings point.

| Factor | Scenario A: payroll export | Scenario B: find-a-class screen |
|---|---|---|
| Requirements clarity | High: rules sit in contracts | Low: nobody knows what works |
| Risk and novelty | Low: routine calculation | Medium: member behavior is unknown |
| Schedule pressure | Moderate | High: the date does not move |
| Team size | Two developers | A small team |
| User availability | Low: one review a week | High: users reachable every few days |
| Documentation duty | Yes: signed specifications | No |
| What it points to | Plan-driven (waterfall) | Adaptive (agile, with an early throwaway prototype) |

A strong answer has four parts: the claim, the evidence, the cost and the mitigation. For A: use a plan-driven approach, because clarity is high, risk is low and the auditors require signed documents, so specifying up front is cheap and has value. The cost is that a change in the contract rules would go through formal change control and take longer, and the mitigation is to keep the rate table in one place so a change touches one place. For B: use an adaptive approach, starting with a throwaway prototype of the screen to settle the biggest unknown, because clarity is low, users are available and the date is fixed. The cost is that scope becomes less predictable, so with time and money fixed the team must flex scope, and the mitigation is a prioritized backlog so the must-haves ship first and a named Product Owner to decide quickly.

Notice what a weak answer does. It declares one method "best", says agile means no documents, or says waterfall cannot change. Those are slogans. Plan-driven methods favor stable, documented, contract-driven work, adaptive methods favor fuzzy requirements and ready users, and each can be bent. A whole program is often a reasoned hybrid, as in Week 4A, where billing ran plan-driven and the member experience ran agile. A hybrid works only if the seams, such as the shared Member and Booking records, are agreed early.

### Problem 2: a feasibility judgment

After PBMS is live, the steering group considers a QR check-in add-on: a member shows a code on a phone and the front-desk tablet scans it. Only two facts come from the case packet: studio Wi-Fi was not built for a business-critical system, and front-desk staff turn over often. Every figure below is an illustrative assumption for this exercise.

| Item | Assumption |
|---|---|
| One-time cost (build, testing, training) | $48,000 |
| Gross monthly benefit (front-desk time saved at peak, fewer abandoned queues) | $3,500 |
| Running cost | $500 per month |
| Steering group's rule of thumb | Payback within 24 months of go-live |

Judge it on all three lenses, compute payback and ROI, test the main assumption and make a recommendation.

*Economic lens.* Net benefit is $3,500 minus $500, which is $3,000 a month. Payback is $48,000 divided by $3,000, which is 16 months, inside the 24-month rule. Over 36 months the benefits are $126,000 and the costs are $48,000 plus $18,000 of running cost, which is $66,000, so ROI is $60,000 divided by $66,000, about 91 percent. The payback clock starts at go-live, not at kickoff. Now stress the assumption that matters most. If only 60 percent of the gross benefit arrives, the gross is $2,100, the net is $1,600 and payback is $48,000 divided by $1,600, which is 30 months, and the rule is broken. The answer to "is it economically feasible?" is therefore "yes if the time saving is real", and the step that matters is naming that assumption.

*Technical lens.* Scanning needs a camera on the tablet and a live check of the booking. Because the Wi-Fi is unreliable, the design needs a fallback, such as a local copy of today's roster. This is moderate risk, not a blocker.

*Organizational lens.* High turnover argues for something that is quick to learn, and a QR scan may help; but some members will not have the app or a phone that works, so manual lookup must stay. Acceptance risk is low to moderate.

*Recommendation.* Approve a pilot at one studio, with manual lookup preserved, and set the pass mark where the rule of thumb breaks. Payback in 24 months needs a net of $2,000 a month, so a gross benefit of $2,500, about 71 percent of the assumption. If the pilot shows at least that, roll out; if not, stop. A recommendation that names its test is worth more than one that says "looks good".

## Worked problems: classifying requirements and tracing them

### Problem 3: sort and repair these statements

Classify each statement as a business, functional or non-functional requirement, or as something that is not a requirement at all, and rewrite any that fail the quality tests (singular, verifiable and free of design).

| Statement | Classification | Reasoning and repair |
|---|---|---|
| "Members should rarely be surprised by a full class." | Business requirement, but vague | States why, not what, and cannot be checked. Anchor it to a measure from the case: booking complaints fall from about 150 to under 40 a month. |
| "When a Confirmed booking is cancelled and the class has a waitlist, the system promotes the next member and notifies them." | Functional | A step you could demonstrate. It is singular enough to test. |
| "Waitlist notifications reach the member within 60 seconds for 95 percent of promotions." | Non-functional (performance) | How well, with a number and a condition. The target is illustrative. |
| "The roster screen uses a blue header and a drop-down for class type." | Not a requirement: a design decision | Describes a screen, not a need. Repair: the front desk can find a class on the roster by type. |
| "The system must be easy to use and the check-in screen must load quickly." | Two non-functional statements, both unverifiable | Split and measure: a new associate completes check-in unaided after 30 minutes of training; the screen loads within 2 seconds for 95 percent of requests at peak. |
| "The system stores card numbers securely." | Non-functional (security), but vague and out of scope | Payment processing stays with the existing gateway. Repair: PBMS does not store card numbers, and the gateway holds them. |

Two habits generalize. The first is to look for the verb: if the statement describes something the system does or holds, it is functional, and if it describes how well or under what condition, it is non-functional, so a single sentence containing both is two requirements. The second is to demand a number from any quality word, such as fast, easy, secure or reliable.

### Matching a technique to a situation

| Situation | Best fit | Main risk to name |
|---|---|---|
| Learn what the Saturday check-in queue is really like, including workarounds nobody wrote down | Observation | The Hawthorne effect, and a quiet period giving a misleading picture |
| Find out how many of roughly 9,000 members want text alerts for waitlist offers | Questionnaire | Self-selection and shallow answers |
| Instructors and front-desk staff disagree about waitlist rules | Joint Application Development (JAD) session | Facilitator dependence and dominant voices |
| Understand the as-is booking process from forms and exports | Document analysis | Documents show designed behavior, not actual behavior |
| Learn a studio manager's reasons for wanting cross-studio reports | Interview | Hierarchy bias and the loudest voice |

When an item asks you to order the techniques, give a reason for each position. A defensible Pulse order is document analysis first (cheapest, and it gives vocabulary), then interviews for depth by role, then JAD to settle conflicts in one room, then a questionnaire to test how widespread each need is, then observation to check beliefs against behavior. Other orders are fine if reasoned in terms of cost, depth, breadth and what each step feeds into the next.

### Reading a small traceability matrix

A requirements definition links requirements to the use cases that realize them. Read this fragment for defects.

| Requirement | UC-01 Book a Class | UC-02 Join Waitlist | UC-03 Check In | UC-05 Redeem Loyalty Points |
|---|---|---|---|---|
| FR-01 A member can book a class | X | | | |
| FR-02 The next waitlisted member is promoted when a spot opens | | X | | |
| FR-03 The front desk can check in a member, and the system emails a receipt and updates the trainer's calendar | X | X | X | |
| FR-04 Managers can run a cross-studio utilization report | | | | |

Three readings. FR-04 has an empty row, so it is a gap: a requirement with no use case. UC-05 has an empty column, so it is an orphan, and here it is doubly suspect because the case packet lists a loyalty program as out of scope. FR-03 is crowded across three use cases because it hides several functions in one sentence, so it is a compound requirement that should be split before it can be traced or tested. Fixing a matrix means either adding the missing link, deleting the stray item or splitting the crowded row, and then saying which.

## Worked problem: fixing a flawed use-case diagram

### Five models and four object-oriented ideas

Week 5B gave the vocabulary this problem relies on. UML offers one diagram for each of five business models: the class diagram for structure, the use-case diagram for functions, the activity diagram for processes, the state machine diagram for the life cycle of one object and the sequence diagram for information flows. Structure shows what a system is made of, and behavior shows what happens over time. Separately, a black-box view shows a system only from outside, and a white-box view shows what is inside, so a use-case diagram is behavioral and black-box. Object-oriented thinking adds four ideas: encapsulation bundles data with its operations and protects it, abstraction exposes what a user needs and hides the how, inheritance lets a subclass reuse and extend a superclass, and polymorphism lets different classes answer the same message in their own way. A Booking that exposes `checkIn()` and keeps its status private shows the first two; Instructor and PersonalTrainer inheriting from StaffMember shows the third.

### Problem 4: five planted defects in a use-case diagram

Here is a use-case diagram a teammate drew for the Pulse booking area. It contains five planted defects. Name each one, say what the diagram claims, and say what the business really means, before you read the key.

{{svg: w09a-flawed-use-case.svg | A use-case diagram inside a system boundary with five numbered defects. An actor named Maria is linked to two use cases. The Payment Gateway actor is drawn inside the boundary. An include arrow runs from Verify Active Membership to Book a Class. Book a Class has an include arrow to Join Waitlist. Check In at Front Desk has an extend arrow to Book a Class. | A flawed Pulse Fitness use-case diagram. The numbers mark the planted defects; they are not part of UML.}}

Run the review checklist in order: actors, boundary, then each dashed arrow, asking which way it points and whether the base can finish without the target.

| # | What the diagram shows | The defect | Repair |
|---|---|---|---|
| 1 | An actor named Maria | An actor is a role, not an individual. Maria plays the role Member, and a role can be played by many people. | Rename the actor Member. |
| 2 | The Payment Gateway drawn inside the boundary | Actors are outside the system. The case packet says PBMS integrates with the gateway and does not replace it. | Move the gateway outside the boundary, on the supporting-actor side. |
| 3 | An include arrow from Verify Active Membership to Book a Class | The arrow is reversed. The base reaches out to what it always needs, so include runs from the base to the included use case. | Draw the include from Book a Class to Verify Active Membership. |
| 4 | Book a Class includes Join Waitlist | Include means mandatory, and most bookings never join a waitlist. This is optional and conditional behavior. | Make Join Waitlist extend Book a Class at the extension point "class is full", with the arrow from Join Waitlist to Book a Class. |
| 5 | Check In at Front Desk extends Book a Class | Extend is not a way to say "happens afterward". Check-in is a separate goal, usually days later, for a different actor. | Delete the arrow. The link between booking and check-in is the Booking's life cycle, shown on a state machine. |

Two tests settle almost every include or extend question. The first asks whether the base use case can reach its goal without the second one. If it cannot, and the behavior is shared, it is an include. If it can, and the behavior runs only when a condition holds, it is an extend. The second asks which way the arrow points: include points from the base to the included use case, and extend points from the extension to the base. Because the directions are opposite on purpose, a reversed arrow says the opposite thing, which is why defect 3 is a real error and not a typo.

Finally, ask whether each use case is a goal an actor cares about. "Click the Book button" is a step, not a use case, and "Choose a tier" is a step inside Purchase Membership. After repair the diagram makes four claims you can read aloud: a Member books a class, booking always verifies membership, a full class optionally leads to the waitlist, and the gateway is an outside actor that helps only when money moves.

## Worked problem: reading and fixing a class diagram

### The reading routine

A class diagram carries more claims per square inch than any other diagram, so use a fixed routine. First, read every multiplicity aloud in both directions. The number beside a class counts the objects of that class for one object at the other end. Second, check each symbol: the diamond goes at the whole's end, filled for composition and hollow for aggregation, and the generalization triangle goes at the superclass end. Third, apply the lifetime test to any diamond: does the part have a life of its own, can it be moved or shared, and should it be deleted with the whole? Fourth, look for attributes that are really classes and for stored values that can be computed.

### Problem 5: five planted defects in a class diagram

This fragment of the Pulse model has five planted defects. Find them.

{{svg: w09a-flawed-class.svg | A class diagram with six classes and five numbered defects. Member and Booking are joined with zero or more at the Member end and one at the Booking end. Studio and Equipment are joined by composition with a filled diamond at Studio. MaintenanceRecord is joined to Equipment by a generalization triangle at Equipment. ClassSession lists an instructor attribute of type String and a stored bookedCount attribute. | A flawed Pulse Fitness class diagram. Equipment can be moved between studios or sold, and maintenance records are kept as an audit trail.}}

| # | What the diagram says | The defect and the repair |
|---|---|---|
| 1 | Zero or more at the Member end, one at the Booking end | Reading aloud: a booking belongs to many members, and a member has exactly one booking. That is backwards. The numbers belong the other way: 1 beside Member and 0..* beside Booking. |
| 2 | A filled diamond at Studio on the line to Equipment | Composition claims that a piece of equipment belongs to one studio and is deleted with it. Under the stated assumption that equipment can be moved or sold, the part has a life of its own, so use aggregation: a hollow diamond at Studio, with 1 at the Studio end and 0..* at the Equipment end. |
| 3 | A generalization triangle between MaintenanceRecord and Equipment | The is-a sentence fails in both directions: a record is not a kind of equipment, and equipment is not a kind of record. The real relationship is has-a. Use a plain association, 1 beside Equipment and 0..* beside MaintenanceRecord. |
| 4 | `instructor : String` on ClassSession | An instructor has attributes and relationships of its own and teaches many sessions, so it is a class. Add Instructor and an association, 1 Instructor to 0..* ClassSession. |
| 5 | `bookedCount : Integer` stored on ClassSession | The value can be computed from the session's Confirmed bookings, and a stored copy drifts out of date whenever a cancellation or promotion forgets to update it. Delete it, or mark it as derived with a leading slash. |

The Booking to ClassSession line is the one correct association: zero or more bookings for one session, and exactly one session for each booking. Note also what is not a defect: the Equipment to MaintenanceRecord association could be drawn as composition with a stated reason, but because Pulse keeps repair history after a machine is retired, "deleted with the whole" is false, and the plain association is the better reading.

### Two more decisions to practice

*Generalization or attribute?* Suppose a teammate proposes BasicMembership, PremiumMembership and EliteMembership as three subclasses of Membership. Apply the tests. Are they truly different kinds, with attributes and operations the others lack? If they differ only in a tier name and a price, a `tier` attribute does the same job with less machinery, and the rules that depend on tier, such as priority on the waitlist, can read the attribute. Compare Instructor and PersonalTrainer under StaffMember: each adds attributes and operations the other lacks (certifications and `teachClass()` against an hourly rate and `bookSession()`), and both really are staff members, so that hierarchy earns its triangle. A hierarchy is justified by real differences and substitutability, not by similar names.

*State the reason.* Whenever you draw a diamond, write one sentence naming the whole and what happens to the parts if the whole disappears. A diamond with no reason loses credit even when the symbol is defensible. And whenever many-to-many appears, ask whether the link needs a home for its own facts: Booking sits between Member and ClassSession, and PersonalTrainingSession between Member and PersonalTrainer, for that reason.

## Which diagram, and tracing a state machine

### The question picks the diagram

The most reliable way through the three behavior diagrams is to ignore the topic and read the question. If a question asks what can happen and in what order, which steps can run in parallel, or where the hand-offs between people fall, it asks for an activity diagram. If it asks which object sends which message to which other object in one scenario, it asks for a sequence diagram. If it asks which states one object can be in and which events move it, it asks for a state machine. Structure questions go to the class diagram when they are about what is kept and how many, and to the package diagram when they are about which group of classes depends on which. What the system offers each role goes on a use-case diagram, and where software runs on hardware goes on a deployment diagram, which the course only previews.

{{svg: w09a-which-diagram.svg | A table of seven UML diagrams, each paired with the question it answers and a Pulse Fitness example, with behavior diagrams shaded | Seven diagrams and the question each answers. The shaded rows are behavior diagrams.}}

Use the widget to test yourself. It shows a Pulse Fitness question, asks for the diagram, and explains why the tempting wrong answer fails.

{{widget: which-diagram | Read a Pulse Fitness question, choose the UML diagram that answers it, and read the reasoning for the right answer and for the tempting wrong one. A score and a list of your mix-ups appear at the end.}}

Two activity-diagram traps are worth a sentence each, because they are classic. A join placed where two decision branches come together waits for a token on both branches, only one of which ever arrives, so the process hangs. A merge placed where two forked flows come together lets the first token through and then the second, so every action after it runs twice. Decision and merge never wait; fork starts everything; join waits for everything. In a sequence diagram, every message is a claim that the receiving object's class has that operation, which is how a sequence diagram tests the class model.

### Problem 6: tracing events through the Booking machine

The canonical Booking machine has seven states: Requested (initial), Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. Memorize it as a table of eight transitions, because every trace is a walk over that table.

{{svg: w09a-booking-trace.svg | The Booking state machine with one trace highlighted in four numbered steps from Requested to Waitlisted, to Confirmed, to CheckedIn and to Completed, plus a note box listing events that are discarded | Tracing a booking that starts on a full class. A heavy line marks each move, and the note lists events that find no enabled transition.}}

Trace this story. A member books a class that is full. Later a spot opens, the member checks in on class day, and the class ends.

| Step | State before | Event [guard] | Guard value | State after |
|---|---|---|---|---|
| 1 | Requested | capacityChecked [class full] | True (the other guard, seats available, is false) | Waitlisted |
| 2 | Waitlisted | spotOpened [next in line] | True for this booking | Confirmed |
| 3 | Confirmed | checkIn [on class day, before class end] | True | CheckedIn |
| 4 | CheckedIn | classEnds | No guard | Completed |

Now the harder skill, which is saying what does not happen. An event that finds no enabled transition in the current state is discarded, and the state does not change. So `memberCancels` while CheckedIn is discarded, because the only memberCancels transitions leave Waitlisted and Confirmed. `checkIn` while Waitlisted is discarded. `spotOpened` reaching a Confirmed booking is discarded. And `memberCancels` on a Confirmed booking after the class has started has a guard that is false, so it is discarded too. If that booking then sees `classEnds` and was never checked in, it moves to NoShow. Completed, Cancelled and NoShow have no way out, so once there, every event is discarded.

Deferral is the other fate. In the Membership machine, a Frozen membership lists defer for changeTier. A tier-change request that arrives while Frozen is not discarded: it waits in the event pool and is handled once the membership reaches a state that can handle it, for example Active after unfreeze. If the membership is cancelled first, the deferred request is discarded. Deferral parks an event; it never triggers anything by itself.

### Spotting overlapping guards

When two transitions leave one state on the same event, their guards must be mutually exclusive. The canonical machine passes: from Requested, `capacityChecked` has [seats available] and [class full], which cannot both be true. Now study a hypothetical change. A team adds a late-cancellation rule (the two-hour threshold is an illustrative number, not Pulse policy) and draws two transitions from Confirmed on `memberCancels`: one to Cancelled with the guard [two hours or more before start], and one to a new state, LateCancelled, with the guard [two hours or less before start]. At exactly two hours both guards are true, so the machine does not say which transition fires, and two teams will build two behaviors. The repair is to make the boundary belong to one side: [more than two hours before start] and [two hours or less before start]. The same defect hides in softer wording, such as a guard [class is popular] beside [seats available], which a popular class with seats left satisfies. A good review habit is to test each guard pair at the boundary value. Guards need to be exclusive, not complete: if no guard is true, the event is simply discarded, which may be deliberate.

One last connection ties this back to use cases. A flow in a use-case description becomes a transition only if it leaves an existing object in a different state. A refusal, such as booking declined because the membership is not active, creates no Booking, so no transition results, and it still belongs in the use-case text.

## Design: layers, instability and the strategy matrix

### Layers, coupling and cohesion in brief

Week 8 turned the analysis models into a design. Design begins by verifying that the models agree (fidelity) and that behavior and structure match message by message (balancing). The architecture is then drawn in layers: foundation, problem domain, data management, human-computer interaction (HCI) and physical architecture. On a package diagram a dashed arrow from A to B means A depends on B, and the rule to remember is that the screens, the storage and the gateways depend on the problem domain, never the reverse, so a new screen or database leaves the booking rules alone. An arrow that points out of the problem domain toward a screen is the architecture upside down.

Coupling is how strongly modules depend on each other, and the goal is low coupling; cohesion is how closely the parts of one module belong together, and the goal is high cohesion. Merging everything into one class drives coupling to zero and ruins cohesion, so neither is a goal alone. Connascence compares dependencies: two components are connascent if a change to one requires a change to the other to keep the system correct, described by strength, locality and degree. The rule of thumb is that stronger forms across larger distances are worse, and the fix is usually to turn a strong form into a weaker one, such as replacing the status code 3 with a named value Waitlisted.

### Problem 7: compute instability

Seven modules and the dependencies among them are drawn below. Each arrow runs from a module to the module it depends on. Compute Ce, Ca and I for every module, then find any arrow that points toward a less stable module.

{{svg: w09a-instability-graph.svg | A dependency graph of seven Pulse Fitness modules with Ce, Ca and instability printed in each box. DashboardUI and FrontDeskApp have instability 1.00, ReportingService 0.67, WaitlistService 0.50, ScheduleService 0.40, and BookingStore and NotifyGateway 0.00. A warning badge marks the arrow from ScheduleService to WaitlistService. | Instability of seven modules. Dashed arrows run from a module to the module it depends on.}}

Count outgoing arrows for Ce and incoming arrows for Ca, then apply I = Ce / (Ca + Ce).

| Module | Depends on | Depended on by | Ce | Ca | I |
|---|---|---|---:|---:|---:|
| DashboardUI | ReportingService, ScheduleService | none | 2 | 0 | 1.00 |
| FrontDeskApp | ScheduleService, WaitlistService | none | 2 | 0 | 1.00 |
| ReportingService | ScheduleService, BookingStore | DashboardUI | 2 | 1 | 0.67 |
| ScheduleService | WaitlistService, BookingStore | DashboardUI, FrontDeskApp, ReportingService | 2 | 3 | 0.40 |
| WaitlistService | BookingStore, NotifyGateway | FrontDeskApp, ScheduleService | 2 | 2 | 0.50 |
| BookingStore | none | ReportingService, ScheduleService, WaitlistService | 0 | 3 | 0.00 |
| NotifyGateway | none | WaitlistService | 0 | 1 | 0.00 |

Reading the result takes judgment, not just arithmetic. Instability is not a grade: screens at 1.00 are natural, since nothing depends on them and they should be easy to change, and a store at 0.00 is natural as long as what it exposes is steady. The warning sign is a dependency that points from a more stable module toward a less stable one. Here exactly one arrow does so, ScheduleService (0.40) to WaitlistService (0.50), and the gap is small, so call it a mild finding and not a defect. It is still worth a sentence, because the waitlist holds the ordering rules that the Elite priority will change, so it is likely to move more often. A reasonable mitigation is for ScheduleService to reach it only through a narrow, stable interface. Remember too that when Ce and Ca are both zero the ratio is undefined, and that instability counts modules, not the strength of each link, so read it together with connascence.

### Problem 8: a weighted matrix where a constraint overrides the score

Pulse is choosing how to get the front-desk check-in console. The case packet warns that studio Wi-Fi was not built for a business-critical system, so, as an exercise rule, the console must keep checking members in for at least 30 minutes with no network. The options are to build it in-house, buy a cloud-only product or outsource it. Weights and scores below are illustrative, from 1 (poor) to 5 (strong), and a high cost score means cheap and a high risk score means safe.

| Criterion | Weight | Build | Buy (cloud-only) | Outsource |
|---|---:|---:|---:|---:|
| Fit to requirements | 5 | 5 | 4 | 4 |
| Time to value | 3 | 2 | 5 | 3 |
| Total cost (high is cheap) | 4 | 3 | 5 | 2 |
| Delivery risk (high is safe) | 3 | 3 | 4 | 3 |
| **Weighted sum** | 15 | 52 | 67 | 46 |
| **Weighted score (out of 5)** | | **3.47** | **4.47** | **3.07** |

On the matrix alone the cloud-only product wins by a mile. Now apply the hard constraint as a screen. A cloud-only product cannot check anyone in without a network, so it fails the offline rule and is removed before scoring. The survivors are Build at 3.47 and Outsource at 3.07, and Build is the recommendation, with the matrix doing its honest job of ranking what remains.

Why not simply add "offline operation" as a fifth criterion? Try it with weight 3, scoring Build 5, Buy 1 and Outsource 3. With the new row the total weight is 18, so Build rises to 67 over 18, which is 3.72, and Buy rises to 70 over 18, which is 3.89, so Buy still wins. A weighted sum is compensatory: the cloud-only product's strong scores on time and cost buy back its failure on the one thing that cannot be traded. That is the lesson. Hard constraints are pass or fail, so they are tested first, and only then do the weights rank what is left. A complete answer also adds a sensitivity remark: raise the weight on time to 6 and Build falls to 3.22 against 3.06 for Outsource, so the ranking of the survivors holds, but you should say how far scores can move before it flips. If every option fails a screen, the analyst does not pick the least bad failure. The analyst returns to the sponsor and asks which constraint can change.

## Pulse Fitness worked example

This Pulse Fitness example traces one change request through the first half of the course. The best proof that the first half of the course hangs together is to push a single change through every stage. The sponsor, Renee Okafor, asks that when a spot opens in a full class, Elite members on the waitlist be promoted ahead of other tiers. The case packet already lists a priority waitlist among the Elite benefits, so the rule is a refinement of requirement FR-03 in the Assignment 2 key, which says the system promotes the first Waitlisted member and notifies them. Follow the change through the stages, and notice that it touches almost every model while adding no new use case and no new state.

| Stage | What the change touches | The check to run |
|---|---|---|
| Social context | Elite members gain a faster route to a seat; Premium and Basic members on the same waitlist lose some chances. | Name the winners and losers, and mitigate the heaviest loss, for example by publishing the rule at sign-up so it is not a surprise. |
| Feasibility and methodology | A small change with low cost and low technical risk, handled inside the adaptive booking workstream. | The three lenses still apply: the organizational lens matters most, because Premium members vote with their feet. |
| Requirement | FR-03 must say what "first" means: Elite members before others, and within a tier, the earliest to join. | Singular, verifiable, free of design. Rewrite, keep the identifier and update the traceability matrix. |
| Use case | Join Waitlist and the promotion steps gain a rule. The diagram is unchanged: Join Waitlist still extends Book a Class at "class is full". | An extend is not a place for ordering rules. Update the description text, not the include and extend arrows. |
| Class model | Membership already has a tier, and Booking already has a creation time. Together they are enough to compute the order. | Do not store a "position" attribute: it is derived and would drift. Let an operation compute it. |
| Activity and sequence | The promotion flow gains an action that chooses the next waitlisted booking, and a message from the booking service to the session. | Balancing: whichever class receives that message must own the operation, so ClassSession gains it in the class model. |
| State machine | No new states or transitions. The guard [next in line] on the move from Waitlisted to Confirmed now depends on the ordering rule. | Guards across bookings stay exclusive: when a spot opens, every waitlisted booking gets the event, but exactly one has a true guard. |
| Design | The ordering rule belongs in the problem domain, not in a screen or a database query. Booking now reads Membership. | Check dependency direction. Membership already consults bookings when a freeze is requested, so two packages may now depend on each other, a cycle to break with a one-way dependency. |
| Design strategy | If PBMS is a bought platform, it must support tier-based waitlist order. | Put it in the scripted vendor demonstration, since a hard requirement belongs in a screen, not in a weighted score. |

Read down the right-hand column and you will see the thread from the concept map in action. One new sentence in a requirement reaches the use-case text, the class model, two behavior diagrams, a state machine guard, the layer assignment and the sourcing decision, and each reach has a specific check. A student who can run those checks on a change request has the skill the midterm is trying to measure, whichever form the question takes.

## Common mistakes

- Reading a diagram's symbols from the wrong end. The include arrow runs from the base, the extend arrow runs from the extension, diamonds sit at the whole's end and triangles at the superclass end, and multiplicity counts the objects next to it for one object at the other end. Read every end aloud before you judge a diagram.
- Answering a "choose and justify" question with a claim and no cost. For a methodology, a feasibility call or a sourcing decision, name the evidence from the scenario, then say what the choice gives up and how you would reduce that loss.
- Letting a score or a payback figure hide its weakness. A weighted sum is compensatory, so a hard constraint must be a pass or fail screen applied first, and a payback number is only as good as the one assumption that drives it, which you should name and stress.
- Choosing a diagram by topic instead of by question, and mishandling events. A question about statuses is a state machine question even when it mentions bookings, and an event with no enabled transition is discarded, which is different from a deferred event waiting in the pool. Guards that can both be true at the boundary make a machine ambiguous.
- Reading instability as a grade or counting it backwards. Ce counts what a module depends on and Ca counts what depends on it. A value of 1.00 is not bad and 0.00 is not good; the warning is a dependency that points toward a less stable module.

## Check yourself

{{check
q: A member's membership must be confirmed as active every time a class is booked, and the same check is needed when a personal training session is scheduled. How should the use-case diagram show this?
a: An extend arrow from Book a Class to Verify Active Membership
a: An include arrow from Book a Class to Verify Active Membership | correct
a: An include arrow from Verify Active Membership to Book a Class
why: The check is mandatory and shared, so it is an include, and an include arrow runs from the base use case to the included one. Extend is for optional, conditional behavior such as joining a waitlist.
}}

{{check
q: A Pulse module depends on two other modules and six modules depend on it. What is its instability, and what does the value suggest?
a: 0.75, so it is very easy to change
a: 0.33, so it is moderately unstable
a: 0.25, so it is fairly stable and costly to change | correct
why: Ce is 2 and Ca is 6, so I is 2 divided by 8, which is 0.25. A low value means many modules depend on it, so a change would be felt widely.
}}

{{check
q: Which pair of guards on the same event leaving the same Booking state is safe?
a: [more than two hours before start] and [two hours or less before start] | correct
a: [two hours or more before start] and [two hours or less before start]
a: [seats available] and [class is popular]
why: The first pair gives each value a single side, so exactly one guard can be true. The second pair overlaps at exactly two hours, and the third overlaps for a popular class that still has seats.
}}

{{check
q: A weighted matrix ranks a cloud-only product first, but the console must keep working for 30 minutes without a network and this product cannot. What is the right step?
a: Keep the product and raise the weight of the offline criterion until it loses
a: Average its score with the offline requirement
a: Choose it, because its weighted score is the highest
a: Screen it out as failing a hard constraint, then rank the remaining options | correct
why: A hard constraint is pass or fail. A weighted sum is compensatory, so a high score elsewhere can hide a failure that cannot be traded off, which is why screens come before scores.
}}

{{check
q: A class diagram shows a hollow diamond at the Equipment end of the line to Studio. What does it claim?
a: Equipment is a part of a Studio and can be moved to another
a: Equipment is the whole and a Studio is one of its parts | correct
a: A Studio is a kind of Equipment
why: Diamonds sit at the whole's end, so a diamond at Equipment makes Equipment the whole. The intended claim is the opposite: the diamond belongs at the Studio end.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Pulse Fitness wants a substitute-instructor feature (an illustrative idea, not part of the case packet). When an instructor cannot teach a session, a studio manager raises a substitute request, qualified instructors are offered the session, and one accepts. Your team plays the analysis team and runs a mini-midterm on this feature, using the stages of the concept map. Use the Pulse Fitness case packet for facts, and label every estimate as an assumption.

**Steps**

1. (0 to 5 minutes) Choose a methodology for the feature and justify it with two named factors, the cost you accept and one mitigation. Write one sentence on each feasibility lens.
2. (5 to 12 minutes) Sketch a use-case diagram with roles as actors. Include at least one include and one extend, and write the include or extend test that justifies each arrow. Name one candidate use case that is really a step, and reject it.
3. (12 to 19 minutes) Draw a class fragment with SubstituteRequest, ClassSession and Instructor. Read each multiplicity aloud in both directions, and justify one aggregation, composition or generalization choice, or justify using a plain association, in one sentence.
4. (19 to 26 minutes) Draw a state machine for SubstituteRequest with an initial state and at least one ending state. Make every guard on a shared event exclusive and test it at the boundary. Trace one full life and name one event that is discarded.
5. (26 to 30 minutes) Swap pages with another team, run the defect checklist on their model, and write two findings, each naming the diagram, the problem and the repair.

**Deliverable:** One page per team with the five parts above and the two review findings you wrote, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Notation is correct (arrow directions, diamond ends, multiplicity read from the far end), guards are exclusive, and the include or extend tests are applied correctly | 10 |
| Pulse Fitness fit | Facts come from the case packet, estimates are labeled as assumptions, and the feature connects to existing classes such as ClassSession and Instructor | 8 |
| Clarity | Each choice has a stated reason and cost, the trace is easy to follow, and each review finding names a diagram, a problem and a repair | 7 |

## Summary

The first half of the course is one connected storyline: a technology in its social context, a decision to build and a way to work, an account of the required behavior, models of what it does, what it knows and how it behaves, and the first steps of design. Each stage answers a question and produces an artifact, and traceability links the artifacts in both directions. The worked problems showed the recurring moves. Choose a methodology from named factors and state its cost. Judge feasibility on three lenses and name the assumption that drives payback. Classify requirements by verb and demand numbers from quality words. Repair use-case diagrams by checking actors, boundary and arrow direction, and class diagrams by reading multiplicity both ways and testing every diamond and triangle. Choose a diagram by the question it answers, trace events through the Booking machine, including what is discarded and what is deferred, and keep guards exclusive. In design, read dependency direction, compute instability from Ce and Ca, and apply hard constraints as screens before any weighted score. Study by recall and cold problems, not by rereading.

## What's next

Lecture 9B is the midterm exam session, with no lecture video: its page gives the format, the allowed materials and the link to the exam, so read it before the day. The midterm itself is in Week [[plan:midterm_week]] and covers Weeks 1 to 8. After the exam the course turns to class and method design in Week 10, where the layers from Week 8 are filled in with class specifications, design patterns and contracts. Before then, redo the worked problems on this page with the solutions covered, and use the which-diagram widget until you can explain every answer without hints.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*: the chapters on planning, requirements, use-case, structural and behavioral modeling, and moving to design (layers, coupling, cohesion, connascence, strategies) that this review draws on.
- Pulse Fitness Case Packet v1.0 and the Assignment 2, 3 and 4 solution keys: the facts, requirement identifiers, use cases and the 11-class model used in every problem here.
- Object Management Group, *Unified Modeling Language (UML) Specification*: notation for use-case, class, activity, sequence, state machine and package diagrams.
- Robert C. Martin's writing on package design: the instability measure I = Ce / (Ca + Ce) and the idea that dependencies should point toward more stable modules.
- Tornatzky and Fleischer (1990), *The Processes of Technological Innovation*, and the Agile Manifesto: the sources behind the TOE framework and the adaptive methodologies reviewed in the first stages of the map.
