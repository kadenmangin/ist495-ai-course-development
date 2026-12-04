# Lab 05 — CRUD/DAL Prototype (SQLite)

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 12 · **Tied to:** Week 11 Lectures A and B (Data Layer Design)

## Background

Week 11 Lecture B covered the data access layer (DAL): business logic should talk to one stable interface, not scattered raw SQL, and the DAL is responsible for enforcing the business rules a schema alone can't (e.g., you can't delete a member who still has bookings). In this lab you build a minimal DAL over SQLite for two of Pulse's tables — `members` and `bookings` — directly derived from the `Member "1" —— "0..*" Booking` association in your Assignment 4 class model.

`sqlite3` ships with Python's standard library — no install needed. Tests run against an in-memory database (`:memory:`), so nothing is written to disk.

## Schema

```sql
CREATE TABLE members (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE
);
CREATE TABLE bookings (
    id INTEGER PRIMARY KEY,
    member_id INTEGER NOT NULL REFERENCES members(id),
    class_session TEXT NOT NULL,
    status TEXT NOT NULL
);
```

Allowed `status` values (from Lab 03's Booking state machine): `Requested`, `Confirmed`, `Waitlisted`, `CheckedIn`, `Completed`, `Cancelled`, `NoShow`.

## What to implement

Edit `starter/dal.py`. Implement every function per its docstring:

| Function | Does |
|---|---|
| `connect(db_path=":memory:")` | Returns a `sqlite3.Connection` with `row_factory` set so rows behave like dicts. |
| `init_schema(conn)` | Creates the two tables above (only if they don't already exist). |
| `create_member(conn, name, email)` | Inserts a member; returns the new `id`. Raises `ValueError` on an empty `name`/`email` or a duplicate `email`. |
| `get_member(conn, member_id)` | Returns `{"id","name","email"}` or `None` if not found. |
| `update_member_email(conn, member_id, new_email)` | Raises `ValueError` if the member doesn't exist or `new_email` is already taken by another member. |
| `delete_member(conn, member_id)` | Raises `ValueError` if the member doesn't exist **or has any bookings** (referential-integrity business rule — delete the bookings first). |
| `create_booking(conn, member_id, class_session, status="Requested")` | Returns the new booking `id`. Raises `ValueError` if `member_id` doesn't exist or `status` isn't one of the allowed values. |
| `list_bookings_for_member(conn, member_id)` | Returns a list of booking dicts, ordered by `id`. |
| `update_booking_status(conn, booking_id, new_status)` | Raises `ValueError` if the booking doesn't exist or `new_status` isn't allowed. |
| `count_bookings_by_status(conn)` | `{status: count}` across all bookings (omit statuses with zero bookings). |

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-05/tests -v
```

## Submit

- `starter/dal.py`
- `WRITEUP.md` (≈ ½ page): explain why `delete_member` refuses to delete a member with bookings rather than cascading the delete, tying it to a real consequence for Pulse (e.g., billing history, no-show tracking) if bookings just vanished. AI-use note if applicable.

## Rubric

See `rubric.md`.
