#!/usr/bin/env python3
"""Local development server: serves docs/ (with video range support) AND the grading endpoint POST /api/grade,
so the whole site, including AI grading of written quiz answers, runs from one command:

    cp .env.example .env        # then put your key in .env (ignored by git), or export ANTHROPIC_API_KEY in your shell
    python3 server/dev_server.py            # http://localhost:8420

Settings come from the environment (a value already in your shell wins over .env). For local testing before the
rubrics are approved, set ALLOW_DRAFT_RUBRICS=1. The key stays on the server side: it is never put in a page.
"""
import os
import sys
from functools import partial
from http.server import ThreadingHTTPServer

# HERE is this file's folder; REPO is the repository root. Both server/ and scripts/ are added to the import path
# so the sibling modules below can be imported by name.
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(REPO, "scripts"))
# Local modules: grader (AI grading endpoint), rubric_store (rubric loading and approval), submit (assignment drop box),
# serve (static file server with video Range support) and troubleshoot (the helper's /api/ask endpoint).
import grader  # noqa: E402
import rubric_store  # noqa: E402
import submit  # noqa: E402
import serve  # noqa: E402  (scripts/serve.py: static files with Range support)
import troubleshoot  # noqa: E402


def load_dotenv(path, environ=None):
    """Read KEY=VALUE lines into the environment without overriding a value that is already set."""
    # Allow tests to pass in their own dictionary instead of the real environment.
    environ = os.environ if environ is None else environ
    if not os.path.exists(path):
        return []
    loaded = []
    for line in open(path, encoding="utf-8"):
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, value = line.partition("=")
        # Remove surrounding whitespace and quote marks from both parts.
        key, value = key.strip(), value.strip().strip("'\"")
        # Only fill in values that are not already set (an empty existing value counts as unset).
        if key and value and not environ.get(key):
            environ[key] = value
            loaded.append(key)
    return loaded


def make_handler(settings, rubrics, limiter, client=None, ask=None, sub=None):
    """A request handler class bound to its settings (and, in tests, a mock model client)."""

    class Handler(serve.RangeHandler):
        """Serves static files from docs/ and routes the /api/ paths to the grading, helper and submission code."""
        def _api(self):
            # Cap how much is read from the client so a huge upload cannot exhaust memory.
            """Handle a grading or helper API request: read the body (capped at the grader's maximum size plus one byte, so oversized
            requests are detected), call grader.handle_request, and send back its status, headers and body.
            """
            length = min(int(self.headers.get("Content-Length") or 0), grader.MAX_BODY_BYTES + 1)
            body = self.rfile.read(length) if length else b""
            status, headers, out = grader.handle_request(
                self.command, self.path, dict(self.headers), body, self.client_address[0],
                rubrics=rubrics, limiter=limiter, settings=settings, client=client, ask=ask)
            self.send_response(status)
            for k, v in headers.items():
                self.send_header(k, v)
            self.send_header("Content-Length", str(len(out)))
            self.end_headers()
            # A HEAD request wants only the headers, so the body is not sent.
            if self.command != "HEAD":
                self.wfile.write(out)

        def _submit(self):
            """Handle a POST or OPTIONS request to /api/submit (the assignment and lab drop box) in the same way as _api."""
            length = min(int(self.headers.get("Content-Length") or 0), submit.MAX_BODY_BYTES + 1)
            body = self.rfile.read(length) if length else b""
            status, headers, out = submit.handle_submit(
                self.command, self.path, dict(self.headers), body, self.client_address[0], **sub)
            self.send_response(status)
            for k, v in headers.items():
                self.send_header(k, v)
            self.send_header("Content-Length", str(len(out)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(out)

        def do_POST(self):
            """Send POSTs for /api/submit to the drop box and everything else to the grading API."""
            if sub is not None and self.path.split("?")[0].rstrip("/") == "/api/submit":
                return self._submit()
            self._api()

        def do_OPTIONS(self):
            """Answer browser preflight (OPTIONS) requests: /api/submit goes to the drop box, others to the grading API."""
            if sub is not None and self.path.split("?")[0].rstrip("/") == "/api/submit":
                return self._submit()
            self._api()

        def do_GET(self):
            """Serve /api/ paths from the API handler and every other path as a static file from docs/."""
            if self.path.startswith("/api/"):
                return self._api()
            return super().do_GET()

    return Handler


def main():
    """Start the local development server and print a summary of what is configured.

    Optional first command-line argument is the port (default 8420). Secrets are never printed, only whether they are set.
    """
    load_dotenv(os.path.join(REPO, ".env"))
    # Settings (model name, rate limit, API key, ...) are read from the environment variables.
    settings = grader.Settings.from_env()
    rubrics = rubric_store.load()
    limiter = grader.RateLimiter(settings.rate_limit)
    ask = troubleshoot.AskGuards()
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8420
    ss = submit.Settings()
    # Everything the drop box needs, passed to the handler as keyword arguments.
    sub = {"settings": ss, "rubrics": submit.load_rubrics(), "limiter": grader.RateLimiter(ss.rate)}
    # Bind the docs/ folder as the static root for the request handler.
    handler = partial(make_handler(settings, rubrics, limiter, ask=ask, sub=sub), directory=os.path.join(REPO, "docs"))
    print(f"  drop box: POST /api/submit, {len(sub['rubrics'].get('items', {}))} items; email to {ss.to} ({'Resend' if ss.resend_key and ss.email_from else 'saved to submissions/outbox/'}); "
          f"Dropbox {'on' if ss.dropbox_token else 'off'}; AI grading {'on' if ss.ai else 'off'}")
    # Count rubrics that are approved and unchanged since approval; used only for the startup summary.
    approved = sum(1 for e in rubrics["rubrics"].values() if rubric_store.is_approved(e))
    print(f"Serving docs/, POST /api/grade and POST /api/ask at http://localhost:{port}  (Ctrl+C to stop)")
    print(f"  model: {settings.model}; rate limit: {settings.rate_limit}/min per IP")
    print(f"  API key: {'set' if settings.api_key else 'NOT SET (AI grading will answer \"not set up\")'}")
    print(f"  helper: model {ask.config.model}; {ask.config.rate_limit}/min per IP, {ask.config.daily_cap}/day; {len(ask.kb.split())} knowledge words")
    print(f"  rubrics: {len(rubrics['rubrics'])} ({approved} approved; drafts {'allowed' if settings.allow_draft else 'refused'})")
    # Listen only on 127.0.0.1 (this machine); one thread per request. Ctrl+C stops the server cleanly.
    with ThreadingHTTPServer(("127.0.0.1", port), handler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
