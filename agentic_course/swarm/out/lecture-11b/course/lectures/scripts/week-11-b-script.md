# Week 11 · Lecture B script: Data access layer: separation of concerns, mapping, ORM and CRUD

STATUS: deck-based
WORDS: 8005
RUNTIME: 58:42

## SEGMENT 1 [cold-open]: The roster that asked twenty-one questions
### Scene 1  ·  00:00 to 01:06  ·  66 sec  ·  ~160 words
VISUAL: [slide] Title card, then a photo placeholder of a front-desk tablet showing a roster screen with a loading spinner, and a small counter that climbs to twenty-one.
MOTION: Title builds in on "Pulse Fitness"; the spinner appears on "spins"; the counter climbs on "twenty-one questions".
AVATAR: Full-screen presenter for the first sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" and "Riverside" exactly. Say "lecture eleven B".
NARRATION: It is Saturday morning at the Riverside studio, and the six o'clock cycling class is full. The front-desk associate opens the roster on her tablet, and the screen spins. Not for long, a second or two, but she has twenty members in line, and a second or two is a long time at a desk. A developer later opens the log and finds something odd. Opening one roster asked the database twenty-one separate questions. One question for the list of bookings, and then one more for each member's name, as the screen drew each row. Nothing was broken. Every answer was right. The design was just wrong, in a place nobody had decided on purpose. Today is about that place, the layer between the business rules and the database. We will learn how to build it so that mistakes like this are easy to see, and so that changing the database is a one-place job. This is lecture eleven B.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:06 to 02:08  ·  62 sec  ·  ~149 words
VISUAL: [slide] Five objectives appear one at a time on a clean card with small icons: layers, a class turning into a table, a box labeled DTO, a pair of scales for ORM versus SQL, and four letters C, R, U, D.
MOTION: Each objective builds in on its number; the icons pop in on "separation of concerns", "foreign keys" and "create, read, update and delete".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "data transfer object" and "object-relational mapping" in full on first use. Say "S Q L" as Structured Query Language.
NARRATION: By the end of this lecture you should be able to do five things. One, explain separation of concerns and list what a data access layer is responsible for, including the work it must refuse to do. Two, map Pulse Fitness classes, associations and a generalization onto tables, with foreign keys and not-null rules in the right places. Three, tell an entity from a data transfer object and say which one a screen should receive. Four, compare object-relational mapping tools with hand-written Structured Query Language, and spot two classic defects, the twenty-one query roster and SQL injection. Five, turn create, read, update and delete requests into safe statements, and say which layer owns the transaction. This connects to this week's work directly. Lab five asks you to build a small data access layer over SQLite, and Assignment five asks for a schema derived from your Assignment four class diagram.
TRANSITION: Cut.

## SEGMENT 3 [content]: Separation of concerns and the data access layer
### Scene 3  ·  02:08 to 03:14  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] Three stacked cards appear: "Screen", "Booking rules", "Storage". Next to each, a small sticky note naming who asks for changes: the app designer, the studio managers, the technical team.
MOTION: Cards build on "screen", "waitlist policy" and "database product"; a red tangle line draws across all three on "one class".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "separation of concerns" slowly. Spell "Pulse Fitness".
NARRATION: Start with a plain question. Why does code change? At Pulse Fitness there are at least three reasons, and they come from three different people. The app designer wants a new look for the booking screen. The studio managers decide how Elite members get priority on the waitlist. And the technical team moves the data to a different database product, or adds a column. Those are three separate reasons to change, which we call concerns. Now imagine one class that draws the button, applies the waitlist rule and writes the query. Every change in the list could break the other two jobs. A wording change on a button could break a query. A new column could break the screen. Separation of concerns is the habit of giving each reason to change its own home, so that a change in one place does not ripple through the others. Everything else today is a way of building that habit into the data layer.
TRANSITION: Dissolve.

### Scene 4  ·  03:14 to 04:18  ·  63 sec  ·  ~153 words
VISUAL: [slide] A column labeled "Data access layer" with five numbered jobs: connect, run statements, map, translate errors, take part in transactions. A Pulse example sits beside each.
MOTION: Jobs appear one at a time on "connect", "map", "translate" and "transactions".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "data access layer" first, then "D A L". Say "data access and manipulation classes" once, as the textbook's name.
NARRATION: The home for the storage concern is the data access layer, which people shorten to DAL. Your textbook calls its classes data access and manipulation classes, and many teams call one of them a repository. Whatever the name, it has five jobs. First, it connects. It opens a connection to the database, reuses it, and closes it. Second, it runs statements. For each request it writes and executes the Structured Query Language, or the commands of whatever store you chose. Third, it maps. A row comes back as columns and values, and the layer turns it into an object, and the other way around when saving. Fourth, it translates errors. When the database complains about a duplicate email, the layer raises an error the rest of the system understands. And fifth, it takes part in transactions, so that several changes can succeed or fail together. Five jobs, all about storage, and nothing else.
TRANSITION: Dissolve.

### Scene 5  ·  04:18 to 05:24  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left: a repository method named "add" with a green tick. Right: a repository method named "addIfPriyaIsAllowedToBook" with a red cross and a speech bubble reading "Who decided that?".
MOTION: The green tick lands on "stores"; the red cross lands on "decides"; the bubble pops on "second copy".
AVATAR: Picture-in-picture bottom-right, a little stern.
CAPTION NOTES: Spell "Priya" exactly.
NARRATION: What the layer must not do matters just as much. It does not decide whether Priya may book the cycling class. It does not decide which booking status comes next. It does not choose the words on the confirmation screen. Those are business and interface concerns, and they have homes of their own. Here is how this goes wrong. A team adds a little rule to a repository method, because that is where the data is. Is the member's tier high enough? Is the class full? A month later, the booking service has the same rule, written slightly differently, because someone did not know the first one existed. Now there are two copies of the rule, and the day they disagree, a member gets a confirmation and no seat. A data access layer that makes decisions has become a second domain layer. Keep it humble. It stores and fetches what it is told, and the rules stay where the business lives.
TRANSITION: Dissolve.

### Scene 6  ·  05:24 to 06:29  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] The figure w11b-dal-structure.svg builds in four steps: BookingService, the interface BookingRepository, the class SqlBookingRepository with a hollow-triangle realization arrow, then the database.
MOTION: The service box draws on "service"; the dashed arrow draws on "depends on an interface"; the hollow triangle draws on "realizes"; the outlines fade in on "only class that contains SQL".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "BookingRepository" and "SqlBookingRepository" exactly. Say "S Q L".
NARRATION: Here is the structure that makes the separation real. On the left, a service class in the problem domain, BookingService. It carries out a use case, such as Book a Class. It depends on an interface called BookingRepository. An interface is a list of promises in domain terms: add a booking, get a booking, update a status, list a roster. On the right, a class called SqlBookingRepository realizes that interface, which is the hollow triangle on a dashed line. It is the only class that contains SQL, and it holds the connection. The service never sees a table name. So when Pulse changes databases, you write a new implementation, or edit this one, and the service does not change. A bonus: in a test, you can hand the service a fake repository that keeps bookings in a list. Lecture eight A listed BookingRepository in the data management layer, and that is still where the SQL lives.
TRANSITION: Dissolve.

### Scene 7  ·  06:29 to 07:34  ·  65 sec  ·  ~156 words
VISUAL: [flow-animation] The figure w11b-request-path.svg animates top to bottom: a BookingRequest envelope leaves the screen, an entity token appears between service and repository, a SQL strip with separate parameter chips enters the database, then rows travel back and turn into an entity.
MOTION: The envelope slides down on "BookingRequest"; the SQL strip and chips separate on "values travel separately"; rows travel up and change shape on "turned into an entity".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "data transfer object" in full, then "D T O".
NARRATION: Now follow one request down through four layers, and watch what travels at each hop. Between the screen and the service goes a data transfer object, a DTO. It is a plain bundle of two numbers, the member and the session. Between the service and the repository goes an entity, a Booking with its state. Between the repository and the database go two things side by side: the text of the SQL statement, and the values to fill into it. Coming back, the database returns rows, and here is the rule. Rows never leave the data access layer. The repository turns them into entities or DTOs first. Each layer has a note on the figure saying what it knows and what it never touches. The screen knows taps and wording. The service knows rules and states. Only the repository knows SQL and the connection. Learn those four notes and you can review any design for leaks.
TRANSITION: Dissolve.

### Scene 8  ·  07:34 to 07:54  ·  20 sec  ·  ~49 words
VISUAL: [slide] Three-line recap card: "Concerns: one reason to change each. DAL: connect, run, map, translate, transact. Service depends on an interface; one SQL class."
MOTION: Lines build on "reason to change", "five jobs" and "interface".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. Separation of concerns gives each reason to change its own home. The data access layer has five jobs, connect, run statements, map, translate errors and join transactions, and it makes no business decisions. The service depends on a repository interface, and one class holds all the SQL.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Mapping classes to tables
### Scene 9  ·  07:54 to 08:54  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left: the Booking class box from the Pulse model. Right: an empty table skeleton that fills in as the narration goes: table name, columns with types, a primary key.
MOTION: The table name appears on "one table"; columns fill in on "one column"; a key icon lands on "primary key".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "primary key" and "surrogate key". Spell "bookings".
NARRATION: Lecture eleven A called mapping step two of designing the data layer. Let me give you the mapping rules for a relational database, starting with the easy ones. A concrete class becomes one table, so Booking becomes a table called bookings. Each single-valued attribute becomes a column with a type, and a required attribute becomes not null. The object's identity becomes the primary key. The usual choice is a surrogate key, a number the database generates, like booking underscore id. Why not use something real, like the member's email? Because real things change. Members change their email, and if email were the key, every row that points at the member would have to change with it. A generated number never changes, and it means nothing, which is exactly what you want from a label. Those three rules get you a table that looks like the class.
TRANSITION: Dissolve.

### Scene 10  ·  08:54 to 10:00  ·  66 sec  ·  ~159 words
VISUAL: [slide] A short list of "What is not stored": operations, derived values, multi-valued attributes get their own table. Beside it, a CHECK constraint with the seven Booking statuses.
MOTION: Items strike through the class box on "operation" and "seats left"; the seven statuses list builds on "seven states".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "C H E C K constraint". Say "multi-valued".
NARRATION: Now the rules about what does not map. Operations stay in the class. The method cancel has no column, because a table stores state and the behavior lives in code. Derived values are not stored either. Seats left in a class is capacity minus the bookings that hold a seat, so compute it when you need it. A stored copy is a second fact that can disagree with the first. An attribute with several values, like two phone numbers for a member, gets its own table, one value per row. Status values deserve a note. The Booking state machine has seven states, and a check constraint on the status column lists exactly those seven, so the database refuses a status of Maybe. But notice what the constraint cannot do. It cannot say that Completed may not go back to Requested. That depends on the previous state, so the Booking class owns it, and the database only stores the result.
TRANSITION: Dissolve.

### Scene 11  ·  10:00 to 11:02  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] The figure w11b-class-to-table.svg builds: the four-class strip on top, then the four tables below, with the foreign key rows highlighted one by one and arrows drawn to the primary keys.
MOTION: Foreign key rows highlight on "studio underscore id", "session underscore id" and "member underscore id"; arrows draw on "points at the primary key".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "foreign key" in full on first use. Say underscores as "underscore".
NARRATION: Now associations, and the rule that surprises people. In a one-to-many association, the foreign key goes in the table on the many side. Look at the figure. One studio has many class sessions. So the class sessions table holds a column, studio underscore id, which contains a studio's primary key. One class session has many bookings, so bookings holds session underscore id. One member has many bookings, so bookings also holds member underscore id. Why must it be that way round? Because a column holds one value. The studio side would need a column holding a whole list of session numbers, and a cell with a list breaks the first rule of table design from last lecture. So the many side carries the pointer. A booking knows its one member and its one session. A member does not store its bookings. You find those by asking the bookings table.
TRANSITION: Dissolve.

### Scene 12  ·  11:02 to 12:04  ·  62 sec  ·  ~151 words
VISUAL: [slide] A reading table: "one, exactly: NOT NULL", "zero or one: NULL allowed", "one to one: foreign key plus UNIQUE". Under it the Pulse sentence: every class session belongs to exactly one studio.
MOTION: Rows build on "exactly one", "zero or one" and "unique".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "not null" and "unique".
NARRATION: The multiplicity on the diagram also decides the fine print of the column. Read the end of the association where the one is. If the diagram says every class session belongs to exactly one studio, the studio underscore id column is not null, because a session without a studio would be an error. If the diagram said a member has zero or one home studio, the column in the members table would allow null, because some members would have none. A one-to-one association uses a foreign key with a unique rule, so the same row cannot be pointed at twice. Do you see what just happened? The class diagram you drew in Assignment four is not a picture to be admired. Every multiplicity on it already answers a question about the schema. A sloppy diagram becomes a sloppy schema, and a careful one nearly writes the create table statements for you.
TRANSITION: Dissolve.

### Scene 13  ·  12:04 to 13:04  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Left: Member and ClassSession with a question mark between them, then Booking sliding into the gap. Right: Member and PersonalTrainer with PersonalTrainingSession sliding into the gap. A counter reads "nine associations, all one to many".
MOTION: Booking slides in on "Booking"; PersonalTrainingSession slides in on "personal training session"; the counter appears on "nine".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "PersonalTrainingSession" as one word when on screen; say "personal training session".
NARRATION: What about many-to-many associations? A member books many class sessions, and a class session holds many members. Those need a junction table, a table that holds one row per pairing. Here is the good news from the Pulse model. We already have it. Booking is that junction, and it was modeled as a class because it has attributes of its own, like status and created at. The same is true for personal training session, which sits between members and personal trainers. So when you map the Pulse class model, count the associations. There are nine, and every one is one-to-many, because the many-to-many relationships were resolved into classes back in analysis. No extra junction table is needed. That answers Part C three of Assignment five in one sentence, and the reasoning is worth writing down: it is the junction classes that did the work.
TRANSITION: Dissolve.

### Scene 14  ·  13:04 to 13:25  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Class to table. Attribute to column. Identity to key. Foreign key on the many side. Multiplicity decides not null. Operations and derived values: not stored."
MOTION: Lines build on "table", "many side" and "not stored".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. A class becomes a table, an attribute a column, identity a generated key. The foreign key goes on the many side, and multiplicity decides whether it is not null. Operations and derived values are not stored, and the Pulse model needs no extra junction table, because Booking already is one.
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: where does the foreign key go?
### Scene 15  ·  13:25 to 15:23  ·  118 sec  ·  ~68 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card with three associations to place, and a countdown ring.
MOTION: The three associations appear one at a time on "three associations"; the ring fills across the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say the class names clearly.
NARRATION: Pause the video and try this. Three associations. One, an instructor teaches many class sessions, and each session has exactly one instructor. Two, a machine has many maintenance records, each about exactly one machine. Three, a hypothetical feature: a member has zero or one home studio. For each, name the table that gets the foreign key, the column, and whether it is not null. You have ninety seconds.
PAUSE: 90
QUESTION: For each association, name the table that gets the foreign key, the column name, and whether the column is NOT NULL. (1) Instructor 1 to ClassSession 0..*, every session has exactly one instructor. (2) Equipment 1 to MaintenanceRecord 0..*, every record is about exactly one machine. (3) Hypothetical: Studio 1 to Member 0..*, where each member has zero or one home studio.
REVEAL: (1) class_sessions gets instructor_id, NOT NULL, referring to instructors. (2) maintenance_records gets equipment_id, NOT NULL, referring to equipment. (3) members gets home_studio_id, which allows NULL because a member may have no home studio. In every case the key sits on the many side, and the lower bound of the other end decides NULL or NOT NULL.
TRANSITION: Dissolve.

### Scene 16  ·  15:23 to 16:26  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left: the three associations with arrows pointing from the many side to the one side. Right: three mini table cards lighting up with the answers.
MOTION: Each arrow flips to the many side on "many side"; the cards light on "instructor underscore id", "equipment underscore id" and "home studio".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say column names with "underscore".
NARRATION: Here is the answer, and the method matters more than the answers. In every case, find the many end first. One, many class sessions per instructor, so class sessions gets instructor underscore id, and the column is not null because every session has exactly one instructor. It points at the instructors table, which we will return to when we talk about the staff hierarchy. Two, many maintenance records per machine, so maintenance records gets equipment underscore id, not null. Three, many members per studio, so members gets home studio underscore id, and this one allows null, because the diagram says zero or one. If you put the key on the wrong side in the first case, you would need a column in instructors holding a list of sessions, and that is the sign something is wrong. A list in a cell is a smell. Move the key to the many side.
TRANSITION: Cut.

## SEGMENT 6 [content]: Cascade rules and the StaffMember hierarchy
### Scene 17  ·  16:26 to 17:24  ·  58 sec  ·  ~140 words
VISUAL: [slide] Three small UML snippets: a plain association line, an aggregation diamond, a filled composition diamond, each with a one-line delete rule beside it.
MOTION: Snippets build on "plain association", "aggregation" and "composition"; the words ON DELETE CASCADE appear on "delete the dependent rows".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "on delete cascade" as a phrase. Spell "composition" and "aggregation".
NARRATION: Next question: what should happen to the rows that point at a row you delete? The class diagram already hints at the answer through the strength of the association. In composition, the part cannot outlive the whole. Think of a seat map that exists only inside one room layout. Remove the whole and it is reasonable to remove the parts. A database can do that for you with a foreign key declared on delete cascade, which deletes the dependent rows automatically. In aggregation, and in a plain association, the parts have a life of their own. A delete there should be refused, or handled on purpose. So cascade is not a general convenience. It is a statement that says these rows have no meaning without their parent. That is a strong claim, and for most business data it is false.
TRANSITION: Dissolve.

### Scene 18  ·  17:24 to 18:26  ·  62 sec  ·  ~150 words
VISUAL: [timeline] A member's row with three bookings hanging off it. A delete arrow hits the member and the three booking rows disappear one by one, with labels "no-show history gone" and "billing trail gone". Then the Lab 05 alternative: a refusal message.
MOTION: Bookings vanish on "silently erases"; the labels appear on "no-show history"; the refusal message slides in on "refuse the delete".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Spell "Lab five" in words.
NARRATION: Let me show you the damage. A member leaves Pulse, and someone deletes her row. With cascade switched on, her bookings vanish silently. The no-show rate, which the case packet puts at about twelve percent, is computed from bookings, so history just changed. A dispute about a charge has no booking to point at. Nothing complained. That is why Lab five tells you to refuse the delete while bookings exist, and its write-up asks you to explain the consequence in Pulse terms. The better rule has two parts. Refuse the delete when history depends on the row, and represent a member who left with a status, not a missing row. Does the Pulse model contain any composition? No. Studio to equipment is aggregation, and everything else is plain association. That is a sound result, not an oversight. For a hypothetical notification preference owned by one member, cascade would be fine.
TRANSITION: Dissolve.

### Scene 19  ·  18:26 to 19:19  ·  53 sec  ·  ~128 words
VISUAL: [diagram-build] The StaffMember class with Instructor and PersonalTrainer beneath it on a generalization triangle. Then a big question mark where a table would go.
MOTION: The triangle draws on "is a"; the instructor and trainer attributes appear on "certifications" and "hourly rate"; the question mark pulses on "no is-a".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "generalization". Spell "StaffMember" as one word.
NARRATION: Now the hard case. Tables have no is-a. The Pulse model says an Instructor is a StaffMember, and so is a PersonalTrainer. Staff members share a name, contact details and an employment type. Instructors add certifications. Trainers add an hourly rate. How do you store that? There are three standard strategies, and each one trades something. The first is single-table mapping. Put the whole hierarchy in one table called staff, add a column that says which kind each row is, and let the subclass columns be null when they do not apply. An instructor row has certifications and an empty hourly rate. A trainer row has the opposite. The attraction is that there are no joins. You ask one table for any staff member and you get them.
TRANSITION: Dissolve.

### Scene 20  ·  19:19 to 20:18  ·  60 sec  ·  ~144 words
VISUAL: [diagram-build] The figure w11b-generalization.svg builds panel by panel: single table, class table, concrete table, with the plus and minus lists appearing under each.
MOTION: The second panel draws on "class-table mapping"; the arrows to staff draw on "foreign key"; the third panel draws on "concrete-table mapping"; the repeated columns highlight on "repeated".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "class-table", "concrete-table" and "single-table" with the hyphens as pauses.
NARRATION: The second strategy is class-table mapping. One table for the superclass holds the shared columns. Then one table per subclass holds only that subclass's columns, keyed by the same staff id, with a foreign key back to staff. The columns are clean and real constraints work, but building one instructor needs a join, and creating one writes to two tables. The third strategy is concrete-table mapping. There is no staff table at all. The instructors table and the trainers table each repeat name and email. No nulls and no joins, but the shared columns are repeated, a rule about names has to be kept twice, and a question like list all staff needs a union of two tables. Notice the pattern. Each strategy is cheap in one direction and expensive in another. Choosing is a design decision with a stated reason, not a default.
TRANSITION: Dissolve.

### Scene 21  ·  20:18 to 21:18  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left: class_sessions with an instructor_id arrow pointing at the instructors table, working. Right: the same arrow in single-table mapping pointing at staff, with a warning tag "any staff row accepted".
MOTION: The left arrow draws on "points at instructors"; the warning tag appears on "any staff row"; a question card appears on "is StaffMember abstract".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "abstract" clearly. Spell "instructors".
NARRATION: For Pulse, class-table mapping fits. The two subclasses have different columns, and other tables point at specific subclasses. A class session has an instructor, and a personal training session has a personal trainer. With class tables, those foreign keys point at the instructors table and the trainers table, so the database itself refuses a trainer in an instructor's slot. With a single table, the key can only point at staff, and the rule that this person must be an instructor has to move into extra checks or into code. There is also a gap in our course materials worth naming. The Assignment four model does not say whether StaffMember is abstract. If front-desk associates are plain staff rows with no subclass, single-table and class-table both handle them, and concrete-table cannot store them at all. An analyst treats that as a question for stakeholders.
TRANSITION: Dissolve.

### Scene 22  ·  21:18 to 21:38  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "Cascade only for composition. Pulse: refuse deletes, use statuses. Generalization: single, class or concrete table. Pulse: class tables."
MOTION: Lines build on "cascade", "refuse" and "class tables".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. Cascade fits composition, where a part has no life without its whole, and bookings are history, so Pulse refuses deletes and uses statuses instead. A hierarchy is stored as one table, class tables or concrete tables, each with trade-offs, and class tables fit the staff hierarchy best.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Entities and data transfer objects
### Scene 23  ·  21:38 to 22:35  ·  57 sec  ·  ~137 words
VISUAL: [diagram-build] A Booking object card with identity "id 5531" and a state strip showing Requested, Confirmed, Cancelled. The same card appears three times at different states, with the id unchanged.
MOTION: The state strip highlights on "Confirmed" and "Cancelled"; the id outlines on "same booking".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "entity" and "identity". Spell "Booking".
NARRATION: Two kinds of object travel through the layers, and they are easy to confuse. The first is the entity. An entity is a problem domain object that has identity and a life cycle. Booking number fifty-five thirty-one is the same booking whether it is Confirmed this morning or Cancelled this afternoon. Its identity stays and its state changes. The business rules operate on it. The cancel operation checks a guard and moves the state. An entity belongs to the domain, and the data access layer has a precise job where entities are concerned: rebuild one faithfully from a row, and save its changes faithfully back. Note the word faithfully. If the layer loads the status wrongly or forgets a field, the rules above it run on a lie, and no amount of careful business logic repairs that.
TRANSITION: Dissolve.

### Scene 24  ·  22:35 to 23:34  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left: the roster screen mock with two columns, name and status. Right: a Member entity with many fields and links, with most of them greyed out and a label "not needed here".
MOTION: The two columns highlight on "a name and a status"; the grey fields appear on "email", "date of birth" and "history".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "data transfer object" in full. Spell "RosterRow".
NARRATION: The second kind is the data transfer object, the DTO. It is a plain bundle of values built for one transfer. It has no business rules and no identity worth tracking. The roster screen needs a name and a status for each booking. It does not need the member's email, or her date of birth, or her booking history, and ideally it should not be able to see them. So the repository returns a list of roster rows, each holding two fields. Three reasons make the extra class worth it. Shape: a roster is a join of two tables, and no single entity matches it. Protection: a screen holding a full member can read, and eventually depend on, every field. Stability: when a column is added to members, the roster row does not change, so the screen does not have to be rebuilt.
TRANSITION: Dissolve.

### Scene 25  ·  23:34 to 24:33  ·  60 sec  ·  ~144 words
VISUAL: [slide] Three labeled shapes in a row: "Row: column names and values", "Entity: object with rules", "DTO: shaped copy for a screen". Arrows run row to entity to DTO, with a bracket under the first arrow labeled "mapping lives here".
MOTION: Shapes build on "row", "entity" and "D T O"; the bracket draws on "mapping lives here".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "D T O" letter by letter after the first full mention.
NARRATION: Let me give you three words to keep distinct. A row is what the database returns, in column and value form. An entity is the domain object the data access layer builds from rows. A DTO is the shaped copy that leaves the domain for a screen or another system. The mapping happens inside the data access layer, and that gives it a second duty. It is the only place that speaks both vocabularies. The database says status, with a text value Confirmed. The domain says a status value it understands. The database says member underscore id in lower case with underscores, the Assignment four model says member id in camel case. The mapper converts between them, in one place. Lab five returns dictionaries with id, name and email. That is a lightweight DTO, because callers get values and not a database row object.
TRANSITION: Dissolve.

### Scene 26  ·  24:33 to 25:32  ·  58 sec  ·  ~141 words
VISUAL: [screen-recording] The Lab 05 starter dal.py file scrolls to get_member, with a highlighted line that builds a dictionary from a row. A terminal pane shows the pytest output below.
MOTION: The function highlights on "get member"; the dictionary line highlights on "builds a dictionary"; the terminal scrolls on "pytest".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "get underscore member". Say "pytest" as "pie test".
NARRATION: Here is that idea in the lab you will do this week. Open the starter file and look at get member. It takes a connection and a member id, runs one select with a placeholder, and then does something small and important. It does not return the row object the driver gave it. It builds a dictionary with id, name and email and returns that, or returns none when there is no row. The rest of the program, and the tests that run with pytest, never learn that sqlite is underneath. If you later swapped in a different database, the caller's code would not change. That small habit, convert before you return, is the whole idea of this segment in four lines of code. When you write your functions, resist the temptation to hand back whatever is convenient. Hand back values.
TRANSITION: Dissolve.

### Scene 27  ·  25:32 to 26:30  ·  58 sec  ·  ~141 words
VISUAL: [side-by-side] Left: a roster that returns member entities, with each row showing a hidden tail of fields including email, and a red label "other members' email addresses". Right: the DTO version, clean.
MOTION: The red label pops on "other members"; the clean list slides in on "two fields".
AVATAR: Picture-in-picture bottom-right, a little stern.
CAPTION NOTES: Spell "RosterRow".
NARRATION: Here is a failure the DTO prevents. A developer returns full member objects to the roster screen, because it is the quickest thing. The screen only prints names. But the objects carry email addresses, and the roster is a screen that front-desk staff and, possibly later, members will see. One day someone adds a column of contact details to the screen, or an export, and now the email addresses of other members are on a page they should not be on. The entity made it easy. A roster row with two fields makes it impossible, because the data is not there. Protection by shape is stronger than protection by remembering. There is a second hazard with entities that carry lazy links to other objects, and we will meet it in the next segment, where it has a name and a number.
TRANSITION: Dissolve.

### Scene 28  ·  26:30 to 26:52  ·  22 sec  ·  ~54 words
VISUAL: [slide] Recap card: "Entity: identity, state, rules. DTO: shaped data for one transfer. Row, entity, DTO. The mapper is the only place that knows both vocabularies."
MOTION: Lines build on "entity", "DTO" and "mapper".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. An entity has identity, state and business rules, and the data access layer rebuilds it faithfully from rows. A DTO is a shaped bundle for one transfer, which protects screens from fields they should not see. The mapper is the only code that speaks both the database vocabulary and the domain vocabulary.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: ORM or hand-written SQL, and two classic defects
### Scene 29  ·  26:52 to 27:52  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left: a class with three attributes and a table declaration beside it, mapped once. Right: a stream of generated statements appearing: INSERT, SELECT, UPDATE, DELETE, produced from code that only mentions objects.
MOTION: The mapping line draws on "declare the mapping once"; generated statements stream on "generates the SQL".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "object-relational mapper" in full, then "O R M". Spell "SQLAlchemy", "Hibernate" and "Entity Framework".
NARRATION: Writing mapping code and statements by hand for every class is a lot of repetition, so tools exist to automate it. An object-relational mapper, an ORM, lets you declare once how a class maps to a table. After that, you work with objects, and the library generates the SQL for you. SQLAlchemy does this for Python, Hibernate for Java, and Entity Framework for dot net. A good one gives you the mapping, the generated insert, select, update and delete, tracking of which objects changed so only those are saved, loading of related objects on demand, and a query builder in your own language. It also softens the impedance mismatch between objects and tables from lecture eleven A, though it cannot remove it, because tables are still tables. For routine saves and loads, that is a real saving of time and of typing mistakes.
TRANSITION: Dissolve.

### Scene 30  ·  27:52 to 28:54  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] A two-column comparison card, hand-written SQL on the left, ORM on the right, with rows: control, effort for simple operations, reports, learning curve, hidden queries.
MOTION: Rows build on "control", "reports" and "hidden"; the last row flashes on "hidden queries".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "S Q L" as letters.
NARRATION: So should Pulse use one? The honest answer is that each side has costs. With hand-written SQL you have complete control, every statement is visible, and reports with joins and grouping come naturally. The price is more code for simple operations. With an ORM, the simple operations are far less work. The price is indirect control, an extra set of concepts to learn on top of SQL, reports that can feel awkward, and a risk that matters most for us today: queries you never see. Many teams use both. The ORM does the routine saves and loads, and raw SQL does the reports. Either way, the rule from the first segment holds. The rest of the program calls the repository, and neither knows nor cares which technique sits behind it. Lab five uses hand-written SQL on purpose, because the way to understand an ORM is to have written what it writes.
TRANSITION: Dissolve.

### Scene 31  ·  28:54 to 29:55  ·  61 sec  ·  ~148 words
VISUAL: [flow-animation] A roster list of twenty rows. One arrow goes to the database for the list. Then twenty small arrows fire one by one for each member name, with a counter climbing to twenty-one.
MOTION: The first arrow fires on "one query for the list"; the twenty arrows fire on "one more for each"; the counter lands on "twenty-one".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N plus one". Say "lazy loading".
NARRATION: Now the story from the cold open has a name. It is the N plus one query problem. The roster needs twenty bookings and each member's name. The ORM loads the bookings with one query. Each booking holds a reference to its member, loaded lazily, which means only when first touched. As the screen prints each name, the library quietly runs another query for that member. One for the list, plus one for each of twenty bookings, is twenty-one queries. Nobody wrote a loop of queries. The loop is hidden inside innocent code, a line that reads booking dot member dot name. And it grows with the size of the class. A manager's page showing ten rosters at once would run two hundred and ten queries where ten would do. On a laptop with one user you never notice. On a tablet on weak studio Wi-Fi, you do.
TRANSITION: Dissolve.

### Scene 32  ·  29:55 to 30:56  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left: the twenty-one query pattern. Right: one SELECT with a JOIN, returning two columns, with a counter that reads one.
MOTION: The join clause highlights on "join"; the counter drops to one on "one trip".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "join" and "eager loading".
NARRATION: The fix is to ask for what the screen needs in one statement. There are two ways. You can tell the ORM to load the related members eagerly, along with the bookings. Or, better for a screen like this, write the join yourself. One statement selects the member's name and the booking's status from bookings joined to members, filtered by session, in name order. It returns exactly two columns, which is exactly the roster row from the last segment. One trip to the database. This is the strongest practical argument for a DTO. The shape of the answer is designed for the screen. And here is a habit that catches the problem early. For any screen that shows a list, count the statements it runs. Most ORMs can log them. If the count grows with the number of rows, you have found the problem before a member does.
TRANSITION: Dissolve.

### Scene 33  ·  30:56 to 31:55  ·  59 sec  ·  ~142 words
VISUAL: [screen-recording] The crud-sql widget's SQL translator tab with the injection check visible: a text box holding a quote-and-OR string and two code panels, one red, one green.
MOTION: The typed text appears on "a search box"; the red panel changes on "the quote ends the string early"; the green panel stays steady on "stays a value".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Name the widget "crud dash sql". Say "S Q L injection".
NARRATION: Second classic defect. Suppose the member search box finds a member by email, and the function builds its statement by joining the typed text onto the end of a select. A member types an ordinary address, and it works. Then someone types a single quote, then the word or, then one equals one inside quotes. The typed quote ends the string early, and everything after it is read as SQL. The condition is now always true, and every member comes back. Cleverer input can change or delete data. This is SQL injection. In the widget, open the SQL translator, choose a read, match by a text column, and look at the injection check. The red panel pastes the typed text into the statement, and you can watch its meaning change. The cause is simple. Code and data were mixed in one string.
TRANSITION: Dissolve.

### Scene 34  ·  31:55 to 32:57  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: a Python line that joins strings, crossed out in red. Right: a line with a question mark placeholder and a separate tuple, with a green tick, and an arrow showing the statement and the value traveling on two lines.
MOTION: The red line strikes on "joining text"; the two travel lines draw on "separately"; a small table-name box turns red on "cannot be placeholders".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "parameterized query" and "placeholder".
NARRATION: The fix removes the cause instead of patching around it. Write the statement with a placeholder, a question mark, and pass the typed value separately. This is a parameterized query. The database parses the statement first, and receives the value afterward, so the value can only ever be a value. Typed quotes are harmless, because they are no longer part of any statement. Cleaning or quoting the input yourself is a fragile patch, and people get it wrong. One limit to remember. Table names and column names cannot be placeholders. If a name must vary, pick it from a fixed list in your own code, never from what a user typed. And if you use an ORM, it parameterizes the statements it generates, but the moment you drop to raw SQL for a report, the review rule applies again. No string joining, no formatting values into SQL, always placeholders.
TRANSITION: Dissolve.

### Scene 35  ·  32:57 to 33:17  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "ORM: less code, hidden queries. SQL: full control, more code. N plus one: count the queries. Placeholders, always."
MOTION: Lines build on "ORM", "N plus one" and "placeholders".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. An ORM saves routine code and hides queries, and hand-written SQL gives full control at the price of more code. Count the statements behind any list screen to catch the N plus one problem, and use placeholders for every value in every statement to prevent SQL injection.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: three review comments
### Scene 36  ·  33:17 to 35:49  ·  152 sec  ·  ~77 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card showing three short code sketches labeled A, B and C, and a countdown ring.
MOTION: The sketches appear one at a time on "three sketches"; the ring fills across the pause on "a hundred and twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say each sketch slowly.
NARRATION: Pause the video and try this. You are reviewing a pull request with three sketches. A: a roster function that queries each booking's member inside a loop. B: a search function that builds its statement from the typed email with an f-string. C: an update status method that commits as its last line, used inside cancel and promote. For each, write one review comment naming the defect and the fix. You have a hundred and twenty seconds.
PAUSE: 120
QUESTION: Write one review comment for each sketch: name the defect and the fix. A: a roster function runs one query for the bookings and then one query per booking inside a loop to fetch the member. B: a search function builds its SQL with an f-string around the typed email. C: update_status in a repository calls commit() as its last line, and the cancel-and-promote use case calls it twice.
REVEAL: A is the N+1 query problem: for 20 bookings it runs 21 queries; fix with one JOIN that returns a roster DTO. B is SQL injection: typed text becomes part of the SQL; fix with a ? placeholder and the value passed separately. C splits the use case: the first change commits before the second begins, so a crash between them half completes it; fix by letting the service own the transaction and removing commit() from the repository method.
TRANSITION: Dissolve.

### Scene 37  ·  35:49 to 36:52  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left: sketches A, B and C with colored defect tags. Right: the fixed versions appearing one at a time, with tags "one join", "placeholder", "service owns the transaction".
MOTION: Each tag matches on "N plus one", "injection" and "half completes"; the fixed versions slide in on "fix".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "N plus one" and "S Q L injection".
NARRATION: Here is how that comes apart. Sketch A is the N plus one problem. For twenty bookings it runs twenty-one queries, and the fix is one join that returns a roster row for each booking. Sketch B is SQL injection. The typed email becomes part of the statement, and the fix is a placeholder with the value passed separately. Sketch C is subtler. Each call to update status commits as its last line, so cancel and promote commits twice. If the process crashes between the two commits, the cancellation is saved and the promotion is not, so a seat is empty and a member is waiting. The fix is not inside the method at all. The service opens the transaction, calls both methods, and commits once, and the repository methods stop committing. A tip for your own reviews: for each sketch, ask what the member or the front desk would see.
TRANSITION: Cut.

## SEGMENT 10 [content]: Connections, errors and transactions
### Scene 38  ·  36:52 to 37:49  ·  58 sec  ·  ~139 words
VISUAL: [diagram-build] A timeline strip for one connection: open, use, close, with the open step drawn long and the use step drawn short. A second strip shows a connection that never reaches close, labeled "leak".
MOTION: The open step draws long on "slow"; the close step draws on "always close"; the leak strip fades in on "never closed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "connection pool" later; for now say "connection".
NARRATION: Now the plumbing. A connection is a live conversation with the database. It involves a network link, a login and some memory on the server. Opening one is slow compared with running a single statement, and a server allows only so many at a time. So managing connections is a job, and it belongs to the data access layer, so that nobody else has to think about it. The first rule is simple. Always close what you open, even when an error happens halfway. In Python, the usual tools are a with block, or try and finally. A connection that never closes is a leak. One leak is invisible. A leak on every request leaves the system unable to reach its own database, usually on the busiest morning of the week, and the error message will not mention leaks.
TRANSITION: Dissolve.

### Scene 39  ·  37:49 to 38:51  ·  62 sec  ·  ~150 words
VISUAL: [chart] A bar chart with two bars: one connection, fifty requests per second; a pool of five, two hundred fifty requests per second. A thin line far below marks Pulse's peak, labeled "about one every fourteen seconds per studio". An "illustrative assumption" tag sits on the first bar.
MOTION: The bars grow on "twenty milliseconds"; the thin line draws on "one every fourteen seconds"; the tag blinks once on "assumption".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "connection pool". Say "twenty milliseconds" and mark it as an assumption.
NARRATION: The second practice is reuse through a connection pool. A pool opens a few connections ahead of time, lends one to each request, and takes it back. Here is the arithmetic, with one number I am assuming. Suppose a typical request holds a connection for twenty milliseconds. Then one connection can serve about fifty requests a second, and a pool of five about two hundred fifty. Now compare Pulse. The case packet gives about two hundred fifty check-ins per studio on a weekend day. Even if every one arrived in a single hour, that is about one every fourteen seconds. So for Pulse a pool is not about raw volume. It matters when requests arrive in clumps, and it keeps the slow part, opening a connection, out of every request. Check the arithmetic before you buy capacity. Small systems rarely need a large pool, and they pay for one anyway.
TRANSITION: Dissolve.

### Scene 40  ·  38:51 to 39:56  ·  65 sec  ·  ~157 words
VISUAL: [slide] Three practices as cards: "Close it", "Pool it", "Configure it outside the code". A fourth small card: "SQLite: PRAGMA foreign keys on, per connection".
MOTION: Cards build on "configuration", "environment" and "pragma".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "pragma" as "prag-ma". Say "SQLite" as "S Q Lite".
NARRATION: The third practice is to keep configuration out of the code. The location of the database, the user name and the password belong in settings that the environment supplies, never in a source file and never in version control. A password committed to a repository is a password you have to treat as lost. Lab five sidesteps all this with an in-memory SQLite database. There is no server, no login and no pool, so the lab is easy to run, and also easy to be misled by. These ideas do not go away when you build the real PBMS. One related detail from lecture eleven A. SQLite parses foreign key declarations but enforces them only after you run the pragma that turns them on, and it must be run on each connection. A data access layer that creates connections should do that in exactly one place, and that is another job the layer takes off everyone else.
TRANSITION: Dissolve.

### Scene 41  ·  39:56 to 40:59  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left: a raw database error message rising through three layers to a member's screen, getting more embarrassing at each level. Right: the same error caught in the data access layer and turned into "That email is already in use" plus a log line.
MOTION: The raw message climbs on "unique constraint failed"; the clean message appears on "email already in use"; the log line writes on "log the detail".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "I-n-t-e-g-r-i-t-y error" as "integrity error".
NARRATION: Errors are the fourth job, and the one most often skipped. The database speaks in its own terms. A unique constraint failed. A foreign key was violated. The connection was lost. If those errors travel unchanged through the service and up to the screen, two things go wrong. The upper layers learn which database product you use, because the error text and the exception type give it away. And a member might see a raw message that means nothing to her. The data access layer should catch them and raise errors in the system's own terms, such as email already in use, or member not found. Lab five does exactly this. It catches the failure from the unique rule on email, and raises a value error with a clear message. Write the technical detail to a log for the developers, and give the user a sentence a person can act on.
TRANSITION: Dissolve.

### Scene 42  ·  40:59 to 41:55  ·  57 sec  ·  ~137 words
VISUAL: [timeline] Two events on a timeline: "Priya cancels, booking Cancelled" and "next member promoted to Confirmed". A bracket wraps both, labeled "one use case, one transaction". A crash bolt appears between them in a second version.
MOTION: The bracket draws on "one use case"; the crash bolt strikes on "a crash in between"; the rolled-back state appears on "neither change".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "transaction boundary" in full.
NARRATION: Lecture eleven A introduced the transaction as an all-or-nothing group. Today's design question is who decides where that group starts and stops. Take cancelling a booking in a full class. The booking becomes Cancelled, and the next waitlisted member becomes Confirmed. Each change is one repository call. The cancel call does not know the promote call exists, and it should not. So who knows these two belong together? The service does, because it implements the use case. That makes the service the owner of the transaction boundary. It opens the unit of work, calls the repository methods, and commits once at the end. If anything fails in the middle, everything rolls back, and neither change is saved. In Python, the with block on the connection gives you exactly that, commit on success and rollback on an error.
TRANSITION: Dissolve.

### Scene 43  ·  41:55 to 42:58  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left: the cancel-and-promote code with a with block, a clean tick. Right: the same code where update_status calls commit, with two commit marks and a crash bolt between them, red.
MOTION: The with block highlights on "one transaction for the whole use case"; the second commit mark flashes on "commit by itself".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "update underscore status". Say "commit" and "rollback".
NARRATION: For that to work, there is a rule for the repository. Its methods must not commit on their own. Imagine update status ended with a commit. The cancel would be saved before the promote began. If the process crashed between the two, a seat would be empty and a member would be waiting, and nobody would know. Lab five commits inside each function, and that is correct for the lab, because each of its operations is a single step. A use case with several steps needs the commit lifted up to the caller. A clean way to arrange that is to pass the connection into the repository, so the same connection and the same transaction are shared by every call the service makes. This is the same all-or-nothing reasoning you saw in lecture eleven A, now applied to the shape of your code and not just the behavior of the database.
TRANSITION: Dissolve.

### Scene 44  ·  42:58 to 43:13  ·  16 sec  ·  ~38 words
VISUAL: [slide] Recap card: "Close, pool, configure outside code. Translate errors. Service owns the transaction. Repositories do not commit."
MOTION: Lines build on "pool", "translate" and "service owns".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. The layer closes and pools connections and keeps configuration out of the code. It translates database errors into the system's own, and the service owns the transaction boundary, so repository methods must not commit by themselves.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: CRUD mapped to SQL
### Scene 45  ·  43:13 to 44:12  ·  58 sec  ·  ~141 words
VISUAL: [slide] A four-row table: Create to INSERT, Read to SELECT, Update to UPDATE, Delete to DELETE, each with a Pulse example in a third column.
MOTION: Rows build on "create", "read", "update" and "delete".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "CRUD" as a word. Say "C, R, U, D" once.
NARRATION: Now to the four operations at the center of every data layer, create, read, update and delete, shortened to CRUD. Each maps to a SQL statement. Create is insert, and at Pulse a new booking is a new row. Read is select, and the roster for a class is a read. Update is update, and a booking's status changing is an update. Delete is delete, and removing a duplicate member that was created by mistake is a delete. In an object-oriented design these operations are implemented as methods in the service and data access classes, which work with the database to manage the life of the data the objects represent. That sounds simple, and the statements are short. But each one has a trap, and the traps are where real systems get hurt. Let us take them one at a time.
TRANSITION: Dissolve.

### Scene 46  ·  44:12 to 45:11  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Left: an INSERT statement with the key generated by the database and the method returning lastrowid. Right: a SELECT naming three columns with a WHERE and a placeholder, returning a dictionary.
MOTION: The generated key highlights on "does not insert the key"; the column list highlights on "names the columns it needs".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "last row id" for lastrowid.
NARRATION: Create first. A good create method does not insert the primary key. The database generates it, and the method returns it. In SQLite that is the last row id on the cursor, which is what Lab five asks for. The method must supply every required column, or the database rejects the row, and it should translate a duplicate into a clear error. Read next. A good read names the columns it needs instead of asking for everything, so that the mapping stays steady when a table gains a column. It returns dictionaries or DTOs, not raw rows. And it has a filter. A read with no where clause returns every row, which is fine for a short lookup table of studios and risky for bookings, which only ever grow. Add a filter or a limit, and be able to say why you chose it.
TRANSITION: Dissolve.

### Scene 47  ·  45:11 to 46:14  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left: UPDATE bookings SET status = ? with no WHERE, and a counter reading "every row changed". Right: the corrected statement with WHERE booking_id = ? and a counter reading "one row changed".
MOTION: The counter jumps on "every row"; the WHERE clause draws on "names the rows it means"; the counter returns to one on "how many rows changed".
AVATAR: Picture-in-picture bottom-right, a little stern.
CAPTION NOTES: Say "where clause".
NARRATION: Update and delete share a danger. Leave off the where clause, and the statement applies to every row. An update that sets a status with no where sets the status of every booking in the table. It is valid SQL, and the database will not warn you. So the rule is that every update and delete names the rows it means, and you check that it does before you check anything else. The second habit is to look at how many rows changed. Update by primary key should change exactly one row. Zero means the row was not there, and the method should say so, which is why Lab five has you raise an error when the booking does not exist. Delete has one more question on top of the where clause. Should this row be deleted at all? That question is the next scene, and it matters more than any syntax.
TRANSITION: Dissolve.

### Scene 48  ·  46:14 to 47:13  ·  58 sec  ·  ~141 words
VISUAL: [diagram-build] The Booking state machine strip with Confirmed to Cancelled highlighted, and a database row below it whose status text changes from Confirmed to Cancelled while the row stays. A red crossed-out DELETE sits beside it.
MOTION: The transition arrow highlights on "memberCancels"; the status text changes on "Update"; the red DELETE strikes on "no data left".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "memberCancels" exactly. Say "state machine".
NARRATION: Here is the gap between CRUD and the business. CRUD describes what happens to rows. The business speaks in domain operations: confirm, waitlist, check in, cancel. Most of those are updates. Cancelling a booking is not a delete. Cancelled is a state in the Booking state machine, with a transition from Confirmed on member cancels, guarded by the class not having started. The row stays, with a new status, and the history stays with it. The domain operation lives in the service and the entity, which decide whether it is allowed. The data access layer stores the outcome with a generic update. A system where delete means cancel quietly destroys the data that the cancellation and no-show reports need. Ask of every use case: is this really removing something, or changing its state? In most business systems, it is the second.
TRANSITION: Dissolve.

### Scene 49  ·  47:13 to 48:09  ·  56 sec  ·  ~136 words
VISUAL: [screen-recording] The crud-sql widget: Request path tab stepping through Book a class; then the SQL translator with the bookings table, Update, match by primary key; then Practice with the cancellation request.
MOTION: Steps advance on "step through"; the SQL panel updates on "choose update"; the warning appears on "remove the where"; the feedback appears on "practice".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "crud dash sql" and the three tabs: request path, SQL translator, practice.
NARRATION: Let me show you the widget for this lecture. It has three tabs. In request path, pick Book a class and press step. Watch the booking request go down through the service and the repository to the database, see the SQL text and the parameters travel separately, and watch the rows turn into an entity on the way back. Tick the box that skips the data access layer, and see where all the SQL ends up. In the SQL translator, choose the bookings table and the update operation, and match by primary key. Now match by no where, and watch the warning turn red. Try the injection check. In practice, eight Pulse requests are waiting, and one of them is the cancellation trap. Use it to rehearse until create, read, update and delete come without effort.
TRANSITION: Dissolve.

### Scene 50  ·  48:09 to 48:25  ·  16 sec  ·  ~38 words
VISUAL: [slide] Recap card: "CRUD: INSERT, SELECT, UPDATE, DELETE. Update and delete need a WHERE and a row count. Cancel is an UPDATE."
MOTION: Lines build on "INSERT", "WHERE" and "cancel".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. Create, read, update and delete map to insert, select, update and delete. Updates and deletes must name their rows and check how many changed. And business operations such as cancel are updates of state, not deletes.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: a data access layer for booking
### Scene 51  ·  48:25 to 49:20  ·  55 sec  ·  ~133 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard returns with the eleven classes listed on the left and an empty table list on the right. The first four rows fill in: members, memberships, studios, class_sessions.
MOTION: Class names slide across on "eleven classes"; the table list fills on "one table per class"; the foreign key column highlights on "instructor underscore id".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Pulse Fitness" and the table names exactly. Say "underscore".
NARRATION: Let us put it all together on the Pulse Fitness whiteboard, in three steps. Step one, map the class model. The Assignment four model has eleven classes and nine associations. Using class-table mapping for the staff hierarchy, each class gets one table. Members, with its member id. Memberships, which holds a member id as a foreign key. Studios. And class sessions, which holds two foreign keys, studio id to studios and instructor id to instructors, both not null, because every session has exactly one studio and exactly one instructor. Notice how little thinking each foreign key took. We read the many side and the multiplicity, and the column wrote itself. If you do Assignment five, Part C, in this order, you will find the schema mostly falls out of your own class diagram.
TRANSITION: Dissolve.

### Scene 52  ·  49:20 to 50:19  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] The remaining seven tables fill in: bookings, staff, instructors, personal_trainers, personal_training_sessions, equipment, maintenance_records. A counter tallies foreign keys: nine from associations, two from generalization.
MOTION: Rows fill in on "bookings", "personal training sessions" and "maintenance records"; the counter climbs on "nine" and settles on "eleven".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "personal training sessions" in full.
NARRATION: Continue down the list. Bookings holds member id and session id. Staff holds the shared staff columns. Instructors and personal trainers are keyed by staff id, and that key is also a foreign key back to staff. Personal training sessions holds a member id and a trainer id, pointing at the trainers table. Equipment holds a studio id. Maintenance records holds an equipment id. Now count the foreign keys. Nine come from the nine associations, and two more link the subclasses to staff, eleven in all. No junction table was needed, because Booking and personal training session were already the classes that resolve the many-to-many relationships. Two choices are worth stating out loud. Seats left in a class is derived, so it is not stored. And studio to equipment is aggregation, so deleting a studio that still has equipment is refused, not cascaded.
TRANSITION: Dissolve.

### Scene 53  ·  50:19 to 51:17  ·  58 sec  ·  ~141 words
VISUAL: [diagram-build] The figure w11b-dal-structure.svg returns, with the objects labeled: Booking entity, BookingRequest and BookingResult and RosterRow DTOs, and five methods on the interface.
MOTION: The entity highlights on "Booking"; the three DTO cards slide in on "three DTOs"; an assumption tag appears on "Confirmed and CheckedIn".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each DTO name exactly: BookingRequest, BookingResult, RosterRow.
NARRATION: Step two, define the objects and the methods. The entity is Booking, with an id, a member, a session and a status. There are three DTOs. BookingRequest carries the member and the session from the screen. BookingResult carries a status and a message back. RosterRow carries a member name and a status for the roster. The repository interface has methods for add, get, update status and roster for a session, plus one more, seats taken, which counts the bookings that hold a seat. And here the course materials have a gap. Lecture eleven A's query counts Confirmed and CheckedIn bookings as holding a seat, but the case packet never says which statuses count. Treat it as an assumption, label it on the design, and take it to the studio managers, because the capacity rule is only as right as that list.
TRANSITION: Dissolve.

### Scene 54  ·  51:17 to 52:12  ·  55 sec  ·  ~132 words
VISUAL: [flow-animation] The request-path figure replays: the BookingRequest leaves the screen, seats taken is asked, a SQL strip with the parameter chip 812 goes down, a single row "nineteen" returns as a plain number.
MOTION: The request slides on "Priya"; the SQL strip and chip separate on "parameter"; the number lands on "nineteen".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Priya". Say "twenty seats" and "nineteen taken".
NARRATION: Step three, trace one booking. Priya books the six o'clock cycling class at Riverside, capacity twenty. The member app sends a booking request to BookingService. The service asks the repository for the seats taken in session eight twelve, which is an illustrative number. The repository runs a parameterized select that counts the bookings that hold a seat, with eight twelve passed as a parameter, never pasted into the text. The database answers with a single row, and the repository returns the number nineteen as a plain integer. It does not return a row object. The service now has the fact it needed. Look at who did what. The service asked a question in domain terms. The repository chose the SQL. The database counted. And nobody above the repository learned a column name.
TRANSITION: Dissolve.

### Scene 55  ·  52:12 to 53:09  ·  58 sec  ·  ~139 words
VISUAL: [diagram-build] The Booking state machine strip: Requested with two outgoing arrows, one to Confirmed labeled "seats available" and one to Waitlisted labeled "class full". The nineteen-of-twenty case lights the first; a toggle shows twenty-of-twenty lighting the second.
MOTION: The Confirmed arrow lights on "seats available"; the toggle flips on "if the count had been twenty"; the INSERT strip appears on "add the booking".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "capacityChecked" exactly.
NARRATION: Nineteen taken, capacity twenty. The rule capacity checked, guard seats available, moves the new booking from Requested to Confirmed. If the count had been twenty, the guard class full would have sent it to Waitlisted instead. That decision lives in the service and the Booking class, not in SQL and not in the repository. Now the service calls add with the finished booking. The repository runs an insert with three placeholders, member, session and status, and returns the key the database generated. The count and the insert run inside one transaction that the service opened, so two members cannot both take the last seat. How strictly the database separates them depends on the product and its isolation level, which lecture eleven A introduced. The service then replies to the screen with a booking result, a status and a message.
TRANSITION: Dissolve.

### Scene 56  ·  53:09 to 54:05  ·  55 sec  ·  ~134 words
VISUAL: [side-by-side] Left: the roster trace with a lazy ORM, twenty-one arrows. Right: roster_for with one join returning twenty RosterRow objects. Below, a banner: "Change database product: edit SqlBookingRepository only."
MOTION: The twenty-one arrows fire on "lazy"; one arrow replaces them on "one join"; the banner slides in on "only the repository".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "twenty-one" and "roster for".
NARRATION: Two finishing checks. First, the roster screen from the cold open. The front desk opens the roster for the same class, with twenty bookings. Calling roster for the session runs one join and returns twenty roster rows. A lazy ORM version that loaded each member separately would have run twenty-one queries for the same screen. Second, the change test, the reason we built any of this. Suppose Pulse changes database product next year. What do we edit? Only the SQL repository classes. The service, the entities, the DTOs and the screens do not change. Everything we did, the interface, the mapping, the DTOs, the placeholders, the transaction owned by the service, makes that sentence true. A design review for any data layer can start with that single question: what would we have to edit?
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 57  ·  54:05 to 55:03  ·  58 sec  ·  ~140 words
VISUAL: [slide] Two mistakes as cards: "SQL inside screens and rules" and "SQL built from typed text", each with a short Pulse symptom beneath.
MOTION: Cards build on "inside screens" and "typed text".
AVATAR: Full-screen presenter, direct.
CAPTION NOTES: Say "S Q L injection".
NARRATION: Let us collect the common mistakes. The first is writing SQL inside screens or business classes. It feels fast. The cost arrives later. Every screen now knows a table layout and a database product, and a renamed column becomes a search through the whole code base. Every statement belongs in the data access layer, and everyone else calls it by a domain name, like roster for. The second mistake is building SQL by pasting typed text into the statement. It works in every demo and fails in the one place it matters, because it invites SQL injection. The remedy is mechanical, which is its strength. Placeholders, with the values passed separately, every time, for every hand-written statement. If a reviewer sees a plus sign or a formatted string inside a SQL statement, that is a comment on the pull request.
TRANSITION: Dissolve.

### Scene 58  ·  55:03 to 55:58  ·  55 sec  ·  ~133 words
VISUAL: [side-by-side] Left: a cancellation handled by a DELETE with a cascade arrow wiping bookings. Right: the same cancellation as an UPDATE to Cancelled, inside a transaction that also promotes the waitlisted member.
MOTION: The cascade arrow sweeps on "cascades"; the transaction bracket draws on "one transaction".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "cancelled" and "cascade".
NARRATION: The third mistake is handling a multi-step use case without anyone owning the transaction. Each repository method commits on its own, the cancel is saved, the promote is not, and a crash leaves a seat empty and a member waiting. The service that knows the use case should own the transaction, so the pair succeeds or fails as one. The fourth mistake is treating delete as the way to cancel, or letting a delete cascade through history. Cancelled is a state, so the right statement is an update. Refuse to delete a member who has bookings, as Lab five does, and keep history rows, because reports and billing disputes depend on them. Ask a simple question before any delete or cascade: if someone needs this row in a year, will it still exist?
TRANSITION: Dissolve.

### Scene 59  ·  55:58 to 56:53  ·  55 sec  ·  ~133 words
VISUAL: [side-by-side] Left: a roster screen returning full entities with a hidden counter climbing, labeled "ORM, never inspected". Right: a roster DTO and a statement counter reading one.
MOTION: The counter climbs on "lazy links"; the DTO card slides in on "shaped for the screen".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N plus one" and "D T O".
NARRATION: The fifth mistake has two parts that travel together. One is returning whole entities, with their lazy links, to a screen. The other is trusting an ORM without ever looking at the queries it runs. Together they produce the roster from our cold open, twenty-one queries for one screen, and they let screens depend on fields they should never see, like other members' email addresses. The remedy is to return DTOs shaped for the screen, to write or request one join for a list, and to count statements for every list screen. Most ORMs can log them, and the log is the cheapest review tool you have. None of these five mistakes is exotic. Every one of them can be found in a design review in minutes, if the reviewer knows to look.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 60  ·  56:53 to 57:50  ·  57 sec  ·  ~138 words
VISUAL: [slide] A summary card with six lines: separation of concerns and the data access layer, mapping rules, entities and DTOs, ORM versus SQL with N plus one and injection, connections and transactions, CRUD to SQL.
MOTION: Lines build one at a time on "separation of concerns", "foreign key", "DTO", "placeholders" and "CRUD".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Say "D A L", "D T O", "O R M" and "C R U D" as letters after the first full mention.
NARRATION: Let us pull it together. Separation of concerns gives each reason to change its own home, and the data access layer is the home of storage. It connects, runs SQL, maps, translates errors and takes part in transactions, and it never makes business decisions. A service depends on a repository interface, and one SQL class holds every statement. Mapping rules turn classes into tables. Foreign keys go on the many side, multiplicity decides not null, operations and derived values are not stored, and a hierarchy is stored as one table, class tables or concrete tables. Entities carry rules and DTOs carry shaped data. An ORM saves routine work and hides queries, so count them, and every statement uses placeholders. The service owns the transaction. And CRUD maps to insert, select, update and delete, with cancel as an update.
TRANSITION: Dissolve.

### Scene 61  ·  57:50 to 58:42  ·  53 sec  ·  ~127 words
VISUAL: [slide] Preview card for Lecture twelve A, "Human-computer interaction layer: interface principles, navigation, input and output", with three small icons: a screen, a navigation tree, a form field with a check mark. Badges read "Lab five" and "Assignment five".
MOTION: The icons build on "interface principles", "navigation" and "input and output"; the badges appear on "Lab five".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture twelve A". Spell "Human-computer interaction".
NARRATION: Next time is lecture twelve A, the human-computer interaction layer: interface principles, navigation, input and output. We have spent today underneath the screen, building the layer that makes data safe and swappable. Next we go on top, to the screens that members and the front desk actually touch, and to the data transfer objects you defined today, which are what those screens receive. Two things from this week connect to today. Lab five, the CRUD and data access prototype over SQLite, is assigned this week, and its due date is on the week overview. Assignment five, Architecture and Data Design, is also assigned this week. Start with Part C, the schema, because today's mapping rules apply directly to your Assignment four class diagram. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Data access layer: separation of concerns, mapping, ORM and CRUD", Week 11 Lecture B
- Cold-open counter: "twenty-one queries for one roster"
- Three concerns with their owners: screen, booking rules, storage; the line "one reason to change each"
- The five jobs of the data access layer: connect, run statements, map, translate errors, take part in transactions
- Structure labels: BookingService, BookingRepository (interface), SqlBookingRepository, Database
- Request-path labels: BookingRequest DTO, Booking entity, SQL text plus parameters, rows
- Mapping rules table, with "foreign key on the many side" and the multiplicity reading rules
- Pause cards: "where does the foreign key go" and "three review comments"
- Generalization panels: single table, class table, concrete table, with plus and minus lists
- Cascade warning: "bookings are history; refuse the delete, use a status"
- Row, entity and DTO definitions, and the RosterRow fields
- N plus one arithmetic: one plus twenty equals twenty-one, against one join
- Injection panels: pasted text in red, placeholder in green
- Pool arithmetic: twenty milliseconds, fifty requests per second, labeled "illustrative assumption"
- CRUD table: INSERT, SELECT, UPDATE, DELETE, and "Cancel is an UPDATE"
- Worked-example table of eleven classes to eleven tables, with the foreign key tally of nine plus two

## ASSETS NEEDED
- Export the four diagrams from the site: w11b-dal-structure.svg, w11b-request-path.svg, w11b-class-to-table.svg and w11b-generalization.svg
- Screen-record the crud-sql widget: Request path tab on Book a class with and without the skip checkbox, the SQL translator on bookings with Update and no WHERE, the injection check, and the Practice tab
- Build the running Pulse Fitness whiteboard: eleven classes to eleven tables, the foreign key tally, the interface methods and the DTO cards
- Screen recording of the Lab 05 starter dal.py file at get_member and a terminal running pytest
- Animated flows: the twenty-one query roster, the request path with separate SQL and parameters, cancel and promote with a crash between two commits, the pool bar chart
- B-roll or illustrations: a front-desk tablet with a spinner, a stack of paper booking slips, a connection cable being plugged and unplugged, a filing cabinet with one drawer per table

## CHAPTER LIST
- 00:00 Cold open: The roster that asked twenty-one questions
- 01:06 What you will be able to do
- 02:08 Separation of concerns and the data access layer
- 07:54 Mapping classes to tables
- 13:25 Pause and try: where does the foreign key go?
- 16:26 Cascade rules and the StaffMember hierarchy
- 21:38 Entities and data transfer objects
- 26:52 ORM or hand-written SQL, and two classic defects
- 33:17 Pause and try: three review comments
- 36:52 Connections, errors and transactions
- 43:13 CRUD mapped to SQL
- 48:25 Pulse Fitness worked example: a data access layer for booking
- 54:05 Common mistakes
- 56:53 Summary and what comes next

