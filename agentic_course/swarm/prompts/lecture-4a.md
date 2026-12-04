Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it.

You are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.
Run checks with these exact commands from the repo root:
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/lecture_check.py 4a
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/script_tools.py 4a
  <repo>/generative_course/course/.venv/bin/python3 scripts/site/check_originality.py 4a
  <repo>/generative_course/course/.venv/bin/python3 (node) scripts/dev/widget_smoke.js methodology-picker

=== BRIEF ===
# Work brief: Lecture 4A (Week 4, Lecture A)

Repo root: `<repo>/agentic_course/workspaces/lecture-4a`. Activate the environment with `source course/.venv/bin/activate` from the repo root.

## Read first, in this order
1. `course/AUTHORING.md` (the contract; follow it exactly).
2. `course/plan.json` entry for week 4 and the `objectives` map.
3. `course/assignments/CASE-pulse-fitness.md` and, for models, `course/assignments/assignment-04-solutions.md`, `assignment-03-solutions.md`.
4. The instructor's deck for this lecture: `<repo>/agentic_course/workspaces/lecture-4a/reference/class_decks/4A_-_ETI_420.pptx.txt` (topics, order and depth only; rewrite everything in your own words).
5. `reference/my_notes.txt`: the instructor's own notes (contains errors; see AUTHORING.md section 8).

## This lecture
- **Title:** Systems development methodologies
- **Week topic:** Methodologies and requirements determination  |  **Reading:** DWT Ch. 1 (methodologies); DWT Ch. 3
- **Source:** deck (deck 4A)
- **Scope to cover:** Process-centered vs data-centered vs object-oriented; waterfall, parallel, RAD (phased, prototyping, throwaway), OO analysis and design, Agile manifesto (4 values, 12 principles), XP, Scrum, DevOps, custom methodologies, the Unified Process (phases and workflows).
- **Signature visual / interactive:** Methodology picker (sliders for clarity, risk, schedule, team size, then a recommendation with reasons); waterfall vs agile timeline animation
- **Widget file to create:** `docs/assets/widgets/methodology-picker.js` registered as `methodology-picker` (you may build something better than the description if it teaches the same idea; keep the file name).
- **Sibling lecture this week (do not duplicate it):** 4B: Requirements determination. Scope: Functional vs non-functional requirements, requirement quality, best practices, five gathering techniques (interviews, JAD, questionnaires, document analysis, observation), technique comparison, storyboarding, prototyping, AI-assisted requirements work.
- **Previous lecture:** 3B: Introduction to systems analysis and design: the SDLC and analyst roles
- **Next lecture (preview it in the summary and in the script's last segment):** 4B: Requirements determination

## Files you write (and only these)
- `course/lectures/week-04-a.md`
- `course/lectures/scripts/week-04-a-script.md`
- `course/lectures/diagrams/w04a-*.svg` (at least one; two or three is better; optional generator scripts in `course/lectures/diagrams/src/`)
- `docs/assets/widgets/methodology-picker.js`

## Quality bar
- Write like an excellent lecturer who respects the student: accurate, concrete, Pulse Fitness examples that carry real reasoning.
- The script must reach 7,500 to 8,500 narrated words through real teaching (worked reasoning, contrasts, short Pulse Fitness stories, analogies, common-error walkthroughs), never by repeating yourself. It must teach the same content as the lecture page, in the same order.
- Diagrams: accurate UML where UML applies. View your SVG source for sanity; keep text inside shapes.
- Widget: it must teach a specific idea interactively and pass `node scripts/dev/widget_smoke.js <name>`.
- Do not run `build_pages.py`, `build_quizzes.py`, or the video pipeline. Do not edit shared files (plan.json, scripts/site/*, CSS, widgets-core.js).
- Do not write quiz items; the quiz bank is a separate task done after both lectures of the week exist.

## Done means
`python3 scripts/site/lecture_check.py 4a` clean, `python3 scripts/site/script_tools.py 4a` clean (it also writes scenes.json, narration.txt and the placeholder .vtt), `python3 scripts/site/check_originality.py 4a` clean, `node scripts/dev/widget_smoke.js methodology-picker` passing. Reply with the short report described in AUTHORING.md section 10.
