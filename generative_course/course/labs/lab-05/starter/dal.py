"""Lab 05 — CRUD/DAL Prototype over SQLite.

Two tables: members(id, name, email UNIQUE), bookings(id, member_id FK, class_session, status).
Allowed booking statuses (from Lab 03's Booking state machine):
    Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow

Implement every function below. Run:  pytest labs/lab-05/tests -v

This is the student starter file. DAL means Data Access Layer: the one place that
talks to the database. Every function body is a placeholder that raises
NotImplementedError; its docstring states the behavior to build. Tip: pass values
to SQL with `?` placeholders instead of formatting them into the query string.
The autograder is ../tests/test_dal.py.
"""
from __future__ import annotations
import sqlite3

# Provided for you: the valid booking states, matching the Lab 03 state machine.
ALLOWED_STATUSES = {
    "Requested", "Confirmed", "Waitlisted", "CheckedIn", "Completed", "Cancelled", "NoShow",
}


def connect(db_path: str = ":memory:") -> sqlite3.Connection:
    """Return a sqlite3.Connection with row_factory set to sqlite3.Row
    (so rows can be read like dicts: row["name"]).
    """
    raise NotImplementedError


def init_schema(conn: sqlite3.Connection) -> None:
    """Create the members and bookings tables if they don't already exist.
    Commit the change.
    """
    raise NotImplementedError


def create_member(conn: sqlite3.Connection, name: str, email: str) -> int:
    """Insert a member; return the new id (cursor.lastrowid).

    Raise ValueError if name or email is empty/whitespace-only, or if email
    is already used by another member (catch the sqlite3.IntegrityError from
    the UNIQUE constraint and re-raise as ValueError with a clear message).
    """
    raise NotImplementedError


def get_member(conn: sqlite3.Connection, member_id: int) -> dict | None:
    """Return {"id", "name", "email"} for member_id, or None if not found."""
    raise NotImplementedError


def update_member_email(conn: sqlite3.Connection, member_id: int, new_email: str) -> None:
    """Raise ValueError if member_id doesn't exist, or if new_email is already
    used by a DIFFERENT member. Otherwise update and commit.
    """
    raise NotImplementedError


def delete_member(conn: sqlite3.Connection, member_id: int) -> None:
    """Raise ValueError if member_id doesn't exist, or if the member has any
    bookings (check list_bookings_for_member first). Otherwise delete and commit.
    """
    raise NotImplementedError


def create_booking(conn: sqlite3.Connection, member_id: int, class_session: str,
                    status: str = "Requested") -> int:
    """Insert a booking; return the new id.

    Raise ValueError if member_id doesn't exist (use get_member), or if status
    is not in ALLOWED_STATUSES.
    """
    raise NotImplementedError


def list_bookings_for_member(conn: sqlite3.Connection, member_id: int) -> list:
    """Return a list of {"id","member_id","class_session","status"} dicts for
    member_id, ordered by id ascending. Empty list if the member has none
    (or doesn't exist).
    """
    raise NotImplementedError


def update_booking_status(conn: sqlite3.Connection, booking_id: int, new_status: str) -> None:
    """Raise ValueError if booking_id doesn't exist, or if new_status is not
    in ALLOWED_STATUSES. Otherwise update and commit.
    """
    raise NotImplementedError


def count_bookings_by_status(conn: sqlite3.Connection) -> dict:
    """{status: count} across all bookings. Omit any status with zero bookings."""
    raise NotImplementedError
