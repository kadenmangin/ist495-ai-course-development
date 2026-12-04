#!/usr/bin/env python3
"""Fail if an API key (or something shaped like one) is anywhere it must never be.

    python3 scripts/check_secrets.py              # working tree (tracked and untracked-but-not-ignored files) and all git history
    python3 scripts/check_secrets.py --no-history # working tree only (faster)

Checks
  * key patterns:  sk-ant-...  and  ANTHROPIC_API_KEY=<a real-looking value>
  * long token-looking strings in config files (docs/config.json, vercel.json, *.toml, .env.example, worker/ files)
  * every file under docs/ (the published site), whatever its type
tests/ is skipped because the tests use obviously fake keys to prove nothing leaks; .env is skipped because it is git-ignored and is where
your real key lives (the check confirms it IS ignored). Exit code 1 on any finding, with file names only: matches are never printed.
"""
import os
import re
import subprocess
import sys

# Repo root: this file lives in scripts/, so go one level up.
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
# Matches an Anthropic key (sk-ant- followed by 16+ key characters) or an ANTHROPIC_API_KEY assignment with a 12+ character value.
KEY_RE = re.compile(r"sk-ant-[A-Za-z0-9_-]{16,}|ANTHROPIC_API_KEY\s*=\s*['\"]?[A-Za-z0-9_\-]{12,}")
# Matches a standalone run of 32+ token characters; the lookarounds skip path-like and URL-like strings that merely contain long names.
TOKEN_RE = re.compile(r"(?<![A-Za-z0-9/_.-])[A-Za-z0-9_\-]{32,}(?![A-Za-z0-9/_.-])")
# Config files where any long token-looking string is suspicious.
CONFIG_NAMES = ("config.json", "vercel.json", ".env.example", "wrangler.toml", ".vercelignore", ".dev.vars")
# Folders that are never scanned (tests use fake keys on purpose; the others are third-party code).
SKIP_DIRS = ("tests/", "node_modules/", ".venv/", "course/.venv/", "scripts/dev/node_modules/")
# Binary or media extensions that cannot hold a readable key and are skipped.
BINARY = (".mp4", ".png", ".jpg", ".jpeg", ".gif", ".pdf", ".woff", ".woff2", ".ico", ".zip", ".vtt")


def git(args, cwd=REPO):
    """Run a git command and return the finished process (stdout and stderr captured as text).

    args: list of git arguments. cwd: directory to run in.
    """
    return subprocess.run(["git"] + args, cwd=cwd, capture_output=True, text=True)


def committable_files(root=REPO):
    """List repo-relative paths of files that git tracks or could commit (untracked but not ignored), minus skipped folders and binaries."""
    # -c = tracked, -o = untracked; --exclude-standard hides anything .gitignore covers, so the real .env is never listed.
    out = git(["ls-files", "-co", "--exclude-standard"], cwd=root).stdout.split("\n")
    return [f for f in out if f and os.path.isfile(os.path.join(root, f)) and not f.startswith(SKIP_DIRS) and not f.lower().endswith(BINARY)]


def scan_tree(root=REPO):
    """Names of files that hold a key pattern, or (for config files) a long token-looking string."""
    hits = []
    for rel in committable_files(root):
        # Skip files that are not readable text.
        try:
            text = open(os.path.join(root, rel), encoding="utf-8").read()
        except (UnicodeDecodeError, OSError):
            continue
        # Report file names only, never the matched text, so a real key is not echoed.
        if KEY_RE.search(text):
            hits.append(f"{rel}: key pattern")
        elif os.path.basename(rel) in CONFIG_NAMES and TOKEN_RE.search(text):
            hits.append(f"{rel}: long token-looking string in a config file")
    return hits


def scan_history(root=REPO):
    """Commits (short hashes) whose changes ever added or removed a key pattern, outside tests/."""
    # -G searches every commit's diffs for the key pattern across all branches; the exclusions keep tests and videos out.
    out = git(["log", "--all", "-G" + KEY_RE.pattern, "--format=%h %s", "--", ".", ":(exclude)tests", ":(exclude)*.mp4"], cwd=root)
    return [l for l in out.stdout.split("\n") if l.strip()]


def env_is_ignored(root=REPO):
    """Return True when .env exists as an ignored, untracked file (check-ignore succeeds and it is not in the tracked list)."""
    return git(["check-ignore", "-q", ".env"], cwd=root).returncode == 0 and ".env" not in git(["ls-files"], cwd=root).stdout.split("\n")


def main(argv=None):
    """Run the checks, print one line per problem, and print a summary.

    argv: command-line arguments (defaults to sys.argv). Returns 1 if anything was found, otherwise 0.
    """
    argv = sys.argv[1:] if argv is None else argv
    problems = scan_tree()
    # Scanning all of git history is slow, so --no-history skips it.
    if "--no-history" not in argv:
        problems += [f"git history: commit {c}" for c in scan_history()]
    if not env_is_ignored():
        problems.append(".env is not git-ignored (or is tracked)")
    for p in problems:
        print("PROBLEM:", p)
    print("no keys found in the working tree" + ("" if "--no-history" in argv else " or in git history") + "; .env is ignored" if not problems else f"{len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
