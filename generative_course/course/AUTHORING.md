# IST 420 authoring contract

This is the contract for everything under `course/lectures/`, `course/quizbank/` and the lecture widgets and diagrams. It exists so any author (human or agent) can write one lecture and have it pass the same checks as the others. `course/plan.json` is the single source of truth for the course shape; counts, weeks and due dates are derived from it. Never hand-type a count in prose.

## 0. Quick start for one lecture

For lecture `4b` you write these files and nothing else:

| File | What |
|---|---|
| `course/lectures/week-04-b.md` | the lecture page (section 3) |
| `course/lectures/scripts/week-04-b-script.md` | the 60-minute video script (section 6) |
| `course/lectures/diagrams/w04b-*.svg` | one or more static diagrams (section 4) |
| `docs/assets/widgets/<widget-name>.js` | the interactive element(s) (section 5) |
| `course/quizbank/week-04.json` | once per week, covering both lectures (section 7) |

Run these until clean:

```bash
source course/.venv/bin/activate
python3 scripts/site/lecture_check.py 4a 4b      # lecture markdown contract
python3 scripts/site/script_tools.py 4a 4b       # script contract; also writes scenes.json, narration.txt, .vtt
python3 scripts/site/bank.py week-04             # quiz bank contract
node scripts/dev/widget_smoke.js <widget-name>   # mounts the widget in jsdom, clicks every control, fails on errors or network use
```

The widget smoke test needs the dev dependencies once: `cd scripts/dev && npm install`. They are already installed in this checkout.

Do not edit `course/plan.json`, `scripts/site/*`, `docs/assets/style.css`, `docs/assets/lecture.css`, `docs/assets/widgets-core.js` or another lecture's files. If you need something changed there, say so in your final report instead of editing.

## 1. Sources, originality and accuracy

- Topics, sequence and depth come from the instructor's class decks and notes in `reference/class_decks/*.txt` and `reference/my_notes.txt` (not published; local only). Gap-filled lectures (`source: gap` in plan.json) have no deck: draft them from the notes, from our existing course content in `course/legacy/lectures/`, and from the textbook topics.
- **Rewrite everything in your own words.** Do not copy slide text, slide images or the instructor's examples. Draw your own diagrams. A checker (`scripts/site/check_originality.py`) compares published text against the reference files and fails on shared runs of eight or more words.
- Never put the instructor's name, a term, or section branding on any page. The course is "IST 420".
- Where the deck cites a source, cite the same source in "Sources & further reading". Known sources: Dennis, Wixom & Tegarden (DWT) *Systems Analysis and Design: An Object-Oriented Approach with UML*; Krupczak (2024) *Understanding Technological Systems*; Arnold & Wade (2015) systems thinking definition; Boell & Cecez-Kecmanovic (2015) what is an information system; Tornatzky & Fleischer (1990) *The Processes of Technological Innovation*; Gartner Hype Cycle; the Agile Manifesto; the Gang of Four design patterns; Hofstede's cultural dimensions. Cite only what you actually use and describe each in a few words.
- **Do not invent facts, statistics, dates or quotes.** If a number is not in a source or in the Pulse Fitness case packet, do not add it. Our case is fictional, so Pulse Fitness numbers must come from `course/assignments/CASE-pulse-fitness.md` or be clearly labeled as an illustrative assumption for the exercise.
- Teach the corrected versions listed in section 8.

## 2. The running case: Pulse Fitness (canon)

Read `course/assignments/CASE-pulse-fitness.md` first. The canonical models are fixed and must stay consistent everywhere:

- **Class model** (11 classes, 9 associations): Member, Membership, Studio, ClassSession, Booking, StaffMember (superclass) with Instructor and PersonalTrainer, PersonalTrainingSession, Equipment, MaintenanceRecord. See `course/assignments/assignment-04-solutions.md`.
- **Booking state machine** (also Lab 03): states Requested (initial), Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow. Transitions: Requested to Confirmed on capacityChecked [seats available]; Requested to Waitlisted on capacityChecked [class full]; Waitlisted to Confirmed on spotOpened [next in line]; Waitlisted to Cancelled on memberCancels; Confirmed to Cancelled on memberCancels [before class start]; Confirmed to CheckedIn on checkIn [on class day, before class end]; Confirmed to NoShow on classEnds [never checked in]; CheckedIn to Completed on classEnds. A *Membership* lifecycle (for Week 7B) is new; keep it consistent with the case packet's membership tiers and do not contradict the Booking machine.
- **Use cases and actors:** see `course/assignments/assignment-03-solutions.md`.
- Mirror the structure of the real class's in-class activities, but always with Pulse Fitness scenarios. Never switch to a library case.
- Other canon: four studios, ClassSpot sunset deadline of 8 months, the PBMS project, the three disconnected tools, the stakeholder roster. Use `course/legacy/lectures/` for earlier phrasing of the same facts.

## 3. Lecture page contract (`week-NN-a.md` / `week-NN-b.md`)

Front matter first (exactly these keys, one per line):

```
---
week: 4
lecture: b
title: Requirements determination
status: deck-based
minutes: 60
objectives: CO-3, CO-1
---
```

`status` is `deck-based` or `gap-filled` (must match plan.json `source`). `objectives` lists the course objectives (keys of `objectives` in plan.json) the lecture advances. The page builder adds the title bar, badge, video panel, in-page navigation and the links to the script, transcript and outline; do not write those.

Body: H2 sections in **exactly this order**. Concept sections (any number, at least one, free titles) go between Key terms and the worked example, in the same order as the script's segments.

1. `## Overview` : 5 to 8 sentences, plain language.
2. `## Why it matters` : tie to a real analyst task.
3. `## Learning objectives` : 3 to 5 measurable objectives as a list; **each ends with a tag** like `(CO-3)`.
4. `## Key terms` : 6 to 12 lines, each `- **Term**: short exact definition.`
5. `## <concept section>` ... : the teaching content. H3 sub-headings allowed. Tables and lists allowed. Fenced code allowed.
6. `## Pulse Fitness worked example` : one concrete, accurate model or table, 150+ words, mentions Pulse Fitness.
7. `## Common mistakes` : 3 to 5 list items.
8. `## Check yourself` : 3 to 5 `{{check}}` blocks (below).
9. `## In-class activity` : see below.
10. `## Summary`
11. `## What's next`
12. `## Sources & further reading` : at least 2 bullets.

Whole page: at least 1,500 words of notes, no em dashes anywhere (use commas, colons, periods or parentheses), define every acronym on first use, upper-undergraduate reading level, confident plain English with no filler. No images by markdown or `<img>`; use directives. No `TODO`, `TBD` or lorem ipsum. No external `src` or scripts.

### Directives (each on its own line)

```
{{svg: w04b-technique-heatmap.svg | Alt text describing the diagram | Caption shown under the figure}}
{{widget: requirement-sorter | Caption describing what the learner can do}}
```

- svg: a file in `course/lectures/diagrams/`. Needs a real alt text and caption. At least **one svg** per lecture.
- widget: a file `docs/assets/widgets/<name>.js` that registers `<name>`. At least **one widget** per lecture (an interactive or animated element). Anchors created: `fig-<file stem>` and `widget-<name>`.

### Check yourself blocks (ungraded, instant feedback)

```
{{check
q: Which statement describes a non-functional requirement?
a: The system lets a member cancel a booking
a: Check-in must complete in under two seconds | correct
a: The system sends a confirmation email
why: Response time is a quality of how the system behaves, not a function it performs.
}}
```

Exactly one `| correct`; 3 or 4 options; `why:` is required.

### In-class activity

30 minutes, team based, Pulse Fitness. Use these labels so the checker and students can find them: **Team size**, **Steps** (numbered, with minute marks adding to 30), **Deliverable**, and a **Rubric** table whose last column is numeric points summing to exactly **25**:

```
| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | ... | 10 |
| Pulse Fitness fit | ... | 8 |
| Clarity | ... | 7 |
```

The activity counts toward the 2% in-class participation component, not the quizzes.

### Anchors

Every H2 and H3 heading becomes an anchor id (lowercase, hyphenated, punctuation removed): `## Pulse Fitness worked example` is `#pulse-fitness-worked-example`. Quiz items link to these.

## 4. Static diagrams (SVG)

Draw your own. Use accurate UML notation (open/hollow arrowheads, correct multiplicity placement, guards in brackets, stereotype guillemets). Use `scripts/site/svgkit.py`, which draws classes, actors, use cases, states, activity nodes, lifelines, nodes, components and every UML arrow kind with the site's theme classes:

```python
import sys; sys.path.insert(0, "scripts/site")
from svgkit import Diagram
d = Diagram(640, 260, title="Member books a class", desc="Use-case diagram: Member association to Book a class")
m = d.actor(70, 130, "Member")
uc = d.usecase(330, 130, 110, 34, "Book a class")
d.arrow(m, uc, kind="association")
d.save("course/lectures/diagrams/w05b-example.svg")
```

Keep generator scripts you write in `course/lectures/diagrams/src/` (optional) and commit the resulting `.svg`. Rules: `viewBox` present, `<title>` and `<desc>` present, no fixed width or height, **no hard-coded colours** (use classes `dg-box`, `dg-accent`, `dg-good`, `dg-bad`, `dg-warn`, `dg-text`, `dg-muted`, `dg-mono`, `dg-line`, `dg-dash`), no images, scripts or external URLs. Text must stay readable at phone width: font sizes of 12 to 14 in a viewBox no wider than about 760.

## 5. Widgets (interactive or animated)

One JS file per widget in `docs/assets/widgets/<name>.js`, registered with `ISTW.register("<name>", function (root, ctx) {...})`. Study `docs/assets/widgets/_reference.js` and `docs/assets/widgets-core.js`. `ctx` gives `el`, `svg`, `clear`, `css` (inject styles once), `store` (safe localStorage), `slider`, `button`, `reduced` (prefers-reduced-motion), `uid`.

Requirements:

- Fully offline: no network, no CDN, no external fonts or images. Vanilla JS only.
- Works in light and dark mode: colour only through CSS variables (`var(--accent)`, `var(--surface-2)`, `var(--ink)`, `var(--correct)`, `var(--incorrect)`, `var(--partial)` and friends) or the `dg-*` classes. Inline SVG, not canvas, unless you have a reason.
- Works at 375 px width: use `viewBox` and `width:100%`, wrap controls, no horizontal page scroll.
- Keyboard operable: real `<button>`s, labels on inputs, visible focus (the site provides it), result text in an `aria-live="polite"` element.
- Respect `ctx.reduced`: no looping animation when it is true (step instead of animate).
- Never hard-code schedule facts in a widget (weeks, due dates, quiz weeks, counts). Read `window.ISTW_PLAN` (injected by the page builder from plan.json: `weeks`, `quiz_weeks`, `labs`, `assignments`, `midterm_week`, `final_label`, `final_late_weeks`).
- Teach something specific from this lecture with Pulse Fitness content; not decoration. Show a one-line instruction (`widget-help`) and a result line (`widget-out`).
- Must not throw on load or on any interaction, and must contain at least one real control (button, slider, select, checkbox). The smoke test (`node scripts/dev/widget_smoke.js <name>`) enforces this and also rejects `fetch`, `XMLHttpRequest`, external URLs, `getBBox` and `getComputedTextLength` (jsdom cannot measure text; size things yourself). Drag and drop is welcome but every drag action needs a button or keyboard equivalent.

If two lectures want the same widget, only the lecture named in plan.json for that widget writes it.

## 6. Script contract (`course/lectures/scripts/week-NN-a-script.md`)

The script is what the 60-minute video is made from. Narration is spoken text; the checker computes word counts, runtimes and timestamps and rewrites the header, scene headings and chapter list for you (`script_tools.py` runs in fix mode by default), then generates `-scenes.json`, `-narration.txt` and a placeholder `.vtt`.

Format (the parser is strict about the `##` and `###` lines and the `FIELD:` labels):

```
# Week 04 · Lecture B script: Requirements determination

STATUS: deck-based
WORDS: 0
RUNTIME: 0:00

## SEGMENT 1 [cold-open]: A phone call from the front desk
### Scene 1
VISUAL: [slide] Title card, then the front-desk photo placeholder with a missed-booking alert.
MOTION: Title builds in on "Pulse Fitness"; the alert slides in on "missed booking".
AVATAR: Picture-in-picture bottom-right, warm and direct.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Expand PBMS on first use.
NARRATION: Monday morning at the Riverside studio...
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
...
## ON-SCREEN TEXT INVENTORY
- Title card: ...
## ASSETS NEEDED
- Export diagram w04b-technique-heatmap.svg from the site
## CHAPTER LIST
(generated)
```

**Segment kinds and order:** `[cold-open]` (about 60 to 90 s), `[objectives]` (about 45 s), then 5 to 7 `[content]` segments of about 6 to 9 minutes each, **exactly two** `[pause]` segments placed between content segments, one `[example]` (Pulse Fitness worked example, 6 to 10 min), one `[mistakes]` (about 3 min), one `[summary]` (about 2 min, with a preview of the next lecture). Segment numbers run 1..N.

**Every content segment ends with a recap scene** marked `ROLE: recap` (about 20 seconds, 40 to 70 words).

**Pause scenes** (inside a `[pause]` segment) add three fields: `PAUSE:` (seconds of silent countdown, 90 to 150), `QUESTION:` (shown on screen), `REVEAL:` (the answer revealed on screen at the end). The pause scene's own NARRATION is only a short setup (under 80 words) like "Pause the video and try this." The next scene's narration explains the answer.

**Scenes:** numbered 1..N across the whole script. Narration per scene: 45 to 120 seconds (about 110 to 200 words) and **at most 1,200 characters**, so each scene can be pasted into an avatar or text-to-speech tool alone. Recap scenes are 12 to 30 seconds.

**Fields (all required, none empty):** `VISUAL:` starts with a type tag in square brackets, one of `[slide] [diagram-build] [side-by-side] [whiteboard] [flow-animation] [screen-recording] [chart] [timeline] [pause-card] [avatar-only]`; then what is on screen. `MOTION:` how it moves, with cues written like `on "phrase"` (at least **three cues per content and example segment**). `AVATAR:` layout (full-screen presenter, picture-in-picture bottom-right, or voice-only over visuals) plus expression note. `CAPTION NOTES:` terms to spell exactly and acronyms to expand on first use. `NARRATION:` the exact words. `TRANSITION:` cut, dissolve or push.

**Narration rules:** written to be spoken: contractions fine, short sentences, no bullet fragments, **no parentheses, no em dashes, no markdown, no URLs, no tables**. Spell out numbers and symbols the way they are said ("two-tier", "plus or minus"). Expand acronyms on first use.

**Mix the visuals on purpose:** use at least **four different visual types** in a lecture: slides, diagram build-ups, side-by-side comparisons, a running Pulse Fitness whiteboard that grows across the lecture, animated flows (message arrows, data moving through tiers), screen recordings of the site's own widgets (name the widget), and timelines or charts where numbers help.

**Budget:** 7,500 to 8,500 narrated words in total (about 145 words per minute) plus the two silent pauses gives a runtime of 57 to 63 minutes. Segment lengths must fall inside the limits in `script_tools.py` (`LIMITS`). No padding: the length must come from real teaching (worked reasoning, Pulse Fitness examples, contrasts, short stories), not repetition.

**Bottom sections, written by you:** `## ON-SCREEN TEXT INVENTORY` (at least 5 bullets) and `## ASSETS NEEDED` (at least 3 bullets: diagrams to export from the site, widgets to screen-record, B-roll ideas). `## CHAPTER LIST` is generated.

`STATUS:` is `deck-based` or `gap-filled, review needed`, matching the plan.

Write long scripts in several chunks if needed (for example `week-04-b-script.part1.md`, `.part2.md`, ... then `cat` them into the final file and delete the parts). Only the final `week-NN-x-script.md` may remain.

## 7. Quiz and exam banks (`course/quizbank/*.json`)

One bank per quiz week (`week-NN.json`, about 10 items covering **both lectures of that week**), plus `midterm.json` (about 40 items from Weeks 1 to 8) and `final.json` (about 60 items, about 65% of points from Weeks 9 to 15). Quiz weeks come from `quiz_weeks` in plan.json.

```json
{
  "id": "week-04-quiz",
  "kind": "quiz",
  "week": 4,
  "title": "Week 4 Quiz: Methodologies and requirements",
  "minutes": 15,
  "items": [
    {
      "id": "w04-q01",
      "type": "mc",
      "points": 1,
      "week": 4,
      "lecture": "4a",
      "ref": "week-04-a#methodology-picker",
      "objective": "CO-1",
      "difficulty": "Comprehension",
      "variants": [
        {
          "id": "w04-q01-v1",
          "prompt": "Pulse Fitness has fuzzy requirements and a user group available every day. Which approach fits best?",
          "options": [{"id": "a", "t": "Waterfall"}, {"id": "b", "t": "Agile"}, {"id": "c", "t": "Throwaway prototyping only"}],
          "answer": "b",
          "explain": "Fuzzy requirements with constant user access favor an adaptive method. See Week 4 Lecture A, the methodology picker.",
          "feedback": {"a": "Waterfall assumes stable requirements fixed up front.", "c": "Prototypes help but do not by themselves deliver a system."}
        },
        { "id": "w04-q01-v2", "...": "a second variant with new numbers or scenario, same concept and difficulty" }
      ]
    }
  ]
}
```

Rules (checked by `scripts/site/bank.py` and the pytest suite):

- `type`: `mc` (one correct option id), `multi` (a list of 2 or more correct ids, never all), `numeric` (`answer` number, `tolerance`, `unit`, use `""` for unitless), `short`.
- Every item has **2 or 3 variants**: changed numbers, scenario wording or example, same concept and difficulty, exactly one correct answer each. Where an item reads a diagram, put the diagram in the variant's `context` (inline SVG or a small HTML table) and change the diagram between variants.
- MC and multi: 3 to 6 options per variant, ids unique within the variant, **no duplicate option texts, no "all of the above", "none of the above", "both a and b"** (they break shuffling). Options are shuffled per attempt, so never refer to an option by letter or position in prompts or explanations.
- `explain` is required on every variant: one or two sentences saying why the answer is right and **naming the lecture section** ("See Week 4 Lecture B, Requirement quality"). `feedback` (optional) maps wrong option ids to a short reason.
- `ref` must be `week-NN-x#anchor` and the anchor must exist in that lecture (H2 or H3 slug, `fig-...`, or `widget-...`). `lecture` matches the ref.
- `objective` is a valid key from plan.json `objectives`. `difficulty` is Recall, Comprehension, Application or Analysis (mostly Comprehension and Application; at least one Analysis per quiz).
- Short answer: `grading` has `groups` (a list of keyword groups, each a list of synonyms matched case-insensitively as substrings), `full` (number of groups that must match for full credit) and optional `review_min` (default 1): matching at least `review_min` but fewer than `full` groups marks the answer **needs instructor review**; matching fewer than `review_min` is incorrect. Also give a `model` answer (HTML allowed).
- Quizzes sum to 10 points (usually ten 1-point items). Midterm and final items sum to 100 points per exam (mix of 1.5, 2 and 2.5 point items); the final's points weight Weeks 9 to 15 at about 65%.
- No em dashes, no TODO. Keep prompts self-contained, scenario-based where possible (Pulse Fitness), never trick questions. Do not copy the instructor's examples.
- Midterm and final may reuse concepts from the weekly banks but use new wording and new variants.

## 8. Corrections to teach (the instructor's notes and some slides contain errors)

Apply these in every lecture, script and bank where the topic comes up. If you disagree with one, say why in your report instead of skipping it.

- It is the **Trough** of Disillusionment (not "Through").
- Architectures: **server-based**; **client-based** (clients do presentation, application and data-access logic; the file server only stores files); **client-server**, which comes as two-tier, three-tier and n-tier. The notes labelled the two-tier client-server layout "client-based" and called it "most common today". The mainstream pattern today is three-tier or n-tier client-server (and cloud).
- NoSQL document stores: **MongoDB** (not "Mango"), **JSON-like** documents, **time-series** databases. MongoDB is a document store, not an "object-oriented database".
- Scrum: a lightweight framework with defined roles (Product Owner, Scrum Master, developers) and self-managing teams. Do not teach "the most chaotic SDLC"; that is an opinion.
- **Hawthorne** effect (spelling). **Conversion plan** (not "conversation plan").
- Hardware specification examples must use realistic specs (for example Intel Core i5 or i7). Never repeat impossible values.
- Connascence and the levels of encapsulation are garbled in the notes. Check against DWT's definition (connascence: two components are connascent if a change to one requires a change to the other to preserve correctness; strength, locality and degree; static versus dynamic forms; stronger forms across larger distances are worse). If you cannot confirm a detail, write a visible note "verify against DWT" in the page rather than inventing.
- **Include** = mandatory, reusable behavior of the base use case. **Extend** = optional or conditional behavior added at an extension point. Keep these exactly.
- State machine **defer** events are held in a pool until a state that can handle them.
- Anything else you find inaccurate while writing: fix it and list it in your report.

## 9. Style

Confident, plain English, no filler. Define every acronym on first use. Upper-undergraduate reading level. No em dashes (use commas, colons, periods, parentheses). Use accurate UML notation in every diagram. Say "systems analyst", "stakeholder", "use case" consistently. Prefer short paragraphs, concrete Pulse Fitness examples and worked reasoning over lists of definitions.

## 10. Reporting

When you finish, reply with a short report: files written, checker results (paste the last lines of `lecture_check.py`, `script_tools.py`, `bank.py`), anything you were unsure about, any accuracy problems you found in the source material, and any change you want made to shared files.

## 11. Course counts: use plan tokens, never hand-type them

Lecture pages and scripts must not hard-code course facts that come from `course/plan.json` (number of weeks, lectures, quizzes, labs, assignments, dropped quizzes, and so on). Write a token instead and the build fills it in (in the page, in `scenes.json` and in `narration.txt`; the token stays in your source file):

```
The semester has [[plan:weeks_word]] weeks. There are [[plan:quizzes]] quizzes and the lowest [[plan:quiz_drop_word]] are dropped.
```

Keys: `weeks`, `lectures`, `video_lectures`, `quizzes`, `quiz_drop`, `quizzes_counted`, `assignments`, `labs`, `gap_lectures`, `deck_lectures`, `midterm_week`, `final_week`, `discussion_prompts`, `discussion_drop`, `course_code`, `case`. Every numeric key also has a spoken-word twin with the `_word` suffix (`weeks_word` gives "fifteen"). `lecture_check.py` flags hand-typed counts that equal a real plan value (for example "fifteen weeks" or "13 quizzes"). Which week a topic is taught or something is due is not a count: write it plainly (but prefer pointing at "the week overview" for due dates, which are generated).
