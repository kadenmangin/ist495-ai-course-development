Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-05
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 5 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-5`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-05.json`.

Quiz id: `week-05-quiz`; title: `Week 5 Quiz: Requirements follow-through and business modelling with UML`; `"week": 5`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 5A: Requirements follow-through: definition document, traceability and as-is vs to-be
File: `course/lectures/week-05-a.md` (read it in full).
Allowed `ref` anchors (use as `week-05-a#anchor`): `as-is-and-to-be-analysis`, `baselines-and-sign-off`, `change-requests-and-impact-analysis`, `check-yourself`, `common-mistakes`, `describing-the-to-be`, `fig-w05a-as-is-to-be`, `fig-w05a-document-flow`, `fig-w05a-trace-chain`, `forward-and-backward`, `from-difference-to-requirement`, `from-requirements-to-use-cases`, `gathering-the-as-is-picture`, `how-much-change-automation-improvement-or-reengineering`, `how-the-three-documents-relate`, `impact-analysis-in-practice`, `in-class-activity`, `key-terms`, `learning-objectives`, `overview`, `pulse-fitness-worked-example`, `reading-it-gaps-orphans-and-crowded-rows`, `requirements-traceability`, `sources-further-reading`, `summary`, `system-request-and-system-proposal`, `the-requirements-definition-document`, `the-system-proposal-where-analysis-ends`, `the-system-request-where-the-project-starts`, `the-traceability-matrix`, `validating-baselining-and-changing-requirements`, `validation-reviewing-with-stakeholders`, `what-each-requirement-carries`, `what-goes-in-it`, `what-the-document-is-for`, `what-traceability-is-for`, `whats-next`, `why-it-matters`, `why-study-the-system-you-will-replace`, `widget-traceability-matrix`

## Lecture 5B: Business modelling and UML: object-oriented ideas and use-case diagrams
File: `course/lectures/week-05-b.md` (read it in full).
Allowed `ref` anchors (use as `week-05-b#anchor`): `a-gallery-for-pulse-fitness`, `abstraction`, `actors-are-roles-and-they-come-in-two-kinds`, `analysis-and-design-use-the-same-notation-at-different-depth`, `best-practices`, `building-the-diagram-the-five-step-method-and-best-practices`, `business-modelling-and-which-kind-this-course-means`, `check-yourself`, `common-mistakes`, `encapsulation`, `extend-optional-or-conditional`, `fig-w05b-oo-ideas`, `fig-w05b-uc-booking`, `fig-w05b-uc-desk`, `fig-w05b-uc-equipment`, `fig-w05b-uc-membership`, `fig-w05b-uc-notation`, `fig-w05b-uc-repair`, `fig-w05b-uml-families`, `generalization`, `in-class-activity`, `include-extend-and-generalization`, `include-mandatory-and-reusable`, `inheritance`, `key-terms`, `learning-objectives`, `naming-and-sizing-use-cases`, `object-oriented-procedural-and-functional-styles`, `object-oriented-thinking`, `one-model-many-views`, `overview`, `polymorphism`, `pulse-fitness-worked-example`, `sources-further-reading`, `summary`, `the-five-business-models`, `the-five-steps`, `the-notation`, `the-two-tests`, `two-different-distinctions-that-are-often-mixed-together`, `uml-views-and-the-five-business-models`, `use-cases-actors-and-the-system-boundary`, `what-a-model-is`, `what-a-use-case-is`, `what-object-oriented-means-for-an-analyst`, `what-uml-is`, `whats-next`, `why-it-matters`, `why-we-model`, `widget-include-extend`

Done means: `python3 scripts/site/bank.py week-05` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
