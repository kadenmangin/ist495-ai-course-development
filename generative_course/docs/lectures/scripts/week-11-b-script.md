# Week 11 · Lecture B script: Data access layer: separation of concerns, mapping, ORM and CRUD

STATUS: deck-based
WORDS: 8264
RUNTIME: 60:30

## SEGMENT 1 [cold-open]: The week the database changed
### Scene 1  ·  00:00 to 01:05  ·  65 sec  ·  ~156 words
VISUAL: [slide] Title card, then a sketch of a code editor with the same query pasted into four files: a booking screen, a check-in console, a report and a waitlist job. A red line runs through the business rule "Basic members book off-peak only" in the middle of one of them.
MOTION: Title builds in on "Pulse Fitness"; the four copies of the query light up one by one on "four different places"; the red line draws on "business rule".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Say "lecture eleven B". Say "Structured Query Language, or SQL" on first use.
NARRATION: Picture the Pulse Fitness project in month five. The booking system works. Then a decision comes down from the steering group: the database is moving. Maybe to a cloud service, maybe because the fifth studio, Northside, needs it. A developer opens the code to make the switch and finds a problem. The query that loads a member's bookings, written in Structured Query Language, or SQL, is pasted into four different places. The booking screen, the check-in console, a report, and the waitlist job. Worse, the rule that Basic members may book only off-peak classes sits in the middle of one of those queries, tangled up with the table names. Changing the database now means editing business rules. Changing a business rule means touching storage code. Everything gets retested, and every change is nervous. This lecture is about how to prevent that situation, with one idea, called separation of concerns, and one layer, the data access layer.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:05 to 02:09  ·  65 sec  ·  ~156 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: a wall between two boxes, a parcel, a pair of scales, a table with arrows, a padlock.
MOTION: Each objective builds in on its number; the wall icon draws on "separation"; the padlock clicks shut on "injection".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Expand "DAL", "DTO" and "ORM" in the narration only once, here. Say "CRUD" as the word C, R, U, D.
NARRATION: By the end of this lecture you should be able to do five things. One, explain separation of concerns and list the five jobs of a data access layer, the DAL, saying what belongs in the business rules and what belongs at the storage boundary. Two, tell an entity from a data transfer object, a DTO, from a row in a table, and design a persistence class for a business class. Three, turn a class diagram into tables, including foreign keys, junction tables, the three ways to store a generalization, and the rule for cascading deletes. Four, compare writing SQL by hand with using an object-relational mapper, an ORM, and name what it costs you. And five, translate the four operations create, read, update and delete into parameterized SQL, explain how injection works, and put connections and transactions in the right layer. Lab five and the schema part of Assignment five lean on all of this.
TRANSITION: Cut.

## SEGMENT 3 [content]: Separation of concerns and the data access layer
### Scene 3  ·  02:09 to 03:11  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. Two boxes appear: "Business rules: who may book what" and "Storage: where bookings live". A wall icon is drawn between them. At the side, a wall socket drawn next to a lamp, with a sun and a power station both feeding it.
MOTION: The two boxes write in on "business rules" and "where bookings live"; the wall draws between them on "separation"; the sun and the power station swap on "does not care".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "separation of concerns" slowly. Spell "Basic" and "Premium" as membership tiers.
NARRATION: Start with a simple observation. Every piece of a program has reasons to change, and a well-built piece has one main reason. Take two facts about Pulse. A Basic member may book only off-peak classes while a Premium member may book any class. That is a business concern, and it changes when Pulse changes its pricing. Now the fact that bookings are stored in a table called bookings. That is a storage concern, and it changes when Pulse changes database or adds a studio. Separation of concerns means keeping those two apart, so that each can change without the other noticing. Here is an everyday picture. A lamp does not know whether the electricity behind the wall socket comes from the sun or from a power station. The socket is a stable interface, and everything behind it can be swapped. Your business classes should treat storage the same way.
TRANSITION: Dissolve.

### Scene 4  ·  03:11 to 04:12  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] The figure w11b-request-flow.svg builds from the top: four boxes, Screen, Domain layer, Data access layer, Database, with solid arrows going right and dashed arrows coming back. The data access layer box is highlighted.
MOTION: The four boxes appear left to right on "screen", "domain", "data access" and "database"; the solid arrows draw on "request"; the dashed arrows draw on "answer".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "data access layer, or DAL" on first use. Say "domain layer" as "problem domain layer".
NARRATION: In the layered design from Week eight, the problem domain layer holds the classes that model Pulse, Member, Booking, ClassSession and the rest. Below it sits the data management layer, and the part of that layer that the rest of the program touches is the data access layer, or DAL. Look at the figure. A request starts at a screen, passes through the domain, reaches the data access layer, and finally hits the database. The answer travels back the same way. At every boundary the data changes form. On the way in it is a request object, then a business object, then a SQL command. On the way back it is rows, then a business object again, then a summary built for the screen. The data access layer is the translator in the middle, and its whole value is that nobody else has to speak the database's language.
TRANSITION: Push.

### Scene 5  ·  04:12 to 05:14  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] Zoom into the five-job strip of the figure. The first two boxes light up in turn: "Connect and manage connections", "Build and run commands". Beside them, a small card with a booking query for member twelve.
MOTION: The first box lights on "connect"; the second lights on "build and run"; the query card slides in on "member twelve".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "member twelve". Say "SQL" as S, Q, L.
NARRATION: The DAL has five jobs, and it helps to know all five by name. The first is connecting and managing connections. Before any data moves, the layer has to open a link to the storage system, keep it healthy, and close it. We will give that a whole section later. The second job is building and running commands. For a relational database that means generating SQL and executing it. When the domain says, give me the bookings for member twelve, the DAL turns that sentence into a select statement, with the right table, the right filter and the right order, and sends it. The domain never sees the statement. It sees a list of bookings. If the storage were a document store instead, the same sentence would become a different command, and again the domain would not know. The command language is a storage detail, and the DAL owns it.
TRANSITION: Dissolve.

### Scene 6  ·  05:14 to 06:19  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The remaining three boxes of the strip light up in turn: "Map rows to objects and back", "Handle errors and exceptions", "Support transactions". Under the third, a small pair of arrows, cancel and promote, bracketed together.
MOTION: Boxes light on "map", "errors" and "transactions"; the bracket closes around the two arrows on "one unit".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "waitlisted" clearly.
NARRATION: Job three is mapping. A row has columns, and a business object has attributes and behavior. On the way in, the DAL reads a bookings row and builds a Booking object from it. On the way out, it takes a Booking and writes its status into the status column. Job four is handling errors and exceptions. Databases fail in particular ways, a duplicate email, a missing key, a dropped connection, and the DAL translates those into something the rest of the program can act on, like the message, that email is already registered. Job five is supporting transactions. Cancelling a booking and promoting the next waitlisted member are two writes, and they must succeed or fail as one unit. The DAL is where the code asks the database for that guarantee. Notice what is not on the list. Nothing here decides whether a member is allowed to book. The DAL moves data faithfully. It does not judge it.
TRANSITION: Dissolve.

### Scene 7  ·  06:19 to 07:27  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Two columns. Left, "Business policy rule" with examples: "Full class means Waitlisted", "Elite gets priority on the waitlist", "Basic books off-peak only". Right, "Data integrity rule" with examples: "A booking needs an existing member", "Email is unique", "Status is one of seven states". A test card below: "Would it still be true if pricing changed tomorrow?"
MOTION: Left examples write in on "business policy"; right examples write in on "data integrity"; the test card flips on "pricing changed tomorrow".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "data integrity" and "business policy". Say "Lab five".
NARRATION: Here is where students argue, so let me give you a test. There are two kinds of rules. A business policy rule says what Pulse wants. A full class means the booking is waitlisted. Elite members go first on the waitlist. Those live in the domain, where they can be read, tested and changed without touching storage. A data integrity rule says what the stored data must always satisfy. A booking must point at a member who exists. An email must be unique. A status must be one of the seven Booking states. Those live at the storage boundary, in the schema and the DAL, because every caller, including next year's report script, must obey them. When you are unsure, ask whether the rule would still be true if Pulse changed its pricing tomorrow. If yes, it is integrity. Lab five sits on this line. It has no separate domain, so its DAL plays both roles, and that is fine for a small lab.
TRANSITION: Push.

### Scene 8  ·  07:27 to 08:24  ·  56 sec  ·  ~136 words
VISUAL: [diagram-build] The bottom strip of the figure builds: a box "BookingStore, interface" owned by the domain, a box "BookingDal" with a hollow-triangle dashed arrow pointing to it, and a second box "FakeBookingStore" with the same arrow.
MOTION: The interface box appears on "the domain owns"; the realization arrow draws on "implements"; the fake box slides in on "no database at all".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "interface" and "implements". Spell "BookingStore" and "BookingDal".
NARRATION: One more design move makes the separation real. The domain owns an interface, call it BookingStore, that lists what it needs: find a booking, add a booking, list the bookings for a member. The data access class, BookingDal, implements that interface. The picture matters here. Calls flow toward the database, but the source-code dependency points the other way, at the domain, which is exactly the arrow direction you drew on the Week eight package diagram. The payoff is practical. Because the domain only knows the interface, you can write a second implementation, a FakeBookingStore that keeps bookings in a plain list. Now the booking rules can be tested in milliseconds, with no database running. And when the database changes, you rewrite BookingDal and nothing in the domain moves. That is separation of concerns paying you back.
TRANSITION: Dissolve.

### Scene 9  ·  08:24 to 08:48  ·  24 sec  ·  ~58 words
VISUAL: [slide] Three-line recap card: "One reason to change. Five DAL jobs: connect, run, map, handle errors, transactions. Policy in the domain, integrity at the boundary."
MOTION: Lines build on "one reason", "five jobs" and "policy".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. Keep business rules and storage mechanics apart so each has one reason to change. The data access layer has five jobs: connect, run commands, map data, handle errors, and support transactions. Policy rules live in the domain, integrity rules live at the storage boundary, and the domain owns the interface that the data access class implements.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Entities, DTOs and persistence classes
### Scene 10  ·  08:48 to 09:43  ·  56 sec  ·  ~135 words
VISUAL: [side-by-side] Left, a Booking domain class box with attributes and two operations. Right, a BookingDal box with four methods: get, add, list for member, save status. A line joins them labelled "one persistence class per domain class".
MOTION: The domain box draws on "domain class"; the DAL box draws on "persistence class"; the joining line draws on "one for each".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "data access and manipulation class, or DAM class". Spell "BookingDal".
NARRATION: Now the mapping step. The starting rule is simple. Every concrete problem domain class gets a matching persistence class, which your textbook calls a data access and manipulation class, a DAM class. Booking gets BookingDal. Member gets MemberDal. ClassSession gets SessionDal. The domain class knows its attributes and its behavior. It can confirm itself and cancel itself. The DAM class knows how to find one, save one and list some. Neither knows the other's inner workings, and that independence buys you reuse. The Booking class could be reused with a different storage format by writing a new DAM class. And the DAM class can be replaced without a single edit to the business rules. If a domain class ever starts to contain the word select or connection, that is the sign the mapping has leaked.
TRANSITION: Dissolve.

### Scene 11  ·  09:43 to 10:48  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left, two Booking objects labelled "booking forty-one seventy-two" with different status values, joined by an equals sign: same identity. Right, a row of the bookings table with the primary key highlighted.
MOTION: The two objects appear on "same booking"; the equals sign draws on "identity"; the primary key cell highlights on "primary key".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "entity" and "entity model". Say "four one seven two".
NARRATION: Let's define the first of two words people mix up. An entity is an object with an identity that persists through change. Booking four one seven two is still booking four one seven two after its status moves from Requested to Confirmed to Completed. If two Booking objects carry the same id, they describe the same booking, whatever else differs. Entities are what the domain reasons about, and they carry behavior. The rule that a Requested booking becomes Confirmed or Waitlisted when the capacity check completes lives on the Booking entity. The collection of entity classes and their relationships is the entity model, and for Pulse that is simply the problem domain part of the class diagram you built in Assignment four. Notice the identity. In memory, an object's identity is its place in the machine. In a table, a row's identity is its primary key. The mapping has to carry that key in both directions.
TRANSITION: Dissolve.

### Scene 12  ·  10:48 to 11:41  ·  53 sec  ·  ~129 words
VISUAL: [diagram-build] A mobile screen mock-up titled "My bookings" with three lines of text: class title, studio name, start time and status. Three small tables sit behind it, bookings, class_sessions, studios, with arrows converging into a single card labelled BookingSummaryDto.
MOTION: The screen draws on "my bookings"; the three tables slide in on "three tables"; the arrows converge on "flattens".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "data transfer object, or DTO". Spell "BookingSummaryDto".
NARRATION: The second word is data transfer object, or DTO. A DTO is a plain bundle of data created to cross a boundary. It has fields and no business behavior. There are four reasons to use one. First, the consumer's view is not the entity's shape. The My Bookings screen needs a class title, a studio name, a start time and a status. Those live in three tables and three entities. A BookingSummaryDto flattens them into exactly what the screen wants, so the screen does not have to know how the data is spread out. Second, entities hold more than the outside should see. An instructor's roster should show first names and check-in status, not every member's email address. A DTO carries only what is allowed to leave the building.
TRANSITION: Dissolve.

### Scene 13  ·  11:41 to 12:41  ·  60 sec  ·  ~145 words
VISUAL: [flow-animation] A BookingRequest card with a member id and a session id travels from the screen into the domain, where it is checked and a Booking entity is built; a stamp reads "validated". A crossed-out arrow shows the request going straight into a table.
MOTION: The card travels on "booking request"; the stamp lands on "validates"; the crossed-out arrow flashes on "never straight to a table".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "DTO" as D, T, O.
NARRATION: Third reason. A DTO is a stable contract. If the database team renames a column, the DAL and its mapper change, and the screen does not. Fourth, fewer and fatter requests are cheaper. One DTO assembled from one well-aimed query beats a screen that walks relationships and triggers a query at every step, which we will see go wrong in a few minutes. DTOs also travel inward. A BookingRequest holding a member id and a session id arrives from the screen. The domain validates it, loads or builds the entity it needs, applies the rules, and only then hands the entity to the DAL. The rule is firm. Never let raw request data write straight into a table. It must pass through the domain, because the domain is where the rules live, and a request that skips them has skipped the point of having layers.
TRANSITION: Push.

### Scene 14  ·  12:41 to 13:41  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] A three-column comparison table builds: Entity, DTO, Table row; rows for "Lives in", "Has behavior", "Shaped by", "Pulse example".
MOTION: Columns appear on "entity", "DTO" and "table row"; the behavior row highlights on "only the entity".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "table row" as two words.
NARRATION: Let's hold the three things apart, because muddling them is the most common source of messy layers. An entity lives in the domain layer, has behavior, and is shaped by the business model. Booking, with its status rules, is an example. A DTO lives at boundaries, the screen, the interface to another system, a report. It has no behavior, and it is shaped by what the consumer needs. BookingSummaryDto is the example. A table row lives in the database, has no behavior, and is shaped by the schema and by normalization. One row of the bookings table is the example. Same fact, three shapes, each with a different job. A team that returns entities straight to the screen finds, sooner or later, that someone changed an entity for a business reason and broke a screen, or exposed a field nobody meant to show.
TRANSITION: Dissolve.

### Scene 15  ·  13:41 to 14:01  ·  21 sec  ·  ~50 words
VISUAL: [slide] Recap card: "One persistence class per domain class. Entity: identity plus behavior. DTO: data for a boundary. Row: storage."
MOTION: Lines build on "persistence class", "identity" and "boundary".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Each domain class gets a persistence class that moves it between memory and storage. An entity has identity and behavior. A data transfer object carries data across a boundary and has no behavior. A table row is a third shape, and the data access layer translates between all three.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: SQL, ORM and the impedance mismatch
### Scene 16  ·  14:01 to 15:03  ·  62 sec  ·  ~149 words
VISUAL: [slide] Three stacked cards, from low to high level: "Plain SQL through a driver", "Query builder or light mapper", "Full ORM". An arrow on the side runs from "you see everything" at the bottom to "less code" at the top.
MOTION: Cards slide in from the bottom on "plain SQL", "light mapper" and "full ORM"; the side arrow draws on "less code".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "object-relational mapper, or ORM". Say "Hibernate", "SQLAlchemy" and "Entity Framework" exactly.
NARRATION: Now the big practical choice. How do you actually write the data access layer? There are three broad ways. The first is plain SQL through a database driver. Your code holds the SQL text, sends it through the driver, and builds objects from the returned rows by hand. The second is a query builder or light mapper, a small library that helps assemble statements and map rows, but leaves the design to you. The third is a full object-relational mapper, an ORM. You declare once how classes map to tables, and the tool generates the SQL. Well-known examples are Hibernate for Java, SQLAlchemy and the Django framework's built-in ORM for Python, and Entity Framework for the dot net platform. As you move up the stack you write less code and see less of what actually reaches the database. Keep that trade in mind, because it is the whole debate.
TRANSITION: Dissolve.

### Scene 17  ·  15:03 to 16:04  ·  61 sec  ·  ~147 words
VISUAL: [flow-animation] An ORM box in the middle. A Booking object goes in on the left with its status edited; an arrow shows the ORM noticing the change and emitting one UPDATE statement to a database on the right. Small labels appear around the box: "mapping declared once", "tracks changes", "one object per row", "loads on demand".
MOTION: The object enters on "edit the status"; the UPDATE emerges on "only what changed"; the four labels appear on "mapping declared once", "tracks changes" and "loads on demand".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lazy loading". Say "migrations".
NARRATION: What does an ORM actually do for you? Several things. You declare the mapping once, class to table, attribute to column, relationship to foreign key. The tool generates the statements. It tracks which loaded objects you changed, so when you commit, it writes only the changes, and not the whole object graph. It keeps one object per row within a session, so you do not end up with two objects that disagree about the same booking. It loads related objects on demand, which is called lazy loading, meaning a member's bookings are fetched only when your code first touches them. And many ORMs come with tooling for migrations, the scripted changes to a schema over time. All of that removes a great deal of repetitive code. It also moves the SQL out of your sight, and that is the part you have to keep an eye on.
TRANSITION: Dissolve.

### Scene 18  ·  16:04 to 17:14  ·  71 sec  ·  ~171 words
VISUAL: [side-by-side] A two-column table: Plain SQL on the left, ORM on the right, with rows for routine CRUD code, visibility, learning curve, switching databases, reports and bulk updates, query volume risk, injection safety. Green and amber marks appear in each cell.
MOTION: Rows write in on "routine code", "visibility" and "reports"; amber marks pulse on "query volume".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "bulk updates". Say "injection" slowly; it returns later.
NARRATION: Compare them honestly. For routine create, read, update and delete code, plain SQL means a lot of repetitive typing and an ORM means very little. For visibility, plain SQL shows you every statement, while an ORM hides them unless you turn on logging of the generated SQL. The learning curve for plain SQL is SQL and the driver. For an ORM it is SQL plus the ORM's own vocabulary and rules, which is more, not less. Switching database products is often a configuration change with an ORM, within limits, and a rewrite of dialect-specific statements with plain SQL. For reports and bulk updates across many rows, plain SQL is natural and an ORM is awkward, and most ORMs let you drop down to raw SQL for exactly that. The risks differ too. An ORM can quietly generate far more queries than you expected, and we will see an example in a moment. On injection, ORMs are safe by default for ordinary calls, plain SQL is safe only if you use placeholders.
TRANSITION: Dissolve.

### Scene 19  ·  17:14 to 18:22  ·  67 sec  ·  ~162 words
VISUAL: [diagram-build] A four-row timeline of one Pulse object travelling between worlds. Top: an object diagram with Member holding a list of Bookings. Bottom: two tables with a foreign key arrow pointing the other way, from bookings to members. A question mark sits between them: "who holds the link?"
MOTION: The object diagram draws on "holds a list"; the table diagram draws on "foreign key"; the arrow directions flip on "the other way round".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "impedance mismatch". Mention that Lecture eleven A introduced the term.
NARRATION: Lecture eleven A named the impedance mismatch. Mapping is where you pay for it, so let's look at the first three differences in detail. Identity. An object is identified by where it lives in memory, a row by the value of its key. The mapper has to connect those and avoid loading the same row into two objects that then drift apart. Inheritance. Objects have it, tables do not. Instructor and PersonalTrainer are kinds of StaffMember, and a table has no is-a relationship at all, so there are three standard workarounds, which we will meet shortly. And associations. In memory, a Member holds a collection of Bookings and you walk from one to the other by following a reference. In a table, the link is a foreign key stored on the other side, in the booking row, pointing back at the member. Going from a member to her bookings is a pointer hop in one world and a join in the other.
TRANSITION: Dissolve.

### Scene 20  ·  18:22 to 19:20  ·  58 sec  ·  ~141 words
VISUAL: [slide] Three cards: "Granularity: one object, several rows; or several objects, one row", "Behavior: confirm and cancel have no column", "Types: Decimal, DateTime, enumerations versus database types".
MOTION: Cards slide in on "granularity", "behavior" and "types"; a no-entry symbol lands on the confirm card on "no column".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "DateTime" as date time. Say "enumeration".
NARRATION: Three more differences. Granularity. One object can span several rows or tables, while several small objects, like a Money value or an address, may fit in two columns of one row. Behavior and encapsulation. Objects hide state behind operations, rows are open columns, and an operation like confirm or cancel corresponds to no column at all. It stays in the class. Types. A programming language has its own decimal, date-and-time and enumeration types, the database has its own, and the two do not line up one for one, so every mapping includes decisions about precision, time zones and allowed values. None of these six differences is a flaw you can remove. They are the price of the relational model's strengths, which Lecture eleven A listed. An ORM reduces the manual work of paying that price. It does not cancel the bill.
TRANSITION: Push.

### Scene 21  ·  19:20 to 20:24  ·  64 sec  ·  ~155 words
VISUAL: [flow-animation] A class roster screen with twenty booking lines. Beside it a query counter. One query fires for the bookings, then the counter ticks one by one, twenty times, as each line fetches its member separately, ending on "twenty-one". Then a second panel where a single join returns the whole roster and the counter shows "one".
MOTION: The first query fires on "the bookings"; the counter ticks on "each member separately"; the second panel replaces it on "one join".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N plus one". Say "twenty-one". Say "forty-one".
NARRATION: Now the classic trap, called the N plus one problem. Suppose a screen shows the roster for one class, twenty bookings, with each member's name. The code asks for the bookings. That is one query. Then, for each booking, it touches booking dot member dot name, and because relationships load lazily, each touch fetches that member on its own. Twenty more queries. Twenty-one round trips to the database for what a single join could return. Now scale it. A schedule screen for one studio shows about forty classes a week, with the instructor's name on each one. Loaded lazily, that is forty-one queries. Nobody wrote a bad loop. The ORM did exactly what it was told. The fixes are to ask the ORM to load the related rows in the same query, often called eager loading or a join, or to bypass the ORM for that read with a hand-written query that returns a DTO.
TRANSITION: Dissolve.

### Scene 22  ·  20:24 to 21:24  ·  60 sec  ·  ~144 words
VISUAL: [whiteboard] The Pulse whiteboard gains a decision card: "PBMS data access: ORM for routine entities, hand-written SQL for cross-studio reports. Look at the SQL it generates." Two small notes: "If we buy a package, the vendor already chose" and "Lab five uses plain SQL on purpose".
MOTION: The decision card writes in on "routine entities"; the second note appears on "if we buy"; the third on "on purpose".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "build or buy". Say "Lab five".
NARRATION: So which should Pulse choose? There is no universal winner, but there is a sensible plan. If Pulse builds the system, use an ORM for the routine entity work, the dozens of simple reads and writes where it saves the most typing, and keep hand-written SQL for the utilization reports, where you join and aggregate across studios and want complete control. And look at what the ORM generates. That habit alone catches most N plus one problems before they reach members. If the build or buy decision from Week eight goes to a packaged product, the vendor has already made this choice, and your job becomes understanding it well enough to ask good questions about performance and about how to extract your own data. Lab five uses plain SQL on purpose. You learn what the layer really does by writing it once by hand.
TRANSITION: Dissolve.

### Scene 23  ·  21:24 to 21:47  ·  23 sec  ·  ~56 words
VISUAL: [slide] Recap card: "Plain SQL: control. ORM: less code, hidden SQL. Six mismatches. Watch for N plus one."
MOTION: Lines build on "control", "hidden SQL" and "N plus one".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N plus one".
ROLE: recap
NARRATION: Recap. Plain SQL gives you control at the price of repetition. An ORM saves code at the price of hidden SQL and its own rules. The impedance mismatch has six sides: identity, inheritance, associations, granularity, behavior and types. And an abstraction that hides SQL does not hide its cost, so watch for N plus one queries.
TRANSITION: Dissolve.

## SEGMENT 6 [content]: From class diagram to tables
### Scene 24  ·  21:47 to 22:46  ·  59 sec  ·  ~142 words
VISUAL: [diagram-build] The figure w11b-class-to-tables.svg builds: three UML classes on top, Member, Booking and ClassSession. Dashed arrows labelled "maps to" drop to three tables below.
MOTION: The classes draw on "Member, Booking and ClassSession"; the dashed arrows drop on "maps to"; the table columns write in on "attribute becomes a column".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "primary key". Say "NOT NULL" as not null.
NARRATION: Time to do the mapping step for real. Here are three Pulse classes from the canonical model and the three tables they become. The rules are short, and if you apply them in order you can derive a schema from almost any class diagram. A concrete class becomes a table, so Member becomes members. Each attribute becomes a column, and you must choose a database type for every one. Email, a string, becomes a text column that is not null and unique. The class's identity becomes a primary key, usually a generated integer called id. A natural key such as email is a poor choice, because emails change. And operations become nothing at all. Confirm and cancel stay in the class. This is the schema derivation that Part C of Assignment five asks for, so keep these rules in front of you.
TRANSITION: Dissolve.

### Scene 25  ·  22:46 to 23:47  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left, Member one to zero-or-many Booking, read from the "one" end with a finger pointing. Right, two wrong designs crossed out: a members table with a booking_ids list cell, and a foreign key on both tables. Correct design: bookings with member_id, not null.
MOTION: The one end highlights on "from the one end"; the wrong designs cross out on "list in one cell"; the member_id column writes in on "many side".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "foreign key". Say "zero or many". Say "first normal form".
NARRATION: The rule people get backwards is where the foreign key goes. Read the association from the one end. One Member has zero or many Bookings, and each Booking has exactly one Member. A column can hold one value. So the booking row holds member id, and the member row cannot hold all my bookings. Foreign key on the many side, every time. The multiplicity at the one end also sets nullability. Because every booking has exactly one member, member id is not null. If the end were zero to one, the column would allow nulls. The classic mistake is a booking ids column on the members table holding a list. That breaks first normal form, which says a cell holds one value, and it leaves the database unable to enforce anything about those ids. Assignment five grades foreign key direction directly, so check each one against its multiplicity.
TRANSITION: Dissolve.

### Scene 26  ·  23:47 to 24:49  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] Member and ClassSession drawn with stars at both ends and a question mark in the middle. Then the Booking class slides into the middle; the two stars become one-to-many on each side. The bookings table appears with two foreign keys and a status column.
MOTION: The stars appear on "many to many"; the Booking class slides in on "already a class"; the two foreign keys light on "two foreign keys plus".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "junction table". Say "many-to-many".
NARRATION: Now the many-to-many case. One member books many sessions, and one session holds many members. A foreign key on either side cannot express that, so the link gets a table of its own, called a junction table. In the Pulse model the analysis already did the work, because the link was given a name and made a class. Booking is a full class with a status and a state machine, sitting between Member and ClassSession with a one-to-many on each side. So the bookings table is the junction table, holding two foreign keys plus the columns that belong to the link itself. When you derive your own schema, test every association for a star at both ends. If you find one with no class in the middle, you need a junction table, with a primary key that is either the pair of foreign keys or a generated id of its own.
TRANSITION: Push.

### Scene 27  ·  24:49 to 25:49  ·  60 sec  ·  ~145 words
VISUAL: [timeline] A timeline for one member and one Tuesday session: Confirmed, then Cancelled, then a new booking, Confirmed again. Below it, a unique constraint on member and session shown as a red barrier blocking the second booking.
MOTION: The three events appear on "cancel", "book again" and "confirmed again"; the red barrier drops on "unique"; it lifts on "partial".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "unique constraint" and "partial unique index".
NARRATION: A design decision hides in that table, and it is the kind that earns marks. The Booking state machine lets a member cancel and then book the same class again. Now suppose you declare a unique constraint on member id and session id together, to stop double bookings. The second booking fails, because the cancelled row is still there. So what rule do you actually want? Probably, at most one active booking per member per session. Some databases can enforce that with a partial unique index that applies only to rows whose status is not Cancelled. Others cannot, and then the rule has to be enforced in the domain, with a check before the insert. Either answer is defensible. A silent unique constraint that breaks rebooking is not. The skill here is reading a state machine and a schema together, and noticing where they disagree.
TRANSITION: Dissolve.

### Scene 28  ·  25:49 to 26:58  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] Left, a CHECK constraint listing the seven Booking states in a code block; right, a small booking_statuses lookup table with a foreign key. Below, a three-column table: class attribute, full-design column, Lab five column, with six rows.
MOTION: The CHECK block types in on "check constraint"; the lookup table slides in on "lookup table"; the rows of the three-level table appear on "three levels".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "CHECK constraint", "Lab five" and "full design".
NARRATION: The status column deserves care. The seven Booking states are a closed list, so enforce them. A check constraint is short and keeps the list in the table definition. A lookup table with a foreign key keeps the list as data, which suits lists that will grow, and it is one of the five file roles from Lecture eleven A turned into a table. Lab five's given schema has no check constraint. The allowed statuses are a set in the starter file, and your functions raise a value error for anything else. Holding the rule in the DAL, and optionally in the table too, is good defense in depth. Keep three views of one fact separate. The class has member id as a string. The full design has an id column with a generated integer. Lab five has the same id, but stores the session as plain text and leaves out the join date. Lab five is a simplification of the design, not a different design.
TRANSITION: Dissolve.

### Scene 29  ·  26:58 to 27:54  ·  56 sec  ·  ~136 words
VISUAL: [diagram-build] The figure w11b-generalization.svg builds: the StaffMember hierarchy at the top, then the single-table column appears with a role column and two nullable columns, highlighted in amber.
MOTION: The hierarchy draws on "StaffMember"; the single table appears on "one table for the whole hierarchy"; the nullable columns highlight on "nulls".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "discriminator". Say "Martin Fowler" once, as the source of the strategy names.
NARRATION: Next, generalization. A table has no is-a, so Instructor and PersonalTrainer need a workaround, and there are three standard ones. The names here follow Martin Fowler's catalog, and your textbook or ORM may use others, so check your vocabulary. The first is single-table. One table for the whole hierarchy, a discriminator column such as role to say which kind each row is, and nullable columns for the subclass attributes. For Pulse staff that is staff members with a role column, plus certifications, which is null for trainers, and hourly rate, which is null for instructors. It is simple. One read gets any staff member, no joins, and a query across all staff is easy. The costs are nulls in unused columns, and the fact that the database cannot easily say, certifications are required for instructors only.
TRANSITION: Dissolve.

### Scene 30  ·  27:54 to 29:03  ·  69 sec  ·  ~167 words
VISUAL: [diagram-build] The class-table and concrete-table columns of the figure appear. A highlighted foreign key from class_sessions.instructor_id points at the instructors table in the class-table column, and at the generic staff_members table in the single-table column with a question mark.
MOTION: The class-table column draws on "class-table"; the concrete-table column draws on "concrete-table"; the foreign key arrow redraws on "instructor id".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "class-table" and "concrete-table". Say "UNION" as union.
NARRATION: The second strategy is class-table. A table for the superclass and one for each subclass, with each subclass table keyed by a foreign key to the superclass. No nulls, and clean constraints, but you need a join to assemble one object, and inserting an instructor writes two tables, so it should run in a transaction. The third is concrete-table. One table per concrete class, each repeating the inherited columns, and no table for the superclass. That suits an abstract superclass you rarely query across, but you repeat columns, listing all staff needs a union, and nothing else can point at just any staff member. Which should Pulse choose? Single-table is defensible, two subclasses and one extra attribute each. But the figure shows its cost. A class session's instructor id must refer to an instructor, and a plain foreign key to the staff table cannot say that. The DAL has to check, or you choose class-table. Assignment five wants you to state your choice, so make it deliberately.
TRANSITION: Push.

### Scene 31  ·  29:03 to 30:08  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left, composition: Member filled diamond NotificationPreference, labelled "hypothetical", with ON DELETE CASCADE. Right, aggregation: Studio hollow diamond Equipment, with RESTRICT; below, Equipment to MaintenanceRecord with a lock icon labelled "history".
MOTION: The filled diamond draws on "composition"; the cascade label appears on "goes too"; the lock lands on "history".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ON DELETE CASCADE" as on delete cascade. Say "restrict".
NARRATION: Last mapping rule, and the one with the biggest consequences. Composition and aggregation tell you what to do when a row is deleted. In composition the part cannot outlive the whole, so the database can cascade. Delete the whole and its parts go too. In aggregation the parts exist independently, so deleting the whole should be refused, or should detach the parts. The canonical Pulse model has no composition. Studio to Equipment is aggregation, so removing a studio must not silently delete equipment records. Maintenance records are append-only history and must never vanish with their equipment. A retired machine gets a status, not a delete. To see cascade done right, imagine a hypothetical NotificationPreference owned by one member. It means nothing without its member, so cascade fits. Now Lab five. Delete member refuses when bookings exist. Think about the audit and history file roles, and about what Pulse could no longer answer if those rows vanished.
TRANSITION: Dissolve.

### Scene 32  ·  30:08 to 30:30  ·  22 sec  ·  ~53 words
VISUAL: [slide] Recap card: "Class to table, attribute to column, key on the many side, junction for many-to-many, three generalization strategies, cascade only for composition."
MOTION: Lines build on "key on the many side", "junction" and "cascade".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. A class becomes a table and an attribute a column. The foreign key goes on the many side, and a many-to-many needs a junction table, which in Pulse is the Booking table. Generalization has three strategies, single-table, class-table and concrete-table. And cascade deletes belong only where the part cannot outlive the whole.
TRANSITION: Dissolve.

## SEGMENT 7 [pause]: Pause and try: keys for personal training
### Scene 33  ·  30:30 to 33:00  ·  151 sec  ·  ~74 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card showing two associations: Member one to zero-or-many PersonalTrainingSession and PersonalTrainer one to zero-or-many PersonalTrainingSession, with the attributes scheduledTime and status. A countdown ring.
MOTION: The two associations draw one at a time on "member" and "personal trainer"; the ring fills across the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "personal training session".
NARRATION: Pause the video and try this. Pulse adds personal training. One member has many personal training sessions, and one personal trainer has many personal training sessions. Each session has a scheduled time and a status. Write the table for personal training sessions with its primary key and its foreign keys. Say which columns are not null, and whether you need a separate junction table between members and trainers. You have one hundred twenty seconds.
PAUSE: 120
QUESTION: Pulse adds personal training. Member "1" to "0..*" PersonalTrainingSession, and PersonalTrainer "1" to "0..*" PersonalTrainingSession. A session has scheduledTime and status. Write the personal_training_sessions table with primary key and foreign keys, say which columns are NOT NULL, and say whether a separate junction table between members and trainers is needed.
REVEAL: personal_training_sessions(id PK, member_id FK to members NOT NULL, trainer_id FK to the trainer's table NOT NULL, scheduled_time NOT NULL, status NOT NULL, with a CHECK or lookup for the states). Each foreign key sits on the many side. No extra junction table: the session class already sits between Member and PersonalTrainer, so its table is the junction. trainer_id points at staff_members under single-table, or at personal_trainers under class-table.
TRANSITION: Dissolve.

### Scene 34  ·  33:00 to 34:17  ·  77 sec  ·  ~185 words
VISUAL: [diagram-build] The answer builds as a table on the whiteboard: five columns with keys marked. Two arrows leave it: member_id to members, trainer_id to staff_members with a small label "or personal_trainers if class-table".
MOTION: Columns write in on "primary key", "member id" and "trainer id"; the arrows draw on "many side"; the alternative label appears on "class-table".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "personal training sessions" fully on first use.
NARRATION: Here is how that comes apart. The table needs its own primary key, an id. It needs two foreign keys, because it is the many side of both associations. Member id points at members and trainer id points at the trainer. Both are not null, because the multiplicity at the one end of each association is exactly one. A session without a member or without a trainer is not a session. Scheduled time and status are ordinary columns, and the status gets the same check constraint or lookup treatment as bookings. Did you add a junction table? You do not need one. The session is itself the link between a member and a trainer, with attributes of its own, exactly like Booking between Member and ClassSession. A junction table would only be needed if there were a star at both ends with no class between. Where does trainer id point? Under single-table, at the staff table, and the DAL must check the role. Under class-table, at the personal trainers table, which is precise. That is a decision you state, not a detail you drift into.
TRANSITION: Cut.

## SEGMENT 8 [content]: Connection management and transactions
### Scene 35  ·  34:17 to 35:24  ·  67 sec  ·  ~162 words
VISUAL: [chart] A simple line chart of "check-ins per minute" at one studio across a morning, flat and then spiking just before nine o'clock, labelled "illustrative shape". A row of small cylinders above it labelled "connections", with a hard limit line.
MOTION: The line rises on "just before nine"; connection cylinders fill on "each one is a session"; the limit line flashes on "a limited number".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "connection" and "session" carefully. State that the chart shape is illustrative.
NARRATION: Now the first DAL job in depth, connections. Opening a connection is not free. It takes a network round trip, authentication, and memory on the database server, and a server accepts only a limited number at once. Think of the front desk at Pulse. The case packet says a studio sees about one hundred eighty check-ins on a weekday and about two hundred fifty on a weekend, and it is reasonable to assume they bunch up just before a class starts. The shape on screen is an illustrative assumption, not data. A data access layer that opens a fresh connection for every statement wastes time during the rush, and one that never closes them eventually uses up the server's supply, and then the front desk stops working. Two practices handle this, and the first has a memorable name. Open late, close early. Acquire the connection at the last moment before you need it, and release it the moment the work is done.
TRANSITION: Dissolve.

### Scene 36  ·  35:24 to 36:31  ·  67 sec  ·  ~161 words
VISUAL: [flow-animation] A pool of five connection tokens in a tray. Requests borrow a token, use it, and return it. One request borrows a token and goes to sleep behind a "waiting for member to pay" speech bubble; the tray slowly empties and a queue of requests builds.
MOTION: Tokens leave the tray on "borrow"; they return on "give it back"; the sleeping request appears on "waits for something slow"; the queue grows on "leak".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "connection pool". The five tokens are an illustration, not a recommended pool size.
NARRATION: The second practice is the connection pool. A pool keeps a set of connections already open. Code borrows one, uses it, and returns it, so open and close become cheap, and the total stays under a limit. The size of the pool is a tuning decision. A small pool shared well beats a large pool of idle sessions. Now the failure to fear. A leak. A code path, very often an error path, borrows a connection and never returns it. Do that enough times and the pool is empty, and every new request waits in a queue. A close cousin is holding a connection while the program waits for something slow, like a member deciding whether to confirm payment. That connection is doing nothing, and others needed it. The cure is to use the language's construct that guarantees release, the with block in Python, try and finally, or using in dot net, so the connection goes back even when something throws.
TRANSITION: Dissolve.

### Scene 37  ·  36:31 to 37:34  ·  63 sec  ·  ~153 words
VISUAL: [screen-recording] The code editor showing a short cancel_and_promote function with two UPDATE statements inside a with block. Beside it a two-state diagram: "commit" and "rollback", with a lightning bolt between the two statements.
MOTION: The first update highlights on "cancels the booking"; the second on "promotes the next member"; the lightning bolt strikes on "the server stops".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "atomicity". Say "commit" and "rollback". Label the code "illustrative".
NARRATION: Now transactions. Cancelling a booking and promoting the next waitlisted member are two writes. If the server stops between them, a seat is empty and a waiting member never hears about it. A transaction wraps both so that either both persist, which is a commit, or neither does, which is a rollback. That is atomicity, the first of the ACID properties from Lecture eleven A, and the DAL is where your code asks for it. In Python's sqlite3 library, using the connection in a with block does it. If the block finishes, the changes commit. If anything raises, they roll back. One detail to remember. That with block commits or rolls back, but it does not close the connection. Closing is a separate job. Here the code is on screen as an illustration. What matters is the shape, two statements, one boundary around them, and no way to leave only half of it.
TRANSITION: Dissolve.

### Scene 38  ·  37:34 to 38:37  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left, a single DAL method update_booking_status with its own commit. Right, a service use case "cancel and promote" with one large bracket around three DAL calls. A scale labelled "who knows the use case?" balances between them.
MOTION: The small bracket draws on "one statement"; the large bracket draws on "one boundary"; the scale tips to the service on "knows the use case".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "unit of work". Say "isolation". Say "last seat".
NARRATION: Who owns the transaction boundary? A single DAL method like update booking status is one statement, so it can commit by itself, and Lab five requires each write function to commit before it returns. But a use case that spans several DAL calls, like cancel and promote, needs one boundary around all of them, and that boundary belongs to the service that knows the use case, not to any one DAL method. Part of designing a DAL is deciding whether its methods commit themselves or join a transaction someone else owns. One more property matters here. Isolation. Two members who both read, one seat left, at the same moment must not both get it. The check and the insert have to sit inside one transaction, and how the database keeps the second request out depends on the product and its settings. So read your database's documentation for that guarantee. Do not assume it.
TRANSITION: Dissolve.

### Scene 39  ·  38:37 to 39:46  ·  68 sec  ·  ~165 words
VISUAL: [slide] A four-item list builds: "Roll back on failure", "Let the constraint decide", "Do not leak internals", "Retry only what is safe". Beside it, a small box: "PRAGMA foreign_keys = ON".
MOTION: Items appear on "roll back", "constraint", "internals" and "safe to retry"; the pragma box pulses on "off by default".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "IntegrityError" as integrity error. Say "pragma foreign keys on".
NARRATION: Finally, errors. Databases fail in specific ways, a unique constraint is violated, a foreign key points nowhere, a connection drops, a lock times out. The DAL translates those into meaning the layers above can use. In Lab five an integrity error from the unique constraint on email becomes a value error with a clear message. Four habits keep this healthy. Roll back on any failure, so a half-finished unit of work never commits. Let the constraint decide. Checking, does this email exist, and then inserting leaves a gap where another request can insert the same email, so insert and catch the constraint error instead. Do not leak internals. The member sees, that email is already registered, not a table name. Log the detail for staff. And retry only what is safe to retry, like a read, never a blind repeat of a write that may have succeeded. One SQLite quirk. Foreign key enforcement is off by default and must be switched on for each connection.
TRANSITION: Dissolve.

### Scene 40  ·  39:46 to 40:07  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card: "Open late, close early. Pool and always release. Transaction equals unit of work, owned by the service. Translate errors, roll back."
MOTION: Lines build on "open late", "unit of work" and "translate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Open connections late and close them early, and use a pool with a construct that always releases. A transaction is a unit of work, and its boundary belongs to the service that knows the use case. And the DAL translates database errors, rolls back on failure, and lets constraints decide.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: where does the crash leave the data?
### Scene 41  ·  40:07 to 42:05  ·  119 sec  ·  ~69 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card with a three-step sequence: update the booking to Cancelled, update the waitlisted booking to Confirmed, insert an audit row. A lightning bolt after step two. A countdown ring.
MOTION: Steps appear one at a time on "cancel", "promote" and "audit"; the lightning bolt strikes on "crashes"; the ring fills across the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "audit row".
NARRATION: Pause the video and try this. A service cancels a booking, promotes the next waitlisted member, and then writes an audit row recording who cancelled. The server crashes right after the second step. First, what does the database contain if each statement committed on its own? Second, what does it contain if all three ran in one transaction? Third, which layer should own that boundary? You have ninety seconds.
PAUSE: 90
QUESTION: Cancel booking (1), promote the next waitlisted member (2), insert an audit row (3). The server crashes after step 2. What does the database hold if each statement committed alone? What if all three ran in one transaction? Which layer owns the boundary?
REVEAL: Committed separately: the cancellation and the promotion persist, the audit row is missing, so a later dispute cannot be proved. In one transaction: none of the three persist, nothing is half done, and the service can retry. The service that knows the use case owns the boundary, not any single DAL method.
TRANSITION: Dissolve.

### Scene 42  ·  42:05 to 43:08  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left, a database after the crash with separate commits: two changes saved, audit row missing, amber warning. Right, a database after the crash with one transaction: nothing changed, green tick, a retry arrow.
MOTION: The left panel draws on "committed separately"; the right panel on "one transaction"; the retry arrow draws on "retry".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "audit trail".
NARRATION: Here is the walkthrough. If each statement committed on its own, the first two are safe on disk when the crash comes. The booking is cancelled, the waitlisted member is confirmed, and the audit row never happened. Nothing is inconsistent in the sense that a constraint was violated, but Pulse has lost the one record that would settle a dispute about who cancelled and when. Silent gaps like that are worse than loud failures, because nobody knows to look for them. With one transaction around all three statements, the crash happens before the commit, so the database rolls the whole unit back. No cancellation, no promotion, no audit row. Everything is as it was, the service can retry, and the audit trail never disagrees with the bookings. The boundary belongs to the service, the layer that knows these three steps are one use case. A DAL method sees one statement and cannot know.
TRANSITION: Cut.

## SEGMENT 10 [content]: CRUD, SQL and injection
### Scene 43  ·  43:08 to 44:06  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] A four-row table builds: Create, Read, Update, Delete, each with its SQL word and the matching Lab five functions: create member and create booking; get member, list bookings and count by status; update member email and update booking status; delete member.
MOTION: Rows appear on "create", "read", "update" and "delete"; the SQL words highlight on "insert", "select", "update" and "delete" in turn.
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "CRUD" as the word. Say "INSERT", "SELECT", "UPDATE" and "DELETE" as words.
NARRATION: Now the part you will code in Lab five. Every persistent operation is one of four kinds, create, read, update and delete, which people shorten to CRUD. Each has a SQL statement. Create is insert, read is select, update is update, and delete is delete. In Lab five, create member and create booking run an insert. Get member, list bookings for a member, and count bookings by status run a select. Update member email and update booking status run an update. And delete member runs a delete. In object-oriented programs, these operations are implemented as methods in the data access layer, or in a service layer sitting above it, which then deal with the database on behalf of the objects. A few details turn those four statements into working code, and they are the details that cost students marks.
TRANSITION: Dissolve.

### Scene 44  ·  44:06 to 45:13  ·  67 sec  ·  ~162 words
VISUAL: [screen-recording] The Lab five starter file open at create_member and get_member. Callouts highlight "lastrowid" and the two return types: "None" for a missing member, an empty list for no bookings.
MOTION: The lastrowid callout appears on "reads it back"; the None callout on "nothing there"; the empty-list callout on "member with no bookings".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "last row id". Say "None" as none. Label the screen "starter file, illustrative".
NARRATION: Detail one. Create returns the new key. The database generates the id, so after the insert your function reads it back, in sqlite3 that is the cursor's last row id, and returns it. The caller needs it to refer to the new row. Detail two. Read has two kinds of empty, and you must decide which is which. Looking up one member by id and finding nothing means none, there is no such member. Listing the bookings of a member who has no bookings means an empty list, because the answer is a collection that happens to be empty. Mixing those up creates bugs that surface far from the cause. Lab five's docstrings already tell you which to return for each function, so read them as part of the specification. Also look at how list bookings is ordered by id. A select without an order by gives rows in no promised order, and a test that expects an order will eventually fail.
TRANSITION: Dissolve.

### Scene 45  ·  45:13 to 46:15  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] A bookings table with four rows. A statement "UPDATE bookings SET status = Cancelled" with no WHERE clause turns every row red. Then the same statement with "WHERE id equals question mark" turns one row amber. A counter reads "rows changed: one".
MOTION: All rows turn red on "no where clause"; one row turns amber on "targeted update"; the counter appears on "how many rows changed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "WHERE clause". Say "row count". Say "state machine".
NARRATION: Detail three. Update and delete need a where clause, and a row count. An update of bookings, setting status to Cancelled, with no where clause, cancels every booking at all four Pulse studios. Always aim the statement at one row, usually by its key. And after a targeted update, check how many rows changed. Zero means the target did not exist, and your function should say so, which is exactly what the lab's value errors for missing members and bookings are asking for. Detail four. Delete does not always mean delete. When a member cancels a booking, the business meaning is Cancelled, and the Booking state machine says so. The right SQL is an update of the status column, which keeps the history Pulse needs for no-show and billing questions. Real delete statements are for rows that should genuinely cease to exist, and for people and bookings that is rare.
TRANSITION: Push.

### Scene 46  ·  46:15 to 47:19  ·  64 sec  ·  ~155 words
VISUAL: [screen-recording] The crud-sql widget on the page. Read is selected, Unsafe mode on, and the attack example chosen: x apostrophe OR apostrophe one apostrophe equals apostrophe one. The Run button is pressed and the request travels through the four stations. The database card shows all three members highlighted.
MOTION: The attack chip is clicked on "the typed email"; the packet travels on "joined into the statement"; all rows highlight on "every member".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Say "SQL injection". Say "crud-sql widget". Spell the attack text on screen.
NARRATION: Now the most important safety rule in this lecture. Never build SQL by pasting values into a string. Build it with placeholders. Here is the widget from this page, in unsafe mode. The data access layer takes whatever the member typed into the email box and joins it into the statement. A member types an apostrophe, the letters OR, and a condition that is always true. Watch the highlighted text. It was meant to be data, and the database parses it as SQL. The where clause becomes true for every row, and every member comes back, names and emails, which at Pulse means roughly nine thousand people. That is SQL injection. The database cannot tell which part of the string was the programmer's SQL and which part was somebody's text. A comment marker can cut off the rest of the statement, and an attacker can supply a condition that replaces your own where clause entirely.
TRANSITION: Dissolve.

### Scene 47  ·  47:19 to 48:30  ·  70 sec  ·  ~170 words
VISUAL: [side-by-side] Left, the unsafe code line with an f-string, the typed text highlighted amber. Right, the safe line with a question mark placeholder and the value in a separate tuple, highlighted green. Below, the widget in Safe mode returning zero rows.
MOTION: The unsafe line draws on "pasted"; the safe line draws on "travel separately"; the zero-rows result appears on "just a strange email".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "parameterized query". Say "allow-list". Say "O'Neil" as Oh-Neil.
NARRATION: A parameterized query fixes this by structure, not by cleverness. The database parses the statement first, with a placeholder where each value goes, and so fixes its shape. The values arrive afterwards as data and can never be reinterpreted as SQL. So that same attack text is just a strange email that matches nothing. Three more points. Placeholders stand for values, not for table or column names, so if a name must vary, such as a sort column, choose it from a fixed allow-list in your code. Second, the quote that breaks an attack also breaks honest input. A member named O'Neil crashes the unsafe version, so unsafe SQL is a correctness bug before it is a security hole. Third, an ORM binds parameters for ordinary calls, but its raw-SQL escape is as vulnerable as anything else if you paste strings into it. Add validation in the domain and a database account that cannot drop tables. In Lab five, an f-string query costs you points even if every test passes.
TRANSITION: Dissolve.

### Scene 48  ·  48:30 to 49:28  ·  58 sec  ·  ~141 words
VISUAL: [diagram-build] A stack on the whiteboard: Screen at the top, then "BookingService: use cases", then "BookingDal: CRUD", then Database. The service box lists the steps of "book a class": read member, read session, count seats, apply rules, insert booking, write audit row, all inside one bracket. A crossed-out arrow runs from Screen directly to the DAL.
MOTION: The service steps write in on "read the member", "count the seats" and "insert the booking"; the bracket closes on "one transaction"; the crossed-out arrow flashes on "never directly".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "use case" and "service layer".
NARRATION: Where does CRUD live? CRUD methods live in the data access layer, each with one clear job. Create member runs one insert. Get member runs one select. The service layer sits above and holds the use cases, and use cases are not CRUD. Book a class is not a create. It reads the member and the session, counts the seats taken, applies the tier and capacity rules, inserts the booking in the right state, and maybe writes an audit row. The service orchestrates several CRUD calls inside one transaction and applies the policy. The screen talks to the service, never directly to the DAL, so no screen can skip a rule. In a small application the service can be thin. But this separation is what lets you test the rules without a database, and replace the database without touching the rules.
TRANSITION: Dissolve.

### Scene 49  ·  49:28 to 49:54  ·  26 sec  ·  ~62 words
VISUAL: [slide] Recap card: "CRUD to INSERT, SELECT, UPDATE, DELETE. Key back on create; WHERE and row count on update and delete. Placeholders always. Service owns use cases."
MOTION: Lines build on "CRUD", "row count" and "placeholders".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Create, read, update and delete map to insert, select, update and delete. Return the key on create, always aim updates and deletes with a where clause and check the row count, and remember that cancel is an update. Use placeholders for every value to prevent injection. And let the service layer own use cases while the data access layer owns CRUD.
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: book a class, end to end
### Scene 50  ·  49:54 to 50:47  ·  53 sec  ·  ~128 words
VISUAL: [whiteboard] The running whiteboard is revisited and a new section opens: "Book a class". A scenario card builds: Priya, Premium member, Tuesday six p.m. Cycling at Uptown, capacity twenty, nineteen seats taken, with a label "assumed" on the nineteen and "illustrative" on the ids.
MOTION: The scenario card writes in on "Priya"; the capacity appears on "capacity of twenty"; the assumed label stamps on "assume nineteen".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Priya" as PREE-ya. Say all numbers as words. State that identifiers are illustrative.
NARRATION: Let's put the lecture to work. We follow one request through every layer, then derive the tables behind it. Priya is member two, and her Premium tier allows any class. She taps Book on Tuesday at six in the evening for Cycling at Uptown. The case packet gives an average class capacity of twenty, and for this walkthrough we assume nineteen seats are already taken. The identifiers are illustrative. As we go, track three things. Which layer is acting. What artifact is travelling, a request, an entity, a statement or a summary. And which promise the design is keeping, because by the end you should see that every constraint in the case packet that touches data is met by a specific decision in this flow, not by luck.
TRANSITION: Dissolve.

### Scene 51  ·  50:47 to 51:47  ·  60 sec  ·  ~145 words
VISUAL: [flow-animation] The figure w11b-request-flow.svg is animated: a BookingRequest card with member two and session forty-one leaves the screen, enters the Domain box, and a bracket labelled "unit of work" opens. Two read arrows go to the DAL and return a Member card and a ClassSession card.
MOTION: The request card moves on "booking request"; the bracket opens on "unit of work"; the two reads return on "member" and "session".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "BookingRequest" and "BookingService". Say "forty-one".
NARRATION: Step one. The screen builds a BookingRequest, a data transfer object holding member id two and session id forty-one, and sends it to the service. Step two. BookingService book class starts one unit of work and validates the request, both ids must be whole numbers. A request that fails here never reaches storage. Step three. The service asks the DAL for what it needs. A select of id, name and email from members where id equals a placeholder returns a Member entity. A similar select returns the ClassSession, with its capacity of twenty. Notice who is doing what. The service says, get me member two. It never writes the statement. The DAL builds the SQL with a placeholder, binds the value two separately, runs it, and maps the row into an entity. The domain receives an object and has no idea a table was involved.
TRANSITION: Dissolve.

### Scene 52  ·  51:47 to 52:50  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] The Booking state machine fragment appears: Requested with two outgoing transitions on capacityChecked, one guarded "seats available" to Confirmed, one guarded "class full" to Waitlisted. Beside it a SQL card with the count query and the number nineteen highlighted, then the comparison "nineteen is less than twenty".
MOTION: The count query appears on "count the seats"; the number lights on "nineteen"; the Confirmed transition highlights on "seats available".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "capacityChecked". Say "state machine". Say "status in Confirmed or CheckedIn".
NARRATION: Step four. The service needs to know how many seats are taken, so the DAL runs a count of bookings where the session id matches and the status is Confirmed or CheckedIn. Which statuses hold a seat is a domain rule, and it is worth writing down. The answer comes back as nineteen. Step five happens in the domain, and the DAL is not involved. The service checks that Priya's tier allows the class. Then it compares nineteen with capacity twenty. Seats are available, so the Booking state machine moves Requested to Confirmed on capacity checked. If the count had been twenty, the same event would have taken the other branch, to Waitlisted, and nothing else in the flow would change. That is the payoff of separation. The rule that decides between the two branches lives in one place, readable from the state diagram, and the storage code does not know it exists.
TRANSITION: Dissolve.

### Scene 53  ·  52:50 to 53:52  ·  62 sec  ·  ~149 words
VISUAL: [flow-animation] The insert statement appears in the DAL box with four placeholders and four bound values. A commit stamp lands. A BookingSummaryDto card flows back to the screen showing "Cycling, Uptown, six p.m., Confirmed". Then two side panels: a crash before the stamp ending in a rollback, and two requests colliding at nineteen with one turned away.
MOTION: The insert appears on "write the booking"; the commit stamp lands on "commits"; the summary card flows on "summary"; the collision panel appears on "arrive together".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "BookingSummaryDto". Say "rollback" and "isolation".
NARRATION: Step six. The DAL inserts the booking, member id, session id, status and created time, with all four values bound, and returns the new id. Step seven. The service commits the unit of work. Step eight. The domain builds a BookingSummaryDto with the class title, the studio, the start time and the status Confirmed, and the screen shows it. Two variations are worth reasoning through. If the server crashes after step six but before step seven, the rollback leaves no half-booking behind. And if two members tap Book at the same moment, both seeing nineteen, steps four to seven must run as one isolated transaction, so only one of them is told Confirmed and the other is waitlisted. How the database enforces that isolation depends on the product and its settings. That is a question you take to the database documentation, or to the vendor, rather than assume away.
TRANSITION: Dissolve.

### Scene 54  ·  53:52 to 54:51  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] A four-row decision table on the whiteboard: members, studios, class_sessions, bookings, with columns for keys and decisions. Highlights fall on "email unique", "studio is a foreign key", "instructor id" and "restrict, not cascade".
MOTION: Rows write in on "members", "studios", "class sessions" and "bookings"; the highlights fall on the four decisions in turn.
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "class sessions". Say "restrict".
NARRATION: Now the tables behind that flow, using the mapping rules. Members has an id primary key, and its email is unique, so a duplicate registration is refused by the database itself. Studios has an id, and that is all it needs. Class sessions has its own id, a foreign key to studios, because one studio has many sessions, and a foreign key for the instructor. Its booking count is derived, so we compute it with a count instead of storing it, and we never have to keep a stored count correct. Bookings is the junction table. It has two foreign keys, a status constrained to the seven states, and a created time. Deleting a member or a session is restricted, not cascaded, because a booking is history. Membership, Equipment, MaintenanceRecord and PersonalTrainingSession follow the same rules, and deriving them is your Assignment five work.
TRANSITION: Dissolve.

### Scene 55  ·  54:51 to 55:52  ·  61 sec  ·  ~148 words
VISUAL: [slide] A closing checklist builds, each line ticked against a case packet constraint: "Add Northside: a new row in studios", "No lost bookings: restrict plus status, not delete", "No overfilled classes: count and insert in one transaction", "Staff: single-table, role column, DAL checks instructor". A badge reads "Lab five: start with connect and init schema".
MOTION: Lines tick on "Northside", "lost bookings" and "overfilled"; the badge appears on "Lab five".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Northside". Say "single-table".
NARRATION: Finally, check the design against the case packet. The requirement that the model add the fifth studio, Northside, without a redesign is met because the studio is a foreign key, so Northside is a new row, not a schema change. No lost bookings during conversion is met by restrict rules and a status column that records a cancelled booking instead of deleting it. The complaint about classes that silently overfill is met by running the count and the insert in one transaction. And for staff, we chose single-table with a role column, accepting that the DAL must check that an instructor id really refers to an instructor. That cost is written down, with the alternative, class-table, beside it. Every requirement that touches data was met by a named decision. For Lab five, begin with connect, init schema, and the member functions, and use placeholders from your first line.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 56  ·  55:52 to 56:45  ·  53 sec  ·  ~128 words
VISUAL: [side-by-side] Two cards. Left: "SQL inside the domain class" with a red cross over a Booking class containing a SELECT. Right: "SQL built with an f-string" with a red cross over a string join. Corrections: "SQL stays in the DAL behind an interface" and "Placeholders for every value".
MOTION: The red crosses stamp on "domain class" and "joining strings"; the corrections slide in on "behind an interface" and "every value".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "f-string" as F string.
NARRATION: Let's close with the mistakes that cost marks and cost projects. The first is writing SQL inside a domain class or a screen handler. Then changing the database means editing business rules, which is the nightmare from the start of this lecture. Keep SQL in the DAL and reach it through an interface the domain owns. The second is building SQL by joining strings. That is the cause of injection and also of crashes on honest names like O'Neil. Use placeholders for every value, and an allow-list when a name has to vary. In Lab five this is a flat deduction from the code quality score, and in real systems it is how data leaks. If you remember one thing from today's mistakes, make it this second one.
TRANSITION: Push.

### Scene 57  ·  56:45 to 57:45  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left: a members table with a booking_ids list cell, crossed out; correct: bookings with member_id. Right: a connection token being held by a sleeping request, crossed out; correct: with block returning it.
MOTION: The list cell crosses out on "list of ids"; the correct table appears on "many side"; the sleeping token crosses out on "slow work".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "many side".
NARRATION: Third, putting the foreign key on the wrong side of a one-to-many, or storing a list of ids in one column. The key goes on the many side, and a many-to-many needs a junction table. Read each association from the one end and check your column against it. Fourth, holding connections open across slow work, or leaving one open on an error path. Open late, close early, and use a construct that guarantees release, because the failure shows up under load, at the worst moment, on the Saturday morning rush. Neither of these mistakes shows up in a quick demo. Both of them show up in production. That is why they appear on a list. They are the errors that pass casual testing and fail when real traffic arrives, so you have to catch them by design review, with the diagram in front of you.
TRANSITION: Dissolve.

### Scene 58  ·  57:45 to 58:39  ·  53 sec  ·  ~129 words
VISUAL: [side-by-side] Left: an entity with every field flowing straight to a phone screen, crossed out; correct: a DTO with four fields. Right: a hidden query counter at forty-one next to an ORM logo, crossed out; correct: the logged SQL on screen.
MOTION: The entity-to-screen arrow crosses out on "straight to the screen"; the DTO appears on "shape a DTO"; the log panel opens on "look at the SQL".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "DTO".
NARRATION: Fifth, returning entities straight to the screen, and treating an ORM as magic. Shape a DTO for each consumer, so a change to an entity does not break a screen and nothing leaks that should not. And look at the SQL your ORM generates, because the abstraction hides the cost but does not remove it. A page that quietly runs forty-one queries is a design defect, not bad luck. All five mistakes share a root. Someone let one layer reach across a boundary because it was convenient that day. The layers, the interfaces, the placeholders and the transaction boundaries are all ways of keeping each concern in its own place, and every shortcut across them borrows against a future change that will come due when you least want it.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 59  ·  58:39 to 59:35  ·  56 sec  ·  ~136 words
VISUAL: [slide] A summary card with six lines: separation of concerns and five DAL jobs; entities, DTOs and rows; SQL versus ORM; class to tables; connections and transactions; CRUD and injection.
MOTION: Lines build on "five jobs", "DTOs", "tables", "transactions" and "placeholders".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Say "DTO" and "ORM" as letters.
NARRATION: Let's pull it together. Separation of concerns keeps business rules independent of storage, and the data access layer has five jobs, connect, run commands, map data, handle errors and support transactions. Each domain class gets a persistence class, and entities, DTOs and table rows are three different shapes. Plain SQL gives control, an ORM saves code at the price of hidden queries and the impedance mismatch. A class diagram becomes tables by rule, foreign keys on the many side, a junction table for many-to-many, one of three strategies for generalization, and cascade only where the part cannot outlive the whole. Open connections late, close them early, and wrap each use case in a transaction. And CRUD becomes insert, select, update and delete, where delete often means a status update, and every value goes through a placeholder.
TRANSITION: Dissolve.

### Scene 60  ·  59:35 to 60:30  ·  55 sec  ·  ~132 words
VISUAL: [slide] Preview card for Lecture twelve A, "Human-computer interaction layer: interface principles, navigation, input and output", with three icons: a screen, a menu path, a keyboard and a printout. Badges read "Lab five" and "Assignment five".
MOTION: The icons build on "interface principles", "navigation" and "input and output"; the badges appear on "Lab five" and "Assignment five".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture twelve A". Say "human-computer interaction, or HCI".
NARRATION: Next time is lecture twelve A, the human-computer interaction layer, covering interface principles, navigation, and input and output. Today's work feeds straight into it. The DTOs you shaped are what the screens will display and collect, and the validation you placed in the domain is what keeps those screens honest. Two pieces of your own work start now. Lab five, the CRUD and DAL prototype with SQLite, is assigned this week, and its due date is on the week overview. Begin with connect, init schema and the member functions, and use placeholders from the start. Assignment five, Architecture and Data Design, is also assigned this week. Start with Part C, the schema and normalization questions, using the mapping rules from today and your own Assignment four class diagram. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Data access layer: separation of concerns, mapping, ORM and CRUD", Week 11 Lecture B
- Separation of concerns: "business rules" and "storage" with a wall between them; the socket-and-lamp analogy
- The five DAL jobs: connect and manage connections, build and run commands, map data to objects and back, handle errors and exceptions, support transactions
- Policy versus integrity rules, with the test "Would it still be true if pricing changed tomorrow?"
- Entity versus DTO versus table row comparison, with BookingSummaryDto and BookingRequest examples
- Plain SQL versus ORM table, the six impedance mismatches, and the N plus one count: twenty-one queries versus one
- Mapping rules: class to table, attribute to column, key on the many side, junction table, three generalization strategies, composition and cascade
- The three-level mapping: class attribute, full-design column, Lab five column
- Connection rules: open late, close early, pool, always release; commit and rollback around cancel and promote
- CRUD to INSERT, SELECT, UPDATE and DELETE with Lab five function names, and the unsafe versus safe query with the attack text
- Worked example steps one to eight for booking Priya into Cycling at Uptown, with nineteen of twenty seats taken marked "assumed"
- Pause cards: keys for personal training sessions, and where the crash leaves the data

## ASSETS NEEDED
- Export the three diagrams from the site: w11b-request-flow.svg, w11b-class-to-tables.svg and w11b-generalization.svg
- Screen-record the crud-sql widget: Read in Unsafe mode with the Attack example, the same in Safe mode, Create with the Attack example showing the Confirmed row, Update with the Apostrophe example, and Delete with "3 OR 1=1" in both modes
- Screen-record the Lab five starter dal.py file and a terminal running the Lab five tests, for the CRUD and connection scenes
- Build the running Pulse Fitness whiteboard: the business rules and storage boxes, the decision card for ORM and SQL, the book-a-class scenario and the four-row table decision table
- Animated flows: the request travelling through four layers, the query counter for N plus one, the connection pool tray with a leak, and the crash before and after a commit
- B-roll or illustrations: a wall socket with a lamp, a busy front desk before a nine o'clock class, a tablet check-in kiosk, a server rack

## CHAPTER LIST
- 00:00 Cold open: The week the database changed
- 01:05 What you will be able to do
- 02:09 Separation of concerns and the data access layer
- 08:48 Entities, DTOs and persistence classes
- 14:01 SQL, ORM and the impedance mismatch
- 21:47 From class diagram to tables
- 30:30 Pause and try: keys for personal training
- 34:17 Connection management and transactions
- 40:07 Pause and try: where does the crash leave the data?
- 43:08 CRUD, SQL and injection
- 49:54 Pulse Fitness worked example: book a class, end to end
- 55:52 Common mistakes
- 58:39 Summary and what comes next

