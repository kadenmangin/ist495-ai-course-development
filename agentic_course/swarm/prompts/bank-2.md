Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-02
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 2 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-2`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-02.json`.

Quiz id: `week-02-quiz`; title: `Week 2 Quiz: Technology, society and organizational adoption`; `"week": 2`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 2A: Technology and society, diffusion, TOE and the hype cycle
File: `course/lectures/week-02-a.md` (read it in full).
Allowed `ref` anchors (use as `week-02-a#anchor`): `a-short-history-of-technology-in-organizations`, `build-buy-or-hybrid`, `check-yourself`, `common-mistakes`, `drivers`, `environment-context`, `fig-w02a-build-buy-scores`, `fig-w02a-history-timeline`, `fig-w02a-s-curve`, `fig-w02a-toe-pulse`, `five-adopter-groups`, `five-decision-factors`, `four-cautions`, `four-things-in-every-diffusion`, `how-technologies-spread-diffusion`, `hybrids-and-low-code-tools`, `hype-cycle-versus-s-curve`, `in-class-activity`, `key-terms`, `learning-objectives`, `limits-of-toe`, `organization-context`, `overview`, `pulse-fitness-worked-example`, `reading-an-adoption-chart`, `sorting-a-fact-into-a-context`, `sources-further-reading`, `standard-versus-distinctive-needs`, `summary`, `technology-and-society-shape-each-other`, `technology-context`, `technology-records-assumptions`, `technology-reshapes-people`, `the-analysts-standing-habit`, `the-dominant-constraint`, `the-gartner-hype-cycle`, `the-s-curve`, `the-toe-framework`, `trajectory-and-consequences`, `what-building-gives-and-costs`, `what-buying-gives-and-costs`, `whats-next`, `why-it-matters`, `widget-hype-cycle`

## Lecture 2B: Social informatics lead-in: technology and society as a two-way process
File: `course/lectures/week-02-b.md` (read it in full).
Allowed `ref` anchors (use as `week-02-b#anchor`): `a-harder-case-timing-the-front-desk`, `a-note-on-spirit`, `check-yourself`, `common-mistakes`, `design-decisions-and-the-values-they-encode`, `ethics-in-everyday-analysis`, `fair-access-and-professional-codes`, `fig-w02b-downtime-loop`, `fig-w02b-mutual-shaping-loop`, `fig-w02b-power-map`, `five-sources-of-unintended-effects`, `from-values-to-a-stakeholder-analysis`, `in-class-activity`, `inventory-what-pbms-will-hold`, `key-terms`, `learning-objectives`, `mutual-shaping-over-years`, `net-effect-against-formal-power`, `overview`, `pair-every-number-with-a-counter-measure`, `pre-mortem-and-look-back`, `pulse-fitness-worked-example`, `seven-ideas-four-today`, `sources-further-reading`, `stakeholder-analysis-winners-and-losers`, `summary`, `technology-and-society-as-mutual-shaping`, `technology-is-not-value-neutral`, `the-downtime-paradox`, `the-half-truth-in-its-just-a-tool`, `the-loop-at-pulse`, `the-same-four-questions-at-every-stage`, `the-six-groups-at-pulse`, `the-six-question-checklist`, `three-consequences-of-technology-in-organizations`, `three-kinds-of-effect`, `try-the-sorter`, `two-famous-examples`, `two-questions-and-two-cautions`, `two-simple-stories-and-a-third-position`, `unintended-and-paradoxical-effects`, `what-to-do-about-losses`, `what-we-owe-other-people`, `whats-next`, `where-this-fits-in-a-project-and-the-seven-ideas`, `why-it-matters`, `widget-winners-losers`

Done means: `python3 scripts/site/bank.py week-02` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
