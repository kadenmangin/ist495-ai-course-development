---
week: 6
lecture: a
title: Structural modelling: objects, classes and class diagrams
status: deck-based
minutes: 60
objectives: CO-5, CO-4
---

## Overview

A use-case model tells you what the system does for its actors. A structural model tells you what the system must know about and keep track of: the members, memberships, class sessions, bookings and machines of the Pulse Fitness business, and how they connect. This lecture builds the vocabulary of that model: objects, classes, attributes and operations. You will learn three techniques for finding the classes in a problem (textual analysis of use-case descriptions, brainstorming, and reusing patterns) and how to sort what you find into classes, attributes, operations and things to set aside. Then you will draw the result as a class diagram, with visibility markers on its members, associations between classes and multiplicity on each end of every association. Everything runs on the Pulse Booking and Membership System (PBMS), and the lecture prepares you for Lab 02 and Assignment 4.

## Why it matters

The class diagram is the analysis model that everyone downstream reads. Developers turn its classes into code, database designers turn them into tables, and testers read its multiplicities as rules to check. A missing class becomes data nobody can query, and an extra class becomes code nobody needs. Analysts who find the classes carefully, straight from the use-case text, can show a reviewer exactly where each class came from, which is far easier to defend than "it felt like a class". At Pulse Fitness the stakes are concrete: bookings, memberships and equipment records all hang off a handful of classes, and a one-to-one personal training session that has no class has nowhere to live in the new system.

## Learning objectives

- Distinguish an object from a class, and an attribute from an operation, using Pulse Fitness examples, and write both in correct class-box notation with visibility. (CO-5)
- Apply textual analysis to a use-case description and sort each candidate phrase into a class, an attribute, an operation, or something to set aside. (CO-5)
- Decide whether a candidate is a class or an attribute, and which class should own an operation, and justify each choice. (CO-5)
- Draw associations between classes and read multiplicity correctly from both ends. (CO-5)
- Trace each class, attribute and operation back to the use-case step that justifies it. (CO-4)

## Key terms

- **Structural model**: A model of the things a business keeps track of and how they are related, with no statement of how they are stored or how events unfold over time.
- **Object**: One specific thing in the problem domain, such as one member or one booking, that holds its own values.
- **Class**: A template that describes the structure and behavior shared by a set of similar objects.
- **Attribute**: A piece of information that every object of a class holds, written as a name and a type.
- **Operation**: A service that a class offers: something its objects can be asked to do. It is carried out later by a method in code.
- **Visibility**: A marker on a class member saying who may use it: `+` public, `-` private, `#` protected.
- **Textual analysis**: Finding candidate classes, attributes and operations by reading use-case text and examining its nouns and verbs.
- **Association**: A line between two classes meaning that their objects are linked.
- **Multiplicity**: A number or range at one end of an association saying how many objects of that class go with one object at the other end.
- **Derived attribute**: An attribute whose value can be computed from other model data, marked with a leading slash such as `/availableSeats`.
- **Pattern**: A reusable group of collaborating classes that solves a commonly occurring problem.

## From behavior to structure: objects and classes

In Lecture 5B you drew use-case diagrams. A use case describes behavior from the outside: a member books a class, a coordinator logs a broken treadmill. A **structural model** describes the other side: the things that exist inside the business and the connections between them. It states what the business must remember, and nothing about how the data is stored, created or changed. You will draw that model as a class diagram, and it is a **static** model: it shows what stays true over time, not the order in which things happen. Order and timing come in Week 7.

### Objects and classes

An **object** is one specific thing. Priya, the member who signed up in March, is an object. Booking B-1001, which holds her seat in Tuesday's cycling class, is an object. A **class** is the template that says what every object of that kind has. The class Booking says that every booking has an identifier, a status and a creation time, and that every booking can be confirmed, cancelled or checked in. Objects of the same class share structure and behavior, but each carries its own values. One booking is Confirmed and another is Waitlisted, and both are still bookings.

{{svg: w06a-class-vs-object.svg | A UML class box for Booking with name, attributes bookingId, status and createdAt, and operations confirm, cancel and checkIn, with callouts numbered one to three. To the right, two object boxes b1 and b2 are linked to the class by dashed arrows labeled instance of; b1 is Confirmed and b2 is Waitlisted. Below is a key to the visibility markers and the derived attribute slash. | One class, many objects. The class is the template; each object holds its own values. Visibility markers: plus public, minus private, hash protected.}}

Two habits help early on. First, name a class with a singular, capitalized noun (Booking, not Bookings or Book). A class describes one kind of thing, and the plural appears in the multiplicity, not in the name. Second, never confuse the thing with the record of it. The class Member is not a row in a table or a screen; it is the idea of a member as the business sees it. Rows and screens come later.

### Analysis classes versus code classes

The classes you find during analysis are **problem-domain** classes: they describe the business, not the software. They are deliberately light. They show the facts the business cares about and the behavior it expects, and they leave out the technical machinery (screens, database access, network calls) that design adds. Because of this, an operation in an analysis class says what the class can be asked to do, such as `confirm()`. It does not say how, and the code that eventually carries it out is called a **method**. In analysis you say "Booking can confirm itself". In design you decide how.

UML also has an **object diagram**, which shows specific objects and the links between them at one moment, like the two bookings in the figure. It is a handy way to test a class diagram: if you cannot draw a believable object diagram from your classes, something is wrong. See the course textbook for the notation.

## Attributes, operations and visibility

### Attributes

An **attribute** is a piece of information that every object of the class holds. In UML an attribute is written `name : Type`, with an optional default value after an equals sign. The Booking class has `bookingId : String`, `status : String` and `createdAt : DateTime`. Keep the following in mind when you choose attributes.

- Include only what the use cases need. An attribute nobody reads is clutter, and the class diagram should stay small enough to read in one sitting.
- Use domain types such as String, Integer, Decimal, Date and DateTime. Database column types come later.
- Do not store what you can compute. Capacity is a fact about a class session; the number of seats still free depends on how many Confirmed bookings exist. Show the second as a **derived attribute**, `/availableSeats : Integer`, and let an operation compute it. If a session has capacity 24 and 19 Confirmed bookings (illustrative numbers), the derived value is 5, and cancellations change it with no extra bookkeeping.
- Do not add foreign keys such as a `memberId` on Booking to point at a Member. The association line already says that.

Identifiers (`bookingId`, `memberId`) are the one kind of attribute that rarely appears in use-case text. Analysts add them by convention so each object can be told apart, and the canonical Pulse model does.

### Operations

An **operation** is something a class can be asked to do. UML writes it `name(parameter : Type) : ReturnType`, and the parentheses are required even when there are no parameters. Booking has `confirm()`, `cancel()` and `checkIn()`. Keep operations at the domain level. `confirm()` says what the business does; `setStatus()` is a getter-style mechanic that every attribute implicitly has, and listing it adds noise. The Assignment 4 key uses exactly this style: operations such as `checkCapacity()` on ClassSession or `markNeedsMaintenance()` on Equipment.

### Which class owns an operation?

A verb in a use case has to land on some class, and the rule is simple: give the operation to the class that holds the information it needs. Suppose a seat opens in a full class and a Waitlisted booking has to become Confirmed. The only thing that changes is the booking's own status, so `confirm()` belongs to Booking. Putting it on Member would force Member to reach into a booking's private status, and every rule about when a booking may be confirmed would end up scattered across classes. Keeping the rule next to the data is what encapsulation, which you met in Lecture 5B, buys you.

Some operations need information from two classes, and then you have a design question rather than a lookup. Deciding who is next in line on a waitlist depends on the session's bookings and, because Pulse's Elite tier gets priority waitlist access, on each member's membership tier. The case packet does not say how those two rules combine. A good analyst writes that down as an open question for the stakeholders instead of silently inventing an ordering rule.

### Visibility

Each member of a class can carry a visibility marker: `+` public (any class may use it), `-` private (only this class), `#` protected (this class and its subclasses). UML also has `~` for package visibility, which you will rarely need. The usual convention is private attributes and public operations, so other classes can ask a Booking to `cancel()` but cannot set its status directly. Many analysis diagrams leave visibility out until design, and the table format used in Assignment 4 shows typed attributes without markers. When you do show visibility, apply the convention consistently.

## Finding classes: textual analysis

You have a pile of use-case descriptions from Assignment 3. Where are the classes? Mostly in the nouns. **Textual analysis** means reading the descriptions closely and marking every phrase that could name a class, an attribute or an operation. It is the most direct of the three techniques in this lecture because every class you find comes with evidence: a quote from the text.

### Underline, then triage

Work in two passes. First, underline candidates. Rules of thumb (the course textbook gives a fuller list):

| Cue in the text | Likely meaning | Example from a Pulse use case |
|---|---|---|
| A common noun | A class | "a member", "a booking" |
| A proper noun or a specific named thing | An object of a class, which points to the class | "the Riverside studio" points to Studio |
| An adjective or a simple value | An attribute, or a value of one | "active" membership, "Confirmed" booking |
| A doing verb | An operation | "confirms", "cancels", "checks in" |
| A having verb | An association or whole-part link | "a studio has equipment" |
| A being verb ("is a kind of") | A classification, such as generalization | "an instructor is a staff member" |

Second, **triage**: decide what each candidate really is. The underline pass over-collects on purpose. The triage pass removes the noise.

### What the triage produces

Every candidate ends in one of five places.

1. **A class**, if the thing has facts of its own and links to other things.
2. **An attribute**, if it is a single fact about one thing.
3. **A value** of an attribute already modelled. "Confirmed" and "Needs Maintenance" are values that a `status` attribute holds, not classes.
4. **An operation**, if it is something a class does.
5. **Set aside**, if it is the system itself, an actor with no stored data, an output such as a confirmation message, a synonym of something already found, or something outside the project's scope.

Two of the set-aside reasons deserve care. **Synonyms** (member, customer, client) must be collapsed into one agreed name, the one the business uses, before you triage, or the model will hold three copies of one class. **Scope** is written down in the case packet: a loyalty points program is explicitly out of scope, so a stakeholder who mentions it in a workshop gets a note for a future phase, not a class. Setting something aside records a decision with a reason that anyone can reopen.

The figure shows the pass on the personal training use case from this lecture's worked example.

{{svg: w06a-triage.svg | Eight phrases from the Schedule a Personal Training Session use case, each joined to a verdict. A member, a one-to-one session, a personal trainer and an active Membership become the classes Member, PersonalTrainingSession, PersonalTrainer and Membership. A date and time becomes the attribute scheduledTime. Checks the trainer is free becomes an operation on PersonalTrainer. The system and both are notified are set aside. | Textual analysis triage. The pass over-collects phrases, then each one is sorted into class, attribute, operation or set aside.}}

Try it yourself in the widget. It shows the text of three Pulse Fitness use cases. Pick a phrase and say what it is, and watch the class diagram grow on the right as your classifications are confirmed.

{{widget: class-finder | Sort the phrases of a Pulse Fitness use case into classes, attributes, operations and things to set aside, and watch the class diagram build itself, with associations and multiplicity appearing once both classes exist.}}

### Attribute or class?

The hardest triage call is between a class and an attribute. Run four questions on the candidate.

1. **Does it have facts of its own?** A purchase date is one fact, so it is an attribute. A maintenance record has a description, a time reported, a time fixed and a machine, so it is a class.
2. **Does it have a life of its own?** Would you need to look it up, change it or keep it after the thing that mentions it changes? An instructor is looked up and corrected in one place, so Instructor is a class and not an `instructor : String` typed into every session.
3. **Is it shared or linked to several things?** If many sessions point at the same instructor, that is a class with an association.
4. **Does it have behavior?** If the business expects the thing to do something, it is a class.

A studio's address is a fine illustration. In the canonical Pulse model it is an attribute (`address : String`) because nothing in the use cases treats an address as a thing with a life of its own. If Pulse later needed to report on addresses independently, you would revisit that call. Triage decisions come from the use cases, not from a rule of nature.

Actors need the same care. Front-Desk Associate and Equipment Coordinator are actors in the use-case model, but the canonical class model has no class for either. That is acceptable, because an actor is a role outside the system and becomes a class only if PBMS must store data about that person. Whether the system needs to record who checked a member in or who logged a repair is a question to raise with the stakeholders.

## Finding classes: brainstorming and patterns

Textual analysis finds only what the text mentions. Two other techniques cover the gaps.

### Brainstorming

**Brainstorming** gathers the people who know the business and asks them to call out the things the system should remember. Put an analyst, a front-desk associate, an instructor and an equipment coordinator at one table and ask: "What does Pulse need to keep track of?" Write every suggestion on a board without criticizing it. Then triage the list exactly as you did for textual analysis. The value is vocabulary and coverage. A coordinator might mention warranties, because the case packet says corporate cannot see what is under warranty, yet no use case may have named a warranty. Is a warranty a class or just an end date on Equipment? The same four questions decide, and in the absence of any other facts it is a single date, so an attribute.

### Patterns

A **pattern** is a reusable group of collaborating classes that solves a commonly occurring problem. Because many businesses share structure, you rarely need to invent a model from scratch. Three shapes that appear in Pulse Fitness, and in many other businesses, are:

- **A limited-capacity event that people reserve.** A ClassSession has a capacity, many Bookings and members who each hold one. The same shape describes seats on a flight or tables at a restaurant.
- **A thing and its history.** Equipment has many MaintenanceRecords over its life, the same shape as a vehicle with service entries.
- **People in several roles.** Pulse has instructors and personal trainers who are both staff, which suggests a shared superclass. Lecture 6B covers generalization.

Recognizing a pattern gives you a head start and a checklist. If you see a capacity but no reservation class, ask what is missing. Use patterns as prompts, not as answers; the use cases still decide. This is different from the design patterns you meet in Week 10, which solve software design problems such as how to create objects. Analysis patterns describe business structure.

### Choosing among the techniques

| Technique | Starts from | Strength | Risk |
|---|---|---|---|
| Textual analysis | Written use cases | Every class has evidence | Finds only what the text says; sensitive to wording |
| Brainstorming | People's knowledge | Surfaces missing vocabulary | Over-collects, and may drift beyond scope |
| Patterns | Known solutions | Fast, and exposes gaps | Can force a familiar shape onto a different problem |

Use all three. Textual analysis gives the backbone, brainstorming fills the gaps, and patterns test completeness.

## Class diagrams and relationships

A **class diagram** collects your classes and shows the relationships among them. It is the standard UML picture of structure. A few conventions keep it readable. Give each class a clear, capitalized name, list only the attributes and operations the use cases need, add a note symbol where a short explanation helps, and expect to improve the diagram over several passes. It is a working model, not a finished drawing.

### Associations

An **association** is a solid line between two classes, meaning that objects of one are linked to objects of the other. Member and Booking are associated because a member holds bookings. The line can carry:

- an **association name**, often a verb phrase, such as "holds";
- **role names** at each end, such as "instructor" or "trainer", which describe what part a class plays in the association;
- **multiplicity** at each end, the subject of the next section;
- optionally an open arrowhead for **navigability**, meaning one class can reach the other but not the reverse. Analysis diagrams usually leave this off and treat associations as two-way.

Associations connect classes, but the links themselves connect objects. When Priya makes a booking, an object of Booking is linked to the object that represents Priya. The class diagram records that such links are allowed, and how many.

### Other relationship kinds at a glance

Association is the relationship you will draw most. UML defines others, and you should know their names now. Lecture 6B teaches the first three.

| Relationship | Meaning | Notation |
|---|---|---|
| Generalization | A subclass is a kind of superclass | Solid line with a hollow triangle at the superclass |
| Aggregation | A weak whole-part link | Solid line with a hollow diamond at the whole |
| Composition | A strong whole-part link | Solid line with a filled diamond at the whole |
| Dependency | One class briefly uses another, for example as a parameter | Dashed line with an open arrowhead |

In this lecture every line you draw is a plain association.

## Multiplicity

**Multiplicity** says how many objects of a class go with one object at the other end of an association. It is the part of a class diagram where mistakes are most common and most expensive, because multiplicity becomes a business rule.

The common values are `1` (exactly one), `0..1` (zero or one, so optional), `0..*` or `*` (zero or more), `1..*` (one or more) and a stated range such as `2..4`.

{{svg: w06a-multiplicity.svg | Member, Booking and ClassSession in a row. Member to Booking shows 1 beside Member and 0..* beside Booking, with sentences reading each direction. Booking to ClassSession shows 0..* beside Booking and 1 beside ClassSession. A key lists the symbols 1, 0..1, 0..* or *, 1..* and 2..4. | Read the number beside a class as: how many of that class go with one of the other.}}

### Reading from the far end

The number beside a class counts objects of **that** class for **one** object at the other end. For the line between Member and Booking, `0..*` beside Booking and `1` beside Member says two things. Standing at one Member, you find zero or more Bookings. Standing at one Booking, you find exactly one Member. Always read the line twice, once in each direction, and check each reading against the business rule. Reading only from the near side is the most common way to say the opposite of what you mean.

A clean method is to ask two questions per end. For "how many Bookings per Member?" ask the **minimum** (must a member have a booking? no, so zero) and the **maximum** (can a member have many? yes). That gives `0..*`. Then do the other end: how many Members per Booking? Every booking is made by someone, so the minimum is one, and a booking is for one member, so the maximum is one. That gives `1`.

### Many-to-many and the link in the middle

Members and class sessions are related many-to-many: a member attends many sessions, and a session has many members. A diagram does not draw that as one line. The canonical Pulse model puts a class in the middle: Member has zero or more Bookings, and ClassSession has zero or more Bookings. Booking is the link, and it is a real class because the link carries its own facts, such as its status and when it was created. Lecture 6B discusses this idea again as an association class.

### Multiplicity in a table

Assignment 4 may ask for associations as a table with one row per association: Class A, multiplicity at A, multiplicity at B, Class B. The Member to Booking line becomes Member, `1`, `0..*`, Booking. The convention is unchanged: each number sits beside its own class and counts that class for one of the other. The table holds the same facts in a shape that is easy to check, because you can read each row aloud. A reviewer looks for rows that read consistently from both ends and for any pair that appears twice with contradicting numbers.

### Multiplicity is a business rule

Multiplicity is not a drawing detail. If Pulse started team-teaching, a session would have one or more instructors, and the number beside Instructor would change from `1` to `1..*`. That is a change to the business rule, so it needs a stakeholder's answer. Where the case packet is silent, as it is on team teaching, take the canonical model's rule and mark the question for follow-up.

## Pulse Fitness worked example

This Pulse Fitness example takes one use case from a block of text to a class diagram fragment, the same path Assignment 4 expects for its self-discovered class. The use-case flow below was written for this course as an illustration and does not have a case-packet number.

**Schedule a Personal Training Session.**

1. A member asks to book a one-to-one session with a personal trainer.
2. The system confirms that the member has an active Membership.
3. The member chooses a trainer and a date and time.
4. The system checks that the trainer is free at that time.
5. The system records the session, and both the member and the trainer are notified.

**Pass 1, underline.** The candidates are: member, one-to-one session, personal trainer, system, active, Membership, trainer, date and time, checks that the trainer is free, records the session, notified.

**Pass 2, triage.**

| Phrase | Verdict | Reason |
|---|---|---|
| member | Class: Member | Already in the model, with its own facts and links |
| one-to-one session | Class: PersonalTrainingSession | ClassSession has a capacity and an instructor that a one-to-one session lacks, so no existing class can hold it |
| personal trainer | Class: PersonalTrainer | Has its own hourly rate and takes part in many sessions |
| Membership | Class: Membership | Has its own tier, status and dates |
| active | Value of Membership's `status` | A value, not a thing |
| date and time | Attribute: `scheduledTime : DateTime` on the session | A single fact about one session |
| checks that the trainer is free | Operation on PersonalTrainer | Availability comes from the trainer's own sessions; the canonical model calls this `bookSession()` |
| records the session | Operation `confirm()` on the session | The session confirms itself |
| system | Set aside | The thing being described |
| both are notified | Set aside | An output; nothing says Pulse must remember a notification |

The decisive row is the second. When the team looked for a home for a one-to-one session they found none, and the missing class is how the model grows. The canonical model names it PersonalTrainingSession and gives it `sessionId`, `scheduledTime`, `status`, and the operations `confirm()` and `cancel()`.

**Pass 3, relationships and multiplicity.** Read each pair from both ends.

| Pair | Multiplicity | Reads as |
|---|---|---|
| Member and PersonalTrainingSession | 1 and 0..* | One member has zero or more sessions; each session has exactly one member |
| PersonalTrainer and PersonalTrainingSession | 1 and 0..* | One trainer has zero or more sessions; each session has exactly one trainer |
| Member and Membership | 1 and 0..* | One member has zero or more memberships over time; each membership belongs to one member |

{{svg: w06a-pts-fragment.svg | Four classes: Member with memberId and name and an operation purchaseMembership; Membership with tier and status; PersonalTrainingSession with sessionId, scheduledTime and status and the operations confirm and cancel; PersonalTrainer with hourlyRate and bookSession. Member to Membership is 1 to 0..*, Member to PersonalTrainingSession is 1 to 0..*, and PersonalTrainer to PersonalTrainingSession is 1 to 0..*. A note says PersonalTrainer inherits from StaffMember, covered in Lecture 6B. | The class fragment built from the personal training use case, using the canonical Pulse names.}}

**Check against the text.** Each class, attribute and operation traces to a step: Membership to step 2, PersonalTrainer to steps 1 and 3, scheduledTime to step 3, the availability operation to step 4, `confirm()` to step 5. The notification is set aside, and `sessionId` was added by convention. PersonalTrainer also inherits from StaffMember in the full eleven-class model, covered next lecture.

## Common mistakes

- Turning every noun into a class. Actors with no stored data, the system itself, outputs such as confirmations, and values such as Confirmed are not domain classes. Run the triage before you draw.
- Hiding a class inside an attribute (`instructor : String`) or promoting a single value into a class (a class called PurchaseDate). Use the four attribute-or-class questions.
- Putting an operation on the wrong class, or filling the diagram with getters and setters. Give the operation to the class that holds the information, and keep it at the domain level.
- Reading multiplicity from the near end, so the numbers say the opposite of the rule. Read every line aloud in both directions.
- Treating the class diagram as a flowchart or a database design: showing the order of steps, or adding key attributes such as `sessionId` on Booking to point at another class. The association line already says it.

## Check yourself

{{check
q: A Pulse Fitness coordinator suggests tracking a treadmill's warranty. The only fact anyone can name is the date the warranty ends. How should it be modelled?
a: As a Warranty class, because warranties matter to corporate
a: As an attribute of Equipment, such as warrantyEndDate : Date | correct
a: As an operation on Studio
a: It should be set aside, because it is not in any use case
why: A single fact about one machine, with no facts or links of its own, is an attribute. It would become a class only if warranties gained their own data and relationships.
}}

{{check
q: A class diagram shows Instructor and ClassSession joined by a line, with 1 beside Instructor and 0..* beside ClassSession. Which sentence does it state?
a: Each class session has zero or more instructors, and each instructor teaches one session
a: Each instructor teaches zero or more class sessions, and each class session has exactly one instructor | correct
a: Each instructor teaches exactly one class session, and each class session has many instructors
a: Instructors and class sessions are in a many-to-many relationship
why: Read each number as the count of that class for one object at the other end. One session goes with exactly one Instructor, and one Instructor goes with zero or more ClassSessions.
}}

{{check
q: A waitlisted booking must become Confirmed when a seat opens, and only the booking's own status changes. Which class should own the operation?
a: Member, because the member wants the seat
a: Studio, because it contains the class sessions
a: Booking, because it holds the status and keeps the rule in one place | correct
a: Instructor, because the instructor runs the class
why: Operations belong with the information they use. Booking holds the status, so Booking confirms itself and no other class has to reach into it.
}}

{{check
q: In a textual analysis of the Check In at Front Desk use case, which phrase should be set aside rather than modelled as a class or attribute?
a: the member
a: the class session
a: a confirmation shown to the associate | correct
a: has not yet started
why: A confirmation is an output the system does not need to remember. The member and the class session are classes, and "has not yet started" depends on the session's start time attribute.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 2 to 3 students.

**Scenario.** Use this condensed, illustrative description of the Book a Class use case for PBMS, written for the exercise:

1. The member opens a studio's schedule and selects a class session, which shows its topic, start time and instructor.
2. The system verifies that the member has an active Membership.
3. The system creates a Booking for the member and the class session, then checks the session's capacity.
4. A seat is open, so the system confirms the Booking and shows a confirmation to the member.

**Steps**

1. (0 to 8 minutes) Underline every candidate noun, adjective and verb phrase in the four steps.
2. (8 to 15 minutes) Triage each candidate into class, attribute, value, operation or set aside, and write one-sentence reasons for the tricky ones. Run the four attribute-or-class questions on at least two candidates.
3. (15 to 23 minutes) Draw the class diagram: classes with at least two typed attributes each where the text supports them, one domain operation on the class that owns it, and the associations between classes.
4. (23 to 28 minutes) Add multiplicity to every association and write the two sentences that read it from both ends.
5. (28 to 30 minutes) Pick one decision you are least sure of and prepare to defend it in a sentence.

**Deliverable:** One page per team with the triage table (candidate, verdict, reason), the class diagram or a table-based equivalent, and the multiplicity sentences, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Triage verdicts are sound, operations are on the right classes, and multiplicity is correct from both ends | 10 |
| Pulse Fitness fit | Classes, attributes and associations match the use-case text and the canonical Pulse model, with each traced to a step | 8 |
| Clarity | The triage table, diagram and multiplicity sentences are complete, consistent and easy to read | 7 |

## Summary

A structural model records what the business must keep track of. Objects are specific things; classes are the templates that give them shared structure and behavior. A class has attributes (information, written `name : Type`) and operations (services, written `name() : Type`), each with an optional visibility marker. Textual analysis finds candidates in use-case text, and a triage sorts them into classes, attributes, values, operations and things to set aside; brainstorming and patterns fill the gaps. Attribute or class is decided by facts of its own, a life of its own, sharing and behavior, and an operation belongs to the class that holds the information it needs. A class diagram draws associations between classes, and multiplicity at each end is read from the far end as a business rule. Every element should trace to a use-case step.

## What's next

Lecture 6B, Class diagram practice: CRC cards, aggregation, generalization and common mistakes, adds a fourth way to find classes by acting them out, then teaches the diamonds and the triangle, the ten defects that recur in class diagrams, how a class diagram differs from a database diagram, and how to check a class diagram against the use cases. Lab 02 and Assignment 4 ask you to apply both lectures to your own Pulse Fitness model; see the week overview for their due dates.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the structural modeling chapter assigned for this week (DWT Ch. 5): classes, attributes, operations, finding classes, class diagram notation and object diagrams.
- Object Management Group, *Unified Modeling Language (UML) Specification*: the formal definitions of class, attribute, operation, visibility, association and multiplicity.
- Visual Paradigm, online UML class diagram tutorial: worked examples of class box notation and relationships.
- Lucidchart and Creately, online class diagram guides: further examples of class diagrams for common business domains, including an ATM and a taxi service.
- Pulse Fitness Case Packet v1.0, with the Assignment 3 and Assignment 4 solution keys: the facts, use cases and canonical class model used in this lecture.
