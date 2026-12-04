# Lab 05 — Scrum Metrics & Burndown

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 12 · **Tied to:** Weeks 10–11

## Background

Velocity, burndown, and burnup are the numbers a Scrum team and its stakeholders actually watch. This lab builds them: average and rolling velocity, a sprint forecast, the ideal-vs-actual burndown line, the release burnup (two lines), and a scope-change detector. The autograder uses the **Week 10 quiz** and **Final exam Problem B** numbers.

## What to implement

Edit `starter/scrum.py`:

| Function | Does |
|---|---|
| `average_velocity`, `velocity_range` | summary of accepted-points history |
| `rolling_velocity(history, window=3)` | trailing average, one value per sprint |
| `forecast_sprints(backlog, avg_velocity)` | `ceil(backlog / velocity)` |
| `ideal_burndown(committed, sprint_days)` | straight line to 0, length `sprint_days + 1` |
| `actual_burndown(committed, daily_completed, daily_scope_added=None)` | remaining after each day |
| `sprint_burndown(...)` | ideal + actual + `final_remaining` + `goal_met` |
| `burnup(sprints)` | cumulative completed line + scope line + remaining |
| `flag_scope_changes(scope_series)` | sprints where total scope grew |

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-05/tests -v
```

## Submit

- `starter/scrum.py`
- `WRITEUP.md` (≈ ½ page): given a burndown that stays flat until a cliff on the last day, what does that tell you about the team's Definition of Done? Why does a **burnup** reveal a mid-sprint scope addition that a **burndown** hides? AI-use note if applicable.

## Rubric

See `rubric.md`.
