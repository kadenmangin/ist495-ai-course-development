Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-06
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 6 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-6`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-06.json`.

Quiz id: `week-06-quiz`; title: `Week 6 Quiz: Structural modelling: classes and class diagrams`; `"week": 6`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 6A: Structural modelling: objects, classes and class diagrams
File: `course/lectures/week-06-a.md` (read it in full).
Allowed `ref` anchors (use as `week-06-a#anchor`): `analysis-classes-versus-code-classes`, `associations`, `attribute-or-class`, `attributes`, `attributes-operations-and-visibility`, `brainstorming`, `check-yourself`, `choosing-among-the-techniques`, `class-diagrams-and-relationships`, `common-mistakes`, `fig-w06a-class-vs-object`, `fig-w06a-multiplicity`, `fig-w06a-pts-fragment`, `fig-w06a-triage`, `finding-classes-brainstorming-and-patterns`, `finding-classes-textual-analysis`, `from-behavior-to-structure-objects-and-classes`, `in-class-activity`, `key-terms`, `learning-objectives`, `many-to-many-and-the-link-in-the-middle`, `multiplicity`, `multiplicity-in-a-table`, `multiplicity-is-a-business-rule`, `objects-and-classes`, `operations`, `other-relationship-kinds-at-a-glance`, `overview`, `patterns`, `pulse-fitness-worked-example`, `reading-from-the-far-end`, `sources-further-reading`, `summary`, `underline-then-triage`, `visibility`, `what-the-triage-produces`, `whats-next`, `which-class-owns-an-operation`, `why-it-matters`, `widget-class-finder`

## Lecture 6B: Class diagram practice: CRC cards, aggregation, generalization and common mistakes
File: `course/lectures/week-06-b.md` (read it in full).
Allowed `ref` anchors (use as `week-06-b#anchor`): `a-catalogue-of-class-diagram-defects`, `a-traceability-table`, `aggregation-and-composition`, `check-yourself`, `checking-a-class-diagram-against-use-cases`, `class-diagram-versus-database-diagram`, `common-mistakes`, `crc-cards-testing-the-classes-by-acting-them-out`, `defect-7-the-attribute-you-can-compute`, `defects-1-and-2-multiplicity`, `defects-3-and-4-the-wrong-symbol`, `defects-5-and-6-facts-about-links`, `defects-8-to-10-keys-accessors-and-borrowed-hierarchies`, `fig-w06b-class-vs-table`, `fig-w06b-crc-walkthrough`, `fig-w06b-staff-hierarchy`, `fig-w06b-whole-part`, `from-cards-back-to-the-diagram`, `generalization`, `in-class-activity`, `key-terms`, `learning-objectives`, `overview`, `pulse-decisions`, `pulse-fitness-worked-example`, `running-a-walkthrough`, `sources-further-reading`, `summary`, `the-is-a-test`, `the-lifetime-test`, `two-directions`, `what-a-check-produces`, `what-a-crc-card-holds`, `what-a-good-card-looks-like`, `what-a-subclass-inherits`, `what-carries-over-and-what-does-not`, `whats-next`, `when-not-to-generalize`, `whole-part-notation`, `why-it-matters`, `widget-class-fixer`

Done means: `python3 scripts/site/bank.py week-06` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
