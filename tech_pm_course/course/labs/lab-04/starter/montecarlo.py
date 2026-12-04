"""Lab 04 — Monte Carlo cost-risk simulation.

A line item is a dict:
    {"name": "POS hardware", "optimistic": 1.1e6, "most_likely": 1.3e6, "pessimistic": 1.8e6}
Requires optimistic <= most_likely <= pessimistic.
Standard library only: random, statistics, math.

Implement every function. Run:  pytest labs/lab-04/tests -v
"""
from __future__ import annotations

import math
import random
import statistics

# Starter file for Lab 04. Replace each `raise NotImplementedError` with working code; the docstrings say what every function must do.

class SimError(ValueError):
    """Raised for a malformed line item or an unknown distribution."""


def sample_triangular(rng: random.Random, o: float, m: float, p: float) -> float:
    """One draw from a triangular(low=o, high=p, mode=m). If o == p, return o.
    Hint: random.Random.triangular(low, high, mode).
    """
    raise NotImplementedError


def sample_pert(rng: random.Random, o: float, m: float, p: float, lamb: float = 4.0) -> float:
    """One draw from a beta-PERT distribution:
        span  = p - o
        alpha = 1 + lamb * (m - o) / span
        beta  = 1 + lamb * (p - m) / span
        draw  = o + rng.betavariate(alpha, beta) * span
    If o == p, return o.
    """
    raise NotImplementedError


def percentile(sorted_values: list[float], q: float) -> float:
    """q in [0, 100]. Linear interpolation between the two closest ranks.
    q <= 0 -> first value; q >= 100 -> last value. Raise SimError on empty input.
    """
    raise NotImplementedError


def simulate(line_items: list[dict], iterations: int = 10_000,
             seed: int = 42, dist: str = "triangular") -> dict:
    """Run `iterations` trials. Each trial sums one sample per line item.
    Use random.Random(seed) so results are reproducible.
    Return {"iterations", "mean", "stdev", "min", "max", "p10", "p50", "p80", "p90"}
    (stdev is the population standard deviation).
    Raise SimError on a bad item or an unknown `dist` ("triangular" or "pert").
    """
    raise NotImplementedError


def contingency(sim_result: dict, base_estimate: float, at: str = "p80") -> float:
    """sim_result[at] - base_estimate. Raise SimError if `at` is not a key."""
    raise NotImplementedError


def sensitivity(line_items: list[dict], iterations: int = 10_000,
                seed: int = 42, dist: str = "triangular") -> list[dict]:
    """For each line item, the Pearson correlation between its sampled values and
    the trial totals. Return [{"name", "correlation"}, ...] sorted by absolute
    correlation, descending. A constant (zero-variance) item has correlation 0.0.
    """
    raise NotImplementedError
