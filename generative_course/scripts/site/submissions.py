"""Build server/submit_rubrics.json: what the drop box (server/submit.py) may accept and how it grades each item.

Assignments use the rubric already parsed for the page's self-score tool (level keys; points are computed in code).
Labs use their rubric.md rows (numeric points); the autograder rows are left to the instructor.
Solutions are never included. Run by build_pages.build_all().
"""
import json
import os
import re

from common import COURSE, REPO, read, write
import plan
from rubrics import build_rubric_json

# Output file read by the submission server. It lists every assignment and lab that can be submitted, with its rubric.
OUT = os.path.join(REPO, "server", "submit_rubrics.json")


def _strip_solution(md):
    """Cut the markdown at the first heading named Solution, Grading key or Answer key, so answers are never sent to the grader's context or published.

    The regex is case-insensitive and multi-line; headings of level 1 to 3 count.
    """
    return re.split(r"(?im)^#{1,3}\s*(solution|grading key|answer key)", md)[0]


def lab_rows(md):
    """(criteria, skipped) from a lab rubric: '| text | N |' rows; sections whose heading mentions Autograder are skipped."""
    # criteria: gradable rows; skipped: rows left for the instructor (autograder tests); section: current heading; n: row counter.
    criteria, skipped, section, n = [], [], "", 0
    for line in md.splitlines():
        # A level-2 or level-3 heading starts a new rubric section. A heading that says 'Autograder ... N points' is
        # recorded as a skipped item because the autograder, not this tool, awards those points.
        h = re.match(r"^#{2,3}\s+(.*)", line)
        if h:
            section = h.group(1)
            ag = re.search(r"autograder.*?(\d+(?:\.\d+)?)\s*points", section, re.I)
            if ag:
                skipped.append(f"Autograder tests ({float(ag.group(1)):g} pts, autograder)")
            continue
        # A table row of the form '| description | points |'. Divider rows (only dashes, colons and spaces) are ignored.
        m = re.match(r"^\|\s*(.+?)\s*\|\s*(\d+(?:\.\d+)?)\s*\|\s*$", line)
        if not m or set(m.group(1)) <= set("-: "):
            continue
        # Remove markdown emphasis and code marks from the description.
        text = re.sub(r"[*`]", "", m.group(1))
        pts = float(m.group(2))
        if "autograder" in section.lower():
            skipped.append(f"{text} ({pts:g} pts, autograder)")
            continue
        n += 1
        # Lab criteria get ids l1, l2, ...; the name combines the section heading (text before any dash) and the row text, capped at 140 characters.
        criteria.append({"id": f"l{n}", "name": f"{section.split('—')[0].strip()}: {text}"[:140], "points": pts, "penalty": False})
    return criteria, skipped


def build():
    """Create server/submit_rubrics.json and return its 'items' dict.

    Assignments are included when their markdown has a parsed rubric table; labs when both rubric.md and
    README.md exist. Each item carries the rubric, point totals and a trimmed copy of the task text
    (solution sections removed, at most 6000 characters) for the grader to use as context.
    """
    items = {}
    p = plan.load()
    for a in p["assignments"]:
        aid = a["id"]
        # Assignment ids look like 'assignment-03'; the number part selects the markdown file.
        num = aid.rsplit("-", 1)[1]
        path = os.path.join(COURSE, "assignments", f"assignment-{num}.md")
        if not os.path.exists(path):
            continue
        raw = read(path)
        r = build_rubric_json(aid, raw, total_points=100)
        if not r["criteria"]:
            continue
        # Assignments are graded by choosing a performance level per criterion ('levels'); labs by points ('points').
        items[aid] = {"kind": "levels", "title": a.get("title") or f"Assignment {int(num)}", "total": r["totalPoints"],
                      "graded_total": r["totalPoints"], "scale": r["scale"], "penalty_scale": r["penaltyScale"],
                      "scale_keys": [s["key"] for s in r["scale"]], "criteria": r["criteria"], "context": _strip_solution(raw)[:6000]}
    for l in p["labs"]:
        lid = l["id"]
        d = os.path.join(COURSE, "labs", lid)
        rp, rd = os.path.join(d, "rubric.md"), os.path.join(d, "README.md")
        if not (os.path.exists(rp) and os.path.exists(rd)):
            continue
        criteria, skipped = lab_rows(read(rp))
        if not criteria:
            continue
        total = sum(c["points"] for c in criteria)
        # The lab total includes the autograder points (read back out of the skipped labels), but graded_total only counts rows this tool can grade.
        items[lid] = {"kind": "points", "title": l.get("title") or lid.replace("-", " ").title(), "total": total + sum(
            float(re.search(r"\(([\d.]+) pts", s).group(1)) for s in skipped), "graded_total": total, "criteria": criteria,
            "skipped": skipped, "context": _strip_solution(read(rd))[:6000]}
    write(OUT, json.dumps({"version": 1, "items": items}, indent=1, ensure_ascii=False) + "\n")
    print(f"wrote server/submit_rubrics.json ({len(items)} items open for submission)")
    return items


# Running this file directly rebuilds the rubric file.
if __name__ == "__main__":
    build()
