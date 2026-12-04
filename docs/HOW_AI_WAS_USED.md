# How AI was used in this project

Plain account for the supervisor (Dr. Kaamran Raahemifar) and anyone reading the repository.

## Roles

| Who | Did what |
|---|---|
| **Me (Kaden Mangin, IST 495 intern)** | Chose the approach; wrote the specifications and the Pulse Fitness case; defined the review checklists and the checks that decide whether output is acceptable; ran the pipelines; reviewed results; decided what to fix. |
| **Claude** (via Claude Code and the Claude desktop app) | Drafted lecture pages, video scripts, SVG diagrams, interactive widgets, quiz questions, assignments, labs, and the site-building and test code, under my direction. In the agentic course, one Claude subagent per job wrote that job's files. |
| **NotebookLM** | Produced the lecture videos from the scripts and figures (videos are not in this repository). |
| **Plain Python code** | Builds the sites, runs the ~370 tests, and, in the agentic course, decides pass or fail for every agent's output. |

## Two ways of working, compared

1. **Generative course:** I prompted AI step by step, read each result, and used tests and checkers (lecture contract, originality
   check against reference text, link checker, widget smoke test) to catch problems.
2. **Agentic course:** I wrote the rules once (`swarm/agent_prompt.md`, job briefs, verifier). Agents then worked on 44 jobs
   without step-by-step prompting; the verifier accepted or rejected each. All 44 passed in the saved run (some after a retry or a
   repaired verifier gap; see `agentic_course/swarm/events.jsonl`).

## Safeguards

* Keys: never in the repository, in the generated site or in any notebook; `.env` is git-ignored and each folder ships a `.env.example`.
* Originality: lecture text is checked against the instructor's reference material so nothing is copied verbatim; slides and the
  textbook are the instructor's and are not included.
* Honest limits: agents could not look at images, so diagrams need a human visual review; quiz-grading rubrics are drafts until the
  instructor approves them; a few citations are marked "verify".

## What still needs a human

Visual review of diagrams; instructor approval of rubrics; checking the "verify" citations in Weeks 15A and 15B; adding your own videos.
