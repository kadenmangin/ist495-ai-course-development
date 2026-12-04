#!/usr/bin/env python3
"""Run the local course crew.

  python run.py doctor                      check the setup (no API call)
  python run.py lecture 8b --dry-run        prepare the copy and show the plan (no API call, no key needed)
  python run.py lecture 8b                  run the crew
  python run.py bank 4                      write the Week 4 quiz bank
  python run.py exam midterm                write the midterm bank

The crew works only in workspaces/<job>/, a scratch copy of the course repo. The real repo is never written.

This is the CrewAI engine for one job (cc_run.py is the Claude Code equivalent). Steps: make a scratch copy of the course,
ask the course's own script for the job's brief (the written instructions), let an author agent and a reviewer agent work,
then run the verifier: plain code, not an AI, that re-runs the course checks and decides pass or fail. A report.json with
the result is written to runs/<job>-<time>/ for swarm.py to read. The exit code is 0 only if every check passed and the
real course repo was left unchanged.
"""
import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

# checks: allowed course checks; config: paths and settings; guards: write rules; workspace: scratch copy builder.
from sad_crew import checks, config, guards, workspace


def source_fingerprint() -> str:
    """Hash of `git status` plus HEAD for the real repo, to prove a run changed nothing there."""
    def git(*a):
        """Run one git command in the real course repo and return its text output."""
        return subprocess.run(["git", "-C", str(config.SOURCE_REPO), *a], capture_output=True, text=True).stdout
    # Two different fingerprints before and after a run would mean the real repo changed. Only the course folders are watched.
    return hashlib.sha256((git("rev-parse", "HEAD") + git("status", "--porcelain=v1", "--", "course", "docs", "scripts", "tests", "server", "api")).encode()).hexdigest()[:16]


def get_brief(job: str, ident: str, ws: Path) -> str:
    """Ask the course's own script (agent_brief.py) to write the brief for this job, run inside the scratch copy.

    Returns the brief as text. Exits with an error message if the script fails.
    """
    # lecture briefs take just the id; bank and exam briefs take the kind and the id.
    args = [ident] if job == "lecture" else [job, ident]
    # Only PATH and HOME are passed on, never secrets.
    p = subprocess.run([str(config.SOURCE_PY), "scripts/site/agent_brief.py", *args], cwd=ws, capture_output=True, text=True,
                       env={"PATH": os.environ["PATH"], "HOME": os.environ["HOME"]})
    if p.returncode != 0:
        sys.exit(f"Could not build the brief:\n{p.stderr[-800:]}")
    return p.stdout


def widget_name(brief: str) -> str | None:
    """Find the interactive widget name the brief says to create (text like: registered as `name`), or None if there is none."""
    m = re.search(r"registered as `([a-z0-9-]+)`", brief)
    return m.group(1) if m else None


def doctor() -> int:
    """Command "doctor": print OK/FAIL lines for each setup requirement and return 0 if all passed. Calls no AI model."""
    ok = True
    def line(good, msg):
        """Print one status line and remember whether any line has failed so far."""
        nonlocal ok
        ok &= bool(good)
        print(("OK   " if good else "FAIL ") + msg)
    # CrewAI supports only these Python versions.
    line(sys.version_info[:2] in [(3, 10), (3, 11), (3, 12), (3, 13)], f"Python {sys.version.split()[0]} (CrewAI needs 3.10-3.13)")
    try:
        import crewai
        line(True, f"crewai {crewai.__version__ if hasattr(crewai, '__version__') else 'imported'}")
    except Exception as e:
        line(False, f"crewai import failed: {e}")
    line(config.SOURCE_REPO.is_dir(), f"source repo found: {config.SOURCE_REPO}")
    line(config.SOURCE_PY.exists(), "a Python is available to run the course's own checks")
    line(shutil.which("node"), "node is installed (widget smoke test)")
    line((config.SOURCE_REPO / "scripts/dev/node_modules").is_dir(), "jsdom installed for widget tests")
    # Missing key is only a NOTE, not a failure: dry runs do not need one.
    print(("OK   " if os.environ.get("ANTHROPIC_API_KEY") else "NOTE ") +
          ("ANTHROPIC_API_KEY is set" if os.environ.get("ANTHROPIC_API_KEY")
           else "ANTHROPIC_API_KEY is not set: needed for real runs, not for --dry-run (put it in sad-crew/.env yourself)"))
    return 0 if ok else 1


def main():
    """Command-line entry point: parse arguments, prepare the scratch copy, run the crew, then run the verifier and write the report."""
    # The module docstring doubles as the --help text.
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("job", choices=["doctor", "lecture", "bank", "exam"])
    ap.add_argument("ident", nargs="?")
    ap.add_argument("--dry-run", action="store_true", help="prepare the copy and show the plan; no model calls")
    ap.add_argument("--keep-existing", action="store_true", help="do not delete the target files from the copy first")
    ap.add_argument("--model", default=None)
    a = ap.parse_args()
    if a.job == "doctor":
        sys.exit(doctor())
    # "doctor" needs no job id; the other commands do.
    if not a.ident:
        ap.error("an id is needed, e.g. lecture 8b, bank 4, exam midterm")
    if a.job == "lecture" and not checks.LID.match(a.ident):
        ap.error("lecture id looks like 8b")

    slug = f"{a.job}-{a.ident}"
    # Fingerprint of the real repo before anything starts, compared again at the end to prove it was not changed.
    before = source_fingerprint()
    # A brand new scratch copy of the course, and the brief for this job.
    ws = workspace.prepare(slug)
    brief = get_brief(a.job, a.ident, ws)
    # The write list: the only files this job's author is allowed to create or change.
    patterns = guards.allowed_writes(a.job, a.ident, brief)
    # Only lectures have an interactive widget that needs its own smoke test.
    widget = widget_name(brief) if a.job == "lecture" else None

    removed = []
    if not a.keep_existing:                      # regenerate from scratch: delete only the targets, inside the copy
        for pat in patterns:
            for t in sorted(ws.glob(pat)):
                if t.is_file() and not t.is_symlink() and guards.resolve(ws, t.relative_to(ws).as_posix()) == t.resolve():
                    t.unlink()
                    removed.append(t.relative_to(ws).as_posix())

    print(f"Workspace : {ws}\nWrites    : {', '.join(patterns)}\nRemoved   : {', '.join(removed) or 'nothing'} (copy only)")
    print("Checks    : " + ", ".join(f"{c} {x}".strip() for c, x in checks.done_checks(a.job, a.ident, widget)))
    # Dry run: show what would happen and stop. Nothing is sent to a model.
    if a.dry_run:
        print("\n--- brief (first 40 lines) ---\n" + "\n".join(brief.splitlines()[:40]))
        print("\nDry run only: no model was called and nothing was written outside the copy.")
        assert source_fingerprint() == before
        return
    # A real run needs the key from the environment (the user adds it to .env; this code never writes it anywhere).
    if not os.environ.get("ANTHROPIC_API_KEY"):
        sys.exit("ANTHROPIC_API_KEY is not set. Add it to sad-crew/.env yourself (see .env.example), then run again.")

    # Imported late so --dry-run and doctor work even if CrewAI is not installed.
    from sad_crew import crew as crew_mod
    written: list[str] = []
    # runs/<job>-<timestamp>/ holds this run's log, report.json and reviewer verdict.
    out_dir = config.RUNS / f"{slug}-{time.strftime('%Y%m%d-%H%M%S')}"
    out_dir.mkdir(parents=True)
    # Build the author + reviewer crew and run it. kickoff() blocks until both agents finish.
    c = crew_mod.build(a.job, a.ident, ws, brief, patterns, written, a.model)
    c.output_log_file = str(out_dir / "crew-log.txt")
    result = c.kickoff()

    # The verifier: plain code re-runs the course checks itself, so a wrong "I passed" claim from an agent cannot count.
    print("\n=== Verifier (plain code, not the agents) ===")
    rows = []
    gone = guards.missing_outputs(ws, patterns)   # the course checks pass on a missing file, so require the outputs to exist
    rows.append({"check": "required files exist", "passed": not gone, "output": ("missing: " + ", ".join(gone)) if gone else "all present"})
    print(("PASS " if not gone else "FAIL ") + "required files exist" + (f" (missing: {', '.join(gone)})" if gone else ""))
    # Then re-run each check the job requires and record its result.
    for name, arg in checks.done_checks(a.job, a.ident, widget):
        code, out = checks.run(ws, name, arg)
        rows.append({"check": f"{name} {arg}".strip(), "passed": code == 0, "output": out[-1500:]})
        print(("PASS " if code == 0 else "FAIL ") + f"{name} {arg}".strip())
    # The run only passes if the real repo is untouched too.
    unchanged = source_fingerprint() == before
    print(f"\nFiles written: {', '.join(written) or 'none'}\nReal repo unchanged: {unchanged}")
    # Token usage is optional (CrewAI may not report it), hence getattr with a default.
    tu = getattr(result, "token_usage", None)
    # report.json is what swarm.py reads to decide pass or fail.
    (out_dir / "report.json").write_text(json.dumps({"job": slug, "written": written, "checks": rows, "source_unchanged": unchanged,
                                                       "passed": all(r["passed"] for r in rows) and unchanged,
                                                       "total_tokens": getattr(tu, "total_tokens", None),
                                                       "reviewer": str(result)[:4000]}, indent=2))
    (out_dir / "reviewer.md").write_text(str(result))
    print(f"Run log and reviewer verdict: {out_dir}")
    print(f"Compare with the real files:  diff -r {config.SOURCE_REPO}/course {ws}/course | less")
    sys.exit(0 if all(r["passed"] for r in rows) and unchanged else 1)


if __name__ == "__main__":
    main()
