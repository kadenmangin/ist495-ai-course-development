#!/usr/bin/env python3
"""IST 420 course swarm: runs the whole crew pipeline for every lecture, quiz bank and exam, in parallel,
then assembles everything the agents wrote into one separate copy of the course and builds and tests it.

  python swarm.py plan                      list the jobs (no API call)
  python swarm.py run --dry-run             prepare every job's copy and brief, call no model
  python swarm.py run --workers 4           run all jobs (real model calls; costs money)
  python swarm.py run --only lecture:8b,bank:4 --max-jobs 3
  python swarm.py status                    print the status board (also written to swarm/status.html)
  python swarm.py assemble                  build a separate copy of the course from the agents' files and test it

Safety: every job runs `run.py`, which works only in its own scratch copy and never writes the real course repo.
The swarm stops launching jobs if the API reports no credit, or when --max-tokens is reached.
Progress is saved after every job, so a stopped run resumes where it left off (finished jobs are skipped).

Words used in this file, in plain terms:
  job               one unit of work: write one lecture ("lecture:8b"), one quiz bank ("bank:4") or one exam ("exam:midterm").
  author agent      the AI (a CrewAI crew or Claude Code, see --engine) that writes the files for one job.
  scratch workspace a throw-away copy of the course repo (workspaces/<job>/). The author may only write inside it, and only
                    the files its brief lists. The real course is never touched.
  verifier          plain Python code (not an AI) that re-runs the course's own checks on the author's files and decides
                    pass or fail, whatever the author claims.
  brief             the written instructions an author receives for a job.
Flow: plan -> run (one subprocess per job: run.py or cc_run.py, then the verifier) -> files of passing jobs are saved to
swarm/out/<job>/ -> assemble (apply passing files to a fresh copy, rebuild the site, run the course tests).
"""
import argparse
import html
import json
import os
import re
import shutil
import subprocess
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

# sad_crew holds the shared settings (config) and the scratch-workspace builder (workspace).
from sad_crew import config, workspace

# Everything the swarm produces lives under <crew root>/swarm/ so it is easy to inspect or delete.
SWARM = config.CREW_ROOT / "swarm"
OUT = SWARM / "out"                      # files the agents wrote, per job
LOGS = SWARM / "logs"
STATE = SWARM / "state.json"
# Default time limit for one job: 45 minutes, written in seconds. --timeout-min overrides it.
JOB_TIMEOUT = 60 * 45
# If a job's output contains one of these phrases (lower case), the API account is out of money: stop launching new jobs.
BILLING_MARKERS = ("credit balance is too low", "insufficient_quota", "usage_limit_or_login")
# Parts of the course the pipeline does not generate yet. Shown on the status board so nobody assumes they are done.
NOT_COVERED = [
    ("labs", "Lab files (course/labs) have no authoring brief or check yet."),
    ("assignments", "Assignment and rubric files have no authoring brief or check yet."),
    ("video packs", "Lecture video scripts, 42 figures and fact sheets per lecture are not automated yet."),
    ("videos", "NotebookLM has no API, so video generation stays a manual step."),
]
# Guards the shared state dict and the log files, because jobs run in several threads at once.
lock = threading.Lock()


# The activity feed: one JSON object per line. The dashboard reads this file.
EVENTS = SWARM / "events.jsonl"


def log_event(job: str, step: str, detail: str = "") -> None:
    """Append one line to the activity feed the dashboard shows."""
    SWARM.mkdir(parents=True, exist_ok=True)
    with lock, EVENTS.open("a") as f:
        f.write(json.dumps({"t": time.time(), "job": job, "step": step, "detail": detail[:300]}) + "\n")


def load_plan() -> dict:
    """Read the course plan (weeks, lectures, quiz weeks, exams) from the source course repository."""
    return json.loads((config.SOURCE_REPO / "course/plan.json").read_text())


NO_AGENT = {"lecture:9b"}   # Week 9 Lecture B does not exist: it is the midterm week (the course keeps its exam-information page)


def job_list(plan: dict | None = None) -> list[str]:
    """Return the names of every job to run, as strings like "lecture:8b", "bank:4", "exam:final".

    plan is the parsed plan.json; it is loaded from the source course when omitted.
    """
    plan = plan or load_plan()
    jobs = [f"lecture:{l['id']}" for w in plan["weeks"] for l in w["lectures"] if f"lecture:{l['id']}" not in NO_AGENT]
    jobs += [f"bank:{n}" for n in plan["quiz_weeks"]]
    jobs += [f"exam:{n}" for n in plan["exams"]]
    return jobs


def load_state() -> dict:
    """Load the saved progress file (swarm/state.json), or a fresh empty state if the swarm has never run."""
    return json.loads(STATE.read_text()) if STATE.exists() else {"jobs": {}, "tokens": 0, "halted": None}


def save_state(st: dict) -> None:
    """Write the progress file safely and refresh the status board.

    The data goes to a temporary file first and is then renamed over the real one, so a reader (the dashboard) can never see
    a half-written file.
    """
    SWARM.mkdir(parents=True, exist_ok=True)
    tmp = STATE.with_suffix(f'.{os.getpid()}.tmp')
    tmp.write_text(json.dumps(st, indent=2))
    os.replace(tmp, STATE)
    write_board(st)


def write_board(st: dict) -> None:
    """Render the status board (swarm/status.md and swarm/status.html) from the saved state: one row per job plus totals."""
    rows = []
    counts: dict[str, int] = {}
    for job, j in st["jobs"].items():
        counts[j["status"]] = counts.get(j["status"], 0) + 1
        rows.append((job, j["status"], f"{j.get('seconds', 0):.0f}s" if j.get("seconds") else "", j.get("tokens") or "", j.get("note", "")))
    total = len(st["jobs"])
    md = ["# Swarm status", "", f"Updated {time.strftime('%a %m/%d %I:%M:%S %p')}. Jobs: {total}. "
          + ", ".join(f"{k} {v}" for k, v in sorted(counts.items())) + f". Tokens used: {st.get('tokens', 0)}."]
    if st.get("halted"):
        md += ["", f"**Halted:** {st['halted']}"]
    md += ["", "| Job | Status | Time | Tokens | Note |", "|---|---|---|---|---|"] + [f"| {a} | {b} | {c} | {d} | {e} |" for a, b, c, d, e in rows]
    md += ["", "## Not covered yet", ""] + [f"- **{a}:** {b}" for a, b in NOT_COVERED]
    (SWARM / "status.md").write_text("\n".join(md) + "\n")
    # Text colour of each status word in the HTML board.
    color = {"pass": "#1b7f3b", "fail": "#b3261e", "running": "#9a6700", "queued": "#666", "blocked": "#b3261e", "dry-run ok": "#1b5e9a"}
    cells = "".join(f"<tr><td>{html.escape(a)}</td><td style='color:{color.get(b, '#000')};font-weight:600'>{html.escape(b)}</td>"
                    f"<td>{c}</td><td>{d}</td><td>{html.escape(str(e))}</td></tr>" for a, b, c, d, e in rows)
    # The page refreshes itself every 10 seconds (meta refresh) so it works as a live board with no JavaScript.
    page = (f"<!doctype html><meta charset=utf-8><meta http-equiv=refresh content=10><title>Swarm status</title>"
            "<style>body{font:14px system-ui;margin:24px}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px;text-align:left}</style>"
            f"<h1>IST 420 swarm status</h1><p>{html.escape(md[2])}</p>"
            + (f"<p><b>Halted:</b> {html.escape(st['halted'])}</p>" if st.get("halted") else "")
            + f"<table><tr><th>Job</th><th>Status</th><th>Time</th><th>Tokens</th><th>Note</th></tr>{cells}</table>"
            "<h2>Not covered yet</h2><ul>" + "".join(f"<li><b>{a}:</b> {html.escape(b)}</li>" for a, b in NOT_COVERED) + "</ul>")
    (SWARM / "status.html").write_text(page)


def latest_report(slug: str) -> dict | None:
    """Return the newest report.json written by a run of this job (found by file time), or None if there is none."""
    runs = sorted(config.RUNS.glob(f"{slug}-*/report.json"), key=lambda p: p.stat().st_mtime)
    return json.loads(runs[-1].read_text()) if runs else None


def save_outputs(slug: str, report: dict | None) -> None:
    """Copy the files the agents wrote out of the scratch workspace, then remove the workspace to save disk."""
    ws = config.WORKSPACES / slug
    if report and ws.exists():
        for rel in report.get("written", []):
            src = ws / rel
            if src.is_file():
                dst = OUT / slug / rel
                dst.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src, dst)
    # Delete the scratch copy to save disk space, unless SWARM_KEEP_WORKSPACES=1 is set for debugging.
    if ws.exists() and os.environ.get("SWARM_KEEP_WORKSPACES") != "1":
        shutil.rmtree(ws, ignore_errors=True)


def run_job(job: str, st: dict, args) -> None:
    """Run one job in its own subprocess and record the outcome in the shared state.

    The subprocess is run.py (CrewAI engine) or cc_run.py (Claude Code engine). It authors the files, then its verifier
    writes a report.json. A job passes only when the process exits 0 and the report says every check passed. A failed job is
    retried up to args.retries times. The state st is updated in place and saved.
    """
    kind, ident = job.split(":")
    slug = f"{kind}-{ident}"
    LOGS.mkdir(parents=True, exist_ok=True)
    log = LOGS / f"{slug}.log"
    # Only one thread at a time may read and change the shared state.
    with lock:
        if st.get("halted") or (args.max_tokens and st["tokens"] >= args.max_tokens):
            st["jobs"][job].update(status="queued", note="not started: swarm halted or token cap reached")
            save_state(st)
            return
        st["jobs"][job].update(status="running", started=time.time(), note="")
        save_state(st)
    # Build the command line: pick the engine's script, add --dry-run (CrewAI only) and an optional model override.
    cmd = [sys.executable, "cc_run.py" if getattr(args, "engine", "crewai") == "claude" else "run.py", kind, ident] + (["--dry-run"] if args.dry_run and getattr(args, "engine", "crewai") != "claude" else []) + (["--model", args.model] if args.model else [])
    t0 = time.time()
    attempts = 1 if args.dry_run else 1 + args.retries
    # status stays "fail" unless a branch below proves otherwise.
    status, note, tokens, report = "fail", "", None, None
    for attempt in range(attempts):
        try:
            # Run the job and wait for it; capture its output so it can be saved to the log and searched.
            p = subprocess.run(cmd, cwd=config.CREW_ROOT, capture_output=True, text=True, timeout=(getattr(args, 'timeout_min', None) or JOB_TIMEOUT // 60) * 60)
            out = p.stdout + p.stderr
            code = p.returncode
        except subprocess.TimeoutExpired as e:
            # 124 is the conventional exit code for "timed out".
            out, code = f"timed out after {(getattr(args, 'timeout_min', None) or JOB_TIMEOUT // 60)} min\n{(e.stdout or b'')[-500:]}", 124
        log.write_text(out)
        low = out.lower()
        # A billing message on a failed run means the account is out of credit: halt the whole swarm instead of retrying.
        if any(m in low for m in BILLING_MARKERS) and code != 0:
            status, note = "blocked", "API reports no credit; swarm halted"
            with lock:
                st["halted"] = f"{job}: the Anthropic API reports the credit balance is too low."
            break
        # A dry run only proves the job could be prepared; it calls no model and has no report.
        if args.dry_run:
            status, note = ("dry-run ok", "") if code == 0 else ("fail", out.strip().splitlines()[-1][:200] if out.strip() else "")
            break
        # The verifier's report is the source of truth for pass or fail.
        report = latest_report(slug)
        if code == 0 and report and report.get("passed"):
            status, note = "pass", "all checks passed"
            break
        failed = [r["check"] for r in (report or {}).get("checks", []) if not r["passed"]]
        status, note = "fail", ("failed: " + ", ".join(failed)) if failed else f"run.py exit {code}"
    # Token count comes from the report (None if the run never produced one).
    tokens = (report or {}).get("total_tokens")
    # Real runs keep the agent's files; dry runs only clean up their empty scratch copy.
    if not args.dry_run:
        save_outputs(slug, report)
    elif (config.WORKSPACES / slug).exists():
        shutil.rmtree(config.WORKSPACES / slug, ignore_errors=True)
    with lock:
        st["jobs"][job].update(status=status, note=note, seconds=time.time() - t0, tokens=tokens, log=str(log))
        st["tokens"] += tokens or 0
        save_state(st)


def cmd_run(args) -> int:
    """Command "run": build the todo list of jobs, run them in parallel threads, print a summary.

    Returns the exit code: 0 if every job passed (or the dry run succeeded), otherwise 1.
    """
    jobs = job_list()
    # --only keeps just the named jobs.
    if args.only:
        want = set(args.only.split(","))
        jobs = [j for j in jobs if j in want]
    st = load_state()
    # A new run clears an old halt so a topped-up account can continue.
    st["halted"] = None
    todo = []
    for j in jobs:
        prev = st["jobs"].get(j, {}).get("status")
        # Resume support: a job that already passed is skipped (except in dry runs).
        if prev == "pass" and not args.dry_run:
            continue
        st["jobs"][j] = {"status": "queued"}
        todo.append(j)
    # --max-jobs limits how many jobs this invocation starts.
    if args.max_jobs:
        todo = todo[: args.max_jobs]
    # Make sure every job appears on the board, even those not selected this time.
    for j in jobs:
        st["jobs"].setdefault(j, {"status": "queued"})
    save_state(st)
    print(f"{len(todo)} job(s) to run with {args.workers} worker(s). Board: {SWARM / 'status.html'}")
    # One worker thread per --workers; each calls run_job. The threads mostly wait on subprocesses.
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        list(ex.map(lambda j: run_job(j, st, args), todo))
    counts: dict[str, int] = {}
    for j in todo:
        s = st["jobs"][j]["status"]
        counts[s] = counts.get(s, 0) + 1
    print("Result:", counts, "| tokens", st["tokens"], "|", st.get("halted") or "not halted")
    return 0 if set(counts) <= {"pass", "dry-run ok"} else 1


def cmd_status(args) -> int:
    """Command "status": rewrite and print the status board."""
    st = load_state()
    write_board(st)
    print((SWARM / "status.md").read_text())
    return 0


def cmd_plan(args) -> int:
    """Command "plan": list every job and the parts of the course that are not automated (no API call)."""
    for j in job_list():
        print(j)
    print(f"{len(job_list())} jobs")
    for a, b in NOT_COVERED:
        print(f"NOT COVERED  {a}: {b}")
    return 0


def run_in(ws: Path, *argv: str, timeout: int = 900) -> tuple[int, str]:
    """Run a command inside directory ws and return (exit code, last 1500 characters of its output)."""
    # some of the course's tests call a bare `python3`, so the course venv must come first on PATH
    env = {"PATH": f"{config.SOURCE_PY.parent}:{os.environ['PATH']}", "HOME": os.environ["HOME"], "LANG": "en_US.UTF-8"}
    p = subprocess.run(argv, cwd=ws, env=env, capture_output=True, text=True, timeout=timeout)
    return p.returncode, (p.stdout + p.stderr)[-1500:]



# Optional: lecture videos (Week_N_Lec_X/*.mp4). Not in the repository (too large); if the folder is missing the site is built without videos.
VIDEO_ROOT = Path(os.environ.get("SAD_VIDEO_ROOT", config.CREW_ROOT / "videos"))


def link_media(ws: Path) -> None:
    """Give the assembled copy its own media/ folder whose files are symlinks to the real ones, so it can add links safely."""
    src = config.SOURCE_REPO / "media"
    if not src.is_dir():
        return
    for f in src.rglob("*"):
        if f.is_file():
            dst = ws / "media" / f.relative_to(src)
            dst.parent.mkdir(parents=True, exist_ok=True)
            if not dst.exists():
                dst.symlink_to(f)



def mp4_seconds(path: Path) -> int:
    """Length of an .mp4 in seconds, read from its 'mvhd' header (no Spotlight, no ffmpeg needed). 0 if unreadable."""
    # The 'mvhd' box inside the 'moov' box of an MP4 stores the timescale and duration; this reads them directly.
    import struct

    def walk(f, start, end):
        """Scan the MP4 boxes between byte offsets start and end; return the duration in seconds from the movie header, or None."""
        pos = start
        while pos + 8 <= end:
            f.seek(pos)
            head = f.read(8)
            if len(head) < 8:
                return None
            # Every MP4 box starts with a 4-byte size and a 4-byte type. Size 1 means a 64-bit size follows; size 0 means "to the end".
            size, kind = struct.unpack(">I4s", head)
            hdr = 8
            if size == 1:
                size = struct.unpack(">Q", f.read(8))[0]
                hdr = 16
            elif size == 0:
                size = end - pos
            if size < hdr:
                return None
            # 'mvhd' = movie header. Version 1 uses 64-bit durations, version 0 uses 32-bit ones.
            if kind == b"mvhd":
                ver = f.read(1)[0]
                f.read(3)
                if ver == 1:
                    f.read(16)
                    ts, dur = struct.unpack(">IQ", f.read(12))
                else:
                    f.read(8)
                    ts, dur = struct.unpack(">II", f.read(8))
                return dur / ts if ts else None
            # 'moov' holds the mvhd box, so look inside it; other boxes are skipped.
            if kind == b"moov":
                r = walk(f, pos + hdr, pos + size)
                if r:
                    return r
            pos += size
        return None

    try:
        with open(path, "rb") as f:
            f.seek(0, 2)
            r = walk(f, 0, f.tell())
        return round(r) if r else 0
    except OSError:
        return 0


def find_video_folder(week: int, letter: str) -> Path | None:
    """Find the folder of lecture videos for a week and letter (for example week 8, "b"), ignoring upper/lower case. None if absent."""
    want = f"week_{week}_lec_{letter}".lower()
    if VIDEO_ROOT.is_dir():
        for d in VIDEO_ROOT.iterdir():
            if d.is_dir() and d.name.lower() == want:
                return d
    return None


def integrate_videos(ws: Path) -> dict:
    """Video integrator (plain code, no model): start from a course plan with NO video parts, then find the saved lecture videos
    (Class_Lectures/Week_N_Lec_X/*.mp4, ordered by the number in the file name), link them into the assembled copy's media/ folder
    and register them as parts in the assembled plan.json. Compares the result with the real course plan."""
    # Steps below: for each lecture, find its videos, link them into media/, and record them as "parts" in plan.json.
    pj = ws / "course/plan.json"
    plan = json.loads(pj.read_text())
    # Part lists of the real course plan, used only to report how many lectures end up identical.
    real = {l["id"]: l.get("parts") or [] for w in load_plan()["weeks"] for l in w["lectures"]}
    done, missing, same = [], [], 0
    for w in plan["weeks"]:
        for lec in w["lectures"]:
            lec.pop("parts", None)
            # Lecture ids look like "8b": the week number then the letter.
            wk, letter = int(lec["id"][:-1]), lec["id"][-1]
            folder = find_video_folder(wk, letter)
            vids = []
            if folder:
                for f in folder.glob("*.mp4"):
                    # The part order comes from the number at the end of the file name (part-2 before part-10).
                    m = re.search(r"(\d+)\.mp4$", f.name)
                    if m:
                        vids.append((int(m.group(1)), f))
            vids.sort()
            if not vids:
                missing.append(lec["id"])
                continue
            parts = []
            for i, (_, f) in enumerate(vids, 1):
                # Names are zero padded so they sort correctly.
                rel = f"week-{wk:02d}/week-{wk:02d}-{letter}-part-{i}.mp4"
                dst = ws / "media" / rel
                dst.parent.mkdir(parents=True, exist_ok=True)
                # Replace any old link with a fresh symlink to the real video (the video is never copied).
                if dst.exists() or dst.is_symlink():
                    dst.unlink()
                dst.symlink_to(f)
                secs = mp4_seconds(f)
                parts.append({"file": rel, "title": f"Part {i}", "seconds": secs})
            lec["parts"] = parts
            done.append(lec["id"])
            rp = real.get(lec["id"], [])
            # Count the lecture as matching when the part count and every length agree within one second.
            if len(rp) == len(parts) and all(abs(a["seconds"] - b["seconds"]) <= 1 for a, b in zip(rp, parts)):
                same += 1
    # Rewrite plan.json keeping its original indent width (found from the first indented key).
    text = pj.read_text()
    m = re.search(r"\n( +)\"", text)
    pj.write_text(json.dumps(plan, indent=len(m.group(1)) if m else 2, ensure_ascii=False) + "\n")
    return {"lectures_with_videos_linked": done, "lectures_without_a_video_folder": missing,
            "matching_the_real_course_plan": same, "parts_linked": sum(len(l.get("parts", [])) for w in plan["weeks"] for l in w["lectures"])}


def build_assembled(jobs: list[str], videos: bool = True) -> tuple[Path, dict | None]:
    """Fresh separate copy of the course with the given jobs' agent files (and the saved videos) applied."""
    ws = workspace.prepare("_assembled")
    link_media(ws)                                          # media/ with symlinks to the real files (nothing is copied or changed)
    example = config.SOURCE_REPO / ".env.example"          # the blank template; the course tests check it holds no key
    if example.is_file():
        shutil.copy2(example, ws / ".env.example")
    for job in jobs:
        # Each job's saved files live in swarm/out/<kind>-<id>/ with the same layout as the repo, so copying overlays them.
        src_root = OUT / job.replace(":", "-")
        for f in src_root.rglob("*"):
            if f.is_file():
                dst = ws / f.relative_to(src_root)
                dst.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(f, dst)
    return ws, (integrate_videos(ws) if videos else None)


def site_steps(ws: Path, links: bool = True) -> list[dict]:
    """Run the course's own build and test steps in the assembled copy; return one row per step with pass/fail and its last output line.

    A failing build step stops the sequence; a failing pytest does not, so the remaining steps still report.
    """
    py = str(config.SOURCE_PY)
    steps = [("build_pages", [py, "scripts/site/build_pages.py"]), ("build_quizzes", [py, "scripts/site/build_quizzes.py"]),
             ("pytest", [py, "-m", "pytest", "tests", "-q"])] + ([("check_links", [py, "scripts/site/check_links.py"])] if links else [])
    rows = []
    for name, argv in steps:
        code, out = run_in(ws, *argv)
        rows.append({"step": name, "passed": code == 0, "tail": out.strip().splitlines()[-1] if out.strip() else ""})
        if code != 0 and name != "pytest":
            break
    return rows


def cmd_assemble(args) -> int:
    """Apply the agents' files plus the saved videos to a separate copy of the course, build it and run the course tests.
    A job's files are accepted only if the whole course test suite still passes with them (gate); rejected jobs keep the original file."""
    st = load_state()
    # Gate: a job is only accepted if the build and tests pass with its files added to the already accepted ones.
    candidates = [j for j, v in st["jobs"].items() if v.get("status") == "pass" and (OUT / j.replace(":", "-")).is_dir()]
    accepted, rejected = [], {}
    for job in candidates:
        ws, _ = build_assembled(accepted + [job], videos=True)
        rows = site_steps(ws, links=False)
        if all(r["passed"] for r in rows):
            accepted.append(job)
            print(f"ACCEPT {job}: build and all course tests pass with its files")
        else:
            bad = next(r for r in rows if not r["passed"])
            rejected[job] = f"{bad['step']} failed: {bad['tail'][:160]}"
            print(f"REJECT {job}: {rejected[job]}")
    # Final assembly with only the accepted jobs, then the full set of steps including the link check.
    ws, video_report = build_assembled(accepted, videos=True)
    print(f"Video integrator: linked {video_report['parts_linked']} video parts for {len(video_report['lectures_with_videos_linked'])} lectures; "
          f"{video_report['matching_the_real_course_plan']} match your real course plan; no folder for: {', '.join(video_report['lectures_without_a_video_folder']) or 'none'}")
    rows = site_steps(ws)
    for r in rows:
        print(("PASS " if r["passed"] else "FAIL ") + r["step"] + ": " + r["tail"][:150])
    all_jobs = list(st["jobs"])
    rep = {"videos": video_report, "accepted_agent_jobs": accepted, "rejected_agent_jobs": rejected,
           "kept_original_course_file": [j for j in all_jobs if j not in accepted], "steps": rows, "site_folder": str(ws / "docs")}
    (SWARM / "assembled_report.json").write_text(json.dumps(rep, indent=2))
    print(f"Agent jobs accepted: {len(accepted)}; rejected: {len(rejected)}; jobs keeping the original course file: {len(all_jobs) - len(accepted)}")
    print(f"Assembled site (separate from your real course): {ws / 'docs'}")
    return 0 if all(r["passed"] for r in rows) else 1


def main() -> int:
    """Command-line entry point: choose a sub-command (plan, run, status, assemble) and its options."""
    # The module docstring doubles as the --help text.
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["plan", "run", "status", "assemble"])
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--only", default=None, help="comma list such as lecture:8b,bank:4,exam:midterm")
    ap.add_argument("--max-jobs", type=int, default=None)
    ap.add_argument("--max-tokens", type=int, default=None, help="stop launching new jobs after this many total tokens")
    ap.add_argument("--retries", type=int, default=1)
    ap.add_argument("--model", default=None)
    ap.add_argument("--engine", choices=["crewai", "claude"], default="crewai", help="claude = Claude Code on your subscription (no API credits)")
    ap.add_argument("--timeout-min", type=int, default=None, help="kill a job that runs longer than this")
    a = ap.parse_args()
    # Dispatch to the chosen sub-command function.
    return {"plan": cmd_plan, "run": cmd_run, "status": cmd_status, "assemble": cmd_assemble}[a.cmd](a)


if __name__ == "__main__":
    sys.exit(main())
