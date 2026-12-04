# Lab 06 — Stakeholder Analysis & Comms-Plan Generator

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 14 · **Tied to:** Week 12

## Background

The lightest lab: pure data processing, no new algorithm. You turn a list of stakeholders into a power–interest classification, a salience class, an engagement gap, a communications-plan table, and a channel count — the machinery behind Assignment 5. The autograder checks `channel_count(14) == 91` and `channel_count(18) == 153`, the same figures you computed by hand in that assignment.

## What to implement

Edit `starter/stakeholders.py`:

| Function | Does |
|---|---|
| `power_interest_quadrant(power, interest)` | `manage_closely` / `keep_satisfied` / `keep_informed` / `monitor` |
| `salience(power, legitimacy, urgency)` | the 7 Mitchell-Agle-Wood classes + `non_stakeholder` |
| `engagement_gap(current, desired)` | signed step count on `unaware → leading` |
| `channel_count(n)` | `n(n-1)//2` |
| `comms_plan(stakeholders)` | one row per stakeholder: name, quadrant, method, frequency |
| `analyze(stakeholders)` | full report + `priority_actions` sorted by gap then quadrant |

`power` / `interest` accept `"high"`/`"low"` or a 1–5 number (≥ 3 is high).

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-06/tests -v
```

## Submit

- `starter/stakeholders.py`
- `WRITEUP.md` (≈ ½ page): run `analyze` on your Assignment 5 stakeholder list (≥ 10 people). Does the tool's `priority_actions` order match the engagement moves you prioritized by hand? Where a plain power–interest read disagreed with the salience class (e.g., store associates), which did you trust and why? AI-use note if applicable.

## Rubric

See `rubric.md`.
