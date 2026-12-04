# Lab 01 — WBS Builder & Validator

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 4 · **Tied to:** Week 4 (Scope Management)

## Background

A work breakdown structure is only useful if it is *well formed*: unique IDs, valid parent links, one root, no cycles, and the **100% rule** — a parent's work equals the sum of its children's. In this lab you build the checker a planner would run before baselining a WBS, and you emit a **WBS-dictionary skeleton** (one row per work package) for them to fill in.

## Data model

A WBS is a Python list of dicts:

```python
[
  {"id": "1",   "parent": None, "name": "Program",     "effort": 0},
  {"id": "1.1", "parent": "1",  "name": "PM",          "effort": 20},
  {"id": "1.2", "parent": "1",  "name": "POS System",  "effort": 50},
  {"id": "1.2.1","parent": "1.2","name": "Config",     "effort": 30},
  {"id": "1.2.2","parent": "1.2","name": "Payment",    "effort": 20},
]
```

- Exactly one node has `parent == None` (the root).
- `effort` is optional (defaults to 0). Convention: **leaves carry effort; a parent's effort is the roll-up of its children.** A parent *may* also state its own effort — if it does, it must match the roll-up (that's the 100% rule check).

## What to implement

Edit `starter/wbs.py`. Implement every function per its docstring:

| Function | Does |
|---|---|
| `build_index(nodes)` | Builds `{id: {..., "children": [...]}}`; raises `WBSError` on duplicate id, unknown parent, not-exactly-one-root, or cycle/disconnected subtree. Children lists natural-sorted. |
| `is_leaf`, `leaf_ids` | Leaf detection. |
| `rollup_effort(index, id)` | Sum of leaf efforts under a node. |
| `depth`, `max_depth` | Root is depth 1. |
| `hundred_percent_violations(index)` | `[{"id","stated","rollup"}, ...]` for non-leaf nodes whose stated effort ≠ children roll-up. |
| `wbs_metrics(index)` | `{"node_count","leaf_count","max_depth","total_effort"}`. |
| `dictionary_skeleton(index)` | One row per leaf: `id, name, effort, owner, deliverables, acceptance_criteria, predecessors` (last four blank). |
| `validate(nodes)` | Orchestrator; never raises; returns a report dict. |

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-01/tests -v
```

## Submit

- `starter/wbs.py`
- `WRITEUP.md` (≈ ½ page): how you detected cycles; one WBS mistake from your Assignment 2 that this validator would have caught; AI-use note if applicable.

## Rubric

See `rubric.md`.
