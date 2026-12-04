# Lab 02 — Class Diagram Checker

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 7 · **Tied to:** Week 6 Lectures A and B (Structural Modeling)

## Background

A class diagram has rules a drawing tool won't enforce for you: multiplicity tokens must be well-formed, generalization can't form a cycle, and (this course's modeling convention) an aggregation/composition's "whole" side should be at most one — a many-to-many "whole" is a sign the relationship was drawn backwards or misclassified, the same kind of defect you practice spotting by hand in Week 6 Lecture B. In this lab you build that checker, and you run it against a shrunk version of your own Assignment 4 class model.

## Data model

```python
{
    "classes": [
        {"name": "Member", "attributes": ["memberId", "name", "email"], "operations": ["bookClass()"]},
        {"name": "Booking", "attributes": ["bookingId", "status"], "operations": []},
        {"name": "StaffMember", "attributes": ["staffId", "name"], "operations": []},
        {"name": "Instructor", "attributes": ["certifications"], "operations": []},
    ],
    "generalizations": [
        {"child": "Instructor", "parent": "StaffMember"},
    ],
    "associations": [
        {"kind": "association", "a": "Member", "a_mult": "1", "b": "Booking", "b_mult": "0..*"},
    ],
    "aggregations": [
        {"kind": "aggregation", "whole": "Studio", "whole_mult": "1", "part": "Equipment", "part_mult": "0..*"},
    ],
}
```

- `kind` on an aggregation entry is `"aggregation"` or `"composition"`.
- Valid multiplicity tokens: `"0"`, `"1"`, `"0..1"`, `"1..*"`, `"0..*"`, `"*"`, or `"n..m"` for non-negative integers n ≤ m.

## What to implement

Edit `starter/class_diagram.py`. Implement every function per its docstring:

| Function | Does |
|---|---|
| `build_index(model)` | Validates structure; raises `ClassDiagramError` on a duplicate class name, a generalization/association/aggregation referencing an unknown class, or a generalization where `child == parent`. |
| `direct_parent(index, name)` | The class's direct generalization parent, or `None`. |
| `ancestors(index, name)` | All transitive parents, nearest first. |
| `has_generalization_cycle(index)` | `True` if the generalization graph has a cycle. |
| `is_valid_multiplicity(token)` | `True` for a well-formed multiplicity token (see above). |
| `multiplicity_violations(index)` | `[{"relationship", "end", "token"}, ...]` for every malformed token across associations and aggregations. |
| `aggregation_whole_violations(index)` | `[{"whole", "part", "whole_mult"}, ...]` for every aggregation/composition whose `whole_mult` is `"0..*"` or `"*"` (a many-valued whole — this course's red flag for a backwards or misclassified relationship). |
| `validate(model)` | Orchestrator; never raises; returns a report dict. |

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-02/tests -v
```

## Submit

- `starter/class_diagram.py`
- `WRITEUP.md` (≈ ½ page): run the checker against a shrunk version (5–6 classes) of your own Assignment 4 class model; report what it found (even if "nothing," say what you checked), and explain in your own words why a many-valued aggregation "whole" is usually a modeling mistake, not a valid design. AI-use note if applicable.

## Rubric

See `rubric.md`.
