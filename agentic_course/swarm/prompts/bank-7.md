Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-07
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 7 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-7`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-07.json`.

Quiz id: `week-07-quiz`; title: `Week 7 Quiz: Behavioral modelling: activities, interactions and state`; `"week": 7`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 7A: Behavioral modelling: activity diagrams and sequence diagrams
File: `course/lectures/week-07-a.md` (read it in full).
Allowed `ref` anchors (use as `week-07-a#anchor`): `a-flowchart-with-parallelism`, `a-recipe`, `activations`, `activity-diagram-and-state-machine-do-not-confuse-them`, `activity-diagrams-the-notation`, `check-yourself`, `choosing-between-them`, `combined-fragments`, `common-mistakes`, `decisions-and-merges`, `fig-w07a-activity-notation`, `fig-w07a-cancel-activity`, `fig-w07a-cancel-sequence`, `fig-w07a-fragments`, `fig-w07a-sequence-anatomy`, `forks-and-joins`, `fragments-decisions-and-repetition-in-a-sequence-diagram`, `how-include-and-extend-show-up`, `how-much-detail`, `how-the-diagrams-relate-to-each-other`, `in-class-activity`, `key-terms`, `learning-objectives`, `mapping-one-to-the-other`, `messages`, `one-use-case-two-diagrams`, `overview`, `participants`, `pulse-fitness-worked-example`, `reading-the-page`, `sequence-diagrams-lifelines-messages-and-activations`, `sources-further-reading`, `step-through-it`, `structure-function-and-behavior`, `summary`, `swimlanes-and-building-an-activity-diagram`, `the-building-blocks`, `the-running-use-case-cancel-a-booking`, `what-a-sequence-diagram-should-not-try-to-do`, `what-behavioral-models-add`, `whats-next`, `who-does-it`, `why-it-matters`, `widget-activity-sequence-stepper`

## Lecture 7B: State machine diagrams
File: `course/lectures/week-07-b.md` (read it in full).
Allowed `ref` anchors (use as `week-07-b#anchor`): `a-login-session`, `a-replacement-part-order`, `check-yourself`, `checks-every-machine-should-pass`, `common-mistakes`, `counting-the-pairs`, `effects-work-done-during-the-move`, `entry-do-exit-and-defer`, `events-guards-and-effects`, `events-what-makes-things-happen`, `fig-w07b-booking-state-machine`, `fig-w07b-event-state-grid`, `fig-w07b-membership-state-machine`, `fig-w07b-state-notation`, `guards-choosing-between-transitions`, `in-class-activity`, `internal-activities`, `key-terms`, `learning-objectives`, `objects-have-life-cycles`, `overlapping-guards`, `overview`, `pulse-fitness-worked-example`, `self-transitions-and-internal-transitions`, `small-models-a-login-and-an-order`, `sources-further-reading`, `state-or-attribute-the-response-test`, `states-last-actions-do-not`, `summary`, `the-booking-state-machine`, `the-event-pool-and-deferral`, `the-parts-of-a-state-machine-diagram`, `uml-discards-lab-03-raises`, `what-a-state-is`, `whats-next`, `where-a-state-machine-earns-its-place`, `why-it-matters`, `widget-membership-state-machine`

Done means: `python3 scripts/site/bank.py week-07` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
