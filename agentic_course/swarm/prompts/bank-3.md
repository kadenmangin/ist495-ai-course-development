Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-03
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 3 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-3`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-03.json`.

Quiz id: `week-03-quiz`; title: `Week 3 Quiz: Planning the project and meeting the SDLC`; `"week": 3`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 3A: SDLC context: planning, project initiation, feasibility and the business case
File: `course/lectures/week-03-a.md` (read it in full).
Allowed `ref` anchors (use as `week-03-a#anchor`): `check-yourself`, `common-mistakes`, `costs-and-benefits`, `economic-feasibility-do-the-benefits-justify-the-cost`, `feasibility-analysis-the-three-lenses-and-technical-feasibility`, `fig-w03a-initiation-flow`, `fig-w03a-payback-curve`, `fig-w03a-three-lenses`, `from-business-case-to-project-charter`, `in-class-activity`, `key-terms`, `learning-objectives`, `organizational-feasibility-will-people-use-it`, `overview`, `project-initiation-from-a-business-need-to-a-system-request`, `project-selection-and-the-business-case`, `project-selection-choosing-among-candidates`, `pulse-fitness-worked-example`, `sensitivity-which-assumption-carries-the-case`, `sources-further-reading`, `summary`, `technical-feasibility-can-we-build-it-and-run-it`, `the-business-case`, `the-pulse-fitness-mini-model`, `the-system-request`, `three-measures`, `what-planning-produces`, `whats-next`, `where-analysts-fit-in-the-planning-phase`, `where-projects-come-from`, `which-baseline-the-cost-of-inaction`, `who-is-in-the-room`, `why-early-work-carries-so-much-weight`, `why-it-matters`, `widget-feasibility-scorecard`, `writing-a-good-request`

## Lecture 3B: Introduction to systems analysis and design: the SDLC and analyst roles
File: `course/lectures/week-03-b.md` (read it in full).
Allowed `ref` anchors (use as `week-03-b#anchor`): `analysis-who-what-where-and-when`, `check-yourself`, `common-mistakes`, `design-and-implementation-the-how-and-the-build`, `design-how-will-the-system-operate`, `fig-w03b-role-matrix`, `fig-w03b-sdlc-phases`, `fig-w03b-waitlist-thread`, `gradual-refinement-one-idea-through-four-phases`, `implementation-built-installed-and-supported`, `in-class-activity`, `key-terms`, `learning-objectives`, `overview`, `phases-overlap-and-repeat`, `planning-and-analysis-the-why-the-who-and-the-what`, `planning-why-build-it-and-how-will-we-go-about-it`, `pulse-fitness-worked-example`, `roles-working-together-and-the-value-test`, `sources-further-reading`, `summary`, `the-five-analyst-roles`, `the-sdlc-and-the-analysts-real-goal`, `the-value-test`, `what-makes-the-roles-work-together`, `whats-next`, `why-it-matters`, `widget-sdlc-cycle`

Done means: `python3 scripts/site/bank.py week-03` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
