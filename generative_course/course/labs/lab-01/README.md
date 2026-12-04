# Lab 01 — Use-Case Model Validator

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 6 · **Tied to:** Week 5 Lecture B (Use-Case Diagrams)

## Background

A use-case model is only useful if its relationships are used correctly: «include» and «extend» connect use cases (not actors), generalization connects two elements of the *same* kind, associations connect an actor to a use case, and the whole model shouldn't have relationship cycles or use cases nobody actually performs. In this lab you build the checker Assignment 3's use-case diagrams are graded against in spirit.

## Data model

A use-case model is a Python dict:

```python
{
    "actors": ["Member", "Instructor", "Payment Gateway"],
    "use_cases": ["Book a Class", "Join Waitlist", "Verify Active Membership",
                  "Cancel a Booking", "Schedule PT Session"],
    "associations": [
        {"actor": "Member", "use_case": "Book a Class"},
        {"actor": "Member", "use_case": "Cancel a Booking"},
    ],
    "relationships": [
        {"type": "include", "source": "Book a Class", "target": "Verify Active Membership"},
        {"type": "extend", "source": "Join Waitlist", "target": "Book a Class"},
        {"type": "generalization", "source": "Schedule PT Session", "target": "Book a Class"},
    ],
}
```

- `relationships[].type` is one of `"include"`, `"extend"`, `"generalization"` and always connects two **use cases** in this simplified model (`source`/`target` are use-case names).
- `associations[]` always connects an **actor** to a **use case**.

## What to implement

Edit `starter/usecase_model.py`. Implement every function per its docstring:

| Function | Does |
|---|---|
| `build_index(model)` | Validates structure; raises `UseCaseError` on a duplicate actor/use-case name, an association or relationship referencing an unknown name, or a relationship whose `source`/`target` isn't a use case. |
| `relationship_type_counts(index)` | `{"include": n, "extend": n, "generalization": n}`. |
| `actor_use_case_matrix(index)` | `{actor: sorted [use cases they're associated with]}`. |
| `orphan_use_cases(index)` | Use cases with **no direct actor association** (sorted). |
| `has_relationship_cycle(index)` | `True` if following include/extend/generalization edges (as a directed graph) contains a cycle. |
| `validate(model)` | Orchestrator; never raises; returns a report dict. |

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-01/tests -v
```

## Submit

- `starter/usecase_model.py`
- `WRITEUP.md` (≈ ½ page): how you detected the relationship cycle; one relationship-type mistake from your own Assignment 3 draft this validator would have caught (or would catch if you deliberately introduced one); AI-use note if applicable.

## Rubric

See `rubric.md`.
