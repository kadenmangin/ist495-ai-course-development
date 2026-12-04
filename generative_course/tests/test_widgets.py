"""Every lecture widget mounts and survives interaction (jsdom, under Node).

Lecture pages embed small interactive widgets written in JavaScript. scripts/dev/widget_smoke.js loads each
one in jsdom (a pretend browser that runs inside Node) and clicks around. Needs Node plus
`cd scripts/dev && npm install` to fetch jsdom; otherwise the test is skipped."""
import os
import shutil
import subprocess

import pytest

from common import REPO

# Path to node, or None if it is not installed.
NODE = shutil.which("node")
# Folder where npm installs jsdom; its absence means setup was not done.
JSDOM = os.path.join(REPO, "scripts", "dev", "node_modules", "jsdom")

# Skip (rather than fail) when the tools needed to run the widgets are missing.
pytestmark = pytest.mark.skipif(NODE is None or not os.path.isdir(JSDOM),
                                reason="needs node and `cd scripts/dev && npm install` (jsdom)")


def test_all_widgets_smoke():
    """Prove all lecture widgets load and survive simulated interaction without errors."""
    out = subprocess.run([NODE, os.path.join(REPO, "scripts", "dev", "widget_smoke.js")],
                         capture_output=True, text=True, timeout=300)
    # On failure show the tail of the output, where the script reports which widget broke.
    assert out.returncode == 0, out.stdout[-3000:] + out.stderr[-1000:]
