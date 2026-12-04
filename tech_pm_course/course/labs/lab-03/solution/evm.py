"""Lab 03 — Earned Value Management tracker (reference solution).

Inputs are the four EVM primitives at a status date:
    BAC  budget at completion
    PV   planned value (budgeted cost of work scheduled)
    EV   earned value  (budgeted cost of work performed)
    AC   actual cost   (actual cost of work performed)
"""
from __future__ import annotations

import math


class EVMError(ValueError):
    """Raised for inputs that make a metric undefined (e.g. AC = 0)."""


def _check(bac: float, pv: float, ev: float, ac: float) -> None:
    """Reject inputs that would make an index undefined: non-positive BAC, PV or AC (division by zero), or negative EV."""
    if bac <= 0:
        raise EVMError("BAC must be positive")
    if pv <= 0:
        raise EVMError("PV must be positive to compute SPI")
    if ac <= 0:
        raise EVMError("AC must be positive to compute CPI")
    if ev < 0:
        raise EVMError("EV cannot be negative")


def variances(bac: float, pv: float, ev: float, ac: float) -> dict:
    """Cost and schedule variances (cv, sv) and indexes (cpi, spi).

    A negative variance, or an index below 1.0, means over budget or behind schedule.
    """
    _check(bac, pv, ev, ac)
    return {
        "cv": ev - ac,
        "sv": ev - pv,
        "cpi": ev / ac,
        "spi": ev / pv,
    }


def forecasts(bac: float, pv: float, ev: float, ac: float) -> dict:
    """Forecast the final cost (EAC) three ways, plus the remaining cost and efficiency needed to finish.

    Returns eac_atypical (today's variance is a one-off), eac_cpi (the cost trend continues), eac_cpi_spi (cost and schedule
    trends both continue), etc_cpi (estimate to complete), vac_cpi (variance at completion) and tcpi_bac / tcpi_eac (the
    cost efficiency needed from now on to hit the budget, or the new estimate).
    """
    _check(bac, pv, ev, ac)
    cpi = ev / ac
    spi = ev / pv
    # EAC = Estimate At Completion, the predicted total cost when the project ends.
    eac_cpi = bac / cpi
    eac_atypical = ac + (bac - ev)
    eac_cpi_spi = ac + (bac - ev) / (cpi * spi)
    # TCPI = To-Complete Performance Index: work left divided by money left. math.inf if no money is left.
    tcpi_bac = (bac - ev) / (bac - ac) if bac != ac else math.inf
    tcpi_eac = (bac - ev) / (eac_cpi - ac) if eac_cpi != ac else math.inf
    return {
        "eac_atypical": eac_atypical,      # current variance is a one-off
        "eac_cpi": eac_cpi,                # CPI trend continues
        "eac_cpi_spi": eac_cpi_spi,        # CPI and SPI both continue
        "etc_cpi": eac_cpi - ac,
        "vac_cpi": bac - eac_cpi,
        "tcpi_bac": tcpi_bac,
        "tcpi_eac": tcpi_eac,
    }


def assess(bac: float, pv: float, ev: float, ac: float) -> dict:
    """Plain-language status: cost (under/over/on budget), schedule (ahead/behind/on schedule) and whether the BAC is still realistic."""
    v = variances(bac, pv, ev, ac)
    f = forecasts(bac, pv, ev, ac)

    # band: values within half a percent of 1.0 count as "on" target.
    def band(x, lo=0.995, hi=1.005):
        return "on" if lo <= x <= hi else ("favorable" if x > hi else "unfavorable")

    cost_status = {"favorable": "under_budget", "unfavorable": "over_budget", "on": "on_budget"}[band(v["cpi"])]
    sched_status = {"favorable": "ahead", "unfavorable": "behind", "on": "on_schedule"}[band(v["spi"])]
    # Hitting BAC is "credible" only if we are roughly on cost now AND the
    # required to-complete index is not a big stretch above 1.0.
    # 0.95 = cost performance within 5% of plan; 1.10 = finishing on budget would need at most 10% better efficiency than 1.0.
    bac_credible = v["cpi"] >= 0.95 and f["tcpi_bac"] <= 1.10
    return {
        "cost_status": cost_status,
        "schedule_status": sched_status,
        "bac_credible": bool(bac_credible),
    }


def from_tasks(tasks: list[dict]) -> dict:
    """Roll up work-package rows into BAC/EV/AC.

    Each task: {"budget": float, "pct_complete": 0..1, "actual_cost": float}.
    (PV needs a schedule, so it is supplied separately to the other functions.)
    Returns {"bac", "ev", "ac"}.
    """
    bac = ev = ac = 0.0
    for t in tasks:
        b = float(t["budget"])
        pct = float(t["pct_complete"])
        if not 0.0 <= pct <= 1.0:
            raise EVMError(f"pct_complete must be in [0, 1], got {pct}")
        bac += b
        ev += b * pct
        ac += float(t["actual_cost"])
    return {"bac": bac, "ev": ev, "ac": ac}


def _money(x: float) -> str:
    """Format a money amount as $1,234 (no cents); infinity (an undefined value) shows as n/a."""
    if x == math.inf:
        return "n/a"
    return f"${x:,.0f}"


def status_report(bac: float, pv: float, ev: float, ac: float,
                  as_of: str = "", title: str = "Project") -> str:
    """Build a small fixed-width text report of all the EVM numbers for a status date; as_of and title are optional labels."""
    v = variances(bac, pv, ev, ac)
    f = forecasts(bac, pv, ev, ac)
    a = assess(bac, pv, ev, ac)
    lines = [
        f"EVM Status Report — {title}" + (f" (as of {as_of})" if as_of else ""),
        "-" * 52,
        f"BAC {_money(bac)}   PV {_money(pv)}   EV {_money(ev)}   AC {_money(ac)}",
        f"CV  {_money(v['cv'])}      SV  {_money(v['sv'])}",
        f"CPI {v['cpi']:.2f}            SPI {v['spi']:.2f}",
        f"EAC (CPI trend)     {_money(f['eac_cpi'])}",
        f"EAC (one-off var)   {_money(f['eac_atypical'])}",
        f"EAC (CPI x SPI)     {_money(f['eac_cpi_spi'])}",
        f"VAC (CPI trend)     {_money(f['vac_cpi'])}",
        f"TCPI to BAC         {f['tcpi_bac']:.2f}",
        "-" * 52,
        f"Cost: {a['cost_status']}   Schedule: {a['schedule_status']}   "
        f"Hitting BAC credible: {'yes' if a['bac_credible'] else 'no'}",
    ]
    return "\n".join(lines)
