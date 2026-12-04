"""Tests for the safety rules in sad_crew: which files the AI author may write or read, which checks it may run, and that
the scratch workspace stays separate from the real course. Run with: pytest agentic_course/tests (no API key needed)."""
import sys
from pathlib import Path

import pytest

# Make the sad_crew package importable when pytest is started from any folder.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from sad_crew import checks, config, guards, workspace  # noqa: E402

# A sample brief with a "Files you write" section, like the ones the course produces for an author agent.
BRIEF = "## Files you write (and only these)\n- `course/lectures/week-08-b.md`\n- `course/lectures/diagrams/w08b-*.svg`\n- `docs/assets/widgets/x.js`\n\n## Quality bar\n"


@pytest.fixture
def ws(tmp_path):
    """A temporary stand-in for a scratch workspace, with an empty course/lectures folder."""
    (tmp_path / "course/lectures").mkdir(parents=True)
    return tmp_path


def test_patterns_from_brief():
    """The write list is read from the brief; a bare directory entry is narrowed to this lecture; bad input raises PolicyError."""
    # Backticked paths in the section become the write list; a bare "dir/" entry means only this lecture's generator files.
    assert guards.allowed_writes("lecture", "8b", BRIEF) == ["course/lectures/week-08-b.md", "course/lectures/diagrams/w08b-*.svg", "docs/assets/widgets/x.js"]
    b2 = BRIEF.replace("- `docs/", "- `course/lectures/diagrams/src/`\n- `docs/")
    assert "course/lectures/diagrams/src/w08b*" in guards.allowed_writes("lecture", "8b", b2)
    assert "course/lectures/diagrams/src/w12a*" in guards.allowed_writes("lecture", "12a", b2)
    assert guards.allowed_writes("bank", "4", "") == ["course/quizbank/week-04.json"]
    assert guards.allowed_writes("exam", "final", "") == ["course/quizbank/final.json"]
    # A brief without the section, or an unknown exam name, is refused rather than guessed.
    with pytest.raises(guards.PolicyError):
        guards.allowed_writes("lecture", "8b", "no section here")
    with pytest.raises(guards.PolicyError):
        guards.allowed_writes("exam", "other", "")


@pytest.mark.parametrize("rel", ["../x.md", "/etc/passwd", "~/x", "course/../../x"])
def test_escape_blocked(ws, rel):
    """Paths that try to leave the workspace (.., absolute, ~) are refused."""
    with pytest.raises(guards.PolicyError):
        guards.check_write(ws, rel, "x", ["*"])


def test_symlink_escape_blocked(ws, tmp_path_factory):
    """A symlink inside the workspace that points outside must not be followed."""
    outside = tmp_path_factory.mktemp("outside")
    (ws / "course/lectures/link").symlink_to(outside)
    with pytest.raises(guards.PolicyError):
        guards.check_write(ws, "course/lectures/link/x.md", "x", ["course/lectures/*"])


def test_write_list_enforced(ws):
    """Only files on the job's write list may be written."""
    pats = ["course/lectures/week-08-b.md"]
    assert guards.check_write(ws, "course/lectures/week-08-b.md", "ok", pats)
    for bad in ["course/plan.json", "course/lectures/week-08-a.md", "scripts/site/build_pages.py", "inbox/config.json"]:
        with pytest.raises(guards.PolicyError):
            guards.check_write(ws, bad, "ok", pats)


def test_gantt_and_secrets_blocked(ws):
    """The project schedule (gantt) path and anything that looks like an API key are refused."""
    with pytest.raises(guards.PolicyError):
        guards.check_write(ws, "course/lectures/gantt-chart.md", "ok", ["course/lectures/*"])
    with pytest.raises(guards.PolicyError):
        guards.check_write(ws, "course/lectures/a.md", "key sk-ant-api03-abcdefghijklmnop", ["course/lectures/*"])
    with pytest.raises(guards.PolicyError):
        guards.check_write(ws, "course/lectures/a.md", "ANTHROPIC_API_KEY=abc", ["course/lectures/*"])


def test_env_and_git_unreadable(ws):
    """.env and .git files cannot be read by the author."""
    (ws / ".env").write_text("x")
    for p in (".env", ".env.local", ".git/config"):
        with pytest.raises(guards.PolicyError):
            guards.check_read(ws, p)


def test_checks_allowlist(ws):
    """Only fixed checks with strictly formatted arguments can run; anything else returns exit code 2."""
    for check, arg in [("rm", "-rf"), ("lecture_check", "8b; rm -rf /"), ("widget_smoke", "../x"), ("bank", "../../x"), ("lecture_check", "")]:
        code, out = checks.run(ws, check, arg)
        assert code == 2 and "Unknown check" in out


def test_checks_env_has_no_key(monkeypatch, ws):
    """The environment passed to a check holds no API key (only PATH, HOME and LANG)."""
    monkeypatch.setenv("ANTHROPIC_API_KEY", "sk-ant-NOT-A-REAL-KEY-123456")
    seen = {}
    import subprocess

    # Replace subprocess.run with a fake that records the environment instead of running anything.
    def fake(argv, **kw):
        """Stand-in for subprocess.run: copy the environment it was given, then report success."""
        seen.update(kw["env"])
        return subprocess.CompletedProcess(argv, 0, "ok", "")
    monkeypatch.setattr(checks.subprocess, "run", fake)
    checks.run(ws, "bank", "week-04")
    assert "ANTHROPIC_API_KEY" not in seen and set(seen) <= {"PATH", "HOME", "LANG"}


def test_workspace_is_separate_from_source():
    """The scratch workspace folder is not inside the real course repo, and an escaping name is refused."""
    assert not str(config.WORKSPACES).startswith(str(config.SOURCE_REPO))
    with pytest.raises(ValueError):
        workspace.prepare("../../escape")


def test_missing_outputs(ws):
    """Required outputs that are missing are listed; generator-script (src) entries are optional."""
    pats = ["course/lectures/week-08-b.md", "course/lectures/diagrams/w08b-*.svg", "course/lectures/diagrams/src/w08b*"]
    assert guards.missing_outputs(ws, pats) == pats[:2]            # src entry is optional
    (ws / "course/lectures/diagrams").mkdir()
    (ws / "course/lectures/week-08-b.md").write_text("x")
    (ws / "course/lectures/diagrams/w08b-a.svg").write_text("x")
    assert guards.missing_outputs(ws, pats) == []
