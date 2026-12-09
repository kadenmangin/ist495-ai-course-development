# Agentic course: IST 420 written and assembled by AI agents ("Agentic Created")

This folder is **part (b)** of the repository. It holds the agent pipeline that regenerated the whole IST 420 course, and the
tools that compile the agents' files into a second website titled **"IST 420: Systems Analysis and Design — Agentic Created"**.
The hand-built, prompt-driven version of the course is the sibling folder [`../generative_course/`](../generative_course/).

## What the pipeline does, in plain words

1. **Jobs.** The course is split into 44 jobs: 29 lectures, 13 weekly quiz banks, the midterm and the final.
   (There is no Week 9 Lecture B: Week 9 is midterm week.)
2. **Author agents.** One AI agent per job writes its files (the lecture page, its video script, diagrams and an interactive widget; or a quiz
   or exam bank) inside a **scratch copy** of the course in `workspaces/`. The agent works from the course spec, the case study and,
   for some lectures, the instructor's lecture pack (scripts, slide images, fact sheets) found in `inputs/`.
3. **Verifier (plain code, not AI).** After an agent says it is done, `cc_record.py` runs fixed checks and decides pass or fail:
   required files exist, nothing was written outside the allowed list, no key-like text, the course's own checkers pass (lecture
   structure, script length, originality against the instructor's reference text, widget smoke test, quiz-bank rules).
   Passing files are saved in `swarm/out/<job>/`. The result is recorded in `swarm/state.json` and `swarm/events.jsonl`.
4. **Assembly.** `assemble_site.py` copies every passing job's files into a fresh scratch copy of the generative course's
   engine, adds "Agentic Created" to the titles, builds the pages and quizzes, and serves the result on port **8440**.
5. **Dashboard.** `dashboard.py` shows every job (working, passed, failed), each step an agent has finished, its checks and files,
   the assembly stage, and links to both sites, on port **8450**.

There are two ways the agents were run, both in this folder:

| Version | Files | Needs |
|---|---|---|
| **CrewAI crew** (author and reviewer agents with guarded tools, run from the command line) | `run.py`, `swarm.py`, `sad_crew/` | An Anthropic API key and `pip install -r requirements-crewai.txt` |
| **Claude Code subagents** (the version used for the final run; one subagent per job, then the plain-code verifier) | `cc_run.py`, `cc_record.py`, `swarm/agent_prompt.md` | A Claude Code login (subscription) |

## Run it without any key (replay the saved run)

The agents' real output is saved in `swarm/out/`, so you can rebuild and browse the finished site and dashboard offline.

```bash
cd ..                     # repository root
./setup.sh                # once
./run_agentic_course.sh   # builds the site, serves http://localhost:8440 and the dashboard http://localhost:8450
```

Expected: the build prints `bank anchor errors: 0` and `"title_has_tag": true`; the site home page is titled "…Agentic Created";
the dashboard shows **44 / 44 jobs passed**, "Assemble and test site" done, and links to both sites.
Stop with Ctrl+C (the site on 8440 keeps running in the background; stop it with `pkill -f "dev_server.py 8440"`).

Individual commands (from this folder, with the repository's `.venv` active):

```bash
python assemble_site.py --check     # build the Agentic Created site from swarm/out and serve it on 8440
python dashboard.py 8450            # the dashboard (read-only; it only reads files)
python -m pytest tests -q           # tests of the job list, write guards and board
python swarm.py plan                # list the 44 jobs
```

## Run one agent job with your Claude Code login (no API key)

You need macOS or Linux (on Windows, WSL), and Claude Code installed and signed in (`claude auth login`).
The run counts against your own Claude usage. From the repository's top folder:

```bash
./setup.sh                                  # once
cd agentic_course
../.venv/bin/python cc_run.py lecture 8b    # one agent writes Lecture 8B, then plain code checks it
```

The agent's files go to `workspaces/lecture-8b/` and the report to `runs/lecture-8b-<time>/report.json`. The course itself is not changed.

Tested on 2026-12-08 from a fresh download: Lecture 8B passed in about 14 minutes. Keep in mind:

* Only that one lecture job was tested this way, not quiz banks, exams or all 44 jobs. The final run used Claude Code subagents (below).
* The instructor's reference material and notes are not in this repository, so the originality check is **skipped**, even though it is listed as PASS.
* New output differs from the saved run.

## Run the agents with CrewAI (needs your API key)

```bash
cp .env.example .env                # then edit .env: put YOUR Anthropic key after ANTHROPIC_API_KEY=  (never commit it)
pip install -r requirements-crewai.txt
python run.py doctor                # checks that everything is in place
python run.py lecture 8b --dry-run  # shows the plan for one job; no model call, no key needed
python run.py lecture 8b            # real run (calls the API; costs money)
python swarm.py run --only lecture:8b,bank:4 --max-tokens 2000000
```

Agent output goes to `workspaces/<job>/` (scratch) and `runs/<job>-<time>/` (report); nothing is copied into the real course
automatically. Compare, then promote by hand.

The Claude Code version (used for the final run) is driven by an orchestrating Claude Code session that starts one subagent per job
with the prompt in `swarm/agent_prompt.md`, then calls `python cc_run.py <kind> <id> --prep-only` before and
`python cc_record.py <kind>:<id>` after each agent. See the header comments in `cc_run.py` and `cc_record.py`.

## Safety design

* Agents write only inside `workspaces/<job>/`, a scratch copy with no `.git`, no `.env` and no videos. The real course is never written.
* The write tool accepts only the files named in the job's brief; it refuses `plan.json`, shared scripts, `..`, symlinks and anything key-shaped.
* Agents may run only a fixed list of checks, and without an API key in their environment.
* The final PASS/FAIL comes from plain code, never from what an agent says. A missing required file is a failure.

## Folder map

| Path | What |
|---|---|
| `sad_crew/` | The CrewAI crew: `crew.py` (agents and tasks), `tools.py` (guarded file tools), `guards.py` (write policy), `checks.py` (allowed checks), `workspace.py` (scratch copies), `config.py` (paths and settings) |
| `run.py` | Command-line runner for one job with the CrewAI crew |
| `swarm.py` | Runs or plans all 44 jobs, keeps `swarm/state.json`, builds the assembled site and integrates videos |
| `cc_run.py`, `cc_record.py` | The Claude Code version: prepare a job's scratch workspace and brief, then verify and record the result |
| `assemble_site.py` | Compiles passing jobs into the Agentic Created site on port 8440 |
| `dashboard.py`, `outputs_page.py` | The live dashboard (8450) and a page listing everything the agents wrote |
| `swarm/` | The saved record of the real run: `agent_prompt.md`, `prompts/`, `state.json`, `events.jsonl`, `logs/`, `out/<job>/` (every agent's files) |
| `inputs/` | What the agents were given: course specification, plan digest, `course_config.json`, `videos.yaml`, 27 lecture-pack zips (`lecture_packs/`), three newer unzipped packs, reference docs |
| `tests/` | Pipeline tests |

## Limits worth knowing

* The saved agent output is the evidence of the real run; rebuilding the site replays it. Re-running agents costs usage/money and gives different text.
* Lecture videos are downloaded by `../download_videos.py` into `videos/Week_N_Lec_X/` (`run_agentic_course.sh` does this for you), and the assembler links them. Without them the lecture pages say "Video coming soon". Set `SAD_VIDEO_ROOT` to use videos kept somewhere else.
* Agents could not render images, so the SVG diagrams were checked by size estimates, not by eye: review them visually.
* The files under `swarm/out/` are the agents' own output, kept exactly as accepted by the verifier. They are not hand-commented (the code files there are mostly diagram scripts and widgets); the pipeline code around them is fully commented.
* Labs, assignments, the syllabus and `plan.json` were not agent-written in this run; they come from the generative course.
