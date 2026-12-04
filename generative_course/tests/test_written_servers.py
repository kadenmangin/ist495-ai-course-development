"""The two adapters around server/grader.py: the local dev server (also serves the site) and the Vercel function.
A mock model is injected, so no key and no network are needed.

server/grader.py holds the grading logic. It is reached in two ways: dev_server.py (run on a developer's machine,
serving the site and the /api/grade endpoint on one port) and api/grade.py (the deployed Vercel serverless
function). These tests start each adapter on a throwaway local port and send it real HTTP requests."""
import importlib.util
import json
import os
import sys
import threading
import urllib.error
import urllib.request
from http.server import HTTPServer

import pytest

from common import REPO

# The server code is not an installed package, so add its folder to the import path.
sys.path.insert(0, os.path.join(REPO, "server"))
import dev_server  # noqa: E402
import grader as g  # noqa: E402
import rubric_store  # noqa: E402
import rubrics_tool  # noqa: E402

# Id of one real written quiz question (quiz, then question variant) whose rubric is used throughout.
QID = "week-05-quiz/w05-q03-v1"
# A sample student answer containing the ideas the rubric looks for; the mock model quotes phrases from it.
ANSWER = "This is an orphan: the use case has no requirement behind it. It is gold plating, so I would drop it and log it as a future enhancement."


@pytest.fixture(scope="module")
def rubrics():
    """Build the full set of rubrics from the course files, in the same shape the server loads them."""
    return {"version": 1, "rubrics": rubrics_tool.build_entries()}


def good_reply(rubric):
    """Build the JSON text of a correct model reply for a rubric: real quotes for the first three criteria, none for the fourth.

    The fourth criterion therefore scores 0, so the total is 8 of 10.
    """
    quotes = ["This is an orphan: the use case has no requirement behind it", "It is gold plating", "I would drop it and log it as a future enhancement", ""]
    rows = [{"name": c["name"], "points_awarded": c["points"] if q else 0, "max_points": c["points"], "evidence_quote": q, "comment": "ok"}
            for c, q in zip(rubric["criteria"], quotes)]
    return json.dumps({"criteria": rows, "total": sum(r["points_awarded"] for r in rows), "max_total": rubric["max_points"],
                       "feedback": "Good. Add the missing idea. Next, check the matrix.", "confidence": "high"})


class Mock:
    """A fake AI model that always returns the same text and counts how many times it was called."""
    def __init__(self, text):
        """Remember the canned reply and start the call counter at zero."""
        self.text, self.calls = text, 0

    def __call__(self, system, user):
        """Count the call and return the canned reply, ignoring the prompts."""
        self.calls += 1
        return self.text


def serve_in_thread(server):
    """Run an HTTP server in a background thread (a daemon, so it never blocks program exit) and return the thread."""
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return t


def call(base, path, data=None, method=None, headers=None):
    """Make a real HTTP request and return (status, headers dict, body bytes), also for error statuses like 400 or 429."""
    req = urllib.request.Request(base + path, data=data, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            return r.status, dict(r.headers), r.read()
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read()


def test_dev_server_serves_the_site_and_the_grading_endpoint(rubrics):
    """Prove the local development server serves the static site and the grading endpoint together.

    Checks a good grade (8 of 10), the key never appearing in the response, and clean errors for bad JSON, too-long answers and wrong methods.
    """
    settings = g.Settings(api_key="sk-ant-DEVTEST", allow_draft=True)
    mock = Mock(good_reply(rubrics["rubrics"][QID]))
    # Allow 10 requests per 60 seconds per address; draft (not yet instructor-approved) rubrics are allowed in tests.
    Handler = dev_server.make_handler(settings, rubrics, g.RateLimiter(10, 60), client=mock)
    from functools import partial
    # Port 0 lets the operating system pick any free port; directory= tells the handler where the site files are.
    srv = HTTPServer(("127.0.0.1", 0), partial(Handler, directory=os.path.join(REPO, "docs")))
    serve_in_thread(srv)
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    try:
        st, _, body = call(base, "/index.html")
        assert st == 200 and b"IST 420" in body, "the static site is still served"
        st, hdr, body = call(base, "/api/grade", json.dumps({"questionId": QID, "studentAnswer": ANSWER}).encode(), "POST",
                             {"Content-Type": "application/json"})
        out = json.loads(body)
        # 8 of 10 points, labelled as an AI practice score, and the model was called exactly once.
        assert st == 200 and out["total"] == 8 and out["label"] == "AI-graded practice score" and mock.calls == 1
        assert "sk-ant-DEVTEST" not in body.decode()
        st, _, body = call(base, "/api/grade", b"nope", "POST")
        assert st == 400 and json.loads(body)["error"] == "bad_request"
        # 1501 characters is one over the 1500-character answer limit (HTTP 422).
        st, _, body = call(base, "/api/grade", json.dumps({"questionId": QID, "studentAnswer": "a" * 1501}).encode(), "POST")
        assert st == 422 and json.loads(body)["error"] == "answer_too_long"
        # A plain GET (no body) is not allowed on the grading endpoint (HTTP 405).
        st, _, body = call(base, "/api/grade")
        assert st == 405
    # Always stop the temporary server, even if an assertion failed.
    finally:
        srv.shutdown()


def test_dev_server_rate_limits_by_ip(rubrics):
    """Prove the development server limits requests per client address: with a limit of 3, requests 4 and 5 get HTTP 429."""
    settings = g.Settings(api_key="k", allow_draft=True)
    Handler = dev_server.make_handler(settings, rubrics, g.RateLimiter(3, 60), client=Mock("x"))
    from functools import partial
    srv = HTTPServer(("127.0.0.1", 0), partial(Handler, directory=os.path.join(REPO, "docs")))
    serve_in_thread(srv)
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    try:
        # Empty bodies are rejected as bad requests (400) but still count toward the limit.
        codes = [call(base, "/api/grade", b"{}", "POST")[0] for _ in range(5)]
        assert codes == [400, 400, 400, 429, 429]
    finally:
        srv.shutdown()


def test_dotenv_loading_never_overrides_the_environment(tmp_path):
    """Prove the .env loader fills in only settings that are not already set, skips blank values, comments and broken lines, and tolerates a missing file."""
    f = tmp_path / ".env"
    # A sample file: a comment, a blank key (skipped), a quoted value, a value that clashes with the real environment, and a malformed line.
    f.write_text("# comment\nANTHROPIC_API_KEY=\nCLAUDE_MODEL='claude-test'\nRATE_LIMIT_PER_MIN=5\nBROKEN LINE\n", encoding="utf-8")
    # The environment already has this setting; the file's value 5 must not replace it.
    env = {"RATE_LIMIT_PER_MIN": "20"}
    loaded = dev_server.load_dotenv(str(f), env)
    assert env == {"RATE_LIMIT_PER_MIN": "20", "CLAUDE_MODEL": "claude-test"} and loaded == ["CLAUDE_MODEL"]
    assert dev_server.load_dotenv(str(tmp_path / "missing"), {}) == []


def load_vercel_module():
    """Load api/grade.py (the deployed serverless entry point) as a module under a throwaway name, after the test set its environment."""
    spec = importlib.util.spec_from_file_location("vercel_grade", os.path.join(REPO, "api", "grade.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_vercel_function_uses_forwarded_ip_and_the_same_logic(rubrics, monkeypatch):
    """Prove the cloud function rate-limits by the real visitor address (X-Forwarded-For header) and returns the same grades as the dev server.

    The limit is 2 per minute, so a third request from one address gets 429 while another address still works.
    """
    monkeypatch.setenv("ANTHROPIC_API_KEY", "sk-ant-VERCELTEST")
    monkeypatch.setenv("ALLOW_DRAFT_RUBRICS", "1")
    monkeypatch.setenv("RATE_LIMIT_PER_MIN", "2")
    mod = load_vercel_module()
    # Replace the real AI client with the mock so no network is used.
    mod._client = Mock(good_reply(rubrics["rubrics"][QID]))
    srv = HTTPServer(("127.0.0.1", 0), mod.handler)
    serve_in_thread(srv)
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    body = json.dumps({"questionId": QID, "studentAnswer": ANSWER}).encode()
    try:
        a = [call(base, "/api/grade", body, "POST", {"X-Forwarded-For": "8.8.8.8, 10.0.0.1"})[0] for _ in range(3)]
        assert a == [200, 200, 429], "limited per forwarded client IP"
        assert call(base, "/api/grade", body, "POST", {"X-Forwarded-For": "7.7.7.7"})[0] == 200
        st, _, out = call(base, "/api/grade", b"x", "POST", {"X-Forwarded-For": "6.6.6.6"})
        assert st == 400 and b"VERCELTEST" not in out
    finally:
        srv.shutdown()


def test_deploy_files_exist_and_publish_only_the_site():
    """Prove the deployment settings publish only the docs folder, bundle the server code for the function, and keep private folders (grading, reference, .env, media, course) out of the deployment."""
    cfg = json.load(open(os.path.join(REPO, "vercel.json"), encoding="utf-8"))
    assert cfg["outputDirectory"] == "docs" and "server/**" in cfg["functions"]["api/grade.py"]["includeFiles"]
    ignore = open(os.path.join(REPO, ".vercelignore"), encoding="utf-8").read().split("\n")
    for must in ("grading", "reference", ".env", "media", "course"):
        assert must in ignore, f".vercelignore should exclude {must}"
