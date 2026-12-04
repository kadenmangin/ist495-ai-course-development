# Lab 03 — Earned Value Management Tracker

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 9 · **Tied to:** Weeks 7 & 9

## Background

EVM turns "how much have we spent?" into "are we getting our money's worth, and where will we land?" You compute the variances and indices, then the family of forecasts (EAC under three assumptions, VAC, TCPI), and finally an assessment a steering committee can act on. The autograder's fixtures are the **Week 7 quiz** snapshot and the **midterm Problem C** snapshot.

## What to implement

Edit `starter/evm.py`:

| Function | Returns |
|---|---|
| `variances(bac, pv, ev, ac)` | `cv, sv, cpi, spi`; raises `EVMError` on non-positive BAC/PV/AC |
| `forecasts(bac, pv, ev, ac)` | `eac_atypical, eac_cpi, eac_cpi_spi, etc_cpi, vac_cpi, tcpi_bac, tcpi_eac` |
| `assess(bac, pv, ev, ac)` | `cost_status`, `schedule_status`, `bac_credible` (CPI ≥ 0.95 **and** TCPI-to-BAC ≤ 1.10) |
| `from_tasks(tasks)` | roll up `[{"budget","pct_complete","actual_cost"}, ...]` into `bac, ev, ac` |
| `status_report(...)` | a formatted multi-line string with the key numbers + the assessment |

### Formula reference

```
CV  = EV - AC          SV  = EV - PV
CPI = EV / AC          SPI = EV / PV
EAC (CPI trend)   = BAC / CPI
EAC (one-off var) = AC + (BAC - EV)
EAC (CPI x SPI)   = AC + (BAC - EV) / (CPI * SPI)
VAC = BAC - EAC
TCPI to BAC = (BAC - EV) / (BAC - AC)
```

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-03/tests -v
```

## Submit

- `starter/evm.py`
- `WRITEUP.md` (≈ ½ page): when you'd report each of the three EACs; what your `bac_credible` rule would say about a project at CPI 0.90 / TCPI 1.15, and whether you agree with that call; AI-use note if applicable.

## Rubric

See `rubric.md`.
