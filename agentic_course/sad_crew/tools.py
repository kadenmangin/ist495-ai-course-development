"""CrewAI tools bound to one workspace. Every path is relative to the workspace root."""
from pathlib import Path

from crewai.tools import tool

from . import checks, guards

# The most characters read_file returns; longer files are cut so one file cannot flood the author's context window.
MAX_READ = 60_000


def make_tools(ws: Path, patterns: list[str], written: list[str]):
    """Create the four tools the AI author (and, minus write_file, the reviewer) may use, all locked to one scratch copy.

    ws is the scratch copy, patterns the files this job may write, and written a list that write_file appends to so the
    runner knows afterwards what the agent produced. Returns (list_files, read_file, write_file, run_check).
    """
    # Each function below is offered to the AI as a tool. Its docstring is what the model reads as the tool's description,
    # so those docstrings are written for the model and must not be edited casually.
    @tool("list_files")
    def list_files(path: str = ".") -> str:
        """List files and folders in a directory of the repo copy. path is relative to the repo root."""
        # guards.check_read refuses paths outside the copy and anything secret (.env, .git).
        try:
            p = guards.check_read(ws, path)
        except guards.PolicyError as e:
            return f"DENIED: {e}"
        if not p.is_dir():
            return "Not a directory."
        # Folders get a trailing "/" and secret-looking names are hidden; at most 300 entries are returned.
        names = sorted(f"{c.name}/" if c.is_dir() else c.name for c in p.iterdir()
                       if not c.name.startswith((".env", ".git")))
        return "\n".join(names[:300]) or "(empty)"

    @tool("read_file")
    def read_file(path: str) -> str:
        """Read a text file from the repo copy. path is relative to the repo root. Long files are truncated."""
        try:
            p = guards.check_read(ws, path)
        except guards.PolicyError as e:
            return f"DENIED: {e}"
        if not p.is_file():
            return "No such file."
        text = p.read_text(encoding="utf-8", errors="replace")
        # Very long files are cut off with a note saying how long the whole file was.
        if len(text) > MAX_READ:
            return text[:MAX_READ] + f"\n[truncated: {len(text)} characters in total]"
        return text

    @tool("write_file")
    def write_file(path: str, content: str) -> str:
        """Create or replace a file. Only the files named in the task's 'Files you write' list are allowed."""
        # guards.check_write enforces the job's write list, the forbidden words and the key scan.
        try:
            p = guards.check_write(ws, path, content, patterns)
        except guards.PolicyError as e:
            return f"DENIED: {e}"
        # Create missing folders, then write the file as UTF-8 text.
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, encoding="utf-8")
        # Remember every file written (relative path); the verifier and the report use this list.
        rel = p.relative_to(ws.resolve()).as_posix()
        if rel not in written:
            written.append(rel)
        return f"Wrote {rel} ({len(content)} characters)."

    @tool("run_check")
    def run_check(check: str, arg: str = "") -> str:
        """Run one of the course's own checks in the repo copy. check is one of: %s. arg is a lecture id like 8b, a widget name, or a bank name."""
        # Only the allowlisted checks in checks.py can run; the author cannot run arbitrary commands.
        code, out = checks.run(ws, check, arg)
        return f"exit code {code}\n{out}"

    # The tool description contains a %s placeholder; fill it with the real list of check names now that they are known.
    run_check.description = run_check.description % ", ".join(checks.CHECK_NAMES)
    return list_files, read_file, write_file, run_check
