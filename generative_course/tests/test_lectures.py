"""Lecture pages, scripts and widgets against the authoring contract.

Each lecture has an HTML page, a narration script (with timing) and generated scene and narration files.
These tests check all of them against the rules in the course authoring guide. Run with `pytest`."""
import os

import pytest

import lecture_check
import plan
import script_tools
from common import SCRIPTS_DIR

# Only real lectures (not exams or review sessions) are checked here.
LECS = [l for l in plan.lectures() if l["kind"] == "lecture"]


@pytest.mark.parametrize("lec", LECS, ids=lambda l: l["id"])
def test_lecture_page(lec):
    """Prove one lecture page follows the authoring contract (structure, required parts, links)."""
    errs = lecture_check.check_lecture(lec)
    assert errs == [], errs[:10]


@pytest.mark.parametrize("lec", LECS, ids=lambda l: l["id"])
def test_script(lec):
    """Prove one lecture's narration script is valid and its generated companion files are up to date.

    Checks the script format, the word count header, and that the scenes and narration files exist.
    """
    path = script_tools.script_path(lec["page"])
    assert os.path.exists(path), "script missing"
    # Words per minute used to turn word counts into running time.
    wpm = plan.load()["course"]["words_per_minute"]
    from common import read
    parsed = script_tools.compute(script_tools.parse(read(path)), wpm)
    errs = script_tools.check(parsed, lec, wpm)
    assert errs == [], errs[:10]
    h = parsed["header"]
    # The WORDS header must match the real count; if not, the script was edited without regenerating.
    assert h.get("words") == str(parsed["total_words"]), "WORDS header out of date; run script_tools.py"
    assert os.path.exists(os.path.join(SCRIPTS_DIR, f"{lec['page']}-scenes.json"))
    assert os.path.exists(os.path.join(SCRIPTS_DIR, f"{lec['page']}-narration.txt"))


# Lectures recorded as several video files ("parts").
PART_LECS = [l for l in LECS if l.get("parts")]


@pytest.mark.parametrize("lec", PART_LECS, ids=lambda l: l["id"])
def test_multipart_video_panel(lec):
    """A lecture recorded in several files lists every part, in order, and the files exist."""
    # Imported here because only this test needs these paths.
    from common import DOCS, MEDIA, read
    # Videos are too large to store in the repository, so skip when no .mp4 file is present.
    if not any(f.lower().endswith(".mp4") for _r, _d, fs in os.walk(MEDIA) for f in fs):
        pytest.skip("lecture videos are not stored in the repository (too large); copy them into media/week-NN/ to run this check")
    html = read(os.path.join(DOCS, "lectures", f"{lec['page']}.html"))
    # One video-part element per recorded part, and no placeholder text left over.
    assert html.count('class="vp-part"') == len(lec["parts"])
    assert "Video coming soon" not in html
    # Track the position of the previous part's file name to verify order.
    last = -1
    for part in lec["parts"]:
        assert part["seconds"] > 0 and part["title"]
        assert os.path.getsize(os.path.join(MEDIA, part["file"])) > 0
        assert os.path.exists(os.path.join(DOCS, "media", part["file"]))
        # Each part's file must appear in the page after the previous one.
        pos = html.index(part["file"])
        assert pos > last, "parts out of order"
        last = pos
