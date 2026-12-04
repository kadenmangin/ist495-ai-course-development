---
week: 11
lecture: a
title: Data management layer: persistence, files, relational and NoSQL databases
status: deck-based
minutes: 60
objectives: CO-9, CO-8
---

## Overview

Every system the Pulse Booking and Membership System (PBMS) replaces keeps its value in data: members, bookings, equipment, history. This lecture covers the first of three steps in designing the data management layer, which is choosing the format in which that data is stored. We start with object persistence, the practice of saving an object's state so that it survives after the program stops. We then walk through the formats a team can choose: sequential and random-access files, the five roles a file or table can play, relational databases, object-relational and object-oriented databases, and the NoSQL families of key-value, document, graph, time-series and in-memory stores. After that we ask where the storage runs, comparing cloud, distributed and fog arrangements, and we finish with a method for choosing. The goal is not to memorize product names but to read a description of data and reason to a defensible format. Lecture 11B picks up the other two steps, mapping classes to the chosen format and designing the data access classes.

## Why it matters

A systems analyst is often the person who writes down what the data is like before anyone picks a product: how much of it, who changes it, how fast it must be read, what happens if an update stops halfway. Those facts decide the storage format, and a wrong format is expensive to undo because every screen, report and interface is built on top of it. At Pulse Fitness the stakes are concrete. Bookings must never be lost or double-counted, the case packet asks that the data model add a fifth studio, Northside, without a redesign, and about $30,000 of the indicative budget goes to migrating membership, booking and equipment records out of three disconnected tools. You will use this lecture in Lab 05, where you build against a small relational database, and in Assignment 5, where you design the data layer for the system.

## Learning objectives

- Explain object persistence and the three-step data management design process, and say which step this lecture covers. (CO-9)
- Compare sequential and random-access files, and assign data to the five file roles: master, lookup, transaction, audit and history. (CO-9)
- Describe a relational database (tables, primary and foreign keys, referential integrity, SQL, normalization) and explain the four ACID properties with Pulse Fitness examples. (CO-9)
- Distinguish relational, object-relational, object-oriented and the five NoSQL families by the shape of data each handles well, and name one strength and one weakness of each. (CO-9)
- Recommend a persistence format and a place for it to run (cloud, distributed or local node) for a described data set, and justify the choice against its requirements. (CO-8)

## Key terms

- **Object persistence**: Saving an object's data from volatile memory to non-volatile storage so that it remains available after the program ends.
- **Sequential-access file**: A file whose records are read or written in order from the start, efficient for processing everything and slow for finding one record.
- **Random-access file**: A file whose records can be reached directly by position, which suits finding and updating one record.
- **File roles**: The five purposes data can serve: master, lookup, transaction, audit and history.
- **Relational database**: A collection of tables, each with a primary key, linked by foreign keys and queried with Structured Query Language (SQL).
- **Referential integrity**: The guarantee that every foreign key value matches an existing primary key value in the table it refers to.
- **ACID**: The four properties of a reliable transaction: atomicity, consistency, isolation and durability.
- **Impedance mismatch**: The friction between the object model (identity, inheritance, references, behavior) and the table model (rows, keys, joins) when objects are stored in a relational database.
- **NoSQL**: An umbrella term, read as "not only SQL", for non-relational data stores such as key-value, document, graph, time-series and in-memory.
- **Document store**: A NoSQL database that keeps self-contained, JSON-like documents with fields that can differ from one document to the next.
- **Distributed database**: Several logically related databases spread across a network and managed as one, usually by copying (replication) or splitting (sharding) the data.
- **Fog computing**: Computing, storage and networking placed close to the data sources, at the edge of the network, instead of only in a distant cloud.

## Object persistence and the data management layer

### Why data must persist

An object created by a running program lives in memory, specifically random-access memory (RAM). Memory is volatile: when the program ends, the server restarts or the power fails, its contents are gone. When Priya taps Book, the system builds a Booking object with a status and a link to her and to the class. If that object exists only in memory, the booking disappears at the next deployment.

**Object persistence** is the practice of saving an object's data from volatile memory to non-volatile storage, such as a disk or a database service, so it remains available later. Notice what is saved: the attribute values and enough identity to find the object again. The operations such as `confirm()` are not saved; they live in the program's code. A system reloads a Booking by reading its stored data and building an object around it.

### The three steps of data management design

Dennis, Wixom and Tegarden (DWT) describe the data management layer as the part of the system that stores data and the classes that move data in and out. It is designed in three steps.

1. **Select the storage format.** Files, a relational database, or something else. This lecture.
2. **Map the problem domain classes to that format.** For a relational database, classes become tables. Lecture 11B.
3. **Design the data access and manipulation classes.** The classes that perform all communication with storage. Lecture 11B.

The point of step 3 is independence: the problem domain classes should not know how or where they are stored, so that the format can change without rewriting business rules. The order matters, because step 1 limits steps 2 and 3. Choosing a document store changes what "mapping" even means.

{{svg: w11a-persistence-formats.svg | A tree of persistence formats. Files split into sequential and random access. Database systems split into relational, object-relational, object-oriented and NoSQL, and NoSQL splits into key-value, document, graph, time-series and in-memory. A bar below runs from fixed structure with strong guarantees to flexible structure with easy scale-out | The persistence formats covered in this lecture. Position on the bar is a tendency, not a rule.}}

### What a format is judged on

Choosing a format is a matching exercise between what the data is like and what the format is good at. These are the questions to ask, in roughly this order.

| Question | Why it matters | Pulse Fitness example |
|---|---|---|
| What is the shape of the data? | Rows of simple values, nested objects and webs of relationships suit different formats | A booking is a flat record; a class description with varying fields is nested |
| How is it read and written? | By key, by scanning everything, by unplanned questions, by following relationships, by time range | Seat count for session 812 versus "no-show rate by studio" |
| Who changes it at once, and how bad is a half-finished update? | Decides how much transaction support is needed | Two members grabbing the last seat |
| How much is there, and how fast does it grow? | Decides whether one machine suffices | See the size estimate below |
| How long must it live, and must it survive a crash? | Decides durability and backup design | Bookings forever; a screen cache not at all |
| What already exists, and who can run it? | Existing formats, skills and migration cost often decide the matter | Three disconnected tools to migrate from; a small team |
| What will it need next year? | Future needs, so the design does not paint you into a corner | A fifth studio, Northside |

DWT also separates two kinds of application. **Transaction processing** records day-to-day events, such as a booking or a check-in, and needs fast, accurate small updates. **Decision support** analyzes accumulated data, such as utilization reports across studios, and needs to read large volumes. Many systems do both, which is one reason for combining formats.

A quick size estimate shows why volume is not the deciding factor at Pulse. The case packet gives about 160 classes a week across all studios with an average capacity of 20. That is at most 160 × 20 = 3,200 bookings a week, or at most about 166,000 a year if every class were full. At an illustrative assumption of 200 bytes a booking, that is roughly 33 megabytes a year. Any common database handles this easily, so the real decision is about structure, integrity and reporting, not capacity.

## Files: sequential, random access and the five roles

### Two ways to reach a record

A **file** is an electronic list of data organized for a particular purpose, such as a file of the day's check-ins. Most programming languages support files directly, in two access styles.

A **sequential-access file** is read and written in order, from the first record to the last, and new records are added at the end. It may be ordered (sorted by a key) or unordered (records in the order they arrived). Sequential files are efficient when you process every record in turn, as a nightly report does, and inefficient for finding one. In an unordered file of 100,000 booking records, finding booking 4172 means reading past records until you hit it, on average about half the file.

A **random-access file** lets the program move to any position and read or write there directly, without touching the records before it. The word "random" means you can start anywhere, not that records are shuffled; you can still read such a file in order. To jump to a record, the program must be able to compute where it starts, which is why random-access records are usually a fixed size. If each Pulse record were 64 bytes (an illustrative figure), record 1,000 would start at (1,000 − 1) × 64 = 63,936 bytes from the start of the file, and the program would read just those 64 bytes.

| | Sequential-access file | Random-access file |
|---|---|---|
| How records are reached | In order, one after another | Directly, by position or record number |
| Finding one record | Slow: read past the earlier ones | Fast: jump to it |
| Record size | May vary from record to record | Usually fixed so the offset can be computed |
| Good for | Batch processing, logs, exports | Frequent, unpredictable lookups and updates |
| Pulse example | The nightly export of check-ins | A fixed-layout file of equipment condition codes |

Real systems add an **index**, a separate structure that maps a key to a position, so that a program can find a record by key without scanning. A database does this for you, which is part of why databases exist.

### What files are good and bad at

Files have real strengths. They are built into the language, need no extra software, and can be fast when the layout fits the access. They are a sound choice for short-lived data, logs, configuration, exports and hand-offs between programs.

As the shared store of a business system, files have well-known weaknesses.

- **Redundant data.** The same member address ends up in three files and drifts apart.
- **No query language.** Every new question needs a new program.
- **No data access control of their own.** Beyond operating system permissions, anyone who can open the file can read all of it.
- **No safe sharing.** Two programs writing one file can overwrite each other, and a crash can leave a half-written record.
- **The layout lives in the code.** Adding a column means changing every program that reads the file.

Pulse already lives with these weaknesses: equipment condition sits in a paper binder and an occasionally updated spreadsheet, and corporate has no company-wide view.

### The five file roles

Data plays different roles, and the roles tell you how to treat it. DWT groups them into five, and the roles apply whether the data sits in a file or in a database table.

| Role | What it holds | How long it lives | Pulse Fitness example |
|---|---|---|---|
| **Master** | The current core data about the things the business tracks | Long; records are added and updated | Members, class sessions, bookings, equipment |
| **Lookup** | Small, mostly static reference values used to validate or offer choices | Long; changes rarely | The three membership tiers; the seven Booking states |
| **Transaction** | Records of events waiting to be applied to master data | Short; may be deleted after applying, or kept | Check-ins queued at a tablet while the studio's link was down |
| **Audit** | A record of how data changed: who, when, old value, new value | Long; written once, never edited | A member moved from Premium to Elite, by whom and when |
| **History** (archive) | Past records no longer needed for daily work but worth keeping | Long; rarely read | Bookings from classes older than an assumed retention period |

Two roles are easy to confuse. An audit file records *the change* (member 12 changed from Premium to Elite on this date by this person). A history file keeps *the old record* once it has left active use (the completed booking from last year). Lecture 11B returns to this distinction when it asks why deleting a member with bookings is dangerous.

## Relational databases: tables, keys, SQL and ACID

### From files to a database

A **database** is a collection of related data organized so that many programs can share it. A **database management system** (DBMS) is the software that creates, queries and protects it. The DBMS takes over the jobs that file-based programs do badly: shared access with concurrency control, integrity rules, access control, backup and recovery, a query language, and independence of programs from the physical layout. DBMSs range from end-user products for one person's desktop to enterprise products that serve thousands of users. Lab 05 uses SQLite, a small relational engine that keeps the whole database in one file inside your program, which makes it ideal for learning and for light use but different from a database server shared by many applications.

### Tables, keys and referential integrity

A **relational database** stores data in tables. A table has columns (the attributes) and rows (the records). Each table has a **primary key (PK)**: a column or set of columns whose value uniquely identifies each row, is never empty and should never change. A generated number such as `member_id` is a safer key than a natural value like an email address, because an email can change. A **foreign key (FK)** is a column whose values must match primary key values in another table; it is how one table refers to another.

{{svg: w11a-relational-schema.svg | Three tables, members, bookings and class_sessions, with primary keys member_id, booking_id and session_id. The bookings table holds foreign keys member_id and session_id that point at the other two. Sample rows are shown, and two insert tests: a booking for member 12 is accepted and a booking for member 99 is rejected because no such member exists | A small Pulse schema. Foreign keys point at primary keys, and the database refuses a row whose key points at nothing.}}

**Referential integrity** is the rule that every foreign key value must match an existing primary key value (or be empty, if the column allows it). The relational DBMS enforces it for you. A booking for member 99 is refused because there is no member 99, and the same rule can stop you deleting a member who still has bookings. Moving that check into the database means every program, including next year's report script, obeys it.

### SQL works on sets of rows

**Structured Query Language (SQL)** is the standard language for defining and using relational databases. It is declarative: you describe the rows you want, and the DBMS decides how to find them. It also works on sets of rows at once, not one record at a time as a loop over a file does.

```sql
-- Illustrative: how many seats are taken in session 812?
SELECT COUNT(*) FROM bookings
 WHERE session_id = 812 AND status = 'Confirmed';

-- Illustrative: when the class ends, every Confirmed booking nobody checked in becomes NoShow.
UPDATE bookings SET status = 'NoShow'
 WHERE session_id = 812 AND status = 'Confirmed';
```

The second statement changes every matching row in one step. It also matches the Booking state machine: Confirmed becomes NoShow on `classEnds` when the member never checked in, and a checked-in member's booking is CheckedIn, not Confirmed, so it is left alone. Lecture 11B maps the four basic operations, create, read, update and delete, onto SQL.

### ACID: what makes a transaction trustworthy

A **transaction** is a group of database operations treated as one unit of work. A reliable database gives transactions four properties, remembered as **ACID**.

| Property | Meaning | Pulse Fitness example |
|---|---|---|
| **Atomicity** | All operations succeed or none do | Cancel Priya's booking and promote the next waitlisted member as one unit. If the server stops between the two writes, neither persists |
| **Consistency** | A transaction moves the database from one valid state to another, never breaking a declared rule | A status outside the seven Booking states is refused; so is a duplicate email |
| **Isolation** | Concurrent transactions do not see each other's half-finished work | Two members request the last seat. Without isolation both read "19 of 20 taken" and both succeed, leaving 21 confirmed |
| **Durability** | Once a transaction commits, it stays committed, even after a crash | After the app shows Confirmed, a power failure does not undo it |

Isolation is the property behind the case packet's complaint that popular classes "silently overfill". How strictly a database separates concurrent work can be configured and differs by product, so read your database's documentation instead of assuming. The "consistency" in ACID means *rules you declared are not broken*. It is not the same word as the consistency you will meet in distributed databases below.

### Normalization and indexes

**Normalization** is organizing tables so that each fact is stored once. A handy rule of thumb says every non-key column should depend on the key, the whole key and nothing but the key. In steps: first normal form (1NF) means each cell holds one value and there are no repeating groups; second normal form (2NF) adds that every non-key column depends on the whole primary key, which matters when the key has several columns; third normal form (3NF) adds that no non-key column depends on another non-key column.

Here is a draft bookings table that breaks 3NF.

| booking_id | member_name | member_email | session_topic | studio_address | status |
|---|---|---|---|---|---|
| 4172 | Priya | priya@example.com | Cycling | (Uptown address) | Confirmed |
| 4180 | Priya | priya@example.com | Yoga | (Riverside address) | Confirmed |

The member's name and email depend on the member, not on the booking, and the address depends on the studio. Three problems follow. If Priya changes her email, every row must be changed, and missing one leaves contradictory data (an update anomaly). A new class with no bookings has nowhere to be recorded (an insertion anomaly). Deleting the last booking for a class erases what we knew about the class (a deletion anomaly). The fix is to split the data into `members`, `class_sessions` and `bookings`, as in the schema figure. Normalization has a cost, more joins, and teams sometimes denormalize on purpose to speed up reports; see the course textbook for how the textbook weighs that trade.

An **index** is an extra structure, like the index of a book, that maps column values to row locations so that lookups and joins on that column are fast. It costs storage and slows every insert and update slightly, so you index the columns you search on. For Pulse, `bookings.session_id` is a natural candidate, because a seat count runs for every booking attempt.

## Objects in databases: object-oriented and object-relational

### The impedance mismatch

Your class diagram from Week 6 describes objects: identity, inheritance, references between objects, and behavior. A relational database stores rows and keys. Every time you save or load an object, code must translate between the two models, and the friction is called the **impedance mismatch**, a term borrowed from electrical engineering where two parts that do not match waste energy at the join. A small example: a Member object holds a list of its Bookings. In a table, no such list exists. Each booking row holds the member's key, and "all of Priya's bookings" is a query. Lecture 11B lists the mismatches in detail and shows how mapping software handles them. Two kinds of database try to shrink the gap from the other side.

### Object-oriented databases

An **object-oriented database management system** (OODBMS) stores objects directly. Each class has an **extent**, the set of its stored instances, comparable to a table. Each object gets a unique **object identifier** (OID) assigned by the system, and objects refer to one another by reference, so following a link is a direct hop. An OODBMS typically supports inheritance and is usually tied to one object-oriented language.

Its strengths are complex data, such as engineering designs or multimedia, and no mapping layer between code and storage. Its weaknesses are a small market, few experienced people, thinner tooling for ad hoc reporting and less standardization. Examples are ObjectStore and ObjectDB. One correction to a common slip: MongoDB is sometimes called an object-oriented database, but it is a document store, covered next.

### Object-relational databases

An **object-relational database management system** (ORDBMS) is a relational DBMS with object extensions, such as user-defined types, richer column types and, in some products, inheritance between tables. You still use SQL, and you keep transactions, security and concurrency control. PostgreSQL and Oracle Database are commonly described this way. The object support varies by product and rarely removes the mismatch entirely.

Do not confuse an ORDBMS with an object-relational mapper (ORM). An ORDBMS is a database engine. An ORM is a library inside your application that translates between objects and tables, and it is a topic for Lecture 11B.

| | Relational | Object-relational | Object-oriented |
|---|---|---|---|
| Stores | Tables of simple values | Tables plus user-defined and richer types | Objects with identity and references |
| Query | SQL | SQL, extended | Object-based query language |
| Mismatch with objects | Largest | Reduced in places | Smallest |
| Maturity and skills | Very high | High | Low |
| Typical use | Business transaction systems | Systems with some complex types | Specialist complex data |

For PBMS the core classes hold simple data, so a relational or object-relational database is the sensible default. The one complex item is media, such as photos of a damaged machine; the usual pattern is to store the file outside the table and keep its location in the equipment record.

## NoSQL data stores

### Why NoSQL appeared

**NoSQL** is an umbrella term read as "not only SQL". These stores arose to handle very large volumes of data spread across many machines, rapidly changing data shapes and very fast reads and writes, workloads where one strongly consistent relational database is hard to scale. Some NoSQL products do offer SQL-like query languages, so do not define them by the absence of SQL.

They gain their scale and flexibility by giving something up. Many relax the guarantee that every copy of a piece of data shows the same value at every instant, so copies may disagree briefly and later converge, which is called **eventual consistency**. Many offer few or no joins, limit unplanned questions, and restrict transactions to a single record or document, though some products now support more. They scale by adding machines (scaling out) rather than buying a bigger one (scaling up). None of this makes them faster in general; it makes them better for particular workloads.

### The five families

{{svg: w11a-sql-vs-document.svg | The same Pulse booking shown two ways. On the left, three small tables, members, bookings and class_sessions, joined by a SELECT statement. On the right, one JSON-like document holding the status, the member's id and name, and the class's id, topic and studio. Short notes list the strengths and costs of each | One booking stored relationally and as a document. The relational design stores each fact once; the document design stores the whole booking together.}}

**Key-value stores** keep pairs of a unique key and a value, and offer little more than get, put and delete by key. They are extremely fast and scale easily, but you cannot ask what is inside the values. Typical uses are sessions, shopping carts and settings. Pulse example: a login token as the key, the member and expiry as the value.

**Document stores** keep self-contained documents in a JSON-like format (JavaScript Object Notation), grouped in collections. Each document can have different fields and nested parts, and you can query on fields inside. MongoDB is the best-known example. They suit content catalogs and records that change shape. Pulse example: class descriptions where cycling lists bike setup and yoga lists props. The cost is copying: if a member's name is embedded in many documents, a rename must update every copy.

**Graph databases** store nodes, edges (relationships) and properties, and are built for questions about paths through relationships. Neo4j and Amazon Neptune are examples, and Cypher is a well-known query language. They suit social networks, recommendations and fraud detection. Pulse example, outside the PBMS scope and purely illustrative: recommending classes by following who attends with whom.

**Time-series databases** are optimized for time-stamped data that arrives constantly, is appended and rarely edited, and is read by time range. InfluxDB is an example. They suit monitoring and sensor data from Internet of Things (IoT) devices. Pulse example: check-in counts every five minutes to plan front-desk staffing.

**In-memory databases** hold data primarily in main memory for speed, which suits caching and real-time analytics. Redis and Apache Ignite are examples. Memory is volatile, so many products offer snapshots or logs to disk, and a cache is normally rebuilt from a durable source. Pulse example: today's seat counts, kept in memory so the schedule screen loads instantly while the relational database stays the source of truth. In-memory describes where data lives as much as how it is shaped, so a product can be both key-value and in-memory.

Other families exist, such as wide-column stores, and many products combine models.

### SQL and NoSQL side by side

| | Relational (SQL) | NoSQL, typically |
|---|---|---|
| Structure | A schema declared in advance | Flexible; fields can vary |
| Relationships | Joins between tables | Embedded copies, references or edges, depending on the family |
| Consistency | Strong, with ACID transactions | Often relaxed, with limited transactions |
| Scaling | Mostly up, with replicas for reads | Mostly out, across many machines |
| Unplanned questions | Strong | Varies; often limited |
| Maturity and skills | Very high | Varies by product |

The widget at the end of this lecture lets you test the table against concrete Pulse data. The practical message is that a modern system often uses more than one store, an idea called polyglot persistence, and that every extra store adds backup, security and skill costs.

## Where the data lives: cloud, distributed and fog

### Cloud databases

A **cloud database** is a database that a provider runs for you as a service. Any format can be offered this way: relational, document, key-value and others. The provider handles servers, patching, backups and often copies in several locations; you choose the engine, size and settings. Lecture 13A covers cloud service models in detail.

| For Pulse Fitness | Benefit | Risk or cost |
|---|---|---|
| Four studios, small staff | No server rooms to run | Dependence on the internet link at each studio |
| Fifth studio planned | Adding Northside is a configuration change | Ongoing fees that must come from the operating line, because the case packet keeps hosting apart from the one-time $310,000 ceiling |
| Members' personal data | Provider security and backups | Responsibility for who can see the data stays with Pulse; check where it is stored |
| Growth | Capacity can be raised on demand | Moving to another provider later can be hard |

### Distributed databases

A **distributed database** is a collection of logically related databases spread across a network and managed as one by a distributed DBMS. They come in a few flavors.

- **Homogeneous** (every site runs the same DBMS product) or **heterogeneous** (different products, which is harder to coordinate).
- **Replication** keeps copies of the same data on several nodes. It improves availability and read speed, and the cost is keeping the copies in step. A replica may lag the primary.
- **Sharding** splits the rows across nodes by a shard key, such as studio. It lets storage and traffic scale past one machine, and the cost is that queries across shards are harder.
- **Active-active** means several nodes accept writes; **active-passive** means one node serves while a standby waits to take over.

One famous limit applies when the network between nodes splits: a distributed store cannot guarantee both that every read sees the latest write (consistency) and that every request gets an answer (availability). This is the CAP theorem, for consistency, availability and partition tolerance. The consistency here means all copies agree. It is not the ACID meaning.

Pulse does not need sharding. About 3,200 bookings a week fit on one machine many times over. A replica for reports and for failover is a reasonable, cheap use of the idea: report queries read from the replica, and the booking step always checks the primary so that a lagging copy never sells a seat twice.

### Fog computing

**Fog computing** pushes part of the cloud's work out to small machines near the devices and people that produce the data, so processing, storage and network handling happen close to the source. Local **fog nodes** process or filter data before sending the useful part onward. Its key characteristics are proximity, decentralization and scalability, and it suits sensor networks and IoT. The terms fog and edge overlap, and books use them differently; check how the course textbook uses them.

{{svg: w11a-where-data-lives.svg | A cloud database service at the top with a primary database and a replica joined by a replication arrow. Four studio boxes below, Riverside, Uptown, Harbor and Eastgate, each with a front-desk tablet and a local node that caches bookings and queues check-ins, linked upward to the primary database by an internet link that may drop | Where Pulse data could live. The cloud database decides seats. Local nodes keep check-in working when a studio's link drops.}}

For Pulse the case packet says studio Wi-Fi was not built for a business-critical system. A local node at each studio, holding today's bookings and a queue of check-ins, would keep the front desk working during an outage and send the queue when the link returns. The queued check-ins play the transaction file role. This is an illustrative design, not a requirement in the packet, and it raises a rule you must decide: if Marcus cancels on his phone while the tablet is offline and the tablet checks him in, which wins when they sync?

## How to choose a persistence format

Work from the data, not from the product. A reliable sequence:

1. **List the data sets.** Not "the system": members, bookings, equipment, sessions, logs, caches.
2. **Profile each one.** Shape, how it is read and written, how many users change it at once, how much there is, how long it must live, how sensitive it is, and its file role.
3. **Start from the boring default.** For business records that need accuracy and unplanned questions, a relational database is the strong default. Add a different store only for a data set the default serves poorly *and* where the difference matters at your scale.
4. **Check the constraints.** Skills on the team, budget, existing data to migrate, vendor packages, and the rules the hosting must meet.
5. **Decide where it runs.** Cloud, local node, or both, remembering unreliable links.
6. **Write down the trade-off and what would make you revisit it.** A decision with a trigger ("revisit if check-ins exceed what one table handles") is easier to defend than one without.

{{widget: persistence-chooser | Tick what a data set needs and see how ten persistence formats fit, choose a format for nine Pulse Fitness data sets and get reasoning back, then compare a relational and a document design as the requirements change.}}

## Pulse Fitness worked example

**Task.** Recommend storage for the PBMS being built for Pulse Fitness. Treat it as an analyst writing a short data design for the steering group, with assumptions labeled.

**Facts from the case packet.** Four studios with about 9,000 active members; about 160 classes a week with average capacity 20; about 35 major equipment items per studio; about 180 check-ins per studio on weekdays and 250 on weekends; three disconnected tools to migrate from; studio Wi-Fi not built for a business-critical system; a fifth studio in about ten months; $310,000 one-time budget with hosting as a separate operating line.

**Derived figures.** Bookings are at most 160 × 20 = 3,200 a week. Check-ins are about 5 × 180 + 2 × 250 = 1,400 per studio per week, or about 5,600 across four studios, assuming five weekdays and two weekend days. Both are tiny for any database, so volume is not the deciding factor.

| Data set | File role | What it needs | Format and place | Why |
|---|---|---|---|---|
| Members and memberships | Master | Many readers, updates, relationships | Relational, cloud-hosted | Structured, related, must be accurate |
| Class sessions, studios | Master | Relationships; cross-studio reports | Relational | Same database as bookings so joins are possible |
| Bookings and waitlists | Master | Atomic updates, last-seat isolation | Relational | ACID is the central need |
| Membership tiers, Booking states | Lookup | Static, used to validate | Lookup tables in the same database | Enforced next to the data |
| Equipment and maintenance records | Master | About 35 items per studio, linked records | Relational | Small and related; replaces the paper binder |
| Tier-change log | Audit | Append-only, searchable by member and date | Relational audit table | Queryable and protected from edits |
| Bookings older than an assumed retention period | History | Rarely read, kept for reports | Archive table or separate store | Keeps active tables small. Retention period is an assumption; the packet gives none |
| Seat counts for the schedule screen | Derived | Fast reads, rebuildable | In-memory cache (optional) | Source of truth stays relational |
| Check-ins queued during an outage | Transaction | Survive a dropped link | Local node queue per studio (assumption) | The packet does not require offline check-in; it is a design choice to justify |
| Class descriptions | Master | Varying fields | Relational with a flexible column, or a document store | One store is simpler at this scale |

**Decision.** One relational database in a managed cloud service is the system of record. A seat-count cache and local nodes are optional additions that must each earn their cost. No NoSQL store is needed on day one. Revisit if the schedule screen's load makes the cache worth its operating cost, if offline check-in becomes a requirement, or if a feature such as recommendations needs relationship queries.

**Gaps and assumptions.** The case packet does not say whether PBMS is built or bought (Week 8 decides), so a vendor product may already fix the database. It gives no retention period and no offline requirement. If a packaged product is chosen, the analyst's job shifts to checking that its storage meets these needs.

## Common mistakes

- **Choosing by fashion.** Picking NoSQL because it sounds modern, or relational because it is familiar, before profiling the data. Start from shape, access pattern and consistency need.
- **Calling every non-relational store the same thing.** MongoDB is a document store, not an object-oriented database. An object-relational mapper (ORM) is a library in your code, not an object-relational database.
- **Treating a spreadsheet or file as the shared system of record.** Without concurrency control, access control and transactions, two people editing at once will lose changes.
- **Forgetting volatility.** An in-memory cache is not the source of truth. Keep the durable copy somewhere else and be able to rebuild the cache.
- **Assuming the cloud removes responsibility.** The provider runs the machines; Pulse still decides who may see member data, what is backed up and what happens when the link drops.

## Check yourself

{{check
q: Pulse keeps the list of the three membership tiers (Basic, Premium, Elite) so that the sign-up form can offer only valid choices. Which file role is this?
a: Master file
a: Lookup file | correct
a: Audit file
a: History file
why: Small, mostly static reference values used for validation are a lookup file. Master data is the core business records; audit and history record changes and past records.
}}

{{check
q: A booking row names member_id 99, but the members table has no such member. Which feature of a relational DBMS refuses the insert?
a: Referential integrity | correct
a: Eventual consistency
a: Sharding
a: Denormalization
why: Referential integrity requires every foreign key value to match an existing primary key value, so the insert is rejected.
}}

{{check
q: Two members request the last seat in a class at the same moment. Without protection, both read 19 of 20 seats taken and both succeed. Which ACID property prevents this?
a: Atomicity
a: Durability
a: Isolation | correct
a: Consistency
why: Isolation keeps concurrent transactions from seeing each other's half-finished work, so the second request sees the seat already taken.
}}

{{check
q: Pulse wants the schedule screen to load instantly by keeping today's seat counts ready, while bookings remain safely stored elsewhere. Which store fits the cache?
a: A sequential file
a: An in-memory key-value store | correct
a: A graph database
a: An object-oriented database
why: A cache needs answers in a blink by key. Memory is volatile, which is acceptable because the counts can be rebuilt from the bookings in the relational database.
}}

{{check
q: A studio's internet link drops during the 6 pm rush, but check-in must continue and sync later. Which idea does this describe?
a: Sharding the bookings by studio
a: A homogeneous distributed database
a: Fog computing with a local node | correct
a: Normalizing the bookings table
why: A local node near the data source that keeps working and later forwards its queue is the fog computing pattern. Sharding and normalization address different problems.
}}

## In-class activity

**Choose the storage for PBMS** (30 minutes). Your team advises Pulse Fitness on how to store the data of the new system.

**Team size:** 3 or 4.

**Steps:**

1. (0 to 5 minutes) List at least eight data sets the PBMS scope implies: membership, class scheduling and booking, front-desk check-in, equipment tracking and reporting each give you some. Name each in one phrase.
2. (5 to 12 minutes) Profile each data set in a table: shape, how it is read and written, how many users change it at once, rough volume using the case packet numbers, and its file role (master, lookup, transaction, audit or history). Use the persistence-chooser widget to test your first guess.
3. (12 to 22 minutes) Choose a persistence format for each data set and write one sentence of justification. Mark which data sets share one database and which, if any, need a different store.
4. (22 to 27 minutes) Decide where the data lives: cloud, a local node at each studio, or both. Address weak studio Wi-Fi, the fifth studio, and the rule that hosting costs are outside the one-time budget.
5. (27 to 30 minutes) Name one risk in your design and the trigger that would make you change it.

**Deliverable:** A one-page decision table (data set, file role, format, place, one-sentence reason) plus the risk and trigger from step 5, submitted by the team.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Formats are matched to each data set's shape, access pattern and consistency need, file roles are correct, and no format is described wrongly | 10 |
| Pulse Fitness fit | Uses case packet facts (volume, Wi-Fi, fifth studio, budget), labels any assumption, and keeps bookings under strong integrity | 8 |
| Clarity | The table is complete and readable, each justification is one clear sentence, and the risk and trigger are specific | 7 |

## Summary

Data must persist because memory is volatile, and the data management layer is designed in three steps: choose the format, map the classes to it, and design the data access classes. Files are simple and fast for the right job, with sequential files good for batch work and random-access files for direct lookups, but they lack shared access, queries and safety, and data in files or tables plays one of five roles: master, lookup, transaction, audit or history. Relational databases add tables, keys, referential integrity, SQL and ACID transactions, and normalization keeps each fact in one place. Object-oriented and object-relational databases try to ease the impedance mismatch from two directions. NoSQL stores, which come as key-value, document, graph, time-series and in-memory families, trade some guarantees for flexibility or scale. Cloud, distributed and fog arrangements decide where the data lives. Choose from the data's profile, default to relational for business records, and add other stores only for a clear reason.

## What's next

Lecture 11B, Data access layer: separation of concerns, mapping, ORM and CRUD, takes the relational choice made here and finishes the job. It shows how to keep business rules independent of storage, how a class diagram becomes tables, how plain SQL compares with an object-relational mapper, and how create, read, update and delete become SQL. Lab 05, the CRUD and DAL prototype with SQLite, and Assignment 5 both start from it, so bring your Assignment 4 class diagram.

## Sources & further reading

- Dennis, Wixom & Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 9 on data management layer design: persistence formats, the five file roles and how to choose among formats. The course reading for this week.
- E. F. Codd (1970), "A Relational Model of Data for Large Shared Data Banks": the paper that introduced the relational model of tables and keys.
- S. Gilbert and N. Lynch (2002), "Brewer's Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services": the formal statement of the CAP theorem used in the distributed database section.
- Pandora FMS, "NoSQL vs SQL: key differences" (blog): the comparison cited in the course deck for the SQL versus NoSQL discussion. A vendor blog, so treat it as an introduction. The comparison on this page is rewritten from scratch.
