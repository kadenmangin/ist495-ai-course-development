"""Autograder for Lab 00. Do not edit.

Imports the student's module from ../starter, falling back to ../solution
so the instructor can run this file against the reference solution.

Run with pytest. Setting the environment variable GRADE_SOLUTION=1 forces the
tests to load the reference solution instead of the student starter.
"""
import importlib.util
import os

import pytest

# Locate the starter and solution files relative to this test file, so the tests
# work no matter which directory pytest is launched from.
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "sad_toolkit.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "sad_toolkit.py")
# Prefer the student starter; fall back to the solution if there is no starter.
_PATH = _STARTER if os.path.exists(_STARTER) else _SOLUTION
# Instructor override: grade the reference solution explicitly.
if os.environ.get("GRADE_SOLUTION") == "1":
    _PATH = _SOLUTION

# Load the chosen file as a module by path (it is not on sys.path, so a normal
# import statement would not find it).
_spec = importlib.util.spec_from_file_location("sad_toolkit_under_test", _PATH)
mod = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mod)


def test_is_use_case_both_true():
    """A complete interaction that delivers value is a use case."""
    assert mod.is_use_case(True, True) is True


def test_is_use_case_one_false():
    """If either condition is missing, it is not a use case (all other combinations)."""
    assert mod.is_use_case(True, False) is False
    assert mod.is_use_case(False, True) is False
    assert mod.is_use_case(False, False) is False


def test_instability_basic():
    """Check the formula Ce / (Ce + Ca) on a typical case and both extremes (0.0 and 1.0)."""
    assert mod.instability(3, 1) == 0.75
    assert mod.instability(0, 10) == 0.0
    assert mod.instability(10, 0) == 1.0


def test_instability_returns_float():
    """The result must be a float, not an int or a fraction object."""
    assert isinstance(mod.instability(1, 3), float)


def test_instability_rejects_negative():
    """Negative dependency counts are invalid and must raise ValueError."""
    with pytest.raises(ValueError):
        mod.instability(-1, 3)
    with pytest.raises(ValueError):
        mod.instability(3, -1)


def test_instability_rejects_isolated_module():
    """Ce = Ca = 0 would divide by zero, so it must raise ValueError instead."""
    with pytest.raises(ValueError):
        mod.instability(0, 0)
