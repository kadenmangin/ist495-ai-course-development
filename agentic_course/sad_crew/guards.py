"""Write policy: the crew may only write the files its brief names, inside the workspace."""
import fnmatch
import re
from pathlib import Path

# Text that looks like a leaked API key (an "sk-ant-..." token or an ANTHROPIC_API_KEY=... line). Content matching it is never written.
KEY_RE = re.compile(r"sk-ant-[A-Za-z0-9_-]{10,}|ANTHROPIC_API_KEY\s*=\s*\S+")
# Any path containing one of these words is off limits for writing (the project schedule chart, secrets, git internals).
FORBIDDEN_WORDS = ("gantt", ".env", ".git/")
# Files or folders the author may not even read: secrets (.env, .env.local ...) and git history.
READ_DENY = (".env", ".git")


class PolicyError(Exception):
    """Raised when the AI author asks for something the write or read rules forbid. The message is shown back to the author."""
    pass


def allowed_writes(job: str, ident: str, brief: str) -> list[str]:
    """Patterns (relative to repo root) the author may write for this job."""
    if job == "lecture":
        # The brief has a "## Files you write" section; take its text up to the next "## " heading (or the end).
        # re.S lets "." match newlines so the whole section is captured.
        m = re.search(r"## Files you write.*?\n(.*?)(?:\n## |\Z)", brief, re.S)
        # File names in that section are written in backticks; collect them.
        pats = re.findall(r"`([^`]+)`", m.group(1)) if m else []
        # Keep only real paths (they contain "/"), so other backticked words in the prose are ignored.
        pats = [p for p in pats if "/" in p]
        # Lecture ids look like "8b": week number then the letter a or b.
        n = re.match(r"(\d+)([ab])$", ident)
        # a bare directory entry means "this lecture's generator scripts", never the whole folder
        pats = [f"{p}w{int(n.group(1)):02d}{n.group(2)}*" if p.endswith("/") and n else p for p in pats]
        if not pats:
            raise PolicyError("brief has no 'Files you write' section; refusing to guess")
        return pats
    if job == "bank":
        # Quiz banks are named week-04.json (zero padded).
        return [f"course/quizbank/week-{int(ident):02d}.json"]
    if job == "exam":
        if ident not in ("midterm", "final"):
            raise PolicyError("exam must be midterm or final")
        return [f"course/quizbank/{ident}.json"]
    raise PolicyError(f"unknown job {job}")


def resolve(ws: Path, rel: str) -> Path:
    """Resolve rel inside ws or raise. Blocks absolute paths, .., symlink escapes."""
    # Reject empty, absolute (/...), home (~...) and null-byte paths before touching the file system.
    if not rel or rel.startswith(("/", "~")) or "\x00" in rel:
        raise PolicyError("path must be relative to the repo root")
    # resolve() follows symlinks and removes "..", so the check below sees the real final location.
    p = (ws / rel).resolve()
    # The resolved path must still lie under the workspace root, otherwise it escaped (through "..", or a symlink).
    try:
        p.relative_to(ws.resolve())
    except ValueError:
        raise PolicyError("path escapes the workspace")
    return p


def check_read(ws: Path, rel: str) -> Path:
    """Return the safe path of a file the author wants to read, or raise PolicyError if it is outside the copy or secret."""
    p = resolve(ws, rel)
    parts = p.relative_to(ws.resolve()).parts
    # Deny any path part that is exactly ".env" or ".git", or starts with ".env." / ".git." (for example .env.local).
    if any(part == d or part.startswith(d + ".") for part in parts for d in READ_DENY):
        raise PolicyError("that path is not readable")
    return p


def check_write(ws: Path, rel: str, content: str, patterns: list[str]) -> Path:
    """Return the safe path for a file the author wants to write, or raise PolicyError.

    The path must stay inside the workspace, avoid the forbidden words, match one of the allowed write patterns, and its
    content must not look like an API key.
    """
    p = resolve(ws, rel)
    norm = p.relative_to(ws.resolve()).as_posix()
    # Compare in lower case with forward slashes so the rules behave the same on every system.
    low = norm.lower()
    if any(w in low for w in FORBIDDEN_WORDS):
        raise PolicyError("that path is off limits")
    # fnmatch lets a pattern such as course/lectures/diagrams/w08b-*.svg allow a family of files.
    if not any(fnmatch.fnmatch(norm, pat) for pat in patterns):
        raise PolicyError(f"not in this task's write list. Allowed: {', '.join(patterns)}")
    # Never let a secret end up in a file.
    if KEY_RE.search(content):
        raise PolicyError("content looks like it contains an API key; refusing to write it")
    return p


def missing_outputs(ws: Path, patterns: list[str]) -> list[str]:
    """Required outputs that do not exist. Generator-script entries (…/src/…) are optional."""
        # Entries under .../src/ (generator scripts) are optional, so they are not required to exist.
    out = []
    for pat in patterns:
        if "/src/" in pat:
            continue
        # A pattern with "*" is satisfied by any one existing file that matches it.
        if "*" in pat:
            if not any(f.is_file() for f in ws.glob(pat)):
                out.append(pat)
        elif not (ws / pat).is_file():
            out.append(pat)
    return out
