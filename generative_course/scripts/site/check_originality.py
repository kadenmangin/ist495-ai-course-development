#!/usr/bin/env python3
"""Fail when published course text shares long runs of words with the instructor's
reference material, or names the instructor or the real course section.

Compares lecture pages, scripts and quiz banks against reference/ (local only,
gitignored). Skips quietly when reference/ is absent.

Usage:  python3 scripts/site/check_originality.py [lecture ids...] [--n 8]"""
import glob
import os
import re
import sys

# Allow importing sibling modules (plan, common) when this file is run directly.
sys.path.insert(0, os.path.dirname(__file__))
import plan
from common import BANK_DIR, LECTURES, REPO, SCRIPTS_DIR, read

# reference/ holds the instructor's own material. It is local only and git-ignored, so it is never published.
REF = os.path.join(REPO, "reference")
# Case-insensitive patterns that must not appear in published text: the instructor's surname, the real course code, the real term and the real course title.
FORBIDDEN = [r"sabaghian", r"\bETI\s*420\b", r"spring\s+2026", r"fundamentals of systems and enterprise integration"]


def words(text):
    """Split text into lower-case words (letters, digits and apostrophes only)."""
    return re.findall(r"[a-z0-9']+", text.lower())


def shingles(ws, n):
    """Return the set of every run of n consecutive words, each joined into one string (overlapping n-grams). Comparing these sets finds copied passages."""
    return {" ".join(ws[i:i + n]) for i in range(len(ws) - n + 1)}


def reference_index(n):
    """Build {n-word run: name of the reference file it came from} for every reference deck text and the instructor's notes."""
    idx = {}
    for p in glob.glob(os.path.join(REF, "class_decks", "*.txt")) + [os.path.join(REF, "my_notes.txt")]:
        if os.path.exists(p):
            for s in shingles(words(read(p)), n):
                # setdefault keeps the first source file seen for each run.
                idx.setdefault(s, os.path.basename(p))
    return idx


def targets(ids):
    """List the files to check: the lecture pages and scripts (all, or only the given lecture ids), plus every quiz bank when no ids are given."""
    out = []
    for lec in plan.lectures():
        if ids and lec["id"] not in ids:
            continue
        for p in (os.path.join(LECTURES, f"{lec['page']}.md"),
                  os.path.join(SCRIPTS_DIR, f"{lec['page']}-script.md")):
            if os.path.exists(p):
                out.append(p)
    if not ids:
        out += glob.glob(os.path.join(BANK_DIR, "*.json"))
    return out


def main(argv):
    """Run the originality check and return 1 if any file has a problem, otherwise 0.

    argv: command-line arguments. Optional lecture ids like 4b limit the check; --n sets the shared-run length in words (default 8). Skips quietly when reference/ is absent.
    """
    # Default length (in words) of a shared run that counts as copying.
    n = 8
    if "--n" in argv:
        n = int(argv[argv.index("--n") + 1])
    # Lecture ids look like 4b or 12a.
    ids = [a for a in argv if re.fullmatch(r"\d+[ab]", a)]
    if not os.path.isdir(REF):
        print("reference/ not present; originality check skipped")
        return 0
    idx = reference_index(n)
    bad = 0
    for p in targets(ids):
        text = read(p)
        probs = []
        # Check for names or branding that should never be published.
        for pat in FORBIDDEN:
            if re.search(pat, text, re.I):
                probs.append(f"forbidden name or branding: /{pat}/")
        ws = words(text)
        # Positions in this text where an n-word run also appears in the reference material.
        hits = [(i, idx[" ".join(ws[i:i + n])]) for i in range(len(ws) - n + 1) if " ".join(ws[i:i + n]) in idx]
        # Merge overlapping hits into continuous runs: [start, end, source]. Consecutive positions belong to the same run; -99 means no previous hit.
        runs, last = [], -99
        for i, src in hits:
            if i > last + 1:
                runs.append([i, i, src])
            else:
                runs[-1][1] = i
            last = i
        # Report at most six runs per file; a run from position a to b covers (b - a + n) words.
        for a, b, src in runs[:6]:
            probs.append(f"shares {b - a + n} words with {src}: \"{' '.join(ws[a:b + n])[:110]}\"")
        rel = os.path.relpath(p, REPO)
        print(f"{'OK ' if not probs else 'ERR'} {rel}")
        for pr in probs:
            print("      - " + pr)
        bad += bool(probs)
    print(f"{len(targets(ids))} file(s) checked against reference text, {bad} with problems.")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
