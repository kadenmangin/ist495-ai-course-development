"""Build the machine-readable grading files for every lab and assignment.

Private files go to grading/keys/<week>-<item>.json (outside docs/, so they are never deployed).
They are derived from the course text. Rubrics are copied, not rewritten:
  - assignments: the "## Grading rubric" table (criteria, points, level descriptions) and the Part text
  - labs: rubric.md (autograder, code quality and write-up tables, common deductions)

A grading file has
  objective   number | choice | short items with accepted answers or a tolerance, and points
  autograder  for labs: the pytest run that scores the objective part (not run by the AI grader)
  written     items with a prompt and rubric criteria (points, what full credit looks like)

Today no lab or assignment has objective (number/choice/short) items: assignments are written deliverables
and labs are graded by pytest. The objective format, its public file and the browser check are built and
tested so such items can be added later, but none are invented here.

Public objective files (docs/assets/grading/<id>.json) hold question ids, prompts, points and either a
tolerance range (number) or SHA-256 hashes (choice, short). They are written only for items that have
objective questions. A client-side check can always be inspected and reverse-engineered by someone who
reads the file; it is a convenience for self-checking, not security.

Usage:  python3 scripts/site/gradingfiles.py
"""
import hashlib
import json
import os
import re
import sys

# Allow importing sibling modules (plan, common, rubrics) when this file is run directly.
sys.path.insert(0, os.path.dirname(__file__))
import plan  # noqa: E402
from common import COURSE, DOCS, REPO, read  # noqa: E402
from rubrics import parse_rubric_table  # noqa: E402

# Version number written into every grading file, so readers can detect format changes.
SCHEMA = 1
# Private grading keys live outside docs/ so they are never published; the public objective files go inside docs/.
GRADING_DIR = os.path.join(REPO, "grading")
KEYS_DIR = os.path.join(GRADING_DIR, "keys")
PUBLIC_DIR = os.path.join(DOCS, "assets", "grading")
# Question kinds that can be checked automatically: a number, a multiple choice, a short phrase.
OBJECTIVE_TYPES = ("number", "choice", "short")
# The shared case text, given to the AI grader as background for every assignment.
CASE_PACKET = "course/assignments/CASE-pulse-fitness.md"

# Warning stored in each public file: anyone can read it, so it is not secure.
PUBLIC_NOTE = ("Client-side check. Anyone who opens this file can inspect it, so it is for self-checking only "
               "and is not secure. Official grades are in Canvas.")


class GradingFileError(Exception):
    """Raised when course text or a rubric cannot be turned into a valid grading file (missing section, totals that do not add up, malformed item)."""
    pass


# ------------------------------------------------------------------ objective items ---
def normalize_answer(text):
    """Lowercase, trim, collapse whitespace, drop surrounding punctuation. Must match docs/assets/objective-check.js."""
    # Collapse runs of whitespace into single spaces, after trimming and lower-casing.
    s = re.sub(r"\s+", " ", str(text).strip().lower())
    # Strip punctuation and spaces from both ends.
    return re.sub(r"^[\s.,;:!?'\"()\[\]-]+|[\s.,;:!?'\"()\[\]-]+$", "", s)


def answer_hash(item_id, answer):
    """SHA-256 of the item id plus the normalised answer. Including the id means the same answer hashes differently for different questions."""
    return hashlib.sha256(f"{item_id}:{normalize_answer(answer)}".encode("utf-8")).hexdigest()


def validate_objective(items):
    """Raise GradingFileError on a malformed objective item list."""
    seen = set()
    for it in items:
        where = f"objective item {it.get('id')!r}"
        if not it.get("id") or it["id"] in seen:
            raise GradingFileError(f"{where}: needs a unique id")
        seen.add(it["id"])
        if it.get("type") not in OBJECTIVE_TYPES:
            raise GradingFileError(f"{where}: type must be one of {OBJECTIVE_TYPES}")
        if not isinstance(it.get("points"), (int, float)) or it["points"] <= 0:
            raise GradingFileError(f"{where}: points must be a positive number")
        if not it.get("prompt"):
            raise GradingFileError(f"{where}: needs a prompt")
        if it["type"] == "number":
            if not isinstance(it.get("answer"), (int, float)):
                raise GradingFileError(f"{where}: number items need a numeric answer")
            if not (isinstance(it.get("tolerance", 0), (int, float)) and it.get("tolerance", 0) >= 0):
                raise GradingFileError(f"{where}: tolerance must be >= 0")
        else:
            acc = it.get("accepted")
            if not acc or not all(isinstance(a, str) and a.strip() for a in acc):
                raise GradingFileError(f"{where}: needs a non-empty list of accepted answers")
            if it["type"] == "choice" and not it.get("choices"):
                raise GradingFileError(f"{where}: choice items need a list of choices")


def public_view(grading_id, objective):
    """The public, client-side file for a list of objective items: no accepted answers, only a tolerance range
    (number) or hashes (choice, short)."""
    validate_objective(objective)
    items = []
    for it in objective:
        pub = {"id": it["id"], "type": it["type"], "prompt": it["prompt"], "points": it["points"]}
        if it["type"] == "number":
            tol = it.get("tolerance", 0)
            pub["check"] = {"kind": "range", "min": it["answer"] - tol, "max": it["answer"] + tol}
        else:
            pub["check"] = {"kind": "hash", "algorithm": "sha256", "hashes": sorted({answer_hash(it["id"], a) for a in it["accepted"]})}
            if it["type"] == "choice":
                pub["choices"] = it["choices"]
        items.append(pub)
    return {"schema": SCHEMA, "id": grading_id, "note": PUBLIC_NOTE, "items": items}


# ------------------------------------------------------------------ assignments ---
# Matches an assignment heading of the form "## Part B, then a long dash, then a title and (30 points)". Groups: letter, title, points.
PART_RE = re.compile(r"^## Part ([A-Z]) — (.+?)\s*\((\d+)\s*points?\)\s*$", re.M)


def split_parts(text):
    """{letter: {"title", "points", "text"}} for the '## Part X — Title (N points)' sections."""
    matches = list(PART_RE.finditer(text))
    parts = {}
    for i, m in enumerate(matches):
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        # A part ends early if a non-Part heading (for example the rubric) follows it.
        nxt = re.search(r"^## (?!Part )", text[m.end():end], re.M)
        if nxt:
            end = m.end() + nxt.start()
        body = text[m.start():end].strip().rstrip("-").strip()
        parts[m.group(1)] = {"title": m.group(2).strip(), "points": int(m.group(3)), "text": body}
    return parts


def part_of(criterion_name):
    """The part letter a rubric criterion belongs to, taken from its name (for example "B2 Attributes" gives "B"), or None for general criteria."""
    m = re.match(r"^([A-Z])\d*(?:/[A-Z]?\d+)*(?=\s|$)", criterion_name)
    return m.group(1) if m else None


def assignment_file(a):
    """Build the grading-file dict for one assignment (a is its entry in plan.json).

    Rubric rows are grouped by part; rows not tied to a part go in a "General" item. Raises GradingFileError if the assignment has no rubric table.
    """
    item = a["id"]
    text = read(os.path.join(COURSE, "assignments", f"{item}.md"))
    rubric = parse_rubric_table(text)
    if not rubric:
        raise GradingFileError(f"{item}: no rubric table found")
    parts = split_parts(text)
    groups = {}
    for c in rubric:
        letter = part_of(c["name"])
        key = letter if letter in parts else "General"
        groups.setdefault(key, []).append(c)
    written = []
    # Parts in letter order, with the General group last.
    for key in sorted(groups, key=lambda k: (k == "General", k)):
        crit = []
        for c in groups[key]:
            # Criterion id: the leading code such as "B2" when there is one, otherwise a slug of the name.
            crit.append({"id": c["name"].split()[0] if part_of(c["name"]) else re.sub(r"[^a-z0-9]+", "-", c["name"].lower()).strip("-"), "name": c["name"], "points": c["points"],
                         "penalty": bool(c["penalty"]), "full_credit": c["levels"]["exemplary"], "levels": c["levels"]})
        if key == "General":
            prompt = ("Judge the whole submission for the overall quality and presentation items below "
                      "(organisation, correct terms, notation, length). These are not tied to one part.")
        else:
            prompt = parts[key]["text"]
        written.append({"id": f"part-{key.lower()}" if key != "General" else "general",
                        "title": f"Part {key}: {parts[key]['title']}" if key != "General" else "Overall quality",
                        "prompt": prompt, "points": sum(c["points"] for c in crit if not c["penalty"]), "criteria": crit})
    # The finished grading file. Assignments are written work only: there are no objective items and no autograder.
    return {
        "schema": SCHEMA, "kind": "assignment", "item": item, "title": a["title"], "week": a["assigned"], "due": a["due"],
        "points": 100, "source": f"course/assignments/{item}.md",
        "solution_file": f"course/assignments/{item}-solutions.md",
        "context_files": [CASE_PACKET], "objective": [], "autograder": None, "written": written,
        "part_points": {k: v["points"] for k, v in parts.items()},
    }


# ------------------------------------------------------------------ labs ---
# Matches any "## Heading" line.
H2_RE = re.compile(r"^## (.+?)\s*$", re.M)


def sections(text):
    """Split Markdown into {heading: body} at each "## " heading."""
    ms = list(H2_RE.finditer(text))
    out = {}
    for i, m in enumerate(ms):
        out[m.group(1)] = text[m.end(): ms[i + 1].start() if i + 1 < len(ms) else len(text)].strip()
    return out


def table_rows(block):
    """Parse the rows of a Markdown table into lists of cell strings, skipping the divider line and the header row."""
    rows = []
    for line in block.splitlines():
        line = line.strip()
        if not line.startswith("|") or re.match(r"^\|[\s:|-]+\|$", line):
            continue
        rows.append([c.strip() for c in line.strip("|").split("|")])
    return rows[1:]  # drop the header row


def lab_file(lab):
    """Build the grading-file dict for one lab from its rubric.md and README.md.

    Credit/no-credit labs are all or nothing on the pytest run; other labs combine autograder, code-quality and write-up points, which must add up to the total in the rubric title. Raises GradingFileError if they do not.
    """
    item = lab["id"]
    lab_dir = os.path.join(COURSE, "labs", item)
    rubric = read(os.path.join(lab_dir, "rubric.md"))
    readme = read(os.path.join(lab_dir, "README.md"))
    secs = sections(rubric)
    base = {"schema": SCHEMA, "kind": "lab", "item": item, "title": lab["title"], "week": lab["assigned"], "due": lab["due"],
            "source": f"course/labs/{item}/rubric.md", "solution_file": f"course/labs/{item}/solution",
            "context_files": [f"course/labs/{item}/README.md"], "objective": []}
    if re.search(r"credit\s*/\s*no-credit", rubric, re.I):
        m = re.search(r"all\s+(\d+)\s+tests", rubric, re.I)
        base.update(points=1, credit_no_credit=True, written=[],
                    autograder={"points": 1, "command": f"pytest course/labs/{item}/tests",
                                "tests": int(m.group(1)) if m else None, "rule": "Credit if every test passes; otherwise no credit. No partial credit."})
        return base
    # The rubric's first line states the total, for example "(100 points)".
    total = int(re.search(r"\((\d+) points\)", rubric.splitlines()[0]).group(1))
    auto_head = next((h for h in secs if h.lower().startswith("autograder")), None)
    if not auto_head:
        raise GradingFileError(f"{item}: no Autograder section in rubric.md")
    auto_pts = int(re.search(r"(\d+)\s*points", auto_head).group(1))
    m = re.search(r"tests passing\s*/\s*(\d+)", secs[auto_head])
    groups = [{"group": r[0].replace("`", ""), "tests": int(r[1]) if r[1].isdigit() else r[1], "focus": r[2]} for r in table_rows(secs[auto_head]) if len(r) >= 3]
    base["autograder"] = {"points": auto_pts, "command": f"pytest course/labs/{item}/tests",
                          "tests": int(m.group(1)) if m else sum(g["tests"] for g in groups if isinstance(g["tests"], int)),
                          "rule": f"Score = {auto_pts} x (tests passing / total tests); partial credit is per test.", "groups": groups}
    # The README's WRITEUP.md bullet becomes the AI grader's instructions for the write-up item.
    writeup_text = ""
    wm = re.search(r"- `WRITEUP\.md`[^\n]*", readme)
    if wm:
        writeup_text = wm.group(0).lstrip("- ").strip()
    written = []
    # The two written items of a lab: code quality and write-up.
    for head, wid, prompt in (
        ("code quality", "code-quality", "Review the student's code (the starter file they edited) against the criteria. Judge only what is visible in the code."),
        ("write-up", "write-up", writeup_text or "Read the student's WRITEUP.md against the criteria."),
    ):
        h = next((x for x in secs if x.lower().startswith(head)), None)
        if not h:
            continue
        pts = int(re.search(r"(\d+)\s*points", h).group(1))
        crit = []
        for i, r in enumerate(table_rows(secs[h]), 1):
            crit.append({"id": f"{wid}-{i}", "name": r[0], "points": int(r[-1]), "penalty": False, "full_credit": r[0]})
        if sum(c["points"] for c in crit) != pts:
            raise GradingFileError(f"{item}: {head} criteria sum to {sum(c['points'] for c in crit)}, heading says {pts}")
        written.append({"id": wid, "title": h.split("—")[0].strip(), "prompt": prompt, "points": pts, "criteria": crit})
    # "Common deductions" text is passed to the AI grader as grader notes.
    ded = next((x for x in secs if x.lower().startswith("common deductions")), None)
    if ded:
        base["grader_notes"] = secs[ded]
    if auto_pts + sum(w["points"] for w in written) != total:
        raise GradingFileError(f"{item}: sections sum to {auto_pts + sum(w['points'] for w in written)}, title says {total}")
    base.update(points=total, written=written)
    return base


# ------------------------------------------------------------------ build ---
def grading_id(kind_item, week):
    """The grading file id, for example "week-03-assignment-01"."""
    return f"week-{week:02d}-{kind_item}"


def build_all(keys_dir=KEYS_DIR, public_dir=PUBLIC_DIR):
    """Write a private grading key for every assignment and lab, plus a public file for any item that has objective questions.

    Returns (list of key file paths, list of public file paths).
    """
    data = plan.load()
    os.makedirs(keys_dir, exist_ok=True)
    written, public = [], []
    for a in data["assignments"]:
        g = assignment_file(a)
        gid = g["id"] = grading_id(a["id"], a["assigned"])
        check_totals(g)
        written.append(write_key(keys_dir, g))
    for lab in data["labs"]:
        g = lab_file(lab)
        gid = g["id"] = grading_id(lab["id"], lab["assigned"])
        check_totals(g)
        written.append(write_key(keys_dir, g))
    # Public files exist only for items with objective questions (none today).
    for path in written:
        g = json.load(open(path, encoding="utf-8"))
        if g["objective"]:
            os.makedirs(public_dir, exist_ok=True)
            out = os.path.join(public_dir, g["id"] + ".json")
            with open(out, "w", encoding="utf-8") as fh:
                json.dump(public_view(g["id"], g["objective"]), fh, indent=1, ensure_ascii=False)
                fh.write("\n")
            public.append(out)
    return written, public


def write_key(keys_dir, g):
    """Save one grading file as JSON in keys_dir and return its path."""
    path = os.path.join(keys_dir, g["id"] + ".json")
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(g, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    return path


def check_totals(g):
    """Every grading file must add up: autograder + objective + written (without penalties) = points."""
    obj = sum(i["points"] for i in g["objective"])
    auto = (g["autograder"] or {}).get("points", 0)
    wr = sum(c["points"] for w in g["written"] for c in w["criteria"] if not c.get("penalty"))
    if g.get("credit_no_credit"):
        return
    if obj + auto + wr != g["points"]:
        raise GradingFileError(f"{g['id']}: parts add up to {obj + auto + wr}, expected {g['points']}")
    for w in g["written"]:
        if w["points"] != sum(c["points"] for c in w["criteria"] if not c.get("penalty")):
            raise GradingFileError(f"{g['id']}: written item {w['id']} points do not match its criteria")
    for k, v in (g.get("part_points") or {}).items():
        item = next((w for w in g["written"] if w["id"] == f"part-{k.lower()}"), None)
        if item and item["points"] != v:
            raise GradingFileError(f"{g['id']}: Part {k} heading says {v} points but its rubric rows add to {item['points']}")


# Run directly to regenerate every grading file.
if __name__ == "__main__":
    keys, pub = build_all()
    print(f"wrote {len(keys)} grading file(s) to grading/keys/ and {len(pub)} public objective file(s)")
