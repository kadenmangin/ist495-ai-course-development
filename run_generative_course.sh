#!/usr/bin/env bash
# Builds the GENERATIVE IST 420 course site from its source files and serves it at http://localhost:8420
# (the course you built by prompting AI). Needs ./setup.sh to have been run once. Stop with Ctrl+C.
set -e
cd "$(dirname "$0")/generative_course"
PY=../.venv/bin/python
# Fetch the lecture videos from this repository's Releases (one time; skipped if already there or if SKIP_VIDEOS is set).
[ -n "$SKIP_VIDEOS" ] || $PY ../download_videos.py || echo "WARNING: the videos were not downloaded, so the video players will be empty. Run ../download_videos.py again later."
$PY scripts/site/sync_course.py        # refresh the syllabus tables from course/plan.json
$PY scripts/site/build_pages.py        # lectures, week pages, assignments, labs, hub
$PY scripts/site/build_quizzes.py      # quizzes and exams
$PY scripts/site/check_links.py        # every internal link must resolve
echo "Open http://localhost:8420  (Ctrl+C to stop)"
exec $PY server/dev_server.py 8420     # serves the site; the AI-grading/drop-box endpoints answer politely without an API key
