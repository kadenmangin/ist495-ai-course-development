"""Vercel serverless function for POST /api/grade. A thin adapter around server/grader.py.

Set ANTHROPIC_API_KEY (and optionally CLAUDE_MODEL, RATE_LIMIT_PER_MIN, ALLOWED_ORIGIN) in the Vercel project's
Environment Variables, never in a file. vercel.json includes server/** so the rubrics travel with the function.
"""
import os
import sys
from http.server import BaseHTTPRequestHandler

# Serverless functions run from the api/ folder, so add the sibling server/ folder to the import path to reach grader.py.
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "server"))
import grader  # noqa: E402
import rubric_store  # noqa: E402

# Module-level setup runs once per cold start: read settings from environment variables, load the rubrics, create the rate limiter.
_settings = grader.Settings.from_env()
_rubrics = rubric_store.load()
_limiter = grader.RateLimiter(_settings.rate_limit)
_client = None  # tests inject a mock model here


def _ip(headers):
    """Return the caller's IP address from proxy headers, or "unknown".

    headers: dict with lower-case header names. The first address in x-forwarded-for is the original client.
    """
    xff = headers.get("x-forwarded-for") or headers.get("x-real-ip") or ""
    return xff.split(",")[0].strip() or "unknown"


class handler(BaseHTTPRequestHandler):
    """Vercel entry point: every HTTP verb is routed to the shared grading logic in server/grader.py."""
    def _respond(self):
        """Read the request body, delegate to grader.handle_request, and write the status, headers and body it returns."""
        # Cap how many body bytes are read (one past the limit) so oversized requests are detected without loading them fully.
        length = min(int(self.headers.get("Content-Length") or 0), grader.MAX_BODY_BYTES + 1)
        body = self.rfile.read(length) if length else b""
        # Lower-case header names so lookups do not depend on how the client capitalised them.
        headers = {k.lower(): v for k, v in self.headers.items()}
        status, out_headers, out = grader.handle_request(
            self.command, "/api/grade", headers, body, _ip(headers),
            rubrics=_rubrics, limiter=_limiter, settings=_settings, client=_client)
        self.send_response(status)
        for k, v in out_headers.items():
            self.send_header(k, v)
        self.send_header("Content-Length", str(len(out)))
        self.end_headers()
        self.wfile.write(out)

    # All verbs share one handler; handle_request decides which methods are allowed (including CORS preflight for OPTIONS).
    do_POST = _respond
    do_GET = _respond
    do_OPTIONS = _respond

    def log_message(self, *args):
        """Silence the default per-request logging so request details never reach the logs."""
        pass
