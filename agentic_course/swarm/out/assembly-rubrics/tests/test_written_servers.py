"""The two adapters around server/grader.py: the local dev server (also serves the site) and the Vercel function.
A mock model is injected, so no key and no network are needed."""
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

sys.path.insert(0, os.path.join(REPO, "server"))
import dev_server  # noqa: E402
import grader as g  # noqa: E402
import rubric_store  # noqa: E402
import rubrics_tool  # noqa: E402

QID = "week-05-quiz/w05-q09-v1"
ANSWER = "Check-in is not related to booking just because it happens later. It is a separate goal with its own trigger, so by the delete test Book a Class is complete without it."


@pytest.fixture(scope="module")
def rubrics():
    return {"version": 1, "rubrics": rubrics_tool.build_entries()}


def good_reply(rubric):
    quotes = ["not related to booking just because it happens later", "It is a separate goal with its own trigger", "by the delete test Book a Class is complete without it", ""]
    rows = [{"name": c["name"], "points_awarded": c["points"] if q else 0, "max_points": c["points"], "evidence_quote": q, "comment": "ok"}
            for c, q in zip(rubric["criteria"], quotes)]
    return json.dumps({"criteria": rows, "total": sum(r["points_awarded"] for r in rows), "max_total": rubric["max_points"],
                       "feedback": "Good. Add the missing idea. Next, check the matrix.", "confidence": "high"})


class Mock:
    def __init__(self, text):
        self.text, self.calls = text, 0

    def __call__(self, system, user):
        self.calls += 1
        return self.text


def serve_in_thread(server):
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return t


def call(base, path, data=None, method=None, headers=None):
    req = urllib.request.Request(base + path, data=data, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            return r.status, dict(r.headers), r.read()
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read()


def test_dev_server_serves_the_site_and_the_grading_endpoint(rubrics):
    settings = g.Settings(api_key="sk-ant-DEVTEST", allow_draft=True)
    mock = Mock(good_reply(rubrics["rubrics"][QID]))
    Handler = dev_server.make_handler(settings, rubrics, g.RateLimiter(10, 60), client=mock)
    from functools import partial
    srv = HTTPServer(("127.0.0.1", 0), partial(Handler, directory=os.path.join(REPO, "docs")))
    serve_in_thread(srv)
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    try:
        st, _, body = call(base, "/index.html")
        assert st == 200 and b"IST 420" in body, "the static site is still served"
        st, hdr, body = call(base, "/api/grade", json.dumps({"questionId": QID, "studentAnswer": ANSWER}).encode(), "POST",
                             {"Content-Type": "application/json"})
        out = json.loads(body)
        assert st == 200 and out["total"] == 8 and out["label"] == "AI-graded practice score" and mock.calls == 1
        assert "sk-ant-DEVTEST" not in body.decode()
        st, _, body = call(base, "/api/grade", b"nope", "POST")
        assert st == 400 and json.loads(body)["error"] == "bad_request"
        st, _, body = call(base, "/api/grade", json.dumps({"questionId": QID, "studentAnswer": "a" * 1501}).encode(), "POST")
        assert st == 422 and json.loads(body)["error"] == "answer_too_long"
        st, _, body = call(base, "/api/grade")
        assert st == 405
    finally:
        srv.shutdown()


def test_dev_server_rate_limits_by_ip(rubrics):
    settings = g.Settings(api_key="k", allow_draft=True)
    Handler = dev_server.make_handler(settings, rubrics, g.RateLimiter(3, 60), client=Mock("x"))
    from functools import partial
    srv = HTTPServer(("127.0.0.1", 0), partial(Handler, directory=os.path.join(REPO, "docs")))
    serve_in_thread(srv)
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    try:
        codes = [call(base, "/api/grade", b"{}", "POST")[0] for _ in range(5)]
        assert codes == [400, 400, 400, 429, 429]
    finally:
        srv.shutdown()


def test_dotenv_loading_never_overrides_the_environment(tmp_path):
    f = tmp_path / ".env"
    f.write_text("# comment\nANTHROPIC_API_KEY=\nCLAUDE_MODEL='claude-test'\nRATE_LIMIT_PER_MIN=5\nBROKEN LINE\n", encoding="utf-8")
    env = {"RATE_LIMIT_PER_MIN": "20"}
    loaded = dev_server.load_dotenv(str(f), env)
    assert env == {"RATE_LIMIT_PER_MIN": "20", "CLAUDE_MODEL": "claude-test"} and loaded == ["CLAUDE_MODEL"]
    assert dev_server.load_dotenv(str(tmp_path / "missing"), {}) == []


def load_vercel_module():
    spec = importlib.util.spec_from_file_location("vercel_grade", os.path.join(REPO, "api", "grade.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_vercel_function_uses_forwarded_ip_and_the_same_logic(rubrics, monkeypatch):
    monkeypatch.setenv("ANTHROPIC_API_KEY", "sk-ant-VERCELTEST")
    monkeypatch.setenv("ALLOW_DRAFT_RUBRICS", "1")
    monkeypatch.setenv("RATE_LIMIT_PER_MIN", "2")
    mod = load_vercel_module()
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
    cfg = json.load(open(os.path.join(REPO, "vercel.json"), encoding="utf-8"))
    assert cfg["outputDirectory"] == "docs" and "server/**" in cfg["functions"]["api/grade.py"]["includeFiles"]
    ignore = open(os.path.join(REPO, ".vercelignore"), encoding="utf-8").read().split("\n")
    for must in ("grading", "reference", ".env", "media", "course"):
        assert must in ignore, f".vercelignore should exclude {must}"
