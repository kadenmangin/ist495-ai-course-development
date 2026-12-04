Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/lecture_check.py 2b
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/script_tools.py 2b
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py 2b
  <repo>/generative_course/course/.venv/bin/python3 (node) scripts/dev/widget_smoke.js winners-losers

=== BRIEF ===
# Work brief: Lecture 2B (Week 2, Lecture B)

Repo root: `<repo>/agentic_course/workspaces/lecture-2b`. Activate the environment with `source course/.venv/bin/activate` from the repo root.

## Read first, in this order
1. `course/AUTHORING.md` (the contract; follow it exactly).
2. `course/plan.json` entry for week 2 and the `objectives` map.
3. `course/assignments/CASE-pulse-fitness.md` and, for models, `course/assignments/assignment-04-solutions.md`, `assignment-03-solutions.md`.
4. This lecture has **no deck** (gap-filled). Draft it from `reference/my_notes.txt` (find the matching section), the legacy course content in `course/legacy/lectures/` (earlier Pulse Fitness phrasing of related topics) and your own knowledge of the DWT textbook topics. Set `status: gap-filled` and `STATUS: gap-filled, review needed`.
5. `reference/my_notes.txt`: the instructor's own notes (contains errors; see AUTHORING.md section 8).

## This lecture
- **Title:** Social informatics lead-in: technology and society as a two-way process
- **Week topic:** Technology, society and organizational adoption  |  **Reading:** Tornatzky & Fleischer (1990); DWT Ch. 1 (build vs. buy)
- **Source:** gap
- **Scope to cover:** Technology and society as a two-way process, why technology is not value-neutral, winners and losers, unintended effects, ethics. Introduced here and revisited in 15B.
- **Signature visual / interactive:** Stakeholder who-wins-who-loses sorter
- **Widget file to create:** `docs/assets/widgets/winners-losers.js` registered as `winners-losers` (you may build something better than the description if it teaches the same idea; keep the file name).
- **Sibling lecture this week (do not duplicate it):** 2A: Technology and society, diffusion, TOE and the hype cycle. Scope: Technology and society, innovation diffusion, the TOE (technology-organization-environment) framework, technology adoption trends, the Gartner Hype Cycle, a modern history of technology in organizations (1950s to 2020s), build vs buy vs hybrid.
- **Previous lecture:** 2A: Technology and society, diffusion, TOE and the hype cycle
- **Next lecture (preview it in the summary and in the script's last segment):** 3A: SDLC context: planning, project initiation, feasibility and the business case

## Files you write (and only these)
- `course/lectures/week-02-b.md`
- `course/lectures/scripts/week-02-b-script.md`
- `course/lectures/diagrams/w02b-*.svg` (at least one; two or three is better; optional generator scripts in `course/lectures/diagrams/src/`)
- `docs/assets/widgets/winners-losers.js`

## Quality bar
- Write like an excellent lecturer who respects the student: accurate, concrete, Pulse Fitness examples that carry real reasoning.
- The script must reach 7,500 to 8,500 narrated words through real teaching (worked reasoning, contrasts, short Pulse Fitness stories, analogies, common-error walkthroughs), never by repeating yourself. It must teach the same content as the lecture page, in the same order.
- Diagrams: accurate UML where UML applies. View your SVG source for sanity; keep text inside shapes.
- Widget: it must teach a specific idea interactively and pass `node scripts/dev/widget_smoke.js <name>`.
- Do not run `build_pages.py`, `build_quizzes.py`, or the video pipeline. Do not edit shared files (plan.json, scripts/site/*, CSS, widgets-core.js).
- Do not write quiz items; the quiz bank is a separate task done after both lectures of the week exist.

## Done means
`python3 scripts/site/lecture_check.py 2b` clean, `python3 scripts/site/script_tools.py 2b` clean (it also writes scenes.json, narration.txt and the placeholder .vtt), `python3 scripts/site/check_originality.py 2b` clean, `node scripts/dev/widget_smoke.js winners-losers` passing. Reply with the short report described in AUTHORING.md section 10.

## Lecture pack (instructor-supplied, this lecture's video was made from it)
Folder: `<repo>/agentic_course/workspaces/lecture-2b/reference/packs/Week02B_Pack` with parts Part1, Part2, Part3, Part4, Part5, Part6. Each part has a `1_Script_PartN.txt` (the spoken script), numbered slide images (`*.png`, look at them) and a fact sheet PDF. Your lecture page and narration script must cover the same topics in the same order as the pack's parts, so the six lecture-video parts line up with your six main sections. Rewrite everything in your own words; never copy sentences from the pack scripts.
