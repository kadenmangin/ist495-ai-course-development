"""Vercel serverless function for POST /api/ask (the Troubleshooting helper). A thin adapter around server/troubleshoot.py.

It uses the same ANTHROPIC_API_KEY environment variable as api/grade.py. Optional: TROUBLESHOOT_MODEL, ASK_RATE_LIMIT_PER_MIN,
ASK_DAILY_CAP and ALLOWED_ORIGIN. vercel.json includes server/** so the knowledge file travels with the function.
"""
import os
import sys
from http.server import BaseHTTPRequestHandler

# Serverless functions run from the api/ folder, so add the sibling server/ folder to the import path to reach troubleshoot.py.
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "server"))
import troubleshoot  # noqa: E402

# Shared in-memory abuse guards (rate limit and daily cap); they live as long as this server instance stays warm.
_guards = troubleshoot.AskGuards()
_client = None  # tests inject a mock model here


def _ip(headers):
    """Return the caller's IP address from proxy headers, or "unknown".

    headers: dict with lower-case header names. The first address in x-forwarded-for is the original client.
    """
    xff = headers.get("x-forwarded-for") or headers.get("x-real-ip") or ""
    return xff.split(",")[0].strip() or "unknown"


class handler(BaseHTTPRequestHandler):
    """Vercel entry point: every HTTP verb is routed to the shared Troubleshooting logic in server/troubleshoot.py."""
    def _respond(self):
        """Read the request body, delegate to troubleshoot.handle_ask, and write the status, headers and body it returns."""
        # Cap how many body bytes are read (one past the limit) so oversized requests are detected without loading them fully.
        length = min(int(self.headers.get("Content-Length") or 0), troubleshoot.MAX_BODY_BYTES + 1)
        body = self.rfile.read(length) if length else b""
        # Lower-case header names so lookups do not depend on how the client capitalised them.
        headers = {k.lower(): v for k, v in self.headers.items()}
        status, out_headers, out = troubleshoot.handle_ask(self.command, headers, body, _ip(headers), guards=_guards, client=_client)
        self.send_response(status)
        for k, v in out_headers.items():
            self.send_header(k, v)
        self.send_header("Content-Length", str(len(out)))
        self.end_headers()
        self.wfile.write(out)

    # All verbs share one handler; handle_ask decides which methods are allowed (including CORS preflight for OPTIONS).
    do_POST = _respond
    do_GET = _respond
    do_OPTIONS = _respond

    def log_message(self, *args):
        """Silence the default per-request logging so request details never reach the logs."""
        pass
