Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/lecture_check.py 8b
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/script_tools.py 8b
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py 8b
  <repo>/generative_course/course/.venv/bin/python3 (node) scripts/dev/widget_smoke.js strategy-decision

=== BRIEF ===
# Work brief: Lecture 8B (Week 8, Lecture B)

Repo root: `<repo>/agentic_course/workspaces/lecture-8b`. Activate the environment with `source course/.venv/bin/activate` from the repo root.

## Read first, in this order
1. `course/AUTHORING.md` (the contract; follow it exactly).
2. `course/plan.json` entry for week 8 and the `objectives` map.
3. `course/assignments/CASE-pulse-fitness.md` and, for models, `course/assignments/assignment-04-solutions.md`, `assignment-03-solutions.md`.
4. This lecture has **no deck** (gap-filled). Draft it from `reference/my_notes.txt` (find the matching section), the legacy course content in `course/legacy/lectures/` (earlier Pulse Fitness phrasing of related topics) and your own knowledge of the DWT textbook topics. Set `status: gap-filled` and `STATUS: gap-filled, review needed`.
5. `reference/my_notes.txt`: the instructor's own notes (contains errors; see AUTHORING.md section 8).

## This lecture
- **Title:** Design strategy in depth and design-model review workshop
- **Week topic:** Moving into design: verification, layers, coupling, cohesion and strategy  |  **Reading:** DWT Ch. 7
- **Source:** gap
- **Scope to cover:** Choosing custom vs packaged vs outsourced for Pulse Fitness, with trade-offs; a design-model review workshop.
- **Signature visual / interactive:** Strategy decision tool
- **Widget file to create:** `docs/assets/widgets/strategy-decision.js` registered as `strategy-decision` (you may build something better than the description if it teaches the same idea; keep the file name).
- **Sibling lecture this week (do not duplicate it):** 8A: Moving to design: verifying models, layers, coupling, cohesion and design strategies. Scope: Verifying analysis models (fidelity, balancing), factoring, abstraction and refinement, partitions and collaborations, layers (foundation, problem domain, data management, HCI, physical architecture), package diagram, coupling, cohesion, connascence, design strategies (custom, packaged, outsourcing) and how to choose.
- **Previous lecture:** 8A: Moving to design: verifying models, layers, coupling, cohesion and design strategies
- **Next lecture (preview it in the summary and in the script's last segment):** 9A: Midterm review: Weeks 1 to 8

## Files you write (and only these)
- `course/lectures/week-08-b.md`
- `course/lectures/scripts/week-08-b-script.md`
- `course/lectures/diagrams/w08b-*.svg` (at least one; two or three is better; optional generator scripts in `course/lectures/diagrams/src/`)
- `docs/assets/widgets/strategy-decision.js`

## Quality bar
- Write like an excellent lecturer who respects the student: accurate, concrete, Pulse Fitness examples that carry real reasoning.
- The script must reach 7,500 to 8,500 narrated words through real teaching (worked reasoning, contrasts, short Pulse Fitness stories, analogies, common-error walkthroughs), never by repeating yourself. It must teach the same content as the lecture page, in the same order.
- Diagrams: accurate UML where UML applies. View your SVG source for sanity; keep text inside shapes.
- Widget: it must teach a specific idea interactively and pass `node scripts/dev/widget_smoke.js <name>`.
- Do not run `build_pages.py`, `build_quizzes.py`, or the video pipeline. Do not edit shared files (plan.json, scripts/site/*, CSS, widgets-core.js).
- Do not write quiz items; the quiz bank is a separate task done after both lectures of the week exist.

## Done means
`python3 scripts/site/lecture_check.py 8b` clean, `python3 scripts/site/script_tools.py 8b` clean (it also writes scenes.json, narration.txt and the placeholder .vtt), `python3 scripts/site/check_originality.py 8b` clean, `node scripts/dev/widget_smoke.js strategy-decision` passing. Reply with the short report described in AUTHORING.md section 10.
