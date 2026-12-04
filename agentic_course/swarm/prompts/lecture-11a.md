Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/lecture_check.py 11a
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/script_tools.py 11a
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py 11a
  <repo>/generative_course/course/.venv/bin/python3 (node) scripts/dev/widget_smoke.js persistence-chooser

=== BRIEF ===
# Work brief: Lecture 11A (Week 11, Lecture A)

Repo root: `<repo>/agentic_course/workspaces/lecture-11a`. Activate the environment with `source course/.venv/bin/activate` from the repo root.

## Read first, in this order
1. `course/AUTHORING.md` (the contract; follow it exactly).
2. `course/plan.json` entry for week 11 and the `objectives` map.
3. `course/assignments/CASE-pulse-fitness.md` and, for models, `course/assignments/assignment-04-solutions.md`, `assignment-03-solutions.md`.
4. The instructor's deck for this lecture: `<repo>/agentic_course/workspaces/lecture-11a/reference/class_decks/11A_-_ETI_420.pptx.txt` (topics, order and depth only; rewrite everything in your own words).
5. `reference/my_notes.txt`: the instructor's own notes (contains errors; see AUTHORING.md section 8).

## This lecture
- **Title:** Data management layer: persistence, files, relational and NoSQL databases
- **Week topic:** Data management and data access layers  |  **Reading:** DWT Ch. 9
- **Source:** deck (deck 11A)
- **Scope to cover:** Object persistence, files (sequential vs random), file types (master, lookup, transaction, audit, history), relational DB, object-oriented DB, object-relational DB, NoSQL (key-value, document, graph, time-series, in-memory), cloud DBs, distributed DBs and fog computing, how to choose.
- **Signature visual / interactive:** Persistence-format comparison table with filter; SQL vs NoSQL explainer
- **Widget file to create:** `docs/assets/widgets/persistence-chooser.js` registered as `persistence-chooser` (you may build something better than the description if it teaches the same idea; keep the file name).
- **Sibling lecture this week (do not duplicate it):** 11B: Data access layer: separation of concerns, mapping, ORM and CRUD. Scope: Separation of concerns, DAL responsibilities, mapping problem domain classes to a data model, entity models and DTOs, ORM vs SQL, connection management, CRUD mapped to SQL.
- **Previous lecture:** 10B: Applying patterns and writing method specifications (workshop)
- **Next lecture (preview it in the summary and in the script's last segment):** 11B: Data access layer: separation of concerns, mapping, ORM and CRUD

## Files you write (and only these)
- `course/lectures/week-11-a.md`
- `course/lectures/scripts/week-11-a-script.md`
- `course/lectures/diagrams/w11a-*.svg` (at least one; two or three is better; optional generator scripts in `course/lectures/diagrams/src/`)
- `docs/assets/widgets/persistence-chooser.js`

## Quality bar
- Write like an excellent lecturer who respects the student: accurate, concrete, Pulse Fitness examples that carry real reasoning.
- The script must reach 7,500 to 8,500 narrated words through real teaching (worked reasoning, contrasts, short Pulse Fitness stories, analogies, common-error walkthroughs), never by repeating yourself. It must teach the same content as the lecture page, in the same order.
- Diagrams: accurate UML where UML applies. View your SVG source for sanity; keep text inside shapes.
- Widget: it must teach a specific idea interactively and pass `node scripts/dev/widget_smoke.js <name>`.
- Do not run `build_pages.py`, `build_quizzes.py`, or the video pipeline. Do not edit shared files (plan.json, scripts/site/*, CSS, widgets-core.js).
- Do not write quiz items; the quiz bank is a separate task done after both lectures of the week exist.

## Done means
`python3 scripts/site/lecture_check.py 11a` clean, `python3 scripts/site/script_tools.py 11a` clean (it also writes scenes.json, narration.txt and the placeholder .vtt), `python3 scripts/site/check_originality.py 11a` clean, `node scripts/dev/widget_smoke.js persistence-chooser` passing. Reply with the short report described in AUTHORING.md section 10.
