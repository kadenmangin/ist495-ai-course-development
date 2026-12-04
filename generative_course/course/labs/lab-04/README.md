# Lab 04 — Coupling & Cohesion Analyzer

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 10 · **Tied to:** Week 8 Lecture A (Layers, Coupling and Cohesion)

## Background

Week 8 Lecture A gave you the instability formula (`I = Ce / (Ca + Ce)`) and a simplified LCOM-style cohesion check by hand, on small examples. In this lab you build both as reusable functions, then run them against a slightly bigger module graph and a class with a genuine mixed-responsibility problem — the same shape of analysis you will do by hand in Assignment 5's coupling and cohesion section.

## Data model

**Module dependency graph** — `dict[str, list[str]]` mapping a module name to the list of modules it directly depends on (its efferent edges):

```python
deps = {
    "BookingController": ["BookingService"],
    "BookingService": ["MemberRepository", "NotificationService"],
    "MemberRepository": [],
    "NotificationService": [],
}
```

`Ce(module)` = number of distinct modules it depends on. `Ca(module)` = number of *other* modules whose dependency list contains it.

**A class definition**, for the cohesion check — one entry per method, listing the attributes that method touches:

```python
class_def = {
    "methods": {
        "sendBookingConfirmation": ["memberEmail", "bookingId"],
        "sendWaitlistPromotion": ["memberEmail", "bookingId"],
        "generateMonthlyInvoicePDF": ["memberBillingAddress", "invoiceTotal"],
    }
}
```

## What to implement

Edit `starter/architecture_metrics.py`. Implement every function per its docstring:

| Function | Does |
|---|---|
| `efferent_coupling(deps, module)` | `Ce` — number of distinct modules `module` depends on. |
| `afferent_coupling(deps, module)` | `Ca` — number of other modules that list `module` as a dependency. |
| `instability(deps, module)` | `Ce / (Ce + Ca)`. Raises `ValueError` if `Ce + Ca == 0`. |
| `instability_report(deps)` | `{module: {"ce", "ca", "instability"}}` for every module, sorted by name in iteration (dict insertion order = sorted). |
| `dangling_dependencies(deps)` | Sorted list of module names that appear as a dependency **target** somewhere but have no entry of their own as a key in `deps`. |
| `shared_attribute_pairs(class_def)` | Number of unordered method pairs that share at least one attribute. |
| `disjoint_attribute_pairs(class_def)` | Number of unordered method pairs that share **no** attribute. |
| `lcom(class_def)` | `max(0, disjoint_pairs - shared_pairs)`. `0` if the class has fewer than 2 methods. |
| `is_cohesive(class_def, threshold=0)` | `True` if `lcom(class_def) <= threshold`. |

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-04/tests -v
```

## Submit

- `starter/architecture_metrics.py`
- `WRITEUP.md` (≈ ½ page): run `instability_report` on a 5+ module slice of your own Assignment 5 architecture and report which module came out most unstable, whether that surprised you, and why. AI-use note if applicable.

## Rubric

See `rubric.md`.
