"""Lab 05 — CRUD/DAL Prototype over SQLite (reference solution).

This is the instructor's finished version of ../starter/dal.py. DAL means Data
Access Layer: a small set of functions that is the only code touching the SQLite
database (create, read, update and delete members and their class bookings), so the
rest of an application never writes SQL itself. It uses `?` placeholders for all
values, which keeps user input from being interpreted as SQL.
"""
from __future__ import annotations
import sqlite3

# The booking lifecycle states, matching the Lab 03 state machine.
ALLOWED_STATUSES = {
    "Requested", "Confirmed", "Waitlisted", "CheckedIn", "Completed", "Cancelled", "NoShow",
}


def connect(db_path: str = ":memory:") -> sqlite3.Connection:
    """Open a SQLite connection (in memory by default) whose rows can be read by column name."""
    conn = sqlite3.connect(db_path)
    # Lets code read a column by name, e.g. row["email"], and convert rows to dicts.
    conn.row_factory = sqlite3.Row
    return conn


def init_schema(conn: sqlite3.Connection) -> None:
    """Create the members and bookings tables if they do not already exist, then commit."""
    conn.execute(
        # email is UNIQUE so the database itself rejects duplicate emails.
        """CREATE TABLE IF NOT EXISTS members (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE
        )"""
    )
    conn.execute(
        # member_id is a foreign key to members, linking each booking to its owner.
        """CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY,
            member_id INTEGER NOT NULL REFERENCES members(id),
            class_session TEXT NOT NULL,
            status TEXT NOT NULL
        )"""
    )
    conn.commit()


def create_member(conn: sqlite3.Connection, name: str, email: str) -> int:
    # Reject empty or whitespace-only values before touching the database.
    """Insert a new member and return its id.

    Raises ValueError for a blank name or email, or if the email is already taken.
    """
    if not name or not name.strip():
        raise ValueError("name must not be empty")
    if not email or not email.strip():
        raise ValueError("email must not be empty")
    try:
        cur = conn.execute("INSERT INTO members (name, email) VALUES (?, ?)", (name, email))
        conn.commit()
    # The UNIQUE constraint on email fired: turn the database error into a clearer ValueError.
    except sqlite3.IntegrityError:
        raise ValueError(f"email already in use: {email!r}")
    return cur.lastrowid


def get_member(conn: sqlite3.Connection, member_id: int) -> dict | None:
    """Return {"id", "name", "email"} for the member, or None if there is no such id."""
    row = conn.execute(
        "SELECT id, name, email FROM members WHERE id = ?", (member_id,)
    ).fetchone()
    return dict(row) if row is not None else None


def update_member_email(conn: sqlite3.Connection, member_id: int, new_email: str) -> None:
    """Change a member's email.

    Raises ValueError if the member does not exist or another member already uses
    the new email.
    """
    if get_member(conn, member_id) is None:
        raise ValueError(f"no member with id {member_id!r}")
    existing = conn.execute(
        # Look for a different member with this email (the member may "change" to their own current email).
        "SELECT id FROM members WHERE email = ? AND id != ?", (new_email, member_id)
    ).fetchone()
    if existing is not None:
        raise ValueError(f"email already in use: {new_email!r}")
    conn.execute("UPDATE members SET email = ? WHERE id = ?", (new_email, member_id))
    conn.commit()


def delete_member(conn: sqlite3.Connection, member_id: int) -> None:
    """Delete a member who has no bookings.

    Raises ValueError if the member is missing or still has bookings.
    """
    if get_member(conn, member_id) is None:
        raise ValueError(f"no member with id {member_id!r}")
    # Refuse to delete a member who still has bookings, which would leave orphaned rows.
    if list_bookings_for_member(conn, member_id):
        raise ValueError(f"member {member_id!r} has bookings; delete those first")
    conn.execute("DELETE FROM members WHERE id = ?", (member_id,))
    conn.commit()


def create_booking(conn: sqlite3.Connection, member_id: int, class_session: str,
                    status: str = "Requested") -> int:
    """Insert a booking for an existing member and return its id.

    Raises ValueError for an unknown member or a status outside ALLOWED_STATUSES.
    """
    if get_member(conn, member_id) is None:
        raise ValueError(f"no member with id {member_id!r}")
    if status not in ALLOWED_STATUSES:
        raise ValueError(f"invalid status: {status!r}")
    cur = conn.execute(
        "INSERT INTO bookings (member_id, class_session, status) VALUES (?, ?, ?)",
        (member_id, class_session, status),
    )
    conn.commit()
    return cur.lastrowid


def list_bookings_for_member(conn: sqlite3.Connection, member_id: int) -> list:
    """Return the member's bookings as dicts, oldest (lowest id) first; empty list if none."""
    rows = conn.execute(
        "SELECT id, member_id, class_session, status FROM bookings "
        # Oldest booking first, for a stable order.
        "WHERE member_id = ? ORDER BY id ASC",
        (member_id,),
    ).fetchall()
    return [dict(r) for r in rows]


def update_booking_status(conn: sqlite3.Connection, booking_id: int, new_status: str) -> None:
    """Set a booking's status.

    Raises ValueError for an invalid status or a booking that does not exist.
    """
    if new_status not in ALLOWED_STATUSES:
        raise ValueError(f"invalid status: {new_status!r}")
    existing = conn.execute("SELECT id FROM bookings WHERE id = ?", (booking_id,)).fetchone()
    if existing is None:
        raise ValueError(f"no booking with id {booking_id!r}")
    conn.execute("UPDATE bookings SET status = ? WHERE id = ?", (new_status, booking_id))
    conn.commit()


def count_bookings_by_status(conn: sqlite3.Connection) -> dict:
    """Return {status: number of bookings}; statuses with no bookings are omitted."""
    rows = conn.execute(
        # GROUP BY produces one row per status that actually exists, so zero-count statuses are omitted.
        "SELECT status, COUNT(*) as n FROM bookings GROUP BY status"
    ).fetchall()
    return {row["status"]: row["n"] for row in rows}
