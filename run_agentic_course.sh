#!/usr/bin/env bash
# Builds the AGENTIC IST 420 course site ("Agentic Created") from the files the AI agents wrote (saved in
# agentic_course/swarm/out) and serves it at http://localhost:8440, plus the live agent dashboard at http://localhost:8450.
# No API key needed: this replays the saved agent output. Needs ./setup.sh to have been run once. Stop with Ctrl+C.
set -e
cd "$(dirname "$0")/agentic_course"
PY=../.venv/bin/python
# Fetch the lecture videos from this repository's Releases (one time; skipped if already there or if SKIP_VIDEOS is set).
[ -n "$SKIP_VIDEOS" ] || $PY ../download_videos.py || echo "WARNING: the videos were not downloaded, so the video players will be empty. Run ../download_videos.py again later."
$PY assemble_site.py --check           # copies the agents' files into a scratch copy of the course, builds it, serves it on 8440
echo "Agentic Created site: http://localhost:8440   Agent dashboard: http://localhost:8450  (Ctrl+C to stop the dashboard)"
exec $PY dashboard.py 8450
