"""Autograder for Lab 00. Do not edit.

Imports the student's module from ../starter, falling back to ../solution
so the instructor can run this file against the reference solution.
"""
import importlib.util
import os
import sys

import pytest

# Locate the student's file and the instructor's reference solution (this folder's siblings).
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "pm_toolkit.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "pm_toolkit.py")
# Use the student's file if it exists, otherwise the solution.
_PATH = _STARTER if os.path.exists(_STARTER) else _SOLUTION
# Setting GRADE_SOLUTION=1 forces the tests to run against the reference solution (used to check the tests themselves).
if os.environ.get("GRADE_SOLUTION") == "1":
    _PATH = _SOLUTION

# Load the chosen file as a module by path (it is not on the normal import path), under a private name so it cannot clash.
_spec = importlib.util.spec_from_file_location("pm_toolkit_under_test", _PATH)
mod = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mod)


def test_is_project_both_true():
    """is_project is True when both conditions are True."""
    assert mod.is_project(True, True) is True


def test_is_project_one_false():
    """is_project is False if either condition (or both) is False."""
    assert mod.is_project(True, False) is False
    assert mod.is_project(False, True) is False
    assert mod.is_project(False, False) is False


def test_percent_complete_basic():
    """percent_complete gives the expected percentage for ordinary inputs, including the 0% and 100% ends."""
    assert mod.percent_complete(1, 4) == 25.0
    assert mod.percent_complete(0, 10) == 0.0
    assert mod.percent_complete(10, 10) == 100.0


def test_percent_complete_returns_float():
    """percent_complete returns a float, not an int."""
    assert isinstance(mod.percent_complete(3, 4), float)


def test_percent_complete_rejects_bad_total():
    """A total of zero or less raises ValueError."""
    with pytest.raises(ValueError):
        mod.percent_complete(1, 0)
    with pytest.raises(ValueError):
        mod.percent_complete(1, -5)


def test_percent_complete_rejects_bad_completed():
    """A negative completed count, or one larger than the total, raises ValueError."""
    with pytest.raises(ValueError):
        mod.percent_complete(-1, 10)
    with pytest.raises(ValueError):
        mod.percent_complete(11, 10)
