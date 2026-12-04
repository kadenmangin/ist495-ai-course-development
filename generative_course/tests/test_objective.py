"""Objective grading items: validation, the public (client-side) file, and the browser check, which must agree
with the Python builder. No lab or assignment has objective items today, so these use fixtures.

"Objective" items are auto-checkable questions (a number, a multiple-choice letter or a short phrase). The
answer key stays private; the public file shipped to the browser holds only hashes (one-way fingerprints)
of the accepted answers, so students cannot read the answers from the page. The last tests in this file
also check the grading files generated for every lab and assignment.
"""
import hashlib
import json
import os
import shutil
import subprocess

import pytest

import gradingfiles as gf
from common import DOCS, REPO

# Path to node, or None if not installed.
NODE = shutil.which("node")
# Skip marker for tests that run the JavaScript checker.
needs_node = pytest.mark.skipif(NODE is None, reason="node is not installed")

# One sample item of each objective type: a number with tolerance, a multiple choice, and a short phrase.
ITEMS = [
    {"id": "n1", "type": "number", "prompt": "Payback period in years?", "points": 4, "answer": 2.5, "tolerance": 0.1},
    {"id": "c1", "type": "choice", "prompt": "Which is a cost?", "points": 2, "choices": ["a", "b", "c"], "accepted": ["B"]},
    {"id": "s1", "type": "short", "prompt": "Name the pattern.", "points": 3, "accepted": ["Factory Method", "factory"]},
]


def test_normalize_matches_documented_rules():
    """Prove answers are normalized (trimmed, lowercased, quotes, punctuation and extra spaces removed) before comparing."""
    assert gf.normalize_answer("  Factory   Method. ") == "factory method"
    assert gf.normalize_answer('"B"') == "b"
    assert gf.normalize_answer("(Yes)!") == "yes"


def test_hash_is_sha256_of_id_and_normalized_answer():
    """Prove the stored fingerprint is SHA-256 of "item id:normalized answer", so the browser can recompute it the same way."""
    assert gf.answer_hash("s1", " Factory Method.") == hashlib.sha256(b"s1:factory method").hexdigest()


def test_public_view_never_contains_the_accepted_answers():
    """Prove the file sent to students leaks no answers: numbers become a range and text answers become hashes only."""
    pub = gf.public_view("week-03-assignment-01", ITEMS)
    text = json.dumps(pub).lower()
    # Words and values that would appear if the answer key leaked into the public file.
    for secret in ("accepted", "answer\":", "factory method", '"factory"'):
        assert secret not in text, secret
    assert pub["note"].startswith("Client-side check.") and "not secure" in pub["note"]
    num = next(i for i in pub["items"] if i["id"] == "n1")
    # 2.5 with tolerance 0.1 becomes the accepted range 2.4 to 2.6.
    assert num["check"] == {"kind": "range", "min": 2.4, "max": 2.6}
    # A SHA-256 hash written in hexadecimal is always 64 characters.
    assert all(len(h) == 64 for i in pub["items"] if i["check"]["kind"] == "hash" for h in i["check"]["hashes"])


# Each case is a broken item plus a word that must appear in the error message explaining the problem.
@pytest.mark.parametrize("bad, msg", [
    ({"id": "x", "type": "essay", "prompt": "p", "points": 1}, "type"),
    ({"id": "x", "type": "number", "prompt": "p", "points": 0, "answer": 1}, "points"),
    ({"id": "x", "type": "number", "prompt": "p", "points": 1}, "numeric answer"),
    ({"id": "x", "type": "short", "prompt": "p", "points": 1, "accepted": []}, "accepted"),
    ({"id": "x", "type": "choice", "prompt": "p", "points": 1, "accepted": ["a"]}, "choices"),
    ({"id": "", "type": "short", "prompt": "p", "points": 1, "accepted": ["a"]}, "id"),
])
def test_malformed_objective_items_are_rejected(bad, msg):
    """Prove each kind of malformed item (bad type, zero points, missing answer, empty list and so on) is refused with a helpful message."""
    with pytest.raises(gf.GradingFileError) as e:
        gf.validate_objective([bad])
    assert msg in str(e.value)


def test_duplicate_ids_are_rejected():
    """Prove two items sharing an id are refused, because ids are how answers are matched."""
    with pytest.raises(gf.GradingFileError):
        gf.validate_objective([ITEMS[0], dict(ITEMS[0])])


@needs_node
def test_browser_check_agrees_with_the_builder(tmp_path):
    """Prove the JavaScript that checks answers in the browser gives the same results as the Python builder.

    If they disagreed, students would see wrong feedback. Uses a temporary folder for the files it writes.
    """
    pub = gf.public_view("fixture", ITEMS)
    pub_path = tmp_path / "pub.json"
    pub_path.write_text(json.dumps(pub), encoding="utf-8")
    # Test inputs: hash cases (text and its expected SHA-256, including unicode and long text), normalization cases, and answers with the expected right/wrong result.
    cases = {
        "hashes": [["", hashlib.sha256(b"").hexdigest()], ["abc", hashlib.sha256(b"abc").hexdigest()],
                   ["s1:factory method", gf.answer_hash("s1", "Factory Method")],
                   ["naïve café ✓", hashlib.sha256("naïve café ✓".encode()).hexdigest()],
                   ["x" * 200, hashlib.sha256(b"x" * 200).hexdigest()]],
        "normalize": [["  Factory   Method. ", "factory method"], ['"B"', "b"], ["(Yes)!", "yes"]],
        "answers": [
            {"id": "n1", "answer": "2.5", "correct": True}, {"id": "n1", "answer": "2.6", "correct": True},
            {"id": "n1", "answer": "2.7", "correct": False}, {"id": "n1", "answer": "abc", "correct": False},
            {"id": "n1", "answer": "2.45", "correct": True}, {"id": "n1", "answer": "", "correct": False},
            {"id": "c1", "answer": "b", "correct": True}, {"id": "c1", "answer": " B. ", "correct": True},
            {"id": "c1", "answer": "a", "correct": False},
            {"id": "s1", "answer": "factory method", "correct": True}, {"id": "s1", "answer": "FACTORY", "correct": True},
            {"id": "s1", "answer": "builder", "correct": False},
        ],
    }
    cases_path = tmp_path / "cases.json"
    cases_path.write_text(json.dumps(cases), encoding="utf-8")
    # Run the JS checker with the public file and the cases; it prints a JSON report as its last line.
    out = subprocess.run([NODE, os.path.join(REPO, "tests", "js", "objective_check.js"), str(pub_path), str(cases_path)],
                         capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr
    rep = json.loads(out.stdout.strip().splitlines()[-1])
    assert rep["problems"] == [], rep["problems"]


def test_no_objective_items_exist_yet_so_no_public_grading_files_ship():
    """Honest state of the course: assignments and labs have no number/choice/short items today.

    Enforced here: with no objective items, no public grading files should be published."""
    pub_dir = os.path.join(DOCS, "assets", "grading")
    assert not os.path.isdir(pub_dir) or os.listdir(pub_dir) == []


# ------------------------------------------------------------------ the grading files themselves ---
# Imported late on purpose: the tests below use the plan, and the noqa marker silences the "import not at top" lint warning.
import plan  # noqa: E402


def test_every_lab_and_assignment_has_a_grading_file_that_adds_up(tmp_path):
    # Build into temporary folders so the real grading files are untouched.
    """Prove a grading file is built for every lab and assignment and its point totals add up.

    Assignments total 100 points; labs have 70 autograder points plus written criteria.
    """
    written, public = gf.build_all(keys_dir=str(tmp_path), public_dir=str(tmp_path / "pub"))
    data = plan.load()
    assert len(written) == len(data["assignments"]) + len(data["labs"])
    for path in written:
        g = json.load(open(path, encoding="utf-8"))
        assert g["schema"] == 1 and g["id"] == os.path.splitext(os.path.basename(path))[0]
        gf.check_totals(g)
        if g["kind"] == "assignment":
            assert g["points"] == 100 and g["autograder"] is None and g["objective"] == []
            assert sum(c["points"] for w in g["written"] for c in w["criteria"] if not c["penalty"]) == 100
            assert all(c["full_credit"] for w in g["written"] for c in w["criteria"])
        # Credit/no-credit labs (such as lab 00) have no autograder, so only graded labs are checked here.
        elif not g.get("credit_no_credit"):
            assert g["autograder"]["points"] == 70 and g["autograder"]["tests"] > 0
            assert [w["id"] for w in g["written"]] == ["code-quality", "write-up"]
    # No objective items exist, so nothing should be published for the browser.
    assert public == []


# The private grading keys folder may be absent from a public copy of the repository; skip then.
@pytest.mark.skipif(not os.path.isdir(gf.KEYS_DIR), reason="grading/ is private and may not be present in this checkout; rebuild with python3 scripts/site/gradingfiles.py")
def test_committed_grading_files_are_in_sync_with_the_course_text(tmp_path):
    """Prove the saved grading files match what the builder would produce now, so nobody edited a lab or assignment without regenerating them."""
    gf.build_all(keys_dir=str(tmp_path), public_dir=str(tmp_path / "pub"))
    for name in sorted(os.listdir(tmp_path)):
        if not name.endswith(".json"):
            continue
        committed = os.path.join(gf.KEYS_DIR, name)
        assert os.path.exists(committed), f"grading/keys/{name} is missing; run python3 scripts/site/gradingfiles.py"
        assert json.load(open(committed, encoding="utf-8")) == json.load(open(tmp_path / name, encoding="utf-8")), \
            f"grading/keys/{name} is stale; run python3 scripts/site/gradingfiles.py"


def test_grading_folder_is_not_inside_the_published_site():
    """Prove grading keys cannot be reached from the public website folder, so students cannot download the answers."""
    assert not os.path.abspath(gf.GRADING_DIR).startswith(os.path.abspath(DOCS) + os.sep)
    assert not os.path.exists(os.path.join(DOCS, "grading")) and not os.path.exists(os.path.join(DOCS, "assets", "grading", "keys"))
    # Scan the whole published site for any stray grading JSON file.
    for root, _, files in os.walk(DOCS):
        for f in files:
            if f.endswith(".json") and os.path.abspath(root).endswith("assets"):
                continue
            assert not f.startswith("week-") or "assignment" not in f and "lab" not in f, f"grading file leaked into docs: {root}/{f}"
