---
week: 6
lecture: b
title: Class diagram practice: CRC cards, aggregation, generalization and common mistakes
status: gap-filled
minutes: 60
objectives: CO-5, CO-4
---

## Overview

Lecture 6A found the classes of the Pulse Fitness model and gave you the notation to draw them. This lecture is about making that diagram right, because a class diagram can look tidy and still say things nobody intended. You will start with Class, Responsibility, Collaborator (CRC) cards, a low-tech way to test whether each class earns its place by acting out a scenario. You will then learn the three relationships that carry the strongest claims, aggregation, composition and generalization, and the simple tests that tell you when each one is justified. A catalogue of ten common defects follows, with a before-and-after fixer you can practice on. Finally you will compare a class diagram with a database diagram, and check the diagram against the use cases in both directions. The running case is Pulse Fitness and its Pulse Booking and Membership System (PBMS). This material supports Assignment 4 and the class diagram checker in Lab 02, both due soon.

## Why it matters

A systems analyst is judged on the quality of the models, not on how many diagrams exist. A class diagram with one backwards multiplicity tells a developer that a booking belongs to many sessions, and the developer will build exactly that. A filled diamond in the wrong place tells a database designer to delete maintenance history whenever a machine is retired. A hierarchy drawn from similar attribute names forces every personal trainer to inherit instructor features. These errors are cheap to fix on a whiteboard and expensive to fix in code, so the review habits in this lecture are worth more than another box on the page. The same habits are what a reviewer, a client or a grader applies when they open your diagram, and they are the habits you will use again in the Week 9 review lecture and in Lab 02.

## Learning objectives

- Use CRC cards and a scenario walkthrough to assign responsibilities and collaborators, and recognize cards that are too big, too thin or too chatty. (CO-5)
- Choose between plain association, aggregation and composition using the lifetime test, and place the diamond at the whole. (CO-5)
- Decide whether a generalization is justified with the is-a test, and draw the triangle at the superclass. (CO-5)
- Find and repair the common class diagram defects: multiplicity on the wrong end, wrong symbols, facts about a link stuck on one class, computed attributes, keys, and accessors shown as operations. (CO-5)
- Explain how a class diagram differs from a database diagram, and check a class diagram against use cases for classes that nothing needs and needs that no class meets. (CO-4)

## Key terms

- **CRC card**: An index card, or its digital equivalent, for one class, listing its Responsibilities and its Collaborators.
- **Responsibility**: Something a class knows (a fact it holds) or does (a service it offers or a rule it enforces).
- **Collaborator**: Another class that a class must ask for information or help in order to meet one of its responsibilities.
- **Aggregation**: A whole-part association drawn with a hollow diamond at the whole's end, where the part can exist apart from the whole.
- **Composition**: A stronger whole-part association drawn with a filled diamond at the whole's end, where the part belongs to one whole and is deleted with it.
- **Lifetime test**: The question of what should happen to a part when its whole is deleted, used to choose between association, aggregation and composition.
- **Generalization**: An is-a relationship, drawn as a line with a hollow triangle at the superclass, where each subclass inherits the superclass's features.
- **Is-a test**: Checking that every object of the subclass really is an object of the superclass, and that every inherited feature applies to it.
- **Derived attribute**: An attribute whose value can be computed from other model data, marked with a leading slash.
- **Foreign key**: A database column that holds the identifier of a row in another table, which in analysis is already carried by an association line.
- **Entity-relationship diagram (ERD)**: A database diagram of tables, columns, keys and the relationships between tables.
- **Traceability**: A documented link from each model element to the use case, requirement or stakeholder statement that justifies it.

## CRC cards: testing the classes by acting them out

Textual analysis, which Lecture 6A taught, proposes classes by reading. CRC cards test them by playing. The technique is old and deliberately simple: one card per class, a small team, and a scenario to act out. Its value is that the format resists bloat. A card is small, so a class that tries to do everything visibly overflows.

### What a CRC card holds

A card has the class name across the top, a column of Responsibilities and a column of Collaborators. A responsibility is a promise the class makes to the rest of the system. There are two kinds. Knowing responsibilities are facts the class holds, such as a ClassSession knowing its capacity. Doing responsibilities are services or rules, such as a ClassSession saying whether it has room. A collaborator is another class that this one has to ask because it lacks the information or the authority. Some versions of the card, including the one in the course textbook, add fields such as a short description, the use cases the class supports, and attributes and relationships on the back; see the course textbook for its exact layout.

The cards map straight onto the diagram you will draw. Knowing responsibilities become attributes, doing responsibilities become operations, and each collaborator suggests an association. The cards are scaffolding. Once the diagram exists they are thrown away or kept as notes.

### What a good card looks like

Five signs separate a useful card from a weak one. These are rules of thumb for reviewing, not standards.

- **One purpose.** The responsibilities describe one kind of thing. A card listing a dozen unrelated duties is probably several classes. A Pulse Studio card that says "know its address, schedule classes, track equipment repairs, format confirmation emails, collect membership payments and set trainer pay rates" is doing the work of at least four classes, and each duty has a different reason to change.
- **The right grain.** "Know its capacity" is a responsibility. "Handle everything about classes" is too vague to test, and "set the capacity field" is too low-level to matter.
- **The data and the duty live together.** The class that holds the information should do the work that needs it. A ClassSession knows its bookings, so it, and not the Member, says whether there is room.
- **Earned collaborators.** A collaborator is listed because a real request went to it, not because the card looks empty.
- **Not too thin.** A card with one responsibility, no collaborators and no request in the walkthrough reaching it is probably a single fact about something else, such as a ConfirmationText class that only knows the wording of a message. Fold it into the class that owns the fact, or treat it as an output.

Two cards that only ask each other for everything are a different warning. If ClassSession asks SessionDetails for the topic, the time and the capacity, and SessionDetails only answers ClassSession, they are one class that was split for no reason.

### Running a walkthrough

A walkthrough runs one scenario from a use case through the cards. Lay the cards on a table. One person reads the scenario a step at a time, and for each step the team asks which card receives the request. The holder of that card says aloud what the class knows, what it can do, and what it must ask someone else. Every request a card has to pass on becomes a collaborator on that card, and every request nobody can answer is a missing class or a gap in the use case. Cards that no request reaches are candidates to remove.

{{svg: w06b-crc-walkthrough.svg | Four CRC cards for Member, Membership, Booking and ClassSession with numbered request arrows tracing a member trying to book a full cycling class: Booking asks Member whether the membership is active, Member asks Membership for its status, Booking asks ClassSession whether there is room and is told the class is full, and then Booking marks itself Waitlisted | A walkthrough of the scenario "a member books a spot in a full cycling class and goes on the waitlist". Three requests pass between cards; the fourth step needs no collaborator.}}

Try the Pulse scenario in the figure. Booking asks Member whether the membership is active, and Member asks Membership for its status. Booking then asks ClassSession whether there is room, and ClassSession counts its bookings and answers that the class is full. Booking marks itself Waitlisted. Notice two things. The request from Booking to Membership went through Member, so the walkthrough needs no new Booking to Membership line, because the existing lines already carry it. And a second scenario exposes a gap: when a seat opens, ClassSession needs to know which waitlisted Booking is next. No card can answer, because the rule for the order is not in the case materials. A team that records "waitlist order" as an open question has used the technique well.

### From cards back to the diagram

When the walkthroughs stop turning up new requests, convert. Each card becomes a class box. Knowing responsibilities become typed attributes and doing responsibilities become operations at the domain level. Each collaborator becomes a candidate association, and now you decide its multiplicity, reading it from both ends. Cards that were merged or dropped leave no box. Assignment 4 asks you to produce CRC cards for five classes, including one you discover yourself, so this conversion is the bridge between its two halves.

## Aggregation and composition

A plain association line says two classes are related. Aggregation and composition say more: that one class is a whole and the other is one of its parts. Because they say more, they can be wrong in more ways, and the default is the plain line.

### Whole-part notation

Draw the diamond at the **whole's** end of the line. A hollow diamond is aggregation and a filled diamond is composition. Read it from the diamond: "a Studio has Equipment". The multiplicity at the whole's end is 1 or 0..1 in this course. A whole-part line whose whole end is many-to-many is a sign the diamond is at the wrong end or the relationship is mis-classified, and it is the rule Lab 02 checks.

A caution about the standard. In the Unified Modeling Language (UML), composition has a precise meaning, while the specification gives plain aggregation little formal meaning beyond an association. Many teams use only composition and plain lines. This course asks for aggregation as a way of documenting a claim: if you draw a hollow diamond, you must be able to state in one sentence why the part is a part.

{{svg: w06b-whole-part.svg | Three side-by-side class fragments: Studio with a hollow diamond to Equipment for aggregation, Member with a filled diamond to an illustrative NotificationPreference class for composition, and Equipment with a plain line to MaintenanceRecord for a plain association | The three whole-part decisions. The Equipment to MaintenanceRecord line is a plain association in the canonical Pulse model. NotificationPreference is an illustrative class that is not in that model.}}

### The lifetime test

To choose a symbol, ask three questions about the candidate part.

1. **Is it really part of the whole?** Would you say the whole "holds" or "is made of" the part, or are they merely related? Related things get a plain line.
2. **Can it belong to more than one whole?** A part that moves between wholes, or belongs to two at once, cannot be a composite part.
3. **What happens to it when the whole is deleted?** If the part should disappear too, composition fits. If it should survive, even briefly, it does not.

| Answers | Symbol |
|---|---|
| Not really part-of | Plain association |
| Part of, but can move or outlive the whole | Aggregation (hollow diamond) |
| Part of, belongs to one whole, deleted with it | Composition (filled diamond) |

### Pulse decisions

The canonical Pulse model has exactly one whole-part line. Study the reasons, not just the answers.

- **Studio and Equipment: aggregation.** A studio holds about 35 major items, and a machine can be sold or moved to another studio, so the machine's record outlives its link to one studio. The case packet does not say whether equipment really moves between studios, so confirm this with the equipment coordinators. If equipment never moves, composition becomes arguable.
- **Equipment and MaintenanceRecord: plain association.** Corporate wants a company-wide view of what is broken, under warranty or due for replacement. Repair history must survive a machine's retirement, so records are not a deletable part, and a filled diamond would claim the opposite.
- **ClassSession and Booking: plain association.** A booking has two parents, one Member and one ClassSession, and neither owns it. It also has its own life cycle, which Week 7 formalizes as the Booking state machine. A diamond at either end would be a false claim.
- **Member and Membership, and Studio and ClassSession: plain associations.** Membership keeps a history over time, and sessions are scheduled events with identities and reporting history of their own.

For a real composition you need a class in the right place. Lecture 11B imagines a NotificationPreference class owned by one Member and meaningless without that member. It is illustrative, not in the canonical model, but it shows the filled diamond used honestly. The choice has consequences later: composition tells the database designer that deleting the whole may cascade to the parts, and aggregation tells them it must not.

## Generalization

Generalization is the strongest relationship in the diagram, because it lets one class inherit all the features of another. That makes a wrong generalization expensive: every inherited attribute, operation and association applies to every subclass, whether or not it should.

### The is-a test

Apply three tests before you draw a triangle.

1. **Say it in both directions.** "A PersonalTrainer is a StaffMember" is true. "A StaffMember is a PersonalTrainer" is false in general, and that asymmetry is what generalization expresses.
2. **Check every inherited feature.** Every attribute, operation and association of the superclass must make sense for every subclass. This is substitutability: anywhere a StaffMember is expected, an Instructor can stand in without surprise.
3. **Kind, not state or role.** If an object would change subclasses over time, you have a state or a role, not a kind. A Booking that moves from Requested to Confirmed is not a different class of booking. That is what the state machine is for.

{{svg: w06b-staff-hierarchy.svg | On the left a rejected drawing with PersonalTrainer under Instructor and a hollow triangle at Instructor, annotated that it claims every trainer teaches. On the right the canonical drawing with StaffMember as superclass holding staffId, name, contactInfo and employmentType, and Instructor and PersonalTrainer as subclasses adding certifications and hourlyRate | The same two classes drawn two ways. Only the right-hand drawing passes the is-a test, and it is the canonical Pulse design.}}

### What a subclass inherits

The triangle points at the superclass, and inheritance flows the other way. Instructor and PersonalTrainer each receive staffId, name, contactInfo and employmentType from StaffMember and add their own: certifications and teachClass() for Instructor, hourlyRate and bookSession() for PersonalTrainer. Inheritance covers associations too. If StaffMember were later linked to Studio, every Instructor and every PersonalTrainer would be linked to a studio. A subclass can also supply its own version of an inherited operation, a design topic for Week 10. A superclass that should never have direct instances is shown with an italic name and called abstract.

Two questions the case packet does not answer are worth raising. First, StaffMember has only two subclasses in the canonical model, but the case also lists front-desk associates and studio managers as staff. If PBMS must store them, StaffMember is a concrete class or needs more subclasses. Second, the packet does not say whether one person can be both an instructor and a personal trainer. If so, a plain hierarchy that makes the subclasses exclusive is the wrong tool, and the team needs overlapping subclasses (see the course textbook) or roles modeled as linked objects.

### When not to generalize

- **Similar attribute names.** Equipment and Studio both have a name. That is not an is-a.
- **States drawn as subclasses.** ConfirmedBooking and WaitlistedBooking are a status, not two kinds of booking.
- **Part-of drawn as kind-of.** A Studio is not a kind of Equipment, and a treadmill is not a kind of Studio.
- **Roles that overlap.** Making Member and StaffMember siblings under a new Person class says a person is exactly one of them, which fails the moment a front-desk associate joins the gym.
- **A hierarchy that adds nothing.** YogaSession and CyclingSession are each a ClassSession, so they pass the is-a test. But if they add no attributes or behavior beyond a different topic value, a topic attribute on ClassSession is simpler.

## A catalogue of class diagram defects

Class diagrams fail in repeatable ways. The ten defects below cover most of what you will see in your own work and in a reviewer's comments. Learn the pattern, because the review routine is the same each time: read every line aloud in both directions, check every symbol, then check every attribute and operation.

### Defects 1 and 2: multiplicity

**Defect 1, numbers on the wrong end.** The number beside a class counts that class for one object at the other end. Pulse's rule is that one session has many bookings and each booking is for one session, so 1 goes beside ClassSession and 0..* beside Booking. Reversed, the diagram says one session has exactly one booking and a booking spans many sessions. Fix it by reading each end aloud.

**Defect 2, numbers that contradict a rule or the rest of the model.** Equipment drawn 1 to 1 with MaintenanceRecord says a machine is repaired once, although the case wants maintenance history. A lower bound of 0 at the Member end of Booking says a booking can have no member. Check every multiplicity against a stated rule, and make sure the same association is not stated differently in two places.

### Defects 3 and 4: the wrong symbol

**Defect 3, the diamond at the part's end.** A Studio and Equipment line with the diamond at Equipment says Equipment is the whole. Move the diamond to the whole.

**Defect 4, the wrong kind of symbol.** Three forms are common: composition where the part should outlive the whole (Equipment filled-diamond MaintenanceRecord), a hollow triangle at the subclass end so the arrow points the wrong way, and a triangle used for part-of. Ask what the symbol claims and whether the claim is true.

### Defects 5 and 6: facts about links

**Defect 5, a fact about a link stuck on one class.** A member can train with several trainers on different dates. Storing nextPtTime on Member gives that fact one slot for many pairings.

**Defect 6, a many-to-many line with no class between.** Member 0..* to 0..* PersonalTrainer cannot carry the time. The cure for both is a class for the link. In the canonical model it is PersonalTrainingSession, with startTime as its own attribute, joined to Member and to PersonalTrainer. Booking plays the same role between Member and ClassSession.

### Defect 7: the attribute you can compute

A stored bookedCount on ClassSession must be updated after every booking and cancellation. Forget once and it disagrees with the real bookings. Delete it, or mark it derived with a leading slash, / bookedCount, to say it is calculated from the Booking objects. Store a value only when you have a plan to keep it correct.

### Defects 8 to 10: keys, accessors and borrowed hierarchies

**Defect 8, a foreign key as an attribute.** memberId and sessionId inside Booking duplicate the two association lines and can drift from them. The line is the link. Identifying attributes of the class itself, such as bookingId, are fine because they are business identifiers a stakeholder could recognize.

**Defect 9, accessors and screen actions as operations.** setStatus() is an access routine, assumed rather than drawn. clickBook() is a step in a screen dialogue, not a service of Booking. List domain operations such as confirm() and waitlist().

**Defect 10, generalization without a true is-a.** PersonalTrainer drawn under Instructor makes every trainer an instructor. Restructure around the real shared parent, StaffMember.

{{widget: class-fixer | Review a flawed Pulse class diagram: read what each line claims, name the defect, pick a repair, and watch the diagram redraw. One target is a decoy that is already correct.}}

## Class diagram versus database diagram

A class diagram and a database diagram can look alike, because both draw boxes joined by lines, and teams often blur them. They answer different questions for different readers. The class diagram, drawn in analysis, tells stakeholders and developers what business things exist, what each knows and does, and how they relate. A database diagram, often an entity-relationship diagram (ERD), tells the database designer which tables, columns, keys and constraints will store the data.

{{svg: w06b-class-vs-table.svg | On the left the Booking class with private attributes bookingId, status and createdAt and public operations confirm, waitlist, cancel and checkIn. On the right the bookings table with columns id marked as primary key, member_id and session_id marked as foreign keys, status and created_at. A dashed arrow labelled design Week 11 runs from class to table | One Pulse fact seen two ways. The class diagram shows behavior and relationships but no keys. The table shows keys and column types but no behavior.}}

| Aspect | Class diagram | Database diagram (ERD) |
|---|---|---|
| Main reader | Stakeholders, analysts, developers | Database designers and administrators |
| Describes | Business objects: knowledge and behavior | Stored data only |
| Operations | Yes, at the domain level | No |
| Visibility symbols | Yes | No |
| Generalization | Yes, drawn with a triangle | No direct equivalent; needs a mapping |
| Keys | No | Primary and foreign keys |
| Types | Simple types such as String and DateTime | Database column types and constraints |
| Relationship | Association with multiplicity | Foreign key or junction table |

### What carries over and what does not

Most of the class diagram survives into design, but not all of it, and not unchanged. Classes become tables, usually one each. Attributes become columns, now with database types. An association with a 1 at one end becomes a foreign key on the many side, and the multiplicity tells you whether the column may be empty. A link class such as Booking becomes a junction table. Operations, visibility and derived attributes do not become columns, and a generalization needs one of several mapping strategies, which Lecture 11B explains.

Identity needs care. The canonical model gives Booking a bookingId. That is a business identifier, the sort of value a stakeholder can read out. The primary key the database uses may be a generated number instead, and that is a design decision, not an analysis one. Keep keys that point at other classes off the class diagram and let the association do the work. A sessionId attribute on Booking plus the line to ClassSession states the link twice, which is both redundant and a sign the diagram has drifted into design.

## Checking a class diagram against use cases

A class diagram is correct only if it supports the use cases and contains nothing the use cases do not justify. Check in two directions, as you will again in Weeks 8 and 10.

### Two directions

- **Necessary.** Take each class, attribute, operation and association and ask which use case step, requirement or stakeholder statement needs it. An element with no answer is a gold-plating candidate: remove it, or find the requirement it belongs to.
- **Sufficient.** Take each use case step and ask where the model keeps what the step reads, changes or decides. A step with no home is a missing class, attribute or operation, or a use case that was scoped badly.

### A traceability table

The table below checks the Pulse use cases from Assignment 3 against the canonical classes. A table like this, sometimes called a create-read-update-delete matrix, is quick to build and quick to scan for empty cells.

| Use case | Classes touched | What the model must support |
|---|---|---|
| Book a Class | Member, Membership, ClassSession, Booking | Create a Booking; read Membership status and tier; read ClassSession capacity and its current bookings |
| Join Waitlist | Booking, ClassSession, Membership | A Booking with status Waitlisted; some way to decide who is next |
| Cancel a Booking | Booking, ClassSession | Change status to Cancelled; free a seat |
| Check In at Front Desk | Booking, Member, ClassSession | Move a Confirmed booking to CheckedIn on the right day |
| Renew Membership | Membership, Member | Update the end date and status; handle payment through the gateway |
| Log an Equipment Issue | Equipment, MaintenanceRecord, Studio | Create a MaintenanceRecord; update Equipment status |
| Update Equipment Status | Equipment, MaintenanceRecord | Mark equipment back in service; record when the issue was resolved |

### What a check produces

The result is rarely a pass. It is a list of questions for stakeholders. The next section shows the Pulse questions this table raises. Treat each as an open item until someone with authority answers it, and do not silently invent a rule to make the diagram look complete.

## Pulse Fitness worked example

Here is how the refinement steps apply to the canonical Pulse Fitness model of eleven classes and nine associations from Lecture 6A. Work through it in the order given.

**Step 1: walk a scenario.** The CRC walkthrough of the full-class booking above leaves Member, Membership, Booking and ClassSession with clear, small cards and uncovers one gap, the waitlist order.

**Step 2: decide the symbol on each association.** Apply the lifetime test to every line.

| Association | Symbol | Reason |
|---|---|---|
| Member 1 to 0..* Membership | Plain | History over time; not a part of the member in any sense that affects deletion |
| Member 1 to 0..* Booking | Plain | A booking is a link between two things and belongs to neither |
| ClassSession 1 to 0..* Booking | Plain | A booking has two parents and its own life cycle |
| Studio 1 to 0..* ClassSession | Plain | Scheduled events with their own history |
| Instructor 1 to 0..* ClassSession | Plain | A teaching relationship, not part-of |
| Studio 1 to 0..* Equipment | Aggregation | Inventory that can be sold or moved |
| Equipment 1 to 0..* MaintenanceRecord | Plain | Repair history is kept after retirement |
| Member 1 to 0..* PersonalTrainingSession | Plain | The link class between a member and a trainer |
| PersonalTrainer 1 to 0..* PersonalTrainingSession | Plain | The other half of the same link |

**Step 3: test the generalization.** Instructor and PersonalTrainer under StaffMember pass the is-a test: each is a kind of staff member, each inherits staffId, name, contactInfo and employmentType, and each adds its own features. No state or role is drawn as a subclass.

**Step 4: check against the use cases.** The table in the previous section turns up five items for stakeholders.

1. *Waitlist order.* The Booking state machine moves a waitlisted booking to Confirmed when a spot opens and the booking is next in line. The case packet says Elite members have a priority waitlist, yet the model has only a Booking creation time and a Membership tier. The ordering rule is a gap to raise with studio managers.
2. *Payments.* The Renew Membership use case involves the payment gateway, but the model has no payment class. The case says PBMS integrates with the gateway and does not rebuild payment processing. Ask whether PBMS stores a receipt or reference.
3. *Check-in timing.* The Check In at Front Desk use case requires that the class has not yet started, while the Booking state machine allows check-in until the class ends. They cannot both be the whole rule. Separately, the state machine's class-ends event needs an end time or duration, and the canonical ClassSession has only a start time and a capacity.
4. *Actors versus classes.* The use-case solution draws Personal Trainer as an actor specialized from Instructor, while the class model makes the two siblings under StaffMember. Different models can differ, but a reviewer should ask whether trainers teach classes, and align the two.
5. *Reporting needs no new class.* Class fill rates, no-show rates and equipment downtime all come from Booking status, ClassSession capacity and the MaintenanceRecord dates, so the Generate Utilization Report use case passes the sufficient check.

None of these findings changes the canonical model by itself. Each is a question with an owner.

## Common mistakes

- Drawing aggregation for every "has-a" line, or choosing the symbol by feel. The lifetime test gives a reason you can state, and a plain association is the default.
- Building a generalization because two classes share attribute names, or because one class is "kind of like" another. Run the is-a test and substitutability check, and never draw states or overlapping roles as subclasses.
- Checking the diagram only against itself. A diagram can be internally consistent and still miss a use case, so cross-check in both directions before you call it done.
- Letting database design leak into analysis, with foreign keys, join tables and column types on the class diagram. Keep the association lines and leave the keys for Week 11.
- Skipping the walkthrough and ending with one huge card, so a class like Studio ends up doing the work of four. Run a scenario and split any card with unrelated duties.

## Check yourself

{{check
q: Pulse deletes an equipment record only when a machine is permanently scrapped, and keeps its repair history for warranty claims. Which symbol fits the line from Equipment to MaintenanceRecord?
a: A plain association | correct
a: A filled diamond at the Equipment end
a: A hollow diamond at the MaintenanceRecord end
a: A hollow triangle at Equipment
why: The history must survive the machine, so the record is not a deletable part, and a plain association is the honest default. A filled diamond would say records go when the machine goes.
}}

{{check
q: A team draws ConfirmedBooking and WaitlistedBooking as subclasses of Booking. What is the best repair?
a: Keep them and add a third subclass for cancelled bookings
a: Make Booking an aggregation of the two
a: Replace them with a status attribute on Booking and model the changes in a state machine | correct
a: Swap the triangles so Booking points at the subclasses
why: A booking changes its status over time, and an object does not change class. States belong in a status attribute and a state machine, not in subclasses.
}}

{{check
q: A reviewer finds that Booking has both a sessionId attribute and a line to ClassSession. What is the problem?
a: The attribute is private, so it should be public
a: The attribute states the link a second time, which is database thinking and can drift from the line | correct
a: Booking should be a subclass of ClassSession
a: The line is needed only if the attribute is removed
why: The association line is the link in the analysis model. A foreign key duplicates it and belongs to the database design.
}}

{{check
q: A walkthrough shows that no card can say which waitlisted booking is next when a seat opens. What should the team do?
a: Invent a rule and add an attribute for it
a: Record it as an open question for stakeholders, then add the class or attribute their answer requires | correct
a: Delete the Booking card because it caused the gap
a: Ignore it, because the class diagram never shows behavior
why: A request nobody can answer is a gap in the model or the use case. Raise it with the people who own the rule rather than guessing.
}}

## In-class activity

**Duration:** 30 minutes, in teams.

**Team size:** 3 or 4 students.

**Scenario.** A team has drafted a class diagram fragment for equipment at Pulse Fitness and handed it to you for review. It supports the Log an Equipment Issue and Update Equipment Status use cases. The fragment says the following.

- Studio and Equipment are joined by a line marked 0..* at the Studio end and 1 at the Equipment end, with a hollow diamond at the Equipment end.
- Equipment is joined to MaintenanceRecord by a line with a filled diamond at the Equipment end, marked 1 at both ends.
- Equipment has attributes equipmentId, name, studioId, status, purchaseDate and ageInDays, and operations getStatus(), setStatus() and tapRepairButton().
- MaintenanceRecord has attributes recordId, description, reportedAt and resolvedAt.

**Steps:**

1. (0 to 5 minutes) Read the fragment and the two use case names. Agree what each line and symbol claims, aloud, in both directions.
2. (5 to 14 minutes) List every defect you can find and label each with its catalogue number from this lecture. There are at least seven.
3. (14 to 22 minutes) Redraw the fragment, or write it as a table, with every defect repaired. Choose between plain association, aggregation and composition for Equipment to MaintenanceRecord, and defend the choice with the lifetime test.
4. (22 to 27 minutes) Check your repaired fragment against the Log an Equipment Issue and Update Equipment Status use cases in both directions. Write down one necessary-direction finding and one sufficient-direction finding, or state that you found none.
5. (27 to 30 minutes) Prepare a 30-second explanation of your hardest repair for another team.

**Deliverable:** One page with the redrawn fragment, a defect log with catalogue numbers, a two-sentence justification of the Equipment to MaintenanceRecord symbol, and your two use-case check findings.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | At least six of the seven planted defects found and correctly numbered, and every repair is correct | 10 |
| Pulse Fitness fit | Symbol choice uses Pulse facts (repair history, equipment inventory) and the lifetime test | 8 |
| Clarity | Redrawn fragment readable, findings stated in plain words, explanation under 30 seconds | 7 |

## Summary

CRC cards test a set of classes by acting out scenarios, and a good card has one purpose, the right grain, data and duty together, earned collaborators and enough substance to be a class. Aggregation and composition are whole-part claims drawn with the diamond at the whole, and the lifetime test decides between a plain association, aggregation and composition, with plain as the default. Generalization needs the is-a test, substitutability, and kind rather than state or role. Ten common defects, from backwards multiplicity to borrowed hierarchies, account for most class diagram errors, and the fixer lets you practice finding and repairing them. A class diagram is an analysis model of business objects and behavior, while a database diagram is a design model of stored data, so keys stay out of the former. Finally, check every class diagram against the use cases in both directions and treat the gaps as questions for stakeholders.

## What's next

Lecture 7A, Behavioral modelling: activity diagrams and sequence diagrams, adds behavior on top of this structure. An activity diagram shows the flow of a process, and a sequence diagram shows the order of messages between the objects you have just refined. The CRC walkthrough you practiced today is a rough draft of a sequence diagram, so the transition should feel natural. Assignment 4 and Lab 02 both draw on today's material, so use the defect catalogue as a checklist before you submit.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the course textbook; this week's reading is DWT Ch. 5. Use it for the class diagram notation, CRC card layout and the exact drawing conventions of your edition.
- Beck and Cunningham, "A Laboratory for Teaching Object-Oriented Thinking" (1989), the paper that introduced CRC cards; the card layout here is simplified.
- Object Management Group, *Unified Modeling Language Specification*: the authoritative definition of association, aggregation, composition and generalization, including multiplicity and the abstract class notation.
- Pulse Fitness Case Packet, Assignment 3 (Use-Case Model) and Assignment 4 (Class Diagram): the facts and the canonical eleven-class model behind the running example.
