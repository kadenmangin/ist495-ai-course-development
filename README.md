# IST 495 AI Course Development

Code from an IST 495 internship (Penn State College of IST) on **using AI to build a university course**.
The supervisor is Dr. Kaamran Raahemifar. The course that was built is **IST 420: Systems Analysis and Design**, taught
around one running case study, **Pulse Fitness** (a fictional boutique gym chain replacing a patchwork of tools with one
booking and membership system).

The same course was built **two different ways**, and this repository contains both so they can be compared:

| | What it is | Folder | Address once started on your computer |
|---|---|---|---|
| **Generative course** | The IST 420 course site built step by step by prompting AI assistants, then checked by tests. 15 weeks of two lectures each (the Week 9 slot B is the midterm information page), with scripts, diagrams and interactive widgets; 13 quizzes, a midterm and a final; 6 assignments; 7 Python labs; a grade tracker, an assignment drop box and AI grading. | [`generative_course/`](generative_course/) | http://localhost:8420 |
| **Agentic course** ("Agentic Created") | The same course regenerated from scratch by **AI agents**: one agent per lecture, quiz bank and exam, with plain code (not the agents) deciding pass or fail. A compile step then assembles the agents' files into a second, separate site. A live dashboard shows each job. | [`agentic_course/`](agentic_course/) | site http://localhost:8440, dashboard http://localhost:8450 |

The two sites are independent. The agentic one reuses the generative course's *site engine* (page templates, quiz engine, tests)
but every lecture, quiz bank and exam on it was written by the agents.

**Note for students:** this repository includes instructor material (assignment solutions, lab reference solutions, grading keys and quiz/exam banks with
answers) because the courses cannot be rebuilt or tested without them. It is a course-development portfolio, not a place to find answers.

## How to open both course sites on your own computer

The `localhost` addresses above are **not public websites**. They work only after you start the sites on your own computer.

### Option A: the course folder (easiest, includes the videos)

If you were sent the course folder through OneDrive (it is not part of this repository):

1. Download the **whole folder** to your computer. If it arrives as a `.zip`, unzip it first (Windows: right-click, **Extract All**).
2. Open the folder and double-click **`START_HERE.html`**.
3. Click **Open the generative course** or **Open the agentic course**.

Nothing to install, no terminal and no API key.

### Option B: from this repository (the videos download automatically)

You need macOS or Linux (on Windows use WSL), Git, and Python 3.10 or newer. `./setup.sh` looks for a new enough Python by itself.
If it stops and says none was found (the Python built into macOS is 3.9, which is too old), install one from
[python.org](https://www.python.org/downloads/), open a new terminal window, and run `./setup.sh` again.

The first run also downloads the **lecture videos** (174 files, 5.5 GB, once). They come from this repository's
[Releases page](https://github.com/kadenmangin/ist495-ai-course-development/releases), so you need an internet connection and
about 12 GB of free disk space. After that, both sites show every lecture with its six video parts.

**1. Download and set up (once).** Open a terminal and run:

```bash
git clone https://github.com/kadenmangin/ist495-ai-course-development
cd ist495-ai-course-development
./setup.sh
```

**2. Generative course.** In the same window:

```bash
./run_generative_course.sh
```

The first time, it downloads the videos before starting, so it can take several minutes. When it prints `Open http://localhost:8420`,
open <http://localhost:8420> in your browser.

**3. Agentic course.** Open a **second** terminal window, go into the same `ist495-ai-course-development` folder, and run:

```bash
./run_agentic_course.sh
```

When it prints the addresses, open <http://localhost:8440> for the site (titled "Agentic Created").
The agent dashboard, showing 44 / 44 jobs passed, is at <http://localhost:8450>.

Keep both terminal windows open while you browse. To stop, press Ctrl+C in each. The agentic site keeps running in the
background until you also run `pkill -f "dev_server.py 8440"`.

**Shortcut for the generative course only:** run `python3 download_videos.py`, then double-click
`generative_course/docs/index.html`. It opens in your browser with the videos and needs no server or setup.

## Folder map

```
ist495-ai-course-development/
├── README.md                  <- you are here
├── setup.sh                   one-time setup (Python virtual environment + packages)
├── download_videos.py         downloads the 174 lecture videos from the Releases page (the run scripts call it for you)
├── video_manifest.json        the list of videos with their sizes and checksums
├── run_generative_course.sh   build and serve the GENERATIVE course   (port 8420)
├── run_agentic_course.sh      build and serve the AGENTIC course + dashboard (ports 8440, 8450)
├── requirements.txt           pinned Python packages for both courses
├── generative_course/         part (a): the generative IST 420 site and its build tools
│   ├── course/                the source of truth: plan.json, lectures (markdown), scripts, diagrams, quiz banks, assignments, labs
│   ├── scripts/               site builder (scripts/site), lecture-video maker (scripts/video), JS dev tools (scripts/dev)
│   ├── server/                optional back end: AI grading of written answers, assignment drop box, troubleshooting helper
│   ├── api/                   the same back end as Vercel serverless functions (for hosting)
│   ├── docs/                  the generated website (plus shared CSS/JS and the interactive widgets in docs/assets)
│   ├── tests/                 about 370 automated tests
│   └── grading/, inbox/       grading files and a student-email draft agent (sample data only)
├── agentic_course/            part (b): the agent pipeline and the agent-built site
│   ├── sad_crew/              the CrewAI crew (author + reviewer agents, write guards, allowed checks)
│   ├── run.py                 run the CrewAI crew on one lecture / quiz bank / exam (needs an API key)
│   ├── swarm.py, cc_run.py, cc_record.py    run every job; the Claude Code subagent version and its plain-code verifier
│   ├── assemble_site.py       compile the agents' output into the "Agentic Created" site
│   ├── dashboard.py           the live dashboard (which agents ran, which checks passed)
│   ├── swarm/                 the saved record of the real run: shared prompt, state, event log, and every agent's output (swarm/out)
│   └── inputs/                what the agents were given: course spec, plan digest, 27 lecture-pack zips, videos list
├── starter_agent/             my first agents: a "four-pillar" Claude agent (+ web UI) and a small LangGraph practice chatbot
├── tech_pm_course/            an earlier course I built the same way (Technology Project Management)
└── docs/                      notes: architecture and how AI was used
```

## What you need

* macOS or Linux (on Windows use WSL). **Python 3.10 or newer** (tested on 3.12). **Node 18+** is optional (only for the JavaScript widget tests).
* **No API key is needed** to build, view and test either course. Optional features that call Claude (AI grading of written
  answers, the drop box's AI score, the troubleshooting helper, running the CrewAI crew, the starter agent) need your own
  Anthropic key; without one they say so politely instead of crashing. See "Keys" below.
* Lecture **videos** (5.5 GB) are not stored in the code itself. `download_videos.py` fetches them from the Releases page the first time you run either site, and needs internet. `SKIP_VIDEOS=1 ./run_generative_course.sh` skips the download (the video players then stay empty).

## Tests

```bash
source .venv/bin/activate
(cd generative_course && python -m pytest tests -q)     # about 370 tests; the video-file checks run once the videos are downloaded
(cd agentic_course && python -m pytest tests -q)        # the agent pipeline's tests
```

## The parts in more detail

* **Generative course**: [`generative_course/README.md`](generative_course/README.md) and [`generative_course/SETUP.md`](generative_course/SETUP.md).
  Everything is built from `course/plan.json` and the markdown under `course/`; `docs/` is generated output.
* **Agentic course**: [`agentic_course/README.md`](agentic_course/README.md). The saved run shows 44 jobs (29 lectures, 13 quiz banks,
  midterm, final). Week 9 Lecture B does not exist because Week 9 is the midterm week.
* **Starter agent**: [`starter_agent/README.md`](starter_agent/README.md) (`pip install -r starter_agent/requirements.txt`; needs your API key to talk to Claude, and without one it prints a clear "key missing" message). The LangGraph practice chatbot has its own `requirements.txt` in `starter_agent/practice_chatbot/`.
* **Technology Project Management course**: [`tech_pm_course/README.md`](tech_pm_course/README.md).
* **Notes**: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) and [`docs/HOW_AI_WAS_USED.md`](docs/HOW_AI_WAS_USED.md).

## Keys and secrets

No key is stored in this repository, and none should ever be. Each part that can use an API key ships a `.env.example`
that lists the variable names with placeholder values. To use a feature that needs a key:

```bash
cp generative_course/.env.example generative_course/.env     # then edit it and put YOUR key after ANTHROPIC_API_KEY=
```

`.env` files are listed in `.gitignore`, so git will not upload them. Keys are read only by server-side Python; they never appear in
browser JavaScript or in the generated site.

## Troubleshooting

| Problem | Fix |
|---|---|
| `python3: command not found`, or Python older than 3.10 | Install Python 3.10+ from python.org, then run `PYTHON=python3.12 ./setup.sh`. |
| `./setup.sh: Permission denied` | Run `chmod +x setup.sh run_*.sh`, or start them with `bash setup.sh`. |
| `Address already in use` | Another program is using the port. Stop it, or give the server another port: `generative_course` takes the port as an argument (`python server/dev_server.py 8421`). |
| Video players are blank | The videos were not downloaded. Run `python3 download_videos.py` (needs internet), then reload the page. |
| Tests for the JavaScript widgets are skipped or fail | Install Node 18+ and run `./setup.sh` again (it installs jsdom). |
| AI grading says it is not configured | You have not set `ANTHROPIC_API_KEY` in `generative_course/.env`. Everything else works without it. |
| `run.py` (CrewAI) fails at start | It needs `pip install -r agentic_course/requirements-crewai.txt` (Python 3.10 to 3.13) and your key in `agentic_course/.env`. |

## How AI was used, and credits

AI assistants (Claude, through Claude Code and the Claude desktop app) wrote most of the lecture text, scripts, diagrams, quiz
questions and code under my direction; the lecture videos were produced separately from those scripts and figures with NotebookLM. I wrote the specifications, the case
(Pulse Fitness), the review checklists and the tests that decide whether the output is acceptable, ran the pipelines, and reviewed the
results. In the agentic course, plain Python code (not the AI) verifies every agent's files before they are accepted.
Details are in [`docs/HOW_AI_WAS_USED.md`](docs/HOW_AI_WAS_USED.md). The course follows the textbook *Systems Analysis and Design: An Object-Oriented
Approach* (Dennis, Wixom and Tegarden); lecture slides and the textbook are the instructor's material and are not reproduced here.
Built by Kaden Mangin for IST 495 at Penn State.
