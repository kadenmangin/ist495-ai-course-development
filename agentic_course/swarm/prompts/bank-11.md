Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-11
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 11 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-11`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-11.json`.

Quiz id: `week-11-quiz`; title: `Week 11 Quiz: Data management and data access layers`; `"week": 11`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 11A: Data management layer: persistence, files, relational and NoSQL databases
File: `course/lectures/week-11-a.md` (read it in full).
Allowed `ref` anchors (use as `week-11-a#anchor`): `acid-what-makes-a-transaction-trustworthy`, `check-yourself`, `cloud-databases`, `common-mistakes`, `distributed-databases`, `fig-w11a-persistence-formats`, `fig-w11a-relational-schema`, `fig-w11a-sql-vs-document`, `fig-w11a-where-data-lives`, `files-sequential-random-access-and-the-five-roles`, `fog-computing`, `from-files-to-a-database`, `how-to-choose-a-persistence-format`, `in-class-activity`, `key-terms`, `learning-objectives`, `normalization-and-indexes`, `nosql-data-stores`, `object-oriented-databases`, `object-persistence-and-the-data-management-layer`, `object-relational-databases`, `objects-in-databases-object-oriented-and-object-relational`, `overview`, `pulse-fitness-worked-example`, `relational-databases-tables-keys-sql-and-acid`, `sources-further-reading`, `sql-and-nosql-side-by-side`, `sql-works-on-sets-of-rows`, `summary`, `tables-keys-and-referential-integrity`, `the-five-families`, `the-five-file-roles`, `the-impedance-mismatch`, `the-three-steps-of-data-management-design`, `two-ways-to-reach-a-record`, `what-a-format-is-judged-on`, `what-files-are-good-and-bad-at`, `whats-next`, `where-the-data-lives-cloud-distributed-and-fog`, `why-data-must-persist`, `why-it-matters`, `why-nosql-appeared`, `widget-persistence-chooser`

## Lecture 11B: Data access layer: separation of concerns, mapping, ORM and CRUD
File: `course/lectures/week-11-b.md` (read it in full).
Allowed `ref` anchors (use as `week-11-b#anchor`): `check-yourself`, `choosing-for-pulse`, `common-mistakes`, `composition-aggregation-and-cascade`, `concerns-and-reasons-to-change`, `connection-management`, `crud-mapped-to-sql`, `entity-models-and-data-transfer-objects`, `errors`, `fig-w11b-class-to-table`, `fig-w11b-dal-structure`, `fig-w11b-generalization`, `fig-w11b-request-path`, `foreign-keys-go-on-the-many-side`, `in-class-activity`, `key-terms`, `learning-objectives`, `mapping-classes-to-tables`, `one-request-through-the-layers`, `opening-pooling-and-closing`, `orm-or-hand-written-sql`, `overview`, `parameterized-queries-and-sql-injection`, `pulse-fitness-worked-example`, `separation-of-concerns-and-the-data-access-layer`, `sources-further-reading`, `summary`, `the-mapping-rules`, `the-n1-query-problem`, `the-structure-service-interface-and-implementation`, `three-ways-to-store-a-generalization`, `transactions-as-the-unit-of-work`, `what-an-orm-does`, `what-the-data-access-layer-is-responsible-for`, `whats-next`, `why-it-matters`, `widget-crud-sql`

Done means: `python3 scripts/site/bank.py week-11` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
