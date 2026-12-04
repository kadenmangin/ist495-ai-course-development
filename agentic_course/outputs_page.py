#!/usr/bin/env python3
"""Write swarm/outputs.html: a readable page of everything the agents have written so far (re-run to refresh)."""
# Usage: run it with no arguments: python outputs_page.py. It reads the agents' saved files under swarm/out/ and writes one HTML page
# showing, per job, a list of the files and a readable preview (quiz banks as numbered questions with the chosen answer
# highlighted, lecture pages as the first 3000 characters). Nothing is changed in the course.
import html
import json
import time
from pathlib import Path

# Where the swarm saves what the agents wrote (this folder sits next to this script).
SWARM = Path(__file__).resolve().parent / "swarm"
OUT = SWARM / "out"
# Short name for escaping text so it is safe to place inside HTML.
esc = html.escape


def bank_html(p: Path) -> str:
    """Turn one quiz bank JSON file into HTML: the title, the question count and each question with its options and explanation.

    The correct option is shown in green. Only the first variant of each question is shown.
    """
    d = json.loads(p.read_text())
    # Header line: bank title, number of questions and time limit.
    parts = [f"<p><b>{esc(d.get('title', p.name))}</b> &middot; {len(d.get('items', []))} items &middot; {d.get('minutes', '?')} min</p><ol>"]
    for it in d.get("items", []):
        # An item can have several variants (different wordings); the first one is enough for a preview.
        v = it["variants"][0]
        # Highlight the option whose id matches the stored answer.
        opts = "".join(f"<li{' style=\"font-weight:600;color:#1b7f3b\"' if o['id'] == v.get('answer') else ''}>{esc(o['t'])}</li>"
                       for o in v.get("options", []))
        parts.append(f"<li><p>{esc(v['prompt'])}</p><ul style='list-style:upper-alpha'>{opts}</ul>"
                     f"<p style='color:#555'><i>Why:</i> {esc(v.get('explain', ''))}</p></li>")
    return "".join(parts) + "</ol>"


# Build one section per job folder (the script body runs when the file is executed).
sections = []
for job in sorted(OUT.glob("*")) if OUT.exists() else []:
    # All files the job produced, listed with a link and size.
    files = sorted(f for f in job.rglob("*") if f.is_file())
    links = "".join(f"<li><a href='{esc(f.relative_to(SWARM).as_posix())}'>{esc(f.relative_to(job).as_posix())}</a> ({f.stat().st_size:,} bytes)</li>" for f in files)
    body = ""
    # Preview: quiz banks get a full rendering, markdown files get a truncated text preview.
    for f in files:
        if f.suffix == ".json" and "quizbank" in f.parts:
            body += bank_html(f)
        elif f.suffix == ".md":
            body += f"<details><summary>Preview {esc(f.name)}</summary><pre style='white-space:pre-wrap'>{esc(f.read_text()[:3000])}</pre></details>"
    sections.append(f"<h2>{esc(job.name)}</h2><ul>{links}</ul>{body}")
# Assemble the complete HTML page; the inline style keeps it a single self-contained file.
page = ("<!doctype html><meta charset=utf-8><title>Swarm outputs</title><style>body{font:15px/1.5 system-ui;max-width:860px;margin:24px auto;padding:0 16px}"
        "pre{background:#f4f4f4;padding:8px}</style><h1>What the agents wrote</h1>"
        f"<p>Updated {time.strftime('%a %m/%d %I:%M %p')}. {len(sections)} job(s) so far. Files are copies of what the agents wrote in their scratch "
        "workspaces; your real course is untouched. Green option = the answer the agent chose.</p>" + "".join(sections or ["<p>Nothing yet.</p>"]))
# Write the page next to the other swarm files and report how many jobs it shows.
(SWARM / "outputs.html").write_text(page)
print(f"wrote {SWARM / 'outputs.html'} ({len(sections)} jobs)")
