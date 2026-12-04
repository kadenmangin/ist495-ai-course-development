# Lab 00 — Environment Setup

**Points:** credit / no-credit (1% of the course grade) · **Due:** end of Week 1 · **Tied to:** Week 1

## Goal

Confirm your Python environment works and you can run the autograder. You will implement two tiny functions.

## Setup

From the `course/` directory:

```bash
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r labs/requirements.txt
python3 --version                  # must be 3.10+
```

## Task

Open `starter/pm_toolkit.py` and implement the two functions marked `TODO`:

1. `is_project(is_temporary: bool, is_unique: bool) -> bool`
   Return `True` only if **both** inputs are `True` (a project is temporary *and* creates a unique result).

2. `percent_complete(completed: int, total: int) -> float`
   Return the percentage `100 * completed / total`, as a float.
   Raise `ValueError` if `total <= 0` or if `completed < 0` or if `completed > total`.

## Run the tests

```bash
cd course
source .venv/bin/activate
pytest labs/lab-00/tests -v
```

All tests green = full credit.

## Submit

`starter/pm_toolkit.py` only.
