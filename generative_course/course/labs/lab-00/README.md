# Lab 00 — Environment Setup

**Points:** credit / no-credit (1% of the course grade) · **Due:** end of Week 1 · **Tied to:** Week 1 Lecture A

## Goal

Confirm your Python environment works and you can run the autograder. You will implement two tiny functions that preview ideas this course returns to later (a use case's definition, and Week 8 Lecture A's instability formula).

## Setup

From the `course/` directory:

```bash
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r labs/requirements.txt
python3 --version                  # must be 3.10+
```

## Task

Open `starter/sad_toolkit.py` and implement the two functions marked `TODO`:

1. `is_use_case(is_complete_interaction: bool, delivers_value: bool) -> bool`
   Return `True` only if **both** inputs are `True` (a use case is a complete interaction *and* delivers value to an actor).

2. `instability(ce: int, ca: int) -> float`
   Return efferent coupling `ce` divided by total coupling `ce + ca`, as a float (the instability metric from Week 8 Lecture A: `I = Ce / (Ca + Ce)`).
   Raise `ValueError` if `ce < 0`, if `ca < 0`, or if `ce + ca == 0` (an isolated module's instability is undefined).

## Run the tests

```bash
cd course
source .venv/bin/activate
pytest labs/lab-00/tests -v
```

All tests green = full credit.

## Submit

`starter/sad_toolkit.py` only.
