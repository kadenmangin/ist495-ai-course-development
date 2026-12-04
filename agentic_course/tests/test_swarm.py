"""Tests for swarm.py: the job list and the status board. Run with: pytest agentic_course/tests (no API key needed)."""
import sys
from pathlib import Path

# Make swarm.py importable when pytest is started from any folder.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import swarm  # noqa: E402


def test_job_list_covers_every_lecture_bank_and_exam():
    """The plan yields one job per lecture, quiz bank and exam, with no duplicates."""
    jobs = swarm.job_list()
    assert len(jobs) == len(set(jobs)) == 44   # 29 lectures (Week 9B is the midterm week), 13 quiz banks, midterm, final
    assert {"lecture:1a", "lecture:15b", "bank:4", "bank:14", "exam:midterm", "exam:final"} <= set(jobs)
    assert "lecture:9b" not in jobs      # no Week 9 Lecture B
    assert "bank:9" not in jobs          # Week 9 has no quiz week in the plan


def test_board_reports_halt_and_not_covered(tmp_path, monkeypatch):
    """The status board shows a halted swarm, a blocked job and the list of what is not automated."""
    # Write the board into a temporary folder instead of the real swarm/ folder.
    monkeypatch.setattr(swarm, "SWARM", tmp_path)
    st = {"jobs": {"bank:4": {"status": "blocked", "note": "API reports no credit"}}, "tokens": 0, "halted": "no credit"}
    swarm.write_board(st)
    md = (tmp_path / "status.md").read_text()
    assert "Halted" in md and "bank:4" in md and "Not covered yet" in md and "NotebookLM has no API" in md
    assert "Halted" in (tmp_path / "status.html").read_text()


def test_billing_markers_stop_the_swarm():
    """The text the API returns for an empty account is recognised as a reason to stop the swarm."""
    assert any(m in "Your credit balance is too low to access the Anthropic API".lower() for m in swarm.BILLING_MARKERS)
