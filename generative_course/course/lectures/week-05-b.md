---
week: 5
lecture: b
title: Business modelling and UML: object-oriented ideas and use-case diagrams
status: deck-based
minutes: 60
objectives: CO-4, CO-5, CO-6
---

## Overview

A model is a deliberately simplified picture of something real, drawn so that people can reason about it before they spend money building it. Systems analysts use models because requirements written as sentences are easy to misread, while a diagram forces everyone to commit to the same shapes. This lecture introduces the Unified Modeling Language (UML), the standard notation analysts use, and the five business models that UML diagrams express: structure, functions, processes, object life cycles and information flows. It then covers the object-oriented (OO) ideas that sit under most UML work and contrasts them with procedural and functional thinking. The second half teaches the use-case diagram, the first formal model you build for the Pulse Fitness Booking and Membership System (PBMS): actors, use cases, the system boundary, and the four relationships, including the include versus extend distinction that trips up most students. It ends with the five-step method for building a use-case model and the habits that keep one readable. Assignment 3 (the use-case model) and Lab 01 (a use-case model validator) both start this week.

## Why it matters

When a sponsor, an instructor and a developer all read the sentence "members can book classes", they picture three different systems. A diagram makes the disagreement visible while it is still cheap to fix. Use-case modelling is also where scope becomes concrete: every oval on the page is a promise, and every actor drawn outside the boundary is a dependency. A systems analyst who can draw a use-case diagram, defend each relationship on it, and explain in plain words why a boundary sits where it does can run a requirements review without drifting into arguments about screens. The same vocabulary carries into class, activity, sequence and state machine diagrams in the next weeks, so the habits built here repeat across the rest of the course.

## Learning objectives

- Explain what a model keeps and what it leaves out, and tell apart the structure versus behavior question from the black-box versus white-box question. (CO-6)
- Match a question about Pulse Fitness to the business model and UML diagram that answers it: class, use case, activity, state machine or sequence. (CO-6)
- Define encapsulation, abstraction, inheritance and polymorphism with Pulse Fitness classes, and contrast object-oriented, procedural and functional ways of organizing the same logic. (CO-5)
- Draw a use-case diagram with correctly typed actors, a system boundary and association, include, extend and generalization relationships, and justify each relationship choice. (CO-4)
- Apply the five-step method to produce the actors, goals, scenarios and conditions that Assignment 3 asks for. (CO-4)

## Key terms

- **Model**: A simplified representation of a real or planned system that keeps the details needed for a purpose and leaves the rest out.
- **Unified Modeling Language (UML)**: A standard visual notation, maintained by the Object Management Group (OMG), used to describe, build and record the parts of a software system as diagrams.
- **Structure and behavior**: Two kinds of model content. Structure shows what the system is made of; behavior shows what happens over time.
- **Black box and white box**: Two levels of visibility. A black-box view shows a system only from outside; a white-box view shows what is inside.
- **Object and class**: An object is one specific thing that bundles data and the operations on it; a class is the template that defines what all objects of one kind hold and do.
- **Encapsulation**: Bundling an object's data with the operations that act on it and protecting the data from direct outside change.
- **Abstraction**: Exposing what a user of an object needs and hiding how it is done.
- **Inheritance and polymorphism**: Inheritance lets a subclass reuse and extend what a superclass defines; polymorphism lets different classes answer the same message in their own way.
- **Actor**: A role outside the system, played by a person or another system, that interacts with it.
- **Use case**: A goal an actor can achieve with the system, delivered as a set of steps that ends in a result of value to that actor.
- **System boundary**: The box that separates what the system is responsible for (use cases inside) from what is outside it (actors).
- **Include and extend**: Include marks mandatory, reusable behavior of the base use case. Extend marks optional or conditional behavior added to the base use case at an extension point.

## Why we model

Modelling is not drawing for its own sake. A model is useful for four jobs: to **understand** a business that is too tangled to hold in your head, to **explain** it to people who do not share your vocabulary, to **predict** what a change would do before you make it, and to **communicate** agreed decisions to everyone who must build or test them. Pulse Fitness has four studios, three disconnected tools and about a dozen stakeholder groups. Nobody can keep all that in mind, and nobody should try.

### A model always leaves things out

Every model is a reduction of reality. A map of a city is useful precisely because it omits most of the city. The skill is in choosing what to emphasize and what to drop. A model of Pulse Fitness for a booking discussion shows members, classes and bookings and drops the paint colour of the studios. If you try to include everything, you build a copy of the real thing, and a copy is as hard to understand as the original. If you omit the wrong things, you build a system that solves a problem nobody had. That is why modelling is done with stakeholders and not around them: they know which details are essential.

### Structure versus behavior

Two questions run through every modelling effort.

- **Structure** asks what the system is made of and how the parts relate. Pulse Fitness has Members, Memberships, ClassSessions and Bookings, and a Member can hold many Bookings. A structural model is a snapshot of the pieces.
- **Behavior** asks what happens over time. A member books a class, the class fills, a spot opens, a waitlisted member is promoted. A behavioral model shows actions, order, messages and changes of state.

A third question is independent of those two: how much of the inside does the picture show? A **black-box** view treats the system as a closed box and describes only what crosses its edge. A **white-box** view opens the box.

> **Correction to a common labelling.** Some course notes pair these as "structural (white-box) versus behavioral (black-box)". That pairing is not accurate. Structure versus behavior is about which aspect of the system you describe. Black box versus white box is about how much you reveal. They are separate axes, and any combination exists. A use-case diagram is behavioral and black-box. A class diagram of the business's information is structural and can be drawn at either level. A sequence diagram that shows messages between a member and the system as a whole is black-box; one that shows messages among the system's internal parts is white-box.

## UML, views and the five business models

The **Unified Modeling Language** is a visual language for describing software systems "with words and pictures". It is standardized by the **Object Management Group (OMG)**, an international consortium that promotes open standards for object-oriented technology, so a diagram drawn by one analyst can be read by another anywhere. UML is a notation, not a method: it tells you how to draw, not what process to follow.

### Diagram families

UML 2 defines fourteen diagram types in two families. The figure shows the ones this course uses and the week each first appears.

{{svg: w05b-uml-families.svg | A tree with UML diagram at the top and two groups beneath it. Structure diagrams: class, object, component, package, deployment. Behavior diagrams: use case, activity, state machine, and the interaction diagrams sequence, communication and timing. The diagrams drawn in this course are shaded with their weeks. A note says black box versus white box is a different question from structure versus behavior. | The two UML families. Structure diagrams show what the system is made of; behavior diagrams show what happens over time. Black box versus white box cuts across both.}}

UML also lets you look at the same system from several **views**: a structure view, a behavior view and a deployment view that shows where software runs. Each diagram is one window onto the system. Compare this with a database design, which gives you only one view, of data. Which diagrams you draw depends on the phase. During analysis, diagrams stay at the business level and answer "what must the system do for the business?" During design the same diagrams gain technology detail and answer "how will we build it?" The same notation therefore appears in both phases at different levels of detail.

### One model, two views

Looking at the business from outside and from inside gives two views of one model.

{{svg: w05b-two-views.svg | Two panels. External view: a member and a payment gateway sit outside a closed box labeled PBMS and only messages cross the edge. Internal view: the box is open and shows booking, capacity rules, membership and equipment records and the front-desk console. | One model, two views. The external view is the black box that use-case diagrams take; the internal view opens the box.}}

- The **external view** is how a customer, a business partner or another system sees the business. The system itself stays a black box; you describe it only through what goes in and comes out. A use-case diagram is the main external view.
- The **internal view** looks inside: employees, tools, workflows and the information the business keeps. Behind the front desk are procedures, staff roles and IT systems, and the organization's structure matters.

An analyst moves between the two. Starting outside keeps you honest about what the business actually needs. Moving inside lets you decide how to deliver it.

### The five business models

Business analysts often ask five questions about an organization, and UML supplies one diagram type for each.

{{svg: w05b-five-models.svg | A table with five rows. Business structure uses the class diagram. Business functions use the use-case diagram. Business processes use the activity diagram. Object life cycle uses the state machine diagram. Information flows use the sequence diagram. The functions row is shaded as today's focus. | The five business models and the diagram that answers each, with a Pulse Fitness example for every row.}}

| Business model | Question it answers | UML diagram | Pulse Fitness example |
|---|---|---|---|
| Structure | What things does the business keep track of, and how are they related? | Class diagram (Week 6) | Member, ClassSession and Booking, with a Member holding zero or more Bookings |
| Functions | What does the system do for whom, seen from outside? | Use-case diagram (today) | A member books a class; an associate checks a member in |
| Processes | In what order does work happen, and who does each step? | Activity diagram (Week 7) | The path from choosing a class to being checked in |
| Object life cycle | Which states does one kind of object pass through, and what moves it? | State machine diagram (Week 7) | A Booking: Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow |
| Information flows | Which messages pass between parties, and in what order? | Sequence diagram (Week 7) | Messages among the member, the booking service and the payment gateway |

Only the first row is structure. The other four are behavior. The rest of the course takes the rows in turn, and a good analyst keeps them consistent: an operation on a Booking class, a step in the booking activity, a transition on the Booking state machine and a message in a sequence diagram should all describe the same behavior.

## Object-oriented thinking

Most UML models describe systems as collections of cooperating objects, so you need the vocabulary. An **object** is a self-contained thing that holds data (attributes) and the operations that work on that data. A **class** is the template: it says what attributes and operations every object of that kind has, while each object holds its own values. The class Booking says every booking has a status and can be confirmed or cancelled. This particular booking, for Maria in Tuesday's cycling class, is Confirmed. The benefits of thinking this way are reuse, the ability to grow, and a structure that mirrors the real business.

{{svg: w05b-oo-principles.svg | Left: a Booking class with private attributes and public operations confirm, waitlist, cancel and checkIn, labeled encapsulation and abstraction. Right: a StaffMember superclass with Instructor and PersonalTrainer subclasses joined by hollow-triangle generalization arrows, labeled inheritance, with the operation upcomingCommitments in all three classes labeled polymorphism. | Four OO principles on Pulse Fitness classes. Plus signs mark public members and minus signs mark private ones. upcomingCommitments is an illustrative operation.}}

### The four principles

- **Encapsulation.** Data and the operations that act on it live together, and outsiders may not change the data directly. In the Booking class, status is private. The only way to change it is through confirm, waitlist, cancel and checkIn, and those operations enforce the rules. Nobody can set a booking to CheckedIn without the system confirming the class has not started. The rules live in one place.
- **Abstraction.** A caller sees what an object offers and not how. The front-desk screen asks a booking to check in and never learns about capacity checks and date comparisons. Abstraction is what lets you change the how without disturbing everyone who uses the what. Encapsulation protects the data; abstraction simplifies the view.
- **Inheritance.** A subclass receives the attributes and operations of a superclass and adds its own. StaffMember holds staffId, name, contact information and employment type. Instructor and PersonalTrainer inherit all four and add certifications or an hourly rate. The test is a real is-a relationship: an instructor is a staff member. Two classes that merely share an attribute name are not a family.
- **Polymorphism.** Different classes answer the same message in their own ways. Ask any staff member for upcomingCommitments (an illustrative operation, not part of the canonical model). An instructor returns the classes they teach; a personal trainer returns their one-to-one sessions. The caller does not care which kind it holds.

The deck also names objects and classes themselves as part of the vocabulary, so the usual six-item list is these four plus objects and classes.

### Object-oriented, procedural and functional thinking

OO is one way to organize logic. Two others are worth recognizing because modern languages mix all three.

| | Procedural | Functional | Object-oriented |
|---|---|---|---|
| Main building block | Procedures (routines) run in sequence | Functions that take input and return output | Objects that own data and behavior |
| Where data lives | In shared variables passed around or global | In immutable values passed to functions | Inside objects, behind operations |
| Typical strength | Simple and direct for small, linear tasks | Predictable and easy to test, because the same input gives the same output | Mirrors real things, supports reuse and large systems |
| Typical cost | Shared data gets tangled as the program grows | Unfamiliar style; modelling things that change over time takes care | More up-front design; indirection to learn |
| Example languages | C, Pascal | Haskell, Clojure | Java, C++ |

Languages blur these lines: Python and JavaScript support all three, and most Java code now uses functional features. Judging a paradigm as "secure" or "insecure" misses the point. Each organizes the same work differently. Here is the same Pulse Fitness rule, cancel a booking and promote the first waitlisted member, in three styles. The code is illustrative pseudocode in a Python-like syntax.

```text
# Procedural: one routine reaches into shared data
def cancel_booking(booking_id, bookings, waitlists):
    bookings[booking_id]["status"] = "Cancelled"
    waiting = waitlists[bookings[booking_id]["session"]]
    if waiting:
        bookings[waiting.pop(0)]["status"] = "Confirmed"

# Object-oriented: objects own their rules
class Booking:
    def cancel(self):
        self._status = "Cancelled"
        self._session.spot_opened()          # the session decides who is next

# Functional: no change in place; return a new list of bookings
def cancel_and_promote(bookings, booking_id, session_id):
    cancelled = [b.with_status("Cancelled") if b.id == booking_id else b for b in bookings]
    waiting = [b for b in cancelled if b.session == session_id and b.status == "Waitlisted"]
    if not waiting:
        return cancelled
    first = min(waiting, key=lambda b: b.joined_at)
    return [b.with_status("Confirmed") if b.id == first.id else b for b in cancelled]
```

None of the three is wrong. The procedural version is shortest, and it trusts every caller to touch the status correctly. The object version puts the rule beside the data, so a new caller cannot forget it. The functional version is easy to test because it changes nothing outside itself. UML, and this course, lean on the object view because business entities with lifecycles map naturally to classes.

## Use-case diagrams

A **use-case diagram** is the first formal model of what a system does. It shows who uses the system and what they can achieve, and nothing about how.

A **use case** is a goal that an actor can reach by using the system. It names a set of actions that ends in an observable result of value to that actor or to another stakeholder. "Book a Class" qualifies: a member does it, it takes several steps, and it ends with a Confirmed booking the member cares about. "Click the Book button" does not: it is a step, and nobody's goal is a click.

A use-case diagram describes the system's functional behavior as a user sees it, and so it is a black-box view. It shows actors, use cases and the links between them. It does not describe procedures. The steps, branches and conditions of each use case go in a separate written description, which you build in the next section and which Assignment 3 Part B requires.

### Actors

An **actor** is a role outside the system that interacts with it. Three rules keep actors honest.

1. **Actors are roles, not individuals.** Maria is not an actor; Member is. One person can play several roles, such as an instructor who is also a member, and a role can be played by many people.
2. **Actors can be people or systems.** Pulse's Payment Gateway is an actor even though it is software. It sits outside PBMS and exchanges messages with it.
3. **Actors are outside the boundary.** If PBMS builds it, it is not an actor. The booking rules are part of PBMS; the gateway is not.

Actors come in two kinds. A **primary actor** starts the use case because it has a goal the system serves. A **supporting actor** (also called secondary) provides a service the system needs in order to finish. For Pulse Fitness:

| Actor | Kind | Why |
|---|---|---|
| Member | Primary | Books, cancels and manages their own membership |
| Front-Desk Associate | Primary | Checks members in |
| Instructor | Primary | Views the roster of the classes they teach |
| Personal Trainer | Primary | Schedules personal training sessions |
| Studio Manager | Primary | Requests the utilization report |
| Equipment Coordinator | Primary | Logs equipment issues and updates status |
| Payment Gateway | Supporting (external system) | Processes the charge when a membership is bought or renewed |

By convention primary actors sit on the left and supporting actors on the right, so a reader sees who wants something and who helps deliver it.

### The system boundary

The **system boundary** is a box with the system's name. Use cases go inside it and actors go outside. The boundary is a scope decision. The case packet says PBMS integrates with the payment gateway and does not replace it, so the gateway is drawn outside and "Process a Card Payment" is not a use case in this model. It also lists a loyalty program as out of scope, so no loyalty use case appears. Every oval you add is a commitment, and the boundary is where you say no.

### The four relationships

{{svg: w05b-include-extend.svg | Two panels. Include: Book a Class and Schedule a Personal Training Session each have a dashed arrow labeled include pointing to Verify Active Membership. Extend: Join Waitlist has a dashed arrow labeled extend pointing to Book a Class, with an extension point note reading class is full. | Include and extend side by side. Include is mandatory and reusable, and the arrow runs from the base to the included use case. Extend is optional and conditional, and the arrow runs from the extension to the base.}}

**Association** is the plain line between an actor and a use case. It says the actor takes part in that use case. It carries no direction of time or ownership and is the only link between actors and use cases.

**Include** links a base use case to a second use case that the base always needs. It marks **mandatory, reusable behavior of the base use case**, factored out so it can be reused. The base cannot finish without it, and typically more than one base needs it, so you draw it once and reuse it. The arrow is dashed, labeled «include», and runs from the base to the included use case. At Pulse Fitness, Book a Class includes Verify Active Membership, and so does Schedule a Personal Training Session. Every booking checks the membership, every time.

**Extend** connects an extending use case to a base use case. It marks **optional or conditional behavior added to the base at an extension point**. The base is complete without it, and the extension runs only when its condition holds. The arrow is dashed, labeled «extend», and runs from the extension to the base. Join Waitlist extends Book a Class at the extension point "class is full". Most bookings find a seat and never use it.

**Generalization** connects two elements of the same kind, one more general and one more specific. It is drawn as a solid line with a hollow triangle pointing at the general element. It applies to actors, where a specialized actor can do everything the general one can and more, and to use cases, where a specific use case is a variation of a general one.

### Telling include from extend

The arrow directions are opposite, and that is deliberate: the base reaches out to what it needs (include), while an extension reaches in to something it enriches (extend). A reliable test is to ask whether the base use case can reach its goal without the second use case.

| Question | Include | Extend |
|---|---|---|
| Can the base finish without it? | No | Yes |
| When does it run? | Every time | Only if a condition holds |
| Who depends on whom? | The base depends on the included use case | The extension depends on the base |
| Is it usually shared? | Yes, by several bases | Not necessarily |
| Arrow runs from | Base to included | Extension to base |
| Pulse Fitness example | Book a Class to Verify Active Membership | Join Waitlist to Book a Class |

Two uses of these arrows are wrong, however tempting. First, **neither relationship means "happens after"**. A member who books on Monday and checks in on Thursday has done two separate use cases linked by the Booking record, and that link is shown by the booking's life cycle, not by an arrow. Second, **neither is a way to chop a large use case into steps**. A step with no value to an actor belongs in the flow of the use case, not on the diagram.

Try the relationships yourself. The widget below gives ten Pulse Fitness candidates. Read the facts, draw the link, flip the arrow, and see the sentence the diagram would then say.

{{widget: include-extend | Choose include, extend or no relationship for ten Pulse Fitness candidate links, flip the arrow, and read what the diagram would then claim about the system.}}

### Pulse Fitness gallery

The canonical PBMS use-case diagram combines all of this.

{{svg: w05b-pulse-use-cases.svg | Use-case diagram of the Pulse Booking and Membership System inside a system boundary. Member is associated with membership and booking use cases, Payment Gateway with purchase and renew, Front-Desk Associate with check in, Instructor with view class roster, Personal Trainer with schedule a personal training session, Studio Manager with generate utilization report and Equipment Coordinator with log an equipment issue. Book a Class and Schedule a Personal Training Session include Verify Active Membership. Join Waitlist extends Book a Class and Update Equipment Status extends Log an Equipment Issue. Personal Trainer is a specialization of Instructor. | The PBMS use-case diagram: seven actors, fourteen use cases, two includes, two extends and one actor generalization.}}

Read it as a set of claims. Update Equipment Status extends Log an Equipment Issue because a minor report is only a note, and the coordinator changes the status only after confirming that the fault is serious. Personal Trainer is drawn as a specialization of Instructor, meaning a trainer can do whatever an instructor can do. The class model, by contrast, makes both Instructor and PersonalTrainer subclasses of StaffMember. Both pictures are defensible, but they are not the same claim, so a team should decide on purpose (a Staff Member parent actor is the other natural choice). The test is whether every personal trainer genuinely performs the instructor's use cases.

Generalization of use cases is the rarest relationship. Suppose Pulse later decides that checking in for a class and checking in for a personal training session differ enough to separate. They could become two specializations of a general Check In use case. The canonical model keeps one use case, because their flows are nearly the same.

## The five-step method and best practices

A use-case model is built in steps, and the steps double as the outline of Assignment 3.

{{svg: w05b-five-steps.svg | Five boxes in a row: describe the system, identify actors, define actor goals, create scenarios, pin down conditions. Each has a Pulse Fitness output beneath it. A note says steps one to three give the first diagram, steps four and five give the written descriptions, and the model is iterated. | The five-step method with a Pulse Fitness output at each step.}}

1. **Describe the system.** One short statement of purpose and a first line around what is in and out. For PBMS, the system manages membership, class booking, front-desk check-in, equipment tracking and reporting, and leaves payment processing to the gateway.
2. **Identify the actors.** Walk the stakeholder roster and ask who or what interacts directly with the system. Individuals and external systems both count. Separate primary from supporting.
3. **Define the actors' goals.** For each actor, ask what they want to achieve. Each goal that finishes in one sitting with a result of value is a candidate use case. Name it with a verb and an object: Book a Class, Log an Equipment Issue.
4. **Create scenarios.** For each use case, write the main success flow as numbered steps, then the alternates: what if the class is full, the membership has lapsed or the payment is declined? This is where you discover that two use cases share a step (include) or that one has a conditional add-on (extend).
5. **Identify preconditions, triggers and postconditions.** What must be true before the use case can start, what starts it, and what is true when it ends?

Steps one to three yield the first diagram. Steps four and five yield the written description that makes a use case testable. They are also where the relationship questions answer themselves, so draw the includes and extends after you have written flows, not before.

### Best practices

- **Name consistently.** Use one pattern for every use case (verb plus object) and the same actor names everywhere.
- **Keep the level of detail low.** Too much detail is confusing. A diagram is an overview, and steps belong in the description.
- **Check every association.** For each line, ask whether this actor really takes part in this use case. A diagram with a line from every actor to everything is saying nothing.
- **Show the boundary on purpose.** Decide what is inside the system and why, and leave a note for anything left out.
- **Focus on functions and interactions,** not screens or technology.
- **Understand the dynamics.** Know how work really flows before you draw: the use cases come from what people do, not from what the software menu says.
- **Iterate.** Use cases change as the system and understanding change. Version the diagram and keep it in step with the requirements.
- **Trace.** Every use case should answer to a requirement, and every functional requirement should land in a use case. Lecture 5A showed the matrix that checks this.

### From lecture to Assignment 3 and Lab 01

Assignment 3 asks for at least six actors, at least ten use cases across membership, booking, front desk, equipment and reporting, and at least two includes, two extends and one generalization if your model supports one. Each include or extend must model genuinely shared or conditional behavior and not mere sequencing. Five fully dressed descriptions follow, each with a specific alternate flow that branches from a numbered step. Part C traces three of your use cases to your Assignment 2 requirement identifiers. See the week overview for due dates.

Lab 01 teaches the same ideas from the other side: you write code that validates a use-case model. In the lab's simplified data model, an association always connects an actor to a use case, and include, extend and generalization always connect two use cases. The validator rejects duplicate names, unknown references and a use case related to itself, flags a cycle in the relationship graph, and reports **orphan** use cases, defined in the lab as use cases with no direct actor association. That definition is strict. In a real diagram, an included use case such as Verify Active Membership is reached through its base and has no actor of its own, and many teams would not call it an orphan. Follow the lab's definition for the autograder and note the difference in your write-up. The lab's sample data is test data, not the canonical Pulse model.

## Pulse Fitness worked example

Here is one pass through the five steps for the booking area of the Pulse Fitness PBMS, building the diagram and then testing two relationship decisions.

**Step 1: describe the system.** PBMS lets members book classes across four studios with real waitlists, and it leaves payment processing to the existing gateway. Everything about the gateway's internals is outside the boundary.

**Step 2: identify actors.** The member books and cancels. The front-desk associate checks members in. The instructor views the roster. The Payment Gateway is a supporting actor because it appears only in the membership purchase and renewal use cases, not in booking a class.

**Step 3: define goals.** From the member's side: Book a Class, Cancel a Booking, Join Waitlist. From the associate's: Check In at Front Desk. From the instructor's: View Class Roster. Each is a goal of one actor finished in one sitting.

**Step 4: create scenarios.** Write the Book a Class flow. The member selects a class session. The system verifies that the membership is active. The system checks the class's remaining capacity. The system creates a Confirmed booking. The system shows the confirmation. Two alternate flows appear. If the membership is not active, the booking is refused at step two. If the class is full, the member may join the waitlist.

**Step 5: conditions.** Precondition: the member is signed in. Trigger: the member selects a class session. Postcondition: a Confirmed or Waitlisted booking exists, or nothing has changed.

Now test the relationships. The membership check in step two happens on every booking, and Schedule a Personal Training Session needs the same check. It is mandatory and shared, so it becomes a use case, Verify Active Membership, included by both. The waitlist offer happens only when the class is full, and booking works without it, so Join Waitlist extends Book a Class at the extension point "class is full". Check In at Front Desk happens days later for a different actor, so it is neither included nor extended: it is a separate use case, and the connection between booking and check-in is the Booking's life cycle, which the state machine in Week 7 will show. Finally, apply the include test one more time: if you removed Verify Active Membership, Book a Class would be incomplete, so the include is correct. If you removed Join Waitlist, Book a Class would still work, so the extend is correct. The resulting overview is the gallery diagram above.

## Common mistakes

- Using include or extend to mean "happens after". A member books Monday and checks in Thursday: that is two use cases, not a relationship. Include and extend describe behavior inside a use case, not order across use cases.
- Drawing the arrow the wrong way round. Include points from the base to the included use case; extend points from the extension to the base. A reversed arrow says the opposite thing.
- Making a step a use case. "Choose a tier" or "Click Book" is a step in a flow with no value on its own. A use case ends in a result an actor cares about.
- Making an actor out of something inside the system, or out of one person. The booking rules are not an actor, and Maria is a Member.
- Linking everyone to everything, or leaving a use case with no actor and no relationship. Every use case should be reachable by an actor, directly or through a base, and every association should be defensible. Likewise, name the diagram family and its level separately: a use-case diagram is behavioral and black-box, not "structural".

## Check yourself

{{check
q: Which statement about the structure versus behavior distinction is accurate?
a: Structure diagrams are always white-box and behavior diagrams are always black-box
a: Structure versus behavior and black box versus white box are separate questions, so a behavioral diagram can be black-box and a structural one can be drawn at either level | correct
a: Behavior diagrams show what the system is made of
a: Only class diagrams can be drawn from outside the system
why: Structure asks what the system is made of and behavior asks what happens over time. Black box and white box ask how much of the inside is shown. A use-case diagram is behavioral and black-box; the labels do not map one to one.
}}

{{check
q: At Pulse Fitness, a class that is full leads some members to be offered a place on the waitlist. How should Join Waitlist relate to Book a Class?
a: Book a Class includes Join Waitlist
a: Join Waitlist includes Book a Class
a: No relationship, because the waitlist happens after booking
a: Join Waitlist extends Book a Class at the extension point class is full | correct
why: The waitlist is optional and conditional, and booking is complete without it, so it extends the base at an extension point. Include would claim every booking joins a waitlist.
}}

{{check
q: A team draws an include arrow from Book a Class to Check In at Front Desk because the member checks in after booking. What is wrong?
a: The arrow should point the other way
a: Nothing, since check-in always follows a booking
a: Include is for mandatory, reusable behavior of the base use case, not for things that merely happen later, so the two should be separate use cases | correct
a: It should be an extend because check-in is optional
why: Sequencing over days and between different actors is not what include means. The two are linked by the booking's life cycle, not by a use-case relationship.
}}

{{check
q: Pulse Fitness's Payment Gateway is drawn on the right outside the system boundary. Which description fits best?
a: A supporting actor, because it is an external system that provides a service the system needs | correct
a: A use case, because it processes payments
a: A primary actor, because it starts every booking
a: Part of PBMS, because members cannot join without it
why: Actors can be systems. The gateway sits outside PBMS and helps a use case finish, which makes it a supporting actor.
}}

{{check
q: Which pairing correctly describes polymorphism with Pulse Fitness classes?
a: The Booking status is private and changes only through confirm and cancel
a: Instructor inherits staffId and name from StaffMember
a: Two staff subclasses answer the same upcomingCommitments message with different results | correct
a: The front-desk screen only calls checkIn and never sees capacity checks
why: Polymorphism is the same message answered differently by different classes. The first option describes encapsulation, the second inheritance and the last abstraction.
}}

## In-class activity

**Team size:** 3 students. **Duration:** 30 minutes. Use the Pulse Fitness case packet and your Assignment 2 requirement identifiers.

**Scenario.** PBMS has reached the analysis phase. Your team will build a first use-case model for the equipment and front-desk areas and test it with the include and extend rules.

**Steps**

1. (0 to 5 minutes) Step one and two: write a one-sentence system description with a clear boundary, then list at least five actors from the stakeholder roster, marking each primary or supporting.
2. (5 to 12 minutes) Step three: for each actor write the goals they have with the system, named with a verb and an object. Choose at least six use cases covering booking, check-in and equipment.
3. (12 to 20 minutes) Step four: write the main flow, in numbered steps, of two of your use cases, and at least one alternate flow for each, branching from a numbered step. Mark any step that appears in both flows, and any step that happens only under a condition.
4. (20 to 27 minutes) Draw the diagram on paper. Add one include and one extend, and write the one-sentence test that justifies each (can the base finish without it? when does it run?). Label the extension point.
5. (27 to 30 minutes) Swap with another team. Find one relationship that means "happens after" or one step that is not a use case. Hand back the correction.

**Deliverable:** One use-case diagram with a system boundary, six or more use cases, five or more actors and one include and one extend, plus two flows with alternates and the two relationship justifications, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Actors are roles outside the boundary; relationships are typed and directed correctly and justified by the include and extend tests; flows have specific alternates | 10 |
| Pulse Fitness fit | Actors, goals and boundary come from the case packet; out-of-scope items such as payment processing stay outside | 8 |
| Clarity | The diagram is readable, names follow one pattern, and the peer review names one specific fix | 7 |

## Summary

Models earn their place by reducing reality to what matters for a purpose. Structure describes what a system is made of and behavior describes what happens over time, while black box versus white box asks how much of the inside is shown, so the two should never be conflated. UML supplies a diagram for each of five business models: class for structure, use case for functions, activity for processes, state machine for object life cycles and sequence for information flows. Object-oriented thinking rests on objects and classes with encapsulation, abstraction, inheritance and polymorphism, and it is one of three ways, with procedural and functional styles, to organize the same logic. A use-case diagram shows actors, primary and supporting, who are roles outside a system boundary, and the use cases they achieve. Association links an actor to a use case. Include marks mandatory, reusable behavior of the base use case, while extend marks optional or conditional behavior added at an extension point. Generalization links elements of the same kind. The five-step method gets you from a system description to scenarios with preconditions, triggers and postconditions, and the best practices keep the model readable, consistent and current.

## What's next

Lecture 6A, Structural modelling: objects, classes and class diagrams, takes the nouns hidden in your use-case descriptions and turns them into classes with attributes, operations, associations and multiplicity. The use-case descriptions you write for Assignment 3 are its raw material, so write them carefully. Lab 01, the use-case model validator, and Assignment 3 are due as shown in the week overview.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*: the chapters on use-case analysis, business process and functional modelling, and structural modelling. The weekly reading list names the chapters; the assignment and plan use different chapter numbers, so confirm the numbering in your edition.
- Object Management Group, *Unified Modeling Language (UML) specification*: the authoritative definition of the fourteen diagram types and of include, extend and generalization. Read the use-case section when you want the precise notation.
- Pulse Fitness Case Packet v1.0, Assignment 3 (Use-Case Model) and Lab 01 (Use-Case Model Validator): the canonical actors, use cases and tasks used throughout this lecture.
- Discussion prompt for this week: pick an everyday service, list two actors and three use cases, and say which actor is a system rather than a person.
