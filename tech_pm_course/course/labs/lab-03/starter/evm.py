"""Lab 03 — Earned Value Management tracker.

Inputs are the four EVM primitives at a status date:
    BAC  budget at completion
    PV   planned value
    EV   earned value
    AC   actual cost

Implement every function below. Run:  pytest labs/lab-03/tests -v
"""
from __future__ import annotations

import math

# Starter file for Lab 03. Replace each `raise NotImplementedError` with working code; the docstrings say what every function must do.

class EVMError(ValueError):
    """Raised for inputs that make a metric undefined (e.g. AC = 0)."""


def variances(bac: float, pv: float, ev: float, ac: float) -> dict:
    """Return {"cv", "sv", "cpi", "spi"}.
      cv = ev - ac,  sv = ev - pv,  cpi = ev / ac,  spi = ev / pv
    Raise EVMError if bac <= 0, pv <= 0, ac <= 0, or ev < 0.
    """
    raise NotImplementedError


def forecasts(bac: float, pv: float, ev: float, ac: float) -> dict:
    """Return a dict with:
      eac_atypical = ac + (bac - ev)                  # current variance is a one-off
      eac_cpi      = bac / cpi                         # CPI trend continues
      eac_cpi_spi  = ac + (bac - ev) / (cpi * spi)     # CPI and SPI both continue
      etc_cpi      = eac_cpi - ac
      vac_cpi      = bac - eac_cpi
      tcpi_bac     = (bac - ev) / (bac - ac)           # use math.inf if bac == ac
      tcpi_eac     = (bac - ev) / (eac_cpi - ac)       # use math.inf if eac_cpi == ac
    Same input validation as variances().
    """
    raise NotImplementedError


def assess(bac: float, pv: float, ev: float, ac: float) -> dict:
    """Return {"cost_status", "schedule_status", "bac_credible"} where
      cost_status     in {"under_budget", "on_budget", "over_budget"}   (from CPI)
      schedule_status in {"ahead", "on_schedule", "behind"}             (from SPI)
      bac_credible    = True iff CPI >= 0.95 AND tcpi_bac <= 1.10
    Treat CPI/SPI within +/-0.005 of 1.0 as "on".
    """
    raise NotImplementedError


def from_tasks(tasks: list[dict]) -> dict:
    """Roll up work-package rows into {"bac", "ev", "ac"}.
    Each task: {"budget", "pct_complete" (0..1), "actual_cost"}.
    bac = sum of budget;  ev = sum of budget * pct_complete;  ac = sum of actual_cost.
    Raise EVMError if any pct_complete is outside [0, 1].
    """
    raise NotImplementedError


def status_report(bac: float, pv: float, ev: float, ac: float,
                  as_of: str = "", title: str = "Project") -> str:
    """Return a human-readable multi-line report string. It must contain the
    title, the as_of text (if given), the CPI/SPI to two decimals, the
    EAC (CPI trend) formatted as $#,###, and a line stating whether hitting
    BAC is credible.
    """
    raise NotImplementedError
