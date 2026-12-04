"""Lab 00 — reference solution."""
# Reference solution for the Lab 00 starter file. Students never see this file; the autograder can be pointed at it
# (GRADE_SOLUTION=1) to prove the tests are passable.


def is_project(is_temporary: bool, is_unique: bool) -> bool:
    """Return True only when the endeavor is both temporary and produces a unique result (the textbook definition of a project)."""
    # bool() turns any truthy input (1, "yes") into True or False so the result is always a real bool.
    return bool(is_temporary) and bool(is_unique)


def percent_complete(completed: int, total: int) -> float:
    """Return completed / total as a percentage (a float from 0.0 to 100.0).

    Raises ValueError for a non-positive total, a negative completed count, or completed greater than total.
    """
    # Reject impossible inputs first: you cannot divide by zero, and "done" work cannot be negative or exceed the whole.
    if total <= 0:
        raise ValueError("total must be positive")
    if completed < 0:
        raise ValueError("completed must be non-negative")
    if completed > total:
        raise ValueError("completed cannot exceed total")
    # 100.0 (a float) makes the result a float even when both inputs are integers.
    return 100.0 * completed / total
