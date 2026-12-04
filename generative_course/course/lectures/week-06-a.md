---
week: 6
lecture: a
title: Structural modelling: objects, classes and class diagrams
status: deck-based
minutes: 60
objectives: CO-5, CO-4
---

## Overview

The use-case model from Week 5 says what the system does for its actors. It does not say what the system is made of. A structural model fills that gap: it names the things the business keeps information about, says what is known about each thing, and shows how the things connect. In the Unified Modeling Language (UML), the standard family of software modeling diagrams, the structural model of a business system is drawn as a class diagram. This lecture teaches the vocabulary behind that diagram: objects, classes, attributes and operations. It then teaches three ways to find classes (textual analysis of use-case descriptions, brainstorming and patterns), the notation for drawing a class, and the two ideas that make a diagram say something exact, relationships and multiplicity. The running case is Pulse Fitness and its Pulse Booking and Membership System (PBMS). By the end you will have grown a class model from the Book a Class use case, and you will have the tools for Assignment 4 and Lab 02, both assigned this week.

## Why it matters

A systems analyst who cannot model structure will describe a system in sentences, and sentences hide disagreement. When the sponsor says "a member books a class" and the front desk says "a member can be on the waitlist for a class," a class diagram forces the question: is a waitlist spot a different thing from a booking, or the same thing in a different state? Is a class one scheduled event or the whole Tuesday series? Does a booking belong to exactly one member? Each answer becomes a box, a line or a number on the diagram, and the team can see where two stakeholders disagree before anyone writes code.

The model also has a long downstream life. Developers turn classes into code, database designers later turn them into tables, and testers check behavior against the attributes and operations. A class that was missed during analysis tends to resurface in construction as an expensive surprise. Learning to find classes carefully, and to draw them so that another person reads exactly what you meant, is one of the most reusable skills in the course.

## Learning objectives

- Distinguish an object from a class, and an attribute from an operation, and explain how an analysis operation later becomes a method in design. (CO-5)
- Apply textual analysis to a use-case description to propose candidate classes, attributes and operations, and justify what is rejected. (CO-4)
- Describe how brainstorming and patterns find classes that a single use-case description does not mention. (CO-5)
- Draw a class in UML notation, with three compartments, typed attributes, operations and visibility symbols. (CO-5)
- Draw and read an association with multiplicity from both ends, and name the three special relationships (aggregation, composition and generalization) that Lecture 6B develops. (CO-5)

## Key terms

- **Structural model**: A model of the things a system must know about and how they are related, with no statement of the order in which anything happens.
- **Class diagram**: A UML diagram of classes and the relationships among them; it describes static structure, meaning what is true across time.
- **Object**: One particular thing in the problem domain, with its own identity and its own attribute values, such as the Tuesday 6 pm cycling session at Riverside.
- **Class**: A description shared by all objects of one kind, stating which attributes and operations each object has.
- **Attribute**: A named, typed piece of information that every object of a class holds, such as capacity: Integer.
- **Operation**: A service that objects of a class can be asked to perform, or a rule they enforce; in design it is implemented as a method.
- **Textual analysis**: Finding candidate classes, attributes and operations by reading use-case descriptions, with nouns suggesting structure and verbs suggesting behavior.
- **Brainstorming**: A group technique that produces many candidate classes quickly, with judgment deferred until the list is complete.
- **Pattern**: A reusable solution to a commonly occurring problem, here a small group of collaborating classes that tends to recur across domains.
- **Visibility**: A marker (plus, minus, hash or tilde) that says which other classes may use an attribute or operation.
- **Association**: A structural link between two classes; objects of one are connected to objects of the other.
- **Multiplicity**: A number or range at the end of an association saying how many objects at that end can be linked to one object at the other end.

## Objects and classes

### From behavior to structure

Use cases describe behavior from the outside: an actor does something and the system responds. Behind every sentence of a use-case description are things the system has to remember. "The system verifies that the member's membership is active" assumes the system has members, memberships and a status for each. A structural model makes those assumptions explicit. It shows how the objects behind the business are logically organized, without saying how they are stored, created or changed.

That last clause matters. A class diagram is static. It records what is true regardless of the moment you look: a booking belongs to one member and one class session, a session has a capacity, a piece of equipment has a condition. It says nothing about order. It does not show that the capacity check happens before the booking is created, or that a booking moves from Requested to Confirmed. Order, interaction and life history belong to the behavioral models of Week 7. Keeping the two apart is what keeps each diagram readable.

### Objects

An object is one particular thing, with its own identity. The Tuesday 6 pm cycling session at Riverside is an object. The Saturday 9 am yoga session at Harbor is a different object. A specific member, a specific booking and a specific treadmill are objects. Each has data values of its own and can do things appropriate to what it is.

Identity is worth stating plainly. Two sessions that happen to have the same topic, the same start time and the same capacity are still two objects, because they are two separate scheduled events with two separate lists of bookings. This is why objects, not just their values, are what the system tracks.

### Classes

A class is the description that all objects of one kind share. It says: every ClassSession has a topic, a start time and a capacity, and can check whether it has room. A useful picture is a form. The class is the blank booking form with its labeled fields; the objects are the filled-in forms in the filing cabinet. Every filled form has the same fields and none has the same entries. The objects of a class are also called its instances, and creating one is called instantiation.

{{svg: w06a-object-vs-class.svg | The ClassSession class drawn with attributes topic, startTime, capacity and a derived availableSeats and operations checkCapacity and addBooking, beside two objects named tueSpin and satYoga with different values and dashed arrows from each object to the class | One class, many objects. The class is drawn once on the diagram; the objects exist while the system runs. Names and values are illustrative.}}

A class diagram draws classes, not objects. When you do need to show particular objects, UML writes the object's name, a colon and its class name, underlined, as in tueSpin : ClassSession, and lists attribute values instead of attribute types.

### Analysis classes versus design classes

The classes you find in this lecture are analysis classes, also called domain classes. They come from the problem domain, the world of the business, and they speak the language of the stakeholders: Member, Booking, Equipment. They are not screens, buttons, database tables or network messages. Later, during design, the team adds classes that exist only because of the technology, such as classes for the user interface or for talking to the database. Mixing those in too early clutters the model and pulls the conversation toward implementation before the business is understood. In analysis, ask whether a business stakeholder would recognize the thing by name.

## Attributes and operations

### Attributes

An attribute is one piece of information that every object of a class holds. It has a name and a type, for example startTime : DateTime. Common types are String, Integer, Decimal, Boolean, Date and DateTime. A type can also be a short fixed list of allowed values, called an enumeration, which is how a status such as Confirmed or Waitlisted will eventually be handled. The case packet gives the three membership tiers, Basic, Premium and Elite, so tier is a good candidate for an attribute of Membership.

Some attributes are derived: they can be computed from other attributes and associations rather than stored independently. The number of seats left in a session is the capacity minus the number of confirmed bookings. UML marks a derived attribute with a leading slash, as in /availableSeats : Integer. Showing it tells the reader the number matters to the business. Whether the system stores it or recomputes it is a design decision for later.

An attribute should hold a single fact, and it should not hold a reference to another class. This is a frequent beginner habit worth stopping early. If a Booking needs to know its member, you do not add an attribute called member or memberId to Booking. You draw an association between Booking and Member. The line says the link exists, and the multiplicity says how many.

### Attribute or class?

The most common modeling question is whether something deserves a box or is just a line of text inside one. Use these tests.

1. Does it have facts of its own? An email address has no facts of its own, so it is an attribute of Member. A Membership has a tier, a status and start and end dates of its own, so it is a class.
2. Does it relate to other things independently? If other classes need to point at it, it needs to be a class.
3. Does it change over time on a schedule of its own? A booking has a status that moves through a life cycle, which is one reason Booking is a class and not just a line between Member and ClassSession.
4. Is it a single value of something else? Then it is an attribute.

The answer can change with the requirements. Pulse's case packet gives only the names of the tiers, so tier stays an attribute. If the sponsor said each tier has its own monthly price, a list of perks and a priority-waitlist rule, tier would have facts of its own and would be promoted to a class. Say so in your notes when a decision depends on a fact you do not yet have.

### Operations

An operation is a service that objects of a class can be asked to perform, or a rule they enforce. confirm(), cancel() and checkCapacity() are operations. In analysis you give an operation a name that a stakeholder would understand and, when it helps, parameters and a return type. During design the team decides how each operation actually works, and the code that does it is called a method. That is the whole difference: an operation is the promise and a method is the implementation. Operations are often described as being "converted" to methods, and that is the right idea, with one refinement: you can have an operation in the model long before anyone has a programming language in mind.

Keep analysis operations at the level of the business. checkCapacity() is a business operation. getCapacity() and setCapacity() are simple access routines that every attribute implicitly has, and listing them buries the interesting operations. Also leave out operations that belong to the screen, such as clickBook(). They describe the interface, not the domain.

### Which class owns an operation?

Give an operation to the class that holds the information it needs. A ClassSession knows its own capacity and its own bookings, so checkCapacity() and addBooking() belong to ClassSession. A Booking knows its own status, so confirm(), waitlist(), cancel() and checkIn() belong to Booking. A Member holds the facts about its memberships, so purchaseMembership() and freezeMembership() are Member's. Occasionally two placements are defensible, for example a bookClass() on Member versus an addBooking() on ClassSession. Choose the one where the needed knowledge lives, and write one sentence of reasoning, because a reviewer will ask.

There is a reason this works well, called encapsulation. If anyone could set a booking's status to Confirmed directly, the rule that a session may not exceed its capacity could be skipped. If status can change only through the Booking's own operations, the rule lives in one place and cannot be bypassed. Visibility, introduced shortly, is the notation for this decision.

## Finding classes by textual analysis

Textual analysis is the most dependable way to start. It uses a document you already have: the use-case descriptions from Assignment 3. The idea is simple. Nouns and noun phrases point to things, so they are candidate classes or attributes. Verbs point to actions, so they are candidate operations. Then you triage every candidate with the tests above.

### The procedure

1. Read one use-case description slowly. Underline every noun phrase and mark every verb.
2. List the noun phrases as candidates. Merge synonyms, such as "class" and "session" if the description uses both for the same thing.
3. For each candidate, ask the four tests from the previous section, plus three more: is it the actor and nothing else, is it just an output the member sees, and is it merely a value that a status can hold?
4. Assign each surviving attribute to a class, and each surviving verb to the class that owns it.
5. Write down what you are unsure about. The uncertain items are the questions to take back to stakeholders.

### The Book a Class description

Here is the condensed description we will analyze. Its numbering is illustrative, and your own use-case numbers may differ so long as you are consistent.

> **UC-01: Book a Class.** Primary actor: Member.
> 1. The member selects a class session from a studio's schedule.
> 2. The system verifies that the member's membership is active and that its tier allows the class.
> 3. The system checks the session's capacity against its current bookings.
> 4. The system creates a booking for the member and the session and confirms it, so its status becomes Confirmed.
> 5. The system sends a confirmation with the topic, start time and instructor to the member's email address.
>
> **3a.** If the session is full, the system offers the waitlist. If the member accepts, the system waitlists the booking and its status becomes Waitlisted.

### What the triage produces

| Phrase in the text | Verdict | Reason |
|---|---|---|
| member | Class: Member | The person is the actor, and the system also keeps its own record of each member. The actor is the person; the class is the system's data about that person. |
| membership | Class: Membership | Has its own tier, status and dates, and changes over time. |
| class session | Class: ClassSession | A dated occurrence with a topic, start time and capacity. Members book the occurrence, not the idea of Tuesday cycling. |
| studio | Class: Studio | Sessions happen at a studio, and equipment lives there. It has facts and relationships of its own. |
| booking | Class: Booking | Ties one member to one session and has its own status and life cycle. |
| instructor | Class: Instructor | Pulse stores facts about instructors and links them to the sessions they teach. |
| tier, capacity, topic, start time, email address, status | Attributes | Each is a single fact about one class (Membership, ClassSession, Member or Booking). |
| checks capacity, creates a booking, confirms, waitlists | Operations | The session checks its own capacity and records its bookings; a booking confirms or waitlists itself. |
| selects, sends | Set aside | One is the member's step on the screen; the other is machinery around the model, unless a requirement says the system must store every message. |
| system | Set aside | It is the whole thing being modeled, not one of the things inside it. |
| schedule | Set aside | A schedule is simply the ClassSession objects linked to a Studio. The association already says that. |
| Confirmed, Waitlisted | Set aside | They are values of the status attribute, handled by the state machine in Week 7. |
| waitlist | Judgment call | In this model it is the Bookings whose status is Waitlisted, in order of creation. A WaitlistEntry class is a defensible alternative if a waitlist needed data of its own. |
| confirmation | Set aside | An output, not something the system must remember. If Pulse had to keep every message, a Notification class would appear. |

Try this yourself in the widget below. It shows the same description with the phrases marked, asks you to classify each one, and grows the class diagram as you decide. Wrong answers get a hint, not the answer, and you can always reveal one.

{{widget: class-finder | Read the Book a Class description, classify each highlighted phrase as a class, attribute, operation or set-aside item, and watch the class diagram and its associations grow.}}

### What textual analysis cannot do

A description only mentions what its own flow needed. Count what the widget does not produce: Equipment, MaintenanceRecord, StaffMember, PersonalTrainer and PersonalTrainingSession. None of them appears in Book a Class, because booking a class never touches them. Textual analysis is only as complete as the descriptions you feed it, and it inherits their wording. A vague description yields vague classes, and two analysts who word the same use case differently will find slightly different nouns. So you read every use case, not one, and you add a second technique.

## Finding classes by brainstorming and patterns

### Brainstorming

Brainstorming gathers candidate classes from people rather than from text. A small group, analysts plus stakeholders, sits around a board and calls out things the system might need to know about. The rules that make it work are the usual ones. Quantity comes first, nobody criticizes during the round, odd ideas are welcome, and you filter only after the list is complete. Then you apply the same tests as in textual analysis.

Who is in the room decides what you find. A brainstorm with only front-desk associates would produce Member, Booking and Class. Add an equipment coordinator and the board quickly gains treadmill, bike, binder, repair, warranty and broken. Filtering gives Equipment as a class and MaintenanceRecord as a second class for the history of faults and repairs. Warranty end date looks like an attribute of Equipment, unless Pulse needs to track vendor contracts, in which case it grows into a class. Notice that this group found classes that no booking description would ever mention.

### Patterns

A pattern is a reusable solution to a commonly occurring problem. At the analysis level, a pattern is usually a small cluster of collaborating classes that shows up again and again across businesses. Patterns do not replace your own analysis, but they give you candidates and a sanity check. Two shapes appear in the Pulse model.

The first is the reservation shape: a person, a limited, time-bound resource, and a record that links them and carries a status. Hotels have guests, rooms and reservations. Airlines have passengers, flights and tickets. Pulse has Members, ClassSessions and Bookings. Recognizing the shape tells you that the linking record is a class with its own status and life cycle, and that it is where waitlisting and cancellation will live.

The second is the thing and its history: an item that persists, and a log of events that happened to it. Equipment and MaintenanceRecord fit it. The record is appended each time something is reported or fixed, and the equipment itself carries only its current condition.

Catalogs of published analysis patterns exist, and later in the course you will meet design patterns, the solutions at the level of code structure. For now, treat a pattern as a prompt. Ask whether your domain fits the shape, then adjust to the case. A pattern copied without checking the facts is as risky as an unchecked noun.

### Closing the gaps

Combine the three techniques and then run cross-checks. Read the glossary from the requirements definition, because every defined term is a candidate. Reread every use case, not only the five you wrote in full. Ask of each class which use case needs it, and of each use case which classes it touches. A class no use case needs is probably gold plating. A use case that touches no class has no data to work on and has probably been mis-scoped. Lecture 6B returns to this check.

## Class diagram notation

### The three compartments

A class is drawn as a rectangle divided into three compartments. The top one holds the class name, a singular noun written with an initial capital: Booking, not Bookings and not BookClass. The middle one holds the attributes, one per line. The bottom one holds the operations, one per line. The class name is the only compartment that must be present; overview diagrams often show names alone, as the Pulse model below does.

{{svg: w06a-class-anatomy.svg | The Booking class with three compartments for name, attributes and operations, callouts showing the attribute and operation syntax, and a legend of the four visibility symbols plus, minus, hash and tilde | Anatomy of a class symbol, with the syntax of attributes and operations and the four visibility markers.}}

Attributes follow this syntax, where only the name is required:

```
visibility name : type [multiplicity] = default value
- status : String
- phoneNumbers : String [0..*]
/ availableSeats : Integer
```

Operations follow a parallel syntax:

```
visibility name(parameter : type, ...) : return type
+ checkCapacity() : Boolean
+ addBooking(member : Member) : Booking
```

### Visibility

Visibility says who may use an attribute or an operation.

| Symbol | Name | Who may use it |
|---|---|---|
| + | Public | Any class |
| - | Private | Only the class that declares it |
| # | Protected | The class and its subclasses |
| ~ | Package | Classes in the same package |

The conventional pattern is private attributes and public operations. That pattern is the encapsulation rule from earlier made visible: the Booking's status is private, so the only way to change it is through confirm(), waitlist(), cancel() or checkIn(). Protected matters once generalization appears, because a subclass such as Instructor may need data its superclass StaffMember keeps from everyone else. Package visibility is uncommon in domain models. Analysis diagrams often omit visibility entirely and add it during design. For Assignment 4, show visibility if you can, but the graded requirements are typed attributes and domain-meaningful operations.

### Notes and discipline

Keep a class focused. Give it only the attributes and operations that are relevant to the business, and make a class's reason for existing clear from its name. Use a note, a small box with a folded corner, to explain a decision that the notation cannot, such as why a waitlist is not a class. Treat the diagram as a living artifact: the first version is a draft, and you improve it as use cases and stakeholders correct it.

## Relationships and multiplicity

### Associations

Classes alone are a list. Relationships turn the list into a model. The basic relationship is the association, a line between two classes showing that objects of one are linked to objects of the other. An association exists when something in the use cases needs to move from one object to the other: from a booking to its member, from a session to its studio, from a piece of equipment to its maintenance records. You can name the association with a verb phrase, such as "teaches," and you can name the roles at each end, such as "instructor" and "session." Naming is optional, and worth doing when a bare line would be ambiguous.

### Multiplicity

Multiplicity states how many objects at one end can be linked to a single object at the other end. It is written at the end of the line, next to the class it describes.

| Notation | Meaning | Pulse example |
|---|---|---|
| 1 | Exactly one | Each Booking belongs to exactly one ClassSession |
| 0..1 | Zero or one | A Studio has at most one acting manager during a hiring gap (illustrative) |
| 0..* or * | Zero or more | A Member may have no Bookings yet, or many |
| 1..* | One or more | A team-taught session would have one or more Instructors |
| 2..4 | A stated range | An illustrative rule: a session needs between 2 and 4 booked members to run |

The rule for reading is to start at one class and look at the number beside the other. The number beside Booking says how many Bookings go with one Member. The number beside Member says how many Members go with one Booking.

{{svg: w06a-multiplicity-reading.svg | Two versions of the association between Member and Booking. The correct version shows 1 beside Member and 0..* beside Booking. The backwards version shows 0..* beside Member and 1 beside Booking, which says that a booking belongs to many members | Reading multiplicity from the far end. The line looks the same in both versions; only the numbers decide what the diagram claims.}}

Always read both directions out loud. Member 1 to Booking 0..* says: one member has zero or more bookings, and each booking belongs to exactly one member. Swap the numbers and the diagram says each booking belongs to many members and each member has exactly one booking, which is wrong for a gym. Because the line looks identical, a backwards diagram is easy to miss unless you read it aloud. Assignment 4 deducts points for any pair of multiplicities that contradicts itself, so make the reading a habit.

Multiplicity also records business rules. Putting 1 beside ClassSession on the Studio association means a session cannot exist without a studio. Putting 1 beside Instructor says each session has exactly one instructor. That is a modeling decision, not a fact of nature: if Pulse allows co-teaching or last-minute substitutes, the number becomes 1..* or the model needs a second role, and you should ask a stakeholder.

### Many-to-many and the Booking class

Members and class sessions are many-to-many: a member books many sessions, and a session holds many members. A bare many-to-many line has nowhere to put the facts about one particular booking, such as when it was made or whether it is Confirmed or Waitlisted. The solution is to make the link itself a class. Booking sits between Member and ClassSession and splits the many-to-many into two one-to-many associations: one Member to many Bookings, and one ClassSession to many Bookings. UML also offers an association class, a class attached to an association line, and many analysts simply promote the link to a full class when it has its own life cycle. Pulse's Booking has one, so it is a class.

### Three special relationships, introduced

Three other relationships appear in the Pulse model. This lecture only introduces them, and Lecture 6B teaches how to choose among them and how to defend the choice.

- **Aggregation** is a whole-part association, drawn with a hollow diamond at the whole end. Studio and Equipment are the model's example.
- **Composition** is a stronger whole-part relationship, drawn with a filled diamond, where the part cannot outlive the whole.
- **Generalization** is an is-a relationship, drawn as a line with a hollow triangle pointing at the superclass. Instructor and PersonalTrainer are each a kind of StaffMember.

Do not use these to mean "related to." A plain association is the default. Reach for a special relationship only when you can justify it.

## Pulse Fitness worked example

Here is how the whiteboard grows for Pulse Fitness, from one use case to the canonical model. Follow the order, because the order is the technique.

**Round 1: textual analysis of Book a Class.** The triage above produces six classes: Member, Membership, ClassSession, Studio, Booking and Instructor. It also produces typed attributes and operations: Membership has tier and status; ClassSession has topic, startTime and capacity, with checkCapacity() and addBooking(); Booking has status with confirm() and waitlist(). It finds five associations: Member to Booking, ClassSession to Booking, Studio to ClassSession, Instructor to ClassSession and Member to Membership. It sets aside confirmation, schedule, system and the status values.

**Round 2: textual analysis of Schedule a Personal Training Session.** Reading a second use case yields a trainer and a one-to-one session that is not a ClassSession, because it has a single member and a single trainer. This produces PersonalTrainer and PersonalTrainingSession. Notice the second class has no home in the first round, because the shared word "session" hides a real difference. A reviewer should ask whether it is really a ClassSession with a capacity of one. The model keeps them separate because personal training has its own rules and the trainer link differs.

**Round 3: brainstorming with the equipment coordinators.** The coordinators bring Equipment and MaintenanceRecord, both unseen so far. A Studio holds about 35 pieces of major equipment, according to the case packet, so Studio to Equipment is one to many.

**Round 4: noticing a pattern.** Instructor and PersonalTrainer share a name, contact details and an employment type. Pulling the shared part up into a superclass, StaffMember, gives the eleventh class and the generalization that Lecture 6B examines.

| Class | Key attributes | Key operations | Found by |
|---|---|---|---|
| Member | memberId : String, name : String, email : String, joinDate : Date | purchaseMembership(), freezeMembership() | Textual analysis of Book a Class |
| Membership | membershipId : String, tier : String, status : String, startDate : Date, endDate : Date | activate(), freeze(), cancel(), renew() | Textual analysis |
| Studio | studioId : String, name : String, address : String | addEquipment(), scheduleClass() | Textual analysis |
| ClassSession | sessionId : String, topic : String, startTime : DateTime, capacity : Integer | checkCapacity(), addBooking() | Textual analysis |
| Booking | bookingId : String, status : String, createdAt : DateTime | confirm(), waitlist(), cancel(), checkIn() | Textual analysis |
| StaffMember | staffId : String, name : String, contactInfo : String, employmentType : String | none beyond access routines | Pattern: common part of two roles |
| Instructor | certifications : String | teachClass(), viewRoster() | Textual analysis |
| PersonalTrainer | hourlyRate : Decimal | bookSession() | Second use case |
| PersonalTrainingSession | sessionId : String, scheduledTime : DateTime, status : String | confirm(), cancel() | Second use case |
| Equipment | equipmentId : String, name : String, status : String, purchaseDate : Date | markNeedsMaintenance(), markInService() | Brainstorming |
| MaintenanceRecord | recordId : String, description : String, reportedAt : DateTime, resolvedAt : DateTime | none (append-only) | Brainstorming |

{{svg: w06a-pulse-class-model.svg | Overview class diagram of the eleven Pulse Fitness classes with compartments hidden, showing Member linked to Membership, Booking and PersonalTrainingSession, ClassSession linked to Booking, Studio and Instructor, an aggregation from Studio to Equipment, Equipment linked to MaintenanceRecord, and Instructor and PersonalTrainer generalizing StaffMember | The Pulse Fitness class model: eleven classes and nine associations. Attributes and operations are hidden here and listed in the table above.}}

The nine associations, each readable in both directions:

| Class A | Multiplicity at A | Multiplicity at B | Class B |
|---|---:|---:|---|
| Member | 1 | 0..* | Membership |
| Member | 1 | 0..* | Booking |
| ClassSession | 1 | 0..* | Booking |
| Studio | 1 | 0..* | ClassSession |
| Instructor | 1 | 0..* | ClassSession |
| Studio | 1 | 0..* | Equipment (aggregation) |
| Equipment | 1 | 0..* | MaintenanceRecord |
| Member | 1 | 0..* | PersonalTrainingSession |
| PersonalTrainer | 1 | 0..* | PersonalTrainingSession |

Read the first row aloud as the habit demands: one Member has zero or more Memberships, and each Membership belongs to exactly one Member. Zero or more allows a Member whose membership has lapsed and a history of past memberships. If the sponsor decides only the current membership matters, the number changes, which is why this is a decision to confirm and not a fact. The status attributes are typed as String for now. The Week 7 state machine will say exactly which values are legal and how a Booking moves between them.

## Common mistakes

- Turning every noun into a class. Email address, schedule, confirmation and "system" appeared in the Book a Class text, and none of them earns a box. Run the tests: facts of its own, relationships of its own, a reason for the system to remember it.
- Adding an attribute that points at another class, such as memberId inside Booking, and then also drawing the line. The line is the link. Storing the reference as an attribute is database thinking that belongs to design.
- Reading or writing multiplicity from the wrong end, so that the diagram says each booking belongs to many members. Read every association in both directions aloud before you hand it in.
- Showing getters, setters and screen actions as operations. List domain operations such as confirm() and checkCapacity(), and leave the access routines and clickBook() out.
- Naming a class after an action or a use case (BookClass, BookingProcess) or using plural names. Classes are singular nouns for things the business keeps information about; the actions belong in operations or in the use-case model.

## Check yourself

{{check
q: In the Book a Class description, which phrase is best modeled as an attribute rather than a class?
a: booking
a: capacity | correct
a: studio
a: instructor
why: Capacity is a single number describing a ClassSession and has no facts or behavior of its own. Booking, studio and instructor each have their own data and relationships, so each earns a class.
}}

{{check
q: What is the relationship between an operation in an analysis class diagram and a method?
a: An operation is only a screen action, and a method is a database query
a: They are two words for exactly the same thing, so no distinction is needed
a: A method is shown on the diagram, and an operation never appears there
a: An operation names a service the class provides; a method is the code that implements it, written in design | correct
why: The operation is the promise in the model, with a name and perhaps parameters and a result. A method is the implementation chosen during design.
}}

{{check
q: A diagram shows Studio with 1 at the Studio end and 0..* at the ClassSession end. Which reading is correct?
a: One studio runs zero or more class sessions, and each class session is at exactly one studio | correct
a: One class session is run by zero or more studios
a: A studio has exactly one class session
a: A class session can belong to several studios at once
why: Start at one class and read the number beside the other. The 0..* beside ClassSession says how many sessions go with one studio, and the 1 beside Studio says how many studios go with one session.
}}

{{check
q: Pulse wants a booking's status to change only through confirm(), waitlist(), cancel() and checkIn(), never by outside code. Which visibility should the status attribute have?
a: + (public)
a: # (protected)
a: - (private) | correct
a: ~ (package)
why: Private visibility keeps the attribute reachable only from its own class, so the capacity and cancellation rules inside the Booking's operations cannot be bypassed.
}}

## In-class activity

**Team size:** 3 or 4 students. **Duration:** 30 minutes. You need paper or a whiteboard.

**Scenario.** The PBMS team has written the use case below. Your team will find the classes in it, then draw the structure.

> **Cancel a Booking** (illustrative numbering). Primary actor: Member.
> 1. The member opens the list of their upcoming bookings and selects one.
> 2. The system checks that the class session has not started.
> 3. The system sets the booking to Cancelled and frees the seat.
> 4. If the session has a waitlist, the system confirms the first waitlisted booking and emails that member to say a seat opened.
> 5. The system confirms the cancellation to the member.
>
> **2a.** If the class session has already started, the system explains that the booking can no longer be cancelled.

**Steps**

1. (0 to 6 minutes) Underline every noun phrase and mark every verb in the description. Compare with a neighbor and merge synonyms.
2. (6 to 12 minutes) Make a triage table with the columns Phrase, Verdict (class, attribute, operation or set aside) and Reason. Apply the tests: facts of its own, relationships of its own, single value, output only.
3. (12 to 20 minutes) Draw three classes with at least two typed attributes and one domain operation each. Choose the owning class for every operation and write one sentence defending each placement.
4. (20 to 26 minutes) Connect your classes with associations and multiplicity. Read each association aloud in both directions, and fix any pair that contradicts itself.
5. (26 to 30 minutes) Name one class or attribute this description could not have shown you, and say which technique (another use case, brainstorming or a pattern) would find it.

**Deliverable:** One sheet with the triage table, the three-class diagram with associations and multiplicity, and the sentence from Step 5, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Classes, attributes and operations pass the tests; multiplicities read correctly in both directions; operations sit on the class that holds the knowledge | 10 |
| Pulse Fitness fit | Rejected items are justified, names come from the case, and nothing contradicts the canonical model | 8 |
| Clarity | The triage table, notation and sentences are legible and consistent | 7 |

## Summary

A structural model shows what a system is made of, not what happens when. An object is one particular thing with its own identity; a class is the description shared by all objects of a kind, with typed attributes that hold single facts and operations that name services, which become methods in design. Textual analysis finds candidates by reading use-case descriptions, nouns for structure and verbs for behavior, then triaging each one. Brainstorming brings in stakeholders who see things the descriptions never mention, and patterns, such as the reservation shape, supply familiar clusters of classes to test against the case. A class is drawn with three compartments, with attribute and operation syntax and visibility markers, and associations turn the list of classes into a model. Multiplicity must be read from the far end and in both directions. The Pulse model grew from one use case to eleven classes and nine associations, and aggregation, composition and generalization are the three relationships Lecture 6B develops.

## What's next

Lecture 6B, Class diagram practice: CRC cards, aggregation, generalization and common mistakes, moves from finding classes to refining and checking them. You will use Class, Responsibility, Collaborator (CRC) cards to discover responsibilities, decide between aggregation and composition by asking about life cycles, test whether a generalization is a real is-a, and compare a class diagram with a database diagram. Assignment 4, the class diagram, and Lab 02, the class diagram checker, are assigned this week and draw on both lectures. Their due dates are on the week overview. Start by reading your Assignment 3 use-case descriptions with a highlighter.

## Sources & further reading

- Dennis, Wixom and Tegarden, *Systems Analysis and Design: An Object-Oriented Approach with UML* (DWT): the structural modeling chapter, for objects, classes, attributes and operations, finding classes by textual analysis, brainstorming and patterns, and class diagram notation (confirm the chapter number and drawing conventions against your edition).
- Object Management Group, *Unified Modeling Language Specification*: the authoritative definition of the class notation used here, including compartments, visibility markers, multiplicity and derived attributes.
- Fowler, *Analysis Patterns: Reusable Object Models* (1997): a catalog of the analysis-level patterns mentioned in this lecture; the reservation and thing-and-history shapes here are simplified illustrations, not quotations from it.
- Pulse Fitness Case Packet v1.0, Assignment 3 (Use-Case Model) and Assignment 4 (Class Diagram): the facts and tasks behind the running example.
