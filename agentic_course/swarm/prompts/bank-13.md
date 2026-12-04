Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-13
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 13 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-13`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-13.json`.

Quiz id: `week-13-quiz`; title: `Week 13 Quiz: Physical architecture layer design`; `"week": 13`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 13A: Physical architecture layer: server-based, client-based and client-server, cloud and IoT
File: `course/lectures/week-13-a.md` (read it in full).
Allowed `ref` anchors (use as `week-13-a#anchor`): `check-yourself`, `client-based`, `client-server-two-tier-three-tier-and-n-tier`, `cloud-computing`, `cloud-the-internet-of-things-and-green-it`, `common-mistakes`, `cultural-and-political-requirements`, `deployment-diagrams`, `fig-w13a-architectures`, `fig-w13a-cloud-stack`, `fig-w13a-deployment-notation`, `fig-w13a-spec-selection`, `four-functions-and-three-hardware-components`, `green-it`, `in-class-activity`, `key-terms`, `learning-objectives`, `n-tier`, `nonfunctional-requirements-that-shape-the-architecture`, `operational-requirements`, `overview`, `performance-requirements`, `pulse-fitness-worked-example`, `reading-the-example`, `requirements-point-at-architecture`, `security-requirements`, `server-based`, `server-based-and-client-based-architectures`, `seven-selection-factors`, `seven-steps-to-a-first-draft`, `sources-further-reading`, `specification-in-four-steps`, `specifying-and-selecting-hardware-and-software`, `summary`, `the-five-elements`, `the-internet-of-things`, `the-trade-offs-in-one-table`, `three-tier`, `two-tier`, `what-a-deployment-diagram-shows`, `what-the-physical-architecture-layer-decides`, `whats-next`, `where-the-choice-comes-from`, `why-it-matters`, `why-the-middle-is-the-mainstream`, `widget-tier-explorer`

## Lecture 13B: Deployment diagram workshop and nonfunctional requirements to architecture decisions
File: `course/lectures/week-13-b.md` (read it in full).
Allowed `ref` anchors (use as `week-13-b#anchor`): `adjectives-are-not-requirements`, `ask-what-if-for-every-node-and-every-path`, `check-yourself`, `common-mistakes`, `count-the-cost-the-case-actually-gives`, `fig-w13b-availability-chain`, `fig-w13b-pulse-deployment-northside`, `fig-w13b-requirement-to-decision`, `from-requirements-to-architecture-decisions`, `in-class-activity`, `key-terms`, `learning-objectives`, `northside-and-the-cases-blind-spots`, `overview`, `parts-in-a-chain-multiply`, `percentiles-not-averages`, `pulse-fitness-worked-example`, `reading-the-finished-pbms-diagram`, `seven-stages-one-output-each`, `signals-and-typical-decisions`, `sources-further-reading`, `summary`, `testing-the-design-with-failure-scenarios`, `the-arithmetic-behind-the-numbers`, `the-decision-memo`, `the-deployment-diagram-workshop`, `the-offline-trade-off-in-the-booking-state-machine`, `the-open-questions-list`, `the-review-checklist`, `the-trace-runs-both-ways`, `three-more-requirements-that-drive-pbms`, `trade-offs-open-questions-and-the-decision-memo`, `try-it-the-mapper`, `type-level-instance-level-and-replicas`, `what-changed-and-what-forced-it`, `what-counts-as-a-decision`, `whats-next`, `when-requirements-pull-against-each-other`, `why-it-matters`, `widget-nfr-architecture-mapper`, `writing-nonfunctional-requirements-a-tester-can-check`

Done means: `python3 scripts/site/bank.py week-13` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
