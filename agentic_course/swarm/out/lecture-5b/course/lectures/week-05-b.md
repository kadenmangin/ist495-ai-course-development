---
week: 5
lecture: b
title: Business modelling and UML: object-oriented ideas and use-case diagrams
status: deck-based
minutes: 60
objectives: CO-4, CO-5, CO-6
---

## Overview

Lecture 5A ended with a list of candidate use cases and a promise that this lecture would supply the vocabulary to draw them. Before drawing anything, an analyst needs to know why a model is worth building and which kind of model answers which question. This lecture starts with that, then introduces the Unified Modeling Language (UML), the shared picture language that analysts, developers and stakeholders use, and the five business models it can draw. It then covers the four object-oriented (OO) ideas that sit behind most UML diagrams: encapsulation, abstraction, inheritance and polymorphism. The second half is about the use-case diagram: actors, use cases, the system boundary, and the relationships association, include, extend and generalization, with a five-step method for building one. The running example is the Pulse Fitness Booking and Membership System (PBMS), and the interactive element lets you practice the include versus extend decision until it is automatic.

## Why it matters

Systems analysts are paid to turn a stakeholder's description of the work into something a team can build. Spoken and written descriptions are slippery: two people nod at the same sentence and picture different systems. A diagram forces choices into the open, such as whether the front-desk associate can cancel a booking or only the member can, and whether a waitlist is part of booking or a separate goal. In Assignment 3 you will draw a use-case model and write five full use-case descriptions, and you will be graded on whether you used include and extend for real shared or conditional behavior rather than for "this happens next." That single distinction is the most common modelling mistake in the course, and it is cheap to avoid once you can state the test for each relationship. The object-oriented ideas in this lecture matter for the same reason: from Week 6 on, you will draw classes, and the first question every reviewer asks is whether the model respects them.

## Learning objectives

- Explain why analysts build models, and separate the structural versus behavioral distinction from the black-box versus white-box distinction. (CO-6)
- Match each of the five business models to the UML diagram that draws it and to the question it answers for Pulse Fitness. (CO-6)
- Define encapsulation, abstraction, inheritance and polymorphism with a Pulse Fitness example of each, and contrast object-oriented, procedural and functional styles. (CO-5)
- Read and draw a use-case diagram with actors, use cases, a system boundary, association, include, extend and generalization, with every arrow in the correct direction. (CO-4)
- Apply the five-step method to a Pulse Fitness area and check the result against the best practices for use-case diagrams. (CO-4)

## Key terms

- **Model**: A deliberately simplified representation of something real, built to understand, predict or communicate, that emphasizes essential details and leaves out irrelevant ones.
- **Unified Modeling Language (UML)**: A standardized visual notation for specifying, constructing and documenting software and business systems, maintained by the Object Management Group (OMG).
- **Black-box and white-box views**: A black-box view describes a system only from outside, by what it does for others; a white-box view shows what is inside and how the parts work together.
- **Encapsulation**: Bundling an object's data with the operations that work on it, and protecting the data so that other code can reach it only through those operations.
- **Abstraction**: Exposing only what a user of an object needs and hiding the complexity behind it.
- **Inheritance**: A subclass receives the attributes and operations of a superclass and adds or refines its own, so that common features are described once.
- **Polymorphism**: Different kinds of objects respond to the same message in their own appropriate way.
- **Actor**: A role played by a person or an external system that interacts with the system being modelled, drawn outside the system boundary.
- **Use case**: A goal that an actor achieves with the system, described as a set of actions that produces an observable result of value.
- **System boundary**: The rectangle that separates what the system does, its use cases, from the actors that sit outside it.
- **Include and extend**: Include marks mandatory, reusable behavior that a base use case always incorporates; extend marks optional or conditional behavior added to a base use case at a named extension point.
- **Generalization**: A relationship in which a specialized actor or use case inherits what a more general one has and adds something of its own.

## Why we model

### What a model is

A model is a deliberate simplification. A map of the Pulse Fitness metro area shows the four studios and the roads between them and leaves out every tree. If it showed every tree it would be a worse map, because the reader could no longer see the thing they came for. Every useful model works this way: it emphasizes the details that matter for one purpose and omits the rest. That is also why no model is ever the same as reality, and why analysts keep several models of the same system, each built for a different question.

Models earn their cost in four ways.

- **Understanding.** Drawing a thing forces you to decide what it is. You cannot draw a waitlist without deciding whether a waitlisted member holds a seat.
- **Prediction.** A model lets you ask what happens if. What if Pulse opens a fifth studio? What if the owner wants priority waitlist access for the top plan? You can explore on paper long before you can explore in software.
- **Communication.** A diagram is a shared reference. The sponsor, the front desk and the developers can all point at the same box and say "that one."
- **Early correction.** Changing a drawing takes minutes, while changing finished software takes far longer, so misunderstandings are cheapest to fix while they are still lines on a page.

### Business modelling, and which kind this course means

The phrase "business model" has two common meanings, and it is worth separating them. In strategy, a business model explains how an organization earns its keep, by creating value, delivering it and capturing a return: who the customers are, what is sold, how money flows. In this course, business modelling means something narrower and more technical: drawing how a business works, its things, functions, processes and life cycles, precisely enough that developers can build software for it. The strategic question (should Pulse Fitness run on subscriptions or drop-in passes?) belongs to the sponsor. The modelling question (what happens between a member pressing Book and a seat being confirmed?) belongs to the analyst. A developer who does not understand the business will build the wrong thing quickly, which is why analysts model the business before the software.

### Two different distinctions that are often mixed together

Students often see "structural, behavioral, black-box and white-box" in one breath and treat them as one list. They are two separate questions you can ask about any model.

| | Black box (outside view) | White box (inside view) |
|---|---|---|
| **Structural** (what it is made of) | A context sketch: PBMS in the middle, the payment gateway and the members around it | Class diagram: Member, Booking, ClassSession and how they are linked |
| **Behavioral** (what happens over time) | Use-case diagram: what each role can do with PBMS | Activity, sequence and state machine diagrams: how the work actually runs, step by step |

A use-case diagram is behavioral because it is about doing, and black-box because it never says how the system does it. The black-box and white-box labels also match two viewpoints. The external view takes the role of a customer, a partner or another system looking at the business as a closed box. The internal view looks inside at employees, workflows and the IT systems behind them. A good analyst moves between the two on purpose.

## UML, views and the five business models

### What UML is

The Unified Modeling Language is a standard set of diagram types and symbols. It is maintained by the Object Management Group (OMG), an industry body that promotes open standards, and it exists so that a diagram drawn by one analyst can be read by another without a legend. It lets you describe a system with words and pictures, and it is a language in the sense that its symbols have agreed meanings: a hollow triangle always means generalization, a dashed arrow labeled with a stereotype in guillemets always means a dependency of some named kind.

UML is not a method. It does not tell you what to do first, and it does not say which diagrams a project needs. It is a notation, and choosing the diagram is your job.

### One model, many views

UML does not offer one big picture of a business. It offers a family of diagram types, each showing one view of the same underlying model. The UML specification groups them into structure diagrams and behavior diagrams.

- **Structure diagrams** show what is there: the class diagram, plus the package, component and deployment diagrams that group software and place it on hardware.
- **Behavior diagrams** show what happens: the use-case, activity and state machine diagrams, and the interaction diagrams, of which the sequence diagram is the one this course uses.

The word views matters. A Pulse Fitness Booking appears in several diagrams at once: as a class in the class diagram, as a lifeline in a sequence diagram, as a thing with a life cycle in a state machine. These are not three Bookings but three views of one, so a change in one diagram must be reflected in the others. Checking that the views agree is called fidelity, and you will practice it in Week 7.

### Analysis and design use the same notation at different depth

UML diagrams appear in both phases of the life cycle, but at different levels of detail. In analysis they describe the business and the requirements: what the system must do, what it must know, how work flows. In design they are refined into a detailed specification of a solution that meets those requirements, with decisions about technology added. The same class diagram begins as a sketch of business things in analysis and grows into a design with operation signatures and data types. A common simplification is to say that use-case, activity and sequence diagrams belong to analysis and class, state and deployment diagrams to design. Do not take that literally: this course builds the class diagram in analysis (Week 6) and the state machine for behavior (Week 7), and refines both later.

### The five business models

Most of this course draws five business models, each with its own UML diagram and its own question.

{{svg: w05b-uml-families.svg | Five rows pairing a business model with its UML diagram, the Pulse Fitness question it answers, and the week that teaches it. The use-case diagram row is highlighted as this lecture's topic. | Each business model has a home diagram. The question being asked picks the diagram, not the topic.}}

The question column is the part to memorize. If a stakeholder asks "what can a front-desk associate do?", you draw a use-case diagram. If they ask "can a booking belong to two sessions?", that is a class diagram question. If they ask "after a member cancels, who finds out and when?", that is a sequence diagram. Reaching for the wrong diagram is the quickest way to produce a picture nobody can use. Package and deployment diagrams, which group code and place it on hardware, join in during design.

## Object-oriented thinking

### What object-oriented means for an analyst

Object-oriented methodology is a way of developing systems that models them as collections of interacting objects. An object is a self-contained unit that bundles data (its attributes) with the behavior that works on that data (its operations, implemented as methods). A class describes what all objects of one kind have in common. The benefits usually claimed are reuse, scalability and a close fit between the model and the real world: if the business talks about members and bookings, the software has Member and Booking objects, and a change in the business lands in an obvious place.

Note that object-oriented methodology is an approach to analysis and design, not a programming language. Programming languages support it to different degrees, and Lecture 6A develops objects and classes in detail. Here we need only the four ideas that make the approach work.

{{svg: w05b-oo-ideas.svg | Four panels with Pulse Fitness examples. Encapsulation shows a Booking class with a private status and public operations. Abstraction shows the front desk seeing checkIn only while capacity and status rules stay hidden. Inheritance shows Instructor and PersonalTrainer specializing StaffMember. Polymorphism shows one cancel message producing different responses from a Booking and a PersonalTrainingSession. | The four object-oriented ideas, each tied to a Pulse Fitness class.}}

### Encapsulation

Encapsulation puts an object's data and the operations that touch it in one unit, and protects the data. A Booking keeps its status private: the only way to change it is to call confirm(), waitlist(), cancel() or checkIn(). That is more than tidiness. The Booking state machine says a Cancelled booking has no way out and that check-in is only legal from Confirmed. Because every change goes through the operations, the object can enforce those rules every time. If any part of the system could write "CheckedIn" into the status field directly, the rule would be only a hope. In UML the protection is shown with visibility symbols: a minus sign for private, a plus sign for public.

### Abstraction

Abstraction is about what to show. The front-desk associate calls checkIn() and sees a result. She does not see the capacity check, the status rules or the reminder message that happens behind it. Hiding that complexity makes the object easy to use and, just as important, free to change inside. Encapsulation and abstraction are partners but not twins: abstraction is the design decision about what an object's outside should look like, and encapsulation is the mechanism that keeps the inside from leaking out. Abstraction is also what a modeller does with the business itself, choosing which details of a real booking to keep.

### Inheritance

Inheritance lets a subclass receive the attributes and operations of a superclass and add its own. In the Pulse Fitness class model, StaffMember is the superclass with the shared data, such as a name and contact details. Instructor adds certifications and PersonalTrainer adds an hourly rate. Common features are written once, in StaffMember, and changing them there changes them for both. The test for whether inheritance is justified is the is-a test: an Instructor is a StaffMember. Reusing code is never enough on its own, because a relationship that fails the is-a test will mislead the next reader.

### Polymorphism

Polymorphism means that objects of different kinds can each answer one message in a way that suits them. In PBMS both a Booking and a PersonalTrainingSession can receive cancel(). The screen sends the same message either way. A booking responds by freeing a seat and giving the next waitlisted member a chance. A personal training session responds by releasing the trainer's time slot. The sender does not need to know which kind of object it has. Statically typed languages usually express this through a shared superclass or interface, which a design adds when needed; the analysis model does not have to draw it.

### Object-oriented, procedural and functional styles

You will hear these three styles compared, and the comparison helps to see what object-orientation is for. They organize a program around different units.

| | Object-oriented | Procedural | Functional |
|---|---|---|---|
| Main unit | Object, built from a class | Procedure (routine) | Function |
| Where data lives | Inside objects, with the operations that use it | In records and variables the procedures share | Passed in and returned; data is usually not changed in place |
| How state changes | An object changes its own state through its operations | Any procedure with access can change shared data | New values are produced; the old ones stay as they were |
| Typical strength | Models real things well; encapsulation and reuse | Simple and direct for small programs; easy to follow in order | Predictable, easy to test, fewer hidden side effects |
| Typical cost | More planning up front; a steeper learning curve | Shared data makes large programs harder to change safely | An unfamiliar way of thinking for many teams |
| Example languages | Java, C++, Python | C, Pascal, Fortran | Haskell, Clojure, Scala |

The same Pulse task looks different in each style. The pseudocode below cancels a Confirmed booking before class start, following the Booking state machine.

```
# Object-oriented: the object knows its own rules
booking.cancel()

# Procedural: a routine changes shared records
procedure cancelBooking(bookingRecord, sessionRecord)
    if bookingRecord.status = "Confirmed" and sessionRecord.start is in the future
        bookingRecord.status = "Cancelled"
        sessionRecord.seatsTaken = sessionRecord.seatsTaken - 1
        promoteWaitlist(sessionRecord)

# Functional: return new values instead of changing old ones
(newBooking, newSession) = cancel(booking, session)
```

Treat the table as a map of tendencies, not a verdict. Many languages are multi-paradigm: Python, JavaScript and Scala all support more than one style, and the paradigm is a way of writing code rather than a property of a language name. For analysts the useful point is that UML is an object-oriented notation. Its class, use-case and sequence diagrams assume a world of objects that hold data, offer operations and send messages.

## Use cases, actors and the system boundary

### What a use case is

A use case is a goal that an actor can achieve with the system, specified as a set of actions that yields an observable result of value to that actor or to another stakeholder. "Book a Class" is a use case: the member ends up with a seat or a place on the waitlist, and that result matters to her. A use-case diagram gives the overview. It shows who uses the system, what they can do with it, and how the goals relate to each other. It does not describe procedures. The step-by-step detail, with triggers, preconditions, main flow and alternate flows, goes into a use-case description, and the diagram is the map that lists which descriptions exist.

This is the behavioral, black-box view in action. The diagram says that a Front-Desk Associate can Check In a member. It says nothing about databases or screens.

### The notation

{{svg: w05b-uc-notation.svg | A PBMS system boundary containing the use cases Book a Class, Verify Active Membership, Join Waitlist and View Class Roster. Member is associated with Book a Class. Book a Class includes Verify Active Membership. Join Waitlist extends Book a Class with the condition class is full. Instructor is associated with View Class Roster, and Personal Trainer is drawn as a specialization of Instructor. Seven numbered badges mark the notation elements. | Every symbol of a use-case diagram on one Pulse Fitness fragment. The numbers match the table below.}}

| Badge | Element | How it is drawn | What it means |
|---|---|---|---|
| 1 | Actor | Stick figure outside the boundary | A role that interacts with the system, human or not |
| 2 | Use case | Ellipse inside the boundary, named with a verb phrase | A goal the actor achieves with the system |
| 3 | System boundary | Rectangle labeled with the system name | The scope: what is inside the system and what is not |
| 4 | Association | Plain solid line from actor to use case | The actor takes part in that use case |
| 5 | Include | Dashed arrow from the base use case to the included one, labeled «include» | Mandatory, reusable behavior the base always uses |
| 6 | Extend | Dashed arrow from the extending use case to the base, labeled «extend» | Optional or conditional behavior added at an extension point |
| 7 | Generalization | Solid line with a hollow triangle at the general end | The specialized element inherits from the general one |

### Actors are roles, and they come in two kinds

An actor is a role, not a person and not a job title. One part-time Pulse Fitness instructor who takes another instructor's class is acting as an Instructor when she teaches and as a Member when she books. Two people can play the same role, and one person can play two. Actors are also not only people: an outside system that the system calls on or that calls it is an actor too.

The Pulse Fitness primary actors, those who start a use case to reach a goal of their own, are the Member, the Front-Desk Associate, the Instructor, the Studio Manager and the Equipment Coordinator. A supporting actor helps the system complete a use case rather than benefiting from it. The Payment Gateway is the Pulse example: PBMS calls it to take a payment, and Pulse does not rebuild it. A useful test for the edge of the model is the case packet's scope statement. Card processing and a loyalty points program are out of scope, so no use case inside the boundary describes either; the gateway sits outside, as an actor.

### Naming and sizing use cases

A good use case is named with a verb and an object from the actor's point of view: Book a Class, Cancel a Booking, Log an Equipment Issue. Size is the usual problem. Test a candidate with three questions. Does one actor start it? Can it be completed in one sitting? Does it end with a result the actor values? "Click the Book button" fails the third question because it is a step, and "Manage Memberships" fails the second because purchasing, renewing, freezing and cancelling are four different goals with different preconditions and results. The membership diagram splits them for that reason.

## Include, extend and generalization

### Include: mandatory and reusable

When several use cases share the same required step, pull it out into its own use case and let each of them include it. At Pulse Fitness, Book a Class and Schedule a Personal Training Session both begin by verifying that the member's membership is active. That behavior is required every time, and it is the same in both places, so it becomes the use case Verify Active Membership, and both base use cases include it. The benefit is practical: when Pulse later decides a lapsed member gets a one-week grace period, the rule changes in one place.

The arrow runs from the base use case to the included one, because the base depends on it and could not be complete without it.

### Extend: optional or conditional

Sometimes a use case has behavior that applies only in some situations. The base use case is complete without it, and the extra behavior attaches at a named point when a condition holds. Join Waitlist extends Book a Class at the extension point "class is full." If the class has seats, the booking is confirmed and the waitlist never appears. In the same way, Update Equipment Status extends Log an Equipment Issue at "coordinator confirms severity": most logged issues need no status change.

The arrow runs from the extending use case to the base, because the extension is the one that depends on the base, and the base does not know about it. The condition is written beside the arrow in square brackets, and the extension point is named in the base.

The case packet does not say whether a member whose class is full is asked about the waitlist or placed on it automatically. The Booking state machine moves a Requested booking to Waitlisted when the class is full, which suggests automatic placement. The extension still models the behavior well, because it is conditional on the class being full. If Pulse decides every booking attempt on a full class is waitlisted without a choice, you could instead write waitlisting as a step in the alternate flow of Book a Class. Both are defensible, which is why the decision belongs in your description.

### The two tests

| | Include | Extend |
|---|---|---|
| When does it happen? | Every time the base runs | Only if a condition holds at an extension point |
| Is the base complete without it? | No, it has a hole | Yes, it stands alone |
| Who knows about whom? | The base knows the included use case | The extension knows the base; the base does not know the extension |
| Arrow points to | The included use case | The base use case |
| Delete test | Delete it and the base breaks | Delete it and the base still works |
| Pulse example | Book a Class includes Verify Active Membership | Join Waitlist extends Book a Class |

The delete test in the table is the fastest check. Remove the candidate use case. If the base is left with a missing step, it is an include. If the base is fine and has simply lost an option, it is an extend. If removing it changes nothing about the base because the two were never part of one flow, you should not draw a line at all.

That last case is the common error. Neither relationship means "this happens next." A member who books a class might cancel a few days later, but cancelling is a separate goal with its own trigger. Order in time belongs inside a use-case description and, later, on a sequence or activity diagram.

Try the three readings yourself. The widget below shows six Pulse Fitness behaviors. Draw each one, run the base use case with the variation true and false, apply the delete test, and then check your answer.

{{widget: include-extend | Place six Pulse Fitness behaviors as include, extend or no relationship, run the base use case to see the effect, apply the delete test, and read the reasoning.}}

### Generalization

Generalization says that a specialized element is a kind of the more general one. Between actors, it means the specialized actor can do everything the general actor can, and more. The Assignment 3 model shows Personal Trainer as a specialization of Instructor: anything an Instructor does, such as viewing a class roster, a trainer can also do, and the trainer has goals of her own, such as scheduling a personal training session.

The Pulse class model, by contrast, draws both Instructor and PersonalTrainer as subclasses of StaffMember. There is no contradiction, because the two models answer different questions. The class model says what the two kinds of staff record have in common. The actor generalization says whose goals include whose. Apply the is-a test to the goals: if a trainer should not be able to see group-class rosters, the generalization is wrong and the two actors should be separate, perhaps with a shared staff actor above both. Generalization between use cases also exists, where a child use case refines a parent, but you will rarely need it in this course.

{{svg: w05b-uc-repair.svg | Left panel, before: Book a Class includes Check In at Front Desk, a fragment called Click the Book button, and Join Waitlist, all drawn in red as misuse. Right panel, after: Book a Class includes Verify Active Membership, Join Waitlist extends Book a Class, and Check In at Front Desk is a separate goal of the Front-Desk Associate, all drawn in green. | A first draft that uses relationships for sequence, and the repaired version. The repair removes one fragment, separates one goal and reverses one relationship.}}

## Building the diagram: the five-step method and best practices

### The five steps

A use-case diagram is the product of a short, repeatable method. Steps 1 to 3 give you the diagram, and steps 4 and 5 are where the relationships are tested and the written descriptions come from.

| Step | Question | Pulse Fitness output |
|---|---|---|
| 1. Describe the system | What is it for, and where is its edge? | PBMS replaces ClassSpot, FitBill and the equipment binder; it covers membership, booking, check-in, equipment and reporting and leaves card processing and loyalty points out |
| 2. Identify actors | Who or what interacts with it? | Member, Front-Desk Associate, Instructor, Personal Trainer, Studio Manager, Equipment Coordinator; Payment Gateway as a supporting system |
| 3. Define actor goals | What does each actor want from it? | Member: purchase, renew, freeze and cancel a membership, book a class, cancel a booking; Equipment Coordinator: log an issue |
| 4. Create scenarios | What are the main path, the alternatives, and the what-ifs? | Book a Class: seat free, class full, membership lapsed, class already started |
| 5. Identify preconditions, triggers and postconditions | When does it start, what must hold, and what is true at the end? | Check In: a Confirmed booking exists for today; trigger is the member arriving; afterwards the Booking is CheckedIn |

Scenarios are where include and extend are discovered. When two scenarios repeat the same required step, you have found an include. When a scenario has a branch that exists only in one situation, you have found a candidate extend. Scenarios for Book a Class tie to the Booking state machine: a Requested booking becomes Confirmed when seats are available and Waitlisted when the class is full, which is exactly the branch that Join Waitlist extends.

### Best practices

- **Keep the detail low.** A diagram that tries to show everything shows nothing. Put steps in descriptions and keep the diagram to goals.
- **Split by area.** The gallery below draws Pulse Fitness as four small diagrams, not one tangle, and each diagram has one theme.
- **Check every association.** Ask of each line: does this actor really take part in this use case, and is any actor missing from one that needs it?
- **Name things consistently.** The same word for the same actor everywhere. Use verb phrases for use cases.
- **Draw the boundary on purpose.** Everything inside is built; everything outside is an actor or out of scope.
- **Understand how the system behaves.** Know the triggers and conditions behind each use case before drawing a relationship between two of them.
- **Focus on functions and interactions.** Leave out screens, tables and technology; they belong to design.
- **Iterate.** Requirements change, and the diagram should change with them. Revisit it when a stakeholder corrects you.

### A gallery for Pulse Fitness

Four diagrams cover the areas in the case packet. The booking area is where include and extend appear.

{{svg: w05b-uc-booking.svg | Use-case diagram for booking. Member is associated with Book a Class and Cancel a Booking. Personal Trainer is associated with Schedule a Personal Training Session. Book a Class and Schedule a Personal Training Session both include Verify Active Membership. Join Waitlist extends Book a Class with the condition class is full. | Booking area. Verify Active Membership is shared and mandatory; Join Waitlist is conditional.}}

{{svg: w05b-uc-membership.svg | Use-case diagram for membership. Member is associated with Purchase Membership, Renew Membership, Freeze Membership and Cancel Membership. The supporting actor Payment Gateway is associated with Purchase Membership and Renew Membership. | Membership area. Four separate goals, and a supporting actor outside the boundary.}}

{{svg: w05b-uc-equipment.svg | Use-case diagram for equipment and reporting. Equipment Coordinator is associated with Log an Equipment Issue and Update Equipment Status. Update Equipment Status extends Log an Equipment Issue when the coordinator confirms severity. Studio Manager is associated with Generate Utilization Report. | Equipment and reporting area. A second conditional extension, and a use case for the manager.}}

{{svg: w05b-uc-desk.svg | Use-case diagram for the front desk and instructors. Front-Desk Associate is associated with Check In at Front Desk. Instructor is associated with View Class Roster. Personal Trainer is a specialization of Instructor. | Front desk and floor. Actor generalization: a trainer can do everything an instructor can.}}

Two limits of this gallery are worth stating. The Assignment 3 model does not say which actor schedules a personal training session; the case packet says trainers book one-to-one sessions, so the diagram associates the Personal Trainer. And the Assignment 3 model lists no use case for the Instructor, so the diagram uses View Class Roster, which Lecture 5A traced to the requirement for a live instructor roster. Neither is a rule from the case; both are modelling choices you should state in your own report.

## Pulse Fitness worked example

Here is one pass through the five steps for the Pulse Fitness booking area, including the repair of a weak first draft.

**Step 1: describe the system.** The booking area of PBMS lets members reserve and cancel class seats and lets trainers schedule one-to-one sessions. Real waitlists are in scope because ClassSpot has none. Card processing is out of scope.

**Step 2: identify actors.** Member (classes) and Personal Trainer (one-to-one sessions) are primary. There is no supporting system in this area.

**Step 3: define goals.** Member: Book a Class, Cancel a Booking. Trainer: Schedule a Personal Training Session. That gives three goals in three ellipses.

**Step 4: create scenarios.** Book a Class has a main path (seat available, booking Confirmed) and a class-full path (booking Waitlisted, member told her position). Schedule a Personal Training Session has a main path and a trainer-conflict path. Reading the two main paths side by side, the first thing each does is the same: confirm that the member's membership is active. That repeated, required step becomes the use case Verify Active Membership, included by both. The class-full path exists only in one situation, so it becomes Join Waitlist, an extension of Book a Class at "class is full."

**Step 5: preconditions, triggers, postconditions.** For Book a Class, the precondition is a class session with a future start time. The trigger is the member choosing a session. The postcondition is a Booking that is either Confirmed or Waitlisted, matching the first two transitions of the Booking state machine.

A reviewer who saw the first draft would have found three problems, shown in the repair figure above. Check In at Front Desk had been included in Book a Class "because it comes next." That is sequence, and Check In is a separate goal of the Front-Desk Associate. Click the Book button was a step, not a goal. Join Waitlist was drawn as an include, which would put every booking on the waitlist. The corrected diagram, the booking gallery figure, has three goals, one include shared by two base use cases and one extend.

| Relationship | From, to | Test that justifies it |
|---|---|---|
| Include | Book a Class to Verify Active Membership | Required every time; Schedule a Personal Training Session needs it too |
| Include | Schedule a Personal Training Session to Verify Active Membership | Same shared, mandatory step |
| Extend | Join Waitlist to Book a Class at "class is full" | Only when the class is full; Book a Class is complete without it |

## Common mistakes

- Using include or extend to mean "happens after." Neither relationship is about order in time. Order belongs inside the use-case description; shared mandatory behavior is include and conditional behavior is extend.
- Drawing the arrows the wrong way round. Include points from the base to the included use case; extend points from the extending use case to the base. Say the sentence out loud ("Book a Class includes Verify Active Membership") and the direction follows.
- Choosing the wrong size. "Click the Book button" is a fragment, and "Manage Memberships" is a whole subsystem. Aim for one goal, one actor, one sitting, one valuable result.
- Treating actors as job titles, screens or internal parts. An actor is a role outside the system boundary; the database and the booking screen are inside, so they are not actors.
- Turning the diagram into a flowchart. A use-case diagram shows which goals exist and who has them, not the order of steps, decisions or data.

## Check yourself

{{check
q: Which statement correctly separates the two classification pairs from this lecture?
a: Structural and behavioral describe the same distinction as black-box and white-box
a: Structural versus behavioral asks what a model shows, and black-box versus white-box asks whether it shows the inside | correct
a: Structural models are always white-box, and behavioral models are always black-box
a: Only class diagrams can be classified as either structural or behavioral
why: These are two independent questions. A use-case diagram is behavioral and black-box, while a class diagram is structural and white-box, but a sequence diagram is behavioral and white-box, so the pairs cannot be merged.
}}

{{check
q: Pulse Fitness lets a front-desk associate and a trainer both call cancel() on different kinds of objects, and each responds differently. Which object-oriented idea is this?
a: Encapsulation
a: Inheritance
a: Polymorphism | correct
a: Abstraction
why: Polymorphism means one message gets a different, suitable response from each kind of object. A Booking frees a seat and a PersonalTrainingSession releases a trainer slot.
}}

{{check
q: Every renewal at Pulse Fitness must charge the plan fee through the payment gateway, and Purchase Membership needs the same step. How should Process Payment relate to Renew Membership?
a: Renew Membership includes Process Payment | correct
a: Process Payment extends Renew Membership
a: Process Payment generalizes Renew Membership
a: No relationship, because payment happens after renewal
why: The step is mandatory and shared, so it is an include, drawn from the base to the included use case. If some renewals were free, the payment would become conditional and an extend would fit better.
}}

{{check
q: A student draws Cancel a Booking as an extension of Book a Class because cancelling happens later. What is the best correction?
a: Reverse the arrow so it points from Book a Class to Cancel a Booking
a: Change extend to include
a: Remove the relationship, because cancelling is a separate goal and being later in time is not a relationship | correct
a: Merge the two into one use case called Manage Bookings
why: Include and extend describe shared mandatory or conditional behavior inside one flow, not order in time. Cancel a Booking has its own trigger and happens in another sitting, so both use cases simply connect to the Member.
}}

{{check
q: Which of these is a valid actor for the Pulse Fitness booking area?
a: The booking confirmation screen
a: The Booking table in the database
a: The Payment Gateway, if the system calls on it to take a payment | correct
a: The verify-membership step
why: An actor is a role outside the system boundary that interacts with the system. The screen and the table are inside the system, and a step is a use case, not an actor. The gateway is a supporting actor.
}}

## In-class activity

**Team size:** 3 students. **Duration:** 30 minutes.

**Scenario.** Pulse Fitness personal trainers each book one-to-one sessions with members, and want sessions that do not clash with class bookings. Your team models the personal training area of PBMS, including check-in for a personal training session at the front desk. You are the systems analyst and your teammates play the sponsor and the trainer when you need to ask questions.

**Steps**

1. (0 to 5 minutes) Write a three-sentence description of the personal training area, and list what is out of scope using the case packet.
2. (5 to 10 minutes) List the actors. Mark each as primary or supporting and give one sentence on why.
3. (10 to 15 minutes) Define each actor's goals as verb phrases. Run each through the size test: one actor, one sitting, one valuable result.
4. (15 to 22 minutes) Draw the use-case diagram with a system boundary. Include at least one include or one extend if your scenarios justify it. If they do not, write one sentence explaining why no relationship is needed.
5. (22 to 27 minutes) For two use cases, write the main flow in four to six steps plus one alternate flow, a trigger, a precondition and a postcondition. Keep the Booking states consistent with Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow where they appear.
6. (27 to 30 minutes) Swap diagrams with another team. Apply the delete test to every include and extend you were given, and check every arrow direction.

**Deliverable:** One diagram, two short descriptions and a written list of the swap-check findings, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Actors are roles outside the boundary; goals are sized correctly; every include and extend passes the delete test with the right arrow direction | 10 |
| Pulse Fitness fit | Boundary, actors and rules come from the case packet; scope exclusions are respected; the descriptions agree with the Booking states | 8 |
| Clarity | Consistent names, a readable layout, descriptions with trigger and conditions, and useful swap-check findings | 7 |

## Summary

A model is a simplified view built for one purpose, and analysts model the business so that developers understand it before they build. Two questions classify models: whether they show structure or behavior, and whether they show the system from outside or inside. UML is the standard notation, with a family of diagrams that give different views of one model, and the five business models are structure (class diagram), functions (use-case diagram), processes (activity diagram), object life cycle (state machine diagram) and information flows (sequence diagram). Object-oriented thinking adds four ideas: encapsulation protects an object's data behind its operations, abstraction exposes only what a user needs, inheritance lets a subclass reuse and extend a superclass, and polymorphism lets different objects answer the same message in their own way. A use-case diagram shows actors outside a system boundary, use cases inside it, and association lines between them. Include marks mandatory reusable behavior and extend marks conditional behavior; generalization shows specialization; none of the three means "happens next." The five-step method and the best practices guide the work.

## What's next

Lecture 6A, Structural modelling: objects, classes and class diagrams, turns from what the system does to what it knows. You will find candidate classes by reading the use-case descriptions you are writing for Assignment 3, give each class attributes and operations, and join classes with associations and multiplicity. Bring your use-case descriptions, because their nouns will become classes, and the OO ideas from today will turn from definitions into drawing rules.

## Sources & further reading

- Dennis, Wixom and Tegarden, *Systems Analysis and Design: An Object-Oriented Approach with UML* (DWT), the Week 5 reading, Ch. 3 and Ch. 4: see the course textbook for its treatment of use cases and the UML notation covered here, and confirm the exact terminology for relationships against your edition.
- Object Management Group, *Unified Modeling Language specification*: the standard that defines the diagram types and the notation for actors, use cases, include, extend and generalization.
- A published online tutorial on use-case modelling with worked diagrams, one of the examples the in-class slides draw on: useful for seeing the notation used on systems other than Pulse Fitness.
- Pulse Fitness Case Packet v1.0 and Assignment 3 (Use-Case Model): the actors, scope exclusions and the include and extend examples used throughout this lecture.
- Status note: where the packet is silent, such as which actor schedules a personal training session and whether a waitlist is offered or automatic, this page marks the choice as a modelling decision.
