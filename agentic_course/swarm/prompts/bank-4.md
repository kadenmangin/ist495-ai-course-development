Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-04
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 4 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-4`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-04.json`.

Quiz id: `week-04-quiz`; title: `Week 4 Quiz: Methodologies and requirements determination`; `"week": 4`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 4A: Systems development methodologies
File: `course/lectures/week-04-a.md` (read it in full).
Allowed `ref` anchors (use as `week-04-a#anchor`): `agile-development-the-manifesto-and-its-principles`, `arrangement-in-time-predictive-and-adaptive`, `check-yourself`, `choosing-a-method`, `common-mistakes`, `custom-methodologies`, `custom-methodologies-the-unified-process-and-choosing-a-method`, `decomposition-process-data-or-object`, `devops`, `evolutionary-prototyping`, `extreme-programming-scrum-and-devops`, `extreme-programming-xp`, `fig-w04a-three-decompositions`, `fig-w04a-unified-process`, `fig-w04a-waterfall-vs-iterative`, `in-class-activity`, `key-terms`, `learning-objectives`, `methodologies-and-three-ways-to-decompose-a-problem`, `object-oriented-analysis-and-design`, `overview`, `parallel-development`, `phased-development`, `pulse-fitness-worked-example`, `rapid-application-development-phased-prototyping-and-throwaway`, `scrum`, `sources-further-reading`, `structured-methodologies-waterfall-and-parallel-development`, `summary`, `the-unified-process-up`, `throwaway-prototyping`, `waterfall`, `what-an-iteration-looks-like`, `whats-next`, `why-it-matters`, `widget-methodology-picker`

## Lecture 4B: Requirements determination
File: `course/lectures/week-04-b.md` (read it in full).
Allowed `ref` anchors (use as `week-04-b#anchor`): `a-quick-test-for-sorting`, `a-working-rule`, `ai-assisted-requirements-work`, `best-practices-for-gathering`, `check-yourself`, `choosing-and-combining-techniques-for-pulse-fitness`, `common-mistakes`, `comparing-the-techniques`, `designing-a-good-one`, `document-analysis`, `fig-w04b-question-levels`, `fig-w04b-technique-heatmap`, `fig-w04b-waitlist-storyboard`, `from-business-need-to-detailed-requirement`, `functional-and-non-functional-requirements`, `how-a-session-is-run`, `how-methodology-changes-the-rhythm`, `in-class-activity`, `interviews`, `joint-application-development-jad`, `key-terms`, `learning-objectives`, `observation`, `overview`, `pulse-fitness-worked-example`, `questionnaires`, `questions-of-what-not-how`, `reading-the-grid`, `requirement-quality`, `rules-of-good-observation`, `sources-further-reading`, `storyboarding-and-prototyping`, `strengths-and-risks`, `summary`, `the-five-steps`, `the-limit`, `the-same-feature-two-requirements`, `the-shape-of-a-requirement-row`, `the-weakness-to-remember`, `three-kinds-of-question`, `top-down-and-bottom-up`, `using-them-well`, `what-can-go-wrong`, `what-good-requirements-work-gives-the-project`, `what-jad-is-good-at`, `what-requirements-determination-is`, `what-the-storyboard-exposed`, `what-to-look-for`, `whats-next`, `where-the-line-gets-blurry`, `where-the-risk-lies`, `why-it-matters`, `widget-requirement-sorter`, `words-that-warn-you`

Done means: `python3 scripts/site/bank.py week-04` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
