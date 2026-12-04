#!/usr/bin/env python3
"""Serve docs/ locally, with HTTP Range support so lecture videos can be scrubbed.

Python's built-in `python3 -m http.server` ignores Range requests, which makes
seeking in an MP4 impossible. This is the same static server plus byte ranges.
Standard library only; no network access beyond the local port.

    python3 scripts/serve.py            # http://localhost:8420
    python3 scripts/serve.py 9000       # another port
"""
import os
import re
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

# The published site folder (docs/), located relative to this script.
DOCS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs")
# Matches a simple HTTP Range header such as bytes=0-99, bytes=100- or bytes=-50 (start and end are both optional).
RANGE_RE = re.compile(r"^bytes=(\d*)-(\d*)$")


class RangeHandler(SimpleHTTPRequestHandler):
    """Static file handler that answers single byte-range requests with 206 Partial Content so video seeking works."""
    def send_head(self):
        """Send the response headers for a GET/HEAD request.

        For a valid Range request on an existing file, reply 206 and return the open file positioned at the first byte; otherwise fall back to the normal behaviour. Returns a file object or None.
        """
        # Range header sent by the browser when it wants only part of the file.
        header = self.headers.get("Range")
        path = self.translate_path(self.path)
        # Not a range request, or not a real file: let the standard handler deal with it.
        if not header or not os.path.isfile(path):
            return super().send_head()
        m = RANGE_RE.match(header.strip())
        if not m:
            return super().send_head()
        # Total file size, needed to turn open-ended and suffix ranges into concrete byte positions.
        size = os.path.getsize(path)
        start, end = m.group(1), m.group(2)
        if start == "" and end == "":
            return super().send_head()
        if start == "":                      # suffix range: the last N bytes
            first, last = max(size - int(end), 0), size - 1
        else:
            first = int(start)
            last = int(end) if end else size - 1
        last = min(last, size - 1)
        # The requested start is past the end of the file (or the range is backwards): answer 416.
        if first >= size or first > last:
            self.send_error(416, "Requested Range Not Satisfiable")
            self.send_header("Content-Range", f"bytes */{size}")
            return None
        # Serve the slice: seek to the first byte and remember how many bytes copyfile should send.
        f = open(path, "rb")
        f.seek(first)
        self.range_left = last - first + 1
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {first}-{last}/{size}")
        self.send_header("Content-Length", str(self.range_left))
        self.end_headers()
        return f

    def copyfile(self, source, outputfile):
        """Copy the response body to the client, stopping after range_left bytes when a range was requested."""
        # Bytes remaining for a range response, or None for a normal full-file response.
        left = getattr(self, "range_left", None)
        self.range_left = None
        if left is None:
            return super().copyfile(source, outputfile)
        while left > 0:
            # Send in chunks of at most 64 KiB so large videos are never fully loaded into memory.
            chunk = source.read(min(64 * 1024, left))
            if not chunk:
                break
            try:
                outputfile.write(chunk)
            # The browser closed the connection (common while scrubbing video); stop quietly.
            except (BrokenPipeError, ConnectionResetError):
                break
            left -= len(chunk)

    def end_headers(self):
        """Advertise byte-range support on every response, then finish the headers."""
        self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    def log_message(self, fmt, *args):
        """Silence the per-request access log."""
        pass


def main():
    """Start the local web server for docs/ on the port given as the first argument (default 8420) and run until Ctrl+C."""
    # Optional first command-line argument is the port number.
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8420
    handler = partial(RangeHandler, directory=os.path.normpath(DOCS))
    # Bind to 127.0.0.1 only, so the site is reachable from this computer but not from the network.
    with ThreadingHTTPServer(("127.0.0.1", port), handler) as httpd:
        print(f"Serving docs/ at http://localhost:{port}  (Ctrl+C to stop)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
