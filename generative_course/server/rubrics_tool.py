#!/usr/bin/env python3
"""Build, review and approve the server-only rubrics for AI-graded written quiz questions.

    python3 server/rubrics_tool.py build            # (re)generate server/rubrics.json from the banks + rubric_criteria.py
    python3 server/rubrics_tool.py review           # write server/RUBRICS_REVIEW.md, a readable sheet to check before approving
    python3 server/rubrics_tool.py list             # id, status, number of criteria
    python3 server/rubrics_tool.py approve --all    # or --id week-03-quiz/w03-q05-v1, or --bank week-03-quiz
    python3 server/rubrics_tool.py check            # validate the file and exit 1 on a problem

Every rubric starts as a DRAFT. The grading endpoint refuses draft rubrics unless ALLOW_DRAFT_RUBRICS=1 is set
(for local testing). Approval is tied to a hash of the rubric's content: if you edit a rubric (or the model answer
it is built from) its approval lapses until you approve it again.

server/ is never published (only docs/ is), and rubrics are never sent to the browser.
"""
import argparse
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, ".."))
# Paths: the readable review sheet written by 'review', and the folder of weekly quiz question banks.
# MAX_POINTS is the point total of every written-answer rubric.
REVIEW_PATH = os.path.join(HERE, "RUBRICS_REVIEW.md")
BANK_DIR = os.path.join(REPO, "course", "quizbank")
MAX_POINTS = 10

# Import sibling modules by name even when this file is run from another folder.
sys.path.insert(0, HERE)
from rubric_criteria import CRITERIA  # noqa: E402
from rubric_store import RUBRICS_PATH, content_hash, is_approved, load  # noqa: E402


class RubricError(Exception):
    """Raised for a problem in the rubric source data (for example a wrong number of criteria); the command line prints it and exits with status 2."""
    pass


def split_points(n):
    """Whole-number criterion points that add up to MAX_POINTS for 3 to 5 criteria."""
    # Points per criterion, by number of criteria; each list adds up to MAX_POINTS (10), with earlier criteria weighted slightly more.
    table = {3: [4, 3, 3], 4: [3, 3, 2, 2], 5: [2, 2, 2, 2, 2]}
    if n not in table:
        raise RubricError(f"a rubric needs 3 to 5 criteria, got {n}")
    return table[n]


def clean_reference(text):
    """Turn a quiz bank's model answer into plain reference text: drop HTML tags, drop a trailing 'See Week ...' pointer and collapse whitespace."""
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"\s*See Week.*$", "", text)
    return re.sub(r"\s+", " ", text).strip()


def quiz_short_variants():
    """{question id: (bank id, item, variant)} for every short-answer variant in the weekly quizzes."""
    out = {}
    for path in sorted(glob.glob(os.path.join(BANK_DIR, "week-*.json"))):
        # Each weekly bank file lists question items; only quizzes (not exams) and only 'short' (written) items are used.
        bank = json.load(open(path, encoding="utf-8"))
        if bank.get("kind") != "quiz":
            continue
        for item in bank["items"]:
            if item["type"] != "short":
                continue
            for v in item["variants"]:
                out[f"{bank['id']}/{v['id']}"] = (bank["id"], item, v)
    return out


def build_entries():
    """Create a draft rubric entry for every written-answer question variant in the quiz banks.

    The criteria come from rubric_criteria.py and the question and reference answer from the bank itself.
    Raises RubricError if the criteria file and the banks disagree. Returns {question id: entry}.
    """
    variants = quiz_short_variants()
    # Both directions are checked: banks with no criteria, and criteria for questions that no longer exist.
    missing = sorted(set(variants) - set(CRITERIA))
    extra = sorted(set(CRITERIA) - set(variants))
    if missing or extra:
        raise RubricError(f"rubric_criteria.py out of step with the banks: missing {missing}, unknown {extra}")
    entries = {}
    for qid, (bank_id, item, v) in variants.items():
        crit = CRITERIA[qid]
        pts = split_points(len(crit))
        groups = len(v["grading"]["groups"])
        if groups != len(crit):
            raise RubricError(f"{qid}: {len(crit)} criteria but the bank has {groups} key-idea groups")
        # The bank's keyword grading says how many key ideas earn full marks; that rule is reused below.
        full = v["grading"].get("full") or groups
        entry = {
            "status": "draft",
            "source": {"bank": bank_id, "item": item["id"], "variant": v["id"]},
            "question": v["prompt"],
            "reference_answer": clean_reference(v["model"]),
            "max_points": MAX_POINTS,
            # the course's existing rule "full credit needs N of the key ideas" is kept: that many ideas earns the full item
            # Rubric points at which the quiz item earns full credit, rounded to the nearest half point.
            "full_credit_at": round(MAX_POINTS * full / groups * 2) / 2,
            "criteria": [{"name": n, "points": p, "full_credit": d} for (n, d), p in zip(crit, pts)],
        }
        # Fingerprint of the content, so a later approval can be tied to exactly this text.
        entry["content_hash"] = content_hash(entry)
        entries[qid] = entry
    return entries


def save(data, path=RUBRICS_PATH):
    """Write the rubric data to path as readable JSON (non-ASCII text kept as is) ending with a newline."""
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(data, fh, indent=1, ensure_ascii=False)
        fh.write("\n")


def build(path=RUBRICS_PATH):
    """Regenerate the file. An approval is kept only if the rubric's content is unchanged."""
    old = load(path).get("rubrics", {})
    new = build_entries()
    for qid, e in new.items():
        prev = old.get(qid)
        # Keep an earlier approval only if the rubric's content has not changed since it was approved.
        if prev and prev.get("status") == "approved" and prev.get("approved_hash") == e["content_hash"]:
            e["status"], e["approved_hash"] = "approved", prev["approved_hash"]
    save({"version": 1, "note": "Server-only. Never published, never sent to the browser.", "rubrics": new}, path)
    return new


def check(path=RUBRICS_PATH):
    """Validate the rubric file and return a list of problem descriptions (empty when everything is fine).

    Checks: 3 to 5 criteria, points add up to max_points, question and reference present, approvals still valid,
    and full_credit_at within range.
    """
    problems = []
    data = load(path)
    for qid, e in data.get("rubrics", {}).items():
        n = len(e.get("criteria", []))
        if not 3 <= n <= 5:
            problems.append(f"{qid}: {n} criteria (need 3 to 5)")
        if sum(c["points"] for c in e.get("criteria", [])) != e.get("max_points"):
            problems.append(f"{qid}: criteria points do not add up to max_points")
        if not e.get("reference_answer") or not e.get("question"):
            problems.append(f"{qid}: missing question or reference answer")
        if e.get("status") == "approved" and not is_approved(e):
            problems.append(f"{qid}: marked approved but changed since approval")
        if not 0 < e.get("full_credit_at", 0) <= e.get("max_points", 0):
            problems.append(f"{qid}: full_credit_at out of range")
    return problems


def approve(ids=None, bank=None, everything=False, path=RUBRICS_PATH):
    """Mark rubrics as approved and return how many were changed.

    Select them with ids (a list of question ids), bank (a quiz bank id) or everything=True. The approval
    stores the current content hash, so it lapses if the rubric is later edited.
    """
    data = load(path)
    n = 0
    for qid, e in data["rubrics"].items():
        if everything or (ids and qid in ids) or (bank and e["source"]["bank"] == bank):
            e["status"], e["approved_hash"] = "approved", content_hash(e)
            n += 1
    save(data, path)
    return n


def review_markdown(data):
    """Return a markdown review sheet showing each rubric's question, reference answer and criteria table, for a human to read before approving."""
    lines = ["# Written-question rubrics: review sheet", "",
             "Generated from `rubric_criteria.py` and the quiz banks. **Nothing here has been approved.** Each rubric is a draft until you run "
             "`python3 server/rubrics_tool.py approve ...`. Every rubric totals 10 points; the reference answer is each variant's own model answer.", ""]
    for qid, e in data["rubrics"].items():
        lines += [f"## {qid}  ({e['status']})", "", f"**Question:** {e['question']}", "", f"**Reference answer:** {e['reference_answer']}", "",
                  f"**Full quiz credit at:** {e['full_credit_at']:g} of {e['max_points']} rubric points", "",
                  "| Criterion | Pts | Full credit looks like |", "|---|---:|---|"]
        lines += [f"| {c['name']} | {c['points']} | {c['full_credit']} |" for c in e["criteria"]]
        lines.append("")
    return "\n".join(lines)


def main(argv=None):
    # The module docstring doubles as the --help text.
    """Command-line entry point. argv defaults to sys.argv.

    Subcommands: build, review, list, approve and check (see the module docstring). Returns the exit status:
    0 success, 1 for problems found by 'check', 2 for a RubricError.
    """
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=["build", "review", "list", "approve", "check"])
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--id", action="append")
    ap.add_argument("--bank")
    args = ap.parse_args(argv)
    try:
        if args.command == "build":
            e = build()
            print(f"wrote {len(e)} rubric(s) to server/rubrics.json (status: draft unless previously approved and unchanged)")
        elif args.command == "review":
            with open(REVIEW_PATH, "w", encoding="utf-8") as fh:
                fh.write(review_markdown(load()))
            print("wrote server/RUBRICS_REVIEW.md")
        elif args.command == "list":
            for qid, e in load()["rubrics"].items():
                print(f"{qid:34} {'approved' if is_approved(e) else e['status']:9} {len(e['criteria'])} criteria")
        elif args.command == "approve":
            if not (args.all or args.id or args.bank):
                ap.error("approve needs --all, --id ID or --bank BANK")
            print(f"approved {approve(args.id, args.bank, args.all)} rubric(s)")
        else:
            problems = check()
            for p in problems:
                print("PROBLEM:", p)
            print(f"{len(load()['rubrics'])} rubric(s) checked, {len(problems)} problem(s)")
            return 1 if problems else 0
    except RubricError as e:
        print(f"error: {e}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
