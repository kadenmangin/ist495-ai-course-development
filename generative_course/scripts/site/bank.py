#!/usr/bin/env python3
"""Load and validate the quiz/exam item banks in course/quizbank/*.json.

Usage:
  python3 scripts/site/bank.py              # validate every bank that exists
  python3 scripts/site/bank.py week-04 final
Exit code 1 if any bank has errors.

Bank format: see course/AUTHORING.md section 'Quiz and exam banks'."""
import glob
import json
import os
import re
import sys

# Allow importing sibling modules (plan, common, lectures) when this file is run directly.
sys.path.insert(0, os.path.dirname(__file__))
import plan  # noqa: E402
from common import BANK_DIR, EM_DASH, LECTURES, read, read_json  # noqa: E402
from lectures import anchors  # noqa: E402

# Allowed question types: multiple choice, multiple select, numeric, short answer.
TYPES = {"mc", "multi", "numeric", "short"}
# Allowed difficulty labels (levels of Bloom's taxonomy used in this course).
DIFFS = {"Recall", "Comprehension", "Application", "Analysis"}
# Rejects answer options such as "all of the above" or "both A and B", which break when options are shuffled.
BAD_OPTION = re.compile(r"\b(all|none) of the above\b|\bboth [a-e] and [a-e]\b|\ball of these\b|\bnone of these\b",
                        re.I)


def bank_files():
    """Return the sorted paths of every bank JSON file in course/quizbank/."""
    return sorted(glob.glob(os.path.join(BANK_DIR, "*.json")))


def load(name):
    """Load one bank by name (for example "week-04" or "final")."""
    return read_json(os.path.join(BANK_DIR, f"{name}.json"))


def load_all():
    """Load every bank and return {bank name: bank dict}."""
    return {os.path.splitext(os.path.basename(p))[0]: read_json(p) for p in bank_files()}


def lecture_anchor_index():
    """{page: set(anchor ids)} for every lecture file that exists."""
    out = {}
    for lec in plan.lectures():
        p = os.path.join(LECTURES, f"{lec['page']}.md")
        if os.path.exists(p):
            out[lec["page"]] = anchors(read(p))
    return out


def strip_tags(s):
    """Remove HTML tags from text (None becomes empty), so only the visible words are checked."""
    return re.sub(r"<[^>]+>", " ", s or "")


def check_variant(item, v, where, errs):
    """Validate one variant (one wording of a question) and append any problems to errs.

    item: the parent question. v: the variant dict. where: a label such as "q3/v1" used in messages. Rules depend on the item type (options, answer shape, numeric tolerance, short-answer keyword groups).
    """
    t = item["type"]
    if not v.get("id"):
        errs.append(f"{where}: variant missing id")
    if not strip_tags(v.get("prompt", "")).strip():
        errs.append(f"{where}: empty prompt")
    if not strip_tags(v.get("explain", "")).strip():
        errs.append(f"{where}: missing explain (a short explanation that cites the lecture section)")
    if t in ("mc", "multi"):
        opts = v.get("options", [])
        ids = [o.get("id") for o in opts]
        texts = [strip_tags(o.get("t", "")).strip().lower() for o in opts]
        # Options must be unique, non-empty, and 3 to 6 in number.
        if not 3 <= len(opts) <= 6:
            errs.append(f"{where}: needs 3 to 6 options (has {len(opts)})")
        if len(set(ids)) != len(ids) or not all(ids):
            errs.append(f"{where}: option ids must be unique and non-empty")
        if len(set(texts)) != len(texts):
            errs.append(f"{where}: duplicate option text")
        if any(not x for x in texts):
            errs.append(f"{where}: empty option text")
        for tx in texts:
            if BAD_OPTION.search(tx):
                errs.append(f"{where}: options like 'all of the above' break shuffling: {tx[:40]}")
        ans = v.get("answer")
        if t == "mc":
            if not isinstance(ans, str) or ans not in ids:
                errs.append(f"{where}: mc answer must be exactly one option id")
        else:
            # A multiple-select answer needs at least two correct options, but not every option (that would be a giveaway).
            if not isinstance(ans, list) or len(ans) < 2 or len(ans) >= len(ids) or not set(ans) <= set(ids) \
                    or len(set(ans)) != len(ans):
                errs.append(f"{where}: multi answer must be a list of 2+ option ids (not all of them)")
        # Optional per-option feedback must refer to real option ids.
        fb = v.get("feedback")
        if fb is not None and not set(fb) <= set(ids):
            errs.append(f"{where}: feedback keys must be option ids")
    elif t == "numeric":
        if not isinstance(v.get("answer"), (int, float)) or isinstance(v.get("answer"), bool):
            errs.append(f"{where}: numeric answer must be a number")
        if not isinstance(v.get("tolerance", 0), (int, float)) or v.get("tolerance", 0) < 0:
            errs.append(f"{where}: tolerance must be a number >= 0")
        if "unit" not in v:
            errs.append(f"{where}: numeric needs a 'unit' (use \"\" for unitless)")
    elif t == "short":
        # Short answers are graded by keyword groups: each group is a list of synonyms, and "full" is how many groups earn full marks.
        g = v.get("grading", {})
        groups = g.get("groups", [])
        if len(groups) < 2 or any(not isinstance(x, list) or not x for x in groups):
            errs.append(f"{where}: short grading needs 2+ keyword groups (each a non-empty list of synonyms)")
        full = g.get("full")
        if not isinstance(full, int) or not 1 <= full <= max(len(groups), 1):
            errs.append(f"{where}: grading.full must be an int between 1 and the number of groups")
        # review_min: the fewest groups matched for the answer to be flagged for human review instead of scored zero.
        rm = g.get("review_min", 1)
        if not isinstance(rm, int) or rm < 1 or (isinstance(full, int) and rm > full):
            errs.append(f"{where}: grading.review_min must be an int from 1 to grading.full")
        if not strip_tags(v.get("model", "")).strip():
            errs.append(f"{where}: short items need a 'model' answer")


def check_bank(name, bank, anchor_index=None):
    """Validate a whole bank and return a list of error strings (empty means valid).

    Checks item ids, types, points, difficulty, learning objective, week, the lecture reference (ref), variant counts, banned content, and the quiz or exam scoring rules. anchor_index, when given, lets it confirm each ref points to a real heading.
    """
    errs = []
    kind = bank.get("kind")
    if kind not in ("quiz", "exam"):
        errs.append("kind must be 'quiz' or 'exam'")
    if not bank.get("id") or not bank.get("title"):
        errs.append("bank needs id and title")
    items = bank.get("items", [])
    if not items:
        return errs + ["no items"]
    seen = set()
    for it in items:
        where = it.get("id", "?")
        if where in seen:
            errs.append(f"{where}: duplicate item id")
        seen.add(where)
        if it.get("type") not in TYPES:
            errs.append(f"{where}: type must be one of {sorted(TYPES)}")
            continue
        if not isinstance(it.get("points"), (int, float)) or it["points"] <= 0:
            errs.append(f"{where}: points must be a positive number")
        if it.get("difficulty") not in DIFFS:
            errs.append(f"{where}: difficulty must be one of {sorted(DIFFS)}")
        if not re.fullmatch(r"CO-\d+", it.get("objective", "")) or it["objective"] not in plan.objectives():
            errs.append(f"{where}: objective must be a valid CO-n")
        wk = it.get("week")
        if not isinstance(wk, int) or not 1 <= wk <= plan.n_weeks():
            errs.append(f"{where}: week must be 1..{plan.n_weeks()}")
        ref = it.get("ref", "")
        # A ref looks like week-04-a#some-heading: a lecture page, then an anchor on it.
        m = re.fullmatch(r"(week-\d\d-[ab])#([\w-]+)", ref)
        if not m:
            errs.append(f"{where}: ref must look like 'week-04-a#anchor'")
        elif anchor_index is not None:
            if m.group(1) not in anchor_index:
                errs.append(f"{where}: ref lecture {m.group(1)} does not exist")
            elif m.group(2) not in anchor_index[m.group(1)]:
                errs.append(f"{where}: ref anchor #{m.group(2)} not found in {m.group(1)}")
        if kind == "quiz" and it.get("week") != bank.get("week") and bank.get("week"):
            # quizzes cover the two lectures of their own week
            errs.append(f"{where}: quiz item week {it.get('week')} != quiz week {bank.get('week')}")
        vs = it.get("variants", [])
        if not 2 <= len(vs) <= 3:
            errs.append(f"{where}: needs 2 or 3 variants (has {len(vs)})")
        vids = [v.get("id") for v in vs]
        if len(set(vids)) != len(vids):
            errs.append(f"{where}: duplicate variant ids")
        prompts = [strip_tags(v.get("prompt", "")).strip() + strip_tags(v.get("context", "")).strip() for v in vs]
        if len(set(prompts)) != len(prompts):
            errs.append(f"{where}: two variants have identical prompt and context")
        for v in vs:
            check_variant(it, v, f"{where}/{v.get('id', '?')}", errs)
    # Whole-bank text checks: style rule (no em dash) and leftover placeholder text.
    blob = json.dumps(bank, ensure_ascii=False)
    if EM_DASH in blob:
        errs.append("bank contains an em dash (style rule: none)")
    if re.search(r"\bTODO\b|lorem ipsum|\bTBD\b", blob, re.I):
        errs.append("bank contains TODO, TBD or lorem ipsum")
    # Total points across all items; quizzes must sum to 10 and exams to 100.
    total = sum(i.get("points", 0) for i in items if isinstance(i.get("points"), (int, float)))
    # Quizzes: about 10 items (9 to 11) worth 10 points in total.
    if kind == "quiz":
        n = len(items)
        if not 9 <= n <= 11:
            errs.append(f"quiz has {n} items (need about 10: 9 to 11)")
        if abs(total - 10) > 0.01:
            errs.append(f"quiz points sum to {total} (need 10)")
    elif kind == "exam":
        if abs(total - 100) > 0.01:
            errs.append(f"exam points sum to {total} (need 100)")
        # The exam's target item count comes from plan.json; allow a tolerance of 4 items or 10 percent, whichever is larger.
        target = plan.load()["exams"].get(bank.get("id"), {}).get("target_items")
        if target and abs(len(items) - target) > max(4, target * 0.1):
            errs.append(f"exam has {len(items)} items (target about {target})")
        # The final is cumulative but weighted toward the late weeks; check that share is within 5 percentage points of the plan.
        if bank.get("id") == "final":
            late = plan.load()["exams"]["final"]
            lo, hi = late["late_weeks"]
            share = sum(i["points"] for i in items if lo <= i.get("week", 0) <= hi) / (total or 1)
            if abs(share - late["late_weight"]) > 0.05:
                errs.append(f"final weights Weeks {lo}-{hi} at {share:.0%} of points (target {late['late_weight']:.0%} +/- 5)")
        # Every midterm item must come from the weeks the midterm covers.
        if bank.get("id") == "midterm":
            lo, hi = plan.load()["exams"]["midterm"]["covers_weeks"]
            for i in items:
                if not lo <= i.get("week", 0) <= hi:
                    errs.append(f"{i.get('id')}: midterm items must come from Weeks {lo}-{hi}")
    return errs


def expected_names():
    """Names of all banks the course should have: one quiz per quiz week, plus midterm and final."""
    names = [f"week-{w:02d}" for w in plan.quiz_weeks()] + ["midterm", "final"]
    return names


def main(argv):
    """Validate the named banks (or all banks when none are named), print one line per bank, and return 1 if any has errors, otherwise 0."""
    # Command-line names, ignoring --options; default is every bank on disk.
    names = [a for a in argv if not a.startswith("--")] or [os.path.splitext(os.path.basename(p))[0] for p in bank_files()]
    anchor_index = lecture_anchor_index()
    bad = 0
    for name in names:
        path = os.path.join(BANK_DIR, f"{name}.json")
        if not os.path.exists(path):
            print(f"MISSING {name}")
            bad += 1
            continue
        try:
            bank = read_json(path)
        except ValueError as e:
            print(f"ERR {name}: invalid JSON: {e}")
            bad += 1
            continue
        errs = check_bank(name, bank, anchor_index)
        n = len(bank.get("items", []))
        nv = sum(len(i.get("variants", [])) for i in bank.get("items", []))
        print(f"{'OK ' if not errs else 'ERR'} {name}: {n} items, {nv} variants")
        for e in errs:
            print(f"      - {e}")
        bad += bool(errs)
    print(f"{len(names)} bank(s) checked, {bad} with errors.")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
