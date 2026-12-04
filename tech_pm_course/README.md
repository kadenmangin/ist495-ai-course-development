# Technology Project Management — Course Build

> Part of the IST 495 repository (see the [root README](../README.md)): an earlier course built with the same AI-assisted method, before the IST 420 work. Needs no API key: `pip install -r ../requirements.txt`, then the commands below.


A full one-semester (14-week) undergraduate course in **Technology Project Management**
(course code placeholder `ETI 3XX`), built for Dr. Kaamran Raahemifar, College of IST,
Penn State. Audience: juniors/seniors in a business-technology program.

**Phase 1 — the course** is complete and lives in [`course/`](course/) (markdown source) and as a
**styled, interactive site** in [`docs/`](docs/) (quizzes and exams are auto-graded in the browser;
assignments, labs, and lectures are formatted for reading, with rubrics and solution keys behind a
disclosure). **Phase 2 — a CrewAI multi-agent system** that regenerates this course for a new topic
is not yet built.

## Browsing the site

`docs/` is a static site (GitHub Pages–ready — Settings → Pages → Deploy from branch → `/docs`).
To browse it locally:

```bash
cd docs && python3 -m http.server 8743
# then open http://localhost:8743
```

It's generated from `course/` by two scripts (regenerate after editing any source markdown):

```bash
pip install -r scripts/site/requirements.txt
python3 scripts/site/build_quizzes.py   # docs/quizzes/, docs/exams/  (from scripts/site/quizzes_data.py, exams_data.py)
python3 scripts/site/build_pages.py     # docs/syllabus.html, docs/lectures/, docs/assignments/, docs/labs/
python3 scripts/site/check_links.py     # verifies every internal href/src resolves
```

`course/` markdown stays the source of truth; `docs/` is build output (but is committed, since GitHub
Pages serves it directly with no build step of its own).

**Note on the interactive quizzes/exams:** grading happens client-side, so the correct answers and
feedback are visible in the page source. Fine for an instructor-facing or portfolio site — not a
substitute for a real LMS if these are ever assigned to students for a grade.

## Phase 1 contents

| Path | What |
|---|---|
| `course/syllabus.md` | Description, 10 learning objectives, grading, policies (incl. generative-AI policy), 14-week schedule mapped to Schwalbe *IT Project Management* 9e |
| `course/lectures/week-01..14.md` | Slide outlines + speaker notes, worked examples, in-class exercises, discussion prompts, misconceptions |
| `course/quizzes/` | 12 weekly quizzes (Weeks 1–7, 9–13) + solution keys with per-distractor feedback |
| `course/assignments/` | 6 assignments + solution keys with Canvas-style rubrics; `CASE-summit-outdoors.md` is the shared running case |
| `course/exams/` | Midterm (Weeks 1–7) + Final (cumulative) + worked solutions with essay rubrics |
| `course/labs/lab-00..06/` | 7 Python labs — each with `README.md`, `starter/`, `tests/` (pytest autograder), `rubric.md`, `solution/` |
| `docs/` | The generated site — interactive quizzes/exams (`docs/quizzes/`, `docs/exams/`) and styled reading pages (`docs/syllabus.html`, `docs/lectures/`, `docs/assignments/`, `docs/labs/`) |
| `scripts/site/` | The site build tooling: `quizzes_data.py` / `exams_data.py` (structured question data), `build_quizzes.py`, `build_pages.py`, `check_links.py` |

Everything is anchored to one running case study: **Summit Outdoors**, a 120-store retailer
replacing its POS and integrating e-commerce and a data warehouse.

## Running the labs

```bash
python3 -m venv .venv
source .venv/bin/activate            # Windows: .venv\Scripts\activate
pip install -r course/labs/requirements.txt
pytest course/labs -q                                   # run all lab tests
GRADE_SOLUTION=1 pytest course/labs -q                  # run them against the reference solutions (76 pass)
```

Python 3.10+; standard library + `pytest` only. The lab autograders reuse the exact
numbers from the quizzes, assignments, and exams (CPM networks, EVM snapshots, velocity
sets, channel counts), so a green lab suite also cross-checks those hand calculations.

## Status

- Phase 1: **complete**, committed. Placeholders remaining for the instructor: course
  number, term, meeting pattern, room, LMS links.
- Phase 2: **not started** — planned as a CrewAI pipeline (Syllabus → Lecture → Assessment
  → Lab → QA agents) with a human approval checkpoint after the syllabus.
