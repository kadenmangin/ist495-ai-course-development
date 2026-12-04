---
week: 8
lecture: a
title: Moving to design: verifying models, layers, coupling, cohesion and design strategies
status: deck-based
minutes: 60
objectives: CO-8, CO-7, CO-6
---

## Overview

Until now you have been answering the question "what should the system do and what does it need to know?" This lecture starts the shift to the question "how will we build it, so that it is affordable and easy to change?" Design does not throw the analysis models away. It checks them, reshapes them, and adds the technical environment they left out. We begin by verifying that the use case, activity, sequence and class models agree with each other. Then we reshape the class model with factoring, abstraction, refinement and partitions, and sort its classes into five layers shown on a package diagram. Next come the three criteria that tell you whether a design is any good: coupling, cohesion and connascence, with one measurement, the instability metric, that Lab 04 asks you to code. We finish with the three ways an organization can obtain a system (build it, buy it, or hire someone to build it) and the factors that favor each. Everything uses the Pulse Fitness Booking and Membership System (PBMS), and the next lecture applies the strategy factors to Pulse in depth.

## Why it matters

A systems analyst who skips verification hands the design team a set of models that quietly disagree. A sequence diagram sends a message that no class can receive, or a use case step has no activity behind it, and the contradiction is found months later during coding, when fixing it costs far more. Design criteria matter for the same reason: nearly every maintenance surprise (a one-line change that breaks three other screens) is a coupling, cohesion or connascence problem that someone could have seen on a diagram. And the strategy decision is among the most expensive choices on the project. At Pulse it must be made around Month 4 of an eight-month schedule with a one-time budget of $310,000, so the analyst has to be able to say, with reasons, what favors building, buying or outsourcing, and what the design needs to look like in each case.

## Learning objectives

- Check a set of analysis models for fidelity and balance, and describe each defect you find as a missing, extra or inconsistent element. (CO-6)
- Apply factoring, abstraction, refinement and partitioning to a class model, and assign classes to the five layers on a Unified Modeling Language (UML) package diagram. (CO-8)
- Diagnose coupling, cohesion and connascence in a short design, and propose a repair that weakens the dependency or tightens the focus. (CO-8)
- Compute efferent coupling, afferent coupling and instability for a module graph, and a simple cohesion score for one class. (CO-8)
- Compare custom in-house development, packaged software and outsourcing, and list the factors that favor each. (CO-7)

## Key terms

- **Fidelity**: The degree to which the different analysis models (use case, activity, sequence, class) describe the same functional requirements without contradicting each other.
- **Balancing**: Checking that the functional, structural and behavioral models stay in step, for example that every message in a sequence diagram has a matching operation on a class.
- **Factoring**: Lifting shared structure or behavior out of a model and giving it a unit of its own, such as a new class or a new method.
- **Abstraction and refinement**: Abstraction builds a more general idea from specific ones (several staff roles become StaffMember); refinement goes the other way and splits a general idea into specific ones.
- **Partition**: A group of closely related classes treated as a unit of the design; the object-oriented counterpart of a subsystem.
- **Layer**: One element of the system's architecture, holding the classes that deal with one concern: foundation, problem domain, data management, human-computer interaction or physical architecture.
- **Coupling**: How strongly one module depends on others, so that a change in one forces changes in another.
- **Cohesion**: How closely the parts of one module (a method, a class, a hierarchy) belong together and serve a single purpose.
- **Connascence**: A relationship in which a change to one component requires a change to another to keep the system correct; measured by strength, locality and degree.
- **Instability**: The ratio I = Ce / (Ca + Ce), where Ce counts the modules this module depends on and Ca counts the modules that depend on it.
- **Packaged software**: A system built by a vendor for many customers and bought, licensed or subscribed to instead of written from scratch.
- **Outsourcing**: Paying an outside vendor to build, and sometimes run, a system or part of one.

## From analysis to design, and verifying the models first

### What design adds

Analysis models describe the business: what members and staff do, what the system must remember, and how objects behave in response to events. They deliberately ignore technology. Design takes the same models and answers the questions that analysis postponed. Where will the data be stored? What will the screens look like and which classes behind them handle a button press? On what hardware and network will the software run? Which parts will we write ourselves? The purpose of every design model is practical: to raise the odds that the finished system implements the functional requirements at a cost the organization can afford and in a form that people can still change two years from now.

Design is mostly evolution of what you already have. Analysis classes become problem-domain classes, then gain companions in other layers (a screen class, a persistence class, a messaging class). The use cases remain the test of whether the design is complete.

### Fidelity

Fidelity asks whether your models tell the same story. Over Weeks 5 to 7 you built several views of Pulse Fitness, and each was drawn at a different time, often by different people. Fidelity checking means walking one requirement through all of them and confirming that each model accounts for it, using the same names and the same facts. If the use case says a waitlisted member is promoted when a spot opens, then an activity or sequence diagram should show that promotion, the Booking state machine should have a Waitlisted to Confirmed transition triggered by `spotOpened`, and the class model should have somewhere for the queue order to live.

### Balancing

Balancing is the structured version of the same idea, done between types of model rather than between versions of one requirement. A practical set of checks looks like this:

| Check | Question to ask | A defect looks like |
|---|---|---|
| Use case to activity or sequence | Does every step the system performs appear as an action or a message? | A use case step with no diagram element behind it |
| Sequence to class | Does every message arrive at an operation on the receiver's class, and is every lifeline an instance of a known class? | A message `holdSeat` sent to ClassSession, which has no such operation |
| State machine to class | Does every event that changes state correspond to an operation or a message, and do the states match the status values the class stores? | A transition on `spotOpened` that nothing ever triggers |
| Class to behavior | Is every class and operation used by at least one use case, and does every needed fact have a home? | A Notification box nobody sends to, or a step that needs a class nobody drew |
| Vocabulary | Are the names spelled and used identically in every model? | `Waitlisted` in one diagram and `OnWaitList` in another |

These checks are the same two directions you used in Lecture 6B for the class diagram: every need has a home, and everything that exists has a reason. Verification has one rule about timing: do it before design adds detail, because every extra diagram multiplies the places an inconsistency can hide. Treat these checks as a working list, not a fixed standard; Dennis, Wixom and Tegarden (DWT, the course textbook) describe fidelity and balancing in more general terms.

## Factoring, abstraction, refinement, partitions and collaborations

### Factoring

Factoring takes part of a model and gives it a unit of its own. When you review a set of classes and find the same attributes and operations repeated, the repeated part probably deserves its own class. When the same few steps appear in several operations, they deserve their own method. The use case «include» relationship from Week 5 is factoring at the requirements level: "Verify Active Membership" was pulled out of Book a Class and Schedule a Personal Training Session because both needed it. The design equivalent is a single `isActive()` operation on Membership that both callers use.

### Abstraction and refinement

Abstraction and refinement are the two directions of the same move. Abstraction builds upward: you notice that several things share a nature and name the higher idea. A textbook example is the idea of an employee, abstracted from secretaries, accountants and other specific jobs. Refinement builds downward: you start with the general idea and identify the specific kinds, so that employee is refined into secretary and accountant. In Pulse Fitness the pair appears in the class model: Instructor and PersonalTrainer both carry an identifier, a name, contact details and an employment type, so the shared part is abstracted into StaffMember, and later, if the studios ever needed a front-desk or coordinator role, StaffMember could be refined again. The figure shows the before and after.

{{svg: w08a-factoring.svg | Left: Instructor and PersonalTrainer each repeat staffId, name, contactInfo and employmentType. Right: a StaffMember superclass holds those four attributes and the two classes point to it with hollow-triangle generalization arrows, keeping only their own attribute and operation | Factoring a shared part into a superclass. Read upward it is abstraction; read downward from StaffMember it is refinement.}}

Two cautions apply. First, the triangle is a claim that every subclass really is a kind of the superclass, which is the is-a and substitutability test from Lecture 6B. Sharing attribute names is not enough. Second, factoring has a price: every extracted piece adds a name to learn and a hop to follow. Over-factored designs, with many tiny classes and layers of indirection, are as hard to maintain as under-factored ones. Factor when the repetition is real and the shared piece has a clear name.

### Partitions and collaborations

Large models are hard to hold in your head, so design divides them. A **collaboration** is the group of classes that work together to carry out a use case, which you can read straight off a sequence diagram. When you merge the collaborations of many use cases, the result can be too big to understand or to hand to one team. You then split it into **partitions**: groups of classes that belong together. A partition is the object-oriented counterpart of a subsystem, which is a part of a larger system that can be described, built and tested as a unit. The aim of partitioning is to decide which classes should stay together in the design.

A good partition boundary falls where few links cross it. For Pulse Fitness one reasonable split uses four partitions:

| Partition | Classes | Why they belong together |
|---|---|---|
| Scheduling and booking | ClassSession, Booking, Studio | They collaborate in Book a Class, Cancel a Booking and the waitlist |
| Membership | Member, Membership | They answer who may book and on what terms |
| Staff and training | StaffMember, Instructor, PersonalTrainer, PersonalTrainingSession | They cover who teaches and who coaches one to one |
| Equipment | Equipment, MaintenanceRecord | They support Log an Equipment Issue and the equipment reports |

Of the nine associations in the Pulse class model, five stay inside a partition and four cross: Member to Booking, Instructor to ClassSession, Studio to Equipment, and Member to PersonalTrainingSession. Those four crossing lines are the interfaces between partitions, and they are where later design effort goes. Crossing lines are not wrong, since partitions must talk. The warning sign is a boundary crossed by many lines or many messages, which suggests the partition was cut in the wrong place.

## Layers and the package diagram

### Why layers

An analysis model has no place for the environment the software lives in. To evolve it into a design you add that environment, and layering is the standard way to do it. A layer holds the classes for one concern, and the layers together form the architecture. Separating concerns pays off directly in change: a redesign of the member app should not touch how bookings are stored, and a new database should not disturb the booking rules.

### The five layers

| Layer | What it holds | Pulse Fitness examples | What forces it to change |
|---|---|---|---|
| Foundation | Classes any object-oriented application needs: basic types, container classes such as lists, sets, stacks and queues, and common value classes for dates, money and time | Date, DateTime, Money, Queue (waitlist order), List | Almost nothing; the language provides most of it |
| Problem domain | The business classes that realize the functional requirements, carried over and refined from analysis | Member, Booking, ClassSession, Membership, Equipment | A change in the business rules |
| Data management | The classes that store and retrieve objects so that they survive after the program stops | BookingRepository, MemberRepository, EquipmentRepository | A change of database or storage approach |
| Human-computer interaction (HCI) | The classes for how people use the system: windows, buttons, text fields, lists, menus | MemberApp, FrontDeskConsole, ManagerDashboard | A change in what users see or how they work |
| Physical architecture | The classes that tie the software to specific computers, operating systems and networks, including links to outside services | NotificationGateway, PaymentGatewayClient, LocalCache | A change of hardware, network or provider |

The physical architecture layer is where the case packet's constraint that studio Wi-Fi was not built for a business-critical system turns into a design question. A front-desk tablet that cannot reach the server for thirty seconds still has to check people in, and a `LocalCache` class is one way to hold that answer.

### Reading the package diagram

A **package diagram** groups model elements into packages (a folder shape) and shows the dependencies between them as dashed arrows. A dashed arrow from package A to package B means A depends on B: a change in B may force a change in A. The figure shows the five Pulse Fitness layers as packages.

{{svg: w08a-pulse-layers.svg | UML package diagram. Top row: Human-computer interaction, Physical architecture and Data management, each with three Pulse Fitness classes. Each has a dashed dependency arrow down to the Problem domain package, which lists eleven classes. Problem domain has a dashed arrow down to Foundation, which lists Date, DateTime, Money, Queue, List, String and Integer | The five layers of PBMS as a package diagram. The three outer layers depend on the problem domain, and the domain depends on nothing above it, so a change of screen, database or provider leaves the business rules alone.}}

The central design rule is in the arrow directions. The problem domain package is the heart of the system and the layers that depend on technology (screens, storage, networks) point toward it, not the other way. If a Booking class contained database query code (SQL) or button-handling code, a new database or a new app would force changes in the business rules. Keeping arrows pointing at the domain, never out of it, protects the part of the system that changes least often for business reasons and most often for technical ones.

Many texts draw a top-to-bottom stack in which the domain layer calls a data layer below it. Both pictures are used in practice. The point they share is that the number and direction of dependencies are decisions, and the package diagram is how you write them down and review them.

## Coupling and cohesion

Coupling and cohesion are the two oldest measures of design quality, and they work as a pair. Coupling looks between modules (low is the goal), cohesion looks inside one (high is the goal).

### Coupling

**Coupling** is the degree to which one module depends on another. The more interdependent two modules are, the more likely a change in one forces a change in the other. DWT distinguishes two kinds that matter for object-oriented design.

**Interaction coupling** is about message passing between objects and methods. The classic ranking, from the tightest and worst to the loosest and best, is below. The exact list of types and their names differ a little between sources, so check your edition of DWT.

| Kind | What it means | Pulse Fitness example |
|---|---|---|
| Content | One module reaches into another's internals | FrontDeskConsole edits a Booking's status field instead of calling `checkIn()` |
| Common (global) | Modules share a global data area | Several modules read and write one shared "current session" variable |
| Control | The caller passes a flag that decides what the callee does | `bookClass(memberId, sessionId, "waitlist")` where the text steers the branch |
| Stamp | A whole structure is passed when only part is needed | Passing an entire Member to a routine that needs only the email address |
| Data | Only the simple values required are passed | `bookClass(memberId, sessionId)` |

A related habit that limits interaction coupling is to avoid long chains such as `member.getMembership().getTier().getPriceList()`. Every link in that chain is something the caller now depends on. Ask the nearest object for what you need and let it do the walking.

**Inheritance coupling** is about how tightly the classes in a hierarchy are bound to each other. A subclass depends on its superclass, so a change high in the hierarchy reaches everything below it. A change to StaffMember is expected to reach Instructor and PersonalTrainer, because they are staff members. Trouble comes with deep hierarchies, with subclasses that override inherited behavior to do something the superclass would never expect, and with inheritance used only to reuse code. When a class wants another class's code but is not a kind of it, use an association instead.

### Cohesion

**Cohesion** is how closely the parts of a module belong together. A class should stand for one thing and a method should do one task. DWT describes three levels.

**Method cohesion** is about one operation. A method that does one job is easy to name, test and reuse. A method called `processBooking()` that validates the membership, charges the card, writes the record and emails the member is four jobs hiding under one name. The usual ladder for method cohesion runs from the best, where all the code serves one function, down through code grouped because it uses the same data, or because the steps feed one another, to the worst, where code is grouped because it runs at the same time, falls in the same general category, or has no reason at all. Again, check the exact list in your edition of DWT.

**Class cohesion** is about whether the attributes and operations of a class belong together. DWT names three kinds of mixing: mixed-role, mixed-domain and mixed-instance. In plain terms they describe a class that carries concerns from other classes' roles, a class that mixes unrelated subject matter, or a class that is really several kinds lumped into one with attributes that apply to only some of its objects. A BookingManager that confirms bookings and also formats and prints receipts is the second kind. An Equipment class with `beltLength` for treadmills and `cadenceSensor` for bikes, blank for everything else, is the third and wants subclasses.

**Generalization and specialization cohesion** is about whether a hierarchy makes sense. Each subclass should be a true kind of its superclass, and the levels should reflect real distinctions. A hierarchy of BasicMembership, PremiumMembership and EliteMembership classes that differ only in a tier name and a price is a poor hierarchy, because a `tier` attribute does the same job with less machinery.

### Putting the two together

| | Looks at | Goal | Symptom when it is wrong |
|---|---|---|---|
| Coupling | Links between modules | Low | A small change breaks distant code |
| Cohesion | Content inside one module | High | A class has many unrelated reasons to change |

The two reinforce each other. Splitting a mixed-purpose class raises cohesion and usually lowers coupling, because each new class needs fewer outside connections than the old one did. Merging everything into one class gives you zero coupling between classes and terrible cohesion, so neither measure is a goal on its own.

## Connascence and measuring a design

### Connascence

**Connascence** generalizes coupling and cohesion in a single idea. DWT's definition, which comes from Meilir Page-Jones, is that two components are connascent if a change to one requires a change to the other in order to preserve the correctness of the system. It does not matter whether the components are two lines in one method or two services in two companies. The idea is useful because it lets you compare dependencies: three properties describe each one.

- **Strength**: how hard it is to find the dependency and to change it. Strong connascence is hard to spot and expensive to remove.
- **Locality**: how close the connected components are. Connascence inside one method is cheap to live with. The same connascence between two teams or two systems is expensive.
- **Degree**: how many components are involved. A rule that two modules must share is a smaller problem than one that thirty must share.

The rule of thumb that results is that stronger forms across larger distances are worse. You make a design healthier by converting a strong form into a weaker one, bringing the connected parts closer together, or reducing how many parts are involved.

Connascence is usually split into static forms, which you can find by reading the code, and dynamic forms, which appear only when the program runs. The table lists them roughly from weakest to strongest, with a Pulse Fitness example of each.

| Form | Kind | Components must agree on | Pulse Fitness example |
|---|---|---|---|
| Name | Static | The name of something | Callers of `cancelBooking` break if it is renamed |
| Type | Static | The type of something | Member ids are text in one service and numbers in another |
| Meaning | Static | What particular values mean | Status code 3 means Waitlisted, and both the screen and the database know it |
| Position | Static | The order of values | `bookClass` takes six arguments of similar types in a fixed order |
| Algorithm | Static | A particular algorithm | ReportingService and BookingService must compute waitlist order the same way |
| Execution order | Dynamic | The order operations run in | `checkCapacity` must run before `confirm` |
| Timing | Dynamic | When something runs | The payment charge must finish before the gateway session times out |
| Value | Dynamic | Values that must change together | Two modules each keep a copy of the monthly booking limit |
| Identity | Dynamic | Referring to the very same object | Two modules must hold the same ClassSession object, not two copies |

{{svg: w08a-connascence-grid.svg | A three by three grid of strength against distance. Weak forms are good at every distance. Middle forms are acceptable inside one class, a warning across classes in one package and bad across packages. Strong forms are a warning inside a class and bad beyond it | Strength against distance. The worst cells are strong forms stretched across packages or teams. The fix is usually to weaken the form, for example by turning a magic number into a named constant, or to shrink the distance.}}

Notice what the improvement looks like in practice. Replace "status code 3" with a named value `Waitlisted`, and connascence of meaning becomes connascence of name. Replace six positional arguments with one request object whose fields have names, and connascence of position becomes connascence of name. Move the single copy of the booking limit into one place and ask for it, and connascence of value disappears. None of these removes the dependency. Each makes it weaker, easier to find and easier to change.

Connascence also ties to encapsulation, the practice of hiding detail behind a boundary. The useful guidance, attributed to Page-Jones, is to keep connascence low across the boundaries and let it be high inside them. DWT describes three levels of encapsulation. My reading is that level 0 is the encapsulation that comes from a single line of code (one statement hides the arithmetic it performs), level 1 comes from gathering lines into callable routines such as methods, and level 2 comes from bundling methods and attributes together in a class.

**Verify against DWT:** the wording of the three levels of encapsulation circulates in garbled forms, and I could not confirm the exact definitions here. Treat the three-level description above as provisional, and also verify the ordering of the middle and strong connascence forms in the table, which varies slightly between sources. The definition of connascence itself and the idea of strength, locality and degree are firmly sourced.

### Instability

Connascence describes how each dependency behaves. A second, simpler measure counts them. For one module:

- **Ce**, the efferent coupling, is the number of distinct modules it depends on (outgoing arrows).
- **Ca**, the afferent coupling, is the number of distinct modules that depend on it (incoming arrows).
- **Instability** is I = Ce / (Ca + Ce).

The value runs from 0 to 1. At I = 0 a module depends on nothing and others depend on it: it is stable, meaning it is hard to change because many modules would feel the change. At I = 1 a module depends on others and nothing depends on it: it is unstable, meaning it is easy to change because nobody else is affected. If a module has no dependencies in either direction, Ce + Ca is zero and I is undefined, so any code must handle that case. The metric comes from Robert Martin's work on package design.

Here is the loose version of the Pulse Fitness module graph used by the widget below. Arrows run from a module to the module it depends on.

| Module | Depends on (Ce) | Depended on by (Ca) | Ce | Ca | I |
|---|---|---|---:|---:|---:|
| MemberApp | BookingService | none | 1 | 0 | 1.00 |
| FrontDeskConsole | BookingService, MembershipService | none | 2 | 0 | 1.00 |
| ReportingService | BookingRepository | none | 1 | 0 | 1.00 |
| BookingService | MembershipService, BookingRepository, NotificationService | MemberApp, FrontDeskConsole | 3 | 2 | 0.60 |
| MembershipService | PaymentGateway | FrontDeskConsole, BookingService | 1 | 2 | 0.33 |
| BookingRepository | none | BookingService, ReportingService | 0 | 2 | 0.00 |
| NotificationService | none | BookingService | 0 | 1 | 0.00 |
| PaymentGateway | none | MembershipService | 0 | 1 | 0.00 |

{{svg: w08a-instability-scale.svg | A horizontal scale from instability 0 on the left to 1 on the right. BookingRepository, NotificationService and PaymentGateway sit at 0.00. MembershipService sits at 0.33 and BookingService at 0.60. MemberApp, FrontDeskConsole and ReportingService sit at 1.00. A caption says dependencies should point toward the stable end | The same graph on an instability scale. Healthy dependencies run from right to left, toward modules that change less often.}}

How to read the numbers: instability is not good or bad by itself. Screens and reports sit at 1.00 here, which is natural, since nothing else depends on them and they should be easy to change. A repository at 0.00 is also natural, as long as what it exposes is steady. The warning is a dependency that points the wrong way, from a stable module toward a more unstable one, because then the thing many modules rely on is the thing most likely to change. Also remember what the number leaves out: I counts modules, not how strong each dependency is, so it should be read together with connascence.

{{widget: coupling-ripple | Pick a Pulse Fitness module and a kind of change, then watch which modules must change too. Use the loose and tight presets, the coupling creep slider and the interface button, and read Ce, Ca and instability for every module.}}

Try this in the widget. In the loose preset, make an internal change to BookingRepository: nothing else has to change, because every dependent uses its public interface only. Change its interface and its two dependents must change. Now press the tight preset and make the same internal change. Several modules have been reaching into the repository's internals (they read the status column and interpret the codes themselves), and the change now forces six of the other seven modules to change. The graph barely looks different, and the number of boxes and arrows barely moved. What changed is the strength of the connascence.

### A simple cohesion score

A matching measure exists for cohesion inside one class. One well-known family is called lack of cohesion of methods (LCOM). A simple version looks at every pair of methods in a class and asks whether the two methods touch at least one attribute in common. Count the pairs that share an attribute (Q) and the pairs that share none (P). Then LCOM = max(0, P - Q). A result of zero says the methods mostly work on the same data. A large positive result says the class contains groups of methods that never touch each other's data, which is a hint that it holds more than one class. The measure comes from Chidamber and Kemerer's object-oriented metrics suite, and Lab 04 uses this simplified form.

Take a hypothetical Pulse class named BookingManager with four methods and the attributes each uses:

| Method | Attributes it uses |
|---|---|
| `confirm()` | status, seatsLeft |
| `waitlist()` | status, waitlistPosition |
| `emailReceipt()` | memberEmail, receiptTotal |
| `printReceipt()` | receiptTotal, printerName |

Of the six pairs, `confirm` with `waitlist` share `status`, and `emailReceipt` with `printReceipt` share `receiptTotal`. The other four pairs share nothing. So Q = 2, P = 4 and LCOM = 2. The score points at the seam: split into one class for booking status and one for receipts, and each new class has one pair, shares an attribute, and scores 0. A cohesion score only flags a suspect, and you still decide by asking what each class stands for. It also cannot see a class that is cohesive but wrongly named.

### Lab 04

Lab 04, the coupling and cohesion analyzer, is assigned this week, and the week overview gives the due date. You write as code what this section does by hand: Ce, Ca and instability for every module in a dependency graph, a check for dependencies that name a module the graph does not define, and the pair counts and LCOM for a class. You then run the instability report on a slice of your own architecture. Assignment 5, Part A, asks for the by-hand version on a module table you are given, so practice the arithmetic until it is automatic.

## Design strategies: custom, packaged and outsourced

Before detailed design goes far, the organization has to decide where the system will come from. There are three basic strategies and the choice shapes everything downstream, including how much of the design you control at all.

### Custom in-house development

Custom development means the organization builds the system from scratch with its own people. You get total control: the system fits your processes exactly, you can change it when you like, and the work builds skills inside the firm. You also take on the whole risk. It needs both technical and business knowledge in-house, long hours of dedicated effort, and a project manager who can steer it. Schedules and costs of building from nothing are hard to predict, and you carry maintenance for the life of the system.

### Packaged software

Packaged software is written by a vendor for many customers. It ranges from small single-purpose tools and reusable components up to enterprise resource planning (ERP) systems that cover a whole organization. Three ideas come with it.

- **Customization**: most packages let you configure or adjust components so that certain features behave your way. Configuration through the vendor's own settings is safe. Changes to the vendor's code can make later upgrades painful, so the more you customize, the more of the package you own.
- **Workarounds**: when the package cannot do what you need, a common answer is a small program, written in-house, that plugs into the package through its interfaces. A workaround keeps the package unmodified but adds a piece that you must keep working as the package changes.
- **Legacy integration**: a package rarely stands alone. It has to exchange data with the systems you already have, which means data conversion and interfaces. This is often the hardest and most underestimated part of buying software.

The trade is speed and a lower initial cost in return for fit. You adapt some of your processes to the package, and you depend on the vendor's roadmap.

### Outsourcing

Outsourcing means engaging an outside firm or individual to create the system, and sometimes to run it. It is an alternative to both of the other strategies, since the vendor might build custom software or configure a package for you. Decision making about the system partly shifts to the vendor, which makes clear two-way communication and active **vendor management** necessary. Organizations outsource to cut costs, and some do it to add value by reaching skills they could not hire. The money has two shapes to compare. A **fixed-price** contract sets the cost of a defined scope up front: you get predictability, but changes to scope are priced as extras and the vendor builds risk into the price. A **variable-cost** arrangement (time and materials, usage fees, ongoing support charges) bends to changing needs, but the total is open. Most outsourced work has both: an initial fixed price and continuing variable charges.

Outsourcing is also where connascence stretches furthest. The vendor's team sits at the greatest possible distance, so the agreement between you must be as weak a form as possible: a named, typed, documented interface and a contract, not shared meanings and unstated assumptions.

### How to choose

No strategy is best in general. These are the factors that tilt a decision, stated as a table of tendencies rather than rules.

| Factor | Tilts toward custom | Tilts toward packaged | Tilts toward outsourcing |
|---|---|---|---|
| How unusual the need is | Unique, a source of advantage | Common, many organizations have it | Not central to the business |
| Skills available inside | Business and technical skill both in-house | Business knowledge in-house, technical skill not needed | Little of either on hand |
| Skills the organization wants | It wants to grow its own technical capability | The skill is not strategic | Buying the capability is itself a strategic choice |
| Project management | A skilled manager with a proven method | A manager who can coordinate a vendor's work | A senior manager who can govern a large contract |
| Time | The schedule can flex | The schedule is short | Short or flexible |

Real decisions rarely land in one column, and hybrids are common: a packaged core with custom pieces for the unusual parts. Notice that you can already see how Pulse Fitness would read against this table without deciding anything: the case packet gives an immovable eight-month deadline (a short time frame), a one-time budget ceiling, an existing payment gateway to integrate with and not replace (a legacy integration), and an equipment-tracking need that may be less common than class booking. Lecture 8B scores those facts properly, with screens for hard constraints and a weighted comparison, and ends with a recommendation.

## Pulse Fitness worked example

This Pulse Fitness example takes one slice of PBMS, the Book a Class flow, through the design steps of the lecture. The numbers in steps 5 and 6 are illustrative, produced for this lecture and not measured from a real system.

**Step 1: a fidelity and balancing audit.** The team lays the use case steps beside the draft activity diagram, the draft sequence diagram and the class model:

| Use case step | Activity diagram | Sequence diagram | Class model | Finding |
|---|---|---|---|---|
| Member selects a class | Select class | `requestBooking` to BookingService | BookingService operation exists | Consistent |
| System verifies active membership | Verify membership, then a decision | A message BookingService sends to itself | Membership has `activate`, `freeze`, `cancel`, `renew` but no query | Gap: nobody can answer "is it active?" |
| System creates a Requested booking | Create booking | `create` message to Booking | Booking; state machine starts in Requested | Consistent |
| System checks capacity | Check capacity, then a decision | `checkCapacity` to ClassSession, `hasSpace` returned | `checkCapacity()` on ClassSession | Consistent |
| Class full: waitlist | Waitlist action | `waitlist` to Booking | `waitlist()`; Requested to Waitlisted on `capacityChecked` [class full] | Consistent |
| System sends a confirmation | Send confirmation | `notify` to a participant | No class in the eleven-class model | Gap: a sender is missing |

Two findings result. The membership check needs an operation: add `isActive()` to Membership and change the self message into a message to a Membership lifeline, which also factors a shared step out of Book a Class and Schedule a Personal Training Session. The confirmation has no home, but the right repair is not a new domain class. Sending email or push messages is a technical service, so the gap is closed by a design-layer class, NotificationGateway, in the physical architecture layer, and the problem domain stays unchanged.

**Step 2: factor and refine.** StaffMember already holds what Instructor and PersonalTrainer share. The audit also finds `isActive()` needed in two use cases, so it goes on Membership once.

**Step 3: partition.** The four partitions from earlier give four crossing lines. The team notes that Member to Booking is the busiest interface, so Book a Class will cross it on every request.

**Step 4: assign layers.** Each class lands in a layer, and a check follows: does any domain class mention a screen, a table or a gateway? Booking, ClassSession, Member, Membership and the rest stay in the problem domain. `MemberApp`, `FrontDeskConsole` and `ManagerDashboard` go to HCI. `BookingRepository`, `MemberRepository` and `EquipmentRepository` go to data management. `NotificationGateway`, `PaymentGatewayClient` and `LocalCache` go to physical architecture. Date, Money and Queue come from the foundation.

**Step 5: measure coupling.** The module graph is the one in the instability table above. BookingService has Ce 3 and Ca 2, so I = 3 / (2 + 3) = 0.60. MembershipService has Ce 1 and Ca 2, so I = 1 / 3 = 0.33. BookingRepository has Ce 0 and Ca 2, so I = 0. Every arrow points from higher instability to lower, which is the healthy direction. The team then audits the connascence. The FrontDeskConsole reads the booking status column itself to draw the roster faster, and it knows that code 3 means Waitlisted. That is connascence of meaning across layers, a strong form at a long distance. The repair is a `Waitlisted` value in a shared enumeration and a repository call that returns Booking objects, which turns meaning into name.

**Step 6: measure cohesion.** The first draft class for bookings is BookingManager with the four methods from the cohesion table. LCOM is 2. The team splits it into BookingStatusHandler (confirm, waitlist) and ReceiptSender (emailReceipt, printReceipt), each scoring 0. ReceiptSender then moves to the physical architecture layer with NotificationGateway.

**Step 7: list the strategy facts.** Without deciding, the team writes the facts that bear on build, buy or outsource: the Month 8 deadline, the $310,000 one-time ceiling, the existing payment gateway to integrate with, the existing FitBill and ClassSpot tools to convert from, and the partition view that shows booking, membership, staff and equipment as separable units. Those partitions are exactly what Lecture 8B uses to ask whether different pieces might come from different sources.

## Common mistakes

- Treating verification as optional, or checking only that each model is correct in isolation. Models can each be right and still contradict one another, so walk every use case step across all of them.
- Declaring a class or layer by name without checking dependency directions. A package diagram whose arrows point out of the problem domain toward screens or storage has the architecture upside down.
- Confusing coupling with cohesion, or trying to drive coupling to zero by merging everything into one class. Low coupling between modules and high cohesion within each is the goal, and either extreme alone is a defect.
- Reading instability as a grade. A module at 1.00 is not bad and a module at 0.00 is not good; the problem is a dependency that runs from a stable module toward an unstable one, or a strong connascence stretched over a long distance.
- Choosing a design strategy from enthusiasm instead of factors, or assuming "packaged" means "no design work." Packaged and outsourced systems still need integration, workaround and vendor-interface design, and a vendor contract is an interface that you cannot easily change.

## Check yourself

{{check
q: A sequence diagram for Cancel a Booking sends the message `promoteNextWaitlisted` to ClassSession, but the class model gives ClassSession no such operation. Which verification check does this fail?
a: Vocabulary, because the name is too long
a: Sequence to class balancing: every message needs an operation on the receiver's class | correct
a: Layering, because ClassSession should be in the data management layer
a: Coupling, because ClassSession has too many dependents
why: A message with no matching operation means the behavioral model and the structural model disagree, which is a balancing defect. Either add the operation or fix the diagram.
}}

{{check
q: In the Pulse package diagram, which dependency direction is correct?
a: Problem domain depends on Data management, so bookings can save themselves
a: Problem domain depends on Human-computer interaction, so it can show messages
a: Foundation depends on Problem domain, because the business rules come first
a: Data management depends on Problem domain, so a change of database leaves the business rules alone | correct
why: The domain should depend on no layer above it, so the technology layers point toward the domain. Then a new database or screen does not force changes in the business rules.
}}

{{check
q: A module has Ce 2 and Ca 6. What is its instability, and what does it tell you?
a: I = 0.25: it is stable, so changing it will affect many other modules | correct
a: I = 0.75: it is unstable, so it is cheap to change
a: I = 0.33: it is balanced, with equal incoming and outgoing links
a: I = 2.00: it is badly designed, because I should be below 1
why: I = Ce / (Ca + Ce) = 2 / 8 = 0.25. A low value means many modules depend on it, so changes to it are costly. The value cannot exceed 1.
}}

{{check
q: Two Pulse modules each keep their own copy of the monthly booking limit, and both must always agree. Which form of connascence is this?
a: Connascence of name
a: Connascence of position
a: Connascence of value, a dynamic form | correct
a: Connascence of type
why: Values that must change together form connascence of value. The fix is to keep a single copy and ask for it, which removes the dependency.
}}

{{check
q: A packaged system covers most of what Pulse needs, so the team writes a small add-on that connects to it through its interfaces for the rest. What is that add-on called?
a: A legacy integration
a: A fixed-price contract
a: A refinement
a: A workaround | correct
why: A small program written in-house that connects to a package to meet a need the package does not meet is a workaround. It leaves the vendor's code unchanged but must be kept working as the package changes.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** The Pulse Fitness equipment tracking team has drafted six modules for PBMS. Arrows below mean "depends on". EquipmentScreen depends on EquipmentService and MaintenanceLog. EquipmentService depends on EquipmentRepository, MaintenanceLog and NotificationService. MaintenanceLog depends on EquipmentRepository. ReportingService depends on EquipmentRepository and EquipmentService. EquipmentRepository and NotificationService depend on nothing. The team also has one class, EquipmentHelper, with four methods: `markBroken()` uses `status` and `reportedAt`; `markFixed()` uses `status` and `resolvedAt`; `emailCoordinator()` uses `coordinatorEmail` and `reportedAt`; `printWorkOrder()` uses `printerName` and `workOrderText`.

**Steps**

1. (0 to 8 minutes) Compute Ce, Ca and instability for all six modules. Write your table, then say which dependency arrows run from a more stable module toward a less stable one, if any.
2. (8 to 14 minutes) Place each module in one of the five layers and redraw the six modules as a package diagram with dependency arrows. Mark any arrow that breaks the rule that technology layers depend on the domain, not the other way round, or that skips a layer for no reason.
3. (14 to 20 minutes) Compute the simplified LCOM for EquipmentHelper (count the pairs that share an attribute and the pairs that do not). Say whether you would split it and name the resulting classes.
4. (20 to 26 minutes) Find one place where the draft is likely to have strong connascence, name its form from the table, and propose a repair that weakens it.
5. (26 to 30 minutes) List three facts about Pulse Fitness that bear on whether equipment tracking should be built, bought or outsourced, and say which strategy each fact tilts toward. Do not make the final decision; that is the next lecture.

**Deliverable:** One page per team with the instability table, the package diagram, the LCOM calculation with a split decision, the connascence repair, and the three strategy facts, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Ce, Ca and I are correct for all six modules, LCOM is correct, and the connascence form and layer placements are correctly named | 10 |
| Pulse Fitness fit | The package diagram, repair and strategy facts use the equipment draft and the case packet constraints, not generic examples | 8 |
| Clarity | Tables and diagram are complete and readable, and each decision is stated with a one-line reason | 7 |

## Summary

Design begins by verifying the analysis models: fidelity checks that use case, activity, sequence, state and class models tell one story, and balancing checks that behavior and structure match, message by message and class by class. Design then reshapes the class model. Factoring extracts shared parts, abstraction and refinement move up and down a hierarchy, and partitions group classes that collaborate. The five layers (foundation, problem domain, data management, human-computer interaction and physical architecture) form the architecture, drawn as a package diagram whose arrows point toward the problem domain. Coupling and cohesion judge quality between and within modules, connascence compares dependencies by strength, locality and degree, and instability, I = Ce / (Ca + Ce), puts a number on how exposed a module is to change. A simple pair-counting score flags classes that should be split. Finally, an organization can build, buy or outsource, and the choice turns on factors such as how unusual the need is, the skills available, project management capacity and the time frame.

## What's next

Lecture 8B, Design strategy in depth and design-model review workshop, takes the factors from the last section and applies them to PBMS: it separates hard constraints from preferences, compares custom, packaged, outsourced and hybrid options for Pulse, and then runs a review workshop on a design model like the ones you checked today. Lab 04 is assigned this week. Assignment 5 later asks you to apply the instability and cohesion calculations to your own architecture, so keep your notes from the activity.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the chapter on moving into design: verification of analysis models, factoring, abstraction and refinement, partitions and collaborations, layers and package diagrams, the design criteria of coupling, cohesion and connascence, and the custom, packaged and outsourced strategies. Check the exact connascence encapsulation levels and the lists of coupling and cohesion types against your edition.
- Page-Jones (1996), *What Every Programmer Should Know About Object-Oriented Design*: the origin of connascence as a way to compare dependencies by strength, locality and degree.
- Martin (2003), *Agile Software Development: Principles, Patterns, and Practices*: the package design principles behind efferent and afferent coupling and the instability metric.
- Chidamber and Kemerer (1994), "A Metrics Suite for Object Oriented Design", IEEE Transactions on Software Engineering: the lack-of-cohesion-of-methods measure that Lab 04 simplifies.
- Pulse Fitness Case Packet v1.0, Assignment 4 solution key and Lab 04 description: the canonical class model, the case constraints and the lab functions used in this lecture.
