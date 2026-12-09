# SETUP: clean clone to a running local site

Requires **Python 3.10+** (`python3 --version`) and **Node 18+** (`node --version`,
only for the JavaScript checks). No database, no external services, no API keys.

## Fastest way (from the repository root, one level up)

```bash
./setup.sh                    # once: creates ../.venv and installs the pinned packages
./run_generative_course.sh    # builds the site and serves it on http://localhost:8420
```

## The same steps by hand

Run this from this folder (`generative_course/`):

```bash
python3 -m venv ../.venv
source ../.venv/bin/activate              # Windows: use WSL
pip install -r requirements.txt
(cd scripts/dev && npm install)           # jsdom, for the widget smoke test only (needs Node 18+)

# 1. Build everything from course/ (order matters)
python3 scripts/site/sync_course.py       # regenerate syllabus blocks from course/plan.json
python3 scripts/site/build_pages.py       # lectures, scripts, week pages, syllabus, assignments, labs, hub
python3 scripts/site/build_quizzes.py     # validates the banks, then builds quizzes and exams
python3 scripts/site/check_links.py       # should report that all internal references resolve

# 2. Run the checks
python3 -m pytest tests -q                # plan, banks, quiz engine, lectures, widgets, built site
GRADE_SOLUTION=1 pytest course/labs -q    # lab autograders against the reference solutions
node scripts/dev/widget_smoke.js          # every interactive widget under jsdom

# 3. Serve the site locally (use this server, not `http.server`: it supports byte ranges, so video scrubbing works)
python3 scripts/serve.py
```

Lecture videos are not stored in the code itself. `python3 download_videos.py` (run from the top folder; the run scripts call it too) downloads them from the repository's Releases page. Until then the video players are empty and the video-file checks are skipped.

Then open **http://localhost:8420**.

## Where things are, once it's running

| What | Local URL |
|---|---|
| Course hub | `http://localhost:8420/` |
| Syllabus | `http://localhost:8420/syllabus.html` |
| A week overview | `http://localhost:8420/lectures/week-05.html` |
| A lecture | `http://localhost:8420/lectures/week-05-a.html` |
| A quiz (randomized, auto-graded) | `http://localhost:8420/quizzes/week-05-quiz.html` |
| An assignment (with the rubric scorer) | `http://localhost:8420/assignments/assignment-04.html` |
| A lab | `http://localhost:8420/labs/lab-03.html` |
| Midterm and final | `http://localhost:8420/exams/midterm.html`, `.../exams/final.html` |

To reproduce a particular shuffled attempt, add `?seed=` and a hex seed to a quiz or
exam URL. The seed is shown on the page.

## Authoring checks

These are the validators the build and the tests rely on. Run the one that matches
what you edited:

```bash
python3 scripts/site/lecture_check.py     # lecture pages follow the contract in course/AUTHORING.md
python3 scripts/site/script_tools.py      # video scripts: word count, runtime, scene limits; writes scenes.json and narration.txt
python3 scripts/site/bank.py              # quiz and exam banks
python3 scripts/site/check_originality.py # no copied text from reference/ and no forbidden names
python3 scripts/site/agent_brief.py 12a   # self-contained work brief for a lecture (also: bank 5, exam final)
```

## AI grading of written quiz answers (optional)

```bash
cp .env.example .env                      # then put your key in .env (gitignored)
python3 server/rubrics_tool.py review     # read server/RUBRICS_REVIEW.md, then approve what you accept
python3 server/rubrics_tool.py approve --all
python3 server/dev_server.py              # the site plus POST /api/grade on http://localhost:8420 (written answers are graded when a quiz is submitted)
```

For local testing before approving, run with `ALLOW_DRAFT_RUBRICS=1`. Details, deployment and security notes are in the README.

## Troubleshooting / Inbox helper (optional Tier 2)

```bash
python3 scripts/site/build_kb.py          # server/knowledge.md and docs/assets/faq.json (build_pages.py runs this too)
python3 server/dev_server.py              # also serves POST /api/ask (needs your key in .env)
python3 scripts/check_secrets.py          # no keys in the tree, docs/ or git history; .env is ignored
```

The page works with no setup at all (Tier 1). To enable the Ask Claude button set `docs/config.json` to `{ "troubleshootApiUrl": "/api/ask" }` and rebuild. Details, deployment steps and cost are in the README.

## Grading files and the AI grader (optional)

```bash
python3 scripts/site/gradingfiles.py      # rebuild grading/keys/*.json from the rubrics in course/
export ANTHROPIC_API_KEY=...              # only in your shell; never in a file in this repo
python3 scripts/grade_submission.py --grading grading/keys/week-03-assignment-01.json \
    --submission grading/samples/week-03-assignment-01/strong.md
python3 scripts/grade_submission.py --grading grading/keys/week-03-assignment-01.json \
    --submission grading/samples/week-03-assignment-01/strong.md --dry-run   # no API call, no key needed
```

Reports go to `grading/reports/` (gitignored). Details and the privacy note are in `grading/README.md`.

## Re-running after an edit

- Edited `course/plan.json` or the syllabus (including adding a week; the Previous/Next flow follows from it): `sync_course.py`, then `build_pages.py` and `build_quizzes.py`
- Edited a lecture, script, assignment or lab `.md`: `build_pages.py`
- Edited a bank in `course/quizbank/`: `bank.py`, then `build_quizzes.py`
- Edited an assignment or lab rubric: `build_pages.py`, then `python3 scripts/site/gradingfiles.py` (a test fails if `grading/keys/` is stale)
- Edited a widget in `docs/assets/widgets/`: `node scripts/dev/widget_smoke.js`
- Edited a lab's `starter/` or `solution/`: `pytest course/labs/lab-NN/tests -v`
  (add `GRADE_SOLUTION=1` to grade the reference solution)
- Edited `inbox/sample_questions.json` or `inbox/config.json`: `python3 scripts/inbox_agent.py`.
  Keep `"mode": "draft_only"` in the shipped config.

`check_links.py` is cheap. Run it after any rebuild.

## Optional: lecture videos

Not part of the core sequence. Install the video requirements, then preview a
lecture's scenes without rendering anything, or render one:

```bash
pip install -r scripts/video/requirements.txt
python3 scripts/video/lecture_video.py 1a --dry-run
python3 scripts/video/lecture_video.py 1a
```

Lecture ids look like `1a` or `12b`. See [`scripts/video/README.md`](scripts/video/README.md)
for how the pipeline works and how the script fields map to HeyGen.
