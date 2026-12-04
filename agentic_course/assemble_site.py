#!/usr/bin/env python3
"""Compile the agents' passing outputs into the NEW "Agentic Created" IST 420 site.

Separate from the generative site (sad-course, port 8420): this builds from a scratch copy in
workspaces/_assembled and serves it on port 8440. The original course folder is never changed.

  python assemble_site.py            build the site (all jobs with status pass)
  python assemble_site.py --serve    (same: the site is always served on 8440 after a build)
  python assemble_site.py --check    build and also report quiz banks whose lecture anchors do not resolve

How it fits: swarm.py runs the "jobs" (an author agent writes one lecture, quiz bank or exam per job; a verifier checks it).
This script then takes every job that passed, copies the files into a fresh copy of the course (a scratch workspace), puts
the "Agentic Created" label on the site's titles, builds the pages and quizzes, and starts a local web server for it.
"""
from __future__ import annotations
import argparse, json, subprocess, sys, time
from pathlib import Path

# The folder this script lives in; it is put on the import path so swarm and sad_crew can be imported from anywhere.
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import swarm                      # noqa: E402
from sad_crew import config       # noqa: E402

# Label added to the site's titles so this AI-built site is not confused with the original course site.
TAG = "Agentic Created"
# Local port the finished site is served on.
PORT = 8440


def patch_titles(ws: Path) -> list[str]:
    """Put 'Agentic Created' in the nav brand, hub title, hub heading and footer of the assembled copy (never the real course)."""
    # Messages describing each patch, returned so the build report can show them.
    done = []
    # For each file of the assembled copy: pairs of (exact old text, replacement). The old text is looked up by plain string
    # match, so the patches are brittle on purpose: a missing match is reported as NOT FOUND instead of silently ignored.
    # The doubled braces {{ }} in the f-strings keep a literal {…} that the course's own template fills in later.
    edits = {
        "scripts/site/render.py": [
            ('class="nav-brand" href="{home_href}">IST 420</a>', f'class="nav-brand" href="{{home_href}}">IST 420 &middot; {TAG}</a>'),
            ("IST 420 &middot; Systems Analysis and Design ", f"IST 420 &middot; {TAG} &middot; Systems Analysis and Design "),
        ],
        "scripts/site/build_quizzes.py": [
            ("    data = json.dumps(b, ensure_ascii=False)", f'    b = dict(b, courseLabel="IST 420 &middot; {TAG}".replace("&middot;", "\u00b7"))\n    data = json.dumps(b, ensure_ascii=False)'),
        ],
        "scripts/site/hub.py": [
            ("href=\"index.html\">{esc(course['code'])}</a>", f"href=\"index.html\">{{esc(course['code'])}} &middot; {TAG}</a>"),
            ("<title>{esc(course['code'])} Course Hub</title>", f"<title>{{esc(course['code'])}} Course Hub &middot; {TAG}</title>"),
            ("<h1>{esc(course['code'])}: {esc(course['title'])}</h1>",
             f"<h1>{{esc(course['code'])}}: {{esc(course['title'])}} &mdash; {TAG}</h1>"
             '<p class="lede"><strong>This site was written and compiled by AI agents.</strong> '
             "The original, generatively built course site is a separate site.</p>"),
        ],
    }
    # Apply the replacements to the assembled copy only.
    for rel, pairs in edits.items():
        f = ws / rel
        text = f.read_text()
        for old, new in pairs:
            # Replace every occurrence if the old text is present.
            if old in text:
                text = text.replace(old, new)
                done.append(f"{rel}: patched")
            else:
                # The course's code changed and the patch no longer applies: report it.
                done.append(f"{rel}: NOT FOUND -> {old[:40]}")
        f.write_text(text)
    return done


def build(check: bool = False) -> dict:
    """Build the "Agentic Created" site from every passing job and return a report dict (also saved as agentic_site_report.json).

    check=True also runs the quiz bank check so broken links from quiz items to lecture anchors are counted.
    """
    st = swarm.load_state()
    # Jobs that passed and whose saved files exist under swarm/out/.
    jobs = [j for j, v in st["jobs"].items() if v.get("status") == "pass" and (swarm.OUT / j.replace(":", "-")).is_dir()]
    # Fresh copy of the course with those files and the lecture videos applied.
    ws, video_report = swarm.build_assembled(jobs, videos=True)
    # Extra files written by a separate "assembly agent", copied over the result.
    overlay = swarm.OUT / "assembly-rubrics"        # the assembly agent's files: short-answer rubrics rewritten for the new quiz banks
    applied = []
    if overlay.is_dir():
        import shutil
        for f in overlay.rglob("*"):
            if f.is_file():
                dst = ws / f.relative_to(overlay)
                dst.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(f, dst)
                applied.append(f.relative_to(overlay).as_posix())
    # Report skeleton; the build steps below add their results to report["steps"].
    report = {"jobs_applied": len(jobs), "assembly_agent_files": applied, "videos": video_report, "patches": patch_titles(ws), "steps": [], "built_at": time.strftime("%Y-%m-%d %H:%M:%S")}
    py = str(config.SOURCE_PY)
    # Run the course's own page and quiz builders in the new copy; each step records pass/fail and its last output line.
    for name, argv in (("build_pages", [py, "scripts/site/build_pages.py"]), ("build_quizzes", [py, "scripts/site/build_quizzes.py"])):
        code, out = swarm.run_in(ws, *argv)
        tail = out.strip().splitlines()[-1] if out.strip() else ""
        report["steps"].append({"step": name, "passed": code == 0, "tail": tail})
    # Optional: count quiz problems whose lecture anchor (the link target inside a lecture page) does not resolve.
    if check:
        code, out = swarm.run_in(ws, py, "scripts/site/bank.py")
        report["bank_anchor_errors"] = [l.strip() for l in out.splitlines() if "anchor" in l][:200]
    # Confirm the label really made it into the hub page.
    hub = (ws / "docs" / "index.html").read_text()
    report["title_has_tag"] = TAG in hub
    report["site_folder"] = str(ws / "docs")
    (swarm.SWARM / "agentic_site_report.json").write_text(json.dumps(report, indent=2))
    return report


def serve(ws: Path) -> None:
    """(Re)start the NEW site on 8440 with the course's own dev server, so the pages and the drop box API both work."""
    # Stop any server already on this port so the new build is what you see.
    subprocess.run(["pkill", "-f", f"dev_server.py {PORT}"], check=False)
    subprocess.run(["pkill", "-f", f"http.server {PORT}"], check=False)
    # Server output goes to a log file; start_new_session lets the server keep running after this script exits.
    log = open(swarm.SWARM / "site-server.log", "a")
    subprocess.Popen([str(config.SOURCE_PY), "server/dev_server.py", str(PORT)], cwd=str(ws), stdout=log, stderr=subprocess.STDOUT,
                     start_new_session=True)
    print(f"Serving the Agentic Created site at http://127.0.0.1:{PORT}/")


if __name__ == "__main__":
    # Command-line options: --serve, --check (see the module docstring).
    ap = argparse.ArgumentParser()
    ap.add_argument("--serve", action="store_true")
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    # Build first, then serve; the site is served exactly once whichever way the flags are used.
    rep = build(check=a.check)
    if not a.serve:
        serve(Path(rep["site_folder"]).parent)
    # Print the report without the long list of anchor errors.
    print(json.dumps({k: v for k, v in rep.items() if k != "bank_anchor_errors"}, indent=2))
    if a.check:
        print(f"bank anchor errors: {len(rep.get('bank_anchor_errors', []))}")
    if a.serve:
        serve(Path(rep["site_folder"]).parent)
