# Labs — Overview and Setup

**IST 420: Systems Analysis and Design**

The labs build the small analytical tools a systems analyst relies on: a use-case model validator, a class-diagram checker, a finite-state-machine engine, a coupling/cohesion analyzer, a minimal data access layer over SQLite, and a UI/form validator. They are **Python**, standard library only (Lab 05 uses `sqlite3`, which ships with Python), graded by an autograder (`pytest`) plus a short rubric for code quality and a write-up.

You do **not** need to be a strong programmer. Every lab ships with:
- `README.md` — what to build, how it's graded, how to run the tests
- `starter/` — the file(s) you edit, with function stubs and docstrings
- `tests/` — the autograder; run it as often as you like
- `rubric.md` — the point breakdown
- `solution/` — a reference solution (released after the due date; instructors have it now)

## One-time setup (Lab 00 verifies this)

From the `course/` directory:

```bash
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r labs/requirements.txt
```

Python **3.10 or newer** is required (`python3 --version`).

## Running a lab's tests

```bash
cd course
source .venv/bin/activate
pytest labs/lab-02/tests -v
```

Green = that check passes. The autograder score is the fraction of tests passing (see each `rubric.md` for the exact split with the code-quality/write-up points).

## What you submit

Per each lab's README — normally the edited file(s) from `starter/` plus a short `WRITEUP.md`. Do **not** edit files in `tests/`. Do not submit `solution/`.

## Academic integrity

Labs are individual. You may discuss approach with classmates; the code and write-up you submit must be your own. Generative AI is permitted **with an AI-use note in your `WRITEUP.md`** (which tool, what for, what you changed). You must be able to explain every line you submit. See syllabus §5.3–5.4.

## Lab index

| Lab | Title | Tied to | Assigned | Due |
|---|---|---|---|---|
| 00 | Environment Setup | Week 1 Lecture A | Week 1 | Week 1 (credit/no-credit) |
| 01 | Use-Case Model Validator | Week 5 Lecture B | Week 5 | Week 6 |
| 02 | Class Diagram Checker | Week 6 Lectures A and B | Week 6 | Week 7 |
| 03 | State Machine Engine | Week 7 Lecture B | Week 7 | Week 8 |
| 04 | Coupling & Cohesion Analyzer | Week 8 Lecture A | Week 8 | Week 10 |
| 05 | CRUD/DAL Prototype (SQLite) | Week 11 Lectures A and B | Week 11 | Week 12 |
| 06 | UI Wireframe & Form Validator | Week 12 Lectures A and B | Week 12 | Week 13 |
