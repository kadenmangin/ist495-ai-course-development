"""Runtime access to server/rubrics.json: loading, content hashes and the approval check.
Kept separate from rubrics_tool.py (the authoring tool) so the grading endpoint carries only what it needs."""
import hashlib
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
# Default location of the rubric data file.
RUBRICS_PATH = os.path.join(HERE, "rubrics.json")


def content_hash(entry):
    # Only these fields are fingerprinted; keys are sorted so the hash does not depend on dictionary order.
    """Return a SHA-256 fingerprint of the parts of a rubric entry that affect grading.

    The hash covers the question, reference answer, point settings and criteria, so changing any of them
    invalidates an earlier approval (see is_approved).
    """
    core = {k: entry[k] for k in ("question", "reference_answer", "max_points", "full_credit_at", "criteria")}
    return hashlib.sha256(json.dumps(core, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()


def is_approved(entry):
    """Approved AND unchanged since approval."""
    return entry.get("status") == "approved" and entry.get("approved_hash") == content_hash(entry)


def load(path=RUBRICS_PATH):
    """Return the rubric data from path. If the file does not exist, return an empty structure so the server still starts."""
    if not os.path.exists(path):
        return {"version": 1, "rubrics": {}}
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)
