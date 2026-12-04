---
week: 11
lecture: b
title: Data access layer: separation of concerns, mapping, ORM and CRUD
status: deck-based
minutes: 60
objectives: CO-9, CO-8, CO-5
---

## Overview

Last lecture you chose how the Pulse Booking and Membership System (PBMS) stores its data. This lecture covers the other two steps of the data management layer: mapping the problem domain classes onto that storage, and designing the data access classes that do the reading and writing. The organizing idea is separation of concerns: the business rules of Pulse should not know whether a booking lives in a SQLite file, a cloud database or a spreadsheet. We define the data access layer (DAL) and its five jobs, then separate entities, which carry business meaning, from data transfer objects (DTOs), which carry data across a boundary. Next we compare writing Structured Query Language (SQL) by hand with using an object-relational mapper (ORM), and we turn the Pulse class diagram into tables, including one-to-many links, junction tables, generalization and cascading deletes. We finish with connection management, transactions, and the four create, read, update and delete (CRUD) operations as SQL, including the parameterized query that prevents SQL injection. Everything here feeds Lab 05, where you build a small DAL over SQLite, and Part C of Assignment 5, where you derive a schema from your own class diagram.

## Why it matters

Storage is the part of a system that outlives everything else. Screens get redesigned, frameworks get replaced, but the members, bookings and history stay, so the way code reaches them decides how painful every later change is. An analyst who understands the DAL can say where a rule belongs (in the domain or at the storage boundary), can read a class diagram and predict the tables and foreign keys it needs, and can spot the two failures that cause most real damage: SQL assembled from user input, and a unit of work that stops halfway. At Pulse the stakes are concrete. The case packet requires that the data model add a fifth studio, Northside, without a redesign and that no active booking be lost during conversion, and its booking complaints include classes that silently overfill. Each of those lands on the DAL.

## Learning objectives

- Explain separation of concerns and list the five responsibilities of a data access layer, using Pulse Fitness examples of what belongs in the domain and what belongs at the storage boundary. (CO-9)
- Distinguish an entity, a data transfer object and a table row, and design a persistence class for a problem domain class. (CO-9)
- Derive tables from a class diagram: classes, attributes, one-to-many foreign keys, junction tables, the three generalization strategies, and cascade or restrict rules for composition and aggregation. (CO-5)
- Compare plain SQL with an ORM for a given team and feature, naming the impedance mismatch and the N+1 query problem. (CO-9)
- Translate CRUD operations into parameterized SQL, explain how injection works, and place connection and transaction handling in the right layer. (CO-8)

## Key terms

- **Separation of concerns**: Dividing a program so that each part deals with one concern and has one main reason to change, such as business rules in one place and storage mechanics in another.
- **Data access layer (DAL)**: The part of the system that connects to storage, builds and runs commands, maps stored data to application objects and back, handles data errors and supports transactions.
- **Data access and manipulation (DAM) class**: A class in the data management layer that moves the objects of one problem domain class between memory and storage.
- **Entity**: An object that has an identity and a lifecycle in the business domain and is saved and reloaded, such as one Booking with its own id and status.
- **Data transfer object (DTO)**: A plain object that carries data across a boundary, shaped for its consumer and holding no business behavior.
- **Object-relational mapping (ORM)**: Software that maps classes to tables and generates the SQL to save and load objects, so code works with objects instead of statements.
- **Impedance mismatch**: The friction between the object model (inheritance, references, behavior) and the table model (rows, keys, joins) when objects are stored in a relational database.
- **Connection pool**: A set of open database connections that code borrows and returns, so each request avoids the cost of opening a new one.
- **Transaction**: A group of database operations treated as one all-or-nothing unit of work.
- **CRUD**: The four basic data operations, create, read, update and delete, which map to the SQL statements INSERT, SELECT, UPDATE and DELETE.
- **Parameterized query**: A SQL statement written with placeholders, with the values sent separately so the database never parses them as SQL.
- **SQL injection**: An attack or accident in which user-supplied text is parsed as part of a SQL statement and changes what the statement does.

## Separation of concerns and the data access layer

### One reason to change

A good module has one main reason to change. The rule that a Basic member may book only off-peak classes is a business concern: it changes when Pulse changes its pricing. The fact that bookings are stored in a table named `bookings` is a storage concern: it changes when Pulse changes its database or adds a studio. If the same method contains both, a change to either forces someone to read and retest both. Separation of concerns is the habit of putting each concern in its own place so that changing one does not disturb the other.

The Week 8 layered design already drew the line. The problem domain layer holds the classes that model Pulse: Member, Booking, ClassSession and the rest. The data management layer holds what is needed to keep them. The domain should be able to say "save this booking" and "find this member" without a single word of SQL. When that holds, the storage can change from a file to a database, or from one product to another, and the domain classes and their tests do not move.

### The five jobs of a data access layer

The **data access layer** is the code in the data management layer that stands between the domain and the storage. It has five responsibilities.

| Job | What it means | Pulse Fitness example |
|---|---|---|
| Connect and manage connections | Open, reuse and close the link to the storage system | Borrow a connection from a pool for each check-in request and give it back |
| Build and run commands | Generate SQL or another storage command and execute it | `SELECT` the bookings for member 12, ordered by id |
| Map data to objects and back | Turn rows into objects on the way in and objects into column values on the way out | Build a Booking object from a bookings row; write a Booking's status into the status column |
| Handle errors and exceptions | Catch low-level failures and report them in terms the rest of the program understands | Turn a duplicate-email database error into "that email is already registered" |
| Support transactions | Group several operations so they all succeed or all fail | Cancel a booking and promote the next waitlisted member as one unit |

Notice what is absent: nothing in the list decides whether a Premium member may book a Tuesday class. The DAL moves data faithfully; the domain decides what the data means.

{{svg: w11b-request-flow.svg | A request travels from the screen to the domain layer to the data access layer to the database with a request data transfer object, a Booking entity and SQL with parameters, and the answer returns as rows, an entity and a summary data transfer object. Below are the five jobs of the data access layer and a BookingStore interface owned by the domain and implemented by BookingDal | One booking request through the layers. The request moves right in a different form at each boundary and the answer moves back. The domain owns the BookingStore interface, so the source-code dependency points at the domain even though the call goes toward the database.}}

### Which rules live where

Not every rule belongs in the domain. Separate two kinds. A **business policy rule** says what Pulse wants: a booking is Confirmed when seats remain and Waitlisted when the class is full; Elite members get priority on the waitlist. Those belong in the domain, where they can be read, tested and changed without touching storage. A **data integrity rule** says what stored data must always satisfy: a booking must point at a member who exists, an email must be unique, a status must be one of the seven Booking states. Those belong at the storage boundary, in the schema and in the DAL, because every caller, including tomorrow's report script, must obey them.

Lab 05 sits on the line. Its README says the DAL enforces rules the schema cannot, such as refusing to delete a member who still has bookings. The lab is small enough to have no separate domain layer, so its DAL plays both roles. In a larger system the domain's membership logic would decide whether a member may be removed, and the DAL would still refuse any delete that leaves bookings pointing at nothing. When you are unsure which side a rule is on, ask whether it would still be true if Pulse changed its pricing tomorrow. If yes, it is integrity. If no, it is policy.

## Entity models, DTOs and persistence classes

### One persistence class per problem domain class

The mapping step has a simple starting rule: each concrete problem domain class gets a corresponding persistence class, called a data access and manipulation (DAM) class, that moves its objects between memory and storage. Booking gets `BookingDal`, Member gets `MemberDal`, and so on. The domain class knows its attributes and its behavior (`confirm()`, `cancel()`). The DAM class knows how to find one, save one and list some. Because the domain class never mentions the storage, it can be reused with a different DAM class, and because the DAM class talks only to the storage and the domain object's public face, it is replaceable too.

A sketch shows the shape. It is illustrative, not the lab's required signature.

```python
# Illustrative sketch: the face a domain service sees. No SQL appears here.
class BookingStore:                      # the domain owns this interface
    def get(self, booking_id): ...       # returns a Booking or None
    def add(self, booking): ...          # saves a new Booking, returns its id
    def list_for_member(self, member_id): ...
    def save_status(self, booking_id, status): ...
```

`BookingDal` implements these methods with SQL. A `FakeBookingStore` that keeps bookings in a list implements them with no database at all, which is how domain rules get unit-tested in milliseconds. That second implementation exists only because the first one was kept behind an interface.

### Entities

An **entity** is an object with an identity that persists through changes. Booking number 4172 is still booking 4172 after its status moves from Requested to Confirmed to Completed. Two Booking objects with the same id describe the same booking, whatever their other values. Entities are what the domain reasons about, and they carry behavior: the Booking entity is where the rule "Requested becomes Confirmed or Waitlisted on `capacityChecked`" lives. The set of entity classes, with their relationships, is the **entity model**. For Pulse it is the problem domain part of the class diagram you built for Assignment 4.

The identity is what the primary key stores. This is the first place the object world and the table world meet: an object's identity is its place in memory, a row's identity is its key value, and the mapping has to carry the key in both directions.

### Data transfer objects

A **data transfer object** (DTO) is a plain bundle of data created to cross a boundary. It has fields and no business behavior. DTOs exist for four reasons.

1. **The consumer's view is not the entity's shape.** The "My bookings" screen needs the class title, studio name, start time and status. Those live in three tables and in three entities. A `BookingSummaryDto` flattens them into exactly what the screen needs.
2. **Entities hold more than the outside should see.** A class roster for an instructor should show first names and check-in status, not every member's email. A DTO carries only what is allowed to leave.
3. **A DTO is a stable contract.** If a column is renamed, the DAL and the mapper change and the screen does not.
4. **Fewer, fatter requests are cheaper.** One DTO assembled with one query beats a screen that walks entity relationships and triggers a query at each step.

Requests flow the other way too. A `BookingRequest` DTO holding a member id and a session id arrives from the screen, the domain validates it, and the domain builds or loads an entity from it. Never let raw request data write straight to a table.

```python
# Illustrative sketch: a DTO is data only.
from dataclasses import dataclass

@dataclass
class BookingSummaryDto:
    booking_id: int
    class_title: str
    studio_name: str
    starts_at: str      # ISO date and time text
    status: str         # one of the seven Booking states
```

The table below keeps the three things apart. Mixing them up is the most common source of muddled layers.

| | Entity | DTO | Table row |
|---|---|---|---|
| Lives in | The domain layer | Boundaries (screen, interface, report) | The database |
| Has behavior | Yes (`confirm()`, `cancel()`) | No | No |
| Shaped by | The business model | What the consumer needs | The schema and normalization |
| Pulse example | Booking with status rules | BookingSummaryDto for the app screen | One row of `bookings` |

## SQL, ORM and the impedance mismatch

### Three ways to write the DAL

**Plain SQL through a driver.** Your code holds the SQL text, sends it through the database driver (in Python, `sqlite3`), and builds objects from the returned rows by hand. You see every statement, you control every join, and you write a lot of repetitive code. Lab 05 uses this approach on purpose, because you learn what the layer does by doing it.

**A query builder or light mapper.** A small library helps assemble statements and map rows to objects but leaves the design to you. It reduces boilerplate and keeps SQL visible.

**A full ORM.** An **object-relational mapper** lets you declare once how classes map to tables, then generates the SQL for you. Well-known ones are Hibernate and the Java Persistence API (JPA) for Java, SQLAlchemy and Django's ORM for Python, and Entity Framework for .NET. A typical ORM generates statements, tracks which loaded objects changed and writes only those at commit time, keeps one object per row per session, loads related objects on demand (lazy loading), and often has companion tools for schema migrations.

| Question | Plain SQL | ORM |
|---|---|---|
| How much code for routine create, read, update, delete | A lot, mostly repetitive | Little |
| Visibility of what runs | Complete | Hidden unless you log the generated SQL |
| Learning curve | SQL and the driver | SQL plus the ORM's rules and vocabulary |
| Switching database products | Rewrite dialect-specific SQL | Often a configuration change, within limits |
| Reports and bulk updates across many rows | Natural | Awkward; most ORMs offer an escape to raw SQL |
| Risk of unexpected query volume | Low, you wrote each one | Real (see N+1 below) |
| Injection safety | Only if you use placeholders | Safe by default for ordinary calls |

Neither wins in general. A reasonable plan for a system like PBMS, if Pulse builds rather than buys, is an ORM for the routine entity work and hand-written SQL for the utilization reports that join and aggregate across studios. If the build-or-buy decision from Week 8 goes to a packaged product, the vendor has already made this choice, and your job becomes understanding it well enough to ask the right questions.

### The impedance mismatch, in detail

Lecture 11A named the impedance mismatch. Mapping is where you pay it. The two models differ in six ways that matter in practice.

- **Identity.** Objects are identified by memory location, rows by key values. The mapper must connect them and avoid loading the same row into two objects that then disagree.
- **Inheritance.** Objects have it and tables do not. `Instructor` and `PersonalTrainer` are kinds of `StaffMember`; a table has no is-a. There are three standard workarounds, covered below.
- **Associations.** An object holds a collection of references (a Member holds its Bookings); a table holds a foreign key on the other side. Navigating one way is a pointer hop in memory and a join in SQL.
- **Granularity.** One object may span several rows or tables, and several small objects (a Money value, an address) may fit in two columns of one row.
- **Behavior and encapsulation.** Objects hide state behind operations; rows are open columns. Operations like `confirm()` do not map to any column.
- **Types.** A programming language's `Decimal`, `DateTime` and enumerations meet the database's own types and constraints, and the two do not match one for one.

### The N+1 query problem

An ORM that loads related objects lazily can turn a small piece of code into a flood of queries. Suppose a screen lists the 20 bookings for a class and prints each member's name. The code asks for the bookings (one query), then for each booking touches `booking.member.name`, and each touch loads that member separately (twenty more queries). That is 1 + 20 = 21 round trips to the database for what one join could return.

```sql
-- Illustrative: one query returns the roster with names.
SELECT b.id, b.status, m.name
FROM bookings b
JOIN members m ON m.id = b.member_id
WHERE b.session_id = ?
ORDER BY b.id;
```

The pattern scales with the page. A schedule showing the roughly 40 weekly classes of one studio, with an instructor name on each, is 1 + 40 queries if loaded lazily. Fixes are to tell the ORM to load the related rows in the same query (eager loading or a join), or to bypass it for that read with a hand-written query that returns a DTO. The lesson is not "ORMs are bad". It is that an abstraction which hides SQL does not remove the cost of SQL, so someone must still look at what runs.

## From class diagram to tables

{{svg: w11b-class-to-tables.svg | Three UML classes, Member, Booking and ClassSession, with one-to-zero-or-many associations, mapped by dashed arrows to three tables, members, bookings and class_sessions. The bookings table holds the foreign keys member_id and session_id and a status check constraint. A note says operations do not map to columns | The Pulse class model mapped to tables. The foreign key sits on the many side. Behavior stays in the class.}}

### The mapping rules

Use these rules in order and you can derive a schema from almost any class diagram. Applying them is the substance of Assignment 5, Part C.

| Class diagram element | Becomes | Notes and Pulse example |
|---|---|---|
| Concrete class | A table | Member becomes `members`. Table names are usually plural and lowercase |
| Attribute | A column with a database type | `email : String` becomes `email TEXT NOT NULL UNIQUE`. Pick a type for every column |
| Identity | A primary key | Often a generated integer `id`; a natural key such as email can change, so it is a poor choice |
| One-to-many association | A foreign key on the many side | Booking holds `member_id`, because one member has many bookings |
| Many-to-many association | A junction table | Resolves two foreign keys into a table of its own; may carry its own columns |
| One-to-one association | A foreign key with a UNIQUE constraint, or merge the tables | Rare; ask whether the two classes are really one |
| Multivalued attribute | A separate table keyed back to the owner | A member with several phone numbers needs a `member_phones` table (first normal form) |
| Derived attribute | Usually no column | A class session's current booking count can be computed with `COUNT`; store it only with a plan to keep it correct |
| Operation | Nothing | Behavior stays in the domain class |
| State or enumeration | A CHECK constraint or a lookup table | The seven Booking states |

### Foreign keys go on the many side

Read each association from the "one" end. `Member "1" to "0..*" Booking` says one member has zero or more bookings, and each booking has exactly one member. A column can hold one value, so the booking row holds `member_id`; the member row cannot hold "all my bookings". The multiplicity at the "one" end also sets nullability: because every booking has exactly one member, `member_id` is `NOT NULL`. A `0..1` end would give a nullable column.

The usual mistake is putting the key on the wrong side, such as a `booking_ids` column on `members` holding a list. That breaks first normal form (a cell must hold one value) and makes the database unable to enforce anything about it.

### Junction tables and the Booking class

One member books many class sessions, and one class session holds many members: a many-to-many relationship. A foreign key on either side cannot express it, so the link gets its own table. In the Pulse model the work is already done, because the analysis gave the link a name and made it a class. Booking is a full class with a status and a state machine, sitting between Member and ClassSession with a one-to-many on each side. Its table, `bookings`, is therefore the junction table: two foreign keys plus the columns that belong to the link itself.

When you derive your own schema, test every association for a `*` or `0..*` at both ends. If you find one with no class between, you need a junction table, with a primary key that is either the pair of foreign keys or a generated id.

A design decision hides in the Booking table. The Booking state machine lets a member cancel and book the same class again. If you declare `UNIQUE (member_id, session_id)`, the second booking fails. Either the rule you want is "at most one active booking per member per session", which some databases can enforce with a partial unique index and others cannot, or the rule is enforced in the domain. State your choice.

### The status column

The seven Booking states are a closed list, so they should be enforced, and there are two standard ways. A `CHECK (status IN (...))` constraint is short and keeps the list in the table definition. A lookup table `booking_statuses` plus a foreign key keeps the list as data, which suits lists that grow. Lecture 11A listed lookup files as one of the five file roles, and this is where one appears. Lab 05's given schema does not include a CHECK; the starter's `ALLOWED_STATUSES` set and the `ValueError` in your functions are the check. Either layer can hold the rule, and holding it in both is a good safeguard. Read the lab README before changing the given schema.

```sql
-- Illustrative full-design table. Lab 05's given schema is simpler.
CREATE TABLE bookings (
    id          INTEGER PRIMARY KEY,
    member_id   INTEGER NOT NULL REFERENCES members(id),
    session_id  INTEGER NOT NULL REFERENCES class_sessions(id),
    status      TEXT NOT NULL CHECK (status IN
                ('Requested','Confirmed','Waitlisted','CheckedIn',
                 'Completed','Cancelled','NoShow')),
    created_at  TEXT NOT NULL
);
```

### Three ways to store a generalization

Instructor and PersonalTrainer generalize StaffMember. The relational model offers three mappings. The names below follow Martin Fowler's catalog; your textbook or ORM may use others, such as one table per hierarchy, joined tables and one table per concrete class, so check the vocabulary you are given.

{{svg: w11b-generalization.svg | The StaffMember generalization with Instructor and PersonalTrainer, and three table layouts: a single staff_members table with a role column and nullable columns, a staff_members table plus instructors and personal_trainers tables keyed by staff_id, and separate instructors and personal_trainers tables that each repeat the shared columns | Single-table, class-table and concrete-table mappings of the same hierarchy, with the main plus and minus of each.}}

| Strategy | What it is | Choose it when | Watch for |
|---|---|---|---|
| Single-table | One table for the whole hierarchy, with a discriminator column such as `role` and nullable columns for subclass attributes | Few subclasses, few extra attributes, and you often query across all of them | NULLs everywhere; a database rule cannot easily say "certifications is required for instructors only" |
| Class-table | A table for the superclass and one for each subclass, each subclass table keyed by a foreign key to the superclass | Subclasses differ a lot and you want clean constraints | A join to assemble one object, and an insert that writes two tables (use a transaction) |
| Concrete-table | One table per concrete class, each repeating the inherited columns, and no table for the superclass | The superclass is abstract and you rarely query across subclasses | Repeated columns, a `UNION` to list everyone, and no single table for other tables to reference |

For Pulse's staff, single-table is a defensible choice: two subclasses with one extra attribute each, and frequent queries across all staff. It has a cost the diagram makes visible. `class_sessions.instructor_id` must refer to someone who is an instructor, and a plain foreign key to `staff_members` cannot say so; the DAL or a constraint has to. A class-table mapping makes that foreign key precise. Assignment 5 asks you to state the generalization mapping you used, so choose and justify, do not drift into one.

### Composition, aggregation and cascade

Composition and aggregation tell you what to do when a row is deleted. In **composition** the part cannot outlive the whole, so a database can safely cascade: delete the whole and its parts go too (`ON DELETE CASCADE`). In **aggregation** the parts can exist independently, so a delete of the whole should be refused or should detach the parts (`RESTRICT` or `SET NULL`).

The canonical Pulse model has no composition. Studio to Equipment is aggregation, so removing a studio must not silently delete its equipment records. Equipment to MaintenanceRecord is a plain association, and maintenance records are append-only history, so they should never disappear with their equipment: a retired machine gets a status, not a delete. To see cascade used correctly, imagine a `NotificationPreference` class owned by one Member (a class some teams discover in Assignment 4; it is not in the canonical model). Its rows have no meaning without their member, so cascade fits.

Cascade is dangerous when the child rows are history. Lab 05's write-up asks why `delete_member` refuses a member with bookings rather than cascading. Think about the file roles from Lecture 11A, audit and history, and about what Pulse could no longer answer if the rows vanished. Most real systems avoid hard deletes of people altogether and record a status instead, such as a membership that moves to Cancelled.

### The same model at three levels of detail

Keep three views of the same fact distinct, because Lab 05 and Assignment 5 sit at different levels.

| Class attribute (Assignment 4) | Full-design column | Lab 05 column |
|---|---|---|
| `Member.memberId : String` | `members.id`, a generated integer key | `members.id` |
| `Member.name`, `Member.email` | `members.name`, `members.email UNIQUE` | the same |
| `Member.joinDate : Date` | `members.joined_on` | not stored |
| `Booking.bookingId`, `Booking.status` | `bookings.id`, `bookings.status` with a CHECK | `bookings.id`, `bookings.status` (checked by the DAL) |
| Association to ClassSession | `bookings.session_id`, a foreign key | `bookings.class_session`, plain text |
| `Booking.createdAt : DateTime` | `bookings.created_at` | not stored |

Lecture 11A's schema figure named keys `member_id` and `booking_id`; the lab and Assignment 5 use plain `id` for primary keys and `member_id` for foreign keys. Both are conventions. Pick one and use it everywhere in your own schema.

## Connection management and transactions

### Connections are scarce

Opening a connection is not free. It involves a network round trip, authentication and memory on the database server, and a server accepts only a limited number at once. A DAL that opens a new connection for every statement wastes time, and one that never closes them eventually exhausts the supply and locks every user out.

Two practices handle this. **Open late, close early** means you acquire a connection at the last moment before you need it and release it as soon as the work is done, so that it is never held while the program waits for something slow such as a member deciding whether to pay. A **connection pool** keeps a set of open connections that code borrows and returns, so "open" and "close" become cheap borrow and return operations and the total stays under a limit. The pool size is a tuning decision, and a small pool shared well beats a large pool of idle sessions. The classic failure is a leak: a code path, often an error path, that borrows a connection and never returns it. Use the language's construct that guarantees release (`with` in Python, `try ... finally`, `using` in .NET).

```python
# Illustrative sketch. Lab 05 passes the connection in; a service would borrow it.
def get_member(conn, member_id):
    row = conn.execute(
        "SELECT id, name, email FROM members WHERE id = ?", (member_id,)
    ).fetchone()
    return dict(row) if row else None
```

### Transactions as the unit of work

Cancelling a booking and promoting the next waitlisted member are two writes. If the server stops between them, a seat is empty and a waiting member never hears. A **transaction** wraps both so that either both persist (commit) or neither does (rollback). This is the atomicity of the ACID properties from Lecture 11A, and the DAL is where your code asks for it.

```python
# Illustrative sketch of one unit of work with Python's sqlite3.
def cancel_and_promote(conn, booking_id, waiting_booking_id):
    with conn:  # commits if the block succeeds, rolls back if it raises
        conn.execute("UPDATE bookings SET status = ? WHERE id = ?",
                     ("Cancelled", booking_id))
        conn.execute("UPDATE bookings SET status = ? WHERE id = ?",
                     ("Confirmed", waiting_booking_id))
```

In Python's `sqlite3`, using the connection as a context manager commits or rolls back but does not close it. The important design question is who owns the transaction boundary. A single DAL method such as `update_booking_status` is one statement, so it can commit by itself, and Lab 05 requires each write function to commit before it returns. A use case that spans several DAL calls, like "cancel and promote", needs one boundary around all of them, and that boundary belongs to the service that knows the use case, not to any one DAL method. Part of designing a DAL is deciding whether its methods commit or take part in a transaction someone else owns.

Isolation matters too. Two members reading "one seat left" at the same moment must not both get it. The check and the insert have to sit inside one transaction, and how the database keeps the second request out depends on the product and its isolation settings, so read your database's documentation for that guarantee instead of assuming it.

### Errors and exceptions

Databases fail in specific ways: a unique constraint is violated, a foreign key points nowhere, a connection drops, a lock times out. The DAL should translate those into meaning the layers above can use. In Lab 05 a `sqlite3.IntegrityError` from the UNIQUE constraint on email becomes a `ValueError` with a clear message. Four habits keep this healthy.

- **Roll back on any failure** so a half-finished unit of work never commits.
- **Let the constraint decide.** Checking "does this email exist?" and then inserting leaves a gap in which another request can insert the same email. Insert and catch the constraint error, which is what the lab asks for.
- **Do not leak internals.** The member sees "that email is already registered", not a table name or SQL text. Log the detail where staff can read it.
- **Retry only what is safe to retry**, such as a read that hit a transient connection error, never a blind repeat of a write that may have succeeded.

One SQLite detail catches students out: foreign key enforcement is off by default and has to be switched on for each connection with `PRAGMA foreign_keys = ON`. Without it a booking can point at a member who does not exist. Lab 05 has you check for bookings in code, which works either way, but know why the database alone may not protect you.

## CRUD, SQL and injection

### CRUD as SQL

Every persistent operation is one of four kinds, and each has a SQL statement.

| Operation | SQL | Lab 05 function | Pulse Fitness example |
|---|---|---|---|
| Create | `INSERT` | `create_member`, `create_booking` | Add a booking row for a member and session |
| Read | `SELECT` | `get_member`, `list_bookings_for_member`, `count_bookings_by_status` | List a member's bookings, or count bookings by status |
| Update | `UPDATE` | `update_member_email`, `update_booking_status` | Move a booking from Confirmed to CheckedIn |
| Delete | `DELETE` | `delete_member` | Remove a member row that has no bookings |

```sql
-- Illustrative statements; each ? is a placeholder bound at run time.
INSERT INTO bookings (member_id, class_session, status) VALUES (?, ?, ?);
SELECT id, member_id, class_session, status
  FROM bookings WHERE member_id = ? ORDER BY id;
UPDATE bookings SET status = ? WHERE id = ?;
DELETE FROM members WHERE id = ?;
SELECT status, COUNT(*) FROM bookings GROUP BY status;
```

Four details turn these into working DAL code.

1. **Create returns the new key.** The database generates the id, so the function reads it back (`cursor.lastrowid` in `sqlite3`) and returns it.
2. **Read has two kinds of empty.** Looking up one member by id and finding nothing means `None`. Listing the bookings of a member with none means an empty list. Decide which each function returns, as the lab's docstrings do.
3. **Update and delete need a WHERE clause and a row count.** `UPDATE bookings SET status = 'Cancelled'` with no WHERE cancels every booking at all four studios. After running a targeted update, check how many rows changed; zero means the target did not exist, and the function should say so.
4. **Delete does not always mean `DELETE`.** When a member cancels a booking, the business meaning is "Cancelled", and the Booking state machine says so. The correct SQL is an `UPDATE` of the status, which keeps the history that Pulse needs for no-show and billing questions. Real `DELETE` statements are for rows that should genuinely cease to exist.

### Parameterized queries and SQL injection

The most important safety rule in the lecture is this. Never build SQL by pasting values into a string. Build it with placeholders.

```python
# UNSAFE (illustrative): the typed text becomes part of the SQL.
sql = f"SELECT id, name, email FROM members WHERE email = '{email}'"
conn.execute(sql)

# SAFE (illustrative): the statement and the value travel separately.
conn.execute("SELECT id, name, email FROM members WHERE email = ?", (email,))
```

Suppose the typed email is `x' OR '1'='1`. The unsafe version produces a statement whose WHERE clause is true for every row, so it returns every member, which at Pulse means roughly 9,000 names and emails. That is **SQL injection**: the database cannot tell which part of the string was the programmer's SQL and which part was somebody's text. A comment marker (`--`) can cut off the rest of a statement, and an attacker can supply a condition that replaces your WHERE clause. Many database drivers refuse to run a second statement in the same call, so the famous "drop the table" trick often fails, but you should not rely on that, because reading data and changing the wrong rows are damaging enough.

A parameterized query defeats the attack structurally. The database parses the statement first, with the placeholders in it, and so fixes its shape. The values arrive afterwards as data and can never be reinterpreted as SQL, so `x' OR '1'='1` is just a strange email that matches nothing.

Three more points complete the picture. Placeholders stand for values, not for table or column names, so if a name must vary (a sort column), choose it from a fixed allow-list in code. The same quote that breaks an attack also breaks honest input: a member named O'Neil crashes the unsafe version, so the unsafe version is a correctness bug before it is a security hole. And an ORM binds parameters for ordinary calls, but most ORMs also offer a raw-SQL escape that is just as vulnerable if you paste strings into it. Defense in depth adds validation in the domain (a member id must be a whole number) and a database account that has no right to drop tables. In Lab 05 the grading rubric deducts points for building SQL with an f-string, even if all the tests pass.

{{widget: crud-sql | Pick Create, Read, Update or Delete and a typed value, then watch a request travel from the screen through the domain and the data access layer to a simulated database; switch between safe placeholders and an unsafe joined string, and try the apostrophe and attack examples to see the SQL that results}}

The widget has two jobs. First, it translates each CRUD operation into the SQL the DAL would send, with the values shown as placeholders in safe mode or pasted into the string in unsafe mode. Second, it animates the request across the four stations, stopping early where a layer rejects it. Try the same attack text in both modes for every operation, then use the "Apostrophe" example to see a legitimate value break the unsafe version. The database is a small simulation that applies a few rules, not a real SQL engine.

### Where CRUD lives

CRUD methods live in the data access layer, with one clear job each: `create_member` runs one INSERT, `get_member` one SELECT. The service layer sits above and holds use cases, which are not CRUD. "Book a class" is not a create: it reads the member and the session, counts the seats taken, applies the tier and capacity rules, inserts the booking in the right state and perhaps writes an audit row. The service orchestrates several CRUD calls inside one transaction and applies the policy. The screen talks to the service, never directly to the DAL, so no screen can skip a rule. In a small application the service layer can be thin, but the separation is what lets you test the rules without a database and replace the database without touching the rules.

## Pulse Fitness worked example

**Book a class, end to end.** This Pulse Fitness example follows one request through every layer and then derives the tables behind it. Priya, member 2 (identifiers here are illustrative), taps Book on Tuesday 6 pm Cycling at Uptown. The case packet gives an average class capacity of 20; assume this session has 19 seats taken. Her membership tier allows the class.

| Step | Layer | What happens |
|---|---|---|
| 1 | Screen | Builds a `BookingRequest` DTO with member id 2 and session id 41 and sends it to the service |
| 2 | Domain (service) | `BookingService.book_class` starts one unit of work and validates that both ids are whole numbers |
| 3 | DAL, read | `SELECT id, name, email FROM members WHERE id = ?` returns a Member entity, and a similar read returns the ClassSession |
| 4 | DAL, read | `SELECT COUNT(*) FROM bookings WHERE session_id = ? AND status IN ('Confirmed','CheckedIn')` returns 19 (which statuses hold a seat is a domain rule) |
| 5 | Domain | Checks the tier rule, then compares 19 with capacity 20: seats are available, so the Booking state machine moves Requested to Confirmed on `capacityChecked` |
| 6 | DAL, write | `INSERT INTO bookings (member_id, session_id, status, created_at) VALUES (?, ?, ?, ?)` with the values bound, returning the new id |
| 7 | Service | Commits the unit of work |
| 8 | Domain and screen | Builds a `BookingSummaryDto` (title, studio, start time, status Confirmed) and returns it |

If the count in step 4 had been 20, step 5 would choose Waitlisted instead and step 6 would store that status; nothing else in the flow changes. If two members arrive at 19 together, steps 4 to 7 must run as one isolated transaction so that only one of them is told Confirmed. If the server crashes after step 6 but before step 7, the rollback leaves no half-booking behind.

**The tables behind the booking path.** Applying the mapping rules to the classes this flow touches gives the following. The remaining classes (Membership, Equipment, MaintenanceRecord and PersonalTrainingSession) follow the same rules, and deriving them is your Assignment 5 work.

| Class | Table | Keys | Decisions |
|---|---|---|---|
| Member | `members` | PK `id` | `email` UNIQUE, so a duplicate registration is refused by the database |
| Studio | `studios` | PK `id` | Adding Northside is a new row, not a schema change |
| ClassSession | `class_sessions` | PK `id`; FK `studio_id` to `studios`; FK `instructor_id` to `staff_members` | Studio to ClassSession is one-to-many, so the key sits on the session; the booking count is derived, not stored |
| Booking | `bookings` | PK `id`; FK `member_id`; FK `session_id` | Junction table for Member and ClassSession; status CHECK; deletes of a member or session are restricted, not cascaded |
| StaffMember, Instructor, PersonalTrainer | `staff_members` | PK `id` | Single-table with a `role` discriminator; the instructor rule on `instructor_id` is enforced in the DAL, an accepted cost |

The Northside constraint is satisfied here by design. Because studio is a foreign key and not a column name or a separate database, a fifth studio adds rows to `studios` and nothing else. The no-lost-bookings constraint is satisfied by restrict rules and by the status column, which records a cancelled booking instead of deleting it. And the rule that a full class never confirms is satisfied by running the count and the insert in one transaction.

## Common mistakes

- Writing SQL inside a domain class or a screen handler, so changing the database means editing business rules. Keep SQL in the DAL and reach it through an interface the domain owns.
- Building SQL by joining strings, which is the cause of SQL injection and of crashes on honest names such as O'Neil. Use placeholders for every value and an allow-list for names.
- Putting the foreign key on the wrong side of a one-to-many, or storing a list of ids in one column. The key goes on the many side, and a many-to-many needs a junction table.
- Holding connections open across slow work, or leaving one open on an error path. Open late, close early, and use a construct that guarantees release.
- Returning entities straight to the screen, or treating an ORM as magic. Shape a DTO for the consumer, and look at the SQL the ORM generates to catch N+1 queries.

## Check yourself

{{check
q: In the Pulse class model, Member "1" is associated with Booking "0..*". In the tables, where does the foreign key go?
a: In a booking_ids column on members holding a list
a: In bookings, as a member_id column | correct
a: In both tables, one pointing each way
a: In a separate table with no foreign keys
why: A foreign key goes on the many side, so each booking row names its one member. A list of ids in one cell breaks first normal form and cannot be enforced by the database.
}}

{{check
q: A search box passes whatever the user types into a SQL string built with an f-string. A user types x' OR '1'='1 and every member comes back. Which change fixes the cause?
a: Convert the typed text to lower case before building the string
a: Run the query on a faster database server
a: Use a query with a ? placeholder and pass the typed text as a bound value | correct
a: Hide the search box from members
why: A parameterized query sends the statement and the value separately, so the value cannot change the statement's structure. Lower-casing and faster hardware do nothing, and hiding the box leaves the flaw in place.
}}

{{check
q: Which is a data transfer object rather than an entity?
a: The Booking object that has a confirm() method and enforces the state machine
a: The bookings table in the database
a: The ClassSession class in the problem domain layer
a: A BookingSummaryDto with class title, studio name, start time and status for the app screen | correct
why: A DTO carries data across a boundary, shaped for the consumer, with no business behavior. An entity has identity and behavior, and a table is storage.
}}

{{check
q: Pulse maps StaffMember, Instructor and PersonalTrainer to one staff_members table with a role column and nullable certifications and hourly_rate columns. Which strategy is this?
a: Single-table | correct
a: Concrete-table
a: Class-table
a: Composition with cascade
why: One table for the whole hierarchy, with a discriminator column and nullable subclass columns, is the single-table strategy. Class-table uses a table per class joined by key, and concrete-table repeats the shared columns in each concrete class.
}}

{{check
q: A service cancels one booking and promotes the next waitlisted member. Where should the transaction boundary be?
a: Around each UPDATE separately, so each commits as soon as it runs
a: Around both updates together, owned by the service that knows the use case | correct
a: Nowhere, because the database commits automatically on every connection
a: Inside the screen, which knows what the member clicked
why: The two updates must succeed or fail together, and only the service knows they belong to one use case. Committing each separately can leave a seat empty after a crash.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Pulse is adding personal training scheduling to the PBMS build for Northside. Your team designs the data access for it from the canonical class model: Member, StaffMember, PersonalTrainer and PersonalTrainingSession, where one Member has many PersonalTrainingSessions and one PersonalTrainer has many PersonalTrainingSessions. Use the crud-sql widget and Lab 05's style of function.

**Steps**

1. (0 to 6 minutes) Draw the four classes with their attributes from the Assignment 4 key. For each association, say which side holds the foreign key and whether it is nullable, reading the multiplicities from the "one" end.
2. (6 to 12 minutes) Map the StaffMember hierarchy under all three strategies as quick column lists. Choose one for Pulse, naming two queries Pulse will run that drove your choice and the cost you accept.
3. (12 to 20 minutes) Write the DAL function list for PersonalTrainingSession: name, parameters, return type and the SQL with placeholders for create, read, update and delete. Decide which operation is really an UPDATE of a status, and name a DTO the trainer's schedule screen would receive.
4. (20 to 26 minutes) In the crud-sql widget, run the Update attack in unsafe mode, then in safe mode. Write down what each station did, and state which layer should reject a booking status of "Maybe", and why you would want more than one layer to do it.
5. (26 to 30 minutes) Booking a training session must check the trainer is free and then insert. Name the transaction boundary and what rollback undoes, and say whether you would cascade a trainer's delete to sessions or refuse it, with one reason.

**Deliverable:** One page per team with the mapping from step 1 to 2, the DAL function table from step 3, the notes from step 4 and the transaction and delete rule from step 5, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Foreign keys on the many side with correct nullability; three generalization strategies described correctly; SQL uses placeholders; transaction boundary and cascade choice are sound | 10 |
| Pulse Fitness fit | Uses the canonical classes and multiplicities, names real Pulse queries and consequences, and ties the delete rule to history | 8 |
| Clarity | One page, a readable function table, and each decision has a one-sentence reason | 7 |

## Summary

Separation of concerns keeps business rules independent of storage. The data access layer connects, builds and runs commands, maps rows to objects and back, handles errors and supports transactions, and a good design gives each problem domain class a persistence class behind an interface the domain owns. Entities carry identity and behavior, data transfer objects carry data across boundaries, and a table row is a third thing. Plain SQL gives control and an ORM saves effort at the price of the impedance mismatch and risks such as N+1 queries. A class diagram becomes tables by rule: classes to tables, attributes to columns, foreign keys on the many side, junction tables for many-to-many, one of three strategies for generalization, and cascade only where the part cannot outlive the whole. Open connections late and close them early, wrap each use case in a transaction, and translate database errors into meaningful ones. CRUD maps to INSERT, SELECT, UPDATE and DELETE, delete often means a status update, and every value must go through a placeholder to prevent SQL injection.

## What's next

Lecture 12A moves to the human-computer interaction layer: interface principles, navigation, and input and output design. The DTOs you shaped today are what the screens will display and collect, and the validation you placed in the domain is what keeps those screens honest. Lab 05, the CRUD and DAL prototype with SQLite, is assigned now and its due date is on the week overview, so start with `connect`, `init_schema` and the member functions. Assignment 5, Architecture and Data Design, is also assigned now; begin Part C with the mapping rules from this lecture and your own Assignment 4 class diagram.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 9: the data management layer, mapping problem domain classes to storage formats and designing data access and manipulation classes.
- Pulse Fitness Case Packet v1.0, Lab 05 (CRUD and DAL prototype with SQLite) and Assignment 5: the constraints, the `members` and `bookings` tables, the allowed Booking statuses and the schema questions used in this lecture.
- Martin Fowler, *Patterns of Enterprise Application Architecture* (2002): the object-relational patterns behind this lecture, including Single Table Inheritance, Class Table Inheritance, Concrete Table Inheritance, Data Mapper and Unit of Work.
- Python documentation for the `sqlite3` module: placeholders, transactions, using a connection as a context manager, and why foreign key enforcement must be switched on per connection.
- OWASP SQL Injection Prevention Cheat Sheet: parameterized queries, allow-lists for identifiers, and least-privilege database accounts.
