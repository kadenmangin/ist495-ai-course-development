#!/usr/bin/env python3
"""Same job as run.py, but the author is Claude Code (`claude -p`) on your subscription login: no API key, no API credits.

  python cc_run.py lecture 1a            run one job
  python cc_run.py bank 4 | exam midterm

It reuses run.py's scratch workspace, brief, write list and verifier. Claude Code is confined to the workspace:
file tools work only inside it (the cwd), Bash is limited to the course's own check scripts, and ANTHROPIC_API_KEY
is removed from its environment so it cannot bill the API. After the run, plain code verifies that nothing outside the
write list changed and that the course checks pass. report.json has the same shape run.py writes, so swarm.py can use it.

Words used here: a "job" is one lecture, quiz bank or exam to write ("lecture 1a", "bank 4", "exam midterm"). The "author agent"
is a Claude Code session (started with `claude -p`) that writes the job's files. The "scratch workspace" is a throw-away copy of
the course repo that the author works in; it is the only place it can write. The "verifier" is the plain-code step at the end
of main() that checks the result without trusting the author: required files exist, nothing outside the write list changed,
no key-like text, and the course's own checks pass. Options: --prep-only (write the prompt, call no model), --verify-only
(skip authoring, only verify the existing scratch copy), --model, --max-turns, --timeout-min.
"""
import argparse
import fnmatch
import json
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

# Shared pieces: checks (the allowed course checks), guards (write rules), workspace (scratch copy builder).
from sad_crew import checks, config, guards, workspace
# run.py's get_brief asks the course for the job's instructions; source_fingerprint proves the real repo was not changed.
from run import get_brief, source_fingerprint, widget_name

# Which Claude model the author uses (an alias such as "sonnet"); the SAD_CC_MODEL environment variable can change it.
MODEL = os.environ.get("SAD_CC_MODEL", "sonnet")
# Safety rules given to the author in its prompt. The real enforcement is in code (see changed_outside and the permission list in main).
RULES = ("Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. Never copy text "
         "from reference/. Never touch the project schedule or Gantt chart. Never put an API key, password or token in any file. "
         "Write only the files named under 'Files you write'. Never read .env or .git. Report outcomes faithfully: if a check "
         "fails, say so with the output; never claim a check passed unless you ran it.")


# files the course's own script_tools.py derives from the script; they are not written by the agent
# Patterns (fnmatch style) for those derived files; the course's own script writes them and they are allowed to appear in the copy.
DERIVED = ("course/lectures/scripts/week-*-scenes.json", "course/lectures/scripts/week-*-narration.txt", "media/week-*/week-*.vtt", "course/lectures/scripts/*script.part*.md")


def changed_outside(ws: Path, patterns: list[str]) -> list[str]:
    """List every file in the scratch copy that differs from the real course but is not on the job's write list.

    An empty list means the author stayed inside its allowed files. patterns is the job's write list. Files that the course's
    own tools create (DERIVED), the instructor's lecture pack, and lecture pages copied in from earlier jobs are accepted.
    Returns relative paths of the offending files.
    """
    # The course's own tools may derive extra files from the author's script; allow those too.
    patterns = list(patterns) + list(DERIVED)
    # bad collects offending files.
    bad = []
    # Walk every real file in the copy, skipping symlinks and tool caches.
    for f in ws.rglob("*"):
        if not f.is_file() or f.is_symlink() or "node_modules" in f.parts or "__pycache__" in f.parts or ".pytest_cache" in f.parts:
            continue
        rel = f.relative_to(ws).as_posix()
        # Compare against the real course file; an identical file was not changed by the author.
        src = config.SOURCE_REPO / rel
        same = src.is_file() and src.read_bytes() == f.read_bytes()
        if not same and rel.startswith("reference/packs/"):
            same = True                      # the instructor's lecture pack, copied in at prep
        # Banks and exams run against lecture pages written by earlier jobs; those pages are expected to differ from the original.
        if not same and rel.startswith("course/lectures/week-") and rel.endswith(".md"):
            for d in (config.CREW_ROOT / "swarm" / "out").glob("lecture-*"):   # new lectures applied to a bank or exam copy, unchanged
                o = d / rel
                if o.is_file() and o.read_bytes() == f.read_bytes():
                    same = True
                    break
        # Anything that changed and does not match the write list is a violation.
        if not same and not any(fnmatch.fnmatch(rel, p) for p in patterns):
            bad.append(rel)
    return bad


# Folder holding the instructor-supplied lecture packs (WeekNNX_Pack/Part1.. with scripts, slide images, fact sheets).
PACK_ROOT = Path(os.environ.get("SAD_PACK_ROOT", config.CREW_ROOT / "inputs" / "lecture_packs_unzipped"))


def add_pack(ws: Path, ident: str) -> str:
    """If the instructor supplied a lecture pack (Desktop/Week02B_Pack: per-part scripts, slide images, fact sheets), copy it into
    the scratch copy under reference/packs/ and return a brief section that points the author at it. Plain code, no model."""
    m = re.match(r"(\d+)([ab])$", ident)
    if not m:
        return ""
    # Pack folders are named like Week02B_Pack: two-digit week number, upper-case letter.
    src = PACK_ROOT / f"Week{int(m.group(1)):02d}{m.group(2).upper()}_Pack"
    if not src.is_dir():
        return ""
    dst = ws / "reference" / "packs" / src.name
    if dst.exists():
        shutil.rmtree(dst)
    shutil.copytree(src, dst, ignore=shutil.ignore_patterns(".DS_Store"))
    parts = sorted(p.name for p in dst.iterdir() if p.is_dir())
    return (f"\n## Lecture pack (instructor-supplied, this lecture's video was made from it)\n"
            f"Folder: `{dst}` with parts {', '.join(parts)}. Each part has a `1_Script_PartN.txt` (the spoken script), numbered slide "
            f"images (`*.png`, look at them) and a fact sheet PDF. Your lecture page and narration script must cover the same topics in "
            f"the same order as the pack's parts, so the six lecture-video parts line up with your six main sections. Rewrite everything in "
            f"your own words; never copy sentences from the pack scripts.\n")


def apply_lectures(ws: Path) -> int:
    """For banks and exams: put the NEW lecture pages the agents already wrote into the scratch copy, so the quiz items link to anchors
    that exist in the rewritten lectures (not the original ones)."""
    n = 0
    # Look at every lecture job's saved output (swarm/out/lecture-*).
    for d in sorted((config.CREW_ROOT / "swarm" / "out").glob("lecture-*")):
        for f in (d / "course" / "lectures").glob("*.md") if (d / "course" / "lectures").is_dir() else []:
            shutil.copy2(f, ws / "course" / "lectures" / f.name)
            n += 1
    return n


def main():
    """Command-line entry point: prepare the scratch copy, let Claude Code author the files, then run the verifier and write report.json."""
    # Options as described in the module docstring.
    ap = argparse.ArgumentParser()
    ap.add_argument("job", choices=["lecture", "bank", "exam"])
    ap.add_argument("ident")
    ap.add_argument("--model", default=MODEL)
    ap.add_argument("--max-turns", type=int, default=80)
    ap.add_argument("--timeout-min", type=int, default=40)
    ap.add_argument("--prep-only", action="store_true", help="prepare the scratch copy and write the prompt file; call no model")
    ap.add_argument("--verify-only", action="store_true", help="skip authoring; run the verifier on the existing scratch copy")
    a = ap.parse_args()

    # slug is the folder/log name for the job, for example "lecture-1a".
    slug = f"{a.job}-{a.ident}"
    # Fingerprint of the real repo now, compared at the end to prove nothing outside the scratch copy changed.
    before = source_fingerprint()
    # Fresh scratch copy (or, with --verify-only, the existing one).
    ws = workspace.prepare(slug) if not a.verify_only else (config.WORKSPACES / slug)
    # Quizzes and exams link to lecture anchors, so give them the new lecture pages the agents already wrote.
    if a.job in ("bank", "exam") and not a.verify_only:
        apply_lectures(ws)
    # The brief: the written instructions for this job, produced by the course's own script.
    brief = get_brief(a.job, a.ident, ws)
    # Lectures may also come with an instructor-supplied pack of scripts and slides.
    if a.job == "lecture" and not a.verify_only:
        brief += add_pack(ws, a.ident)
    # The write list: the only files the author may create. Anything else is flagged by the verifier.
    patterns = guards.allowed_writes(a.job, a.ident, brief)
    # Name of the interactive widget the brief asks for, if any (lectures only).
    widget = widget_name(brief) if a.job == "lecture" else None
    for pat in ([] if a.verify_only else patterns):         # regenerate from scratch, inside the copy only
        for t in sorted(ws.glob(pat)):
            if t.is_file() and not t.is_symlink() and guards.resolve(ws, t.relative_to(ws).as_posix()) == t.resolve():
                t.unlink()
    # Exact check commands the author should run itself, listed in its prompt (the verifier runs them again afterwards).
    cmds = "\n".join(f"  {config.SOURCE_PY} " + {"lecture_check": "scripts/site/lecture_check.py", "script_tools": "scripts/site/script_tools.py",
                     "originality": "scripts/site/check_originality.py", "bank": "scripts/site/bank.py", "originality_all": "scripts/site/check_originality.py",
                     "widget_smoke": "(node) scripts/dev/widget_smoke.js"}[c] + (f" {x}" if x else "") for c, x in checks.done_checks(a.job, a.ident, widget))
    # The full instruction text sent to Claude Code: the hard rules, the job description and the brief.
    prompt = (f"{RULES}\n\nYou are the author of this job. Your working directory is a scratch copy of the course repo. Read what the brief "
              f"tells you to read (and course/AUTHORING.md), write the files, then run the checks and fix what they report until they pass.\n"
              f"Run checks with these exact commands from the repo root:\n{cmds}\n\n=== BRIEF ===\n{brief}")

    # --prep-only is used by the Claude Code subagent pipeline: save the prompt to swarm/prompts/ and mark the job "running" on the board.
    if a.prep_only:
        pf = config.CREW_ROOT / "swarm" / "prompts" / f"{slug}.md"
        pf.parent.mkdir(parents=True, exist_ok=True)
        pf.write_text(prompt)
        import swarm
        st = swarm.load_state()
        st["jobs"].setdefault(f"{a.job}:{a.ident}", {}).update(status="running", started=time.time(), note="Claude Code agent authoring", engine="claude-code")
        swarm.save_state(st)
        swarm.log_event(f"{a.job}:{a.ident}", "prepared", "scratch copy and brief ready; agent starting")
        print(f"workspace: {ws}\nprompt: {pf}\nwrites: {', '.join(patterns)}")
        return
    venv_bin = str(config.SOURCE_PY.parent)
    # Environment for the author process: the API keys are removed, so it can only use the subscription login and cannot spend API credits.
    env = {k: v for k, v in os.environ.items() if k not in ("ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN")}
    # PATH starts with the course Python's folder so bare `python3` in the course's tests finds the right one.
    env["PATH"] = f"{venv_bin}:{env['PATH']}"
    # Tools Claude Code may use without asking: file tools (confined to the working folder) and only the course's own check scripts via Bash.
    allow = ["Read", "Write", "Edit", "Glob", "Grep", f"Bash({config.SOURCE_PY} scripts/site/*)", "Bash(python3 scripts/site/*)",
             "Bash(node scripts/dev/widget_smoke.js *)"]
    # "-p" is non-interactive mode; acceptEdits lets it write files without prompts; web tools and sub-agents are blocked.
    argv = ["claude", "-p", prompt, "--model", a.model, "--permission-mode", "acceptEdits", "--max-turns", str(a.max_turns),
            "--output-format", "json", "--allowedTools", *allow, "--disallowedTools", "WebFetch", "WebSearch", "Agent"]
    # Where this run's output, errors and report.json are stored.
    out_dir = config.RUNS / f"{slug}-{time.strftime('%Y%m%d-%H%M%S')}"
    out_dir.mkdir(parents=True)
    t0 = time.time()
    # In verify-only mode no model is called: argv = None sends control to the FileNotFoundError branch below (empty result).
    if a.verify_only:
        argv = None
    try:
        if argv is None:
            raise FileNotFoundError
        p = subprocess.run(argv, cwd=ws, env=env, capture_output=True, text=True, timeout=a.timeout_min * 60)
        raw, code = p.stdout, p.returncode
        (out_dir / "claude-stderr.txt").write_text(p.stderr)
    except subprocess.TimeoutExpired:
        # Out of time: no output, exit code 124 (the usual "timed out" code).
        raw, code = "", 124
    except FileNotFoundError:
        # The claude command is missing (or verify-only was requested): treat as an empty result and carry on to verification.
        raw, code = "{}", 0
    (out_dir / "claude-output.json").write_text(raw)
    # Read the tool's JSON answer: the final text and the token usage (sum of all four counters).
    result_text, tokens = "", None
    try:
        j = json.loads(raw)
        result_text = j.get("result", "") or ""
        u = j.get("usage", {}) or {}
        tokens = (u.get("input_tokens", 0) or 0) + (u.get("output_tokens", 0) or 0) + (u.get("cache_creation_input_tokens", 0) or 0) + (u.get("cache_read_input_tokens", 0) or 0)
        if j.get("is_error"):
            print("claude reported an error:", result_text[:500])
    except Exception:
        print("could not parse claude output:", raw[:300])
    # If the output mentions a usage limit or a login problem, print a marker that swarm.py reads as "stop, no credit".
    low = (raw + result_text).lower()
    if any(m in low for m in ("usage limit", "rate limit", "limit reached", "not logged in", "please run /login")):
        print("USAGE_LIMIT_OR_LOGIN: " + result_text[:300])

    # THE VERIFIER: plain code decides the result, not the author's own claim.
    print("\n=== Verifier (plain code, not the agent) ===")
    rows = []
    # 1. Every file the brief requires exists.
    gone = guards.missing_outputs(ws, patterns)
    rows.append({"check": "required files exist", "passed": not gone, "output": ("missing: " + ", ".join(gone)) if gone else "all present"})
    # 2. No file outside the write list changed.
    stray = changed_outside(ws, patterns)
    rows.append({"check": "nothing written outside the write list", "passed": not stray, "output": ", ".join(stray) or "ok"})
    # 3. The files that were written contain nothing that looks like an API key.
    written = [f.relative_to(ws).as_posix() for pat in patterns for f in ws.glob(pat) if f.is_file()]
    leaked = [w for w in written if guards.KEY_RE.search((ws / w).read_text(errors="ignore"))]
    rows.append({"check": "no key-like text in written files", "passed": not leaked, "output": ", ".join(leaked) or "ok"})
    # 4. The course's own checks pass (run again here, whatever the author said).
    for name, arg in checks.done_checks(a.job, a.ident, widget):
        c, o = checks.run(ws, name, arg)
        rows.append({"check": f"{name} {arg}".strip(), "passed": c == 0, "output": o[-1500:]})
    for r in rows:
        print(("PASS " if r["passed"] else "FAIL ") + r["check"])
    # 5. The real course repo is unchanged.
    unchanged = source_fingerprint() == before
    print(f"\nFiles written: {', '.join(written) or 'none'}\nReal repo unchanged: {unchanged}\nSeconds: {time.time()-t0:.0f}  Tokens: {tokens}")
    # report.json has the same shape run.py writes, so swarm.py can read results from either engine.
    (out_dir / "report.json").write_text(json.dumps({"job": slug, "engine": "claude-code", "written": written, "checks": rows,
        "source_unchanged": unchanged, "passed": all(r["passed"] for r in rows) and unchanged, "total_tokens": tokens,
        "reviewer": result_text[:4000]}, indent=2))
    sys.exit(0 if all(r["passed"] for r in rows) and unchanged else 1)


if __name__ == "__main__":
    main()
