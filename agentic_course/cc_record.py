#!/usr/bin/env python3
"""After a Claude Code subagent has authored a job in its scratch copy: run the verifier, then record the result.

  python cc_record.py lecture:1a [--tokens N] [--seconds S]

Runs cc_run.py --verify-only, saves the files the agent wrote to swarm/out/<slug>/, updates swarm/state.json and the board.

How it fits: a Claude Code subagent (an AI helper started by the main Claude Code session) writes the files for one job in
the job's scratch workspace. This script then plays the role of the verifier step that run_job() plays in swarm.py: it checks
the work with plain code and records pass or fail so the dashboard and the final assembly can use it. A job is named
"kind:id", for example lecture:1a, bank:4 or exam:midterm.
"""
import argparse
import subprocess
import sys
import time

# swarm.py holds the shared state file, the log folder and the helper functions that save results.
import swarm
from sad_crew import config

# Arguments: the job name, plus optional token and time figures the caller measured (used only for the status board).
ap = argparse.ArgumentParser()
ap.add_argument("job")
ap.add_argument("--tokens", type=int, default=None)
ap.add_argument("--seconds", type=float, default=None)
a = ap.parse_args()
# "lecture:1a" becomes kind "lecture" and ident "1a"; slug "lecture-1a" is the name used for folders and logs.
kind, ident = a.job.split(":")
slug = f"{kind}-{ident}"
# Re-run cc_run.py in verify-only mode: it skips the authoring and just runs the verifier on the existing scratch copy.
p = subprocess.run([sys.executable, "cc_run.py", kind, ident, "--verify-only"], cwd=config.CREW_ROOT, capture_output=True, text=True)
# Save what the verifier printed, so a failure can be read later from swarm/logs/.
(swarm.LOGS).mkdir(parents=True, exist_ok=True)
(swarm.LOGS / f"{slug}.log").write_text(p.stdout + p.stderr)
# Newest report.json for this job (the verifier's structured result).
report = swarm.latest_report(slug)
st = swarm.load_state()
# Make sure this job has an entry in the state file, even if it was never queued.
st["jobs"].setdefault(a.job, {})
# Names of the checks that failed, for the note on the board.
failed = [r["check"] for r in (report or {}).get("checks", []) if not r["passed"]]
passed = bool(report and report.get("passed"))
started = st["jobs"][a.job].get("started")
# Fill in the elapsed time from the start time recorded when the job was prepared, if no value was given.
if a.seconds is None and started:
    a.seconds = time.time() - started
# Record the outcome of this job on the board.
st["jobs"][a.job].update(status="pass" if passed else "fail", note="Claude Code subagent; all checks passed" if passed else "failed: " + ", ".join(failed),
                          seconds=a.seconds, tokens=a.tokens, log=str(swarm.LOGS / f"{slug}.log"))
# The swarm's total tokens is the sum over all jobs.
st["tokens"] = sum((j.get("tokens") or 0) for j in st["jobs"].values())
# Copy the agent's files out of the scratch workspace into swarm/out/<slug>/ (only the files it was allowed to write), then delete the workspace.
swarm.save_outputs(slug, report)
# Saving the state also redraws the status board.
swarm.save_state(st)
# Add a line to the activity feed shown on the dashboard.
swarm.log_event(a.job, "verified", ("PASS: all checks passed" if passed else "FAIL: " + ", ".join(failed)))
print(a.job, "PASS" if passed else "FAIL", failed)
