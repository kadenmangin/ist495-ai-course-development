"""The guided weekly flow: Overview -> Lecture A -> Lecture B -> Assignment -> Lab -> Quiz.

Checks the order definition (scripts/site/flow.py), that each page ends with one correct Next button (and
nothing more), and that following Next from the first overview visits every step exactly once and ends at
the course home page.

The "flow" is the guided order a student follows through each week, with one "Next" button per page.
The site build scripts generate those pages, so the module-level fixture below builds the site first.
Run with `pytest`.
"""
import copy
import os
import re
import subprocess
import sys

import pytest

import flow
import plan
from common import DOCS, REPO

# Matches the single "Next" button at the bottom of a flow page; group 1 is its link, group 2 its label.
NEXT_RE = re.compile(r'<a class="flow-next" href="([^"]+)"[^>]*>([^<]*)<')
# The first page a student sees; the walk test starts here.
FIRST = "lectures/week-01.html"


@pytest.fixture(scope="module", autouse=True)
def built_site():
    # Quiz pages come from a separate build script, so run both.
    """Build all course pages and quiz pages once for this file, then reset the flow cache.

    autouse means every test here gets a freshly built site without asking for it.
    """
    for script in ("build_pages.py", "build_quizzes.py"):
        out = subprocess.run([sys.executable, os.path.join(REPO, "scripts", "site", script)],
                             capture_output=True, text=True, timeout=600)
        assert out.returncode == 0, out.stdout[-2000:] + out.stderr[-2000:]
    flow.reset()


def page_text(href):
    """Return the HTML text of a built page, given its path relative to the docs folder."""
    with open(os.path.join(DOCS, href), encoding="utf-8") as fh:
        return fh.read()


def resolve(from_href, link):
    """Path of a link found on page `from_href`, relative to docs/."""
    return os.path.normpath(os.path.join(os.path.dirname(from_href), link))


def test_week_order_is_fixed():
    """Prove each week's steps always run overview, lectures, assignment, lab, then quiz or exam last."""
    for w in flow.manifest()["weeks"]:
        keys = [s["key"] for s in w["steps"]]
        assert keys[0] == "overview" and keys.count("overview") == 1, w["n"]
        # Turning step names into positions in the official order lets us check they are non-decreasing.
        ranks = [flow.STEP_ORDER.index(k) for k in keys]
        assert ranks == sorted(ranks), f"week {w['n']} out of order: {keys}"
        assert keys.count("lecture-a") <= 1 and keys.count("lecture-b") <= 1
        if "quiz" in keys:
            assert keys[-1] == "quiz", f"week {w['n']}: the assessment must be last"


def test_manifest_follows_the_plan():
    """Prove the flow includes every assignment, lab, quiz and exam in the week the plan assigns it, and no page twice."""
    data = plan.load()
    man = flow.manifest()
    assert [w["n"] for w in man["weeks"]] == [w["n"] for w in data["weeks"]]
    by_week = {w["n"]: [s["href"] for s in w["steps"]] for w in man["weeks"]}
    for a in data["assignments"]:
        assert f"assignments/{a['id']}.html" in by_week[a["assigned"]], a["id"]
    for lab in data["labs"]:
        assert f"labs/{lab['id']}.html" in by_week[lab["assigned"]], lab["id"]
    for n in data["quiz_weeks"]:
        assert f"quizzes/week-{n:02d}-quiz.html" in by_week[n]
    assert "exams/midterm.html" in by_week[data["course"]["midterm_week"]]
    assert by_week[max(by_week)][-1] == "exams/final.html"
    every = [h for hrefs in by_week.values() for h in hrefs]
    assert len(every) == len(set(every)), "a page appears twice in the flow"


def test_every_step_is_a_built_page():
    """Prove every step in the flow is a real HTML page in the built site."""
    for s in flow.sequence():
        assert os.path.exists(os.path.join(DOCS, s["href"])), s["href"]


def test_every_flow_page_ends_with_exactly_one_correct_next_button():
    """Prove each page has exactly one Next button, pointing at the right page with the right label, and no extra navigation clutter."""
    seq = flow.sequence()
    for i, s in enumerate(seq):
        text = page_text(s["href"])
        found = NEXT_RE.findall(text)
        assert len(found) == 1, f"{s['href']}: expected one Next button, found {len(found)}"
        link, label = found[0]
        # The page that should come next, or None on the very last page (which links home).
        expected = seq[i + 1] if i + 1 < len(seq) else None
        assert resolve(s["href"], link) == (expected["href"] if expected else flow.HOME), s["href"]
        assert os.path.exists(os.path.join(DOCS, resolve(s["href"], link)))
        if expected is None:
            assert label == "Back to course home"
        elif expected["week"] != s["week"]:
            assert label == f"Start Week {expected['week']}", f"{s['href']}: {label!r}"
        else:
            assert label == f"Next: {expected['label']}", f"{s['href']}: {label!r}"
        # simple and uncrowded: no progress bar, no step list, no Previous button
        for clutter in ("flow-progress", "flow-steps", "flow-prev", "flow-path", 'class="lec-nav"'):
            assert clutter not in text, f"{s['href']}: still shows {clutter}"


def test_the_last_page_of_a_week_starts_the_next_week():
    """Prove the final page of each week links to the first page of the next week with a "Start Week N" label."""
    man = flow.manifest()
    for w, nxt_week in zip(man["weeks"], man["weeks"][1:]):
        last = w["steps"][-1]["href"]
        link, label = NEXT_RE.findall(page_text(last))[0]
        assert resolve(last, link) == nxt_week["steps"][0]["href"]
        assert label == f"Start Week {nxt_week['n']}"


def test_walking_next_visits_every_step_once_and_reaches_home():
    """Prove a student who keeps clicking Next sees every step exactly once, in order, and ends at the course home page.

    This catches loops, dead ends and broken links.
    """
    seq = flow.sequence()
    here, visited = FIRST, []
    # A few extra iterations beyond the step count act as a safety limit against endless loops.
    for _ in range(len(seq) + 5):
        if here == flow.HOME:
            break
        assert here not in visited, f"loop at {here}"
        visited.append(here)
        links = NEXT_RE.findall(page_text(here))
        assert len(links) == 1, f"dead end at {here}"
        here = resolve(here, links[0][0])
        assert os.path.exists(os.path.join(DOCS, here)), f"broken Next link to {here}"
    assert here == flow.HOME, "never reached the course home page"
    assert visited == [s["href"] for s in seq]
    assert visited[0] == FIRST
    assert visited[-1] == flow.manifest()["weeks"][-1]["steps"][-1]["href"]
    assert visited[-1].startswith("exams/") or "quiz" in visited[-1]


# ----------------------------------------------------------- automation: new weeks and missing pieces ---
def fake_data():
    # Deep copy so the real plan loaded elsewhere is never modified.
    """Return a copy of the real plan with an extra fictional week 16 added, to test that new weeks need no manual edits."""
    data = copy.deepcopy(plan.load())
    data["weeks"].append({"n": 16, "title": "A new week", "reading": "none", "discussion": "",
                          "lectures": [{"id": "16a", "title": "New A", "source": "gap", "scope": "x"},
                                       {"id": "16b", "title": "New B", "source": "gap", "scope": "x"}]})
    data["quiz_weeks"] = data["quiz_weeks"] + [16]
    return data


def exists_all_except(*missing):
    """Return a fake file-exists function that reports every path as present except those containing any given text.

    Used to simulate missing course files.
    """
    def exists(path):
        """Return True unless the path contains one of the "missing" fragments."""
        return not any(m in path for m in missing)
    return exists


def test_new_week_is_picked_up_with_no_manual_edits():
    """Prove adding a week to the plan automatically extends the flow and moves the final exam to the new last week."""
    man = flow.build_manifest(fake_data(), exists_all_except("labs/lab-99"))
    last = man["weeks"][-1]
    assert last["n"] == 16
    assert [s["key"] for s in last["steps"]] == ["overview", "lecture-a", "lecture-b", "quiz", "quiz"]
    assert last["steps"][-1]["href"] == "exams/final.html", "the final exam moves to the last week"
    week15 = [s["href"] for s in man["weeks"][-2]["steps"]]
    assert "exams/final.html" not in week15, "the final exam leaves the old last week"
    nxt = flow.neighbours("lectures/week-15-b.html", man)[1]
    assert nxt["href"] == "lectures/week-16.html"
    assert flow.neighbours("exams/final.html", man)[1]["href"] == flow.HOME


def test_missing_pieces_are_skipped_without_broken_links():
    """Prove that when a lab, lecture or quiz file is missing, the flow skips it so no Next button points at a missing page."""
    man = flow.build_manifest(plan.load(), exists_all_except("labs/lab-03", "week-07-b.md", "week-08.json"))
    by_week = {w["n"]: [s["href"] for s in w["steps"]] for w in man["weeks"]}
    assert "labs/lab-03.html" not in by_week[7]
    assert "lectures/week-07-b.html" not in by_week[7]
    assert "quizzes/week-08-quiz.html" not in by_week[8]
    # Week 7 lost its lecture B and lab, so lecture A leads straight to the quiz, never to a missing page
    nxt = flow.neighbours("lectures/week-07-a.html", man)[1]
    assert nxt["href"] == "quizzes/week-07-quiz.html"
    # Week 8 lost its quiz, so its lab is last and Week 9's overview follows
    assert flow.neighbours("labs/lab-04.html", man)[1]["href"] == "lectures/week-09.html"
    # every step links only to pages that are in the manifest
    hrefs = {s["href"] for s in flow.sequence(man)}
    for s in flow.sequence(man):
        prev, nxt = flow.neighbours(s["href"], man)
        assert prev is None or prev["href"] in hrefs
        assert nxt["href"] in hrefs or nxt["href"] == flow.HOME
