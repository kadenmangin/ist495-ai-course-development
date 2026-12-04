# Four-Pillar Agents

A small multi-agent system built on the Claude API. One **coordination** agent
routes each request to the pillar agents that fit — **creativity**, **clarity**,
**coaching** — then merges their responses into a single answer.

The point of the design: each agent is a swappable component with its own system
prompt and (optionally) its own model, and every agent talks to Claude through
**one** shared function so there's no duplicated API code.

## Architecture

```
                    ┌──────────────────────────┐
   user request ───▶│   coordination.route()   │  classify + pick agents
                    └────────────┬─────────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              ▼                  ▼                  ▼
        ┌───────────┐      ┌───────────┐      ┌───────────┐
        │ creativity│      │  clarity  │      │  coaching │   (only the chosen ones run)
        └─────┬─────┘      └─────┬─────┘      └─────┬─────┘
              └──────────────────┼──────────────────┘
                                 ▼
                    ┌──────────────────────────┐
                    │ coordination.synthesize()│  merge into one answer
                    └────────────┬─────────────┘
                                 ▼
                            final answer

     every box above calls Claude through agents/base.py :: call_agent()
```

### Tool use

Every pillar agent can act, not just generate text — `call_agent()` runs a real
agent loop: send the request, and while Claude asks to call a tool, run it and
feed the result back, until it answers in text. Set `AGENT_TOOL_DEBUG=1` to
watch the calls happen live (they're otherwise invisible by design).

- **Clarity** calls `analyze_readability` on its own draft (word/sentence
  counts, an approximate Flesch Reading Ease score) and revises if it's not
  actually simple, instead of just asserting that it is.
- **Coaching** calls `plan_timeline` to turn a deadline + a list of steps into
  real, evenly spaced calendar dates, instead of the model guessing at pacing.
- **Creativity** calls `random_constraint` to pull a genuinely random seed
  (word / domain / format) for lateral thinking — models default to the same
  handful of answers when asked to "be random," so this forces real variety.

All three tools are plain deterministic Python (see `agents/tools.py`) — no
extra API keys, no network calls. Each exists for a specific, real LLM
limitation: unreliable exact counting, unreliable date arithmetic, and biased
("mode-collapsed") randomness, respectively.

## Layout

| Path | Role |
|------|------|
| `agents/base.py` | The only code that calls the Anthropic API. `call_agent(system_prompt, user_message, ...)` → text. Runs the full tool-use loop when a call includes `tools`/`tool_impls`. |
| `agents/tools.py` | Deterministic tools an agent can call: `analyze_readability`, `plan_timeline`, `random_constraint`. |
| `agents/coordination.py` | Routing (which agents to call) + synthesis (merge their outputs). |
| `agents/creativity.py` | Ideas, angles, unexpected connections. Calls `random_constraint` to seed real variety. |
| `agents/clarity.py` | Structure, concision, cutting jargon. Calls `analyze_readability` to check its own draft before answering. |
| `agents/coaching.py` | Motivation, next steps, honest pushback. Calls `plan_timeline` for real calendar dates when a plan has a deadline. |
| `main.py` | CLI entry point. `run_pipeline()` orchestrates the flow; holds no agent logic. |
| `server.py` + `static/index.html` | Web app — FastAPI streams `run_pipeline()`'s progress to a single-page UI. |
| `app.py` | Optional Streamlit UI over `run_pipeline()`. |
| `examples/sample_runs.md` | Example inputs/outputs for demos. |

The chosen pillar agents run **concurrently** (threads), so total latency is
the slowest agent plus routing and synthesis — not the sum.

## Setup

This folder is part of the IST 495 repository (root: [`../README.md`](../README.md)). The agents call Claude, so a real **Anthropic API key is required to run them**; the modules import without one, and `agents/base.py` raises a clear "key not set" message instead of crashing obscurely.

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # then put your real key in .env
```

## Run

```bash
# web app  ->  http://127.0.0.1:8000
python server.py

# terminal
python main.py "help me name my side project and tighten the pitch"
python main.py -v "..."     # also dump each agent's raw output

# alternative UI
streamlit run app.py
```

## Status

- [x] Project layout
- [x] `agents/base.py` — shared `call_agent()`
- [x] `agents/coordination.py` — routing (`route`) + synthesis (`synthesize`)
- [x] Pillar agents (creativity, clarity, coaching) — on `claude-sonnet-5`
- [x] `main.py` pipeline wiring (`run_pipeline` → `PipelineResult`), parallel pillars
- [x] Web app (`server.py` + `static/index.html`) with live progress streaming
- [x] `app.py` — alternative Streamlit UI
- [x] Tool use: `analyze_readability` (Clarity), `plan_timeline` (Coaching), `random_constraint` (Creativity)
