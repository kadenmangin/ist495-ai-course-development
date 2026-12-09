#!/usr/bin/env bash
# One-time setup: creates a Python virtual environment in ./.venv, installs the Python packages, and installs the small
# JavaScript test tool (jsdom) that the course's widget tests use. Safe to run again.
# Works on macOS and Linux (on Windows use WSL). Needs Python 3.10+ ; Node 18+ is optional (only for the JavaScript tests).
set -e
cd "$(dirname "$0")"

# The pinned packages need Python 3.10 or newer, but the Python that ships with macOS is 3.9. So instead of just
# trusting "python3", look for a new enough Python. A Python you name yourself (PYTHON=/path/to/python3 ./setup.sh) is tried first.
# Each candidate is accepted only if it exists and reports a version of 3.10 or higher.
find_python() {
  for candidate in "${PYTHON:-}" python3.14 python3.13 python3.12 python3.11 python3.10 python3 python; do
    [ -n "$candidate" ] || continue
    command -v "$candidate" >/dev/null 2>&1 || continue
    if "$candidate" -c 'import sys; sys.exit(0 if sys.version_info >= (3, 10) else 1)' 2>/dev/null; then
      echo "$candidate"
      return 0
    fi
  done
  return 1
}

if ! PY="$(find_python)"; then
  echo "ERROR: this project needs Python 3.10 or newer, and none was found on this computer." >&2
  echo "       (The Python built into macOS is version 3.9, which is too old.)" >&2
  echo "Fix: install Python from https://www.python.org/downloads/ , open a NEW terminal window, and run ./setup.sh again." >&2
  echo "     If Python is installed somewhere unusual, run:  PYTHON=/path/to/python3 ./setup.sh" >&2
  exit 1
fi
echo "Using $PY"
"$PY" --version

# Create the virtual environment. On Ubuntu/Debian this step fails until the "venv" package is installed.
"$PY" -m venv .venv || {
  echo "ERROR: could not create the virtual environment." >&2
  echo "       On Ubuntu or Debian, run:  sudo apt install python3-venv   and then ./setup.sh again." >&2
  exit 1
}
.venv/bin/python -m pip install --quiet --upgrade pip
.venv/bin/python -m pip install --quiet -r requirements.txt
if command -v npm >/dev/null 2>&1; then
  (cd generative_course/scripts/dev && npm install --silent)
else
  echo "Note: Node/npm not found. The site still builds and runs; only the JavaScript widget tests are skipped."
fi
echo "Setup finished. Next: ./run_generative_course.sh   or   ./run_agentic_course.sh"
