Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/lecture_check.py 5a
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/script_tools.py 5a
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py 5a
  <repo>/generative_course/course/.venv/bin/python3 (node) scripts/dev/widget_smoke.js traceability-matrix

=== BRIEF ===
# Work brief: Lecture 5A (Week 5, Lecture A)

Repo root: `<repo>/agentic_course/workspaces/lecture-5a`. Activate the environment with `source course/.venv/bin/activate` from the repo root.

## Read first, in this order
1. `course/AUTHORING.md` (the contract; follow it exactly).
2. `course/plan.json` entry for week 5 and the `objectives` map.
3. `course/assignments/CASE-pulse-fitness.md` and, for models, `course/assignments/assignment-04-solutions.md`, `assignment-03-solutions.md`.
4. This lecture has **no deck** (gap-filled). Draft it from `reference/my_notes.txt` (find the matching section), the legacy course content in `course/legacy/lectures/` (earlier Pulse Fitness phrasing of related topics) and your own knowledge of the DWT textbook topics. Set `status: gap-filled` and `STATUS: gap-filled, review needed`.
5. `reference/my_notes.txt`: the instructor's own notes (contains errors; see AUTHORING.md section 8).

## This lecture
- **Title:** Requirements follow-through: definition document, traceability and as-is vs to-be
- **Week topic:** Requirements follow-through and business modelling with UML  |  **Reading:** DWT Ch. 3, Ch. 4
- **Source:** gap
- **Scope to cover:** Requirements definition document, traceability, system request and system proposal, as-is vs to-be analysis.
- **Signature visual / interactive:** Traceability matrix demo
- **Widget file to create:** `docs/assets/widgets/traceability-matrix.js` registered as `traceability-matrix` (you may build something better than the description if it teaches the same idea; keep the file name).
- **Sibling lecture this week (do not duplicate it):** 5B: Business modelling and UML: object-oriented ideas and use-case diagrams. Scope: Why we model, UML views and diagram families, OO principles (encapsulation, abstraction, inheritance, polymorphism), OO vs procedural vs functional, use-case diagrams: actors, relationships (association, include, extend, generalization), the 5-step method, best practices.
- **Previous lecture:** 4B: Requirements determination
- **Next lecture (preview it in the summary and in the script's last segment):** 5B: Business modelling and UML: object-oriented ideas and use-case diagrams

## Files you write (and only these)
- `course/lectures/week-05-a.md`
- `course/lectures/scripts/week-05-a-script.md`
- `course/lectures/diagrams/w05a-*.svg` (at least one; two or three is better; optional generator scripts in `course/lectures/diagrams/src/`)
- `docs/assets/widgets/traceability-matrix.js`

## Quality bar
- Write like an excellent lecturer who respects the student: accurate, concrete, Pulse Fitness examples that carry real reasoning.
- The script must reach 7,500 to 8,500 narrated words through real teaching (worked reasoning, contrasts, short Pulse Fitness stories, analogies, common-error walkthroughs), never by repeating yourself. It must teach the same content as the lecture page, in the same order.
- Diagrams: accurate UML where UML applies. View your SVG source for sanity; keep text inside shapes.
- Widget: it must teach a specific idea interactively and pass `node scripts/dev/widget_smoke.js <name>`.
- Do not run `build_pages.py`, `build_quizzes.py`, or the video pipeline. Do not edit shared files (plan.json, scripts/site/*, CSS, widgets-core.js).
- Do not write quiz items; the quiz bank is a separate task done after both lectures of the week exist.

## Done means
`python3 scripts/site/lecture_check.py 5a` clean, `python3 scripts/site/script_tools.py 5a` clean (it also writes scenes.json, narration.txt and the placeholder .vtt), `python3 scripts/site/check_originality.py 5a` clean, `node scripts/dev/widget_smoke.js traceability-matrix` passing. Reply with the short report described in AUTHORING.md section 10.
