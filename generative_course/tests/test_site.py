"""Built-site hygiene: it must run fully offline and every internal link must resolve.

The course website is plain HTML in the docs folder. It must work without internet access and without
tracking, so these tests build the site, check every internal link, and scan pages and scripts for
anything that would load or send data to another website. Only a short, named list of scripts may make
network calls, and each is checked to talk only to its intended address."""
import glob
import os
import re
import subprocess
import sys

import pytest

from common import DOCS, REPO

# Patterns that detect a page loading something from another website, each with a label for the failure message.
LOAD_PATTERNS = [
    (re.compile(r"<link\b[^>]*\bhref=[\"']https?://", re.I), "external <link>"),
    (re.compile(r"<script\b[^>]*\bsrc=[\"']https?://", re.I), "external <script src>"),
    (re.compile(r"<(?:img|iframe|source|video|audio|track|embed|object)\b[^>]*\bsrc=[\"']https?://", re.I), "external media or frame"),
    (re.compile(r"@import\s+(?:url\()?\s*[\"']?https?://", re.I), "CSS @import of an external URL"),
    (re.compile(r"url\(\s*[\"']?https?://", re.I), "CSS url() to an external URL"),
]


def html_files():
    """Return a sorted list of every built HTML page under the docs folder."""
    return sorted(glob.glob(os.path.join(DOCS, "**", "*.html"), recursive=True))


def test_site_builds_and_links_resolve():
    """Prove the page and quiz builders run cleanly and the link checker finds no broken internal links."""
    for script in ("build_pages.py", "build_quizzes.py"):
        out = subprocess.run([sys.executable, os.path.join(REPO, "scripts", "site", script)],
                             capture_output=True, text=True, timeout=600)
        assert out.returncode == 0, out.stdout[-2000:] + out.stderr[-2000:]
    out = subprocess.run([sys.executable, os.path.join(REPO, "scripts", "site", "check_links.py")],
                         capture_output=True, text=True, timeout=300)
    assert out.returncode == 0, out.stdout[-3000:]


def test_no_external_resource_loads():
    """Prove no built page loads a stylesheet, script, image, font or frame from another website."""
    problems = []
    for path in html_files():
        text = open(path, encoding="utf-8").read()
        for rx, what in LOAD_PATTERNS:
            if rx.search(text):
                problems.append(f"{os.path.relpath(path, DOCS)}: {what}")
    assert problems == [], problems[:10]


# The one script allowed to use the network: it posts {questionId, studentAnswer} to the site's own grading endpoint
# (see server/grader.py). Nothing else in the site may fetch anything, and it may reach nothing but that endpoint.
# Also allowed: docs/assets/troubleshoot-ui.js, which posts to the helper URL from docs/config.json, only when the student presses
# "Ask Claude for more detail" and only if a URL is configured (empty means Tier 1, fully offline).
# Also allowed: docs/assets/dropbox.js, which posts the student's chosen file to the site's own /api/submit only when Submit is pressed.
# Relative paths of the only scripts permitted to make network calls (see the explanation above).
NETWORK_ALLOWED = {os.path.join("assets", "quiz-engine.js"), os.path.join("assets", "troubleshoot-ui.js"), os.path.join("assets", "dropbox.js")}


def test_site_scripts_make_no_network_calls():
    """Prove no site script outside the allowed list uses fetch, XMLHttpRequest, WebSocket or sendBeacon."""
    problems = []
    for path in glob.glob(os.path.join(DOCS, "assets", "**", "*.js"), recursive=True):
        text = open(path, encoding="utf-8").read()
        # Any of these browser features can send data to a server.
        if re.search(r"\bfetch\s*\(|XMLHttpRequest|\bWebSocket\b|sendBeacon", text):
            rel = os.path.relpath(path, DOCS)
            if rel not in NETWORK_ALLOWED:
                problems.append(rel)
    assert problems == [], problems


def test_the_only_network_call_goes_to_the_grading_endpoint():
    """Prove the quiz engine makes exactly one network call, to the site's own grading endpoint, and has no absolute URLs."""
    text = open(os.path.join(DOCS, "assets", "quiz-engine.js"), encoding="utf-8").read()
    calls = re.findall(r"\bfetch\s*\(([^,]+),", text)
    assert len(calls) == 1 and "WCFG.api" in calls[0] and '"/api/grade"' in calls[0], calls
    # The W3C address is the XML namespace of SVG graphics, not a network request, so it is excluded.
    assert not re.search(r"https?://", text.replace("http://www.w3.org", "")), "no absolute URLs in the quiz engine"
    assert "XMLHttpRequest" not in text and "WebSocket" not in text and "sendBeacon" not in text


def test_the_helper_call_goes_only_to_the_configured_url():
    """Prove the optional "Ask Claude" helper script sends data only to the address from config.json and the offline engine never touches the network."""
    text = open(os.path.join(DOCS, "assets", "troubleshoot-ui.js"), encoding="utf-8").read()
    calls = re.findall(r"\bfetch\s*\(([^,]+),", text)
    assert calls == ["API"], calls
    assert 'String((TS.config || {}).troubleshootApiUrl || "")' in text, "the URL comes from the page's embedded config.json"
    assert not re.search(r"https?://", text), "no absolute URL in the script"
    assert "XMLHttpRequest" not in text and "WebSocket" not in text and "sendBeacon" not in text
    engine = open(os.path.join(DOCS, "assets", "troubleshoot.js"), encoding="utf-8").read()
    assert not re.search(r"\bfetch\s*\(|XMLHttpRequest|https?://", engine), "the Tier 1 engine is fully offline"


def test_the_dropbox_call_goes_only_to_the_submit_endpoint():
    """Prove the file drop box script posts only to the site's own /api/submit address and nothing else."""
    text = open(os.path.join(DOCS, "assets", "dropbox.js"), encoding="utf-8").read()
    calls = re.findall(r"\bfetch\s*\(([^,]+),", text)
    assert calls == ["API"], calls
    assert '"/api/submit"' in text
    assert not re.search(r"https?://", text), "no absolute URL in the drop box script"
    assert "XMLHttpRequest" not in text and "WebSocket" not in text and "sendBeacon" not in text
