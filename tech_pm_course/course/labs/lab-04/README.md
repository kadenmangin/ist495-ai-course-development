# Lab 04 — Monte Carlo Risk Simulation

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 11 · **Tied to:** Weeks 9 & 11

## Background

A deterministic budget is a single guess. A Monte Carlo simulation samples every uncertain line item thousands of times and gives you a **distribution** — a P50, a P80 you can commit to, and a **tornado / sensitivity** ranking that tells you which inputs to spend risk-reduction effort on. You will build that engine with only the standard library.

## Data model

```python
line_items = [
  {"name": "hardware", "optimistic": 1_100_000, "most_likely": 1_300_000, "pessimistic": 1_800_000},
  {"name": "software", "optimistic":   900_000, "most_likely": 1_150_000, "pessimistic": 1_600_000},
]
```

## What to implement

Edit `starter/montecarlo.py`:

| Function | Does |
|---|---|
| `sample_triangular(rng, o, m, p)` | one triangular draw (`rng.triangular(o, p, m)`) |
| `sample_pert(rng, o, m, p, lamb=4)` | one beta-PERT draw (formula in the docstring) |
| `percentile(sorted_values, q)` | interpolated percentile, `q` in 0–100 |
| `simulate(items, iterations, seed, dist)` | run trials; return mean/stdev/min/max/p10/p50/p80/p90; **seeded and reproducible** |
| `contingency(result, base, at="p80")` | `result[at] - base` |
| `sensitivity(items, ...)` | Pearson correlation of each input with the total, sorted by \|r\| desc |

**Reproducibility matters:** `simulate(items, seed=7)` called twice must return identical dicts. Build one `random.Random(seed)` and draw from it.

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-04/tests -v
```

(Uses up to 40,000 iterations; takes ~0.3 s.)

## Submit

- `starter/montecarlo.py`
- `WRITEUP.md` (≈ ½–1 page): run the simulation on the four uncertain cost lines from your Assignment 4 (make up O/M/P if you didn't dollarize them), report P50 and P80, state the contingency P80 implies over the sum of most-likely values, and name the top sensitivity driver. Triangular vs. PERT — which did you use and why? AI-use note if applicable.

## Rubric

See `rubric.md`.
