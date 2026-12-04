# Student inbox draft-response agent

A small local tool that reads sample student questions and drafts a reply to
each one, grounded directly in the current `course/syllabus.md` text (and, for
content questions, the matching week's lecture) — it never hand-duplicates
policy wording, so editing the syllabus changes what the next run drafts.

**Nothing is ever sent anywhere over the network.** This tool only reads and
writes local files.

## Run it

```bash
cd course && source .venv/bin/activate && cd ..
python3 scripts/inbox_agent.py
```

This drafts a reply for every question in `sample_questions.json` into
`drafts/<id>.md`, plus a summary at `drafts/index.md`.

## The one config flag

`config.json`:

```json
{ "mode": "draft_only" }
```

- `"draft_only"` (default, ships this way): only writes `drafts/`.
- `"auto_send"`: **also** writes a local-only simulated copy to `sent/<id>.md`
  (clearly banner-marked `[SIMULATED SEND]`) and appends a line to
  `sent/log.md`. This demonstrates the on/off switch end-to-end without ever
  wiring up a real mail transport — there is no SMTP client, no API key, and
  no outbound network call anywhere in `scripts/inbox_agent.py`. Swap in a
  real send step there yourself if you ever want actual delivery; until then,
  flipping this flag is safe to try.

## Files

- `sample_questions.json` — a handful of made-up example student emails
  (late work, AI-use, textbook edition, a grade question, an accommodation,
  a content question, and one genuinely out-of-scope ask). **Replace this
  with real (anonymized) questions once the course is running** — the agent
  doesn't care where the questions come from, only that they match this
  `{id, from, subject, body}` shape.
- `drafts/` — one markdown file per drafted reply, plus `index.md`.
- `sent/` — only populated in `auto_send` mode.

## How routing works

`scripts/inbox_agent.py` checks each question's text against a small ordered
keyword table (late/extension → §5.2, AI/ChatGPT → §5.4, edition/textbook →
§3, accommodation → §5.5, grade/regrade → §5.6, a UML-topic keyword list →
that week's lecture). A question matching nothing gets a short "routed to the
instructor, not auto-answered" draft instead of a guessed answer — the agent
is intentionally conservative about what it answers on its own.
