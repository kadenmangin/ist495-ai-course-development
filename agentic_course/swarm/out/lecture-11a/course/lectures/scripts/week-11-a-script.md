# Week 11 · Lecture A script: Data management layer: persistence, files, relational and NoSQL databases

STATUS: deck-based
WORDS: 8291
RUNTIME: 60:41

## SEGMENT 1 [cold-open]: The Saturday the spreadsheet won
### Scene 1  ·  00:00 to 01:12  ·  72 sec  ·  ~174 words
VISUAL: [slide] Title card, then a sketch of two spreadsheet windows side by side with different file names, next to a paper binder page that disagrees with both. A phone shows a photo of a treadmill with an out of order sign.
MOTION: Title builds in on "Pulse Fitness"; the two spreadsheet windows slide in on "two copies"; a red question mark appears over the binder on "disagrees".
AVATAR: Full-screen presenter for the first three sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Expand PBMS on first use. Say "Harbor" as the studio name.
NARRATION: It is a Saturday morning at the Harbor studio, and the equipment coordinator is trying to answer a simple question for corporate. Which machines are broken right now? She opens the spreadsheet. Someone saved a copy on Thursday. Someone else saved another on Friday. Each has edits the other lacks. The paper binder says the third treadmill is fine. The spreadsheet says it is out of service. And a member has just texted a photo of that treadmill with a handwritten out of order sign taped to it. Nothing here is a technology failure. Every tool did exactly what it was built to do. The failure is a storage decision that nobody made on purpose. This lecture is about making that decision on purpose. How should the Pulse Booking and Membership System, or PBMS, store what it knows? In files, in a database, in something called NoSQL, in the cloud, or at the studio? By the end, you will be able to reason from a description of data to a choice you can defend.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:12 to 02:10  ·  58 sec  ·  ~139 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: a hard disk, two file folders, a table with keys, a branching tree, a cloud with a small building beneath it.
MOTION: Each objective builds in on its number; the folders swap places on "sequential"; the cloud drops in on "cloud".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "SQL" as S, Q, L. Say "lecture eleven B" and "Lab five".
NARRATION: By the end of this lecture you should be able to do five things. One, explain object persistence and the three steps of data management design, and say which step today covers. Two, compare sequential and random-access files, and sort data into the five file roles, master, lookup, transaction, audit and history. Three, describe a relational database, with its keys, its referential integrity and its Structured Query Language, or SQL, and explain the four ACID properties with Pulse examples. Four, tell relational, object-relational, object-oriented and the five NoSQL families apart by the shape of data each one handles well. And five, recommend a format and a place for it to run, cloud, distributed or local, and defend the choice against the requirements. Lecture eleven B takes the next two steps. Lab five and Assignment five both lean on today.
TRANSITION: Cut.

## SEGMENT 3 [content]: Object persistence and the data management layer
### Scene 3  ·  02:10 to 03:16  ·  67 sec  ·  ~161 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. A box labeled "Memory" holds a small Booking card for Priya. A power icon flips off, and the card fades. A second box labeled "Disk or database" holds the same card, which stays.
MOTION: The Booking card writes in on "Priya taps Book"; the card fades on "restart the server"; the copy in the second box stays solid on "still there tomorrow".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "RAM" as a word, after "random-access memory, or RAM". Spell "Booking" with a capital B when it means the class.
NARRATION: Start with a plain fact. Everything a running program holds is in memory, random-access memory, or RAM, and memory forgets. When Priya taps Book, the system builds a Booking object, with a status and links to Priya and to the class. That object is real, but it lives only as long as the program does. Restart the server for an update, and it is gone. Object persistence is the practice of saving an object's data from that volatile memory into non-volatile storage, a disk or a database service, so it is still there tomorrow. Notice what we save. We save the attribute values, and enough identity to find the object again, like the booking number. We do not save the operations. Confirm and cancel live in the program's code, not in storage. When the system loads a booking, it reads the saved values and builds a fresh object around them. Persistence is about data surviving, and objects being rebuilt from it.
TRANSITION: Dissolve.

### Scene 4  ·  03:16 to 04:17  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] Three numbered boxes build left to right on the whiteboard: "1 Select the format", "2 Map the classes", "3 Design the data access classes". The first is highlighted and labeled "Lecture 11A". The other two are labeled "Lecture 11B". Below, the figure w11a-persistence-formats.svg fades in.
MOTION: The three boxes appear on "step one", "step two" and "step three"; the highlight sits on the first on "today"; the figure fades in on "format".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Dennis, Wixom and Tegarden". Say "problem domain classes". Say "eleven B".
NARRATION: Dennis, Wixom and Tegarden, the authors of our textbook, describe designing the data management layer in three steps. Step one, select the storage format. Step two, map the problem domain classes onto that format. Step three, design the data access and manipulation classes, the classes that do all the talking to storage. Today is step one. Lecture eleven B is steps two and three. Why does the order matter? Because each step limits the next. If you choose a relational database, mapping means turning classes into tables with keys. If you choose a document store, mapping means something quite different. And step three exists for one reason, independence. The business classes, Member, Booking and ClassSession, should not know how or where they are stored, so that you can change the storage without rewriting the rules. Keep that goal in mind. It is why we separate choosing from coding.
TRANSITION: Push.

### Scene 5  ·  04:17 to 05:26  ·  69 sec  ·  ~167 words
VISUAL: [slide] A checklist card builds one question at a time: shape, access, who changes it, how much, how long, what exists, what next. To the right, two labeled stacks: "Transaction processing" with a booking and a check-in, and "Decision support" with a utilization report.
MOTION: Each question appears on its keyword, "shape", "access" and "how much"; the Northside building pops up on "fifth studio"; the two stacks slide in on "two kinds of work".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Northside". Say "transaction processing" and "decision support" slowly.
NARRATION: So how do you choose a format? You ask questions about the data. What shape is it? A booking is a flat record of simple values. A class description whose fields vary by class type is nested. How is it read and written? By key, by scanning everything, by unplanned questions, by following relationships, or by time range. Who changes it at the same moment, and what happens if an update stops halfway? How much is there, and how fast does it grow? How long must it live, and must it survive a crash? What already exists, and who on the team can run it? And what will it need next year? For Pulse that last one is concrete. A fifth studio, Northside, is planned in about ten months, and the data design must absorb it without a redesign. Notice two kinds of work. Transaction processing records daily events, like a booking. Decision support analyzes what has built up, like utilization across studios. Most systems do both.
TRANSITION: Dissolve.

### Scene 6  ·  05:26 to 06:26  ·  60 sec  ·  ~144 words
VISUAL: [chart] A simple calculation builds on the whiteboard: "160 classes a week times 20 seats = 3,200 bookings a week at most", then "times 52 = about 166,000 a year", then "times 200 bytes, an assumption = about 33 megabytes". A small phone icon sits beside the last number.
MOTION: The first line writes in on "one hundred sixty classes"; the second on "fifty-two"; the label "assumption" stamps on "illustrative assumption"; the phone icon appears on "A phone could hold that".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say the numbers in words. Say "megabytes".
NARRATION: Now a calculation that saves a lot of worry. The case packet says Pulse runs about one hundred sixty classes a week across all studios, with an average capacity of twenty. Multiply. At most, three thousand two hundred bookings a week. Multiply by fifty-two, and the very most is about one hundred sixty-six thousand bookings a year, and that assumes every class is full. Suppose each booking takes about two hundred bytes. That is a label I am putting on it, an illustrative assumption, not a fact from the case. Then a year of bookings is roughly thirty-three megabytes. A phone could hold that. So volume will not decide the storage format at Pulse. What decides it is structure, integrity and reporting. Hold on to that habit. Do the arithmetic early, and let it tell you which worries are real and which are not.
TRANSITION: Dissolve.

### Scene 7  ·  06:26 to 06:53  ·  27 sec  ·  ~66 words
VISUAL: [slide] Three-line recap card: "Memory forgets, so data persists." "Three steps: format, mapping, data access classes." "Judge a format by shape, access, change, size, life, skills."
MOTION: Lines build on "memory forgets", "three steps" and "shape".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. Memory forgets, so data must persist, and what we save is values and identity, not operations. The data management layer is designed in three steps, and today is step one, choosing the format. Judge a format by the data's shape, how it is read and written, who changes it, how much there is, how long it lives, and what skills and systems already exist.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Files: sequential, random access and the five roles
### Scene 8  ·  06:53 to 07:57  ·  64 sec  ·  ~154 words
VISUAL: [flow-animation] A long strip of numbered booking cards. A pointer starts at card one and steps right, one card at a time, counting. A counter reads how many cards have been passed. The target card, four thousand one hundred seventy-two, is far down the strip.
MOTION: The pointer steps on "from the first record"; the counter ticks up on "reading past"; the half-way marker flashes on "about half the file".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "sequential-access file" with a pause before "access".
NARRATION: Now the oldest option, plain files. Most programming languages can read and write files directly, in two access styles. A sequential-access file is read and written in order, from the first record to the last, and new records go on the end. It can be ordered, sorted by some key, or unordered, with records in the order they arrived. Sequential files are wonderful when you process everything in turn, like a nightly report that touches every record once. They are poor at finding one record. Imagine an unordered file of one hundred thousand booking records, and you want booking four thousand one hundred seventy-two. You read from the top until you hit it. If it is in there, on average that is about half the file. Fifty thousand records, to answer one question. That is the price of order-only access, and it is why sequential files suit batches, logs and exports better than lookups.
TRANSITION: Dissolve.

### Scene 9  ·  07:57 to 09:05  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] The same strip, now with fixed-width cells. A formula card builds: "offset = (record number minus one) times record length". The pointer jumps straight to cell one thousand, with "999 times 64 = 63,936 bytes" shown beside it.
MOTION: The cells snap to equal width on "fixed size"; the formula writes in on "nine hundred ninety-nine times sixty-four"; the pointer jumps on "moves there".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say the numbers in words. Say "random-access" with a pause.
NARRATION: A random-access file lets the program jump to a position and read or write right there, without touching the records before it. The word random is misleading. It does not mean the records are shuffled. It means you can start anywhere. To jump, the program has to compute where a record starts, which is why random-access records are usually a fixed size. Let me show the arithmetic. Say each record is sixty-four bytes. That figure is made up for illustration. Record one thousand starts after the nine hundred ninety-nine records before it, so at nine hundred ninety-nine times sixty-four, which is sixty-three thousand nine hundred thirty-six bytes from the start. The program moves there and reads sixty-four bytes. Nothing else. Finding record one thousand costs the same as finding record five. Real systems also add an index, a separate list that maps a key to a position, so you can look up by key. Hold that thought, because a database does this for you.
TRANSITION: Dissolve.

### Scene 10  ·  09:05 to 10:11  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Left: sequential. Right: random access. Rows compare how records are reached, record size and best use. Below, a list of five file weaknesses builds with a small Pulse photo of the equipment binder and the spreadsheet.
MOTION: The rows fill in on "in order" and "by position"; the five weaknesses appear one at a time on "drifts apart", "no query language" and "overwrite each other".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "operating system permissions".
NARRATION: Put them side by side. Sequential access reaches records in order, can hold records of different sizes, and is best for batch work. Random access reaches records by position, usually needs fixed-size records, and is best for frequent, unpredictable lookups. Files in general have real strengths. They are built into the language, need no extra software, and can be very fast when the layout fits the job. They are fine for short-lived data, logs, settings and hand-offs between programs. But as the shared store of a business system, they have well-known weaknesses. The same member address ends up in three files and drifts apart. There is no query language, so every new question needs a new program. Access control stops at operating system permissions. Two programs writing at once can overwrite each other. And the layout lives in the code, so adding one column means changing every program. Pulse already lives with this, in a paper binder and a spreadsheet.
TRANSITION: Dissolve.

### Scene 11  ·  10:11 to 11:15  ·  64 sec  ·  ~154 words
VISUAL: [slide] The five-role table builds on the whiteboard, one row at a time, with columns "Role", "What it holds" and "Pulse example". The first three rows are shown: master, lookup, transaction.
MOTION: The master row writes in on "master"; the lookup row on "lookup"; the transaction row on "tablet that loses its connection".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each role name slowly: master, lookup, transaction. Spell "Basic, Premium and Elite".
NARRATION: Here is an idea that applies whether data sits in a file or in a database table. Data plays roles. The textbook names five. A master file holds the current core data about the things the business tracks. For Pulse, members, class sessions, bookings and equipment. It lives a long time, and records are added and updated. A lookup file holds small, mostly static reference values, used to validate input or offer choices. The three membership tiers, Basic, Premium and Elite. The seven Booking states. It changes rarely, and the form uses it to reject a status that does not exist. A transaction file holds events waiting to be applied to master data. Picture a studio tablet that loses its connection during the evening rush. The check-ins it recorded pile up as a transaction file, waiting to be applied to the bookings when the link returns. Afterward the file may be deleted, or kept.
TRANSITION: Dissolve.

### Scene 12  ·  11:15 to 12:23  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] The last two rows appear: audit and history. A comparison card shows an audit entry, "member 12, Premium to Elite, by whom, when", beside an archived booking row moved to a shelf labeled "Archive".
MOTION: The audit row writes in on "audit file"; the arrow from old value to new value draws on "old value to new value"; the booking slides to the archive shelf on "keeps the old record".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "audit" and "history" clearly. Say "member twelve".
NARRATION: The last two roles are the ones students confuse. An audit file records how data changed. Who changed what, when, and from what old value to what new value. For example, member twelve moved from Premium to Elite, by this staff member, at this time. It is written once and never edited, because its whole purpose is accountability. A history file, or archive, keeps old records that are no longer needed for daily work but are worth keeping, like completed bookings from classes long past, for as long as Pulse decides to keep them. The case packet gives no retention period, so that is a decision someone must make. Here is the way to tell the two apart. Audit records the change. History keeps the old record. Roles also describe purpose, not technology. In a database, each of the five is just a table with a different job. Lecture eleven B returns to audit and history when it asks why deleting a member is dangerous.
TRANSITION: Dissolve.

### Scene 13  ·  12:23 to 12:48  ·  25 sec  ·  ~60 words
VISUAL: [slide] Recap card: "Sequential: in order. Random access: by position." "Files lack sharing, queries and safety." "Five roles: master, lookup, transaction, audit, history."
MOTION: Lines build on "in order", "sharing" and "five roles".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. Sequential files are read in order and suit batch work. Random-access files jump to a position and suit lookups. Files are simple and fast for the right job, but they lack safe sharing, queries and access control. And data plays five roles, master, lookup, transaction, audit and history. Audit records the change, and history keeps the old record.
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: name the file role
### Scene 14  ·  12:48 to 14:49  ·  121 sec  ·  ~74 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card listing five Pulse items numbered one to five, and a countdown ring.
MOTION: The five items appear one at a time on "list of five class types", "full record", "Premium to Elite", "last year's" and "Harbor tablet"; the ring fills across the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "Harbor".
NARRATION: Pause the video and try this. Here are five items from Pulse. One, the list of five class types that fills a booking form drop-down. Two, each member's full record. Three, a note that member twelve moved from Premium to Elite, with who and when. Four, last year's completed bookings, moved out of the active table. Five, check-ins queued at the Harbor tablet during an outage. Name each file role. You have ninety seconds.
PAUSE: 90
QUESTION: Name the file role (master, lookup, transaction, audit or history) of each Pulse item: (1) the list of five class types that fills the booking form drop-down; (2) the full record of each member; (3) a note that member 12 moved from Premium to Elite, with who and when; (4) last year's completed bookings, moved out of the active table; (5) check-ins queued at the Harbor tablet during an outage.
REVEAL: (1) lookup; (2) master; (3) audit; (4) history; (5) transaction.
TRANSITION: Dissolve.

### Scene 15  ·  14:49 to 15:46  ·  58 sec  ·  ~139 words
VISUAL: [diagram-build] The five items from the question appear in a column, and each is joined by an arrow to its role label as the narration reaches it. A small tag, "role follows purpose", appears at the end.
MOTION: Each arrow draws on "lookup", "master", "audit", "history" and "transaction"; the tag appears on "purpose".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each role name slowly.
NARRATION: Here are the answers. One is a lookup file. It is small, static, and used only to offer or validate choices. Two is master data. Member records are the core business data, long lived and updated. Three is an audit entry. It records the change itself, who, when, and from what to what. If you answered history, notice the difference. History keeps an old record. This one describes a change. Four is history. The completed bookings are old records that have left active use but are kept. Five is a transaction file. Those check-ins are events waiting to be applied to the bookings. One more subtlety. The same booking row can change roles over time. While active it is master data. After it is archived, the same facts are history. Roles follow purpose, not the shape of the data.
TRANSITION: Dissolve.

## SEGMENT 6 [content]: Relational databases: tables, keys, SQL and ACID
### Scene 16  ·  15:46 to 16:44  ·  58 sec  ·  ~141 words
VISUAL: [side-by-side] Left: three programs each opening the same file, with arrows tangled. Right: the same three programs talking to one box labeled "DBMS" that sits in front of the data and lists its jobs.
MOTION: The tangled arrows draw on "each program"; the DBMS box slides in on "database management system"; its jobs tick in on "shared access", "integrity rules" and "recovery".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "database management system, or DBMS" on first use. Say "SQLite" as S, Q, Lite.
NARRATION: The next step up is a database. A database is a collection of related data organized so that many programs can share it. A database management system, or DBMS, is the software that creates it, queries it and protects it. It takes over the jobs that file-based programs do badly. Shared access without overwriting. Integrity rules the data must obey. Access control. Backup and recovery. A query language. And independence, so a program does not break when the physical layout changes. DBMS products range from small ones for one person's desktop to enterprise products serving thousands of users. In Lab five you will use SQLite, a small relational engine that keeps the whole database in one file inside your program. It is ideal for learning and for light use, and it is different from a database server shared by many applications.
TRANSITION: Dissolve.

### Scene 17  ·  16:44 to 17:43  ·  58 sec  ·  ~141 words
VISUAL: [diagram-build] The figure w11a-relational-schema.svg builds: three tables appear, members, bookings and class_sessions. Key tags PK and FK light up. Arrows run from the two foreign keys in bookings to the primary keys they refer to. Sample rows fill in underneath.
MOTION: The tables appear on "members", "bookings" and "class sessions"; the PK tags light on "primary key"; the arrows draw on "foreign key"; the sample rows fill on "member twelve".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "primary key" and "foreign key" in full on first use. Spell "member underscore id" as "member id".
NARRATION: A relational database stores data in tables. A table has columns, the attributes, and rows, the records. Look at the figure. Members, bookings and class sessions. Every table has a primary key, a column whose value identifies each row uniquely, is never empty, and should never change. That is why we use a generated number, member id, and not an email address, because emails change. Now look at bookings. It has its own primary key, booking id, and two foreign keys. A foreign key is a column whose values must match primary key values in another table. Member id in bookings points at members. Session id points at class sessions. So row four thousand one hundred seventy-two says, this booking belongs to member twelve and class session eight twelve. Nothing is copied. The booking refers to Priya instead of repeating her.
TRANSITION: Dissolve.

### Scene 18  ·  17:43 to 18:38  ·  55 sec  ·  ~134 words
VISUAL: [diagram-build] Zoom to the bottom of the figure. Two insert tests: a green box, "member 12, accepted", and a red box, "member 99, rejected, no such member". A small padlock icon sits beside the red one.
MOTION: The green box fades in on "member twelve exists"; the red box slams in on "ninety-nine"; the padlock clicks on "every program obeys it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "referential integrity" slowly. Say "ninety-nine".
NARRATION: Now the rule that makes foreign keys trustworthy. Referential integrity says every foreign key value must match an existing primary key value, or be empty if the column allows it. The database enforces it for you. Insert a booking for member twelve and it is accepted, because member twelve exists. Insert a booking for member ninety-nine and it is rejected, because there is no member ninety-nine. The same rule can stop you from deleting a member who still has bookings. Why does this matter so much? Because the check lives in the database, not in one program. The booking screen, the check-in console, next year's report script, every program obeys it. Contrast the file world, where each program has to remember the rule, and one forgetful program can leave a booking pointing at nobody.
TRANSITION: Push.

### Scene 19  ·  18:38 to 19:35  ·  57 sec  ·  ~138 words
VISUAL: [screen-recording] A short code card shows two SQL statements. The first counts Confirmed bookings in session eight twelve. The second changes every Confirmed booking in that session to NoShow. A strip of ten booking rows shows the matching ones flipping together.
MOTION: The first statement types in on "count"; the second on "classEnds"; the matching rows flip together on "one step".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Structured Query Language, or SQL" only if not already said; say "SQL" as S, Q, L. Say "NoShow" as one word.
NARRATION: To work with these tables you use SQL, the standard language for relational databases. It is declarative. You describe the rows you want, and the database decides how to find them. And it works on sets of rows, not one record at a time. Here are two statements. The first counts the Confirmed bookings in session eight twelve. That is the seat count the system checks before it confirms someone new. The second changes every Confirmed booking in that session to NoShow. Why does that match the Booking state machine? Because Confirmed becomes NoShow on classEnds when the member never checked in. A member who did check in has a booking that is CheckedIn, not Confirmed, so it is untouched. One statement, every matching row, one step. Lecture eleven B turns create, read, update and delete into SQL.
TRANSITION: Dissolve.

### Scene 20  ·  19:35 to 20:33  ·  58 sec  ·  ~139 words
VISUAL: [whiteboard] A box labeled "Transaction" grows on the whiteboard holding two writes: "cancel Priya's booking" and "promote Marcus from the waitlist". A bracket joins them. Four letters, A, C, I and D, appear to the side, with the first two lit.
MOTION: The two writes appear on "cancel" and "promote"; the bracket closes on "one unit"; the letters A and C light on "atomicity" and "consistency".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ACID" as a word. Spell out "atomicity" and "consistency".
NARRATION: Now the idea that separates a database from a clever file. A transaction is a group of operations treated as one unit of work. A reliable database gives transactions four properties, remembered as ACID. A is atomicity. All of the operations succeed, or none do. Cancel Priya's booking and promote the next waitlisted member are two writes. If the server stops between them, atomicity means neither persists, so you never end up with an empty seat and a waiting member who never hears. C is consistency. A transaction moves the database from one valid state to another and never breaks a rule you declared. A status outside the seven Booking states is refused. So is a duplicate email. Be careful with that word. Here, consistency means your declared rules hold. It does not mean your business logic is right.
TRANSITION: Dissolve.

### Scene 21  ·  20:33 to 21:28  ·  55 sec  ·  ~133 words
VISUAL: [flow-animation] Two requests, Priya and Marcus, race toward a class card showing "19 of 20 taken". In the first lane, with no isolation, both read nineteen and both write, and the card reads "21 confirmed". In the second lane, with isolation, the second request waits and sees twenty. A small disk with a checkmark shows durability.
MOTION: Both requests read on "nineteen"; the card turns red on "twenty-one"; the second lane's request pauses on "waits"; the disk checkmark appears on "durability".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "isolation" and "durability". Say "silently overfill".
NARRATION: I is isolation. Concurrent transactions do not see each other's half-finished work. Here is the story it prevents. A class has twenty seats and nineteen are taken. Priya and Marcus tap Book at the same instant. Without isolation, both requests read nineteen, both see a free seat, and both write. Now twenty-one people hold confirmed bookings. That is exactly the silent overfill the case packet lists among Pulse's complaints. With isolation, the second request effectively waits, then sees twenty taken, and is waitlisted. How strictly a database separates concurrent work is configurable and differs by product, so read the documentation instead of assuming. D is durability. Once the system says Confirmed, a power failure a second later does not undo it. The database records the change in durable storage before it reports success.
TRANSITION: Dissolve.

### Scene 22  ·  21:28 to 22:31  ·  63 sec  ·  ~153 words
VISUAL: [chart] A draft bookings table with columns booking id, member name, member email, session topic, studio address, status. Two rows repeat Priya's name and email. One email cell is highlighted red with a note "changed here only". The table then splits into three tables.
MOTION: The repeated cells highlight on "repeated"; the red cell flashes on "contradictory data"; the table splits on "split it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "normalization", "first normal form", "third normal form". Say "update anomaly".
NARRATION: A well-designed relational database also follows a discipline called normalization, which means storing each fact once. A handy rule of thumb says every non-key column should depend on the key, the whole key, and nothing but the key. First normal form means each cell holds one value, with no repeating groups. Second normal form adds that every non-key column depends on the whole key. Third normal form adds that no non-key column depends on another non-key column. Look at this draft bookings table. Priya's name and email repeat on every row, but they describe the member, not the booking. Change her email in one row and miss another, and the data contradicts itself. That is an update anomaly. A class with no bookings has nowhere to be recorded, an insertion anomaly. Deleting the last booking erases the class, a deletion anomaly. The fix is to split it into members, class sessions and bookings.
TRANSITION: Dissolve.

### Scene 23  ·  22:31 to 23:33  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left: the back-of-the-book index analogy, with a book and an index page. Right: a bookings table with an index arrow on session id. A small scale shows "reads faster, writes slightly slower, uses space". A footnote card reads "Denormalizing: see the course textbook".
MOTION: The index page flips on "index of a book"; the arrow on session id draws on "seat count"; the scale tips on "slightly slower".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "denormalize".
NARRATION: Normalization has a cost. Putting each fact in one place means more joins when you read. Teams sometimes denormalize on purpose, copying a value back in to make a report faster. That is a legitimate trade, and your textbook discusses when to make it, so see the course textbook for the details. A second tool for speed is the index. An index works like the index of a book. It is an extra structure that maps column values to row locations, so a lookup does not scan the whole table. The cost is that it takes storage and slows every insert and update slightly, so you index the columns you search by, not every column. For Pulse, session id on bookings is a natural candidate. The seat count runs for every booking attempt, and it searches by session. An index there turns that check from a scan into a jump.
TRANSITION: Dissolve.

### Scene 24  ·  23:33 to 23:59  ·  26 sec  ·  ~63 words
VISUAL: [slide] Recap card: "Tables, keys and referential integrity." "SQL works on sets." "ACID: all or nothing, valid, isolated, durable." "Normalize, then index what you search."
MOTION: Lines build on "referential integrity", "sets", "ACID" and "index".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. A relational database stores tables linked by primary and foreign keys, and referential integrity stops a key pointing at nothing. SQL works on sets of rows. ACID means a transaction is all or nothing, keeps declared rules, hides half-finished work from others, and survives a crash once committed. Normalization stores each fact once, and indexes speed the lookups you actually run.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Objects in databases: object-oriented and object-relational
### Scene 25  ·  23:59 to 24:58  ·  58 sec  ·  ~141 words
VISUAL: [side-by-side] Left: a Member object card holding a list of three Booking cards. Right: a members table and a bookings table, with member id repeated on each booking row. A zig-zag arrow between them is labeled "translate".
MOTION: The list of bookings appears on "holds a list"; the key column highlights on "member id"; the zig-zag arrow draws on "impedance mismatch".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "impedance mismatch" slowly. Say "Week six".
NARRATION: Your class diagram from Week six describes objects. They have identity, inheritance, references to other objects, and behavior. A relational database stores rows and keys. Every time you save or load an object, code has to translate between the two models, and the friction has a name, the impedance mismatch. The term is borrowed from electrical engineering, where two parts that do not match waste energy at the join. A small example. A Member object holds a list of its Bookings. In a table, no such list exists. Each booking row holds the member's key, and all of Priya's bookings is a query, not a list you hold. Lecture eleven B lists the mismatches in detail and shows how mapping software deals with them. For now, know that two kinds of database try to shrink the gap from the other side.
TRANSITION: Dissolve.

### Scene 26  ·  24:58 to 25:55  ·  57 sec  ·  ~138 words
VISUAL: [diagram-build] An object database sketch: a box "Booking extent" holding object cards, each with a small "OID" tag and arrows to other objects by reference. A label shows "tied to one language".
MOTION: The extent box draws on "extent"; the OID tags appear on "object identifier"; the reference arrows draw on "following a link".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "object-oriented database management system, or OODBMS" on first use. Say "OID" as O, I, D.
NARRATION: The first is the object-oriented database management system, or OODBMS. It stores objects directly. Each class has an extent, the set of its stored instances, which is comparable to a table. Each object gets a unique object identifier, or OID, assigned by the system. Objects refer to one another by reference, so following a link is a direct hop, not a join. An OODBMS typically supports inheritance and is usually tied to one object-oriented language. The strengths are complex data, such as engineering designs or multimedia, and no mapping layer between code and storage. The weaknesses are a small market, few experienced people, thinner tooling for ad hoc reporting, and less standardization. ObjectStore and ObjectDB are examples. One correction. MongoDB is sometimes called an object-oriented database, but it is a document store, and we will meet it shortly.
TRANSITION: Dissolve.

### Scene 27  ·  25:55 to 26:53  ·  58 sec  ·  ~141 words
VISUAL: [side-by-side] Two boxes with similar names. Left: "ORDBMS, a database engine" with a relational table and an extra user-defined type. Right: "ORM, a library in your code" sitting between an application box and a table. A red equals sign with a slash between them.
MOTION: The left box builds on "relational DBMS with object extensions"; the right box builds on "library inside your application"; the slash appears on "do not confuse".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "object-relational database management system, or ORDBMS". Say "object-relational mapper, or ORM".
NARRATION: The second is the object-relational database management system, or ORDBMS. It is a relational DBMS with object extensions, such as user-defined types, richer column types and, in some products, inheritance between tables. You still use SQL, and you keep transactions, security and concurrency control. PostgreSQL and Oracle Database are commonly described this way. The object support varies by product and rarely removes the mismatch entirely. Now a warning, because the names collide. Do not confuse an ORDBMS with an object-relational mapper, or ORM. An ORDBMS is a database engine. An ORM is a library inside your application that translates between objects and tables. Lecture eleven B is about the mapper. This lecture is about the engine. Students who mix them up end up asking whether their application needs an object-relational database when what they meant was whether it needs a mapper.
TRANSITION: Dissolve.

### Scene 28  ·  26:53 to 27:53  ·  60 sec  ·  ~144 words
VISUAL: [chart] A three-column comparison table, Relational, Object-relational, Object-oriented, with rows for what it stores, query, mismatch, maturity and typical use. A Pulse callout at the bottom: "PBMS core classes hold simple data" and a photo icon with the note "store the file, keep its location".
MOTION: Rows fill on "stores", "mismatch" and "maturity"; the Pulse callout slides in on "simple data"; the photo icon appears on "photos of a damaged machine".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "relational", "object-relational" and "object-oriented" distinctly.
NARRATION: Here is how the three compare. Relational stores tables of simple values, uses SQL, has the largest mismatch with objects, and has very high maturity and skills. Object-relational stores tables plus richer types, uses extended SQL, reduces the mismatch in places, and is also mature. Object-oriented stores objects with identity and references, uses an object-based query language, has the smallest mismatch, and has low maturity and few skills. What does that mean for Pulse? The core classes, Member, Booking, ClassSession, Equipment, hold simple data. A relational or object-relational database is the sensible default. The one complex item is media, such as photos of a damaged machine. The usual pattern is to store the photo file outside the table and keep its location in the equipment record. The mismatch is real, but at Pulse's level of complexity it is cheaper to manage than to avoid.
TRANSITION: Dissolve.

### Scene 29  ·  27:53 to 28:17  ·  24 sec  ·  ~59 words
VISUAL: [slide] Recap card: "Impedance mismatch: objects versus tables." "OODBMS: stores objects, small market." "ORDBMS: relational plus objects. Not the same as an ORM."
MOTION: Lines build on "mismatch", "stores objects" and "not the same".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. The impedance mismatch is the friction between objects and tables. An object-oriented database stores objects directly and suits complex data, but has a small market. An object-relational database adds object features to a relational engine. It is not the same thing as an object-relational mapper, which is a library in your code. MongoDB is a document store.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: NoSQL data stores
### Scene 30  ·  28:17 to 29:10  ·  53 sec  ·  ~127 words
VISUAL: [timeline] A timeline-style flow: a single database box on the left under a crowd of arrows, then the data spreading across many small machines on the right. Labels read "bigger machine" and "more machines".
MOTION: The crowd arrows pile up on "very large volumes"; the box splits into many small boxes on "spread across many machines"; the label "scale out" appears on "adding machines".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "NoSQL" as "No S Q L" and explain "not only S Q L". Say "scale out" and "scale up".
NARRATION: Now the newest group. NoSQL is an umbrella term, read as not only SQL. These stores arose to handle very large volumes of data spread across many machines, data shapes that change fast, and very fast reads and writes. Those are workloads where a single, strongly consistent relational database is hard to scale. Two notes on the name. First, some NoSQL products offer SQL-like query languages, so do not define them by the absence of SQL. Second, NoSQL is not a single technology. It is five or more families with different designs. What they share is a habit of scaling out, adding more machines, instead of scaling up, buying one bigger machine. And they get that scale by giving something up. Which brings us to the trade.
TRANSITION: Dissolve.

### Scene 31  ·  29:10 to 30:08  ·  59 sec  ·  ~142 words
VISUAL: [flow-animation] Three replica boxes hold the same value, "Priya, Premium". A write changes the first to "Priya, Elite". An arrow trickles to the second and third. For a moment a reader at the third sees "Premium", then it updates.
MOTION: The write lands on the first box on "update one copy"; the trickle arrows draw on "later"; the reader's screen flips on "eventual consistency".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "eventual consistency" slowly.
NARRATION: Here is the central trade. Many NoSQL stores relax the guarantee that every copy of a piece of data shows the same value at every instant. Update one copy, and the others catch up a moment later. In that moment, a reader may see the old value. The result is called eventual consistency, because the copies agree eventually, if no new updates arrive. For a like count or a session token, that is fine. For the last seat in a class, it is not. Many NoSQL stores also offer few or no joins, limit unplanned questions, and restrict transactions to a single record or document, though some products now support more. None of this makes them faster in general. It makes them better for particular workloads, and worse for others. The next five scenes are those workloads, one family at a time.
TRANSITION: Dissolve.

### Scene 32  ·  30:08 to 31:05  ·  57 sec  ·  ~137 words
VISUAL: [diagram-build] A key-value card: a row of labeled lockers, each with a key tag and a closed value. A hand opens locker "token 7f3" and shows a small session card for Priya. A second hand tries to ask "who is on the waitlist?" and gets a red cross.
MOTION: The lockers appear on "key and a value"; the hand opens one on "login token"; the red cross appears on "cannot ask what is inside".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "key-value". Say "token" as in login token.
NARRATION: The first family is the key-value store. It keeps pairs of a unique key and a value, and offers little more than get, put and delete by key. Think of a wall of lockers. You give the number, you get what is inside. That makes them extremely fast, and easy to spread across machines. The limit is that the store does not look inside the value. You cannot ask which lockers hold a waitlisted booking. Typical uses are sessions, shopping carts and settings. A Pulse example is the login session. The key is the token the member's phone sends with every request. The value is who they are and when the session expires. There is one question, give me the session for this token, and a key-value store answers it quickly, no joins and no transactions needed.
TRANSITION: Dissolve.

### Scene 33  ·  31:05 to 32:00  ·  55 sec  ·  ~132 words
VISUAL: [side-by-side] The figure w11a-sql-vs-document.svg appears. Left: three small tables joined by a SELECT. Right: one JSON-like document for booking four thousand one hundred seventy-two. The right side is highlighted.
MOTION: The left side fades on "relational"; the right side highlights on "one self-contained document"; Priya's name pulses on "copied".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "document store". Say "JSON, J, S, O, N, which stands for JavaScript Object Notation". Say "MongoDB" as Mongo, D, B.
NARRATION: The second family is the document store. It keeps self-contained documents in a JSON-like format, JSON for JavaScript Object Notation, grouped in collections. Each document can have different fields and nested parts, and you can query on fields inside. MongoDB is the best-known example. Look at the figure. On the left, a booking spread across three tables and put back together with a join. On the right, one document that already contains the status, Priya's name, and the class topic and studio. One read returns everything. A new field, such as a bike setup for cycling classes, needs no schema change. The cost is copying. If Priya's name is embedded in many documents, a rename must update every copy, or old names linger. Relational design avoids that by storing the name once.
TRANSITION: Dissolve.

### Scene 34  ·  32:00 to 32:57  ·  57 sec  ·  ~138 words
VISUAL: [diagram-build] A graph sketch: circles for members and instructors joined by labeled edges, "attends with" and "teaches". A path highlights from Priya through an instructor to a member she has never met. A label reads "illustrative, outside PBMS scope".
MOTION: The nodes appear on "nodes"; the edges draw on "edges"; the highlighted path animates on "following a path".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Neo4j" as Neo, four, J. Say "Cypher". Say "Amazon Neptune".
NARRATION: The third family is the graph database. It stores nodes, edges, which are relationships, and properties, and it is built for questions about paths through relationships. Neo4j and Amazon Neptune are examples, and Cypher is a well-known query language for graphs. They suit social networks, recommendations and fraud detection, where the interesting question is who is connected to whom through whom. A Pulse example, and I want to be clear this is purely illustrative and outside the PBMS scope. Suppose Pulse wanted to recommend classes by following who attends with whom. Find members who share an instructor with Priya, then the classes they love. A relational database can answer one or two hops with joins. A graph database follows relationships directly, so many hops stay quick. For plain tabular records and simple totals, it is a poor choice.
TRANSITION: Dissolve.

### Scene 35  ·  32:57 to 33:55  ·  58 sec  ·  ~140 words
VISUAL: [chart] A line chart of check-in counts every five minutes across an evening, with a peak at six o'clock. A label reads "append, never edit, read by time range". The chart zooms to the last hour.
MOTION: Points appear left to right on "arrives constantly"; the peak highlights on "six o'clock rush"; the zoom happens on "time range".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "time-series" and "InfluxDB" as In-flux, D, B. Say "Internet of Things, or IoT".
NARRATION: The fourth family is the time-series database. It is optimized for time-stamped data that arrives constantly, is appended and rarely edited, and is read by time range. InfluxDB is an example. They suit monitoring, and readings from Internet of Things, or IoT, devices, because they store and compress long streams well and answer questions like the average over the last hour. A Pulse example is check-in counts every five minutes. Plot them, and you can see the rush at six o'clock and plan front-desk staffing around it. Be honest about scale, though. The case packet implies a few thousand check-ins a week across all studios. At that size, a plain relational table would also do the job. A time-series database earns its place when the stream is large or fast. It is poor at updating old records or modeling relationships.
TRANSITION: Dissolve.

### Scene 36  ·  33:55 to 34:57  ·  62 sec  ·  ~150 words
VISUAL: [flow-animation] A schedule screen asks a memory chip for "seats left" and gets an instant answer. Behind it, a slower disk labeled "bookings database, source of truth" feeds the chip. A power icon cuts the chip, and the chip refills from the disk.
MOTION: The screen request fires on "instantly"; the chip empties on "volatile"; the refill arrow draws on "rebuilt from a durable source".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "in-memory". Say "Redis" and "Apache Ignite".
NARRATION: The fifth family is the in-memory database. It holds data primarily in main memory for speed, so it suits caching and real-time analytics. Redis and Apache Ignite are examples. The catch is the one we started the lecture with. Memory is volatile. Many products offer snapshots or logs to disk, but a cache is normally treated as rebuildable, with a durable source behind it. The Pulse example is today's seat counts. Thousands of members browse the schedule, and each screen needs seats left for each class. Keep those counts in memory, and the screen loads instantly. The bookings database stays the source of truth, and the booking step still checks it, so a lost cache costs only time. One more point. In-memory describes where data lives as much as how it is shaped, so a product can be both key-value and in-memory. Other families exist too, such as wide-column stores.
TRANSITION: Dissolve.

### Scene 37  ·  34:57 to 35:52  ·  55 sec  ·  ~132 words
VISUAL: [side-by-side] A six-row table, Relational versus NoSQL, typically: structure, relationships, consistency, scaling, unplanned questions, maturity. Below it, a small diagram of three different stores around one application, labeled "polyglot persistence" with a cost tag "backups, security, skills".
MOTION: Rows fill on "structure", "consistency" and "scaling"; the three stores appear on "more than one store"; the cost tag appears on "every extra store".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "polyglot persistence".
NARRATION: Put the two worlds side by side. Relational has a schema declared in advance. NoSQL is typically flexible, with fields that can vary. Relational links data with joins. NoSQL uses embedded copies, references or edges, depending on the family. Relational gives strong consistency with ACID transactions. NoSQL is often relaxed, with limited transactions. Relational mostly scales up, with replicas for reads. NoSQL mostly scales out. Relational is strong at unplanned questions. NoSQL varies, and is often limited. Both vary in maturity by product. The practical message is that a modern system often uses more than one store, an idea called polyglot persistence. Each store does the job it is best at. But every extra store adds backups, security work and skills to learn. So add one only when the benefit is clear.
TRANSITION: Dissolve.

### Scene 38  ·  35:52 to 36:15  ·  23 sec  ·  ~56 words
VISUAL: [slide] Recap card: "NoSQL: not only SQL. Scale out, relax consistency." "Key-value, document, graph, time-series, in-memory." "More than one store costs more."
MOTION: Lines build on "scale out", "five families" and "costs".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. NoSQL means not only SQL, and these stores scale out and often relax consistency. The families are key-value for lookups by key, document for flexible nested records, graph for relationships, time-series for stamped streams, and in-memory for speed. Using more than one store is called polyglot persistence, and every extra store has a cost.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: pick the NoSQL family
### Scene 39  ·  36:15 to 38:43  ·  148 sec  ·  ~68 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with four Pulse needs, lettered A to D, and a row of five family names to choose from. A countdown ring.
MOTION: The four needs appear on "seat counts", "class descriptions", "who attends with whom" and "check-in counts"; the ring fills on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "NoSQL" as No S Q L.
NARRATION: Pause the video and try this. Pick the best NoSQL family for each of four Pulse needs. A, today's seat counts, kept ready so the schedule screen loads instantly. B, class descriptions whose fields differ by class type. C, recommending classes by following who attends with whom. D, check-in counts every five minutes. The families are key-value, document, graph, time-series and in-memory. You have one hundred twenty seconds.
PAUSE: 120
QUESTION: Pick the best NoSQL family (key-value, document, graph, time-series or in-memory) for each need: (A) today's seat counts, kept ready so the schedule screen loads instantly; (B) class descriptions whose fields differ by class type; (C) recommending classes by following who attends with whom; (D) check-in counts every five minutes.
REVEAL: (A) in-memory, often as a key-value cache, with the relational database as the source of truth; (B) document; (C) graph; (D) time-series, although at Pulse's volume a plain relational table would also work.
TRANSITION: Dissolve.

### Scene 40  ·  38:43 to 39:42  ·  59 sec  ·  ~143 words
VISUAL: [diagram-build] Four needs on the left, each joined to a family card on the right as the narration reaches it. The first card shows two labels, "in-memory" and "key-value". At the bottom a note reads "Illustrative features are outside PBMS scope".
MOTION: Each arrow draws on "seat counts", "document", "graph" and "time-series"; the second label on card A appears on "often both".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "in-memory" and "key-value" distinctly.
NARRATION: Here is the reasoning. A, the seat counts. The need is answers in a blink, read thousands of times, and rebuildable at any moment. That is an in-memory store, and since the lookup is by key, it is often a key-value store too. The bookings database stays the source of truth. B, class descriptions with varying fields. That is a document store. Each description is a self-contained record whose shape differs, and nobody needs a join. C, who attends with whom. The question is about paths through relationships, so a graph database. D, check-in counts every five minutes. Appended, time-stamped, read by range, so time-series. A good answer also notes that at Pulse's real volume, a relational table would work. Two of these needs, recommendations and the five-minute counts, are illustrative and outside the PBMS scope. They are here to practice the matching.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Where the data lives: cloud, distributed and fog
### Scene 41  ·  39:42 to 40:38  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] Left: a studio with a small server closet labeled "on premises". Right: a cloud with a database icon labeled "cloud database service". A split line shows who handles servers, patching and backups in each case.
MOTION: The closet appears on "server rooms"; the cloud drops in on "a service"; the responsibility labels switch on "provider handles".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "cloud database". Say "lecture thirteen A".
NARRATION: So far we have chosen formats. Now, where do they run? Start with the cloud. A cloud database is a database that a provider runs for you as a service. Any format can be offered this way, relational, document, key-value and others. The provider handles the servers, the patching, the backups, and often copies in several locations. You choose the engine, the size and the settings. Compare that with an on-premises database, where Pulse would buy the server, house it, patch it, and replace it when it fails. For a business with four studios and a small corporate team, that difference is large. Lecture thirteen A covers the cloud service models in detail, including who manages which layer. For this lecture, the question is only what moving the data to a provider changes for the design.
TRANSITION: Dissolve.

### Scene 42  ·  40:38 to 41:40  ·  62 sec  ·  ~150 words
VISUAL: [chart] A four-row benefit and risk table for Pulse: four studios, fifth studio, members' personal data, growth. Each row has a green benefit cell and an amber risk cell. The fifth-studio row highlights the budget note.
MOTION: Rows fill on "four studios", "Northside", "personal data" and "growth"; the budget note pulses on "operating line".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "operating line" and "one-time ceiling". Say "three hundred ten thousand dollars".
NARRATION: Here is how that plays out at Pulse. With four studios and a small team, there are no server rooms to run. That is the benefit. The risk is dependence on the internet link at each studio, and the case packet says the Wi-Fi was not built for a business-critical system. A fifth studio is planned, and adding Northside becomes a configuration change. The cost is ongoing fees, which must come from the operating line, because the case packet keeps hosting apart from the one-time ceiling of three hundred ten thousand dollars. Members' personal data gets provider-grade security and backups, but responsibility for who may see it stays with Pulse, and you should check where it is stored. And capacity can be raised on demand, but moving to a different provider later can be hard. None of these settles the choice. Each is a fact to put in the decision.
TRANSITION: Dissolve.

### Scene 43  ·  41:40 to 42:35  ·  54 sec  ·  ~131 words
VISUAL: [diagram-build] A database box splits two ways. First, copying: a primary with two replicas, labeled "replication". Second, splitting: one table cut into stripes, labeled by studio, "sharding". A label shows "homogeneous: same product" and "heterogeneous: different products".
MOTION: The replicas appear on "copies of the same data"; the stripes appear on "split the rows"; the product labels appear on "homogeneous" and "heterogeneous".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "homogeneous" and "heterogeneous" slowly. Say "sharding" and "shard key".
NARRATION: A distributed database is a collection of logically related databases spread across a network and managed as one by a distributed DBMS. Three ideas to know. First, it can be homogeneous, the same DBMS product at every site, or heterogeneous, different products, which is harder to coordinate. Second, replication keeps copies of the same data on several nodes. That improves availability and read speed. The cost is keeping the copies in step, because a replica may lag the primary. Third, sharding splits the rows across nodes by a shard key, such as studio. That lets storage and traffic scale past one machine, and the cost is that questions spanning shards are harder. Replication copies everything everywhere. Sharding gives each node a piece. Real systems often use both, replicas of each shard.
TRANSITION: Dissolve.

### Scene 44  ·  42:35 to 43:32  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] Left: "active-active", two nodes both accepting writes, with a conflict spark between them. Right: "active-passive", one node serving and a standby waiting, with a failover arrow. Below, a banner: "Partition: choose consistency or availability".
MOTION: The two writing nodes appear on "several nodes accept writes"; the failover arrow draws on "takes over"; the banner slides in on "network splits".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "active-active" and "active-passive". Say "CAP theorem, for consistency, availability and partition tolerance".
NARRATION: Two more terms. In an active-active setup, several nodes accept writes, which is fast and available but needs a way to resolve conflicts. In an active-passive setup, one node serves while a standby waits to take over if it fails. Now a famous limit. When the network between nodes splits, a distributed store cannot guarantee both that every read sees the latest write, which is consistency, and that every request gets an answer, which is availability. This is the CAP theorem, for consistency, availability and partition tolerance. Notice the word consistency here means all copies agree. It is not the ACID meaning, where it meant declared rules hold. Same word, different idea, which is why people argue past each other. For Pulse, the answer is simple. For booking a seat, choose consistency. Better a short delay than a double-sold seat.
TRANSITION: Dissolve.

### Scene 45  ·  43:32 to 44:32  ·  59 sec  ·  ~143 words
VISUAL: [chart] A small chart sizing the load: "3,200 bookings a week" beside a server icon with plenty of headroom. A replica icon feeds a report. A booking arrow goes to the primary, labeled "always the primary".
MOTION: The headroom bar appears on "many times over"; the report arrow draws to the replica on "reports"; the booking arrow draws to the primary on "checks the primary".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "sharding" and "replica".
NARRATION: Does Pulse need any of this? Sharding, no. About three thousand two hundred bookings a week fit on one machine many times over. Splitting that data across servers would add cost and complexity for no benefit. A replica, though, is a reasonable, cheap use of the idea. Report queries, like utilization across studios, read from the replica, which keeps heavy reports from slowing the booking step. And the replica is a standby if the primary fails. The rule that makes it safe is simple. The booking step always checks the primary, so a lagging copy can never sell a seat twice. Notice how this connects to the Northside requirement. If every row that belongs to a studio carries a studio column, the model is ready for a fifth studio, and also ready for a shard key if one database ever grows too large.
TRANSITION: Dissolve.

### Scene 46  ·  44:32 to 45:32  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] The figure w11a-where-data-lives.svg builds from the bottom: four studio boxes with tablets, then a local node in each, then the internet link, then the cloud database above. The link at one studio turns dashed and a check-in queue fills.
MOTION: The local nodes appear on "fog node"; the link turns dashed on "drops"; the queue fills on "queued check-ins".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "fog computing" and "edge". Say "fog nodes".
NARRATION: Fog computing extends the cloud toward the edge of the network. It places computing, storage and networking close to where data is produced. Local fog nodes process or filter data before sending the useful part onward. Its key characteristics are proximity, decentralization and scalability, and it suits sensor networks and Internet of Things systems. The terms fog and edge overlap, and books use them differently, so check how the course textbook uses them. Now Pulse. Studio Wi-Fi was not built to be business-critical. Imagine a small local node at each studio, holding today's bookings and a queue of check-ins. When the link drops during the evening rush, the front desk keeps checking people in, and the node sends the queue when the link returns. Those queued check-ins are the transaction file role, again. This is an illustrative design, not a requirement in the case packet.
TRANSITION: Dissolve.

### Scene 47  ·  45:32 to 46:26  ·  55 sec  ·  ~132 words
VISUAL: [whiteboard] A two-line scenario on the whiteboard: "Phone: Marcus cancels at 5:50." "Tablet, offline: Marcus checked in at 5:55." A question mark hangs over "which wins when they sync?" A small note lists three possible rules.
MOTION: The two lines write in on "cancels" and "checks him in"; the question mark appears on "which wins"; the three rules appear on "decide the rule".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "sync" as sync. Say "Marcus".
NARRATION: Local nodes raise a design question you must answer, not skip. Suppose Marcus cancels his booking on his phone at ten to six. The tablet at the studio is offline and does not know. At five fifty-five it checks him in. The link returns, and the two records meet. Which wins? Possible rules. The cancellation wins, because it came first by the clock. The check-in wins, because he is physically there. Or neither wins automatically, and a person at the front desk resolves it. Any of these can be defended, but one must be chosen, written down, and built. The case packet does not say which. That is a gap, and the right move for an analyst is to name it and propose a rule, not to hide it inside the technology.
TRANSITION: Dissolve.

### Scene 48  ·  46:26 to 46:53  ·  27 sec  ·  ~65 words
VISUAL: [slide] Recap card: "Cloud database: a provider runs it. Weigh cost, link, data responsibility." "Replication copies; sharding splits." "Fog: local nodes keep working; decide the sync rule."
MOTION: Lines build on "cloud", "replication" and "fog".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. A cloud database is run by a provider, so weigh ongoing cost, the internet link and who controls the data. Replication copies data for availability and reads, and sharding splits it for scale, and Pulse needs a replica, not shards. Fog computing puts local nodes near the source so work continues when a link drops, and it demands a clear rule for syncing.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: How to choose a persistence format
### Scene 49  ·  46:53 to 47:50  ·  57 sec  ·  ~137 words
VISUAL: [slide] A six-step ladder builds up the card: list the data sets, profile each, start from the boring default, check constraints, decide where it runs, write the trade-off and the trigger to revisit.
MOTION: Each step appears on its verb, "list", "profile", "start", "check", "decide" and "write down".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "data sets", not "the system".
NARRATION: Time to put it together. Here is a sequence you can reuse. One, list the data sets. Not the system as a whole, but members, bookings, equipment, sessions, logs and caches. Two, profile each one. Its shape, how it is read and written, how many people change it at once, how much there is, how long it lives, how sensitive it is, and which of the five file roles it plays. Three, start from the boring default. Four, check the constraints, the skills on the team, the budget, the data you must migrate, and any vendor package. Five, decide where it runs. Six, write down the trade-off and what would make you revisit it. The sequence works because it moves from facts about the data to a decision, instead of from a favorite product to a justification.
TRANSITION: Dissolve.

### Scene 50  ·  47:50 to 48:50  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left: "Boring default: relational" with three ticks, accuracy, unplanned questions, mature skills. Right: "Add another store only when" with two conditions that both light up: "the default serves it poorly" and "the difference matters at your scale".
MOTION: The ticks appear on "accuracy", "unplanned questions" and "skills"; the two conditions light up together on "and".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "boring" with a smile. Emphasize "and".
NARRATION: Step three deserves a closer look. For business records that need accuracy and unplanned questions, a relational database is the strong default. It has decades of tooling, a large pool of skilled people, and the guarantees you need for bookings. Call it the boring default, and mean that as praise. Add a different store only when two conditions hold together. The default serves that data set poorly, and the difference matters at your scale. A graph database might serve recommendations better, but if Pulse has no recommendations feature, the difference is zero. A time-series database might serve check-in counts better, but at a few thousand check-ins a week, the difference is invisible. Skipping that second test is how teams end up running five databases for a system one database could hold, with five sets of backups, five security reviews, and five skills to hire for.
TRANSITION: Dissolve.

### Scene 51  ·  48:50 to 49:46  ·  56 sec  ·  ~135 words
VISUAL: [screen-recording] The persistence-chooser widget. First tab: tick "Many users change the data at once", "Updates must be all-or-nothing" and "Unplanned questions"; the table ranks relational and object-relational first. Second tab: choose "Login sessions" and pick key-value, then check.
MOTION: The ticks appear on "many users"; the ranking updates on "ranked"; the check result appears on "Check my choice".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "persistence chooser".
NARRATION: Now try it yourself with the persistence chooser widget on this page. It has three tabs. In the first, you tick what a data set needs, for example many users changing data at once, all-or-nothing updates, and unplanned questions. Ten formats are ranked by how well they typically meet those needs, and each row warns you what to watch for. Tick those three, and relational and object-relational rise to the top. In the second tab, you meet nine Pulse data sets. Pick login sessions, choose key-value, and press check. The widget tells you whether it is the strongest fit or a reasonable one, and why. The third tab compares the same booking in a relational and a document design as the requirements change. Remember the ratings are tendencies, not laws. Many products blur the lines.
TRANSITION: Dissolve.

### Scene 52  ·  49:46 to 50:35  ·  50 sec  ·  ~120 words
VISUAL: [whiteboard] A decision record card on the whiteboard with three lines: "Decision: relational for bookings", "Because: ACID, relationships, unplanned questions", "Revisit if: offline check-in becomes a requirement". The last line is boxed.
MOTION: The three lines write in on "decision", "because" and "revisit if"; the box draws around the last line on "trigger".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "revisit" clearly.
NARRATION: The sixth step is the one most analysts skip, and it is the one that makes a decision defensible. Write down the decision, the reason, and a trigger that would make you reconsider. For example. Decision, relational database for bookings. Because, all-or-nothing updates, relationships to members and sessions, and unplanned reporting questions. Revisit if offline check-in becomes a requirement, since that would add a local store. A decision with a trigger is easier to defend than one without, because it admits what you do not know. It also helps the next person, who was not in the room. When a developer asks why bookings are not in a document store, the record answers, and says what would change the answer.
TRANSITION: Dissolve.

### Scene 53  ·  50:35 to 50:59  ·  23 sec  ·  ~56 words
VISUAL: [slide] Recap card: "Work from the data, not the product." "Relational is the boring default." "Add a store only if it serves poorly and the difference matters." "Record the trigger to revisit."
MOTION: Lines build on "the data", "boring default", "difference matters" and "trigger".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. Work from the data, not the product. List the data sets, profile each, and start from the relational default for business records. Add another store only when the default serves that data poorly and the difference matters at your scale. Decide where it runs, and write down the trade-off with a trigger to revisit.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: storage for PBMS
### Scene 54  ·  50:59 to 51:59  ·  60 sec  ·  ~146 words
VISUAL: [whiteboard] The Pulse whiteboard shows a facts panel from the case packet: four studios, about nine thousand members, about one hundred sixty classes a week, average capacity twenty, about thirty-five equipment items per studio, check-ins one hundred eighty on weekdays and two hundred fifty on weekends. Below, derived figures: "3,200 bookings a week at most" and "5,600 check-ins a week".
MOTION: Facts write in on "four studios", "one hundred sixty classes" and "thirty-five"; the derived figures appear on "derived" and "assuming five weekdays".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say the numbers in words. Label "derived" and "assumption".
NARRATION: Let us do the whole job the way an analyst would for the steering group. First the facts from the case packet. Four studios and about nine thousand active members. About one hundred sixty classes a week with an average capacity of twenty. About thirty-five major equipment items per studio. Check-ins of about one hundred eighty per studio on a weekday and two hundred fifty on a weekend day. Three disconnected tools to migrate from. Wi-Fi not built for a business-critical system. A fifth studio in about ten months. Now two derived figures. Bookings are at most one hundred sixty times twenty, three thousand two hundred a week. Check-ins are five times one hundred eighty plus two times two hundred fifty, fourteen hundred per studio per week, about fifty-six hundred across four studios, assuming five weekdays and two weekend days. Both are tiny for any database.
TRANSITION: Dissolve.

### Scene 55  ·  51:59 to 52:48  ·  49 sec  ·  ~119 words
VISUAL: [chart] A decision table builds row by row on the whiteboard, with columns data set, file role, format. The first four rows fill in: members and memberships, class sessions and studios, bookings and waitlists, equipment and maintenance. All say relational.
MOTION: Rows fill on "members", "class sessions", "bookings" and "equipment"; the word "relational" repeats on "same database".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "master" for the file role of each.
NARRATION: Now the decision table. Members and memberships. Master data, many readers, some updates, relationships. Relational. Class sessions and studios. Master data again, with relationships and cross-studio reports. Relational, in the same database as bookings, so joins are possible. Bookings and waitlists. Master data where the central need is ACID, atomic updates and last-seat isolation. Relational, no contest. Equipment and maintenance records. About thirty-five items per studio with linked records. Small, related and wanted for reporting across studios, and it replaces the paper binder. Relational. Notice that four of the most important data sets all land in one store. That is not laziness. It is what the data's profile says, and it keeps joins, constraints and transactions across all four.
TRANSITION: Dissolve.

### Scene 56  ·  52:48 to 53:45  ·  57 sec  ·  ~137 words
VISUAL: [chart] The next rows fill in: tiers and Booking states, lookup tables; tier-change log, audit table; old bookings, history archive; each with its file role. A note on the archive row reads "retention period: assumption, not in the packet".
MOTION: Rows fill on "lookup", "audit" and "history"; the note appears on "case packet gives none".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lookup tables" and "audit table".
NARRATION: Next, the supporting roles. The three membership tiers and the seven Booking states are lookup data. Keep them as lookup tables in the same database, so the rules are enforced next to the data. The log of tier changes is the audit role. An append-only table, searchable by member and date, protected from edits. Old bookings are the history role. Moving them to an archive table or separate store keeps the active tables small and fast, while corporate can still analyze long-run utilization. But how old is old? The case packet gives no retention period, so I label it an assumption, and the steering group must decide. Notice what happened here. Three of the five file roles turned out to be tables in the same relational database. Roles are about purpose. They did not require different technology.
TRANSITION: Dissolve.

### Scene 57  ·  53:45 to 54:40  ·  55 sec  ·  ~134 words
VISUAL: [diagram-build] The decision table's last three rows appear, each with a question mark and a trigger: seat-count cache, optional; queued check-ins at a local node, a design choice; class descriptions, relational with a flexible column or a document store. A banner: "Each must earn its cost".
MOTION: Rows appear on "seat counts", "queued check-ins" and "class descriptions"; the banner slides in on "earn its cost".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "optional".
NARRATION: Now the optional pieces. A seat-count cache in memory would make the schedule screen faster, with the relational database still the source of truth. Add it only if load makes it worth the operating cost. A local node at each studio, with a queue of check-ins, plays the transaction file role during an outage. But the case packet does not require offline check-in. It is a design choice you must justify, and it brings the sync rule we discussed. Class descriptions could be a document store, because their fields vary. But at this scale one store is simpler, so a relational table with a flexible column, or even optional columns, is a fair answer. I would not add a second database for this. Each optional piece must earn its cost against the simplest design.
TRANSITION: Dissolve.

### Scene 58  ·  54:40 to 55:35  ·  55 sec  ·  ~133 words
VISUAL: [slide] A decision card: "One relational database in a managed cloud service is the system of record." Below, three revisit triggers listed: cache load, offline check-in requirement, relationship queries for a new feature.
MOTION: The decision line writes in on "system of record"; the triggers appear on "revisit if", "offline", and "recommendations".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "system of record".
NARRATION: Here is the decision, stated plainly. One relational database, in a managed cloud service, is the system of record. A seat-count cache and local nodes are optional additions that must each earn their cost. No NoSQL store is needed on day one. And here is the trigger list. Revisit if the schedule screen's load makes the cache worth its operating cost. Revisit if offline check-in becomes a requirement. Revisit if a feature such as recommendations needs relationship queries. Why a managed cloud service? Because it fits four studios and a small team, it makes adding Northside a configuration change, and its fees land in the operating line. That recommendation is itself an assumption, because it depends on a decision Week eight makes. I have stated it, so the steering group can overturn it.
TRANSITION: Dissolve.

### Scene 59  ·  55:35 to 56:28  ·  53 sec  ·  ~128 words
VISUAL: [whiteboard] A "Gaps and assumptions" panel with four bullets: build or buy not decided, no retention period, no offline requirement, sync rule undefined. A final line reads "If a package is chosen, check its storage against these needs."
MOTION: The four bullets appear on "build or buy", "retention", "offline" and "sync rule"; the final line writes in on "package".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Say "Week eight".
NARRATION: A good data design lists what it does not know. First, the case packet does not say whether PBMS is built or bought. Week eight decides that, and a packaged product may already fix the database, in which case your job shifts to checking that its storage meets these needs. Second, there is no retention period for old bookings. Third, there is no offline check-in requirement. Fourth, no rule for syncing conflicting records. None of these blocks the design, but each changes it. Put them in the document as open questions with an owner, instead of hiding them inside technology choices. That habit is what separates an analyst's data design from a product preference. It also gives you a ready list of questions for the next steering meeting.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 60  ·  56:28 to 57:16  ·  48 sec  ·  ~115 words
VISUAL: [slide] A card titled "Common mistakes" with the first two numbered items: "Choosing by fashion" and "Mixing up similar names".
MOTION: Items appear on "fashion" and "similar names"; a crossed-out "MongoDB, object-oriented" appears on "document store".
AVATAR: Full-screen presenter, direct and kind.
CAPTION NOTES: Say "MongoDB" as Mongo, D, B.
NARRATION: Five mistakes come up again and again. The first is choosing by fashion. Picking NoSQL because it sounds modern, or relational because it is familiar, before profiling the data. Start from shape, access pattern and consistency need, and let the product follow. The second is mixing up similar names. MongoDB is a document store, not an object-oriented database. An object-relational mapper is a library in your code, not an object-relational database. And fog is not edge, in every book. When a term is slippery, state which definition you are using. These mistakes sound minor, but in an exam or a design review, a mislabeled store signals that the reasoning behind it may be mislabeled too.
TRANSITION: Dissolve.

### Scene 61  ·  57:16 to 58:05  ·  49 sec  ·  ~118 words
VISUAL: [side-by-side] Left: a spreadsheet icon with two hands editing at once and a warning triangle. Right: a memory chip with a lightning bolt through it. Below, a cloud with a padlock labeled "still yours".
MOTION: The two hands collide on "two people editing at once"; the bolt strikes on "volatile"; the padlock appears on "still decides".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "system of record".
NARRATION: Third, treating a spreadsheet or file as the shared system of record. Without concurrency control, access control and transactions, two people editing at once lose changes. That is the story we opened with. Fourth, forgetting volatility. An in-memory cache is not the source of truth. Keep the durable copy somewhere else, and be able to rebuild the cache. Fifth, assuming the cloud removes responsibility. The provider runs the machines. Pulse still decides who may see member data, what is backed up, and what happens when the link drops. A cloud contract is a division of work, not a transfer of accountability. If you can name the failure each of these five mistakes causes, you have understood the lecture.
TRANSITION: Dissolve.

### Scene 62  ·  58:05 to 58:55  ·  50 sec  ·  ~122 words
VISUAL: [slide] A small self-check card: three questions, "What shape is the data?", "How is it read and written?", "What if an update stops halfway?" with a check icon.
MOTION: The questions appear on "shape", "read and written" and "stops halfway".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
NARRATION: Before you commit to any format, ask yourself three questions. What shape is the data? How is it read and written? And what happens if an update stops halfway? If you cannot answer those for a data set, you are not ready to pick a store for it. Notice that none of the questions mention a product. That is deliberate. Products change every few years. The questions do not, and they are the ones that will still be useful when the products on today's slide are gone. Keep them handy for Assignment five, and for the in-class activity this week. Both ask you to do exactly this. Describe the data, then reason to a format, and say what would change your mind.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 63  ·  58:55 to 59:49  ·  54 sec  ·  ~131 words
VISUAL: [slide] A summary card with seven lines: persistence and three steps; files and five roles; relational and ACID; object databases and the mismatch; NoSQL families; where data lives; how to choose.
MOTION: Lines build on "persist", "five roles", "ACID", "mismatch", "five families", "where data lives" and "boring default".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Say "ACID" as a word. Say "NoSQL" as No S Q L.
NARRATION: Let us pull it together. Memory forgets, so data must persist, and the data management layer is designed in three steps, choose the format, map the classes, and design the data access classes. Files are simple and fast for the right job, and data plays five roles, master, lookup, transaction, audit and history. Relational databases add keys, referential integrity, SQL and ACID transactions, and normalization keeps each fact in one place. Object-oriented and object-relational databases try to ease the impedance mismatch. NoSQL stores trade some guarantees for flexibility or scale, in five families, key-value, document, graph, time-series and in-memory. Cloud, distributed and fog arrangements decide where the data lives. And you choose from the data's profile, defaulting to relational for business records and adding other stores only for a clear reason.
TRANSITION: Dissolve.

### Scene 64  ·  59:49 to 60:41  ·  51 sec  ·  ~124 words
VISUAL: [slide] Preview card for lecture eleven B, "Data access layer: separation of concerns, mapping, ORM and CRUD", with icons for a wall between two boxes, a class turning into a table, and four letters C, R, U, D. Badges read "Lab five" and "Assignment five".
MOTION: The icons build on "separation of concerns", "mapping" and "create, read, update and delete"; the badges appear on "Lab five" and "Assignment five".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture eleven B". Say "CRUD" as C, R, U, D. Say "SQLite".
NARRATION: Next time is lecture eleven B, the data access layer. Today you did step one, choosing the format, and you leaned toward a relational database for Pulse. Lecture eleven B finishes the job. It shows how to keep business rules independent of storage, how a class diagram becomes tables with keys, how plain SQL compares with an object-relational mapper, and how create, read, update and delete become SQL. Two pieces of your own work start there. Lab five, the CRUD and DAL prototype with SQLite, and Assignment five, Architecture and Data Design. Their due dates are on the week overview. Bring your Assignment four class diagram, because you will turn it into tables. And try the persistence chooser before then. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Data management layer: persistence, files, relational and NoSQL databases", Week 11 Lecture A
- Object persistence: memory forgets, so data persists; the three steps (format, mapping, data access classes) with today marked as step one
- The seven questions for judging a format: shape, access, who changes it, how much, how long, what exists, what next
- Size estimate: 160 classes times 20 seats equals 3,200 bookings a week at most; about 166,000 a year; about 33 megabytes with a labeled assumption of 200 bytes per booking
- Sequential versus random access, with the offset formula and the 999 times 64 equals 63,936 bytes example
- The five file roles table: master, lookup, transaction, audit, history, with Pulse examples
- The relational schema figure with members, bookings, class_sessions, PK and FK tags, and the accepted and rejected inserts
- ACID: atomicity, consistency, isolation, durability, with the 19 of 20 seats story
- The draft bookings table and the three anomalies; the index analogy
- Impedance mismatch, OODBMS (extent, OID), ORDBMS, and the warning not to confuse ORDBMS with ORM
- The five NoSQL families with one Pulse example each, and the SQL versus document figure
- Cloud, distributed and fog: replication, sharding, active-active, active-passive, CAP, local nodes
- The six-step choosing sequence and the decision record with a revisit trigger
- Worked example tables: data set, file role, format; gaps and assumptions panel
- Pause cards: name the file role of five items; pick the NoSQL family for four needs

## ASSETS NEEDED
- Export the four diagrams from the site: w11a-persistence-formats.svg, w11a-relational-schema.svg, w11a-sql-vs-document.svg and w11a-where-data-lives.svg
- Screen-record the persistence-chooser widget: tick three needs on the first tab, the Login sessions data set with a key-value pick on the second tab, and the rename change with the slider on the third tab
- Build the running Pulse Fitness whiteboard: the memory versus storage boxes, the three-step boxes, the size calculation, the five-role table and the final decision table
- Animated flows: the pointer scanning a sequential file versus jumping in a random-access file, the last-seat race with and without isolation, replicas catching up, and the local node queue during an outage
- B-roll or illustrations: a paper equipment binder beside two spreadsheet copies, a wall of lockers, a book index page, a studio tablet at the front desk

## CHAPTER LIST
- 00:00 Cold open: The Saturday the spreadsheet won
- 01:12 What you will be able to do
- 02:10 Object persistence and the data management layer
- 06:53 Files: sequential, random access and the five roles
- 12:48 Pause and try: name the file role
- 15:46 Relational databases: tables, keys, SQL and ACID
- 23:59 Objects in databases: object-oriented and object-relational
- 28:17 NoSQL data stores
- 36:15 Pause and try: pick the NoSQL family
- 39:42 Where the data lives: cloud, distributed and fog
- 46:53 How to choose a persistence format
- 50:59 Pulse Fitness worked example: storage for PBMS
- 56:28 Common mistakes
- 58:55 Summary and what comes next

