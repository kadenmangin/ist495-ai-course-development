Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-08
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 8 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-8`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-08.json`.

Quiz id: `week-08-quiz`; title: `Week 8 Quiz: Moving into design: verification, layers, coupling, cohesion and strategy`; `"week": 8`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 8A: Moving to design: verifying models, layers, coupling, cohesion and design strategies
File: `course/lectures/week-08-a.md` (read it in full).
Allowed `ref` anchors (use as `week-08-a#anchor`): `abstraction-and-refinement`, `balancing-structure-against-behavior`, `check-yourself`, `cohesion`, `common-mistakes`, `connascence`, `connascence-and-encapsulation`, `counting-coupling-ce-ca-and-instability`, `coupling`, `coupling-and-cohesion`, `design-strategies-custom-packaged-and-outsourced`, `factoring`, `factoring-abstraction-refinement-partitions-and-collaborations`, `fidelity-do-the-models-tell-the-same-story`, `fig-w08a-coupling-cohesion-ladders`, `fig-w08a-factoring`, `fig-w08a-layered-architecture`, `forms-of-connascence`, `from-analysis-to-design-verifying-the-models`, `in-class-activity`, `key-terms`, `layers-and-the-package-diagram`, `learning-objectives`, `overview`, `partitions-and-collaborations`, `pulse-fitness-worked-example`, `reading-a-package-diagram`, `selecting-a-strategy`, `sources-further-reading`, `summary`, `three-ways-to-acquire-a-system`, `what-changes-when-design-starts`, `whats-next`, `why-it-matters`, `why-layers`, `widget-coupling-ripple`

## Lecture 8B: Design strategy in depth and design-model review workshop
File: `course/lectures/week-08-b.md` (read it in full).
Allowed `ref` anchors (use as `week-08-b#anchor`): `check-yourself`, `common-mistakes`, `cost-belongs-on-two-axes`, `custom-delivery`, `decide-by-component-not-by-system`, `fig-w08b-pulse-hybrid-plan`, `fig-w08b-review-workshop`, `fig-w08b-screen-then-score`, `findings-severity-and-verdict`, `hard-constraints-first-screening-the-options`, `in-class-activity`, `key-terms`, `learning-objectives`, `outsourcing`, `overview`, `packaged-software`, `pulse-fitness-worked-example`, `roles-and-rules`, `scoring-the-equipment-component`, `sources-further-reading`, `summary`, `the-design-model-review-workshop`, `the-hybrid-recommendation-and-the-decision-record`, `the-six-part-checklist`, `the-strategy-decision-record`, `weighted-comparison-lifetime-cost-and-sensitivity`, `what-each-strategy-means-for-pulse`, `what-the-hybrid-commits-pulse-to`, `whats-next`, `why-it-matters`, `why-screens-come-before-scores`, `widget-strategy-decision`

Done means: `python3 scripts/site/bank.py week-08` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
