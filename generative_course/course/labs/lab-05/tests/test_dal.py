"""Autograder for Lab 05. Do not edit.

Imports the student's module from ../starter (or the reference solution when
GRADE_SOLUTION=1 is set). Each test gets its own throwaway in-memory SQLite
database, so tests cannot affect one another. The email addresses are made-up
examples. Run with pytest.
"""
import importlib.util
import os

import pytest

# Find the starter/solution files relative to this test file.
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "dal.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "dal.py")
# Choose the file to grade: the solution if GRADE_SOLUTION=1, otherwise the student
# starter (falling back to the solution when no starter exists).
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Load that file as a module by path, since it is not on the import path.
_spec = importlib.util.spec_from_file_location("dal_under_test", _PATH)
dal = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dal)


@pytest.fixture
def conn():
    """Pytest fixture: give each test a fresh, empty in-memory database with the schema created.

    The connection is closed after the test finishes.
    """
    c = dal.connect(":memory:")
    dal.init_schema(c)
    yield c
    c.close()


# The tests below are grouped by table: members first, then bookings.
# ---- members ----

def test_create_and_get_member(conn):
    """A created member can be read back with the same data."""
    mid = dal.create_member(conn, "Alex Rivera", "alex@example.com")
    member = dal.get_member(conn, mid)
    assert member == {"id": mid, "name": "Alex Rivera", "email": "alex@example.com"}


def test_get_member_missing_returns_none(conn):
    """Looking up an unknown id returns None rather than raising."""
    assert dal.get_member(conn, 999) is None


def test_create_member_rejects_empty_fields(conn):
    """Empty names or emails are rejected."""
    with pytest.raises(ValueError):
        dal.create_member(conn, "", "a@example.com")
    with pytest.raises(ValueError):
        dal.create_member(conn, "Alex", "")


def test_create_member_rejects_duplicate_email(conn):
    """Two members cannot share an email address."""
    dal.create_member(conn, "Alex Rivera", "alex@example.com")
    with pytest.raises(ValueError):
        dal.create_member(conn, "Someone Else", "alex@example.com")


def test_update_member_email(conn):
    """Changing a member's email is saved."""
    mid = dal.create_member(conn, "Alex Rivera", "alex@example.com")
    dal.update_member_email(conn, mid, "alex.rivera@example.com")
    assert dal.get_member(conn, mid)["email"] == "alex.rivera@example.com"


def test_update_member_email_missing_member_raises(conn):
    """Updating a member that does not exist raises an error."""
    with pytest.raises(ValueError):
        dal.update_member_email(conn, 999, "new@example.com")


def test_update_member_email_rejects_duplicate(conn):
    """A member cannot take an email that belongs to someone else."""
    dal.create_member(conn, "Alex Rivera", "alex@example.com")
    mid2 = dal.create_member(conn, "Sam Lee", "sam@example.com")
    with pytest.raises(ValueError):
        dal.update_member_email(conn, mid2, "alex@example.com")


def test_delete_member_without_bookings(conn):
    """A member with no bookings can be deleted."""
    mid = dal.create_member(conn, "Alex Rivera", "alex@example.com")
    dal.delete_member(conn, mid)
    assert dal.get_member(conn, mid) is None


def test_delete_member_with_bookings_raises(conn):
    """A member who still has bookings cannot be deleted."""
    mid = dal.create_member(conn, "Alex Rivera", "alex@example.com")
    dal.create_booking(conn, mid, "HIIT Circuit", "Confirmed")
    with pytest.raises(ValueError):
        dal.delete_member(conn, mid)


def test_delete_member_missing_raises(conn):
    """Deleting a member that does not exist raises an error."""
    with pytest.raises(ValueError):
        dal.delete_member(conn, 999)


# ---- bookings ----

def test_create_booking_and_list(conn):
    """Bookings are listed in creation order and default to the "Requested" status."""
    mid = dal.create_member(conn, "Alex Rivera", "alex@example.com")
    bid1 = dal.create_booking(conn, mid, "HIIT Circuit", "Confirmed")
    bid2 = dal.create_booking(conn, mid, "Yoga Flow")
    bookings = dal.list_bookings_for_member(conn, mid)
    assert [b["id"] for b in bookings] == [bid1, bid2]
    assert bookings[1]["status"] == "Requested"


def test_create_booking_unknown_member_raises(conn):
    """A booking cannot be created for a member that does not exist."""
    with pytest.raises(ValueError):
        dal.create_booking(conn, 999, "HIIT Circuit")


def test_create_booking_invalid_status_raises(conn):
    """A status outside the allowed list is rejected."""
    mid = dal.create_member(conn, "Alex Rivera", "alex@example.com")
    with pytest.raises(ValueError):
        dal.create_booking(conn, mid, "HIIT Circuit", "NotAStatus")


def test_list_bookings_empty_for_member_with_none(conn):
    """A member with no bookings gets an empty list."""
    mid = dal.create_member(conn, "Alex Rivera", "alex@example.com")
    assert dal.list_bookings_for_member(conn, mid) == []


def test_update_booking_status(conn):
    """Changing a booking's status is saved."""
    mid = dal.create_member(conn, "Alex Rivera", "alex@example.com")
    bid = dal.create_booking(conn, mid, "HIIT Circuit")
    dal.update_booking_status(conn, bid, "Confirmed")
    bookings = dal.list_bookings_for_member(conn, mid)
    assert bookings[0]["status"] == "Confirmed"


def test_update_booking_status_missing_raises(conn):
    """Updating a booking that does not exist raises an error."""
    with pytest.raises(ValueError):
        dal.update_booking_status(conn, 999, "Confirmed")


def test_update_booking_status_invalid_raises(conn):
    """Changing a booking to an invalid status is rejected."""
    mid = dal.create_member(conn, "Alex Rivera", "alex@example.com")
    bid = dal.create_booking(conn, mid, "HIIT Circuit")
    with pytest.raises(ValueError):
        dal.update_booking_status(conn, bid, "NotAStatus")


def test_count_bookings_by_status(conn):
    """Counts are grouped by status, and statuses with no bookings are left out."""
    mid = dal.create_member(conn, "Alex Rivera", "alex@example.com")
    dal.create_booking(conn, mid, "HIIT Circuit", "Confirmed")
    dal.create_booking(conn, mid, "Yoga Flow", "Confirmed")
    dal.create_booking(conn, mid, "Spin", "Cancelled")
    counts = dal.count_bookings_by_status(conn)
    assert counts == {"Confirmed": 2, "Cancelled": 1}
