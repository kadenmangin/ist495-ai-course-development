---
week: 11
lecture: b
title: Data access layer: separation of concerns, mapping, ORM and CRUD
status: deck-based
minutes: 60
objectives: CO-9, CO-8
---

## Overview
Lecture 11A chose where Pulse Fitness data lives. This lecture covers the other two steps of data management layer design: deciding how problem domain classes become stored data, and designing the classes that do the reading and writing. The organizing idea is separation of concerns, which says that code with different reasons to change should live in different places. The data access layer (DAL) is the place where all talk with storage lives, so that the booking rules, the screens and the database can each change without breaking the others. We then map Pulse classes to tables, with rules for primary keys, foreign keys, multiplicity and the StaffMember hierarchy. Entities and data transfer objects (DTOs) explain what travels between layers, and a comparison of object-relational mapping (ORM) tools with hand-written Structured Query Language (SQL) shows what an ORM buys and what it hides. Connection management, errors and transactions finish the structure, and the create, read, update and delete operations (CRUD) are translated into SQL statements. An interactive translator lets you test your reasoning, and Lab 05 asks you to build a small DAL of your own.

## Why it matters
The data access layer is where a design either survives change or does not. ClassSpot is being retired, and every system welded to it must be rebuilt. PBMS will meet the same pressure from its own storage: a new database product, a fifth studio, a renamed column, a reporting request that needs a different shape of data. A systems analyst who specifies a clean DAL hands the programmers a design in which those changes touch one layer. A systems analyst who leaves it vague gets SQL scattered through screens and business rules, and every change becomes a hunt. The same layer is also where several quiet defects begin: a roster screen that runs a query for every row, a function that pastes typed text into SQL, a cancellation that deletes history, a two-step change that half completes. Each of these can be found in a design review if you know what to look for. This lecture feeds Lab 05 directly, where you implement a DAL over SQLite, and Assignment 5, Part C, where you derive a schema from your Assignment 4 class diagram.

## Learning objectives

- Explain separation of concerns and list the responsibilities of a data access layer, including the work it must not do. (CO-8)
- Map Pulse Fitness classes, associations and a generalization to tables, placing primary keys, foreign keys and NOT NULL constraints correctly. (CO-9)
- Distinguish an entity from a data transfer object, and say which one a screen should receive. (CO-9)
- Compare an ORM with hand-written SQL, and recognize the N+1 query problem and SQL injection in a design or a code sample. (CO-9)
- Translate create, read, update and delete requests into parameterized SQL, and say which layer owns the transaction. (CO-9)

## Key terms

- **Separation of concerns**: Dividing a system so that each part handles one kind of concern, meaning one reason to change, such as screens, business rules or storage.
- **Data access layer (DAL)**: The classes that connect to storage, run SQL, map rows to objects and back, translate errors and take part in transactions, so no other layer has to.
- **Data access and manipulation (DAM) class**: The course textbook's name for a class in the data management layer that handles one problem domain class's storage. Many teams call such a class a repository.
- **Entity**: A problem domain object that has identity and a life cycle, such as a Booking with an id and a status. It is what the business rules operate on.
- **Data transfer object (DTO)**: A plain carrier of data shaped for one transfer, such as a roster row holding only a name and a status. It has no business rules and no identity of its own.
- **Object-relational mapping (ORM)**: A library that maps classes to tables and generates SQL from operations on objects, so programmers work with objects and not with statements.
- **Parameterized query**: A SQL statement written with placeholders, with the values sent to the database separately, so a value can never be read as SQL.
- **SQL injection**: An attack or accident in which typed text pasted into a SQL statement changes what the statement means.
- **N+1 query problem**: Running one query to load a list and then one more query for each item, so a list of N items costs N plus 1 queries instead of one.
- **Connection pool**: A set of open database connections kept ready and reused, because opening a connection is slow compared with using one.
- **Transaction boundary**: The place in the code where a group of database changes starts and where it commits or rolls back. It belongs to the code that knows which changes form one use case.
- **CRUD**: Create, read, update and delete, the four basic data operations, which map to the SQL statements INSERT, SELECT, UPDATE and DELETE.

## Separation of concerns and the data access layer

### Concerns and reasons to change

A **concern** is a reason a piece of code would have to change. The screen changes when the design of the member app changes. The booking rules change when Pulse changes its waitlist policy. The storage code changes when the database product, the schema or a query changes. These reasons arrive on different days, from different people. If one class contains all three, every change risks the other two: a copy edit on a button could break a query, and a new column could break a screen. **Separation of concerns** is the habit of giving each reason to change its own home.

Lecture 8A drew this as layers, with the arrows pointing toward the problem domain so that business rules depend on nothing technical. The data management layer is the layer that holds the storage concern. Lecture 11A made one rule explicit: the problem domain classes should not know what format they are stored in. Today's work is how to build that rule.

### What the data access layer is responsible for

The **data access layer** (DAL) is the set of classes inside the data management layer that talk to storage on behalf of everyone else. The course textbook calls them data access and manipulation (DAM) classes, and each problem domain class that must persist gets one, so the domain stays independent of the storage format and the data classes can be reused. Many teams call the same idea a repository. The DAL has five jobs:

1. **Connect.** Open, reuse and close connections to the database.
2. **Run statements.** Build and execute the SQL, or the commands of another store, for each request.
3. **Map.** Turn rows into objects on the way in, and objects into column values on the way out.
4. **Translate errors.** Catch low-level failures such as a duplicate key and raise errors the rest of the system understands, without leaking the database product.
5. **Take part in transactions.** Let several statements succeed or fail together, under the control of the code that knows which statements belong together.

What the DAL must not do is just as important. It does not decide whether a member may book a class, which Booking state comes next, or what message a screen shows. Those are business and interface concerns. A DAL that starts deciding policy becomes a second copy of the domain, and the two drift apart.

### The structure: service, interface and implementation

The structure that makes the separation hold has three parts. A **service** class in the problem domain, here BookingService, carries out a use case such as Book a Class. It depends on an **interface**, BookingRepository, which lists the storage operations the service needs in domain terms: add a booking, get a booking, update a status, list a roster. A **SQL implementation**, SqlBookingRepository, realizes the interface and is the only class that contains SQL.

{{svg: w11b-dal-structure.svg | UML class diagram. BookingService depends on the interface BookingRepository. SqlBookingRepository realizes the interface and depends on the database. The interface refers to the Booking entity and the RosterRow data transfer object. Two outlines separate the problem domain side from the data access layer side | The service sees only the interface. The SQL lives in one class on the other side, so replacing it does not touch the service.}}

Lecture 8A listed BookingRepository in the data management layer, and that is still the home of its SQL implementation. The interface is what the service sees, and it can be declared on the domain side, which keeps the dependency arrows pointing toward the domain. In a simpler layered diagram you may see the service calling the repository class directly. Both pictures are in use. The extra interface earns its place when you want to test the service with a fake store or swap the implementation.

In code the idea is small. This sketch uses Python, the language of Lab 05:

```python
from typing import Protocol

class BookingRepository(Protocol):
    def add(self, booking: "Booking") -> int: ...
    def get(self, booking_id: int) -> "Booking | None": ...
    def update_status(self, booking_id: int, status: str) -> None: ...
    def roster_for(self, session_id: int) -> "list[RosterRow]": ...

class SqlBookingRepository:
    def __init__(self, conn):
        self.conn = conn

    def add(self, booking):
        cur = self.conn.execute(
            "INSERT INTO bookings (member_id, session_id, status) VALUES (?, ?, ?)",
            (booking.member_id, booking.session_id, booking.status))
        return cur.lastrowid
```

Notice what the service never has to write: a table name, a column name or a connection. Lab 05 uses plain functions in one module instead of classes, and that is the same idea in a smaller shape: the rest of the program calls `create_member` and never writes SQL.

### One request through the layers

The figure follows one booking request down through four layers and back. Look at what travels at each hop. Between the screen and the service goes a DTO. Between the service and the repository goes an entity. Between the repository and the database go SQL text and, separately, the values. On the way back, rows are turned into entities or DTOs before they leave the DAL.

{{svg: w11b-request-path.svg | Four boxes stacked vertically: the member app screen, BookingService, BookingRepository and the database. Between each pair are a downward arrow and an upward arrow labeled with what travels: a BookingRequest DTO and a BookingResult, a Booking entity, and SQL text with parameters and rows. Notes at the right say what each layer knows. The data access row notes that changing the database product changes only that layer | A booking request passes through four layers. Only the data access layer knows SQL, the connection or the table layout.}}

## Mapping classes to tables

Lecture 11A called mapping step two of data management layer design. For a relational database the work is a set of rules that turns a class diagram into a schema. The course textbook gives its own treatment for each storage format, and relational storage is the case we use, because it is the default for PBMS.

### The mapping rules

| Class model element | Relational mapping | Pulse Fitness example |
|---|---|---|
| Concrete class | One table | Booking becomes `bookings` |
| Single-valued attribute | One column with a type; a required attribute is NOT NULL | `status` becomes a required text column |
| Multi-valued attribute | A separate table, one value per row | Several phone numbers for a member go in `member_phones` |
| Object identity | A primary key, usually a generated surrogate such as `booking_id` | A member's email can change, so it is not the key |
| One-to-many association | A foreign key column in the table on the many side | `bookings.member_id` refers to `members` |
| Lower multiplicity bound of one | The foreign key column is NOT NULL | Every booking has a member |
| Lower multiplicity bound of zero | The foreign key column may be NULL | An optional link, such as a preferred instructor |
| Many-to-many association | A junction table, which is often already a class | Booking links Member and ClassSession |
| Status or type values | A CHECK constraint or a small lookup table | The seven Booking statuses |
| Derived attribute | Not stored; computed when needed | Seats left in a class |
| Operation | Not mapped; it stays in the class | `cancel()` has no column |
| Generalization | One of three strategies, below | The StaffMember hierarchy |

Two cautions apply. Operations are behavior, and tables store state, so the mapping is about attributes and associations only. And a derived value such as seats left should be computed from the bookings, because a stored copy is a second fact that can disagree with the first.

A note on names. The Assignment 4 model writes attributes in camel case with string identifiers, for example `memberId : String`. Tables conventionally use lower-case words with underscores, `member_id`. Lab 05 uses an integer column named `id`. Any of these works if every table follows one convention and the identifiers are unique.

### Foreign keys go on the many side

A foreign key is a column that holds another table's primary key. In a one-to-many association it can only go in one place. A column holds one value, so the table on the many side holds the key of the one side. The reverse, a column on the one side listing the many, would need a column that holds a list, which breaks the first rule of table design from Lecture 11A.

{{svg: w11b-class-to-table.svg | Top row: classes Studio, ClassSession, Booking and Member joined by associations with multiplicities one to zero-or-many. Bottom row: the four matching tables, with foreign key columns highlighted in class_sessions and bookings and arrows from each foreign key to the primary key it refers to. A note says the foreign key sits on the many side and is NOT NULL when the one end is exactly one | Class diagram to tables. Each foreign key sits on the many side and points at the primary key on the one side.}}

Read the multiplicities to decide the details. Studio is one and ClassSession is zero or many, so `class_sessions` gets `studio_id`. Because the diagram says every class session belongs to exactly one studio, the column is NOT NULL. The same reading gives `bookings.member_id` and `bookings.session_id`. Here is the result for `bookings`, with the Booking state machine's seven states enforced by a CHECK constraint:

```sql
CREATE TABLE bookings (
    booking_id  INTEGER PRIMARY KEY,
    member_id   INTEGER NOT NULL REFERENCES members(member_id),
    session_id  INTEGER NOT NULL REFERENCES class_sessions(session_id),
    status      TEXT NOT NULL CHECK (status IN
                ('Requested','Confirmed','Waitlisted','CheckedIn','Completed','Cancelled','NoShow')),
    created_at  TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

The table can say which values are legal. It cannot say which moves are legal: Requested to Confirmed is allowed and Completed to Requested is not. That depends on the previous state, so the Booking class owns it, and the DAL only stores the result.

The Pulse model has a nice property here. The class diagram has nine associations, and every one is one-to-many. No association needs a junction table of its own, because the two classes that look like junctions, Booking (between Member and ClassSession) and PersonalTrainingSession (between Member and PersonalTrainer), were already modeled as classes with their own attributes. The many-to-many problem was solved in the class model, and the mapping simply turns each of those classes into a table.

### Composition, aggregation and cascade

An association's strength tells you what should happen when one end is deleted. In **composition** the part cannot outlive the whole, so removing the whole may reasonably remove the parts. A database can express that with a foreign key declared `ON DELETE CASCADE`, which deletes the dependent rows automatically. In **aggregation** and in a plain association the parts have a life of their own, and a delete should be refused or handled deliberately.

The canonical Pulse model records Studio to Equipment as aggregation and every other association as plain association. It contains no composition, and that is a sound result. Consider the alternatives for deleting a member who has bookings. A cascade would silently erase the bookings, and with them the no-show history and the billing trail, which is exactly what Lab 05's write-up asks you to explain. The better rule is the one the lab uses: refuse the delete while bookings exist, and use a status when the business means "this member left".

To see where cascade does fit, imagine an optional extra class, NotificationPreference, holding one member's reminder settings. It has no meaning without its member, so it is a composition part, and a cascade on its foreign key is reasonable. The test is always the same: if the child row is history that someone may need later, do not cascade.

### Three ways to store a generalization

Tables have no "is-a", so a hierarchy needs a strategy. The Pulse hierarchy has StaffMember as the superclass of Instructor and PersonalTrainer. There are three standard options.

{{svg: w11b-generalization.svg | Three panels. Single table: one staff table with staff_type and nullable certifications and hourly_rate columns. Class table: a staff table with shared columns plus an instructors table and a personal_trainers table, each keyed by staff_id with a foreign key to staff. Concrete table: separate instructors and personal_trainers tables that each repeat name and email. Each panel lists advantages and drawbacks | Three mappings for the same hierarchy, with the trade-offs underneath each.}}

| Strategy | What it does | Strength | Cost |
|---|---|---|---|
| **Single-table mapping** | One table for the whole hierarchy, a type column, and every subclass column allowed to be NULL | No joins; one query for all staff | Many NULL columns; rules such as "an instructor must have certifications" need a CHECK per type |
| **Class-table mapping** | One table for the superclass and one keyed table per subclass, linked by a foreign key | Clean columns and real constraints; one query for all staff | Building one Instructor needs a join, and creating one writes to two tables |
| **Concrete-table mapping** | One table per concrete class, each repeating the inherited columns | No joins, no NULL columns | Shared columns are repeated; a query for all staff needs a UNION; a rule on `name` is kept twice |

For Pulse the class-table strategy fits well. The two subclasses have different columns (certifications and an hourly rate), and other tables point at specific subclasses: a class session has an Instructor and a personal training session has a PersonalTrainer. With class-table mapping those foreign keys can point at `instructors` and `personal_trainers`, so the database itself refuses a trainer in an instructor's slot. With single-table mapping the foreign key can only point at `staff`, and the "must be an instructor" rule moves into a CHECK or into code.

The Assignment 4 model does not say whether StaffMember is abstract, which matters for the choice. If front-desk associates or managers are plain StaffMember rows with no subclass, then the single-table and class-table strategies handle them naturally and the concrete-table strategy cannot store them at all. Treat that as a question to put to the stakeholders, not as something to assume.

## Entity models and data transfer objects

An **entity** is a problem domain object with identity and a life cycle. Booking number 5531 is the same booking whether it is Confirmed or Cancelled, and the business rules operate on it: `cancel()` checks a guard and changes its state. An entity belongs to the domain, and the DAL's job is to rebuild it faithfully from a row and to save its changes.

A **data transfer object** (DTO) is a plain bundle of values built for one transfer. It has no business rules and no identity worth tracking. The roster screen needs a name and a status for each booking. It does not need the member's email, date of birth or booking history, and it should not be able to see them.

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class BookingRequest:      # screen to service
    member_id: int
    session_id: int

@dataclass(frozen=True)
class RosterRow:           # repository to service to screen
    member_name: str
    status: str
```

Three reasons make DTOs worth the extra class. First, shape: a roster is a join of two tables, and no single entity matches it, so a DTO gives the query a place to land without building two full entities per row. Second, protection: a screen that receives a Member entity can read, and eventually depend on, every field and every link, including ones that trigger more queries. Third, stability: when a column is added to `members`, the DTO the screen uses does not change, so the screen does not have to be rebuilt.

Keep the three kinds of object distinct in your head. A **row** is what the database returns, in column and value form. An **entity** is the domain object the DAL builds from rows. A **DTO** is the shaped copy that leaves the domain for a screen or another system. Lab 05 returns dictionaries such as `{"id", "name", "email"}`, which are a lightweight DTO: callers get values, not a database row object. The word *entity* is also used in entity-relationship (ER) modeling for a table-like thing. Here it means a mapped domain object with identity.

## ORM or hand-written SQL

### What an ORM does

An **object-relational mapper** (ORM) automates the mapping. You declare how a class maps to a table once, and the library generates SQL when you save, load or query objects. Examples include SQLAlchemy for Python, Hibernate for Java and Entity Framework for .NET. A good ORM offers several things: mapping from classes to tables, generated INSERT, SELECT, UPDATE and DELETE statements, tracking of which objects changed so only those are saved, loading of related objects on demand, and a query-building interface in the programming language. It also reduces, though it cannot remove, the impedance mismatch between objects and tables that Lecture 11A described.

| | Hand-written SQL in a DAL | ORM |
|---|---|---|
| Control over each statement | Complete | Indirect; you may need to inspect what it generates |
| Effort for simple create, read, update and delete | More code | Much less |
| Reports with joins, grouping and database-specific features | Natural | Often awkward; many teams drop to raw SQL here |
| Learning curve | SQL and the driver | SQL, plus the ORM's own concepts and quirks |
| Risk of hidden performance problems | Low; every query is visible | Higher; lazy loading can create many queries unseen |
| Change of database product | Statements may need edits | Often easier, but not free |

The choice is not all or nothing. Many projects use an ORM for routine saves and loads and hand-written SQL for reports. Either way, the DAL idea holds: the rest of the program calls the repository and neither knows nor cares which technique sits behind it.

### The N+1 query problem

The commonest ORM trap is the **N+1 query problem**. The roster screen needs 20 bookings and each member's name. An ORM loads the bookings with one query. Each booking holds a reference to its member, loaded lazily, meaning only when first touched. As the screen prints each name, the library quietly runs one more query for that member.

```sql
-- Query 1: the list
SELECT booking_id, member_id, status FROM bookings WHERE session_id = ?;
-- Queries 2 to 21: one per booking, run while the screen prints names
SELECT name FROM members WHERE member_id = ?;
```

For 20 bookings that is 1 + 20 = 21 queries, and the cost grows with the size of the class. The fix is to ask for what the screen needs in one statement, either by telling the ORM to load the related objects eagerly or by writing the join that returns a roster directly:

```sql
SELECT m.name, b.status
FROM bookings b
JOIN members m ON m.member_id = b.member_id
WHERE b.session_id = ?
ORDER BY m.name;
```

This is the strongest practical argument for the roster DTO. The statement returns exactly the two columns the screen needs, in one trip to the database.

### Parameterized queries and SQL injection

Whatever the technique, never build SQL by pasting typed text into the statement. Suppose a lookup finds a member by the email typed in a search box:

```python
# Unsafe: the typed text becomes part of the SQL
sql = "SELECT * FROM members WHERE email = '" + typed + "'"
```

If the user types `x' OR '1'='1`, the statement becomes `... WHERE email = 'x' OR '1'='1'`. The typed quote ended the string early, and what followed was read as SQL. The condition is now always true and every member comes back. Cleverer input can change or delete data. This is **SQL injection**, and it is caused by mixing code and data in one string. Quoting or cleaning the input is a fragile patch. The fix removes the cause:

```python
# Safe: the statement and the value travel separately
row = conn.execute("SELECT * FROM members WHERE email = ?", (typed,)).fetchone()
```

The `?` is a placeholder. The database parses the statement first and receives the value afterward, so the value can never be read as SQL. This is a **parameterized query**, and an ORM does it for you for the statements it generates. It is a review rule for every hand-written statement: no string joining, no formatting of values into SQL, always placeholders. Table and column names cannot be placeholders, so if a name must vary, choose it from a fixed list in your own code, never from user input. The interactive translator below includes an injection check so you can see both versions.

### Choosing for Pulse

For PBMS, the team's size and skills decide. A small team that knows SQL, building a system whose hardest queries are the utilization reports, can write a DAL by hand and keep every statement visible. A team that is larger, or newer to SQL, will save time with an ORM for the routine saves and loads. Both can meet the design rule that matters: nothing outside the DAL contains SQL, and every statement passes its values as parameters. Lab 05 uses hand-written SQL on purpose, because seeing the statements is how you learn what an ORM would generate.

## Connection management

### Opening, pooling and closing

A **connection** is a live conversation with the database: a network link, a login and some memory on the server. Opening one is slow compared with running a statement, and servers allow only so many at once. The DAL manages connections for everyone else, following three practices.

First, **always close what you open**, even when an error occurs. In Python the usual tools are `with` blocks and `try` and `finally`. A connection that is never closed is a leak, and enough leaks leave the system unable to reach its own database.

Second, **reuse connections through a pool**. A **connection pool** opens a few connections in advance and lends one to each request, taking it back afterward. An illustrative calculation shows the scale. If a typical request holds a connection for 20 milliseconds (an assumption), one connection can serve about 1,000 divided by 20, which is 50 requests a second, and a pool of five about 250 a second. The case packet's weekend peak is about 250 check-ins per studio per day. Spread over one busy hour that is under one request every ten seconds per studio, far below what one connection can serve. A pool is therefore not about raw volume for Pulse. It matters when many requests arrive together, and it keeps the cost of opening connections out of each request.

Third, **keep configuration out of the code.** The database location, user name and password belong in configuration or environment settings, never in the source files or in version control. Lab 05 sidesteps all of this with an in-memory SQLite database, which has no server, no login and no pool, so the ideas are easy to forget there and must be remembered for PBMS. One related detail from Lecture 11A: SQLite enforces foreign keys only after `PRAGMA foreign_keys = ON` on each connection, so a DAL that creates connections should switch that on in one place.

### Errors

The database speaks in its own errors: a unique-key violation, a foreign-key failure, a lost connection. If those travel unchanged up through the service and the screen, the upper layers learn the database product, and the screen may show a raw message to a member. The DAL should catch them and raise errors in the system's own terms, such as "email already in use" or "member not found". Lab 05 does exactly this when it catches the UNIQUE failure and raises `ValueError`. Log the technical detail for the developers, and give the user a plain message.

### Transactions as the unit of work

Lecture 11A introduced the transaction as an all-or-nothing group of changes. The design question for the DAL is who decides where that group starts and stops. Consider cancelling a booking in a full class: the booking becomes Cancelled and the next waitlisted member becomes Confirmed. Each change is one repository call. Neither method knows the other exists, and neither should.

The **transaction boundary** belongs to the code that knows which changes make up one use case, and that is the service. It opens the unit of work, calls the repository methods, and commits at the end or rolls back on any error.

```python
def cancel_and_promote(self, booking_id, session_id):
    with self.conn:                              # one transaction for the whole use case
        self.bookings.update_status(booking_id, "Cancelled")
        next_id = self.bookings.next_waitlisted(session_id)
        if next_id is not None:
            self.bookings.update_status(next_id, "Confirmed")
```

For this to work, the repository methods must not commit by themselves. If `update_status` called `commit()` internally, the first change would be saved before the second began, and a crash in between would leave a seat empty and a member waiting. Lab 05 commits inside each function, which is correct for its single-step operations. A multi-step use case needs the commit lifted up to the caller. This is the same reasoning as the all-or-nothing example in Lecture 11A, applied to the structure of the code.

## CRUD mapped to SQL

CRUD names the four basic things a program does with stored data. Each has a SQL statement.

| CRUD | SQL | What the DAL method does | Pulse Fitness example |
|---|---|---|---|
| **Create** | INSERT | Adds a row; the database generates the key and the method returns it | A new booking |
| **Read** | SELECT | Fetches rows by key, by a foreign key or by a filter; returns entities or DTOs | The roster for a class |
| **Update** | UPDATE | Changes columns in existing rows; checks how many rows changed | A booking's status |
| **Delete** | DELETE | Removes rows; refuses or handles rows that depend on them | A duplicate member created by mistake |

A few details separate a working method from a dangerous one:

- **Create** should not insert the primary key. The database generates it, and `cursor.lastrowid` in SQLite returns it. Required columns must be supplied, or the database rejects the row.
- **Read** should name the columns it needs and return dictionaries or DTOs. Reading without a WHERE returns every row, which is fine for a short lookup table and risky for a table that grows.
- **Update** must have a WHERE clause that names the rows it means. An UPDATE with no WHERE changes every row, and the database will not warn you. Check how many rows changed: zero means the row was not there.
- **Delete** has the same WHERE danger, plus a business question: should the row be deleted at all?

That last question is the main gap between CRUD and the domain. CRUD describes what happens to rows. The business speaks in domain operations: confirm, waitlist, check in, cancel. Most of these are Updates. Cancelling a booking is not a Delete, because Cancelled is a state in the Booking state machine and the row stays as history. The domain operation lives in the service and the entity, which decide whether it is allowed. The DAL stores the outcome with a generic update. A system whose Delete means "cancel" has quietly lost the data that the cancellation rate report needs.

{{widget: crud-sql | Step a booking, cancel or roster request through the screen, service, data access layer and database and see what travels at each hop; build a CRUD statement for four Pulse tables and read its parameters, its data access method and the mistakes it invites; test a typed value against pasted and parameterized SQL; and practice naming the operation for eight requests}}

The widget has three parts. Request path steps one request through the four layers, and a checkbox removes the data access layer so you can see where the SQL goes instead. The SQL translator writes the statement for the table and operation you choose, and flags problems such as an UPDATE with no WHERE. Practice gives you eight requests to classify.

## Pulse Fitness worked example

**A data access layer for the booking use case.** This Pulse Fitness example works in three steps: map the class model to tables, define the DAL's objects and methods, and trace one booking. The inputs come from the Assignment 4 class model and the case packet. Anything else is labeled as an assumption.

**Step 1: map the classes.** The class model has 11 classes and 9 associations. Using class-table mapping for the staff hierarchy gives one table per class:

| Table | Primary key | Foreign keys (all NOT NULL unless noted) |
|---|---|---|
| `members` | `member_id` | none |
| `memberships` | `membership_id` | `member_id` to `members` |
| `studios` | `studio_id` | none |
| `class_sessions` | `session_id` | `studio_id` to `studios`; `instructor_id` to `instructors` |
| `bookings` | `booking_id` | `member_id` to `members`; `session_id` to `class_sessions` |
| `staff` | `staff_id` | none |
| `instructors` | `staff_id` | `staff_id` to `staff` (also the primary key) |
| `personal_trainers` | `staff_id` | `staff_id` to `staff` (also the primary key) |
| `personal_training_sessions` | `pt_session_id` | `member_id` to `members`; `trainer_id` to `personal_trainers` |
| `equipment` | `equipment_id` | `studio_id` to `studios` |
| `maintenance_records` | `record_id` | `equipment_id` to `equipment` |

Count the foreign keys. Nine of them come from the nine associations, and two more link the subclasses to `staff`. No junction table was needed, because Booking and PersonalTrainingSession are already the classes that resolve the many-to-many relationships. Derived values are left out: seats left in a class is computed from `bookings`. Studio to Equipment is aggregation, so deleting a studio that still has equipment is refused, not cascaded.

**Step 2: define the objects and methods.** The entity is `Booking`, with an id, a member, a session and a status. The DTOs are `BookingRequest` (member and session), `BookingResult` (status and a message) and `RosterRow` (member name and status). The interface `BookingRepository` has four methods: `add`, `get`, `update_status` and `roster_for`, plus a count of seats taken, `seats_taken`. Lecture 11A's query treats Confirmed and CheckedIn as the statuses that hold a seat. The case packet does not say so, so treat it as an assumption and confirm it with the studio managers.

**Step 3: trace one booking.** Priya books the 6:00 cycling class at Riverside, which has capacity 20. The member app sends a `BookingRequest` to BookingService. The service asks the repository for `seats_taken(812)`, which runs a parameterized `SELECT COUNT(*)` and returns the number 19, a plain integer. Capacity is 20, so the rule capacityChecked [seats available] moves the new Booking from Requested to Confirmed. If the count had been 20, the rule capacityChecked [class full] would have made it Waitlisted instead. The service then calls `add(booking)`, and the repository runs `INSERT INTO bookings (member_id, session_id, status) VALUES (?, ?, ?)` with the three values passed separately, and returns the generated key. The count and the insert run inside one transaction opened by the service, so two members cannot both take the last seat. The service replies to the screen with a `BookingResult` DTO. At no point does the screen or the service see a table name, and at no point does the repository decide whether Priya may book.

**The roster screen.** The front desk opens the roster for the same class, with 20 bookings. Calling `roster_for(812)` runs one join and returns 20 `RosterRow` objects. A lazy ORM version that loads each booking's member separately would run 1 + 20 = 21 queries for the same screen.

**What changes if Pulse changes database product.** Only `SqlBookingRepository`, and the other repositories like it, are edited. The service, the entities, the DTOs and the screens do not change, which is the point of the layer.

## Common mistakes

- Writing SQL inside screens or business classes, which ties them to one table layout and one database product. Every statement belongs in the data access layer, and the other layers call it by domain name.
- Building SQL by pasting typed text into the statement. This invites SQL injection. Use placeholders and pass the values separately, every time, for every hand-written statement.
- Letting each repository method commit on its own for a use case that has several steps, or leaving the boundary unowned. The service that knows the use case should own the transaction, so cancel-and-promote succeeds or fails as one.
- Treating Delete as the way to cancel, or cascading a delete through history. Cancelled is a state, so use Update. Refuse to delete a member who has bookings, and keep history rows.
- Returning whole entities, with lazy links, to the screen, or trusting an ORM without looking at the queries it runs. This creates N+1 queries and lets screens depend on fields they should not see. Return DTOs shaped for the screen and check the statement count for list screens.

## Check yourself

{{check
q: The Pulse class diagram shows Studio "1" associated with ClassSession "0..*", and every class session belongs to exactly one studio. Which table design follows the mapping rules?
a: class_sessions has a studio_id column that is NOT NULL | correct
a: studios has a column holding a list of session ids
a: class_sessions has a studio_id column that allows NULL
a: A junction table links studios and class sessions with no key in either table
why: The foreign key goes on the many side, and because the one end is exactly one studio, the column is NOT NULL.
}}

{{check
q: A roster screen lists the 20 bookings for a class and prints each member's name. The ORM runs one query for the bookings, then one more each time a booking's member is first touched. How many queries run in total, and what is the best fix?
a: 2 queries, and no fix is needed
a: 21 queries; ask for a single join that returns the names with the bookings | correct
a: 20 queries; add a connection pool
a: 21 queries; cache the result of the first query in the screen
why: One query for the list plus one per booking is 1 + 20 = 21. A join returns the whole roster in one statement. A pool does not reduce the query count.
}}

{{check
q: Which statement about this data access code is correct? It builds the text "SELECT * FROM members WHERE email = '" + typed + "'" and runs it.
a: It is safe because the typed text is wrapped in single quotes
a: It is open to SQL injection; a placeholder with the value passed separately fixes the cause | correct
a: It is safe as long as the email is converted to lower case first
a: It is only a problem if the database is a server and not a file
why: The typed text becomes part of the SQL, so a typed quote can change what the WHERE clause means. A parameterized query keeps the statement and the value apart.
}}

{{check
q: A developer writes delete_member so that it also deletes the member's bookings with ON DELETE CASCADE. Why is that risky for Pulse, and what is the better rule?
a: Cascades are not supported by relational databases, so the code would fail
a: It silently erases booking history; refuse the delete while bookings exist and use a status for members who leave | correct
a: It is risky only because deleting is slow; batch the deletes at night
a: It is correct because the bookings cannot exist without the member
why: Bookings are history that reports, billing and disputes rely on. Cascade fits composition, where a part has no meaning without its whole, and Pulse bookings are not like that.
}}

{{check
q: Cancelling a booking and promoting the next waitlisted member are two repository calls. Which layer should own the transaction boundary?
a: Each repository method, which commits when it finishes
a: The screen, which knows when the user pressed Cancel
a: The service, which knows the two calls form one use case | correct
a: The database, which decides on its own which statements belong together
why: Only the code that implements the use case knows the two updates belong together, so it starts the transaction and commits or rolls back. A repository that commits internally would split the pair.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Pulse's equipment coordinators are replacing their paper binders, and your team designs the data access layer for equipment tracking. The tables involved are `studios`, `equipment` and `maintenance_records`. Equipment has a status that the Assignment 4 model describes with operations markNeedsMaintenance() and markInService(), so use the values NeedsMaintenance and InService. Use the translator in the crud-sql widget to check your statements. Anything you add beyond the case packet must be labeled as an assumption.

**Steps**

1. (0 to 6 minutes) Map Studio, Equipment and MaintenanceRecord to tables using the mapping rules. For each table give the primary key, the foreign keys and which columns are NOT NULL, and say how multiplicity decided each.
2. (6 to 12 minutes) The coordinator's screen lists equipment that needs attention in a studio, with the item name, its status and the date of the latest maintenance record. Define one DTO for a row of that list, and say why a full Equipment entity is the wrong thing to send to the screen.
3. (12 to 18 minutes) Write the interface `EquipmentRepository` with four to six methods. For each, give the CRUD category and one parameterized SQL statement with its parameters. Include the list for step 2.
4. (18 to 24 minutes) Decide the delete policy for equipment that has maintenance records, and say whether any foreign key should cascade. Then name the layer that owns the transaction for "mark a machine NeedsMaintenance and create its maintenance record", and what that transaction protects against.
5. (24 to 30 minutes) Check two of your statements in the SQL translator, including one UPDATE. Write down one way a lazy ORM could turn your step 2 screen into N+1 queries and how your repository avoids it.

**Deliverable:** One page per team with the table mapping, the DTO, the repository interface with SQL and parameters, the delete and transaction decisions, and the N+1 note, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Foreign keys sit on the many side with correct NOT NULL choices; statements use placeholders; UPDATE and DELETE have WHERE clauses; the transaction is owned by the service and not by a repository method | 10 |
| Pulse Fitness fit | The design uses the Studio, Equipment and MaintenanceRecord classes and their multiplicities from the class model, labels assumptions, and handles history sensibly | 8 |
| Clarity | The DTO, methods and decisions are each stated in a sentence or two, with the reasoning visible | 7 |

## Summary

Separation of concerns gives each reason to change its own home, and the data access layer is the home of the storage concern: it connects, runs SQL, maps rows to objects and back, translates errors and takes part in transactions, but never decides business policy. A service depends on a repository interface, and one SQL implementation holds every statement. Mapping rules turn classes into tables: foreign keys go on the many side, multiplicity decides NOT NULL, derived values and operations are not stored, and a generalization is stored as a single table, class tables or concrete tables. Pulse's model needs no junction table beyond Booking and PersonalTrainingSession, and no cascade, because bookings are history. Entities carry business rules and DTOs carry shaped data to screens. An ORM saves routine work and hides queries, so watch for the N+1 problem, and every hand-written statement must be parameterized to prevent SQL injection. Connections are pooled, closed and configured outside the code, errors are translated, and the service owns the transaction. CRUD maps to INSERT, SELECT, UPDATE and DELETE, but domain operations such as cancel are Updates.

## What's next

Lecture 12A moves to the human-computer interaction layer: interface principles, navigation, input and output. The data access layer you designed today sits underneath every screen, and the DTOs you defined are what those screens will receive. Lab 05, the CRUD and DAL prototype over SQLite, is assigned this week, and its due date is on the week overview. Assignment 5, Architecture and Data Design, is also assigned this week. Part C asks for the schema and a normalization example, which follow from today's mapping rules and from your Assignment 4 class diagram. Lab 06 on wireframes and input validation follows the interface lectures.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 9: the data management layer, mapping problem domain classes to storage formats and designing data access and manipulation classes. Check your edition for its exact mapping steps.
- Pulse Fitness Case Packet v1.0, the Assignment 4 class model, Lab 05 (CRUD and DAL prototype with SQLite) and Assignment 5: the classes, associations, constraints and volumes used in this lecture.
- The Python documentation for the `sqlite3` module: placeholders, transactions through the connection context manager, and `lastrowid`.
- The SQLite documentation on foreign key support: why enforcement must be switched on for each connection.
- Fowler, *Patterns of Enterprise Application Architecture* (2002): repositories, data mappers and the unit of work, for readers who want the pattern vocabulary behind this lecture.
