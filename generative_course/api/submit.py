"""Vercel serverless function for POST /api/submit (the assignment and lab drop box). A thin adapter around server/submit.py.

Set SUBMIT_TO, RESEND_API_KEY, EMAIL_FROM, ANTHROPIC_API_KEY and optionally DROPBOX_TOKEN in the Vercel project's
Environment Variables, never in a file. On Vercel the filesystem is read-only, so the durable copies are the email
attachment and Dropbox; configure at least one of them.
"""
import os
import sys
from http.server import BaseHTTPRequestHandler

# Serverless functions run from the api/ folder, so add the sibling server/ folder to the import path to reach grader.py and submit.py.
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "server"))
import grader  # noqa: E402
import submit  # noqa: E402

# Module-level setup runs once per cold start: read settings, load the rubrics, create the rate limiter.
_settings = submit.Settings()
_settings.dir = "/tmp/submissions"  # the only writable place on a serverless host
_rubrics = submit.load_rubrics()
_limiter = grader.RateLimiter(_settings.rate)
_client = None  # tests inject a mock model here


def _ip(headers):
    """Return the caller's IP address from proxy headers, or "unknown".

    headers: dict with lower-case header names. The first address in x-forwarded-for is the original client.
    """
    xff = headers.get("x-forwarded-for") or headers.get("x-real-ip") or ""
    return xff.split(",")[0].strip() or "unknown"


class handler(BaseHTTPRequestHandler):
    """Vercel entry point: POST and OPTIONS requests are routed to the shared drop-box logic in server/submit.py."""
    def _respond(self):
        """Read the request body, delegate to submit.handle_submit, and write the status, headers and body it returns."""
        # Cap how many body bytes are read (one past the limit) so oversized requests are detected without loading them fully.
        length = min(int(self.headers.get("Content-Length") or 0), submit.MAX_BODY_BYTES + 1)
        body = self.rfile.read(length) if length else b""
        # Lower-case header names so lookups do not depend on how the client capitalised them.
        headers = {k.lower(): v for k, v in self.headers.items()}
        status, out_headers, out = submit.handle_submit(
            self.command, "/api/submit", headers, body, _ip(headers),
            settings=_settings, rubrics=_rubrics, limiter=_limiter, client=_client)
        self.send_response(status)
        for k, v in out_headers.items():
            self.send_header(k, v)
        self.send_header("Content-Length", str(len(out)))
        self.end_headers()
        self.wfile.write(out)

    # Only POST (the submission) and OPTIONS (CORS preflight) are supported; there is deliberately no GET.
    do_POST = _respond
    do_OPTIONS = _respond
