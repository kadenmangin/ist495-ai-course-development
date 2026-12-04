"""Autograder for Lab 04. Do not edit."""
import importlib.util
import os

import pytest

# Find the student's file and the reference solution, and load whichever applies (GRADE_SOLUTION=1 forces the solution).
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "montecarlo.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "montecarlo.py")
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Import the chosen file by path under a private name.
_spec = importlib.util.spec_from_file_location("mc_under_test", _PATH)
mc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mc)

# Three line items with optimistic / most likely / pessimistic costs, used by several tests below.
ITEMS = [
    {"name": "hardware", "optimistic": 1_100_000, "most_likely": 1_300_000, "pessimistic": 1_800_000},
    {"name": "software", "optimistic": 900_000, "most_likely": 1_150_000, "pessimistic": 1_600_000},
    {"name": "rollout", "optimistic": 700_000, "most_likely": 950_000, "pessimistic": 1_600_000},
]


def test_percentile_interpolates():
    """Percentiles are found by interpolating between neighbouring sorted values, and 0 / 100 give the ends."""
    vals = [0, 10, 20, 30, 40]
    assert mc.percentile(vals, 0) == 0
    assert mc.percentile(vals, 100) == 40
    assert mc.percentile(vals, 50) == 20
    assert mc.percentile(vals, 25) == pytest.approx(10)
    assert mc.percentile(vals, 75) == pytest.approx(30)


def test_deterministic_with_seed():
    """The same seed gives exactly the same result (the simulation is repeatable)."""
    a = mc.simulate(ITEMS, iterations=5000, seed=7)
    b = mc.simulate(ITEMS, iterations=5000, seed=7)
    assert a == b


def test_seed_changes_result():
    """Different seeds give different results, so the seed really is used."""
    a = mc.simulate(ITEMS, iterations=5000, seed=1)
    b = mc.simulate(ITEMS, iterations=5000, seed=2)
    assert a["p50"] != b["p50"]


def test_percentiles_monotonic():
    """Percentiles never decrease: min <= p10 <= p50 <= p80 <= p90 <= max."""
    r = mc.simulate(ITEMS, iterations=20_000, seed=42)
    assert r["min"] <= r["p10"] <= r["p50"] <= r["p80"] <= r["p90"] <= r["max"]


def test_mean_near_analytic_triangular():
    """The simulated mean is close to the exact mean of a triangular distribution."""
    # E[triangular] = (o + m + p) / 3 ; sum across items
    analytic = sum((i["optimistic"] + i["most_likely"] + i["pessimistic"]) / 3 for i in ITEMS)
    r = mc.simulate(ITEMS, iterations=40_000, seed=42, dist="triangular")
    assert r["mean"] == pytest.approx(analytic, rel=0.02)


def test_degenerate_items_have_zero_spread():
    """Items with no uncertainty (optimistic = most likely = pessimistic) produce a fixed total and zero spread."""
    fixed = [
        {"name": "a", "optimistic": 5, "most_likely": 5, "pessimistic": 5},
        {"name": "b", "optimistic": 10, "most_likely": 10, "pessimistic": 10},
    ]
    r = mc.simulate(fixed, iterations=1000, seed=3)
    assert r["mean"] == pytest.approx(15)
    assert r["stdev"] == pytest.approx(0)
    assert r["p10"] == r["p90"] == 15


def test_pert_weights_mode_more_than_triangular():
    """PERT leans toward the most-likely value more than triangular, so a right-skewed item has a lower mean."""
    # asymmetric item: triangular mean = 110/3 ~ 36.67 ; PERT mean = (0+40+100)/6 ~ 23.33
    skewed = [{"name": "x", "optimistic": 0, "most_likely": 10, "pessimistic": 100}]
    tri = mc.simulate(skewed, iterations=40_000, seed=9, dist="triangular")["mean"]
    prt = mc.simulate(skewed, iterations=40_000, seed=9, dist="pert")["mean"]
    assert prt < tri
    assert prt == pytest.approx(23.33, abs=3.0)


def test_contingency():
    """Contingency is the chosen percentile minus the base estimate."""
    r = mc.simulate(ITEMS, iterations=20_000, seed=42)
    base = 3_400_000
    assert mc.contingency(r, base, at="p80") == pytest.approx(r["p80"] - base)


def test_sensitivity_ranks_widest_first():
    """The input with the widest range ranks first in the sensitivity (tornado) list; a fixed input has zero correlation."""
    items = [
        {"name": "wide", "optimistic": 0, "most_likely": 50, "pessimistic": 100},
        {"name": "narrow", "optimistic": 20, "most_likely": 21, "pessimistic": 22},
        {"name": "fixed", "optimistic": 10, "most_likely": 10, "pessimistic": 10},
    ]
    ranking = mc.sensitivity(items, iterations=15_000, seed=5)
    assert ranking[0]["name"] == "wide"
    assert abs(ranking[0]["correlation"]) > abs(ranking[1]["correlation"])
    # a fixed item has no correlation with the total
    fixed_row = next(r for r in ranking if r["name"] == "fixed")
    assert fixed_row["correlation"] == pytest.approx(0.0, abs=1e-9)


def test_bad_item_raises():
    """Estimates in the wrong order (optimistic above most likely) raise SimError."""
    with pytest.raises(mc.SimError):
        mc.simulate([{"optimistic": 10, "most_likely": 5, "pessimistic": 8}], iterations=10)


def test_unknown_distribution_raises():
    """An unknown distribution name raises SimError."""
    with pytest.raises(mc.SimError):
        mc.simulate(ITEMS, iterations=10, dist="normal")
