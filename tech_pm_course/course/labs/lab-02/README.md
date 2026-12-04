# Lab 02 — Critical Path Method Engine

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 6 · **Tied to:** Weeks 5–6 (Schedule Management)

## Background

You built the forward pass, backward pass, float, and critical path by hand in Week 5 and Assignment 3. This lab turns that procedure into code — the engine every scheduling tool runs. Two of the autograder's fixture networks are **the Week 5 quiz network and the Assignment 3 network**, so a passing lab also checks your hand calculations.

## Data model

```python
activities = [
    {"id": "A", "duration": 4, "predecessors": []},
    {"id": "B", "duration": 6, "predecessors": ["A"]},
    {"id": "C", "duration": 9, "predecessors": ["A"]},
    {"id": "D", "duration": 5, "predecessors": ["B"]},
    {"id": "E", "duration": 3, "predecessors": ["C", "D"]},
]
```

All Finish-to-Start. **Day 1 is the first working day**, so `EF = ES + duration - 1`.

## What to implement

Edit `starter/cpm.py`:

| Function | Returns |
|---|---|
| `successors(activities)` | `{id: [successor ids]}`; raises `CPMError` on bad/duplicate/self refs |
| `forward_pass(activities)` | `{id: {"es","ef"}}`; raises `CPMError` on unknown predecessor or cycle |
| `project_duration(activities)` | largest EF |
| `backward_pass(activities, forward=None)` | `{id: {"ls","lf"}}` |
| `schedule(activities)` | per-activity `es/ef/ls/lf/total_float/free_float` + a `"_meta"` block with `project_duration`, `critical_path` (one ordered chain), `critical_activities` (all zero-float ids) |
| `critical_path(activities)` | shortcut to `schedule(...)["_meta"]["critical_path"]` |

Definitions: `total_float = LS - ES`. `free_float = min(successor ES) - EF - 1`, or `project_duration - EF` for an activity with no successors.

Hint: process activities in **topological order** for the forward pass and reverse topological order for the backward pass. Kahn's algorithm gives you both and detects cycles.

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-02/tests -v
```

## Submit

- `starter/cpm.py`
- `WRITEUP.md` (≈ ½ page): how you ordered the activities; how your `critical_path` walk behaves when there are two critical paths; whether your engine's numbers matched your Assignment 3 hand calculations (and if not, which was wrong). AI-use note if applicable.

## Rubric

See `rubric.md`.
