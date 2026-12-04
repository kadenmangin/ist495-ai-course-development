# Architecture

How the pieces of this repository fit together. Start with the [root README](../README.md) for how to run things.

## Two courses, one engine

```
 generative_course/                          agentic_course/
 ┌────────────────────────────┐              ┌──────────────────────────────────────────┐
 │ course/  (markdown + JSON) │              │ inputs/  spec, plan digest, lecture packs │
 │    plan.json = schedule    │              └───────────────┬──────────────────────────┘
 │ scripts/site/  builders    │                              ▼
 │ docs/    generated site    │              44 jobs (29 lectures, 13 banks, midterm, final)
 │ server/  optional backend  │                              │  one AI agent per job, in a scratch copy
 │ tests/   ~370 tests        │◀── site engine reused ──┐     ▼
 └─────────────┬──────────────┘                         │  plain-code verifier (cc_record.py) -> PASS / FAIL
               ▼                                        │     ▼
   http://localhost:8420                                └─ assemble_site.py (copies passing files into an engine copy,
                                                           builds pages + quizzes) -> http://localhost:8440
                                                           dashboard.py -> http://localhost:8450
```

* The **generative course** is a static-site generator. `course/plan.json` is the single source of truth (weeks, lectures, due dates,
  grading); `scripts/site/build_pages.py` and `build_quizzes.py` turn the markdown, SVG diagrams and quiz banks into `docs/`.
  Tests check the plan, the banks, the quiz engine, each lecture's structure and every interactive widget.
* The **agentic course** does not edit the generative course. Each agent works in a throwaway copy (`workspaces/<job>/`) and may write
  only the files named in its brief. Files that pass the verifier are kept under `swarm/out/<job>/`.
  `assemble_site.py` then copies them over a *scratch copy* of the generative engine, so the two sites stay independent.

## The back end (optional, generative course)

`generative_course/server/dev_server.py` serves the static site and, if an Anthropic key is present in `.env`, three extra endpoints:
`POST /api/grade` (AI grading of written quiz answers against rubrics), `POST /api/submit` (assignment drop box, with an AI score) and
`POST /api/ask` (troubleshooting helper). The same handlers exist as Vercel serverless functions in `generative_course/api/`.
Keys live only in server-side Python reading `.env`; no key is ever sent to the browser. Without a key, the endpoints answer politely
that AI is not configured, and everything else works.

## Why plain code decides pass or fail

An agent's report that it finished is only a claim. The verifier (`agentic_course/cc_record.py`) re-checks from outside: required
files present, nothing written outside the allow-list, no key-shaped strings, and the course's own validators (lecture contract,
script length, originality against reference text, widget smoke test, bank rules). The result goes to `swarm/state.json` and the
append-only `swarm/events.jsonl`, which the dashboard reads. Nobody edits state by hand to force a pass.

## Other folders

* `starter_agent/`: a first multi-agent project (a coordinator routes a request to "creativity", "clarity" and "coaching" agents that
  share one `call_agent()` function with a tool-use loop), with a FastAPI web page, and `practice_chatbot/`, a LangGraph tutorial replication.
* `tech_pm_course/`: an earlier course (Technology Project Management) built with the same markdown-to-site method.
