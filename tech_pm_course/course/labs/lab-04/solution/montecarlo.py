"""Lab 04 — Monte Carlo cost-risk simulation (reference solution).

A line item is a dict:
    {"name": "POS hardware", "optimistic": 1.1e6, "most_likely": 1.3e6, "pessimistic": 1.8e6}
Requires optimistic <= most_likely <= pessimistic.
Standard library only (random, statistics, math).
"""
from __future__ import annotations

import math
import random
import statistics


class SimError(ValueError):
    """Raised for a malformed line item or an unknown distribution."""


def _o_m_p(item: dict) -> tuple[float, float, float]:
    """Read one line item's three estimates as floats and check they are in order. Returns (optimistic, most_likely, pessimistic)."""
    o = float(item["optimistic"])
    m = float(item["most_likely"])
    p = float(item["pessimistic"])
    # The three-point estimate only makes sense when the numbers are in order.
    if not (o <= m <= p):
        raise SimError(f"need optimistic <= most_likely <= pessimistic, got {(o, m, p)}")
    return o, m, p


def sample_triangular(rng: random.Random, o: float, m: float, p: float) -> float:
    """One random cost drawn from a triangular distribution that peaks at the most-likely value."""
    # When the best and worst case are equal there is nothing to randomise.
    if o == p:
        return o
    # Python's argument order is (low, high, mode), so the most-likely value m comes last.
    return rng.triangular(o, p, m)  # Python signature: triangular(low, high, mode)


def sample_pert(rng: random.Random, o: float, m: float, p: float, lamb: float = 4.0) -> float:
    """Beta-PERT: weights the most-likely value more heavily than a triangular."""
    if o == p:
        return o
    # PERT is a beta distribution stretched over [o, p]; lamb (4 is the standard) controls how strongly it favours the most-likely value.
    span = p - o
    alpha = 1.0 + lamb * (m - o) / span
    beta = 1.0 + lamb * (p - m) / span
    return o + rng.betavariate(alpha, beta) * span


_SAMPLERS = {"triangular": sample_triangular, "pert": sample_pert}


def percentile(sorted_values: list[float], q: float) -> float:
    """q in [0, 100]; linear interpolation between closest ranks."""
    # Position in the sorted list as a fractional index, e.g. 0.8 x (n - 1) for the 80th percentile.
    if not sorted_values:
        raise SimError("no values")
    if q <= 0:
        return sorted_values[0]
    if q >= 100:
        return sorted_values[-1]
    idx = (len(sorted_values) - 1) * q / 100.0
    lo = math.floor(idx)
    hi = math.ceil(idx)
    # Exactly on a data point, no blending needed.
    if lo == hi:
        return sorted_values[lo]
    # Otherwise blend the two neighbouring values by how far the index is between them.
    frac = idx - lo
    return sorted_values[lo] * (1 - frac) + sorted_values[hi] * frac


def _run(line_items, iterations, seed, dist):
    """Run the simulation: each iteration draws one cost for every line item and adds them up.

    Returns (totals, per_item): the project total of every iteration, and the list of draws for each item.
    The same seed always gives the same numbers.
    """
    # Check the distribution name and every line item before simulating.
    if dist not in _SAMPLERS:
        raise SimError(f"unknown distribution {dist!r}; use 'triangular' or 'pert'")
    omp = [_o_m_p(it) for it in line_items]
    sampler = _SAMPLERS[dist]
    # A private random generator seeded for repeatable results (the global random state is never touched).
    rng = random.Random(seed)
    per_item = [[] for _ in line_items]
    totals = []
    for _ in range(iterations):
        total = 0.0
        for i, (o, m, p) in enumerate(omp):
            v = sampler(rng, o, m, p)
            per_item[i].append(v)
            total += v
        totals.append(total)
    return totals, per_item


def simulate(line_items: list[dict], iterations: int = 10_000,
             seed: int = 42, dist: str = "triangular") -> dict:
    """Simulate the total project cost many times and summarise it.

    Returns the mean, standard deviation, minimum, maximum and the 10th, 50th, 80th and 90th percentiles (p10 ... p90).
    A p80 of X means 80% of the simulated projects cost X or less.
    """
    totals, _ = _run(line_items, iterations, seed, dist)
    ordered = sorted(totals)
    return {
        "iterations": iterations,
        "mean": statistics.fmean(ordered),
        "stdev": statistics.pstdev(ordered),
        "min": ordered[0],
        "max": ordered[-1],
        "p10": percentile(ordered, 10),
        "p50": percentile(ordered, 50),
        "p80": percentile(ordered, 80),
        "p90": percentile(ordered, 90),
    }


def contingency(sim_result: dict, base_estimate: float, at: str = "p80") -> float:
    """How much reserve the chosen confidence level implies over a point estimate."""
    if at not in sim_result:
        raise SimError(f"{at!r} not in simulation result")
    return sim_result[at] - base_estimate


def _pearson(xs: list[float], ys: list[float]) -> float:
    """Pearson correlation between two equal-length lists: +1 moves together, -1 moves opposite, 0 unrelated."""
    n = len(xs)
    mx = statistics.fmean(xs)
    my = statistics.fmean(ys)
    sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    sxx = sum((x - mx) ** 2 for x in xs)
    syy = sum((y - my) ** 2 for y in ys)
    # A constant list has no spread, so correlation is defined as 0 rather than dividing by zero.
    if sxx == 0 or syy == 0:
        return 0.0
    return sxy / math.sqrt(sxx * syy)


def sensitivity(line_items: list[dict], iterations: int = 10_000,
                seed: int = 42, dist: str = "triangular") -> list[dict]:
    """Tornado ranking: correlation of each input's sampled value with the total,
    sorted by absolute correlation, descending.
    """
    # An input that drives the total more has a larger correlation; this ranking is the "tornado" chart order.
    totals, per_item = _run(line_items, iterations, seed, dist)
    rows = []
    for i, item in enumerate(line_items):
        rows.append({
            "name": item.get("name", f"item{i}"),
            "correlation": _pearson(per_item[i], totals),
        })
    rows.sort(key=lambda r: abs(r["correlation"]), reverse=True)
    return rows
