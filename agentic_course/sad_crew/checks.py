"""Fixed allowlist of the course's own checks, run inside the workspace with no API key in the environment."""
import os
import re
import shutil
import subprocess
from pathlib import Path

from . import config

# Strict patterns for the one argument each check accepts. Anything that does not match is refused, so the AI cannot
# smuggle extra shell text into a command.
# A lecture id: one or two digits then a or b (for example "8b" or "12a").
LID = re.compile(r"^\d{1,2}[ab]$")
# A widget (interactive lesson element) name: lower case letters, digits and hyphens, at most 60 characters.
WIDGET = re.compile(r"^[a-z0-9-]{1,60}$")
# A quiz bank name: "week-04" style, or "midterm", or "final".
BANK = re.compile(r"^(week-\d{2}|midterm|final)$")


def _argv(check: str, arg: str, ws: Path):
    """Turn a check name and its argument into the exact command line to run, or None if the pair is not allowed.

    Only the fixed list below can ever run, and the argument must match its strict pattern.
    """
    py = str(config.SOURCE_PY)
    if check == "lecture_check" and LID.match(arg):
        return [py, "scripts/site/lecture_check.py", arg]
    if check == "script_tools" and LID.match(arg):
        return [py, "scripts/site/script_tools.py", arg]
    if check == "originality" and LID.match(arg):
        return [py, "scripts/site/check_originality.py", arg]
    if check == "originality_all" and not arg:
        return [py, "scripts/site/check_originality.py"]
    if check == "widget_smoke" and WIDGET.match(arg):
        return [shutil.which("node") or "node", "scripts/dev/widget_smoke.js", arg]
    if check == "bank" and BANK.match(arg):
        return [py, "scripts/site/bank.py", arg]
    # Unknown check name or bad argument.
    return None


# The names the author may use with the run_check tool (also shown to the model in the tool description).
CHECK_NAMES = ("lecture_check", "script_tools", "originality", "originality_all", "widget_smoke", "bank")


def run(ws: Path, check: str, arg: str = "") -> tuple[int, str]:
    """Run one allowed check inside the scratch copy and return (exit code, output).

    A bad check name or argument returns exit code 2 without running anything. The output is trimmed to the last 6000 characters.
    """
    argv = _argv(check, arg.strip(), ws)
    if argv is None:
        return 2, f"Unknown check or bad argument. Checks: {', '.join(CHECK_NAMES)}"
    # Pass only PATH, HOME and LANG to the command. The API key is deliberately left out so a check can never use or print it.
    env = {"PATH": os.environ.get("PATH", ""), "HOME": os.environ.get("HOME", ""), "LANG": "en_US.UTF-8"}
    try:
        # 300 seconds is the longest any single check may run.
        p = subprocess.run(argv, cwd=ws, env=env, capture_output=True, text=True, timeout=300)
    except subprocess.TimeoutExpired:
        return 124, "check timed out after 300 s"
    # Keep only the tail of the output (where the failures are) so it fits in the author's context.
    out = (p.stdout + p.stderr)[-6000:]
    return p.returncode, out or "(no output)"


def done_checks(job: str, ident: str, widget: str | None) -> list[tuple[str, str]]:
    """The 'Done means' checks the verifier runs itself, whatever the agents claim."""
    if job == "lecture":
        c = [("lecture_check", ident), ("script_tools", ident), ("originality", ident)]
        if widget:
            c.append(("widget_smoke", widget))
        return c
    # Banks and exams are checked by name (week-04, midterm, final); the whole-course originality check also runs for them.
    name = f"week-{int(ident):02d}" if job == "bank" else ident
    return [("bank", name), ("originality_all", "")]
