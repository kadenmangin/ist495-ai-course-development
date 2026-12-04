# Practice chatbot — LangGraph tutorial replication (part of `starter_agent/`)

Run from this folder with the repository's Python (`../../.venv`) after `pip install -r requirements.txt`; copy `.env.example` to `.env` and put YOUR key in it (never commit `.env`). Without a key these scripts cannot talk to Claude; that is expected.


Replicates the two examples from the LangGraph tutorial video: a simple
single-node chatbot, then a more advanced classifier/router/multi-agent graph.

## Files

- `simple_chatbot.py` — Part 1: `START -> chatbot -> END`. The minimal graph.
- `main.py` — Part 2: `START -> classifier -> router -> (therapist | logical) -> END`.
  A message gets classified as "emotional" or "logical," then routed to one
  of two agents with different system prompts.
- `requirements.txt` — the four packages the video installs via `uv add`
  (here as pip-installable names instead, since your venv already exists).
- `.env.example` — copy to `.env` and fill in your real key.

Both scripts were verified structurally (graph builds, compiles, and routes
correctly) with a mocked LLM before being sent to you — so the LangGraph
wiring itself is confirmed correct. They have **not** been run with a real
API key, since I don't have access to your Anthropic account.

## What I could not do (needs you)

1. **Install the dependencies into your project's venv.** Your
   `Agentic_Dev_Practice/.venv` currently only has pip in it. Open a terminal
   in PyCharm (View → Tool Windows → Terminal — it activates the venv
   automatically) and run:
   ```
   pip install -r requirements.txt
   ```

2. **Get an Anthropic API key and add it to `.env`.**
   - Go to console.anthropic.com/dashboard → API Keys → Create Key.
   - You'll need a card on file (per the video, usage is typically a few
     cents for this kind of testing).
   - Copy `.env.example` to a new file named `.env` in this same folder, and
     paste your real key in place of `your-key-here`.
   - **Never commit `.env` or share the key with anyone** — add `.env` to
     `.gitignore` if this project ever goes into version control.

3. **Run it and verify it actually works.** I can't execute code on your
   machine or call the Anthropic API on your behalf. In PyCharm:
   - Right-click `simple_chatbot.py` → Run. Type a message, confirm you get
     a reply, type `exit` to quit.
   - Right-click `main.py` → Run. Try one emotional message ("I'm really
     stressed about finals") and one logical message ("what's the capital
     of France") and confirm each routes to the right agent — you should be
     able to tell from the tone of the reply which agent answered.

4. **(Optional) Generate the visual graph diagram.** The video does this in
   a Jupyter notebook with:
   ```python
   from IPython.display import Image, display
   display(Image(graph.get_graph().draw_mermaid_png()))
   ```
   I generated the equivalent diagrams for you as an artifact instead (see
   the separate link) rather than walking you through Jupyter setup — but if
   you want the literal notebook version, create a `.ipynb` file in this
   project, paste that snippet at the bottom after importing your `graph`,
   and run the cell.

## What this has to do with your actual project

This is scaffolding practice, not your course-builder agent yet — but
`main.py`'s pattern (classify → route → specialist agent) is structurally
the same shape your real Content-Generation ↔ Grading/Review hand-off needs
(see the architecture sketch artifact). The main difference: your real
router will decide "approved" vs. "needs_revision" instead of "emotional"
vs. "logical," and it'll loop back to Content-Generation instead of ending.
