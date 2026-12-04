"""Lab 00 — reference solution.

This is the instructor's finished version of the two small helpers that students
write in ../starter/sad_toolkit.py. The autograder in ../tests can be pointed at
this file (set GRADE_SOLUTION=1) to prove the tests themselves are correct.
"""


def is_use_case(is_complete_interaction: bool, delivers_value: bool) -> bool:
    """Return True only when the interaction is complete AND delivers value to an actor."""
    # bool() normalizes truthy inputs so the result is always a real True/False.
    return bool(is_complete_interaction) and bool(delivers_value)


def instability(ce: int, ca: int) -> float:
    """Return the instability metric I = Ce / (Ce + Ca) for a module.

    ce is the number of outgoing dependencies (efferent coupling) and ca the number
    of incoming ones (afferent coupling). Raises ValueError for negative counts or
    when both are zero, because the ratio is undefined for an isolated module.
    """
    # Reject impossible (negative) dependency counts first.
    if ce < 0:
        raise ValueError("ce must be non-negative")
    if ca < 0:
        raise ValueError("ca must be non-negative")
    # With no dependencies in either direction we would divide by zero.
    if ce + ca == 0:
        raise ValueError("instability is undefined when ce + ca == 0")
    # "/" is true division in Python 3, so this is always a float in [0, 1].
    return ce / (ce + ca)
