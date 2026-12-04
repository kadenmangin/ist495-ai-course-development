Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/lecture_check.py 13b
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/script_tools.py 13b
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py 13b
  <repo>/generative_course/course/.venv/bin/python3 (node) scripts/dev/widget_smoke.js nfr-architecture-mapper

=== BRIEF ===
# Work brief: Lecture 13B (Week 13, Lecture B)

Repo root: `<repo>/agentic_course/workspaces/lecture-13b`. Activate the environment with `source course/.venv/bin/activate` from the repo root.

## Read first, in this order
1. `course/AUTHORING.md` (the contract; follow it exactly).
2. `course/plan.json` entry for week 13 and the `objectives` map.
3. `course/assignments/CASE-pulse-fitness.md` and, for models, `course/assignments/assignment-04-solutions.md`, `assignment-03-solutions.md`.
4. This lecture has **no deck** (gap-filled). Draft it from `reference/my_notes.txt` (find the matching section), the legacy course content in `course/legacy/lectures/` (earlier Pulse Fitness phrasing of related topics) and your own knowledge of the DWT textbook topics. Set `status: gap-filled` and `STATUS: gap-filled, review needed`.
5. `reference/my_notes.txt`: the instructor's own notes (contains errors; see AUTHORING.md section 8).

## This lecture
- **Title:** Deployment diagram workshop and nonfunctional requirements to architecture decisions
- **Week topic:** Physical architecture layer design  |  **Reading:** DWT Ch. 11
- **Source:** gap
- **Scope to cover:** Deployment diagram workshop and mapping nonfunctional requirements to architecture decisions.
- **Signature visual / interactive:** Requirements-to-architecture mapper
- **Widget file to create:** `docs/assets/widgets/nfr-architecture-mapper.js` registered as `nfr-architecture-mapper` (you may build something better than the description if it teaches the same idea; keep the file name).
- **Sibling lecture this week (do not duplicate it):** 13A: Physical architecture layer: server-based, client-based and client-server, cloud and IoT. Scope: Server-based, client-based, client-server (2-tier, 3-tier, n-tier), software functions and hardware components, cloud, IoT, green IT, hardware/software specification and selection, operational, performance, security and cultural requirements, deployment diagrams.
- **Previous lecture:** 13A: Physical architecture layer: server-based, client-based and client-server, cloud and IoT
- **Next lecture (preview it in the summary and in the script's last segment):** 14A: System construction: programming, documentation and testing

## Files you write (and only these)
- `course/lectures/week-13-b.md`
- `course/lectures/scripts/week-13-b-script.md`
- `course/lectures/diagrams/w13b-*.svg` (at least one; two or three is better; optional generator scripts in `course/lectures/diagrams/src/`)
- `docs/assets/widgets/nfr-architecture-mapper.js`

## Quality bar
- Write like an excellent lecturer who respects the student: accurate, concrete, Pulse Fitness examples that carry real reasoning.
- The script must reach 7,500 to 8,500 narrated words through real teaching (worked reasoning, contrasts, short Pulse Fitness stories, analogies, common-error walkthroughs), never by repeating yourself. It must teach the same content as the lecture page, in the same order.
- Diagrams: accurate UML where UML applies. View your SVG source for sanity; keep text inside shapes.
- Widget: it must teach a specific idea interactively and pass `node scripts/dev/widget_smoke.js <name>`.
- Do not run `build_pages.py`, `build_quizzes.py`, or the video pipeline. Do not edit shared files (plan.json, scripts/site/*, CSS, widgets-core.js).
- Do not write quiz items; the quiz bank is a separate task done after both lectures of the week exist.

## Done means
`python3 scripts/site/lecture_check.py 13b` clean, `python3 scripts/site/script_tools.py 13b` clean (it also writes scenes.json, narration.txt and the placeholder .vtt), `python3 scripts/site/check_originality.py 13b` clean, `node scripts/dev/widget_smoke.js nfr-architecture-mapper` passing. Reply with the short report described in AUTHORING.md section 10.
