"""Seeded paper generation and grading (the JS core), run under Node.
Skipped with a clear message if Node is not installed.

The quiz engine's JavaScript (quiz-core.js) picks question variants from a bank using a seed, so the same
seed always yields the same paper, and then grades answers. The checker script tests/js/core_check.js
exercises that code; these tests run it on a sample bank and on every real bank."""
import json
import os
import shutil
import subprocess

import pytest

import bank
from common import BANK_DIR, REPO

# Path to the node executable, or None when Node is not installed.
NODE = shutil.which("node")
# JavaScript script that exercises the quiz core and prints a JSON report.
CHECK = os.path.join(REPO, "tests", "js", "core_check.js")
# Small sample bank used for the basic check.
FIXTURE = os.path.join(REPO, "tests", "fixtures", "sample_bank.json")

# Skip every test in this file when Node is missing.
pytestmark = pytest.mark.skipif(NODE is None, reason="node is not installed; quiz-core.js tests need it")


def run(path):
    """Run the JS checker on one bank file and return its JSON report as a dict.

    Input: path to a bank JSON file. Fails the test if node exits with an error.
    """
    out = subprocess.run([NODE, CHECK, path], capture_output=True, text=True, timeout=120)
    assert out.returncode == 0, out.stderr
    # The report is the last line of output; earlier lines may be progress text.
    return json.loads(out.stdout.strip().splitlines()[-1])


def test_fixture_bank():
    """Prove the quiz core builds and grades papers from the sample bank with no problems."""
    rep = run(FIXTURE)
    assert rep["problems"] == [], rep["problems"]


@pytest.mark.parametrize("path", bank.bank_files(), ids=lambda p: os.path.basename(p))
def test_real_banks(path):
    """Prove the quiz core handles every real bank (one test per file) with no problems.

    Only the first few problems are shown on failure to keep output readable.
    """
    rep = run(path)
    assert rep["problems"] == [], rep["problems"][:8]
