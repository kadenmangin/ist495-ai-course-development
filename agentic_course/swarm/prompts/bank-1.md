Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-01
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 1 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-1`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-01.json`.

Quiz id: `week-01-quiz`; title: `Week 1 Quiz: Foundations of technological and information systems`; `"week": 1`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 1A: Welcome, how the course works, and the Pulse Fitness case
File: `course/lectures/week-01-a.md` (read it in full).
Allowed `ref` anchors (use as `week-01-a#anchor`): `a-sensible-order-for-a-week`, `assessments-weights-and-policies`, `check-yourself`, `common-mistakes`, `fig-w01a-course-map`, `fig-w01a-pulse-one-pager`, `fig-w01a-three-tools`, `four-kinds-of-statement`, `how-the-course-works-the-weekly-rhythm`, `in-class-activity`, `key-terms`, `learning-objectives`, `meet-pulse-fitness-the-company`, `overview`, `policies-in-brief`, `pulse-fitness-worked-example`, `read-the-course-map-by-workload`, `sources-further-reading`, `summary`, `the-course-map-one-case-one-arc`, `the-limits-you-work-within`, `the-problem-and-the-pbms-project`, `the-stakeholder-roster`, `this-week`, `what-the-project-builds`, `whats-next`, `why-it-matters`, `widget-course-map`, `your-role-the-stakeholders-and-your-team`, `your-team`

## Lecture 1B: Fundamentals: technology, systems and information systems
File: `course/lectures/week-01-b.md` (read it in full).
Allowed `ref` anchors (use as `week-01-b#anchor`): `check-yourself`, `common-mistakes`, `fig-w01b-block-model`, `fig-w01b-form-function`, `fig-w01b-system-hierarchy`, `fig-w01b-three-views`, `in-class-activity`, `key-terms`, `learning-objectives`, `overview`, `pulse-fitness-worked-example`, `sources-further-reading`, `summary`, `system-characteristics`, `systems-boundaries-inputs-and-outputs`, `systems-thinking`, `technological-systems-matter-energy-and-information`, `technology-form-and-function`, `three-views-of-an-information-system`, `what-technology-integration-means`, `whats-next`, `why-it-matters`, `widget-system-builder`

Done means: `python3 scripts/site/bank.py week-01` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
