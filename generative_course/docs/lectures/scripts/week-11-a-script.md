# Week 11 · Lecture A script: Data management layer: persistence, files, relational and NoSQL databases

STATUS: deck-based
WORDS: 8155
RUNTIME: 59:44

## SEGMENT 1 [cold-open]: The Wi-Fi drops at Harbor
### Scene 1  ·  00:00 to 01:12  ·  72 sec  ·  ~174 words
VISUAL: [slide] Title card, then a photo placeholder of a busy front desk with a spinning check-in screen and a Wi-Fi icon crossed out.
MOTION: Title builds in on "Pulse Fitness"; the Wi-Fi icon crosses out on "the Wi-Fi drops"; three question marks appear one by one on "Where is the booking stored".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" and "Harbor" exactly. Say "lecture eleven A".
NARRATION: It is Saturday morning at the Harbor studio, and the line at the front desk is out the door. Cycling at nine, yoga at nine fifteen, and then the Wi-Fi drops. Nothing exotic has failed. It is just the kind of Wi-Fi a boutique studio has, the kind nobody built for a business-critical system. The check-in screen spins. A member holds up her phone and says, I booked this last night, it says confirmed. Now the desk associate has a choice. Turn people away, or let them in and hope the paper trail catches up. Which of those is even possible depends on a decision made months earlier, when someone chose where Pulse Fitness data would live. Where is the booking stored? Is there a copy at Harbor? What happens to a check-in recorded while the link is down? Today is about those decisions. We will tour every common way a system keeps its data, from plain files to cloud databases, and learn to choose among them for reasons. This is lecture eleven A.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:12 to 02:16  ·  64 sec  ·  ~154 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: memory chip, file, table, cloud, scales.
MOTION: Each objective builds in on its number; the icons pop in on "persistence", "relational", "fog" and "choose".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "NoSQL" as N, o, S, Q, L. Expand "ACID" later, in the content.
NARRATION: By the end of this lecture you should be able to do five things. One, explain what object persistence is and the three steps of designing the data management layer, and say why business classes should not know how they are stored. Two, compare sequential and random-access files, and spot the five jobs files do: master, lookup, transaction, audit and history. Three, describe relational, object-oriented, object-relational and NoSQL stores, including keys, transactions and the difference between strict and eventual consistency. Four, tell cloud, distributed and fog deployments apart, and say what each means when a studio loses its connection. And five, choose a storage format for a Pulse Fitness data item and defend the choice using six questions. Two things from this week connect directly. Lab five builds a small data access layer on a relational database, and Assignment five asks you to design a relational schema, so today is the reasoning behind both.
TRANSITION: Cut.

## SEGMENT 3 [content]: Persistence and the data management layer
### Scene 3  ·  02:16 to 03:26  ·  70 sec  ·  ~170 words
VISUAL: [diagram-build] The figure w11a-data-layer.svg builds from the left: a memory region labeled volatile holding b1 Booking and m1 Member, then a storage region labeled non-volatile.
MOTION: The memory region draws on "random-access memory"; the objects fade out on "the app closes" and a copy appears in storage on "non-volatile"; save and load arrows draw on "rebuild".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "random-access memory" on first use, then "RAM". Say "non-volatile".
NARRATION: Start with a simple fact. When a program creates a Booking object, that object lives in random-access memory, usually called RAM. RAM is volatile. Close the app, crash the process or lose power, and every object in it is gone. Think of a whiteboard that wipes itself every night. Non-volatile storage is the notebook beside it: files on disk, a database server, a cloud service. Object persistence is the work of copying an object's state, its attribute values, from the whiteboard into the notebook, and later rebuilding the object from what was written down. Not every object deserves that. A booking, a member and a maintenance record must persist, because the business would be lost without them. The row a front desk associate has highlighted on screen right now does not. Persistence is therefore the first design question for any class in your model. Does this object need to outlive the program that made it? If yes, something has to store it, and that something is the subject of today.
TRANSITION: Dissolve.

### Scene 4  ·  03:26 to 04:38  ·  72 sec  ·  ~175 words
VISUAL: [diagram-build] The three-step strip from the figure builds: select the storage format, map the classes to it, design the data access classes. Step one is highlighted green. Below it, a Booking class box with a red "SQL inside" tag, then the same box with a clean line to a separate data access box.
MOTION: Steps highlight in turn on "select", "map" and "design"; the red tag flashes on "builds its own SQL"; the clean line draws on "one place".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "S Q L" the first time as Structured Query Language, then "SQL". Say "Lecture eleven B".
NARRATION: The data management layer has two halves. The storage itself, and the data access and manipulation classes that the rest of the program uses to reach it. Designing it takes three steps. First, select the storage format. Second, map the problem domain classes to that format. Third, design the data access classes. Today is step one. Lecture eleven B covers steps two and three. Holding the steps together is one rule, independence. The business classes, the ones that model Pulse, should not know what format they live in. Suppose the Booking class builds its own Structured Query Language statements, which we call SQL. Now the day Pulse changes databases, every class with SQL inside has to be opened and edited. If only the data access classes talk to storage, the change happens in one place. Pulse already knows what a system welded to its store feels like. ClassSpot is shutting down its small business tier, and everything built tightly around it has to be rebuilt. Design so that your own storage choice can be replaced.
TRANSITION: Push.

### Scene 5  ·  04:38 to 05:47  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Three cards: "File: a list of records for one kind of processing", "Database: related data shared by many programs", "DBMS: the software that runs the database". Under the DBMS card, a checklist appears: store, query, secure, share, recover.
MOTION: Cards build on "file", "database" and "database management system"; the checklist ticks in on "recover".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "database management system" first, then "D B M S" as the letters D, B, M, S.
NARRATION: Three words get mixed up, so let me pin them down. A file is an organized list of records kept for one kind of processing, like a file of orders. A database is a collection of related data organized so that many programs can share it. And a database management system, or DBMS, is the software that creates and runs databases. That last one is the important difference. A DBMS stores the data, answers questions about it, controls who can see and change it, lets several people work at once without trampling each other, and recovers after a crash. A bare file does none of that. Your program has to do every one of those jobs itself, and does them badly. This is why a business of Pulse's size usually starts with files and spreadsheets and ends up on a DBMS. There are small DBMS products meant for one person, and enterprise products meant for whole organizations. The ideas we cover today apply to both.
TRANSITION: Dissolve.

### Scene 6  ·  05:47 to 06:55  ·  68 sec  ·  ~164 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. A list builds on the left: members, memberships, class sessions, bookings, studios and staff, equipment and maintenance, check-ins, cancellations, the home-screen schedule, offline check-in queue. Each gets a small tag: shape, mistake cost, how read.
MOTION: Items appear one at a time on "members", "bookings", "cancellations" and "offline queue"; tags slide in on "different shape".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Pulse Fitness". Say "class sessions".
NARRATION: Now we start a whiteboard that grows for the rest of the lecture. What does Pulse Fitness actually need to keep? Members and their memberships. Class sessions, and the bookings made against them, whose status moves through the Booking state machine you already know. Studios and staff. Equipment and maintenance records. Check-ins. A record of every cancellation. And two pieces that are not really business records: the class schedule shown on the app home screen, and a queue of check-ins held at the front desk when the Wi-Fi drops. Look at that list. Members are related records with strict rules. The schedule is a copy that can be rebuilt. The cancellation record must never be edited. The queue has to work even when the network does not. Each has a different shape, a different tolerance for mistakes and a different way of being read. That is the whole reason more than one storage format exists, and the whole reason this lecture is about choosing.
TRANSITION: Dissolve.

### Scene 7  ·  06:55 to 07:15  ·  21 sec  ·  ~50 words
VISUAL: [slide] Three-line recap card: "Persistence: RAM to non-volatile storage. Three steps: select, map, design. Business classes stay independent of the format."
MOTION: Lines build on "persistence", "three steps" and "independent".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. Persistence means saving object state from volatile memory to storage that survives. The data management layer is designed in three steps: select the format, map the classes, design the data access classes. And the business classes stay independent of the format, so storage can change in one place.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Files: sequential and random access, and five file types
### Scene 8  ·  07:15 to 08:23  ·  68 sec  ·  ~164 words
VISUAL: [flow-animation] A row of ten booking record boxes. A read cursor slides left to right across them, lighting each box, stopping at the sixth. Beside it, a tally counter ticks.
MOTION: The cursor starts on "from the front"; the counter ticks on "reading what it does not want"; the whole row lights up on "nightly report".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "sequential-access file".
NARRATION: Let's begin with the oldest storage format there is, the file, and the two ways of reaching a record in one. A sequential-access file is read or written from the front to the back, like a cassette tape. Records can be any length, which is convenient, and the file can be unordered, in arrival order, or ordered by a key. When a job needs every record anyway, a sequential file is superb. A nightly report that prints every booking streams through the data once, with no wasted effort. But ask it to find one record and it becomes slow. The program has to read everything in front of the record it wants. In an unsorted file of ten thousand booking records, finding a random one means reading about five thousand of them on average. If the file is sorted by key, you can at least stop as soon as you pass the place the record should be, but you still read from the start.
TRANSITION: Push.

### Scene 9  ·  08:23 to 09:31  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] The figure w11a-sequential-vs-random.svg: first the sequential row, then the dashed divider, then the random-access row with byte offsets, and the arrow jumping to booking six.
MOTION: The sequential row builds on "five records it does not want"; the offsets appear on "sixty-four"; the jump arrow draws on "three hundred twenty".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three hundred twenty". Say "illustrative sixty-four byte records".
NARRATION: A random-access file solves that by letting the program jump. The usual trick is that every record has the same length. Suppose, as an illustration, every booking record takes sixty-four bytes. Then booking number six does not need to be searched for. It starts at byte six minus one, times sixty-four, which is three hundred twenty. The program moves there, reads sixty-four bytes, and it is done. In Python that is a seek followed by a read. Updating works the same way, you overwrite that one record in place. Two cautions. Random access does not forbid reading in order, it just adds the option to jump. And fixed length has a cost. Short values waste space, and adding a field means rewriting the whole file. When you want to find a record by its key instead of its number, you keep a second file, an index, that maps keys to positions. That index is the first step on the road to a real database.
TRANSITION: Dissolve.

### Scene 10  ·  09:31 to 10:38  ·  67 sec  ·  ~162 words
VISUAL: [slide] A "What files leave to you" list builds: no query language, duplicate data, no locking, no integrity checks, no access control. Beside it, a photo placeholder of a paper equipment binder and two spreadsheets with the same member typed twice.
MOTION: Bullets build on "query language", "copies drift", "locking" and "access control"; the binder and spreadsheets slide in on "paper binders".
AVATAR: Picture-in-picture bottom-right, wry.
CAPTION NOTES: Say "referential integrity" if spoken.
NARRATION: Files are simple, fast for the jobs they suit and available in every language. They also leave almost everything else to you. There is no query language, so every question is a program you have to write. The same fact tends to be stored in several files. A member's address sits in the sign-up file and again in the billing file, and sooner or later the two disagree. There is no locking, so two programs writing at once can corrupt the file. Nothing checks that a booking refers to a member who exists. And apart from what the operating system gives you, there is no access control. Pulse is living a version of this right now. Equipment condition is a paper binder plus a spreadsheet that someone updates when they remember. Member details are typed into two systems by hand. None of that is a failure of the people. It is what happens when data lives in places that cannot enforce anything.
TRANSITION: Push.

### Scene 11  ·  10:38 to 11:38  ·  60 sec  ·  ~146 words
VISUAL: [chart] A five-row table builds one row at a time: file type, what it holds, Pulse example. First two rows: Master, Lookup.
MOTION: The master row builds on "master"; the lookup row builds on "lookup"; a small lock icon appears next to lookup on "rarely changes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Booking status values" as seven valid values.
NARRATION: Now to five jobs that data plays in nearly every business system. The names come from file-based systems, but the roles survive when the data moves into a database, where each becomes a table or group of tables. First, the master file. It holds the core, long-lived records of the business. At Pulse that is the members file, one record per member, kept for as long as the person is a customer. Second, the lookup file. It holds fixed values used to validate and display, and it rarely changes. The list of class types, the four studios, and the seven valid statuses of the Booking state machine are all lookup data. When the app checks that a status is one of Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled or NoShow, it is consulting a lookup. These are small, read everywhere, and a mistake in them spreads everywhere.
TRANSITION: Dissolve.

### Scene 12  ·  11:38 to 12:42  ·  64 sec  ·  ~154 words
VISUAL: [flow-animation] A three-row batch update: old master rows 1001 Basic, 1002 Basic, 1003 Premium on the left; a sorted transaction file in the middle with "upgrade to Premium" and "freeze"; a new master on the right. Two cursors move down both inputs together.
MOTION: Cursors move down together on "read side by side"; the new rows write on "new master"; a red label "same word, different meaning" appears on "database transaction".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "transaction file" and "database transaction" distinctly.
NARRATION: Third, the transaction file. It holds changes waiting to be applied to a master, and it may be thrown away afterward or kept in case someone needs the changes again. Picture the day's sign-ups, plan changes and freezes. Here is the classic way to use it. At night the old master file and the sorted transaction file are read side by side, in order. Member one thousand one has no transaction, so is copied across. Member one thousand two has an upgrade to Premium, so the new master shows Premium. Member one thousand three has a freeze, so the new master shows Frozen. Because both files are read straight through, sequential access is exactly right here. Notice a naming trap. A transaction file is a list of changes to apply. A database transaction, which we meet shortly, is a group of operations that succeed or fail together. They share a word, not a meaning.
TRANSITION: Push.

### Scene 13  ·  12:42 to 13:46  ·  64 sec  ·  ~155 words
VISUAL: [slide] Two cards. Left: "Audit file: who changed what, when, before and after", with a cancellation log line. Right: "History file: old records kept, out of the way", with a drawer icon labeled "retention period is a business rule".
MOTION: The log line types in on "cancelled"; the drawer slides in on "history"; an "assumption" tag attaches to retention on "chooses".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "audit". Say "retention period".
NARRATION: Fourth, the audit file. It records data that has changed over time: who changed what, when, and often the values before and after. Its value is that the record exists, cannot be quietly rewritten, and can be searched when someone asks. At Pulse the natural example is a log of every cancellation. Member, booking, time, and which screen the change came from. When a member says, I never cancelled that, the audit file is the answer. Fifth, the history file, also called an archive. It holds past records the daily system no longer needs but the business is not ready to throw away, such as completed bookings older than a chosen period. How long is that period? The case packet does not say. It is a business decision, so treat any number as an assumption until the studio managers and the bookkeeper agree. Moving old rows out also keeps the working tables small and fast.
TRANSITION: Dissolve.

### Scene 14  ·  13:46 to 14:04  ·  18 sec  ·  ~43 words
VISUAL: [slide] Three-line recap card: "Sequential: read in order. Random: jump by position. Five roles: master, lookup, transaction, audit, history."
MOTION: Lines build on "sequential", "random" and "five roles".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Sequential files are read in order and suit batch work. Random-access files jump straight to a record, usually because records have a fixed length. And data plays five roles in any system: master, lookup, transaction, audit and history, whatever technology holds it.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Relational databases and transactions
### Scene 15  ·  14:04 to 15:11  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] Two small tables build: members with primary key member id, and bookings with a foreign key member id. A line connects the foreign key to the primary key. A booking row with member id 9999 is rejected with a red stamp.
MOTION: The primary key column highlights on "primary key"; the connecting line draws on "foreign key"; the red stamp lands on "referential integrity".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Structured Query Language" once more and "SQL". Say "referential integrity".
NARRATION: Now the workhorse. A relational database is a set of tables. Each table has rows, which are records, and columns, which are attributes. Each table has a primary key, a column whose value identifies each row uniquely. One table links to another by storing the other's primary key as a foreign key. Pulse's bookings table stores a member id, and that member id must match a row in the members table. The DBMS enforces that. This guarantee is called referential integrity, and it means you cannot create a booking for a member who does not exist, and you cannot delete a member who still has bookings without dealing with them first. The language for working with all this is Structured Query Language, SQL. It is declarative and set-oriented. You do not write a loop that visits each booking. You describe the set of rows you want, such as confirmed bookings grouped by studio, and the database decides how to find them.
TRANSITION: Dissolve.

### Scene 16  ·  15:11 to 16:21  ·  70 sec  ·  ~169 words
VISUAL: [diagram-build] The figure w11a-pulse-schema.svg builds: members, then bookings, then class sessions, then studios; the junction note appears last.
MOTION: Tables appear on "members", "bookings", "class sessions" and "studios"; the note slides in on "junction table"; the foreign key columns highlight on "its own facts".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "junction table". Say "zero or many".
NARRATION: Here is a slice of the Pulse system in relational form. Members, studios, class sessions, and bookings. One studio has zero or many class sessions. One member has zero or many bookings. One class session also has zero or many bookings. But look at the shape underneath. One member books many class sessions, and one class session holds many members. A single column cannot hold many, so the link gets a table of its own. That is a junction table, and here it is bookings. It does more than link, though. It carries facts of its own: the status, moving through the Booking state machine, and the time the booking was made. When you build your schema for Assignment five, this is the question to ask about every pair of tables. Is the relationship one to many, in which case a foreign key on the many side is enough, or many to many, in which case you need a junction table, and what facts belong to the link itself?
TRANSITION: Push.

### Scene 17  ·  16:21 to 17:20  ·  59 sec  ·  ~143 words
VISUAL: [flow-animation] Two updates run in order: booking A becomes Cancelled, then booking B becomes Confirmed. A lightning bolt strikes between them. Left lane: no transaction, a seat is empty and a member waits. Right lane: a transaction rolls both back.
MOTION: Update one runs on "first change"; the bolt strikes on "crashes"; the right lane rolls back on "all or nothing".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Say "transaction" and "waitlisted".
NARRATION: Now the idea that makes a database more than a clever file. Consider a member cancelling a booking in a full class. Two things must happen. Her booking becomes Cancelled, and the next member on the waitlist becomes Confirmed. Suppose the server crashes after the first change and before the second. The class has an empty seat, a member is still waiting, and nobody knows. The fix is to treat both changes as one transaction. Either every change in the group is saved, or none is. In Python's sqlite3 module you wrap the two statements in a with block on the connection, and the library commits if the block finishes and rolls back if an error escapes. Whatever the language, the principle is the same. Group the changes that belong together, so that the database can never show the world a half-finished state.
TRANSITION: Dissolve.

### Scene 18  ·  17:20 to 18:27  ·  67 sec  ·  ~163 words
VISUAL: [chart] Four cards labeled A, C, I and D build one at a time, each with a Pulse sentence: cancel and promote together; only valid statuses; two members, one seat; committed means kept.
MOTION: Cards build on "atomicity", "consistency", "isolation" and "durability"; a seat icon splits in two on "last seat".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell out "A, C, I, D" as the letters and say "ACID". Say "isolation level".
NARRATION: Transactions come with four promises, known by the acronym ACID. Atomicity: all the changes happen or none do. Consistency: the database moves from one valid state to another, so rules such as the allowed status values, a unique email and valid foreign keys hold before and after. Isolation: transactions running at the same time do not see each other's half-finished work. Picture two members tapping Book on the last seat of the Riverside six a.m. cycling class at the same instant. Without isolation both can read one seat left and both book it. With isolation they are handled as if one after the other, so the second sees the class full. How that is done depends on the product and its isolation level. A common tool is to lock the class row while checking and inserting. And durability: once the database says committed, the work survives a crash or a power cut. Those four, together, are why business records live in relational databases.
TRANSITION: Push.

### Scene 19  ·  18:27 to 19:36  ·  69 sec  ·  ~167 words
VISUAL: [whiteboard] Whiteboard adds a small table of three draft designs with a red cross, then fixed versions with a green tick: a member row with two phone numbers in one cell; bookings with member name; class sessions with studio address.
MOTION: The first draft appears on "two numbers in one cell"; the second on "depends only on the member"; the third on "depends on the studio, not the session"; ticks appear on "move it".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "first normal form", "second normal form", "third normal form". Say "normalization".
NARRATION: A design that stores the same fact in two places will eventually disagree with itself. Normalization is the discipline of arranging columns so each fact lives once, and for Assignment five you need three levels. First normal form says each cell holds one value. A member row with two phone numbers in one cell breaks it, so phones get a table of their own. Second normal form says every non-key column depends on the whole key. Imagine bookings with a key of member and session, plus a member name column. The name depends only on the member, so it belongs in members. Third normal form says no non-key column depends on another non-key column. A class sessions table holding the studio address depends on the studio, not on the session, so the address belongs in studios. For your assignment, pick a table from your own schema, not these. What is being tested is whether you can see which fact is stored more than once, and say why.
TRANSITION: Dissolve.

### Scene 20  ·  19:36 to 20:36  ·  60 sec  ·  ~145 words
VISUAL: [screen-recording] A code editor shows the lab's starter dal.py with the connect function, the two table definitions and a delete_member stub. A terminal shows pytest running.
MOTION: The schema highlights on "members and bookings"; the pragma line appears on "foreign keys switched on"; the delete stub highlights on "refuses".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "SQLite" as S, Q, Lite. Say "pragma foreign keys on". Say "Lab five".
NARRATION: A word about Lab five, because it uses everything in this segment. The lab builds a small data access layer on SQLite, a relational engine that runs inside your program and keeps a database in one file. It uses two tables from this very schema, members and bookings. There is a trap worth knowing. SQLite reads foreign key declarations but does not enforce them unless every connection runs the pragma command that switches foreign keys on. So the lab asks your layer to enforce a business rule itself. A member who still has bookings cannot be deleted. The write-up asks you to explain why refusing is better than quietly deleting everything. Think about what disappears with those bookings. Billing history. No-show records. Evidence of who attended. The rule is not fussiness. It is how the data layer protects the business from its own tidy-up scripts.
TRANSITION: Dissolve.

### Scene 21  ·  20:36 to 20:53  ·  17 sec  ·  ~40 words
VISUAL: [slide] Three-line recap card: "Tables, keys, referential integrity. Transactions and ACID. Normalize: one fact, one place."
MOTION: Lines build on "keys", "ACID" and "one place".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Relational databases link tables by keys and enforce referential integrity. Transactions group changes under the four ACID promises, atomicity, consistency, isolation and durability. And normalization keeps each fact in exactly one place, so the data cannot disagree with itself.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: which ACID promise is broken?
### Scene 22  ·  20:53 to 22:55  ·  122 sec  ·  ~78 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card with four short failures to match to an ACID property, and a countdown ring.
MOTION: The four failures appear one at a time on "four failures"; the ring fills across the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say the property names clearly.
NARRATION: Pause the video and try this. Four things went wrong at Pulse. One, the server crashed after a cancellation was saved but before the next member was promoted. Two, two members both saw one seat left and both received it. Three, a booking was confirmed and acknowledged, then lost after a power cut. Four, a booking was saved with the status Maybe. Match each failure to the ACID property that should have prevented it. You have ninety seconds.
PAUSE: 90
QUESTION: Match each failure to the ACID property that should prevent it. (1) The server crashes after a cancellation is saved but before the waitlisted member is promoted. (2) Two members both read "one seat left" and both are given it. (3) A booking is confirmed and acknowledged, then lost after a power cut. (4) A booking is saved with the status "Maybe".
REVEAL: (1) Atomicity: the two changes are one all-or-nothing unit. (2) Isolation: concurrent transactions must not see each other's partial work, so the second member sees the class full. (3) Durability: once committed, the booking survives a crash. (4) Consistency: a constraint on the allowed status values rejects an invalid state.
TRANSITION: Dissolve.

### Scene 23  ·  22:55 to 24:03  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Left: the four failures with colored tags. Right: the matching ACID card lighting up for each answer as it is explained.
MOTION: Each tag matches on "atomicity", "isolation", "durability" and "consistency"; a check icon lands on each.
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say each property by name.
NARRATION: Here is how that comes apart. Failure one is atomicity. The cancellation and the promotion were meant to be a single unit, and a crash split them. Failure two is isolation. Both members read the same state because their transactions overlapped, so the fix is to make the check and the insert behave as if they ran one at a time. Failure three is durability. Once the database has said committed, a power cut must not erase the work, and that is why a DBMS writes to a log on disk before it answers. Failure four is consistency. A rule said a status must be one of seven values, and the database should have refused Maybe. If you matched two of these by looking for the word, a good habit is to ask a different question. What would the member or the front desk see? Half a change, a double seat, a lost booking, or a nonsense value. Each symptom points at one promise.
TRANSITION: Cut.

## SEGMENT 7 [content]: Object-oriented and object-relational databases
### Scene 24  ·  24:03 to 25:14  ·  71 sec  ·  ~172 words
VISUAL: [diagram-build] A class box Booking turns into an object b1 stored directly inside a box labeled OODBMS, with an extent shown as a stack of all Booking instances and an object identifier tag.
MOTION: The extent stack builds on "extent"; the identifier tag attaches on "object identifier"; inheritance arrow draws on "inheritance".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "object-oriented database management system" then "OODBMS" as letters O, O, D, B, M, S. Say "ObjectDB" and "ObjectStore".
NARRATION: Relational databases store rows. An object-oriented database management system, or OODBMS, stores objects directly. Every class has an extent, which is the set of all stored instances of that class. The extent is roughly the equivalent of a table. The system gives each object an identifier, the object identifier or OID, that never changes however its values change. Inheritance, references between objects and nested structures are supported natively, so a program can store a whole graph of linked objects and fetch it back intact. ObjectDB and ObjectStore are examples. Why isn't everything built this way? Most of these products are tied to one programming language. Their reporting tools are thin, because the world's reporting tools speak SQL. And skilled staff are hard to find. They live in niches with complex data, such as engineering designs and multimedia. For Pulse, whose people know SQL and whose managers want reports, an OODBMS would be a hard sell. In short, an OODBMS removes the translation step, and pays for that with portability, tooling and people.
TRANSITION: Dissolve.

### Scene 25  ·  25:14 to 26:31  ·  77 sec  ·  ~185 words
VISUAL: [side-by-side] Left: a relational table with a JSON column and an array column. Right: a ladder from "plain relational" to "object-relational" to "object-oriented" labeled how much object support each has.
MOTION: Ladder rungs appear on "relational", "object-relational" and "object-oriented"; the JSON column highlights on "JSON".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "object-relational database management system" and "JavaScript Object Notation, or JSON". Say "PostgreSQL" as Post-gres-Q-L.
NARRATION: Between the two worlds sits the object-relational database management system. It is a relational DBMS with extensions that make richer values fit in a table. User-defined types, arrays, composite values, in some products table inheritance, and in many, columns that hold JavaScript Object Notation, or JSON, which is a text format for nested data. You keep SQL, the permissions model and the concurrency control. You gain somewhere to put object-shaped data. PostgreSQL is a widely used example. Do not oversell it. The data is still in tables, so the gap between objects and tables is reduced, not removed. For Pulse the practical meaning is modest and useful. If class-type notes vary by class, a JSON column on a relational table may be enough, without bringing in a second kind of database. Ask what the extra feature buys before you add a product. Also notice what stays the same. Constraints, transactions and joins all still work, which is why teams already running a relational database like these extensions. Many well-known relational products now carry some object features, so the line between the two groups is blurry.
TRANSITION: Push.

### Scene 26  ·  26:31 to 27:56  ·  85 sec  ·  ~205 words
VISUAL: [diagram-build] A StaffMember class with Instructor and PersonalTrainer subclasses on the left; on the right, three possible table layouts sketched: one table with a type column, a table per subclass, a table per class. A question mark hovers over the choice.
MOTION: The hierarchy draws on "StaffMember"; the three layouts appear on "one table", "per subclass" and "per class"; the question mark pulses on "Lecture eleven B".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "impedance mismatch". Say "StaffMember", "Instructor" and "PersonalTrainer".
NARRATION: The friction between objects and tables has a name, the impedance mismatch. Look at where the two models disagree. Objects inherit. Instructor and PersonalTrainer are both StaffMember, and a table has no is-a relationship, so you must decide how a hierarchy turns into tables. One table with a type column, a table per subclass, or a table per class. Objects hold references and collections. A Member holds a list of Bookings, while a table stores the link as a foreign key in the other direction. Objects have an identity in memory whatever their values, and rows are identified by key values. And navigating from a member to her bookings is a pointer hop in memory but a join in SQL. This is the price of the relational model's strengths, and tools called object-relational mappers reduce the work without removing the mismatch. Here is a concrete cost for Pulse. If bookings lived as objects inside an OODBMS, the no-show rate by membership tier would mean writing a program that walks every booking. In the relational design it is one grouped query. How to map the Pulse classes is Lecture eleven B. One correction before we move on: MongoDB, which comes next, is not an object-oriented database.
TRANSITION: Dissolve.

### Scene 27  ·  27:56 to 28:13  ·  17 sec  ·  ~41 words
VISUAL: [slide] Three-line recap card: "OODBMS: objects, extents, identifiers, tied to a language. Object-relational: tables with richer types. Mismatch: inheritance, references, identity, navigation."
MOTION: Lines build on "OODBMS", "object-relational" and "mismatch".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. An object-oriented database stores objects directly, with extents and identifiers, usually tied to one language. An object-relational database is relational with richer types. And the impedance mismatch is the friction between objects and tables, which mapping work has to resolve.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: NoSQL: key-value, document, graph, time-series and in-memory
### Scene 28  ·  28:13 to 29:16  ·  63 sec  ·  ~153 words
VISUAL: [slide] A headline "NoSQL means not only SQL" over five labeled tiles: key-value, document, graph, time-series, in-memory. Beneath, two small "myth" stickers: "no SQL at all" and "no transactions at all", both crossed through.
MOTION: Tiles slide in on "five families"; the two myth stickers cross out on "not universal".
AVATAR: Picture-in-picture bottom-right, careful and clear.
CAPTION NOTES: Say "N, o, S, Q, L" first, then "NoSQL". Say "not only SQL".
NARRATION: The next family is NoSQL, and the name causes most of the confusion. Read it as not only SQL. These stores appeared to cope with very large amounts of data spread across many machines, and with data whose shape does not fit neatly into tables. Typical traits are flexible or missing schemas, growing by adding machines, and in many designs a relaxed model of consistency. Notice the words typical and many. Some NoSQL products offer query languages very like SQL. Some offer transactions across several records. And there is no rule that says they are faster. The label hides a lot of variety, so the useful way to learn the family is by data model. Five of them matter today: key-value, document, graph, time-series and in-memory. For each, ask the same two questions. What is the shape of the data it is built for, and what does it give up to get there?
TRANSITION: Push.

### Scene 29  ·  29:16 to 30:18  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] A big lookup table with keys on the left and opaque value boxes on the right. An arrow goes from key "member 1204" straight to its value. A question "all members who joined in March?" is shown with a red cross.
MOTION: The key-to-value arrow draws on "by its key"; the red cross appears on "across the values".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Redis" as Red-iss, and "DynamoDB" as Dynamo-D-B.
NARRATION: A key-value store is the simplest model. It holds pairs, a unique key and a value, and the database often treats the value as opaque. You ask for the value by its key, and that is all you can do. That limit is the source of its strength. With only one way in, the store can be extremely fast and can be spread across many servers. Redis and Amazon DynamoDB are examples. At Pulse, a lookup from member id to a cached profile, or a login session, has exactly that shape. What it cannot do is answer a question across the values. Every member who joined in March has no key to ask for, so that question becomes your own program scanning everything. A key-value store is a fine tool when you always know the key, and a poor one when you only know what you are looking for.
TRANSITION: Dissolve.

### Scene 30  ·  30:18 to 31:25  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Left: the three relational tables with a join arrow. Right: one nested JSON document for class session seventy-seven, with the studio and two bookings inside it.
MOTION: Join arrows draw on "join"; the document builds from the outside in on "nested"; the duplicated studio name highlights on "copied".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "MongoDB" as Mongo-D-B, never "Mango". Say "JSON-like".
NARRATION: A document database stores self-contained documents, usually JSON-like, in collections. Different documents in the same collection can carry different fields, which is why the schema is called flexible. MongoDB and Couchbase are examples. MongoDB is a document store. It is not an object-oriented database, whatever you may have heard. Picture one class session as a single document. Its topic, its capacity, its studio, and a list of bookings nested inside it. The roster for that class comes back in one read, with no join. That is the strength. The cost is duplication. The studio name and the member names are copied into documents, and renaming a studio now means updating every document that carries it, with a risk that one is missed. Documents suit content read and written as a unit, and whose fields vary. The description page for each class type is a good fit, because yoga has a props list, cycling has bike setup notes, and high intensity interval training has circuits.
TRANSITION: Dissolve.

### Scene 31  ·  31:25 to 32:26  ·  61 sec  ·  ~147 words
VISUAL: [diagram-build] A small graph of member nodes and class nodes joined by "attended" edges. A path highlights from Member 1204 through a class to another member, then to that member's other class.
MOTION: Nodes appear on "nodes"; edges draw on "edges"; the path highlights on "two hops".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Neo4j" as Neo-four-J, "Neptune", and "Cypher". Say "hypothetical".
NARRATION: A graph database stores nodes, which are things, edges, which are relationships, and properties on both. Questions are answered by following edges, and the query language is built for that. Neo4j and Amazon Neptune are examples, and Neo4j's language is called Cypher. Pulse does not need one today. The case packet puts social and rewards features out of scope. But as a thought experiment, suppose marketing wanted to suggest classes using who attends with whom. The question is a walk. From this member, to the classes she attends, to the other members in them, to what those members attend. In SQL that is a self-join, and each extra hop is another join, which gets heavy fast. In a graph the links are stored directly, so following them stays cheap. When the relationships are the data, a graph earns its place. When they are not, it does not.
TRANSITION: Push.

### Scene 32  ·  32:26 to 33:40  ·  74 sec  ·  ~179 words
VISUAL: [chart] Two horizontal bars on a log-style scale: check-ins, about fifty-six hundred a week across four studios, and sensor readings, about one point two million a day. A banner reads "illustrative assumptions".
MOTION: The first bar draws on "check-ins"; the second bar draws, far longer, on "one point two million"; the banner appears on "hypothetical".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "InfluxDB" as Influx-D-B and "TimescaleDB". Say "illustrative".
NARRATION: A time-series database is built for timestamped data that arrives continuously and is asked about by time range. Averages over the last six hours, the maximum today, the trend this month. It compresses, partitions by time, and expires old data cheaply. InfluxDB is an example, and TimescaleDB adds time-series features to PostgreSQL. Now test whether Pulse needs one. Check-ins run about one hundred eighty a weekday per studio, and two hundred fifty on weekends, which is roughly fourteen hundred a week per studio and about fifty-six hundred across four. That is a trivial load for a relational table. Now imagine, hypothetically, sensors on the machines. If each of about thirty-five machines per studio reported every ten seconds, that is eight thousand six hundred forty readings per machine per day, around three hundred two thousand per studio, and about one point two million a day overall. Those are illustrative assumptions, and the contrast is the lesson. Both are called events, yet they differ by more than a thousand to one. Check-ins stay relational. Sensor streams would earn a time-series store.
TRANSITION: Dissolve.

### Scene 33  ·  33:40 to 34:45  ·  65 sec  ·  ~156 words
VISUAL: [flow-animation] A flow: app asks cache, hit returns; on a miss the app reads the relational database, writes the answer to the cache with an expiry timer, returns it. A separate path shows a booking request going straight to the database, not the cache.
MOTION: The miss path lights on "on a miss"; the expiry timer ticks on "expires"; the booking path draws on "never decides".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "in-memory database". Say "Apache Ignite" as Apache Ig-night.
NARRATION: An in-memory database keeps its working data in RAM, which is far faster than disk. Redis and Apache Ignite are examples. The most common use is a cache, a fast copy of data that permanently lives somewhere else. At Pulse the class schedule on the home screen is a natural fit. Many members read it, and it changes a few times a day. The pattern is simple. The app asks the cache. On a miss, it reads the relational database, stores the answer in the cache with an expiry time, and returns it. Two cautions. A cached copy can be stale, so when a class is cancelled or moved, the entry must be removed or expire quickly. And a cache never decides whether a seat is free. That check happens in the database, inside a transaction. Memory is also volatile, so anything that must persist is stored elsewhere, or the product's persistence option is switched on.
TRANSITION: Push.

### Scene 34  ·  34:45 to 35:59  ·  74 sec  ·  ~179 words
VISUAL: [side-by-side] Left: "Strong consistency": two copies, a cut link, a request refused. Right: "Eventual consistency": two copies, a cut link, a request accepted, then a sync arrow and a possible conflict flag.
MOTION: The link cuts on "the network between copies is cut"; the left request is refused on "refuse"; the right request is accepted and the conflict flag appears on "reconcile later".
AVATAR: Picture-in-picture bottom-right, measured.
CAPTION NOTES: Say "eventual consistency". Say "C, A, P" if "CAP" is spoken, and "trade-off".
NARRATION: Many NoSQL and distributed designs keep copies of data on several machines and accept that the copies may disagree for a short time. Eventual consistency is the promise that if updates stop, all the copies will converge. Until then a read can return an older value. A practical way to see the trade-off, often called the CAP trade-off, is this. When the network between copies is cut, a system must pick one. Refuse some requests so that everything stays consistent, or answer from what it has and reconcile later. Neither is wrong. A bank transfer and the last seat in a class call for the first. A count of how many people liked a post is fine with the second. Do not turn this into slogans. Not all NoSQL lacks transactions, not every relational setup is strictly consistent, and many products let you choose per operation. The honest version is narrower. Strict ACID across many records is the relational default, while eventual consistency buys availability and distance, at the price of a disagreement someone must write a rule for.
TRANSITION: Dissolve.

### Scene 35  ·  35:59 to 36:16  ·  17 sec  ·  ~41 words
VISUAL: [slide] Three-line recap card: "Key-value: by key. Document: nested, flexible. Graph: relationships. Time-series: timestamped streams. In-memory: speed, with a cache for the schedule."
MOTION: Lines build on "key", "document" and "time-series".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. NoSQL is a family defined by data model. Key-value stores fetch by key, document stores hold nested JSON-like documents, graphs follow relationships, time-series stores take timestamped streams, and in-memory stores buy speed. Each one gives something up, often strict consistency.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: the home-screen schedule
### Scene 36  ·  36:16 to 38:43  ·  147 sec  ·  ~66 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with the question about the home-screen class schedule and three prompts: which format, what could go wrong, where must the seat check happen. A countdown ring is shown.
MOTION: The three prompts appear one at a time on "three prompts"; the ring fills across the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "home screen".
NARRATION: Pause the video and try this. Many members open the Pulse app each morning and read the same class schedule, and it changes only a few times a day. One, which storage format would you use to serve it? Two, what could go wrong with that choice? Three, where must the decision that a seat is free still be made? You have one hundred twenty seconds.
PAUSE: 120
QUESTION: The class schedule on the app home screen is read by many members and changes only a few times a day. (1) Which storage format would you use to serve it? (2) What could go wrong with that choice? (3) Where must the decision that a seat is free still be made?
REVEAL: (1) An in-memory cache in front of the relational database, which stays the source of truth. At Pulse's size, plain relational reads with good indexes are also defensible until load is measured. (2) The cache can be stale after a class is cancelled or moved, so entries need an expiry or must be removed on change, and a restart empties it. (3) In the relational database, inside a transaction, never from the cache.
TRANSITION: Dissolve.

### Scene 37  ·  38:43 to 39:50  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left: the schedule request flow through a cache. Right: the booking request flow straight to the database inside a transaction box.
MOTION: The left path lights on "cache"; the right path lights on "inside a transaction"; a stale-data warning appears on "stale".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "source of truth".
NARRATION: Here is how that comes apart. For one, a cache in memory in front of the relational database. The database stays the source of truth, and the cache holds a rebuildable copy that serves the heavy reading. I would add that at Pulse's scale, a well-indexed relational query might serve the screen without any cache, and starting there is a good answer too. Add a cache when you can measure the load. For two, the danger is staleness. If a class is cancelled and the cache still shows it, members tap a class that is gone. So each entry needs a short expiry, or must be removed when the schedule changes, and a restart empties the cache, so the database must be able to rebuild it. For three, the seat decision is made in the database inside a transaction, never from the cache. A cache answers the question what should I show, and the database answers the question may I book.
TRANSITION: Cut.

## SEGMENT 10 [content]: Cloud, distributed and fog data
### Scene 38  ·  39:50 to 40:55  ·  65 sec  ·  ~158 words
VISUAL: [slide] Two columns for a managed cloud database. Left: "The provider handles", with hardware, backups, patching, failover. Right: "You still own", with design, cost watching, data location, connectivity. A small Pulse note: "no database administrator on staff".
MOTION: Left column builds on "provider handles"; right column builds on "you still own"; the Pulse note appears on "no database administrator".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "database administrator". Say "managed service".
NARRATION: Now the question of where the data lives. A cloud database is a database in any format run by an outside provider. In a managed service, the provider looks after hardware, backups, patching and failover, and you pay by usage. For Pulse the attractions are real. The staff list in the case packet has no database administrator, hosting is already a separate operating cost line, and a fifth studio adds load without adding a server room. The trade-offs are just as real. The cost keeps running and grows with use. You have less control over tuning and upgrades. There are rules about where data physically sits. And you depend on the network, which matters, because the case packet warns that studio Wi-Fi was never built to carry a business-critical system. A managed cloud database is a good home for the central records, and a poor one for anything the front desk must do when the link is down.
TRANSITION: Push.

### Scene 39  ·  40:55 to 41:56  ·  60 sec  ·  ~146 words
VISUAL: [diagram-build] Three panels. Replication: three nodes each holding the same full copy. Sharding: three nodes each holding a different slice, split by studio. Active-active versus active-passive: arrows showing writes going to two nodes, versus one with a standby.
MOTION: Panels build on "replication", "sharding" and "active-passive"; the slices highlight by studio on "split by studio".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "homogeneous" and "heterogeneous". Say "active-active" and "active-passive".
NARRATION: A distributed database is a collection of logically related databases spread across a network and managed as one. Two techniques do the spreading. Replication keeps copies of the same data on several nodes, for availability and faster reads. Sharding splits the data by key, so each node holds a part, for scale. A distributed system can be homogeneous, with the same DBMS everywhere, or heterogeneous, with different products working together. Its nodes can be active-active, where several accept writes, or active-passive, where one takes writes and a standby takes over on failure. Each choice buys something and costs something. Active-active needs a rule for two conflicting writes. Sharding by studio would work, but about nine thousand members is far too small a load to justify it. For Pulse the sensible subset is replication for resilience, and sharding stays on the shelf until the numbers say otherwise.
TRANSITION: Dissolve.

### Scene 40  ·  41:56 to 43:01  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The figure w11a-storage-map.svg builds: the central cloud with four stores, then four studio fog nodes with arrows up, then the dashed Northside node.
MOTION: The cloud stores appear on "cloud"; the fog nodes appear on "one per studio"; the dashed Northside node draws on "one more node".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Internet of Things" first, then "I, o, T". Say "Northside".
NARRATION: Fog computing extends the cloud to the edge of the network. Computing and storage sit on nodes near where data is produced, between the devices and the cloud. A nearby node handles what it can, filters the rest, and forwards what the cloud needs. Its selling points are proximity, decentralization and scale, and sensor networks and the Internet of Things are its home ground. Here is the Pulse picture. A central cloud holds the relational database, the cache, the audit log and, if ever needed, a time-series store. Each studio has a small node with a local store and a check-in queue. When the link drops, the Harbor desk keeps checking members in against its local copy, because a check-in uses a booking that already exists. When the link returns, the queue is sent up. And when Northside opens, you add one more node. You do not redesign anything. That is exactly what the case packet asks for.
TRANSITION: Push.

### Scene 41  ·  43:01 to 44:06  ·  65 sec  ·  ~156 words
VISUAL: [whiteboard] The whiteboard adds a conflict scenario as two timelines: nine fifty-five, member cancels online; ten o'clock, desk offline checks her in. A question mark, then a card reading "rule for the studio managers".
MOTION: The first event drops on "cancels online"; the second on "checks her in"; the rule card appears on "business decision".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "five minutes to ten" and "ten o'clock". Say "walk-in".
NARRATION: That design is not free, and the cost has a name. Suppose at five minutes to ten a member cancels online, and at ten the desk, still offline, checks her in because its copy says she is booked. When the link returns, the cloud sees a cancellation and a check-in for the same booking. Which wins? No storage format can answer that. It is a business rule, so the analyst has to ask the studio managers and write the answer down. One option to propose for discussion is that a check-in at the door wins once the class has started. Walk-ins are harder still. The desk cannot see seats taken elsewhere, so the studio must decide what it may sell offline. And remember there is a lighter alternative for four studios. A check-in app that caches the day's bookings and queues the check-ins, without a full distributed database. Choose the lightest design that meets the requirement.
TRANSITION: Dissolve.

### Scene 42  ·  44:06 to 44:26  ·  20 sec  ·  ~49 words
VISUAL: [slide] Three-line recap card: "Cloud: provider runs it, you pay as you use. Distributed: replication copies, sharding splits. Fog: nodes near the data, with a rule for conflicts."
MOTION: Lines build on "cloud", "replication" and "fog".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A cloud database is run by a provider and billed by use. Distributed databases spread data by replication, which copies, and sharding, which splits. Fog nodes put storage near the studio so work continues offline, and the price is a conflict rule that the business has to define.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: Choosing a storage format
### Scene 43  ·  44:26 to 45:29  ·  63 sec  ·  ~153 words
VISUAL: [chart] A six-row table builds one row at a time: data shape, consistency needs, query patterns, scale, skills, cost. Each row has a "leans toward" column with a short list of formats.
MOTION: Rows appear on "data shape", "consistency", "query patterns" and "scale"; the leans-toward cells fill on "leans toward".
AVATAR: Picture-in-picture bottom-right, clear and unhurried.
CAPTION NOTES: Say "query patterns". Say "ad hoc".
NARRATION: No format is best. Each is good at something and costs something else, so a decision needs questions, and these six work well. Ask them of each data item, not of the system as a whole. First, data shape. Are these related records with strict rules, self-contained nested records, links between things, or timestamped readings? Those lean toward relational, document, graph and time-series, in that order. Second, consistency. Must two actions never conflict, or is a brief disagreement acceptable? The first leans toward ACID transactions, and the second can allow eventual consistency. Third, query patterns. Ad hoc questions across tables, lookups by key, walks along relationships, time-range summaries, or read everything in order? Relational, key-value or in-memory, graph, time-series and sequential file. Fourth, scale. How much data, how fast it arrives, how many locations. Be honest about the numbers. A single relational server comfortably handles most business systems, and Pulse's volume is small.
TRANSITION: Push.

### Scene 44  ·  45:29 to 46:32  ·  63 sec  ·  ~152 words
VISUAL: [slide] Fifth and sixth questions, skills and cost, on two cards, with two bonus cards below: "existing systems and data" and "maturity". A person icon at a laptop for skills, a monthly bill for cost.
MOTION: Cards build on "skills", "cost", "existing systems" and "maturity".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "total cost of ownership" if spoken.
NARRATION: Fifth, skills. Who can build it, run it, back it up and tune it? The best database on paper is the wrong one if nobody on staff can operate it, and the Pulse corporate team has an owner, two operations people and a bookkeeper. That pushes toward a product people already know, or one a vendor runs for you. Sixth, cost. Not only the licence, but hosting, operations, training and the cost of being wrong. Two more factors often decide it. What format is the data in today, and what do the systems it must connect to expect? Migrating from ClassSpot already costs money in the case packet. And maturity, meaning how long the technology has been proven and how easy it is to hire for. Newer is not automatically better, and claims that a technology is still maturing go out of date quickly, so check the current picture before you recommend.
TRANSITION: Dissolve.

### Scene 45  ·  46:32 to 47:32  ·  60 sec  ·  ~144 words
VISUAL: [flow-animation] A central relational database icon. Satellite stores attach one at a time, each with a tag stating its named reason: cache for read speed, audit table for disputes, local node for outages. A crossed-out satellite is labeled "because it is fashionable".
MOTION: Satellites attach on "cache", "audit" and "local node"; a cost meter rises with each on "back up, secure, monitor"; the crossed-out satellite appears on "fashionable".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "polyglot persistence".
NARRATION: Here is the working rule. For most business records, which are related, rule-bound and edited by several people at once, relational is the sound default. Every extra store adds something to back up, secure, monitor and learn, and adds a new consistency problem between stores. Using several stores, each for what it does best, has a name, polyglot persistence, and real systems end up there. The discipline is that every addition has a named reason. This cache, because the home screen is read constantly and changes rarely. This audit table, because disputes need the record. This local node, because the Harbor desk must work when the link drops. A reason such as it is fashionable is not a named reason. When you write your design in Assignment five, show the reason next to each choice, and say what condition would make you change it.
TRANSITION: Push.

### Scene 46  ·  47:32 to 48:33  ·  62 sec  ·  ~149 words
VISUAL: [screen-recording] The persistence-chooser widget. First the Compare tab: tick multi-record transactions and ad hoc joins, the list shrinks to relational and object-relational. Then Scenario mode: pick a format and deciding factor for the last seat. Then the SQL vs NoSQL tab and the Consistency tab with the link cut.
MOTION: The ticks land on "transactions and joins"; the feedback text appears on "deciding factor"; the link cut icon flashes on "cut the link".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "persistence chooser". Spell "NoSQL".
NARRATION: Now try it yourself with the persistence chooser, an interactive tool on this lecture page. It has four tabs. In the comparison table, tick the needs of a feature, for example multi-record transactions plus ad hoc joins, and watch the formats that are weak at either drop out. In scenario mode, you get nine Pulse Fitness decisions. Choose a format and the deciding factor, then read the feedback. Defensible alternatives earn credit with a caveat, because real choices have more than one reasonable answer. The SQL versus NoSQL tab shows one class session as tables and as a document, then asks four questions of both, and the shape that wins changes with the question. And the consistency tab lets you cut the Harbor link and book the last seat in strong mode and in eventual mode. Try each mode once. You will feel the trade, not just read it.
TRANSITION: Dissolve.

### Scene 47  ·  48:33 to 48:50  ·  17 sec  ·  ~40 words
VISUAL: [slide] Three-line recap card: "Six questions, per data item. Default relational. Add stores for named reasons."
MOTION: Lines build on "six questions", "relational" and "named reasons".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Choose per data item with six questions: shape, consistency, queries, scale, skills and cost. Default to relational for related, rule-bound records. And add another store only for a named reason, because each one adds cost and a consistency problem.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: a storage plan for PBMS
### Scene 48  ·  48:50 to 49:50  ·  60 sec  ·  ~145 words
VISUAL: [whiteboard] The running whiteboard from earlier is revisited. A header reads "Storage plan for PBMS". The arithmetic builds: one hundred sixty classes a week, twenty seats, three thousand two hundred bookings a week at most, times fifty-two.
MOTION: The classes figure writes on "one hundred sixty classes"; the product writes on "three thousand two hundred"; the yearly total writes on "one hundred sixty-six thousand four hundred".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each number in words. Say "upper bound".
NARRATION: Time to put the whole lecture to work on Pulse Fitness. The task is a storage plan for the Pulse Booking and Membership System. For each kind of data, name a format and say why, using the six questions. First, size the problem, because scale is the question people answer by feeling instead of arithmetic. The case packet says about one hundred sixty classes a week across all studios, with an average capacity of twenty. If every class were full, that is three thousand two hundred booking rows a week. Multiply by fifty-two weeks and the upper bound is one hundred sixty-six thousand four hundred rows a year. Real numbers are lower, because classes are not always full. For any relational server, that is small. Write it on the whiteboard, because it drives a lot of what follows. Nothing in the volume forces anything exotic.
TRANSITION: Dissolve.

### Scene 49  ·  49:50 to 50:51  ·  61 sec  ·  ~147 words
VISUAL: [chart] A storage plan table builds its first three rows: members and memberships, class sessions and bookings, equipment and maintenance. Columns: data item, shape and consistency, format, reason.
MOTION: Row one builds on "master tables"; row two builds on "capacity check"; row three builds on "paper binder".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "master tables".
NARRATION: Row one, members, memberships, studios and staff. These are related records with rules, such as a unique email, and they must not be duplicated. Format: relational, as master tables. Keys and constraints enforce uniqueness and integrity, and everyone knows SQL. Row two, class sessions and bookings. The shape is linked records, and the consistency need is the last seat. The capacity check and the insert must be atomic and isolated, and the seven statuses of the Booking state machine are enforced by a constraint. Format: relational, written inside transactions. Row three, equipment and maintenance records. Each machine has a condition status and a history, edited by coordinators, read by corporate in cross-studio reports. Related, edited and reported on, so relational again. This also replaces the paper binder. Three rows, one answer. That is not laziness. Most business data really is relational, and the plan should say so.
TRANSITION: Dissolve.

### Scene 50  ·  50:51 to 51:52  ·  62 sec  ·  ~149 words
VISUAL: [chart] Four more rows build: home-screen schedule, cancellation audit trail, lookup values, completed bookings past retention. Each has a short format and a reason.
MOTION: Rows build on "cache over the database", "append-only", "lookup tables" and "archive".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "append-only". Say "retention period is an assumption".
NARRATION: Now the rows that differ. Row four, the home-screen schedule. Read constantly, changed a few times a day, rebuildable. An in-memory cache over the relational database, with a short expiry, and the seat count still checked in the database. Row five, the cancellation audit trail. It is append-only, and disputes need it by member and date. An audit table in the same relational database, where the application has insert rights only, with no update or delete. That is durable and searchable, and a flat file would be hard to search. Row six, the status codes, class types and studio list. Small, fixed, read everywhere. Lookup tables, loaded into the app or the cache. Row seven, completed bookings past a retention period. Rarely read and must not be lost, so a history table or archive, with the period marked as an assumption until the managers and the bookkeeper choose it.
TRANSITION: Push.

### Scene 51  ·  51:52 to 52:57  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] The storage map figure again. The Harbor node is highlighted with a queue; the cloud is cut off with a red line. Then a faded time-series box in the cloud with a tag "only if sensors are added".
MOTION: The Harbor node highlights on "local store and queue"; the red line draws on "link is down"; the faded box appears on "hypothetical".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "fog node". Say "hypothetical" and "illustrative".
NARRATION: Row eight, the check-in during an outage. These are writes against a booking that already exists, and the desk must not stop. A local store and queue at each studio, a fog node, synced to the cloud when the link is back. Remember it also needs the conflict rule we raised, and an agreement about walk-ins. Row nine is the hypothetical one. Equipment sensor readings, about one point two million a day under our illustrative assumptions. If Pulse ever adds sensors, that volume and its time-range queries justify a time-series store. Today it is not in the plan. Notice what that row shows. A plan is not only what you choose now. It also records the condition that would add something later. Add a Northside node, and the design gets one more studio without a redesign, because each node holds only what its desk needs. Today's bookings for that studio, member status and the check-in queue.
TRANSITION: Dissolve.

### Scene 52  ·  52:57 to 53:59  ·  62 sec  ·  ~150 words
VISUAL: [whiteboard] A "Not chosen" panel is added: graph database, document store, object-oriented database, each with a red label and a blue "reverse if" line beneath.
MOTION: Entries appear on "no graph database", "no document store" and "no object-oriented database"; each reversal line writes on "reverse if".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "reverse if".
NARRATION: A good plan also lists what it left out, and why. No graph database, because nothing in scope depends on walking relationships. Reverse that if a recommendation feature is ever approved. No document store, because no data varies from record to record. If class-type content pages are added, a JSON column in the relational database would do the job first, and a document store would be the second step. No object-oriented database, because staff skills and reporting needs point to SQL, and the product would tie the system to one language. Writing these down does two things. It shows the steering group that the omissions are decisions, not oversights. And it stops the next person from adding a fashionable store, because the reversing condition is on the page. This is the same habit as the hard constraints from design strategy. Say what you decided, and what would change your mind.
TRANSITION: Push.

### Scene 53  ·  53:59 to 55:01  ·  62 sec  ·  ~149 words
VISUAL: [slide] A hand-back card with the open policy question and two small cards: "Lab five: members and bookings tables, a data access layer on SQLite" and "Assignment five, Part C: schema, normalization, junction table".
MOTION: The question card appears on "which action wins"; the lab and assignment cards slide in on "Lab five" and "Assignment five".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Lab five" and "Assignment five".
NARRATION: The plan ends with a question that no storage format can answer. If a booking is cancelled online while the desk is offline and has already checked the member in, which action wins? The analyst writes it down, proposes an option such as door check-in wins once class has started, and takes it to the studio managers. Now connect the plan to your own work. Lab five builds the relational core, the members and bookings tables, as a data access layer on SQLite, and its write-up is about why a member with bookings cannot just be deleted. Assignment five, Part C, asks for a schema of at least six tables with keys, a normalization example and a junction table decision. Part B asks for a physical architecture tied to the case constraints, so use the cloud and fog reasoning from today there. Due dates are on the week overview.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 54  ·  55:01 to 55:56  ·  55 sec  ·  ~134 words
VISUAL: [side-by-side] Two cards. Left: "NoSQL replaces relational" with a red cross, and "Mongo is an OODBMS" with a red cross. Right: the corrections: "Match the model to the need" and "MongoDB is a document store".
MOTION: The red crosses stamp on "replacement" and "object-oriented database"; the corrections slide in on "named need" and "document store".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "MongoDB" as Mongo-D-B.
NARRATION: Let's close the technical content with the mistakes that cost marks and cost projects. The first is treating NoSQL as the modern replacement for relational databases. Most Pulse data is related, rule-bound and updated at the same time by many people, which is relational territory. Pick a NoSQL model for a named need, such as timestamped streams or caching. The second is calling MongoDB an object-oriented database. It is a document store that holds JSON-like documents. An object-oriented database stores objects with identity, extents and inheritance, and is usually tied to a language. If you write that in an exam, be precise about which family you mean. A related slip is saying NoSQL never has SQL or transactions. Many products have both, in some form, and the honest claim is about defaults and trade-offs.
TRANSITION: Dissolve.

### Scene 55  ·  55:56 to 56:49  ·  53 sec  ·  ~129 words
VISUAL: [slide] Two cards. Left: "One format for everything" with a single box labeled database. Right: "Cache as truth" with a seat-count display showing a stale "one seat left" over a database showing zero.
MOTION: The single box splits into several on "item by item"; the stale display flashes on "cache".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "data item".
NARRATION: Third mistake, choosing one format for the whole system. Members, a schedule cache, an audit trail and a sensor stream have different shapes and different tolerances, so decide data item by data item, and expect the answer to be mostly relational with a few justified exceptions. Fourth, using a cache as the source of truth, or checking seat availability from a cached copy. A cache can be stale or lost. Whether a seat is free must be decided in the database, inside a transaction. If your design says the booking service reads the cache to decide, it is wrong, even if it is fast. Fast and wrong is still wrong, and a double-booked class is a visible failure for a boutique studio that lives on its reputation with regulars.
TRANSITION: Push.

### Scene 56  ·  56:49 to 57:47  ·  57 sec  ·  ~138 words
VISUAL: [slide] Two cards. Left: the two meanings of transaction, "file of changes" and "group of operations that succeed or fail together". Right: "Five roles are still there inside a database" with master, lookup, audit and history as table icons.
MOTION: The two meanings separate on "same word"; the table icons appear on "become tables".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "transaction file" and "database transaction".
NARRATION: Fifth, confusing a transaction file with a database transaction, or assuming the five file types vanish once you have a database. A transaction file is a list of changes waiting to be applied. A database transaction is a group of operations that succeed or fail together. And the roles survive inside a database. The master data becomes tables, lookups become small tables, an audit trail becomes an append-only table, and old data moves to an archive. Naming those roles on a design is a quick way to show you understand what each piece is for. One last habit to take with you. When you propose a store, write the reason beside it, and write what would reverse it. A design that can explain itself is much easier to defend, and much easier to change when the facts move.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 57  ·  57:47 to 58:47  ·  60 sec  ·  ~145 words
VISUAL: [slide] A summary card with six lines: persistence and three steps, files and five roles, relational and ACID, object-oriented and object-relational, NoSQL and eventual consistency, cloud and fog with six questions.
MOTION: Lines build one at a time on "three steps", "five roles", "ACID", "NoSQL" and "six questions".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Say "ACID" as A, C, I, D, then the word.
NARRATION: Let's pull it together. Persistence saves object state to storage that survives, and the data management layer is designed in three steps, with the business classes kept independent of the format. Files come in sequential and random-access forms and play five roles, master, lookup, transaction, audit and history. Relational databases add keys, referential integrity, SQL and ACID transactions, which is why they are the default for related, rule-bound records. Object-oriented databases store objects directly, object-relational ones extend tables, and the impedance mismatch explains why objects in tables takes work. NoSQL is a family of data models, with MongoDB a document store, and eventual consistency is the common trade. Cloud, distributed and fog decide where data lives, and a fog node lets a studio keep working offline. Choose per data item with six questions, default to relational, and add a store only for a named reason.
TRANSITION: Dissolve.

### Scene 58  ·  58:47 to 59:44  ·  58 sec  ·  ~140 words
VISUAL: [slide] Preview card for Lecture eleven B, "Data access layer: separation of concerns, mapping, ORM and CRUD", showing three small icons: layers, a mapping arrow, four letters C, R, U, D mapped to SQL words. Badges read "Lab five" and "Assignment five".
MOTION: The icons build on "separation of concerns", "mapping" and "create, read, update, delete"; the badges appear on "Lab five".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture eleven B". Say "object-relational mapping, ORM". Say "create, read, update and delete, or CRUD".
NARRATION: Next time is lecture eleven B, the data access layer. Today you chose the storage. Next lecture covers the other two steps of the data management layer: mapping the Pulse classes onto that storage, and designing the classes that do the reading and writing. We will cover separation of concerns, what a data access layer is responsible for, entity models and data transfer objects, object-relational mapping compared with writing SQL by hand, connection management, and how create, read, update and delete become SQL statements. That is the direct preparation for Lab five, which is assigned this week, and its due date is on the week overview. Assignment five, Architecture and Data Design, is also assigned this week. Start with Part C, the schema, because it follows straight from today and from your Assignment four class diagram. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Data management layer: persistence, files, relational and NoSQL databases", Week 11 Lecture A
- Persistence in one line: RAM is volatile, storage is non-volatile, and the three design steps: select the format, map the classes, design the data access classes
- File versus database versus DBMS definitions, and the five file roles with Pulse examples: master, lookup, transaction, audit, history
- Sequential versus random access, with the offset arithmetic: six minus one, times sixty-four, equals three hundred twenty (illustrative record size)
- Pulse schema labels: members, bookings, class sessions, studios; primary key, foreign key, junction table
- ACID cards: atomicity, consistency, isolation, durability, each with a Pulse sentence
- First, second and third normal form with the draft and fixed examples
- NoSQL tiles: key-value, document, graph, time-series, in-memory; and the corrections "MongoDB is a document store" and "NoSQL means not only SQL"
- Volume chart: about fifty-six hundred check-ins a week against about one point two million sensor readings a day, labeled illustrative
- Six questions table and the line "Default relational. Add a store for a named reason."
- Storage plan table for PBMS, with the "Not chosen" panel and reversal conditions
- Pause cards: which ACID promise is broken, and the home-screen schedule

## ASSETS NEEDED
- Export the four diagrams from the site: w11a-data-layer.svg, w11a-sequential-vs-random.svg, w11a-pulse-schema.svg and w11a-storage-map.svg
- Screen-record the persistence-chooser widget: Compare tab with transactions and joins ticked, Scenario mode on the last-seat scenario, the SQL versus NoSQL tab, and the Consistency tab with the link cut in both modes
- Build the running Pulse Fitness whiteboard: the data inventory, the volume arithmetic, the offline conflict timeline, the storage plan table and the "Not chosen" panel
- Screen recording of the Lab five starter dal.py file and a terminal running pytest, for the data access layer scene
- Animated flows: sequential read cursor, batch update with old master and transaction file, cancel-and-promote with a crash, cache-aside request path, satellite stores attaching to the relational core
- B-roll or illustrations: a busy front desk with a spinning screen, a paper equipment binder, a tablet check-in kiosk, a server rack and a cloud icon

## CHAPTER LIST
- 00:00 Cold open: The Wi-Fi drops at Harbor
- 01:12 What you will be able to do
- 02:16 Persistence and the data management layer
- 07:15 Files: sequential and random access, and five file types
- 14:04 Relational databases and transactions
- 20:53 Pause and try: which ACID promise is broken?
- 24:03 Object-oriented and object-relational databases
- 28:13 NoSQL: key-value, document, graph, time-series and in-memory
- 36:16 Pause and try: the home-screen schedule
- 39:50 Cloud, distributed and fog data
- 44:26 Choosing a storage format
- 48:50 Pulse Fitness worked example: a storage plan for PBMS
- 55:01 Common mistakes
- 57:47 Summary and what comes next

