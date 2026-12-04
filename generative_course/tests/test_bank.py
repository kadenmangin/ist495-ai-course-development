"""Quiz and exam bank contract (course/AUTHORING.md section 7).

A "bank" is a JSON file of question items, each with several variants, that the quiz engine draws from
to build a randomized paper. These tests check every bank file against the authoring rules. Run with `pytest`."""
import os

import pytest

import bank
import plan
from common import read_json

# Map of every lecture anchor id that quiz items may point back to, built once and reused by all bank tests.
ANCHORS = bank.lecture_anchor_index()


def test_fixture_is_valid_shape():
    # Load the small sample bank that ships with the tests.
    """Prove the sample bank used by other tests has well-formed question variants, so those tests rest on sound data."""
    b = read_json(os.path.join(os.path.dirname(__file__), "fixtures", "sample_bank.json"))
    # The fixture is not a real bank (wrong point total and refs), but its variants must be well formed.
    errs = []
    for it in b["items"]:
        for v in it["variants"]:
            bank.check_variant(it, v, v["id"], errs)
    assert errs == []


@pytest.mark.parametrize("path", bank.bank_files(), ids=lambda p: os.path.basename(p))
def test_bank_contract(path):
    # The bank's name (file name without .json) tells the checker which quiz or exam it is.
    """Prove every real quiz or exam bank file meets the authoring rules (shape, points, links back to lectures).

    Runs once per bank file, so a failure names the exact bank that is broken.
    """
    name = os.path.splitext(os.path.basename(path))[0]
    errs = bank.check_bank(name, read_json(path), ANCHORS)
    assert errs == [], errs[:10]


def test_every_expected_bank_exists():
    # Collect the names of expected banks whose JSON file does not exist yet.
    """Prove no bank is missing: every quiz or exam the course plan calls for has a bank file written."""
    missing = [n for n in bank.expected_names() if not os.path.exists(os.path.join(bank.BANK_DIR, f"{n}.json"))]
    assert missing == [], f"banks still to write: {missing}"
