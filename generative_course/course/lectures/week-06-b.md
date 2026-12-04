---
week: 6
lecture: b
title: Class diagram practice: CRC cards, aggregation, generalization and common mistakes
status: gap-filled
minutes: 60
objectives: CO-5, CO-4
---

## Overview

Lecture 6A taught you what a class diagram is made of: classes with attributes and operations, associations, and multiplicity. This lecture is about doing the work well. You will run a Class, Responsibility, Collaborator (CRC) card session, which is a low-tech way to discover classes by acting out a scenario. You will learn when a relationship deserves a diamond (aggregation or composition) and when it deserves a triangle (generalization), and how to put each symbol on the correct end of the line. Then you will practice the skill that separates a diagram that merely looks right from one that is right: finding defects such as backwards multiplicity, two associations that contradict each other, and generalization used where the real relationship is "has a". We compare a class diagram with a database diagram, because the two are easy to confuse and have different jobs. We finish by checking a class diagram against the use cases it is supposed to serve. Everything runs on the Pulse Fitness Booking and Membership System (PBMS) and prepares you for Lab 02 and Assignment 4.

## Why it matters

A class diagram is the one analysis model that developers, database designers and testers all read, so its mistakes travel a long way. A backwards multiplicity becomes a database column in the wrong table. A false "is-a" becomes an inheritance hierarchy that fights every later change. A missing class becomes a field that nobody can query. Analysts who review each other's diagrams find these problems in minutes when the diagram is still a drawing, and in weeks when it has become code and data. At Pulse Fitness, where booking, membership and equipment all hang off the same few classes, one wrong multiplicity between Booking and ClassSession would let the system store a booking that belongs to two classes at once. Learning a repeatable review routine, and learning to trace every class back to a use case, is the habit that makes your models trustworthy.

## Learning objectives

- Run a CRC walkthrough for a Pulse Fitness scenario and turn the resulting cards into classes, attributes, operations and associations. (CO-5)
- Choose between plain association, aggregation and composition by applying a lifetime test, and draw the diamond at the whole's end with a justified multiplicity. (CO-5)
- Decide whether generalization is justified using the is-a test and substitutability, and draw the triangle at the superclass. (CO-5)
- Find and repair the seven common class diagram defects, including backwards and contradictory multiplicity, in a flawed diagram. (CO-5)
- Explain how a class diagram differs from a database (entity-relationship) diagram, and check a class diagram against use case descriptions in both directions. (CO-4)

## Key terms

- **CRC card**: An index card with a class name, its responsibilities and its collaborators, used to discover and test classes by role play.
- **Responsibility**: Something a class knows (it becomes attributes) or does (it becomes operations) on behalf of the system.
- **Collaborator**: Another class that a class must ask for help to complete one of its responsibilities; each collaborator pair is a candidate association.
- **Aggregation**: A whole-part association, drawn with a hollow diamond at the whole's end, in which a part can exist independently of the whole.
- **Composition**: A stronger whole-part association, drawn with a filled diamond at the whole's end, in which each part belongs to one whole and does not outlive it.
- **Generalization**: A relationship between a more general superclass and a more specific subclass, drawn with a hollow triangle at the superclass end.
- **Is-a test**: The check that every instance of the subclass is also, in every way that matters, an instance of the superclass and can be used wherever the superclass is expected.
- **Association class**: A class that holds attributes belonging to a link between two other classes, drawn attached to the association by a dashed line.
- **Derived attribute**: A value that can be computed from other model data, shown with a leading slash such as `/bookedCount`.
- **Entity-relationship diagram (ERD)**: A data model of tables or entities, their columns and keys, and the relationships between them, with no behavior.
- **Foreign key**: A column in one table that stores the primary key of a row in another table, used to implement a relationship in a database.
- **Coverage check**: A review that compares a class diagram with the use cases, looking for use case steps with no supporting class and classes that no use case needs.

## CRC cards and the walkthrough

Lecture 6A showed three ways to find candidate classes: underline the nouns in the use case text, brainstorm, and reuse patterns. CRC cards are a fourth way, and the one that tests a candidate class instead of merely naming it. Ward Cunningham and Kent Beck proposed them in 1989 as a teaching tool, and they remain popular because they cost one pack of index cards.

### What goes on a card

A CRC card has three parts:

- **Class**: the name of one thing in the problem domain, such as Booking.
- **Responsibilities**: what the class knows and what it does. Phrase each as a short verb phrase: "know its status", "confirm itself", "say whether a seat is free".
- **Collaborators**: the other classes it must ask for help to meet those responsibilities. The Booking card lists ClassSession because only a ClassSession knows whether a seat is free.

The fuller card in DWT adds a description, the associated use cases and, on the back, the attributes and relationships. For classroom work the three parts above are enough.

Responsibilities are where the diagram's content comes from. A responsibility to know something becomes an attribute (or an association to the class that knows it). A responsibility to do something becomes an operation. A collaborator becomes a candidate association. The figure shows the conversion for two Pulse Fitness cards.

{{svg: w06b-crc-to-class.svg | Two CRC cards for Booking and ClassSession with responsibilities and collaborators listed, a dashed collaboration link between them, and below them a class diagram fragment in which Booking and ClassSession are joined by one association with zero or more at the Booking end and one at the ClassSession end | Collaborators on the cards become associations on the diagram; responsibilities become attributes (know) and operations (do).}}

### Running a walkthrough

A walkthrough turns a use case into a short play. Use a team of three to six people and one card per class.

1. **Pick one scenario**, usually one path through one use case. "A member books a spot in a full cycling class and goes on the waitlist" is a good size. A whole use case model is too big for one session.
2. **Seed the cards** with the candidate classes you already have (from textual analysis or brainstorming). Hand each card to a different person, who now speaks for that class.
3. **Read the scenario one step at a time.** When a step needs something done, say it aloud as a request: "Booking, are there seats left?"
4. **The holder answers or delegates.** If the card has a responsibility that covers the request, the holder says so. If not, the group decides whether to add the responsibility to this card, create a new class to hold it, or pass the request to a collaborator. Write the change on the card, and add the collaborator to the card that makes the request.
5. **Pass a token** (a pen or a coin) along each request so everyone can see the path the work takes.
6. **Review the stack** when the scenario ends. Look for three signals: a card with only one responsibility and no collaborators, which is probably an attribute of something else; a card with a long list of unrelated responsibilities, which is probably two classes; and a card that no request ever reached, which may be unnecessary.

Working this way surfaces missing classes quickly. Asked "who knows when the trainer and the member are meeting?", a team that has only Member, ClassSession and Booking has no honest answer. That silence is the discovery: the team needs a class for the personal training session itself. This is how the self-discovered class in Assignment 4, Part A is meant to be found.

### What a good card looks like

Keep responsibilities at the domain level: "confirm itself" rather than "set status field". Aim for roughly three to five responsibilities per card. Fewer suggests the class is thin; many more suggests it is doing several jobs. The rule that makes the distribution healthy is that each class should have one reason to change. A ClassSession that knows its time and capacity is cohesive; a ClassSession that also formats the email confirmation is not. Booking should not know how Studio schedules a class, and Studio should not know how a Booking is cancelled. If two cards keep asking each other for everything, they may be one class.

## Aggregation and composition

Plain association says "these two classes are related". Sometimes the relationship has a sharper meaning: one object is a **part** and the other is the **whole** that it belongs to. UML offers two diamonds for this. Both go at the end of the line next to the **whole**. That is the single most important placement rule in this section, because it is the one students get backwards.

- **Aggregation** uses a **hollow** diamond. The part can exist without the whole and could belong to a different whole later.
- **Composition** uses a **filled** diamond. The part belongs to exactly one whole at a time and its life depends on that whole: if the whole is deleted, so are its parts.

{{svg: w06b-whole-part-is-a.svg | Three panels side by side. Aggregation shows Studio with a hollow diamond linked to Equipment. Composition shows Equipment with a filled diamond linked to MaintenanceRecord. Generalization shows Instructor and PersonalTrainer with hollow triangles pointing at StaffMember | The three structural symbols that students confuse. Diamonds go at the whole's end, the triangle goes at the superclass end, and each has a one-line test beneath it.}}

### The lifetime test

Do not choose by feel. Ask three questions about the part:

1. **Does it have a life of its own?** If the part still means something when the whole is gone, lean toward aggregation or plain association.
2. **Can it be shared or moved?** If the part can move to a different whole, it is not a composition. A composition's part belongs to one whole at a time.
3. **Should it be deleted with the whole?** If the model's rule says yes, composition fits.

Run the test on two Pulse Fitness pairs.

**Studio and Equipment.** A studio holds roughly 35 major equipment items (a case packet figure). Suppose, as an assumption for this exercise, that Pulse can move a treadmill from one studio to another when a studio is refitted, or sell it. Then the equipment item has a life that is independent of any one studio and can change wholes. That is aggregation: hollow diamond at Studio, multiplicity 1 at the Studio end and 0..* at the Equipment end. This is the choice in the Assignment 4 solution key, and it carries a justification based on lifecycle dependence, which is what Part B3 grades.

**Equipment and MaintenanceRecord.** A maintenance record (reported on this date, resolved on that date) is meaningless without the machine it describes, and belongs to exactly one machine. That reads like composition. Yet the canonical Pulse model uses a plain association here, and you should understand why. The lifetime test is about the model's rule, not the database's physical behavior. Pulse wants to keep an audit trail: when a bike is retired, the repair history should remain available. If records survive the equipment's retirement, then "deleted with the whole" is false, and composition overclaims. Both choices are defensible if you state the reason. What is not defensible is picking a diamond with no reason at all.

### The multiplicity at the whole's end

In a composition, the whole's end is **1** (or **0..1**, if the part can be briefly unattached). It is never many, because a part belongs to one whole at a time. In an aggregation you will normally also see **1** at the whole's end in this course. UML technically allows a part to be shared between several wholes in an aggregation, but a many-valued whole is nearly always a sign that the line was drawn backwards or that the relationship is really a plain association. Lab 02 encodes that review rule in code: its checker flags any aggregation or composition whose whole end is many-valued.

### When to use neither

Whole-part is a strong claim. A Booking is not a "part" of a Member, even though a member has bookings. A Member is not a part of a ClassSession. Most associations in a domain model are plain associations, and UML itself says little about what aggregation means beyond "whole-part". Many experienced modelers draw only composition. In this course, use the diamond when you can state in one sentence which end is the whole and what happens to the parts if the whole disappears. Assignment 4, Part B3 asks for exactly that sentence.

## Generalization

Generalization factors out what several classes share. The common parts move to a **superclass**, and each **subclass** inherits them and adds its own. The notation is a solid line with a **hollow triangle at the superclass end**. A way to remember the direction: the arrow points from the specific to the general, "Instructor is a kind of StaffMember".

### The is-a test

Say the sentence out loud: "An Instructor is a StaffMember." That passes. "A MaintenanceRecord is an Equipment" does not, and "an Equipment is a MaintenanceRecord" does not either, so generalization is wrong in both directions. Say the sentence in both directions before drawing the triangle.

The sentence is necessary but not sufficient. The stronger test is **substitutability**: wherever the system expects a StaffMember, an Instructor or a PersonalTrainer must be usable without surprise. A StaffMember has a name, contact information and an employment type, and every instructor and every trainer really has those. If instead the superclass held an attribute that some subclass cannot meaningfully have, the hierarchy is wrong.

A third check applies to the reason for the hierarchy. Sharing an attribute name is not enough. Equipment and Studio both have a `name`, but nobody wants a superclass called NamedThing. Assignment 4, Part B4 gives only partial credit for "they have a similar attribute".

### What the Pulse hierarchy looks like

In the canonical Pulse model, Instructor and PersonalTrainer generalize StaffMember. The superclass holds `staffId`, `name`, contact information and `employmentType`. Instructor adds `certifications` and `teachClass()`. PersonalTrainer adds `hourlyRate` and `bookSession()`. Each subclass has attributes and operations the other lacks, which is the reason to keep them as separate classes rather than one StaffMember with a "kind" field.

Two cautions keep generalization honest:

- **Roles that change are a poor fit.** If one person can be an instructor this term and a personal trainer next term, or both at once, a hierarchy that makes each person exactly one subclass for life is a trap. A model for that situation would give the person a StaffMember object and attach role objects to it. Check with stakeholders whether the case allows overlap before you commit.
- **Do not generalize for convenience.** A hierarchy deeper than two or three levels in a domain model is usually a sign that the analyst is organizing words rather than things.

Generalization applies to use cases and actors too, and these are separate models. The use case model in Assignment 3 may show an actor hierarchy, and the class diagram shows a class hierarchy. They should agree. We return to that when we check the diagram against the use cases.

## A catalogue of class diagram defects

Seven defects account for most of what goes wrong in student and professional class diagrams alike. Learn them as a checklist you run before you submit.

| # | Defect | How to spot it | Repair |
|---|---|---|---|
| 1 | Contradictory duplicate associations | Two lines join the same two classes and say different things | Keep the one true association; keep two only if they mean different things and carry different role names |
| 2 | Backwards multiplicity | Read each end aloud and it states the opposite of the business rule | Put each number beside the class it counts |
| 3 | Generalization used for has-a | The is-a sentence sounds wrong in either direction | Replace the triangle with an association, aggregation or composition |
| 4 | Diamond on the wrong end | The part appears to own the whole | Move the diamond to the whole's end |
| 5 | Attribute that is really a class | A string stores something with its own data or relationships | Promote it to a class and draw an association |
| 6 | Missing association class | A fact about a link is stuck on one of the two classes | Add a class (or association class) for the link |
| 7 | Redundant derived attribute | A stored value can be computed from other data | Delete it, or mark it with a leading slash |

### Defects 1 and 2: multiplicity

Multiplicity counts the objects **at the end where you read it**, for **one** object at the other end. For the line between ClassSession and Booking, "0..*" beside Booking and "1" beside ClassSession says: one ClassSession goes with zero or more Bookings, and one Booking goes with exactly one ClassSession. Swap the numbers and the diagram says that one booking belongs to many class sessions. You would have to double-book a member into several classes with one reservation, which is not what the business means by a booking.

Defect 1 is a close cousin. An author draws the correct association, then adds a second line later with the numbers reversed. Now the diagram disagrees with itself, and a reader cannot tell which to trust. Assignment 4 penalizes any contradictory multiplicity pair by a flat 5 points, regardless of anything else. There is one legitimate case for two lines between the same pair: they mean different things and carry role names. For example, a class could have a "regular instructor" and a "substitute instructor", each a separate association between ClassSession and Instructor with its own multiplicity.

{{svg: w06b-before-after.svg | Two rows of before and after fragments. Row one: Booking and ClassSession joined by two contradictory associations on the left, and a single correct association with one at the ClassSession end and zero or more at the Booking end on the right. Row two: Equipment and MaintenanceRecord joined by a generalization triangle on the left, and a plain association with one at the Equipment end and zero or more at the MaintenanceRecord end on the right | Two defects from the Pulse model before and after repair. The note on the right says a filled diamond at Equipment is a defensible alternative.}}

### Defects 3 and 4: the wrong symbol

Row two of the figure shows defect 3. The triangle claims Equipment is a kind of MaintenanceRecord, and the reverse is false too. The real relationship is that an equipment item has maintenance records, so the repair is an association, with composition as a defensible stronger reading. Defect 4 is the mirror problem inside whole-part. A hollow diamond at the Equipment end of the Studio line says that Equipment is the whole and that a Studio is one of its parts. A treadmill is not made of studios. The diamond goes at Studio.

### Defects 5 and 6: a class hiding as an attribute or a link

Suppose ClassSession stores `instructor : String`. That works until someone has to correct a spelling in every session that person teaches, or asks "which classes does this person teach?", or wants the instructor's certifications. An instructor has data and behavior of their own and teaches many sessions, so Instructor is a class and the association is Instructor 1 to 0..* ClassSession. The rule of thumb: if a thing has its own attributes or its own relationships, it is a class. If it is a simple fact about one thing with no life of its own (a postal code on an address, a start time on a session), it is an attribute.

Defect 6 is subtler. Suppose Member and PersonalTrainer are linked many-to-many, and the session time is stored as `nextPtTime` on Member. A member with two trainers, or two sessions on the books, has nowhere to put the second time. The time belongs to the pair, so the pair needs a home. Make the link a class. In Pulse's model, that class is PersonalTrainingSession, with a scheduled time and a status, and a trainer and a member connected to it by two ordinary associations. UML also has a dashed **association class** that hangs on the line itself. Use it when the link carries attributes but needs no relationships of its own. Promote to a full class when the link has its own behavior, status or relationships, as a personal training session does.

### Defect 7: the attribute you can compute

If ClassSession stores `bookedCount`, then every cancellation, and every promotion from the waitlist, must also update that counter. Forget once and the stored count disagrees with the actual bookings. A value that can be derived from other model data should not be a stored attribute. If it helps readers to see it, mark it as derived with a leading slash, `/bookedCount`, and let `checkCapacity()` compute it from the session's Confirmed bookings. In a database design later you may choose to store a count for speed, but that is a deliberate design decision with a cost, and it does not belong in the analysis model.

Now practice. The widget below shows a Pulse Fitness excerpt with all seven defects planted. Select each numbered marker, read the explanation, and apply the fix or flip the whole diagram between the flawed and the corrected version.

{{widget: class-fixer | Inspect seven planted defects in a flawed Pulse Fitness class diagram, read why each matters, and toggle each fix or the whole diagram between the original and the corrected version.}}

## Class diagram versus database diagram

Students often ask why the same facts are drawn twice, once as a class diagram in analysis and again as a database diagram in design. The two diagrams answer different questions and are read by different people.

A **class diagram** models the business domain's objects: what they know, what they can do, and how they relate. It is technology-neutral, shows operations and visibility, and supports generalization and composition. An **entity-relationship diagram (ERD)** models stored data: tables (entities), their columns with data types, primary and foreign keys, and relationships implemented as keys. It has no operations at all.

{{svg: w06b-class-vs-erd.svg | Left panel: a UML class diagram of ClassSession and Booking with visibility markers, typed attributes, operations, and a one to zero-or-more association. Right panel: an ERD of the same facts as two tables named CLASS_SESSION and BOOKING with primary and foreign keys, column types, and a crow's foot at the Booking end | The same Pulse Fitness facts drawn for two audiences. The class diagram carries behavior; the ERD carries keys and column types.}}

| Question | Class diagram | ERD |
|---|---|---|
| What is drawn? | Classes with attributes and operations | Tables with columns and keys |
| Behavior shown? | Yes: operations, visibility | No |
| Keys shown? | No: object identity is implied | Yes: primary and foreign keys |
| Data types | Domain types such as String and DateTime | Database column types such as VARCHAR and TIMESTAMP |
| Generalization | Drawn directly | No direct form; mapped by a strategy |
| Many-to-many | Two 0..* ends, optionally an association class | Needs a separate join (associative) table |
| Derived values | May be shown with a slash | Stored columns only |
| Audience | Analysts, developers, testers | Database designers, administrators |

### What carries over and what does not

Much carries over. Each class tends to become a table, each attribute a column, and each one-to-many association a **foreign key** column on the "many" side: Booking gets a `session_id` column that stores the ClassSession's key. A many-to-many link becomes a third table (an association class becomes the same thing for a good reason, because the link's own attributes need a table to live in). The Pulse PersonalTrainingSession class turns into a table with a foreign key to Member and another to PersonalTrainer.

Other things do not carry over directly. Operations disappear, because a database table has none. Generalization needs a decision: one table for the whole hierarchy with a type column, a table per class, or a table per concrete class, each with trade-offs that the data layer design lectures cover later in the course. And foreign keys never appear in the class diagram. Do not put `sessionId` inside Booking to show the link to ClassSession. The association line already says it, and a stray key attribute duplicates the relationship and invites contradictions. The reverse mistake is to put behavior into an ERD. Keep each model to its own job.

## Checking a class diagram against the use cases

A class diagram can be internally consistent and still wrong for the project. The coverage check compares it with the use case descriptions from Assignment 3, in two directions.

### Forward: does every use case step have somewhere to live?

Take a use case description and walk its main flow and alternate flows, one step at a time. For each step, name the class that holds the data, the class that performs the action, and the association that links them. If a step has no home, the diagram is missing something.

Consider the Check In at Front Desk use case. Its precondition says the member has a Confirmed booking for a class session happening today, and step 2 verifies "the class has not yet started". Booking needs a status that includes Confirmed and CheckedIn, and a path from Booking to ClassSession to find its start time. The diagram has both. Alternate flow 2b says check-in is blocked if the membership is frozen or cancelled. That means the check-in logic must reach a Membership's status from a Booking, through Member. The path exists (Booking to Member to Membership), so this passes. Now take the Elite tier's priority waitlist from the case packet. Promoting "the next member in line" needs an order (Booking's `createdAt` can supply first come, first served) and the member's tier (Membership's `tier`, reached through Member). Both are present, with one open question: when a member has several Membership objects over time, how does the system know which is current? The `status` attribute answers it. This is the kind of reasoning that makes a diagram trustworthy.

### Backward: does every class and attribute earn its place?

Go the other way. For each class, name at least one use case or requirement that needs it. An orphan class, one that no use case touches, is either speculation or a sign that a use case is missing. A coverage matrix makes this concrete. The excerpt below shows eight of the eleven classes. Mark each cell **C** if the use case creates objects of that class, **R** if it reads them and **U** if it updates them.

| Class | Book a Class | Check In at Front Desk | Log an Equipment Issue | Schedule a Personal Training Session |
|---|---|---|---|---|
| Member | R | R | | R |
| Membership | R | R | | R |
| ClassSession | R | R | | |
| Booking | C | U | | |
| Equipment | | | R, U | |
| MaintenanceRecord | | | C | |
| PersonalTrainer | | | | R |
| PersonalTrainingSession | | | | C |

Read down the columns for forward coverage and across the rows for backward coverage. An empty row is an orphan to investigate; a column that touches few classes may signal a use case that is too thin, or a class that was left out. In the matrix, the last column would have nothing to create if PersonalTrainingSession were missing. That is the same discovery the CRC walkthrough made earlier, found from the other side.

### A cross-model check: actors against classes

Check generalization across models. The Assignment 3 key shows the actor Personal Trainer generalizing from Instructor, while the Assignment 4 class model makes Instructor and PersonalTrainer siblings under StaffMember. A careful analyst notices that the two views disagree and asks the stakeholders which one is true. If a trainer is not an instructor, the siblings view is right and the actor hierarchy should change. This is exactly the kind of "a gap or inconsistency in your use-case model" that Assignment 4, Part C2 asks you to report.

A related question: the use cases name an Equipment Coordinator as an actor, yet no class in the model represents that person. Actors are not automatically classes, so this is not an error. It becomes one only if the system must record who did something, for example who logged a maintenance record. Then StaffMember needs a way to carry that role. Raise the question and note the decision either way.

## Pulse Fitness worked example

This example walks one use case from CRC walkthrough to a checked class model fragment. It is the path Assignment 4 expects for the "self-discovered class" in Part A. The use case is Schedule a Personal Training Session. The flow below is an illustrative one written for this lecture, not a copy of any student's use case:

1. A member asks to book a one-to-one session with a personal trainer.
2. The system confirms that the member has an active Membership.
3. The member chooses a trainer and a date and time.
4. The system checks that the trainer is free at that time.
5. The system records the session, and both the member and the trainer are notified.

**Step 1: seed the cards.** The team starts with the known classes: Member, Membership, PersonalTrainer, ClassSession, Booking. They give a card to each person and read the scenario aloud.

**Step 2: walk the scenario.** At step 2 the Member card asks the Membership card for its status. Fine. At step 3 the member picks a trainer and a time. Who holds the time? The team tries ClassSession: but a one-to-one session is not a group class, and it has no capacity and no instructor. They try Booking: a Booking points at a ClassSession. They try Member, and `nextPtTime` is the single-value trap from defect 6. Nobody can answer. A new card is created: **PersonalTrainingSession**, with the responsibilities "know its scheduled time", "know its trainer and member" and "confirm or cancel itself", and collaborators Member and PersonalTrainer. At step 4 PersonalTrainer asks PersonalTrainingSession for its existing times. Lecture 6A found this same class by textual analysis of the use case text, so reaching it again by role play is a useful cross-check: two different techniques agree.

**Step 3: draw the relationships.**

| Class A | Mult. A | Mult. B | Class B | Reads as |
|---|---|---|---|---|
| Member | 1 | 0..* | PersonalTrainingSession | One member has zero or more sessions; each session has exactly one member |
| PersonalTrainer | 1 | 0..* | PersonalTrainingSession | One trainer has zero or more sessions; each session has exactly one trainer |

**Step 4: test the symbols.** Is PersonalTrainingSession a part of Member? No. A session involves a member but is also tied to a trainer, and a trainer's record of the session does not vanish if the member's does. Plain association. Is PersonalTrainer a kind of StaffMember? Yes, and it adds `hourlyRate` and `bookSession()`, so the generalization from the canonical model stands.

**Step 5: run the defect checklist.** Both multiplicities read correctly from both ends (defect 2 passes). Only one association joins each pair (defect 1). The `scheduledTime` is an attribute of the link class, not a field stuck on Member (defect 6 passes). No stored count appears (defect 7).

**Step 6: coverage check.** Step 2 of the flow reaches Membership through Member. Step 4 asks the trainer's sessions for conflicts. Step 5 creates a PersonalTrainingSession. Every step has a home, and PersonalTrainingSession has a use case that needs it, so it earns its place. The result sits inside the full canonical model, which has eleven classes and nine associations.

{{svg: w06b-pulse-class-model.svg | Class diagram of eleven Pulse Fitness classes: Membership, Member, PersonalTrainingSession, Booking, PersonalTrainer, Studio, ClassSession, StaffMember, Equipment, MaintenanceRecord and Instructor, with associations carrying one and zero-or-more multiplicities, a hollow diamond from Studio to Equipment, and generalization triangles from Instructor and PersonalTrainer to StaffMember | The canonical Pulse Fitness class model that the labs, Assignment 4 and the data layer lectures reuse. Read each multiplicity as the number of objects at that end for one object at the other end.}}

## Common mistakes

- Putting the multiplicity numbers on the wrong ends, or leaving a second, reversed association on the diagram. Read every line aloud from both ends before you finish.
- Using generalization because two classes share an attribute name, or using it when the real relationship is "has a". Say the is-a sentence in both directions and test substitutability.
- Drawing a diamond at the part's end, or choosing aggregation or composition with no justification. The diamond goes at the whole, and you must be able to say what happens to the parts when the whole goes.
- Leaving classes hidden as attributes (such as `instructor : String`) or as facts stuck on one of two classes, and storing values that can be computed, such as a booking counter.
- Treating the class diagram as a database diagram: adding foreign key attributes, or skipping the check against the use cases, so classes exist that no use case needs and use case steps have nowhere to live.

## Check yourself

{{check
q: A treadmill can be moved from one Pulse Fitness studio to another or sold, and its record lives on. Which relationship between Studio and Equipment fits best?
a: Composition, with a filled diamond at Equipment
a: Generalization, with a triangle at Studio
a: Aggregation, with a hollow diamond at Studio | correct
a: Plain association with no diamond, because ownership never matters
why: The equipment has a life of its own and can change wholes, so aggregation fits, and the diamond always sits at the whole's end, which is Studio.
}}

{{check
q: A student draws a hollow triangle from MaintenanceRecord to Equipment and labels it "Equipment has records". What is the problem?
a: Generalization claims an is-a relationship, but a record is not a kind of equipment; the relationship is has-a | correct
a: The triangle should be filled
a: The multiplicity is missing, and nothing else is wrong
a: Generalization is only allowed between three or more classes
why: The triangle says is-a, and neither a record is a machine nor a machine is a record. The relationship is has-a, so an association (or composition) is correct.
}}

{{check
q: ClassSession stores `bookedCount : Integer`, updated by hand whenever a booking changes. What is the best repair?
a: Make the attribute public so any class can update it
a: Rename it `count` so it is shorter
a: Move it to Booking so each booking stores the class total
a: Remove it, or mark it as derived with a leading slash, and compute it from the session's Confirmed bookings | correct
why: A value that can be computed from other model data is redundant and can fall out of step with the real bookings, so analysis models derive it instead of storing it.
}}

{{check
q: Which statement correctly contrasts a class diagram with a database diagram of the same Booking and ClassSession facts?
a: The class diagram shows foreign keys and the database diagram shows operations
a: The class diagram can show operations and generalization, while the database diagram shows keys and column types | correct
a: Both diagrams show exactly the same information in different shapes
a: The database diagram is drawn first because it is closer to the business
why: A class diagram carries behavior and domain structure, and an ERD carries tables, keys and types. Keys do not belong in the class diagram, and operations do not belong in the ERD.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** PBMS analysis is under way. Your team will take the Cancel a Booking use case (a member cancels a Confirmed booking before class, and the system promotes the first Waitlisted member) through a walkthrough, draw the structural fragment in table form, and audit another team's draft. Use the Pulse Fitness case packet and the use case descriptions you wrote for Assignment 3 for facts.

**Steps**

1. (0 to 7 minutes) Make four CRC cards: Member, Booking, ClassSession and one class of your choice (for example Membership). Assign each card to a person. Read the Cancel a Booking flow aloud step by step, passing a token as each request moves. Write down any responsibility or collaborator that was missing.
2. (7 to 14 minutes) Convert the cards to a table-based fragment: for each class, three typed attributes and two domain operations; then an associations table with multiplicity on both ends. State, in one sentence, whether any relationship deserves aggregation or composition, or whether all are plain associations, and why.
3. (14 to 21 minutes) Swap fragments with another team. Audit theirs with the seven-defect checklist, marking each defect found, and write a one-line repair for each. If you find no defect, say which defects you checked and how.
4. (21 to 27 minutes) Run the coverage check on your own fragment. For each step of the Cancel a Booking main flow and for the waitlist promotion, name the class, attribute or operation that supports it. List any step with no home.
5. (27 to 30 minutes) Choose one gap or defect to report to the class, and state how the diagram changes.

**Deliverable:** One page per team with four CRC cards, the table-based fragment (classes and associations), the audit notes on the other team's draft, and the coverage list with any gaps, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Multiplicity is correct from both ends, symbols are placed at the right end with a lifecycle or is-a justification, and the audit finds real defects | 10 |
| Pulse Fitness fit | Cards, attributes and associations come from the case packet and the Cancel a Booking flow, and the coverage list cites specific flow steps | 8 |
| Clarity | Tables are complete and consistent, repairs are one clear line each, and the reported gap is stated precisely | 7 |

## Summary

CRC cards discover and test classes by acting out a scenario: responsibilities become attributes and operations, and collaborators become associations. Aggregation and composition are whole-part claims with the diamond at the whole's end, hollow when the part can live on or move, filled when it belongs to one whole and goes with it, and you choose by a lifetime test and state the reason. Generalization needs a true is-a relationship and substitutability, with the triangle at the superclass, and it is wrong for has-a or for mere similarity. Seven defects recur: duplicate contradictory associations, backwards multiplicity, wrong symbol, wrong-end diamond, attributes that are really classes, missing association classes and stored derived values. A class diagram differs from an ERD by carrying behavior and leaving out keys. And every class diagram should be checked against the use cases in both directions, so that every step has a home and every class has a reason to exist.

## What's next

Lecture 7A, Behavioral modelling: activity diagrams and sequence diagrams, builds on the classes you drew here. A sequence diagram uses your classes as lifelines and your operations as messages, so a missing operation on a class shows up as a message with nowhere to go. Before then, Lab 02 (the class diagram checker) is due in Week 7, and Assignment 4 is due at the start of Week 8. Both ask you to apply the defect checklist from today to your own model.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*: the structural modeling chapter, for CRC cards, class diagram notation, aggregation, composition and generalization, and how class diagrams relate to the use case model.
- Beck and Cunningham (1989), "A Laboratory for Teaching Object-Oriented Thinking", OOPSLA conference paper: the original description of CRC cards as a role-play technique for learning and designing with objects.
- Object Management Group, *Unified Modeling Language (UML) Specification*: the formal definitions of association, shared and composite aggregation, generalization, derived attributes and association classes.
- Pulse Fitness Case Packet v1.0, Assignment 3 (use case model) and Assignment 4 (class diagram) with its solution key: the facts, the canonical class model and the use cases checked in this lecture.
