Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-10
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 10 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-10`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-10.json`.

Quiz id: `week-10-quiz`; title: `Week 10 Quiz: Class and method design`; `"week": 10`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 10A: Class and method design: specifications, patterns, contracts
File: `course/lectures/week-10-a.md` (read it in full).
Allowed `ref` anchors (use as `week-10-a#anchor`): `a-contract-between-client-and-supplier`, `builder`, `check-yourself`, `common-mistakes`, `constraints-preconditions-postconditions-and-invariants`, `contracts-and-the-object-constraint-language`, `facade-and-adapter`, `factory`, `fig-w10a-abstraction-levels`, `fig-w10a-contract-timeline`, `fig-w10a-pattern-families`, `from-models-to-a-document-for-the-programmer`, `handling-violations`, `in-class-activity`, `key-terms`, `learning-objectives`, `levels-of-abstraction-and-the-first-three-passes`, `libraries-frameworks-components-and-optimization`, `method-specification`, `overview`, `pass-1-necessary-and-sufficient`, `pass-2-visibility`, `pass-3-signatures`, `pulse-fitness-worked-example`, `reuse-and-creational-patterns`, `reuse-starts-with-patterns`, `singleton`, `six-ways-to-optimize-a-design`, `sources-further-reading`, `strategy-and-observer`, `structural-and-behavioral-patterns`, `summary`, `the-fourth-pass`, `three-kinds-of-reusable-code`, `whats-next`, `why-design-adds-detail-in-passes`, `why-it-matters`, `widget-pattern-cards`, `writing-constraints-in-ocl`

## Lecture 10B: Applying patterns and writing method specifications (workshop)
File: `course/lectures/week-10-b.md` (read it in full).
Allowed `ref` anchors (use as `week-10-b#anchor`): `check-yourself`, `common-mistakes`, `fig-w10b-contract-to-tests`, `fig-w10b-promote-sequence`, `fig-w10b-usage-adapter`, `fig-w10b-workshop-loop`, `from-contract-to-code-and-tests`, `from-diagrams-to-a-method-specification`, `in-class-activity`, `key-terms`, `learning-objectives`, `overview`, `pulse-fitness-worked-example`, `sources-further-reading`, `summary`, `the-workshop-method`, `whats-next`, `why-it-matters`, `widget-code-uml-sidebyside`, `workshop-1-one-report-two-systems-factory-and-adapter`, `workshop-2-a-request-with-many-options-builder`, `workshop-3-who-is-next-on-the-waitlist-a-pattern-you-may-not-need`

Done means: `python3 scripts/site/bank.py week-10` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
