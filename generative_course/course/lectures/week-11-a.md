---
week: 11
lecture: a
title: Data management layer: persistence, files, relational and NoSQL databases
status: deck-based
minutes: 60
objectives: CO-9, CO-8
---

## Overview
Every object in a running program lives in memory, and memory is wiped when the program ends. Persistence is the practice of saving an object's state to storage that survives, so a booking made today can be read tomorrow. This lecture covers the first of three design steps in the data management layer: choosing the format in which that state is stored. We start with plain files, sequential and random access, and the five jobs files do in a business system: master, lookup, transaction, audit and history. We then move up to relational databases and the transaction guarantees, called ACID, that make them the default for business records, followed by object-oriented and object-relational databases and the NoSQL family of key-value, document, graph, time-series and in-memory stores. Cloud, distributed and fog deployment decide where the data physically lives, and a closing method turns all of it into a decision using data shape, consistency needs, query patterns, scale, skills and cost. Everything is applied to the Pulse Booking and Membership System (PBMS), with an interactive chooser for testing your own reasoning. Lecture 11B picks up the next two design steps: mapping classes to the chosen format and designing the data access classes.

## Why it matters

Storage is the decision that is most expensive to reverse. Screens can be redrawn in a week, but moving four studios' worth of members, bookings and history from one kind of store to another means a migration project, and the case packet already budgets one for leaving ClassSpot. A systems analyst is the person who asks the questions that choose well: what does the data look like, what must never be lost or double-counted, what questions will people ask of it, how much of it will arrive, who on the team can run it, and what will it cost every month. The wrong answer shows up later as a double-booked class, a report that takes an hour, a front desk that stops when the Wi-Fi drops, or an invoice for a database product nobody on staff can operate. This lecture also feeds your own work: Lab 05 asks you to build a small data access layer over SQLite, and Assignment 5 asks you to design a relational schema from your class diagram, so you need to know why relational is a reasonable default and when it is not.

## Learning objectives

- Explain object persistence and the three steps of data management layer design, and say why problem domain classes should not depend on the storage format. (CO-9)
- Compare sequential and random-access files, and identify master, lookup, transaction, audit and history files in a Pulse Fitness scenario. (CO-9)
- Describe relational, object-oriented, object-relational and NoSQL stores (key-value, document, graph, time-series, in-memory), including keys, referential integrity, ACID and eventual consistency. (CO-9)
- Distinguish cloud, distributed and fog deployments and explain what each means for a studio that loses its connection. (CO-8)
- Select and justify a storage format for a Pulse Fitness data item using data shape, consistency needs, query patterns, scale, skills and cost. (CO-9)

## Key terms

- **Object persistence**: Saving an object's state from volatile memory to non-volatile storage so it can be restored after the program closes.
- **Sequential-access file**: A file whose records are read or written in order, from the first record onward; efficient for processing everything, slow for finding one record.
- **Random-access file**: A file whose records can be reached directly by position or key, usually because each record has the same length, so one record can be read or updated without reading the others.
- **Master, lookup, transaction, audit and history files**: Five roles files play. A master file holds core long-lived records, a lookup file holds fixed validation values, a transaction file holds changes waiting to be applied to a master, an audit file records changes over time, and a history file archives old records.
- **Relational database**: A collection of tables of rows and columns, linked through primary and foreign keys and queried with the Structured Query Language (SQL).
- **Referential integrity**: The guarantee that every foreign key value matches an existing primary key value, so a booking cannot point to a member that does not exist.
- **ACID transaction**: A group of database operations treated as one unit that is Atomic (all or nothing), Consistent (rules hold before and after), Isolated (concurrent work does not interfere) and Durable (committed work survives a crash).
- **Impedance mismatch**: The friction between the object model (inheritance, references, collections) and the table model (rows, keys, joins) when objects are stored in a relational database.
- **NoSQL**: A family of non-relational data stores, read as "not only SQL", built for flexible data shapes or very large distributed workloads.
- **Eventual consistency**: A guarantee that copies of data will agree once updates have spread, if no new changes arrive; until then, reads can return old values.
- **Distributed database**: A set of logically related databases spread across a network and managed together, using replication (copies) and sharding (splitting data by key).
- **Fog computing**: Placing computing and storage on nodes close to where data is produced, between devices and the cloud, so data can be filtered and used locally.

## Object persistence and the data management layer

### What persistence means

An object such as `b1 : Booking` exists only while the program that created it is running. It sits in random-access memory (RAM), which is **volatile**: when the app closes, the power goes off or the process crashes, it is gone. **Non-volatile** storage keeps its contents: files on disk, a database server, a cloud service. Object persistence is the work of copying an object's state, its attribute values, to non-volatile storage, and rebuilding the object from that copy later. Not every object needs it. A booking, a member and a maintenance record must persist. The row currently highlighted on a front-desk screen need not.

The data management layer is the part of the system that does this work. It has two halves: the actual **storage**, and the **data access and manipulation classes** that the rest of the program uses to reach it.

{{svg: w11a-data-layer.svg | Memory on the left holds Booking and Member objects, the middle box is the data access and manipulation classes, the right side shows files, a relational DBMS and a NoSQL store as storage options, and three numbered design steps run along the bottom | The data management layer sits between objects in memory and the storage format. Today is step one; Lecture 11B covers steps two and three.}}



### Three design steps and one rule

Design of the data management layer follows three steps:

1. **Select the storage format.** Files, relational, object-oriented, object-relational or NoSQL, and where it runs. This is today.
2. **Map the problem domain classes to that format.** Decide how Booking, Member and the others turn into tables, documents or records. This is Lecture 11B.
3. **Design the data access and manipulation classes.** The classes that read and write, so nothing else has to. Also Lecture 11B.

The rule that holds the steps together is independence. The problem domain classes, the ones that model Pulse's business, should not know what format they are stored in. Only the data access classes talk to storage. If a Booking class builds its own SQL strings, moving to a different store means editing business logic in every class. If a data access class owns the SQL, the move changes one place. Pulse already has a live example of why this matters: ClassSpot's small-business tier is being retired, and every system built tightly around it has to be rebuilt.

### Files, databases and database management systems

A **file** is an organized list of records kept for a particular kind of processing, such as a file of orders. A **database** is a collection of related data, organized so many programs can share it. A **database management system** (DBMS) is the software that creates and runs databases: it stores the data, answers queries, controls who may see and change it, handles several users at once and recovers after a crash. End-user DBMS products serve one person or a small group, and enterprise DBMS products serve whole organizations. A file by itself does none of those things, which is why a business of Pulse's size usually moves from files to a DBMS.

### What Pulse needs to keep

The case packet and the class model give the list. Members and memberships. Class sessions and the bookings against them, with their status moving through the Booking state machine. Studios and staff. Equipment and maintenance records. Check-ins. A record of cancellations. Also, derived or temporary data: the schedule shown on the app's home screen and the day's queue of check-ins if the Wi-Fi drops. Each of those has a different shape, a different tolerance for being wrong and a different access pattern. That is the reason there is more than one storage format, and the reason this lecture is about choosing among them.

## Files: sequential and random access, and five file types

### Two ways to reach a record

Most programming languages support files directly. A **sequential-access file** is read or written from the front to the back. Records can be of any length, which is convenient, and the file can be unordered (records in arrival order) or ordered (sorted by a key). It is excellent when a job touches every record anyway, such as printing a nightly report, because the program streams through the data once. It is poor for finding one record, because everything before it must be read first. On average, finding a record in an unsorted sequential file means reading half the file.

A **random-access file** lets the program jump straight to a record. The usual trick is a fixed record length. If every booking record takes 64 bytes (an illustrative size), record number 6 starts at byte (6 minus 1) times 64, which is 320, and the program can move there and read exactly one record.

{{svg: w11a-sequential-vs-random.svg | Two rows of booking records. The sequential file has records of different lengths and the program reads five records to reach the sixth. The random-access file has equal records and the program computes the byte offset 320 and reads only the sixth | Sequential access reads everything before the record it wants. Random access computes a position and jumps.}}

In Python the idea looks like this:

```python
RECORD = 64                      # illustrative fixed record length, in bytes
with open("bookings.dat", "rb") as f:
    f.seek((6 - 1) * RECORD)     # jump to booking number 6
    raw = f.read(RECORD)         # read just that record
```

| | Sequential access | Random access |
|---|---|---|
| How records are reached | In order, one after another | Directly, by position or by an index on a key |
| Finding one record | Slow: read everything before it | Fast: jump to it |
| Record length | May vary | Usually fixed, so offsets can be calculated |
| Updating a record in the middle | Rewrite the file or copy it | Overwrite the record in place |
| Best for | Batch jobs, logs, hand-offs between systems | Frequent, unpredictable lookups of single records |

Random access does not forbid reading in order; it adds the option of jumping. A fixed record length also wastes space and resists change: adding a field means rewriting the whole file. When you need to find a record by its key rather than its number, a separate index file maps keys to positions, and that is the first step on the road to a database.

### What files cannot do

Files are simple, fast for the jobs they suit and available in every language. They also leave nearly everything else to your own programs. There is no query language, so every question is code. The same fact tends to be stored in several files (a member's address in the sign-up file and the billing file), and the copies drift apart. There is no built-in locking, so two programs writing at once can corrupt the file. There is no referential integrity and no access control beyond the operating system's file permissions. Pulse's current tools are a taste of this: paper binders and spreadsheets for equipment, and member details typed twice into two systems.

### Five file types

Whatever technology holds them, the data in a business system plays five recurring roles. The names come from file-based systems, but the roles survive when the data moves into a database, where each is a table or a group of tables.

| File type | What it holds | Pulse Fitness example |
|---|---|---|
| **Master** | Core, long-lived business records, updated over time | The members file: one record per member, kept for as long as the person is a customer |
| **Lookup** | Fixed values used for validation and display; rarely changes | The list of class types, the studios, and the seven valid Booking status values |
| **Transaction** | Changes waiting to be applied to a master; may be kept or discarded afterward | The day's sign-ups, plan changes and freezes, applied to the member master overnight |
| **Audit** | A record of changes over time, with who, when and what changed; supports review and recovery | A log of every cancellation: member, booking, time, and which screen the change came from |
| **History** | Past records no longer needed for daily work but kept for later reference | Completed bookings older than a retention period the business chooses (an assumption; the case packet gives none) |

A classic use of two of these together is the batch update. At night, the old master file and the sorted transaction file are read side by side, in order, and a new master is written:

| Old master (member id, plan) | Transaction | New master |
|---|---|---|
| 1001, Basic | none | 1001, Basic |
| 1002, Basic | upgrade to Premium | 1002, Premium |
| 1003, Premium | freeze | 1003, Frozen |

Because both files are read straight through, sequential access is exactly right. This is also where a naming clash lives: a **transaction file** is a list of changes to apply, while a **database transaction** (next section) is a group of operations that succeed or fail together. They share a word, not a meaning.

## Relational databases and transactions

### Tables, keys and referential integrity

A **relational database** is a set of tables. Each table holds rows (records) and columns (attributes). Each table has a **primary key**, a column or columns whose value identifies each row uniquely. A table links to another by storing that table's primary key as a **foreign key**. The DBMS enforces **referential integrity**: a foreign key must match an existing primary key, so a booking cannot refer to a member who does not exist, and a member with bookings cannot be deleted without the bookings being dealt with first.

The access language is the **Structured Query Language** (SQL). It is declarative and set-oriented: you describe the set of rows you want, and the DBMS decides how to find them. One statement can count, group and combine rows from many tables.

```sql
SELECT s.name, COUNT(*) AS filled
FROM bookings b
JOIN class_sessions cs ON cs.session_id = b.session_id
JOIN studios s ON s.studio_id = cs.studio_id
WHERE b.status IN ('Confirmed', 'CheckedIn')
GROUP BY s.name;
```

The figure shows a small slice of PBMS in relational form.

{{svg: w11a-pulse-schema.svg | Four tables: members, bookings, class_sessions and studios, with primary and foreign key columns marked and one-to-many relationships between them, plus a note explaining that bookings is a junction table | A simplified Pulse schema. Bookings is the junction table that links members to class sessions, and it carries columns of its own.}}

Notice the shape of the relationship. One member books many class sessions, and one class session holds many members. A column cannot hold "many", so the link gets a table of its own: a **junction table**. Here it is `bookings`, which also carries its own facts, the status and the creation time. This is exactly the question Assignment 5, Part C, asks you to answer for your own schema.

### Transactions and ACID

Consider cancelling a booking at a full class. Three things must happen: the cancelling member's booking becomes Cancelled, the next member on the waitlist becomes Confirmed, and a notification record is queued. If the server crashes after the first change and before the second, the class has an empty seat and a member waiting for it, and nobody knows. The fix is to treat all the changes as one **transaction**. In Python's `sqlite3` module the `with` block does exactly that: it commits if the block finishes and rolls everything back if an error escapes.

```python
with conn:   # one transaction: commit on success, roll back on any exception
    conn.execute("UPDATE bookings SET status = 'Cancelled' WHERE id = ?", (cancelled_id,))
    conn.execute("UPDATE bookings SET status = 'Confirmed' WHERE id = ?", (promoted_id,))
```

(The column names follow Lab 05, where the key is `id`; the figure uses the longer `booking_id`.) The four ACID properties describe what a transaction-capable database promises:

- **Atomicity**: all the changes happen, or none do. The cancellation and the promotion cannot be split.
- **Consistency**: the database moves from one valid state to another. Constraints such as the allowed status values, a unique email and valid foreign keys hold before and after.
- **Isolation**: transactions running at the same time do not see each other's half-finished work. Two members tapping Book on the last seat at once are handled one after the other, in effect. Exactly how depends on the product and its isolation level; common tools are to lock the class row for the duration of the check-and-insert, or to run the transactions at a strict level so one of them is made to retry.
- **Durability**: once the DBMS reports the transaction as committed, it survives a crash or power cut.

A small practical warning from Lab 05: SQLite parses foreign key declarations but does not enforce them unless each connection runs `PRAGMA foreign_keys = ON`. The lab's data access layer therefore checks the business rule itself, refusing to delete a member who still has bookings, and the write-up asks you to say why that refusal protects Pulse.

### Normalization in brief

A design that stores the same fact in more than one place will eventually disagree with itself. **Normalization** is the discipline of arranging columns so each fact lives once. At the level of Assignment 5, three normal forms matter:

| Normal form | Rule | A draft that breaks it | Fix |
|---|---|---|---|
| First (1NF) | Each cell holds one value; no repeating groups | A member row with a `phones` cell holding two numbers | A separate `member_phones` table, one number per row |
| Second (2NF) | Every non-key column depends on the whole key, not part of it | `bookings(member_id, session_id, member_name, status)` with key (member_id, session_id): `member_name` depends only on `member_id` | Move `member_name` to `members` |
| Third (3NF) | No non-key column depends on another non-key column | `class_sessions(session_id, studio_id, studio_address)`: the address depends on `studio_id`, not the key | Put `studio_address` in `studios` |

Use a table from your own schema for Assignment 5, not these. The skill being tested is spotting which fact is stored more than once, and why.

### Strengths and costs

Relational databases are the most widely used kind for business applications, for good reasons: strong integrity rules, ad hoc queries, ACID transactions, mature tools and a large pool of people who know SQL. The costs are real too. The schema is a deliberate structure, so changes need planned migrations. Very high write rates and deep relationship chains strain a single server. And objects must be translated into rows, which leads to the next section.

## Object-oriented and object-relational databases

### Object-oriented databases

An **object-oriented database management system** (OODBMS) stores objects directly rather than turning them into rows. Every class has an **extent**, the set of all stored instances of that class (the rough equivalent of a table). The system gives each object an **object identifier** (OID) that never changes. Inheritance, references between objects and nested structures are supported natively, so a program can store and later fetch a whole graph of linked objects. Examples include ObjectDB and ObjectStore. Most are tied to a specific programming language, their reporting tools are thin and skilled staff are hard to find. They have been used for complex data such as engineering designs and multimedia, and they remain a niche. For Pulse, whose staff know SQL and whose managers want reports, an OODBMS would be a hard sell.

### Object-relational databases

An **object-relational database management system** (ORDBMS) is a relational DBMS with extensions for richer values: user-defined types, arrays, composite values, in some products table inheritance, and in many, JSON columns. You keep SQL, the authorization model and the concurrency control, and some of the object-shaped data fits inside a column. PostgreSQL is a widely used example. The mismatch with objects is reduced, not removed, because tables are still tables.

### The impedance mismatch

The object model and the table model disagree about several things. Objects have inheritance: Instructor and PersonalTrainer are both StaffMember, and a table has no "is-a". Objects hold references and collections: a Member holds a list of Bookings, while a table holds a foreign key in the other direction. Objects have identity in memory regardless of their values, and rows are identified by key values. Objects hide their state behind operations, while rows are open columns. Navigating from a member to her bookings is a pointer hop in memory and a join in SQL. This friction is called the **impedance mismatch**. It is the price paid for the relational model's strengths, and tools called object-relational mappers reduce the manual work without eliminating the mismatch. How to map the Pulse classes, including the StaffMember hierarchy, to tables is Lecture 11B.

One correction worth making now, because it is a common slip: MongoDB is not an object-oriented database. It is a document store, covered next, whose documents look like JSON.

## NoSQL: key-value, document, graph, time-series and in-memory

### Why NoSQL appeared

NoSQL is read as "not only SQL". These stores were built to cope with very large amounts of data spread over many machines, and with data whose shape does not fit neatly into tables. Typical traits are flexible or absent schemas, scaling out by adding machines, and in many designs a relaxed consistency model. But the traits are not universal, and the labels hide a lot of variety. Some NoSQL products offer SQL-like query languages, and some offer multi-record transactions. The useful way to learn the family is by data model.

### Key-value stores

A **key-value store** holds pairs: a unique key and a value, often opaque to the database. You ask for the value by its key. That is all, and it is the reason it can be extremely fast and spread across many servers. Redis and Amazon DynamoDB are examples. At Pulse, a lookup of member id to a cached profile or a login session is a key-value shape. What you cannot do is ask a question across values, such as every member who joined in March, without your own code.

### Document stores

A **document database** stores self-contained documents, usually JSON-like, in collections. Different documents in the same collection can have different fields, which is why the schema is called flexible. MongoDB and Couchbase are examples. A class session with its bookings nested inside it looks like this:

```json
{
  "_id": "cs-77",
  "studio": { "id": 1, "name": "Riverside" },
  "topic": "Cycling", "capacity": 20, "startsAt": "06:00",
  "bookings": [
    { "memberId": 1204, "name": "Ana Ruiz", "status": "Confirmed" },
    { "memberId": 1377, "name": "Sam Lee", "status": "Waitlisted" }
  ]
}
```

The roster for the class comes back in one read, with no join. The cost is duplication: the studio name and member names are copied into documents, and renaming a studio now means updating every document that carries it. Document stores suit content that is read and written as a unit and whose fields vary, such as the description pages for each class type, where yoga has a props list, cycling has bike setup notes and HIIT has circuits.

### Graph databases

A **graph database** stores nodes (things), edges (relationships) and properties on both. Questions are answered by following edges, and the language is built for that. Neo4j and Amazon Neptune are examples, and Neo4j's query language is Cypher. Pulse does not need one today, and the case packet puts social and rewards features out of scope. As a thought experiment, if marketing wanted to suggest classes based on who attends with whom, the question is a walk through the graph:

```cypher
MATCH (me:Member {id: 1204})-[:ATTENDED]->(:ClassSession)<-[:ATTENDED]-(other:Member)
RETURN other.name, count(*) AS sharedClasses
ORDER BY sharedClasses DESC LIMIT 5;
```

In SQL this is a self-join, and each extra hop means another one. When the relationships are the data, graphs earn their place. When they are not, they do not.

### Time-series databases

A **time-series database** is optimized for timestamped data that arrives continuously and is queried by time range: averages over the last six hours, the maximum today, the trend this month. It compresses data, partitions it by time and expires old data cheaply. InfluxDB is an example, and TimescaleDB is an extension that adds time-series features to PostgreSQL. A volume check shows when this is justified. Pulse's check-ins, at about 180 on a weekday per studio, add up to roughly 1,400 a week per studio and about 5,600 across four, a trivial load for a relational table. Now suppose Pulse put sensors on its machines, a hypothetical future feature (the case packet tracks condition and maintenance history, not live readings). If each of about 35 machines per studio reported every 10 seconds, that is 8,640 readings per machine per day, about 302,000 per studio and about 1.2 million a day across four studios. These are illustrative assumptions, and the contrast is the point: the same word "events" describes loads more than a thousand times apart. Check-ins stay relational. Sensor streams would earn a time-series store.

### In-memory stores and caches

An **in-memory database** keeps its working data in RAM, which is far faster than disk. Redis and Apache Ignite are examples. The most common use is a cache: a fast copy of data that lives permanently somewhere else. The class schedule on the app's home screen is a natural case, because many members read it and it changes only a few times a day. The standard pattern is simple. The app asks the cache; on a miss it reads the relational database, stores the answer in the cache with an expiry time and returns it. Two cautions follow. A cached copy can be stale, so when a class is cancelled or moved the cache entry must be removed or allowed to expire quickly. And a cache is never the place to decide whether a seat is free: that check belongs in the database, inside a transaction. Memory is also volatile, so what must persist is stored elsewhere or the product's persistence option is switched on.

### ACID versus eventual consistency

Many NoSQL and distributed designs keep copies of data on several machines and accept that the copies may disagree for a short time. **Eventual consistency** is the promise that, if updates stop, all copies will converge. In the meantime a read can return an older value. A practical reading of the trade-off, which is often called the CAP trade-off, is that when the network between copies is cut, a system must choose between refusing some requests so that everything stays consistent, or answering from what it has and reconciling later. Neither choice is wrong. A bank transfer and the last seat in a class call for the first. A "how many people liked this" counter calls for the second.

Be careful with slogans here. It is not true that all NoSQL stores lack transactions, or that all relational databases are strictly consistent in every configuration, or that NoSQL is automatically faster. Products blur the lines, and many let you choose consistency per operation. The honest statement is narrower: strict ACID across many records is the relational default and a harder fit for the designs that scale furthest, while eventual consistency buys availability and distance at the price of occasional disagreement that someone must define a rule for.

## Cloud, distributed and fog data

### Cloud databases

A **cloud database** is a database of any format run by an outside provider. In a managed service the provider handles hardware, backups, patching and failover, and the customer pays by usage. The benefits for Pulse are real: there is no database administrator on the staff listed in the case packet, hosting is already a separate operating cost line, and a fifth studio adds load without adding a server room. The trade-offs are an ongoing cost that grows with use, less control over tuning and upgrades, rules about where the data physically sits, and a dependence on the network. The last one matters, because the case packet warns that studio Wi-Fi was not built to carry a business-critical system.

### Distributed databases

A **distributed database** is a collection of logically related databases spread across a network and managed as one. Two techniques do the spreading. **Replication** keeps copies of the same data on several nodes, for availability and faster reads. **Sharding** splits the data by key so each node holds a part, for scale. A distributed system may be homogeneous (the same DBMS everywhere) or heterogeneous (different products working together), and its nodes may be active-active (several accept writes) or active-passive (one takes writes and a standby takes over on failure). Every one of these choices buys something and costs complexity. Active-active needs a rule for conflicting writes. Sharding by studio would work, but about 9,000 members is far too small a load to justify it. Replication for resilience is the sensible subset for Pulse.

### Fog computing

**Fog computing** pushes part of the cloud's work out toward the network edge: small nodes with their own processing and storage sit close to where data is created. Instead of sending every reading or action to a distant data center, a nearby node handles it, filters it and forwards only what the cloud needs. Proximity, decentralization and scalability are its selling points, and sensor networks and Internet of Things (IoT) systems are its home ground. The Pulse picture: each studio has a small node with a local store and a check-in queue.

{{svg: w11a-storage-map.svg | A central cloud holds a relational database, an in-memory cache, a time-series store and an audit log. Below, four studio fog nodes each hold a local store and a check-in queue and sync upward to the cloud when online. A dashed box shows a fifth studio adding one more node | One possible storage map for PBMS. Four stores in the cloud, one fog node per studio, and a planned Northside studio that adds a node rather than a redesign.}}

If the link to the cloud drops, the desk keeps checking in members against its local copy, because a check-in uses a booking that already exists. Walk-ins with no booking are the harder case, since the desk cannot see seats taken elsewhere, so the studio decides what it may sell offline. When the link returns, the queue is sent up.

This design is not free. The local copy must be kept fresh, queued records must be merged, and a conflict rule is needed: what happens if a member cancels online while the desk, offline, checks the same member in? That rule is a business decision for the studio managers, not a technical detail, and an analyst has to ask for it. A simpler alternative for four studios is a check-in app that caches today's bookings and queues check-ins, without a full distributed database. Choose the lightest design that meets the requirement.

## Choosing a storage format

### Six questions

No format is best. Each is good at something and costs something else. Six questions turn that into a decision, asked of each data item rather than of the system as a whole:

| Question | What to look at | Leans toward |
|---|---|---|
| Data shape | Related records with strict rules, nested self-contained records, links between things, or timestamped readings | Relational; document; graph; time-series |
| Consistency needs | Must two actions never conflict, or is a brief disagreement acceptable | ACID relational; or eventual consistency where it is safe |
| Query patterns | Ad hoc questions, lookups by key, traversals, time-range aggregates, or read everything in order | Relational; key-value or in-memory; graph; time-series; sequential file |
| Scale | Volume, write rate, number of locations, growth | A single relational server is enough for most business systems; sharding or time-series only with evidence |
| Skills | Who can build, run, back up and tune it | The product your people already know, or one a vendor runs for you |
| Cost | Licence, hosting, operations, training, and the cost of being wrong | Managed or open-source options; fewer products |

Two further factors often decide the matter. The first is existing systems and data: what format is the data in now, and what do the tools it must integrate with expect? The second is maturity: how long has the technology been proven, and how easy is it to hire for?

### Default to relational, and add stores for named reasons

For most business records, which are related, rule-bound and updated by several people at once, a relational database is the sound default. Every extra store adds something to back up, secure, monitor and learn, and adds a consistency problem between stores. Using several stores, each for what it does best, is called polyglot persistence, and it is how real systems end up. The discipline is that each addition has a named reason: this cache because the home screen is read often and changes rarely, this audit table because disputes need the record. A reason like "it is fashionable" is not one.

{{widget: persistence-chooser | Filter ten persistence formats by the needs of a feature, decide nine Pulse Fitness storage scenarios and give your reasoning, compare the same data as SQL tables and as a JSON-like document, and watch what a lost studio link does under strong and eventual consistency}}

The widget has four parts. In the comparison table, tick the needs of a feature and see which formats remain. In scenario mode, choose a format and the deciding factor, and the tool explains the best answer and credits defensible alternatives. The SQL versus NoSQL tab asks four questions of one class session stored both ways. The consistency tab simulates the Harbor connection problem.

### What the choice means for your own work

Lab 05 uses SQLite, which is a relational engine that runs inside your program and stores a database in a single file, so it is a good fit for a prototype and for learning. Assignment 5, Part C, is the relational design of PBMS. Part B2 asks you to recommend a physical architecture, so the cloud, distributed and fog ideas in this lecture are available for that answer, tied to the case constraints: the 8-month deadline, the one-time budget ceiling, weak studio Wi-Fi and the planned Northside studio.

## Pulse Fitness worked example

**A storage plan for PBMS.** This Pulse Fitness example works as follows. The task: for each kind of data Pulse needs, name a storage format and say why, using the six questions. The case packet supplies the volumes; anything else is labeled as an assumption. Throughout, the upper bound on booking rows comes from the packet: about 160 classes a week across all studios, average capacity 20, so at most 3,200 booking rows a week if every class were full, which is about 166,400 a year. That is a small load for any relational server.

| Data item | Shape and consistency | Format | Reason |
|---|---|---|---|
| Members, memberships, studios, staff | Related records with unique email, tier rules; must not duplicate | Relational (master tables) | Keys and constraints enforce uniqueness and integrity; SQL and skills are common |
| Class sessions and bookings | Linked records; the last seat must go to one member | Relational, in transactions | The capacity check and insert must be atomic and isolated; the Booking state machine's statuses are validated by constraint |
| Equipment and maintenance records | Condition status plus history per machine; edited by coordinators | Relational | Related, edited, reported on; replaces paper |
| Class schedule on the home screen | Read very often, changes a few times a day, can be rebuilt | In-memory cache over the relational database | Read speed; stale data tolerated for a short expiry; the seat count is still checked in the database |
| Cancellation audit trail | Append-only; disputes need it by member and date | Audit table in the relational database (append-only, no update or delete rights) | Durable and searchable; a flat file would be hard to search |
| Status codes, class types, studio list | Small, fixed, read everywhere | Lookup tables | Validation values; loaded into the cache or the app |
| Completed bookings past the retention period | Rarely read, must not be lost | History or archive table or file (retention period is an assumption) | Keeps the working tables small |
| Check-in during a Wi-Fi outage | Writes of a known booking; must not stop the desk | Local store and queue at each studio, synced to the cloud | Availability at the edge; a conflict rule agreed with managers |
| Equipment sensor readings (hypothetical) | About 1.2 million readings a day (illustrative) | Time-series store, only if sensors are ever added | Write rate and time-range queries justify it; not needed today |

**What is deliberately missing.** There is no graph database, because nothing in scope depends on traversing relationships. There is no document store, because there is no data that varies by record; if class-type content pages are added, a JSON column in the relational database would do the job first. There is no object-oriented database, because staff skills and reporting needs point to SQL. Each of those omissions is a decision, written down, with the condition that would reverse it.

**Where the cloud fits.** The relational database and the cache are good candidates for a managed cloud service: no database administrator on staff, hosting counted in the operating cost line, and a new studio adds a node, not a redesign. Each studio's fog node holds only what the desk needs: today's bookings for that studio, member status, and a queue of check-ins.

**The open question to hand back.** The plan raises a policy question that no storage format can answer: if a booking is cancelled online while the desk is offline and has already checked the member in, which action wins? The analyst writes it down, proposes an option for discussion (for example, a check-in at the door wins once class has started), and takes it to the studio managers.

## Common mistakes

- Treating NoSQL as the modern replacement for relational databases. Most Pulse data is related, rule-bound and updated concurrently, which is relational territory. Choose a NoSQL model for a named need, such as time-stamped streams or caching.
- Calling MongoDB an object-oriented database. It is a document store that holds JSON-like documents; object-oriented databases store objects with identity, extents and inheritance, and are tied to a language.
- Deciding on the storage format for the whole system instead of data item by data item. Members, a schedule cache, an audit trail and a sensor stream have different shapes and tolerances.
- Using a cache as the source of truth, or checking seat availability from a cached copy. A cache can be stale or lost; the decision belongs in the database inside a transaction.
- Confusing a transaction file with a database transaction, or assuming the five file types disappear in a database. The roles remain; they become tables.

## Check yourself

{{check
q: A record at the end of a file of 10,000 variable-length booking records must be found by a program that reads them in order. What is the best description of the work involved?
a: One read, because the file system knows where the record is
a: Reading about all of the records before it, because sequential files cannot jump | correct
a: One read, because sequential files keep an index by default
a: No reads, because the record is in memory
why: A sequential-access file is read from the front, so reaching a record near the end means reading everything before it. Random-access files can compute a position when records have a fixed length.
}}

{{check
q: Pulse keeps a log of every cancellation, with who, when and from which screen, which is only ever appended. Which file type is this, and what is its main value?
a: A lookup file, which validates status values
a: A master file, which holds core long-lived records
a: A transaction file, which is deleted after it is applied
a: An audit file, which records changes over time for review and disputes | correct
why: An audit file records changes with who and when. Its value is that the record exists and is searchable when a cancellation is questioned.
}}

{{check
q: Cancelling one booking and promoting the next waitlisted member are two updates. Which ACID property ensures that a crash between them leaves neither change half applied?
a: Atomicity | correct
a: Durability
a: Isolation
a: Referential integrity
why: Atomicity makes the group all or nothing. Durability concerns committed work surviving a crash, isolation concerns concurrent transactions, and referential integrity concerns foreign keys.
}}

{{check
q: A teammate says "we should store the class sessions in MongoDB because it is an object-oriented database." What is the best correction?
a: MongoDB is a relational database with unusually flexible tables
a: MongoDB is a document store with JSON-like documents; object-oriented databases are a different family | correct
a: MongoDB is an object-relational database because it uses SQL
a: MongoDB is a graph database because documents link to each other
why: MongoDB stores JSON-like documents, so it is a document store. Object-oriented databases store objects with identity and inheritance and are usually tied to a programming language.
}}

{{check
q: The Harbor studio loses its link to the cloud. The desk keeps checking in members against a local copy and sends the records later, accepting that a rare conflict may need a business rule. Which design choice is this?
a: Strong consistency, because the cloud is always right
a: Sharding, because the data is split by studio
a: Eventual consistency with a local fog node, trading some agreement for availability | correct
a: An in-memory cache, because the copy is local
why: The desk stays available by accepting work locally and reconciling later, which is eventual consistency. Sharding splits data by key and a cache holds a copy for speed; neither describes accepting writes during an outage.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Pulse is about to open Northside, and the steering group asks your team to propose a storage plan for the data PBMS must keep. You have the case packet, today's six questions and the persistence chooser. Estimates you add must be labeled as assumptions.

**Steps**

1. (0 to 6 minutes) List the data PBMS must persist (at least eight items, using the class model and the case packet). For each, record its shape, whether it needs strict consistency, and the questions people ask of it.
2. (6 to 14 minutes) Use the comparison table in the persistence chooser: tick the needs of three of your items and see which formats remain. Write down the format you choose for each of the eight items, and one sentence of reasoning that names a deciding factor.
3. (14 to 20 minutes) Open scenario mode and work three scenarios, choosing the format and the deciding factor before you read the feedback. Record any scenario where you changed your mind and why.
4. (20 to 26 minutes) Take the Harbor connection scenario. Decide what the desk may do offline and what it may not, and write the conflict rule you would take to the studio managers, with one cost of that rule.
5. (26 to 30 minutes) Choose one store you deliberately did not add, and state the condition that would make you add it.

**Deliverable:** One page per team with a storage table (data item, format, deciding factor, reasoning), the offline rule from step 4 and the omitted store from step 5, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Formats match the data's shape, consistency and query needs; ACID, eventual consistency and file types are used correctly; MongoDB is described as a document store | 10 |
| Pulse Fitness fit | At least eight items come from the case packet and class model, assumptions are labeled, and the offline rule and Northside growth are addressed | 8 |
| Clarity | Each choice has one clear sentence of reasoning, and the omitted store comes with a reversal condition | 7 |

## Summary

Persistence saves object state to storage that survives the program, and the data management layer has three steps: choose the storage format, map the classes to it, and design the data access classes, with the problem domain classes kept independent of the format. Files come in sequential and random-access forms and play five roles: master, lookup, transaction, audit and history. Relational databases add keys, referential integrity, SQL and ACID transactions, which is why they are the default for related, rule-bound business records. Object-oriented databases store objects directly and object-relational ones extend tables, while the impedance mismatch explains why storing objects in tables takes work. NoSQL is a family of data models, not one thing: key-value, document (MongoDB is one), graph, time-series and in-memory, with eventual consistency as a common trade. Cloud, distributed and fog deployments decide where data lives, and a fog node at each studio lets check-in continue when the link drops. A choice is made per data item with six questions, defaulting to relational and adding stores only for named reasons.

## What's next

Lecture 11B continues with the data access layer: separation of concerns, mapping problem domain classes to a data model, entity models and data transfer objects, object-relational mapping versus plain SQL, connection management, and how create, read, update and delete map to SQL. That is steps two and three of data management layer design, and it is the direct preparation for Lab 05, which is assigned this week and whose due date is on the week overview. Assignment 5, Architecture and Data Design, is also assigned this week; start with Part C, because the schema and normalization questions follow directly from today and from your Assignment 4 class diagram.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 9: data management layer design, object persistence formats, file types, relational, object-relational, object-oriented and NoSQL storage, and the three-step design process.
- Pulse Fitness Case Packet v1.0, Lab 05 (CRUD and DAL prototype with SQLite) and Assignment 5: the volumes, constraints, the `members` and `bookings` tables and the data design questions used in this lecture.
- SQLite documentation on foreign key support: why foreign key enforcement must be switched on for each connection.
- Kleppmann, *Designing Data-Intensive Applications* (2017): replication, partitioning, transactions and consistency models in depth, for readers who want more than the introductory treatment here.
- Bonomi, Milito, Zhu and Addepalli (2012), "Fog computing and its role in the Internet of Things": an early statement of the fog computing idea.
