"""Web interface for the four-pillar pipeline.

A tiny FastAPI app: it serves one HTML page and one streaming endpoint. All the
real work is main.run_pipeline() — the server just runs it on a worker thread
and forwards its progress messages to the browser as they happen.

Run:  python server.py         (or: uvicorn server:app --reload)
Then open http://127.0.0.1:8000
"""

from __future__ import annotations

import json
import queue
import threading
from pathlib import Path

import uvicorn
from fastapi import FastAPI
from fastapi.responses import FileResponse, StreamingResponse
from pydantic import BaseModel

from agents.base import AgentError
from main import run_pipeline

# The web application object; the decorators below attach URL handlers to it.
app = FastAPI(title="Four-Pillar Agents")
# Folder holding the HTML page (static/index.html), next to this file.
_STATIC = Path(__file__).parent / "static"


@app.get("/")
def index() -> FileResponse:
    """Serve the single-page UI."""
    return FileResponse(_STATIC / "index.html")


# Shape of the JSON the browser sends: {"request": "<the user's text>"}. A comment (not a docstring) is used here because
# pydantic would copy a docstring into the generated API documentation.
class RunRequest(BaseModel):
    request: str


@app.post("/api/run")
def run(body: RunRequest) -> StreamingResponse:
    """Run the pipeline, streaming newline-delimited JSON events:

        {"type": "progress", "message": "Routing…"}
        {"type": "result", "routed": [...], "outputs": {...}, "answer": "..."}
        {"type": "error", "message": "..."}
    """
    # Ignore empty input.
    user_message = body.request.strip()

    def stream():
        """Generator that yields one JSON line per event; StreamingResponse sends each line to the browser as soon as it is produced."""
        if not user_message:
            yield _line(type="error", message="Type a request first.")
            return

        # run_pipeline is blocking; run it on a thread and pipe its progress
        # callback into a queue that this generator drains in real time.
        events: queue.Queue = queue.Queue()
        box: dict = {}

        def worker():
            """Run the pipeline on a background thread; store its result or error in box, and always signal "done" at the end."""
            try:
                box["result"] = run_pipeline(
                    user_message,
                    progress=lambda msg: events.put(("progress", msg)),
                )
            except AgentError as e:
                box["error"] = str(e)
            except Exception as e:  # noqa: BLE001 — surface anything to the UI
                box["error"] = f"Unexpected error: {e}"
            finally:
                events.put(("done", None))

        # daemon=True so a stuck pipeline cannot keep the server from shutting down.
        threading.Thread(target=worker, daemon=True).start()

        # Forward progress messages to the browser until the worker reports it is done.
        while True:
            kind, payload = events.get()
            if kind == "done":
                break
            yield _line(type="progress", message=payload)

        # Finally send either the error or the full result.
        if "error" in box:
            yield _line(type="error", message=box["error"])
        else:
            r = box["result"]
            yield _line(
                type="result",
                routed=r.routed,
                outputs=r.outputs,
                answer=r.answer,
            )

    # application/x-ndjson = "newline-delimited JSON": one JSON object per line.
    return StreamingResponse(stream(), media_type="application/x-ndjson")


def _line(**obj) -> bytes:
    """Encode the keyword arguments as one JSON object followed by a newline, as bytes ready to send."""
    return (json.dumps(obj) + "\n").encode()


if __name__ == "__main__":
    # 127.0.0.1 means only this computer can reach the server.
    uvicorn.run(app, host="127.0.0.1", port=8000)
