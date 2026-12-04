---
week: 8
lecture: a
title: Moving to design: verifying models, layers, coupling, cohesion and design strategies
status: deck-based
minutes: 60
objectives: CO-8, CO-7
---

## Overview

Analysis told us what the Pulse Booking and Membership System (PBMS) must do, and design describes how it will be built. This lecture is the hinge between the two, and it has six parts. First we verify that the analysis models agree with each other, using fidelity and balancing checks. Then we reshape the class model with factoring, abstraction, refinement and partitions. Next we add the system environment by sorting classes into layers and drawing them as a package diagram. Three yardsticks then judge any design: coupling, cohesion and connascence. The last part covers the three ways an organization can acquire a system, which are custom development, packaged software and outsourcing, and the factors that favour each one. Lecture 8B takes the build, buy or outsource decision for Pulse Fitness in depth.

## Why it matters

A systems analyst is rarely asked to draw a design from nothing. The usual request is smaller and harder: "We want to add a fifth studio, Northside. What will that touch?" The honest answer depends on choices made right now, while the models are still drawings. If the models disagree, the disagreement is built into the code. If the business rules are tangled into screens and database commands, every new studio or new app means editing the rules. If the acquisition strategy is chosen by habit or by whoever speaks loudest, the project can miss its date or its budget before a line of code exists. Verifying, layering, and judging coupling and cohesion are cheap on paper and expensive after construction, and that is why design begins here.

## Learning objectives

- Check a set of analysis models for fidelity and balance, naming at least three cross-model checks and describing what a mismatch looks like for a Pulse Fitness class. (CO-8)
- Apply factoring, abstraction, refinement and partitioning to a class model and explain what each move changes and what it protects. (CO-8)
- Assign classes to the five design layers and read a package diagram whose dependencies point toward the problem domain. (CO-8)
- Judge a design with coupling, cohesion and connascence, compute efferent coupling, afferent coupling and instability for a small module graph, and predict how far a given change will ripple. (CO-8)
- Compare custom development, packaged software and outsourcing using the five selection factors, and say what the selection table cannot decide alone. (CO-7)

## Key terms

- **Fidelity**: the degree to which the models of one system tell the same story, so that a fact in one model is present and consistent in the others and in the requirements.
- **Balancing**: the work of bringing models of different kinds (functional, structural and behavioral) into agreement, so that every element in one has support in the others.
- **Factoring**: separating part of a model out into a stand-alone module, such as a new class or a new method, so that shared content is written once.
- **Abstraction and refinement**: abstraction forms a higher-level idea from a set of related ideas; refinement is the reverse, splitting a high-level idea into more specific ones.
- **Partition**: the object-oriented equivalent of a subsystem, a named group of classes that belong together and that are mostly connected to each other.
- **Layer**: one element of the system environment that the design adds to the problem domain: foundation, problem domain, data management, human-computer interaction (HCI) or physical architecture.
- **Package diagram**: a diagram in the Unified Modeling Language (UML) of packages (named groups of classes) and the dependencies between them, drawn as dashed arrows that run from the dependent package to the one it depends on.
- **Coupling**: how strongly the modules (classes, objects and methods) of a design depend on each other; the stronger the dependence, the more likely a change in one place forces a change in another.
- **Cohesion**: how single-minded a module is; a class should represent one thing and a method should do one task.
- **Connascence**: two components are connascent if a change to one requires a change to the other to keep the system correct; it is described by strength, locality and degree.
- **Design strategy**: the way an organization acquires a system, by custom development, by buying packaged software or by outsourcing the work.
- **Workaround**: a custom-built add-on that connects to a packaged product to cover a need the product does not meet.

## From analysis to design: verifying the models

### What changes when design starts

Analysis answers "what must the system do?" Design answers "how will it be built?" The main activity of design is not starting over. It is evolving the analysis models into design models, then adding what analysis deliberately left out: the screens, the data storage, the machines and networks, and the hardware and software decisions. The goal is a blueprint detailed enough that a team can build from it. A design model exists to raise the odds of delivering the functional requirements in a way that is affordable and easy to maintain.

Before building on the analysis models we check them. Two words describe the checks. To **validate** is to confirm that the models describe what the stakeholders actually need: did we draw the right thing? To **verify** is to confirm that the models are internally consistent and complete: did we draw the thing right? This lecture is about verification, because that is the part an analyst can do alone with the diagrams on the desk.

### Fidelity: do the models tell the same story?

At Pulse Fitness there are use cases, activity diagrams, sequence diagrams, a class model with 11 classes and a Booking state machine. Different people drew them at different times. **Fidelity** asks whether they describe the same functional requirements. The most basic test is across the three functional views of one scenario. A use case has a main flow and alternate flows. Each flow should be a path through the activity diagram, with the same steps in the same order. Each should also appear as an interaction in a sequence diagram, with the same steps again. If the use case says the system verifies the booking before check-in and the sequence diagram has no such message, one of them is wrong.

### Balancing: structure against behavior

The fidelity test above stays among views of one functional story. **Balancing** carries the same idea across different kinds of model. The textbook (Dennis, Wixom and Tegarden, called DWT in this course) groups the models as functional (use cases and activity diagrams), structural (the class model) and behavioral (sequence diagrams and state machines). Balancing asks that they agree about the same facts. Run each check in two directions, because each catches a different mistake:

- **Necessary**: does each element exist because something needs it? A class, attribute or operation that no use case step, message or state transition ever uses is either gold plating or evidence of a missing requirement.
- **Sufficient**: does each need have a home? A message with no operation on the receiving class, or a state with no status value, is a gap.

| Check | The question | Pulse Fitness example |
|---|---|---|
| Use case to class model | Does the use case flow have the classes and data it needs? | Check In at Front Desk needs a Booking with a status and a ClassSession with a start time. |
| Sequence to class model | Is every participant a class, and does the receiving class have an operation for every message it gets? | A message `checkIn()` sent to Booking requires `checkIn()` on Booking. |
| State machine to class model | Does the class carry the state attribute, the data its guards test, and a way to receive each event? | The Booking machine has the guard "before class end", so the booking's session must have an end time. |
| Use cases to state machine | Does each state-changing flow have a transition, and does each transition have a flow that triggers it? | Cancel a Booking should match the Confirmed to Cancelled transition. |
| Sequence to activity | Do the two diagrams of one flow show the same steps in the same order? | The booking flow checks the membership before capacity in both, or in neither. |

A balancing finding is not always a defect. The Assignment 4 key lists only the key operations of each class, so it is incomplete by design. Still, the Booking class there has `confirm()`, `waitlist()`, `cancel()` and `checkIn()`. Meanwhile the Booking state machine has eight transitions, three of them driven by events with no obvious operation behind them: `spotOpened` (Waitlisted to Confirmed) and `classEnds` (to Completed and to NoShow). Balancing turns that into a question for the team. Either Booking needs operations to receive those events, or another class such as ClassSession, which knows when it ends, will send them. Record the question and settle it before design hardens.

## Factoring, abstraction, refinement, partitions and collaborations

### Factoring

**Factoring** pulls shared content out of a model into one stand-alone piece. The piece may be a new class or a new method. Whenever two or more classes carry similar attributes or operations, or two methods repeat the same steps, ask whether the similarity is real and, if it is, write it once.

A method example from Pulse Fitness: Book a Class and Schedule a Personal Training Session both start by confirming that the member's membership is active. The use-case model already shows this as a shared included step, Verify Active Membership. In the design the same idea becomes one operation, for example `isActive()` on Membership, called from both flows. This is a design addition, not an item from the Assignment 4 key. It means the rule for what counts as active lives in one place.

### Abstraction and refinement

Two related moves run in opposite directions.

- **Abstraction** forms a higher-level idea from a group of ideas. Looking at Instructor and PersonalTrainer, we notice that both carry an identifier, a name, contact information and an employment type, and we name the common idea StaffMember.
- **Refinement** goes the other way. Starting from StaffMember, we identify the specific kinds that add something of their own: an Instructor has certifications and teaches classes, and a PersonalTrainer has an hourly rate and books sessions.

{{svg: w08a-factoring.svg | Left: Instructor and PersonalTrainer each repeat staffId, name, contactInfo and employmentType. Right: the shared attributes moved to a StaffMember superclass, with Instructor and PersonalTrainer joined to it by hollow-triangle generalization arrows that keep only certifications and teachClass, and hourlyRate and bookSession | Factoring the shared attributes of two staff classes into a superclass. Abstraction moves up to StaffMember; refinement moves down to the two subclasses.}}

Abstraction needs a test, or it turns into forcing unrelated classes under one name. The test is the same is-a question you used in Lecture 6B: is every Instructor really a kind of StaffMember, in every situation the system cares about? Sharing an attribute name is not enough. A Member also has a name, but a Member is not a kind of staff member.

### Partitions and collaborations

Even a modest system has dozens of classes, and no one can hold all of them in mind. A **partition** is the object-oriented counterpart of a subsystem: a group of classes with one clear purpose, with most of their connections inside the group. A **collaboration** is a set of classes that work together to carry out one use case or part of one. Collaborations are how you find partitions. Trace the classes each use case touches. Classes that collaborate in many use cases belong together. Classes that meet only rarely belong apart.

| Partition | Classes | Why they belong together |
|---|---|---|
| Booking | ClassSession, Booking, PersonalTrainingSession | Booking, waitlisting, cancelling and checking in all work on them together. |
| Membership | Member, Membership | Tier, freeze and renew rules concern the member and the membership. |
| Staff | StaffMember, Instructor, PersonalTrainer | Who teaches or trains, and their employment details. |
| Equipment | Equipment, MaintenanceRecord | Condition status and maintenance history per item. |
| Studio (shared) | Studio | Referred to by class sessions and by equipment, so it sits apart from both. |

Look at the links that cross partition lines. The Booking partition reaches the Membership partition (a booking belongs to a Member and needs an active membership) and the Staff partition (an Instructor teaches a ClassSession). Equipment reaches Studio. The fewer and narrower the crossing links, the easier each partition is to understand, build and change on its own. That is coupling, which we return to below.

## Layers and the package diagram

### Why layers

Analysis models contain problem-domain classes only: Member, Booking, ClassSession and the rest. To become a design, the model must also describe the environment it runs in. A **layer** is one element of the system architecture, and there is a layer for each kind of environment concern. Layering keeps the concerns apart so that a change in one does not disturb the others.

| Layer | What it holds | Pulse Fitness examples |
|---|---|---|
| Foundation | Classes any object-oriented program needs: basic types such as integers, real numbers, characters and strings; containers such as lists, sets, stacks and queues; and classes such as date and time. | Date, DateTime, String, Integer, Decimal, List |
| Problem domain | The business classes that carry the functional requirements. | Member, Membership, ClassSession, Booking, StaffMember, Equipment, and BookingService (added in design) |
| Data management | The classes that store objects and get them back, so that they persist. | BookingStore, MemberStore, EquipmentStore |
| Human-computer interaction (HCI) | The classes for how users interact: buttons, windows, text fields, lists and other controls. | BookingScreen, CheckInConsole, RosterView |
| Physical architecture | The classes that tie the software to specific computers, the operating system and the network. | NotifyGateway, PaymentGatewayAdapter, NetworkLink |

`BookingService` deserves a word. In design we add a class that offers one operation, `bookClass(member, session)`, which runs the whole sequence: check the membership, check capacity, create the booking and confirm or waitlist it. Screens call one operation instead of repeating the sequence. It sits in the problem domain because it carries business rules. The textbook may place coordinating classes slightly differently. The rule that matters is that it holds no screen layout and no database commands.

The class names for the data management, HCI and physical architecture layers are illustrative examples for this lecture. Later weeks design each of those layers properly: the data layer in Lectures 11A and 11B, the HCI layer in Lectures 12A and 12B, and the physical architecture layer in Lectures 13A and 13B.

### Reading a package diagram

A **package** is a named group of classes, drawn as a folder with a tab. A **dependency** is drawn as a dashed arrow with an open head, and it runs from the package that depends to the package it depends on. If package A uses something from package B, the arrow points from A to B, and a change to B may force a change to A.

{{svg: w08a-layered-architecture.svg | UML package diagram. HCI, Data Management and Physical Architecture packages each have a dashed arrow down to the Problem Domain package, which has a dashed arrow down to Foundation. No arrow points up from the Problem Domain | The PBMS layers as a package diagram. Screens, storage and gateways depend on the problem domain, and the problem domain depends only on the foundation.}}

The pattern to remember is the direction. HCI, data management and physical architecture all depend on the problem domain, and the problem domain depends only on the foundation. The business rules know nothing about screens, tables or gateways. That is what makes the next change cheap. A new phone app is a new HCI package. A different database is a new data management package. The Northside studio is more data, not a redesign of the rules. An arrow pointing from the problem domain up to a screen is the architecture upside down.

Two cautions. First, textbooks and teams draw layered diagrams in different arrangements, so check the arrows before the layout. Second, layers are groups of classes, not machines. When a later lecture covers server-based, client-based and client-server architecture, the tiers it describes are physical computers, and one machine can run several layers.

## Coupling and cohesion

### Coupling

**Coupling** is how interdependent the modules of a design are. The more one module depends on how another is built, the more likely a change in one forces a change in the other. DWT describes two kinds.

- **Interaction coupling** concerns messages between methods and objects. It ranges from none, through passing a simple value or a whole object, down to flags that control the other method, shared globals and reaching into another class's internals.
- **Inheritance coupling** concerns how tightly a subclass depends on its superclass. A change to a superclass reaches every subclass, so keep hierarchies shallow and superclasses stable. See the course textbook for how it treats overriding.

{{svg: w08a-coupling-cohesion-ladders.svg | Two ladders. Interaction coupling from loosest to tightest: no direct coupling, data, stamp, control, common or global, content. Method cohesion from strongest to weakest: functional, sequential, communicational, procedural, temporal, logical, coincidental. Each rung has a Pulse Fitness example | Both scales with Pulse Fitness examples. The names of the middle rungs are less important than the two ends: keep to the top of both ladders. See the course textbook for its exact list.}}

Coupling is not a sin to eliminate. A system whose modules never talked to each other would not be a system. The goal is low and visible coupling: modules that talk through a few clear operations, so a change stays on its own side of the line.

### Counting coupling: Ce, Ca and instability

One crude but useful way to count is by direction. For a module, **efferent coupling (Ce)** is the number of modules it depends on, and **afferent coupling (Ca)** is the number of modules that depend on it. **Instability** is I = Ce / (Ca + Ce). A module with many dependents and few dependencies is stable, because many things rely on it and a change would be felt widely. A module with many dependencies and no dependents is unstable, and that is fine, because nothing breaks if it changes. (The measure comes from Robert C. Martin's writing on package design, not from DWT.)

A small Pulse Fitness example: MemberApp and CheckInConsole each depend on BookingService, and BookingService depends on BookingStore.

| Module | Depends on | Depended on by | Ce | Ca | I |
|---|---|---|---:|---:|---:|
| MemberApp | BookingService | none | 1 | 0 | 1.00 |
| CheckInConsole | BookingService | none | 1 | 0 | 1.00 |
| BookingService | BookingStore | MemberApp, CheckInConsole | 1 | 2 | 0.33 |
| BookingStore | none | BookingService | 0 | 1 | 0.00 |

Every arrow runs from a less stable module to a more stable one, which is the healthy direction. Instability counts modules, not how strong each link is, so read it together with connascence below.

### Cohesion

**Cohesion** is how single-minded a module is. DWT describes three kinds.

- **Method cohesion**: does the method do one thing? `confirmBooking()` does. A method that rounds a fee, sends an email and prints a report does not.
- **Class cohesion**: do the attributes and operations of a class belong together? A ClassSession that also formats confirmation emails has two reasons to change, and it will be changed twice as often.
- **Generalization and specialization cohesion**: does the inheritance hierarchy make sense? Instructor under StaffMember passes the is-a test. Equipment under StaffMember would not, and a subclass that ignores most of what it inherits is a sign of a forced hierarchy.

Coupling and cohesion pull against each other. Put everything into one giant class and the coupling between classes falls to zero while cohesion is ruined. Split everything into tiny classes and cohesion is perfect while coupling climbs. The skill is balance.

{{widget: coupling-ripple | Pick a change to Pulse Fitness, then move the coupling slider and the Booking cohesion slider, and watch which modules must be reviewed. Press Play the ripple to see the change spread wave by wave.}}

Try this in the widget. Choose "The confirmation email wording changes." With high cohesion and any coupling, only the Notifier is touched. Now lower Booking's cohesion so it formats the email itself, and raise the coupling. The same email change now reaches Booking and every module tightly bound to Booking, although nothing about bookings changed. Then choose "Booking.cancel() now requires a reason" and notice that no setting of the sliders protects the callers of cancel(). Loose coupling limits a change to the callers of an operation. It cannot hide a change to the operation itself.

## Connascence

**Connascence** generalizes cohesion and coupling in one idea: two components are connascent if a change to one requires a change to the other to keep the system correct. It adds a way to compare dependencies that DWT describes with three properties.

- **Strength**: how hard the dependency is to see and to fix. Stronger forms are worse.
- **Locality**: how close the connascent components are. The same method is close, two classes in one package are further, and two separate systems are furthest.
- **Degree**: how many components are involved. Two is better than twenty.

The working rule: stronger forms across larger distances are worse. Strong connascence inside one small method is tolerable. The same strong connascence between two packages, or two systems, is a maintenance trap.

### Forms of connascence

Forms are usually split into static (visible by reading the code) and dynamic (visible only when the program runs). Listed from weaker to stronger, with Pulse Fitness examples:

| Form | Kind | Pulse Fitness example |
|---|---|---|
| Name | Static | Callers and the class agree on the name `cancel()`. Rename one and the other must change. |
| Type | Static | Caller and callee agree that a booking date is a DateTime, not text. |
| Meaning | Static | Status code 3 means Waitlisted. Every module that uses the code must know it, and nothing in the code says so. |
| Position | Static | `book(memberId, sessionId, studioId)` takes three strings. Swap two and it compiles and misbooks. |
| Algorithm | Static | The screen and the server each count seats left with their own copy of the formula, and the two must always agree. |
| Execution | Dynamic | `confirm()` must run before `checkIn()`. The order is a hidden rule. |
| Timing | Dynamic | The check-in window and the reminder email must agree about when "class day" starts. |
| Value | Dynamic | A class's capacity and the booking limit the screen enforces must change together. |
| Identity | Dynamic | Two modules must refer to the same Booking object, not two copies of it. |

Verify against DWT: the textbook may list fewer forms, or order them differently. The static and dynamic split and the stronger-is-worse rule are what matter; follow the textbook's list if it differs.

The repair is almost always to turn a strong form into a weaker one. Replace the meaning-bearing code 3 with a named value, Waitlisted, and meaning becomes name. Replace a row of positional strings with named parameters or a small object, and position becomes name. Move the duplicated seat formula into one operation, and algorithm becomes name. This lines up with cohesion and coupling: keep strong connascence inside a module, where it is close and cheap, and keep what crosses module boundaries weak.

### Connascence and encapsulation

Connascence is tied to **encapsulation**, the hiding of detail behind a boundary. The textbook identifies three levels of encapsulation. As we read them: level-0 is a single line of code, with no boundary around anything; level-1 is a method, which wraps lines of code behind one name; and level-2 is a class, which wraps methods and attributes together. Verify against DWT: some course notes word these levels differently, calling the class level 1 and the entire body of code level 2. The pattern is that each level wraps the one below, but check the wording in DWT before quoting a definition. The design rule is the same either way: minimize connascence across a boundary and allow it inside.

## Design strategies: custom, packaged and outsourced

### Three ways to acquire a system

A **design strategy** answers a question that is bigger than the design itself: who builds the system, and from what?

- **Custom development** builds the system from scratch inside the organization. It gives total control and flexibility, and it is the way to get exactly the fit you specified. It requires both technical skill and functional knowledge in house, takes dedicated people and long hours, and the risk of starting from nothing is high.
- **Packaged software** buys something already written. Packages range from reusable components and small single-function tools to enormous all-in-one systems such as enterprise resource planning (ERP) software. Most can be configured, and some customized. A **workaround** is a custom-built add-on that connects to the package to cover a gap. Connecting a package to the systems you already run, such as a billing tool, is a critical step in its own right.
- **Outsourcing** pays an outside firm, whether a vendor, a developer or a service provider, to produce the system. Many decisions about how it is built pass to the supplier, so it needs two-way communication and active vendor management. It can be an alternative to custom development and to packages. Some organizations outsource to cut costs and others to add value. Price needs care: an initial fixed fee is not the whole cost, because ongoing variable charges follow.

Pulse Fitness already has a live example of how a strategy can fail: ClassSpot, a consumer package, is dropping its small-business tier on a date Pulse does not control. That is a risk of packaged software, and it will not disappear by buying a different package.

### Selecting a strategy

No single factor decides. The table below lists five factors and the conditions under which each strategy tends to fit.

| Factor | Custom development fits when | Packaged software fits when | Outsourcing fits when |
|---|---|---|---|
| Business need | The need is unique to the organization. | The need is common to many organizations. | The need is not central to the business. |
| In-house experience | Both business and technical expertise exist in house. | Business expertise exists in house, and the product supplies the technical side. | Neither business nor technical expertise exists in house. |
| Project skills | Building in-house skill is itself a goal. | The skills are not strategic, so there is no reason to develop them. | Outsourcing is a deliberate strategic choice. |
| Project management | A skilled project manager and a proven method are in place. | A project manager can coordinate the vendor's work. | A senior manager matching the scale of the deal can manage the contract. |
| Time frame | The schedule is flexible. | The schedule is short. | The schedule is short or flexible. |

The table gives tendencies, not scores. Read it with these habits.

1. Start with the hard constraints (a date, a budget ceiling, a required scope) and drop any strategy that cannot meet them. No degree of fit buys back a missed deadline.
2. Treat each part of the system on its own. Common needs lean toward a package and unusual needs toward custom work, so one system can use more than one strategy. That is called a hybrid.
3. Be honest about skills. A strategy that needs people you do not have is a hiring plan, not a strategy.
4. Count the full cost, including what each option leaves undone and the running costs, not just the first price.
5. Write down the decision and the assumptions behind it so it can be reviewed.

Read against the Pulse Fitness case packet, the table is suggestive and not conclusive. Booking, waitlists and check-in are needs common to many studio businesses. Equipment condition history across four studios is smaller and may be more particular. The staff table lists no developers. The deadline is eight months from kickoff with the decision due in Month 4. The packet says nothing about how experienced Pulse's project management is, so that factor is unanswered. The packet itself leaves custom, packaged or outsourced open on purpose. Lecture 8B makes the decision with costs, screens and a decision matrix.

## Pulse Fitness worked example

This example puts one Pulse Fitness class, Booking, through the whole transition. Every layer and partition assignment below is a design choice for illustration, not a canonical answer.

**Step 1: balance the models around Booking.** Gather the artifacts: the use case Check In at Front Desk, the sequence for that flow, the class model and the Booking state machine. Run the two-direction check. Sufficient: the machine's guard "on class day, before class end" needs the session's start and end times, and the Assignment 4 key gives ClassSession a start time and a capacity but no end time. That is a gap, so add an end time or a duration. Necessary: the Booking status attribute is justified because the machine has seven states. And the events `spotOpened` and `classEnds` have no obvious operation on Booking, so the team asks who sends them. The result is a short log of three findings, each with an owner, written before design continues.

**Step 2: factor.** Both Book a Class and Schedule a Personal Training Session verify an active membership. Factor that into `Membership.isActive()`, so the rule has one home.

**Step 3: assign layers and partitions.**

| Class | Layer | Partition | Note |
|---|---|---|---|
| Member, Membership | Problem domain | Membership | Rules for tiers, freezing and renewing. |
| ClassSession, Booking, PersonalTrainingSession | Problem domain | Booking | The booking lifecycle lives here. |
| StaffMember, Instructor, PersonalTrainer | Problem domain | Staff | Generalization from Lecture 6B. |
| Equipment, MaintenanceRecord | Problem domain | Equipment | Condition and history. |
| Studio | Problem domain | Studio (shared) | Referenced by sessions and equipment. |
| BookingService | Problem domain | Booking | Added in design: one `bookClass(member, session)` operation. |
| BookingScreen, CheckInConsole | HCI | none (screens) | Call BookingService; hold no business rules. |
| BookingStore | Data management | none (storage) | Saves and loads Booking objects. |
| NotifyGateway, PaymentGatewayAdapter | Physical architecture | none (gateways) | Hide how messages and payments leave the system. |
| Date, DateTime, Decimal | Foundation | none | Used by every package. |

**Step 4: judge coupling, cohesion and connascence.** A first draft has CheckInConsole reading `booking.status` and testing whether it equals 2. That reaches into Booking's data, the tight end of the coupling ladder, and it is connascence of meaning, because the console must know that code 2 means Confirmed. If Pulse later splits Confirmed into two states, the console breaks silently. The repair is two moves: a named value, Confirmed, which turns meaning into name, and an operation `Booking.isConfirmed()`, so the console no longer reaches into the data. In the package diagram the console now depends on BookingService, which depends on Booking, and the arrows run toward the problem domain.

**Step 5: count.** Take the draft design after the repair, with these dependencies: BookingScreen and CheckInConsole depend on BookingService; BookingService depends on Booking, Membership and ClassSession; Booking depends on ClassSession; and BookingStore depends on Booking.

| Module | Ce | Ca | I |
|---|---:|---:|---:|
| BookingScreen | 1 | 0 | 1.00 |
| CheckInConsole | 1 | 0 | 1.00 |
| BookingStore | 1 | 0 | 1.00 |
| BookingService | 3 | 2 | 0.60 |
| Booking | 1 | 2 | 0.33 |
| Membership | 0 | 1 | 0.00 |
| ClassSession | 0 | 2 | 0.00 |

Every arrow runs from a module with higher instability to one with lower instability, so the dependency direction is healthy. The modules most likely to change, the screens and the store, are the ones nothing else depends on, and the modules everything depends on, ClassSession and Membership, depend on nothing.

**Step 6: strategy, in one line.** Equipment tracking and booking are different kinds of need, so do not assume one strategy fits both. Hold that thought for Lecture 8B.

## Common mistakes

- Treating verification as a one-time sign-off. Models change all through analysis and design, so rerun the necessary and sufficient checks after every significant change, not once at the end.
- Abstracting by looks. Pulling two classes under one superclass because they share an attribute name creates a hierarchy that fails the is-a test and leaves subclasses that ignore what they inherit.
- Putting screens or database commands into problem-domain classes. A Booking that builds a confirmation message or writes its own SQL (Structured Query Language) statement puts HCI and data management work inside the problem domain, and every layer change then touches the business rules.
- Treating low coupling as the only goal. Merging everything into one class gives zero coupling between classes and wrecks cohesion. Aim for modules that each do one thing and talk through few, clear operations.
- Choosing a strategy by habit or by price alone. The selection factors are a checklist to reason with, and a hard constraint overrides any strategy's fit.

## Check yourself

{{check
q: A reviewer finds that the Booking state machine has a transition driven by an event, but no class in the model has an operation that receives that event. Which check caught this, and which direction?
a: A fidelity check among the three functional views of one use case
a: A balancing check in the "sufficient" direction: a need with no home in the structural model | correct
a: A balancing check in the "necessary" direction: an element nothing uses
a: A partition check on the Staff package
why: Balancing compares behavior with structure. The event is a need, and the class model has no home for it, so the model is not sufficient. The necessary direction would find an element that nothing uses.
}}

{{check
q: Which description matches a dependency drawn correctly on a PBMS package diagram?
a: A dashed arrow from the Problem Domain package to the HCI package, because the booking rules feed the screens
a: A dashed arrow from the HCI package to the Problem Domain package, because the screens use the booking classes | correct
a: A solid line between Data Management and HCI with no arrowhead
a: A dashed arrow from Foundation up to Problem Domain
why: A dependency arrow runs from the package that depends to the package it depends on. Screens depend on the problem domain, and the problem domain depends only on the foundation.
}}

{{check
q: A module depends on four other modules, and two modules depend on it. What are its Ce, Ca and instability?
a: Ce 4, Ca 2, instability 0.67 | correct
a: Ce 2, Ca 4, instability 0.67
a: Ce 4, Ca 2, instability 0.33
a: Ce 6, Ca 6, instability 0.50
why: Ce counts the modules it depends on (4), Ca counts the modules that depend on it (2), and I = Ce / (Ca + Ce) = 4 / 6, which is about 0.67.
}}

{{check
q: Every module that reads a booking's status must know that the stored code 3 means Waitlisted. Which form of connascence is this, and what is the usual repair?
a: Connascence of position, repaired by reordering parameters
a: Connascence of name, repaired by renaming the attribute
a: Connascence of meaning, repaired by replacing the code with a named value | correct
a: Connascence of timing, repaired by a faster server
why: The modules must agree on what a bare value means, and nothing in the code states it. Replacing the code with a named value turns meaning into name, a weaker form.
}}

{{check
q: Pulse Fitness needs a standard class-booking calendar that many fitness businesses use, and it has no developers on staff. Which strategy do the selection factors tend to favour for that part of the system, and why is it not final?
a: Custom development, because the need is unique to Pulse
a: A packaged product, because the need is common and the skills are not in house, but deadline, budget and fit must still be checked | correct
a: Outsourcing, because the need is the most strategic thing Pulse does
a: No strategy applies until the code is written
why: A common need and a lack of in-house technical skill tend to favour packaged software. The table gives tendencies only. Hard constraints and the full cost still decide, which Lecture 8B covers.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 2 to 3 students.

**Scenario.** Pulse Fitness is about to start design for PBMS. Your team is the analysis team. Use the Pulse Fitness case packet and the Assignment 3 and Assignment 4 models, and use the coupling ripple widget on this page.

**Steps**

1. (0 to 7 minutes) Balance. Take the use case Check In at Front Desk and the Booking state machine. List at least three questions that a balancing check should raise, each labelled "necessary" or "sufficient" and naming the two models compared.
2. (7 to 14 minutes) Layers. Take these classes: Member, Booking, ClassSession, Equipment, BookingScreen, EquipmentStore, NotifyGateway and DateTime. Place each in a layer and a partition and draw the package dependencies. Mark any arrow you would not allow.
3. (14 to 23 minutes) Coupling and cohesion. In the widget, choose the change "Class capacity becomes a per-room figure". Find the coupling setting that keeps the ripple to two modules or fewer. Then choose "The waitlist order rule changes" with cohesion at its lowest, and explain in two sentences why it reaches modules that have nothing to do with the waitlist. Name one tight link you would loosen and the connascence form it carries.
4. (23 to 30 minutes) Strategy. For booking and waitlists, and separately for equipment condition tracking, read the five selection factors against the case packet. Say where the two parts point to different strategies, and name one fact the packet does not give that you would need before you decide.

**Deliverable:** One page per team with the balancing questions, the layer and partition table with the dependency sketch, the widget findings, and the two strategy readings, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Balancing questions name the right pair of models and direction; layers and arrows follow the rule that dependencies point toward the problem domain; the ripple findings match the widget; strategy factors are read correctly. | 10 |
| Pulse Fitness fit | Examples come from the case packet and the Pulse models, and the gap in the packet is named instead of invented. | 8 |
| Clarity | Each finding is a precise sentence with a reason, and the tables are easy to read. | 7 |

## Summary

Design turns the analysis models into a blueprint, and it begins with checking that those models agree. Fidelity asks whether models of one system tell the same story, and balancing asks whether functional, structural and behavioral models support each other in both the necessary and the sufficient direction. Factoring, abstraction and refinement reshape the class model without changing what it says, and partitions group classes that collaborate. Layers add the system environment: foundation, problem domain, data management, human-computer interaction and physical architecture. On a package diagram, screens, storage and gateways depend on the problem domain and the problem domain depends only on the foundation. Coupling, cohesion and connascence judge the result: aim for modules that do one thing and depend on each other through few, weak, close dependencies, and count Ce, Ca and instability to see which way dependencies run. Finally, custom development, packaged software and outsourcing each fit particular conditions of business need, skills, project management and time, and a hybrid mixes them. Lecture 8B takes up the choice for Pulse Fitness.

## What's next

Lecture 8B, Design strategy in depth and design-model review workshop, picks up where the selection table stops. It weighs custom, packaged, outsourced and hybrid options for Pulse Fitness against the deadline, the budget ceiling and total cost of ownership, then runs a workshop that reviews a whole set of models with the checks from this lecture. Lab 04, Coupling and Cohesion Analyzer, is assigned this week, and its due date is on the week overview. Keep your Assignment 4 class diagram and the Booking state machine to hand, because the review checks are easiest to learn on models you drew yourself.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the course textbook, Chapter 7: the move from analysis to design, verification and balancing, factoring, partitions, layers and package diagrams, coupling, cohesion, connascence and the three design strategies.
- Pulse Fitness case packet and the Assignment 3 and Assignment 4 solution keys: the use cases, the 11-class model and the Booking state machine used throughout this lecture.
- Robert C. Martin's writing on package design: the efferent and afferent coupling counts and the instability measure used above.
- The connascence idea, introduced into object-oriented design by Meilir Page-Jones and summarized in DWT: the name of each form and its ordering may vary between sources, so use the textbook's list.
