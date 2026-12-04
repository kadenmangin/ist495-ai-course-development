"""Where the crew finds things. Everything is relative to this repository, so it runs from any folder.

Override with environment variables (or .env): SAD_SOURCE_REPO (the generative course), SAD_PYTHON (the Python that runs
the course's own scripts), SAD_CREW_MODEL (which Claude model the CrewAI crew uses).
"""
import os
import sys
from pathlib import Path

from dotenv import load_dotenv

# CREW_ROOT is the agentic_course folder: this file is agentic_course/sad_crew/config.py, so go up two levels.
CREW_ROOT = Path(__file__).resolve().parent.parent
# Read optional settings (such as the API key) from agentic_course/.env. That file is private and never published.
load_dotenv(CREW_ROOT / ".env")

# The generative course: this repository's sibling folder generative_course/ unless SAD_SOURCE_REPO says otherwise.
SOURCE_REPO = Path(os.environ.get("SAD_SOURCE_REPO", CREW_ROOT.parent / "generative_course")).resolve()
# The Python that runs the course's own scripts (build_pages, lecture_check, ...). Default: the Python running this crew,
# so install both requirements files into one virtual environment (see the README).
SOURCE_PY = Path(os.environ.get("SAD_PYTHON", sys.executable))
# Scratch copies of the course live here, one folder per job (workspaces/<job>/).
WORKSPACES = CREW_ROOT / "workspaces"
# One folder per run, holding its logs and report.json (the verifier's result).
RUNS = CREW_ROOT / "runs"
# The model the CrewAI author and reviewer use. The date-free alias can be changed without editing code.
MODEL = os.environ.get("SAD_CREW_MODEL", "anthropic/claude-sonnet-5-5")

# Never copied into a scratch workspace: secrets, history, environments, and the large video files.
COPY_IGNORE = (".git", ".env", ".env.*", ".venv", "node_modules", "media", "__pycache__", ".pytest_cache", "reports")
