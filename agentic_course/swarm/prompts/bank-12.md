Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-12
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 12 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-12`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-12.json`.

Quiz id: `week-12-quiz`; title: `Week 12 Quiz: Human-computer interaction layer design`; `"week": 12`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 12A: Human-computer interaction layer: interface principles, navigation, input and output
File: `course/lectures/week-12-a.md` (read it in full).
Allowed `ref` anchors (use as `week-12-a#anchor`): `aesthetics`, `basic-principles`, `check-yourself`, `command-line-and-graphical-interfaces`, `common-mistakes`, `consistency`, `content-awareness`, `fig-w12a-design-process`, `fig-w12a-hci-layer`, `fig-w12a-nav-structure`, `fig-w12a-screen-areas`, `fig-w12a-validation-order`, `in-class-activity`, `input-controls`, `input-design-and-validation`, `input-validation`, `key-terms`, `layout`, `learning-objectives`, `minimal-user-effort`, `navigation-design`, `output-design`, `overview`, `principles-that-shape-the-experience-user-experience-consistency-and-minimal-user-effort`, `principles-that-shape-the-screen-layout-content-awareness-and-aesthetics`, `pulse-fitness-worked-example`, `sources-further-reading`, `summary`, `the-interface-design-process`, `the-interface-is-the-system`, `the-three-mechanisms`, `types-of-navigation-controls`, `types-of-output`, `user-experience`, `user-interface-and-system-interface`, `whats-next`, `why-it-matters`, `widget-ui-audit`

## Lecture 12B: Wireframes
File: `course/lectures/week-12-b.md` (read it in full).
Allowed `ref` anchors (use as `week-12-b#anchor`): `1-start-from-design-goals`, `2-choose-the-right-size`, `3-keep-it-simple`, `4-maintain-consistency`, `5-make-navigation-obvious`, `6-do-not-get-attached-to-details`, `7-use-tools-but-do-not-let-them-lead`, `a-floor-plan-for-a-screen`, `check-yourself`, `common-mistakes`, `deriving-screens-from-scenarios`, `every-wireframe-has-a-parent`, `fig-w12b-fidelity-ladder`, `fig-w12b-screen-states`, `fig-w12b-user-flow`, `from-use-case-to-wireframe-user-flows-and-screen-templates`, `high-fidelity-visual-design-added`, `in-class-activity`, `key-terms`, `learning-objectives`, `low-fidelity-boxes-placeholders-and-a-few-labels`, `mid-fidelity-real-labels-and-realistic-content-still-grayscale`, `overview`, `pulse-fitness-worked-example`, `regions-elements-and-content`, `running-a-review`, `screen-states`, `screen-states-are-not-booking-states`, `screen-templates`, `sources-further-reading`, `summary`, `the-fidelity-trap`, `the-task-funnel`, `the-wireframe-checklist`, `three-levels-of-fidelity`, `three-purposes`, `what-a-wireframe-contains`, `what-a-wireframe-is-and-why-we-draw-one`, `what-drawing-the-states-exposes`, `what-the-wireframe-hands-on`, `whats-next`, `where-wireframes-sit-among-the-prototyping-tools`, `why-it-matters`, `why-plain-is-a-feature`, `widget-fidelity-wireframes`, `wireframe-best-practices`

Done means: `python3 scripts/site/bank.py week-12` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
