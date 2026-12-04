Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/lecture_check.py 3a
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/script_tools.py 3a
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py 3a
  <repo>/generative_course/course/.venv/bin/python3 (node) scripts/dev/widget_smoke.js feasibility-scorecard

=== BRIEF ===
# Work brief: Lecture 3A (Week 3, Lecture A)

Repo root: `<repo>/agentic_course/workspaces/lecture-3a`. Activate the environment with `source course/.venv/bin/activate` from the repo root.

## Read first, in this order
1. `course/AUTHORING.md` (the contract; follow it exactly).
2. `course/plan.json` entry for week 3 and the `objectives` map.
3. `course/assignments/CASE-pulse-fitness.md` and, for models, `course/assignments/assignment-04-solutions.md`, `assignment-03-solutions.md`.
4. This lecture has **no deck** (gap-filled). Draft it from `reference/my_notes.txt` (find the matching section), the legacy course content in `course/legacy/lectures/` (earlier Pulse Fitness phrasing of related topics) and your own knowledge of the DWT textbook topics. Set `status: gap-filled` and `STATUS: gap-filled, review needed`.
5. `reference/my_notes.txt`: the instructor's own notes (contains errors; see AUTHORING.md section 8).

## This lecture
- **Title:** SDLC context: planning, project initiation, feasibility and the business case
- **Week topic:** Planning the project and meeting the SDLC  |  **Reading:** DWT Ch. 2, Ch. 1
- **Source:** gap
- **Scope to cover:** Where analysts fit, planning phase detail, project initiation, feasibility (technical, economic, organizational), project selection, the business case.
- **Signature visual / interactive:** Feasibility scorecard with weights; Pulse Fitness business case mini-model
- **Widget file to create:** `docs/assets/widgets/feasibility-scorecard.js` registered as `feasibility-scorecard` (you may build something better than the description if it teaches the same idea; keep the file name).
- **Sibling lecture this week (do not duplicate it):** 3B: Introduction to systems analysis and design: the SDLC and analyst roles. Scope: The SDLC four phases, what each produces, analyst roles (business, systems, infrastructure, change management, project manager), the analyst goal is value, not a wonderful system.
- **Previous lecture:** 2B: Social informatics lead-in: technology and society as a two-way process
- **Next lecture (preview it in the summary and in the script's last segment):** 3B: Introduction to systems analysis and design: the SDLC and analyst roles

## Files you write (and only these)
- `course/lectures/week-03-a.md`
- `course/lectures/scripts/week-03-a-script.md`
- `course/lectures/diagrams/w03a-*.svg` (at least one; two or three is better; optional generator scripts in `course/lectures/diagrams/src/`)
- `docs/assets/widgets/feasibility-scorecard.js`

## Quality bar
- Write like an excellent lecturer who respects the student: accurate, concrete, Pulse Fitness examples that carry real reasoning.
- The script must reach 7,500 to 8,500 narrated words through real teaching (worked reasoning, contrasts, short Pulse Fitness stories, analogies, common-error walkthroughs), never by repeating yourself. It must teach the same content as the lecture page, in the same order.
- Diagrams: accurate UML where UML applies. View your SVG source for sanity; keep text inside shapes.
- Widget: it must teach a specific idea interactively and pass `node scripts/dev/widget_smoke.js <name>`.
- Do not run `build_pages.py`, `build_quizzes.py`, or the video pipeline. Do not edit shared files (plan.json, scripts/site/*, CSS, widgets-core.js).
- Do not write quiz items; the quiz bank is a separate task done after both lectures of the week exist.

## Done means
`python3 scripts/site/lecture_check.py 3a` clean, `python3 scripts/site/script_tools.py 3a` clean (it also writes scenes.json, narration.txt and the placeholder .vtt), `python3 scripts/site/check_originality.py 3a` clean, `node scripts/dev/widget_smoke.js feasibility-scorecard` passing. Reply with the short report described in AUTHORING.md section 10.
