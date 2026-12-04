Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/bank.py week-14
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py

=== BRIEF ===
# Work brief: Week 14 quiz bank

Repo root: `<repo>/agentic_course/workspaces/bank-14`. Activate with `source course/.venv/bin/activate`.

Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages below (the quiz covers both). Write `course/quizbank/week-14.json`.

Quiz id: `week-14-quiz`; title: `Week 14 Quiz: System construction and testing`; `"week": 14`; `"minutes": 15`; `"kind": "quiz"`.
About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types (mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; 2 or 3 variants per item. Items cite `ref` anchors from the lists below.

## Lecture 14A: System construction: programming, documentation and testing
File: `course/lectures/week-14-a.md` (read it in full).
Allowed `ref` anchors (use as `week-14-a#anchor`): `a-one-page-test-plan-template`, `acceptance-testing-alpha-and-beta`, `acceptance-testing-security-and-the-test-plan`, `check-yourself`, `choosing-a-programming-language-and-cultural-issues`, `common-mistakes`, `configuration-and-change-in-practice`, `construction-and-the-analysts-role-in-programming`, `criteria-not-fashion`, `cultural-issues-on-a-programming-team`, `designing-the-documentation-structure`, `documentation-system-and-user`, `fig-w14a-booking-test-grid`, `fig-w14a-documentation-map`, `fig-w14a-test-pyramid`, `four-levels-one-order`, `in-class-activity`, `integration-and-system-testing`, `integration-testing-do-the-parts-work-together`, `key-terms`, `learning-objectives`, `overview`, `pulse-fitness-worked-example`, `reference-procedures-and-tutorials`, `security-in-testing`, `sources-further-reading`, `summary`, `system-testing-does-the-whole-system-meet-the-business-need`, `testing-purpose-levels-and-unit-tests`, `the-decision-may-not-be-yours-and-may-not-exist`, `two-audiences-two-kinds-of-document`, `unit-testing-black-box-and-white-box`, `what-construction-includes`, `what-testing-is-for`, `what-the-analyst-does-while-programmers-program`, `whats-next`, `why-it-matters`, `widget-test-type-finder`

## Lecture 14B: Test planning and defect tracking workshop
File: `course/lectures/week-14-b.md` (read it in full).
Allowed `ref` anchors (use as `week-14-b#anchor`): `a-defect-is-an-object-with-states`, `a-good-expected-result`, `a-plan-has-a-budget-and-a-clock`, `anatomy-of-a-report-someone-else-can-reproduce`, `boundary-and-data-choices`, `check-yourself`, `common-mistakes`, `designing-test-cases-from-the-models`, `entry-and-exit-criteria`, `environments-and-data`, `every-test-traces-to-something`, `executing-and-recording`, `fig-w14b-booking-test-grid`, `fig-w14b-defect-lifecycle`, `fig-w14b-severity-priority`, `from-test-strategy-to-test-plan`, `in-class-activity`, `key-terms`, `learning-objectives`, `overview`, `pulse-fitness-worked-example`, `reading-trends-not-just-totals`, `running-a-test-cycle`, `scope-is-a-decision-about-risk`, `severity-and-priority-are-different-questions`, `sources-further-reading`, `state-based-test-design-with-the-booking-machine`, `strategy-and-plan-are-different-documents`, `summary`, `the-defect-lifecycle`, `the-release-decision`, `the-test-summary-report`, `the-triage-meeting`, `triage-metrics-and-the-release-decision`, `try-it-the-defect-log`, `whats-next`, `why-it-matters`, `widget-defect-lifecycle`, `writing-a-defect-report`

Done means: `python3 scripts/site/bank.py week-14` clean and `python3 scripts/site/check_originality.py` clean. Reply with the short report from AUTHORING.md section 10.
