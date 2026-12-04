#!/usr/bin/env bash
# One-time setup: creates a Python virtual environment in ./.venv, installs the Python packages, and installs the small
# JavaScript test tool (jsdom) that the course's widget tests use. Safe to run again.
# Works on macOS and Linux (on Windows use WSL). Needs Python 3.10+ ; Node 18+ is optional (only for the JavaScript tests).
set -e
cd "$(dirname "$0")"
PY="${PYTHON:-python3}"
"$PY" --version
"$PY" -m venv .venv
.venv/bin/python -m pip install --quiet --upgrade pip
.venv/bin/python -m pip install --quiet -r requirements.txt
if command -v npm >/dev/null 2>&1; then
  (cd generative_course/scripts/dev && npm install --silent)
else
  echo "Note: Node/npm not found. The site still builds and runs; only the JavaScript widget tests are skipped."
fi
echo "Setup finished. Next: ./run_generative_course.sh   or   ./run_agentic_course.sh"
