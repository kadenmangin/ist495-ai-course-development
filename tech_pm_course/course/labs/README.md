# Labs — Overview and Setup

**ETI 3XX: Technology Project Management**

The labs build the small analytical tools a technology project manager relies on: a WBS validator, a critical-path engine, an earned-value tracker, a Monte Carlo risk simulator, Scrum metrics, and a stakeholder analyzer. They are **Python**, standard library only, graded by an autograder (`pytest`) plus a short rubric for code quality and a write-up.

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

| Lab | Title | Tied to | Due |
|---|---|---|---|
| 00 | Environment Setup | Week 1 | Week 1 (credit/no-credit) |
| 01 | WBS Builder & Validator | Week 4 | Week 4 |
| 02 | Critical Path Method Engine | Weeks 5–6 | Week 6 |
| 03 | Earned Value Management Tracker | Weeks 7, 9 | Week 9 |
| 04 | Monte Carlo Risk Simulation | Weeks 9, 11 | Week 11 |
| 05 | Scrum Metrics & Burndown | Weeks 10–11 | Week 12 |
| 06 | Stakeholder Analysis & Comms-Plan Generator | Week 12 | Week 14 |
