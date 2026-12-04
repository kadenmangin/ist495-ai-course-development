"""Parse an assignment's "## Grading rubric" markdown table into the JSON
shape docs/assets/rubric-scorer.js expects. Source of truth stays the
assignment's own markdown — this never hand-duplicates rubric text.
"""
import re

# Performance levels for a normal criterion. 'fraction' is the share of the criterion's points awarded
# at that level (Exemplary earns all of them, Beginning a quarter).
SCALE = [
    {"key": "exemplary", "label": "Exemplary", "fraction": 1.0},
    {"key": "proficient", "label": "Proficient", "fraction": 0.85},
    {"key": "developing", "label": "Developing", "fraction": 0.6},
    {"key": "beginning", "label": "Beginning", "fraction": 0.25},
]
# Same four keys, but for penalty criteria, where the fraction is the share of the penalty that is deducted
# (No issue deducts nothing, Major deducts the full amount).
PENALTY_SCALE = [
    {"key": "exemplary", "label": "No issue", "fraction": 0.0},
    {"key": "proficient", "label": "Minor", "fraction": 0.3},
    {"key": "developing", "label": "Moderate", "fraction": 0.6},
    {"key": "beginning", "label": "Major", "fraction": 1.0},
]

# Regexes for the markdown table: HEADER_RE finds the header row (first cell 'Criterion'), SEP_RE the
# '|---|---|' divider row, PENALTY_PTS_RE a points cell like '-10' (hyphen or true minus sign),
# PLAIN_PTS_RE the first whole number in a cell.
HEADER_RE = re.compile(r"^\|\s*Criterion\s*\|", re.I)
SEP_RE = re.compile(r"^\|[\s:|-]+\|$")
PENALTY_PTS_RE = re.compile(r"[-−]\s*(\d+)")
PLAIN_PTS_RE = re.compile(r"(\d+)")


def _split_row(line):
    """Split one markdown table row into its trimmed cell texts, ignoring the outer pipe characters."""
    line = line.strip()
    if line.startswith("|"):
        line = line[1:]
    if line.endswith("|"):
        line = line[:-1]
    return [c.strip() for c in line.split("|")]


def _strip_bold(text):
    """Remove surrounding **bold** markers from a cell, if present."""
    return re.sub(r"^\*\*(.*)\*\*$", r"\1", text.strip())


def parse_rubric_table(md_text):
    """Return a list of criterion dicts:
    {"id","name","points","penalty","levels": {"exemplary":...,"proficient":...,"developing":...,"beginning":...}}
    """
    # Find the rubric table by looking for the header row that begins with 'Criterion'.
    lines = md_text.split("\n")
    start = None
    for i, line in enumerate(lines):
        if HEADER_RE.match(line):
            start = i
            break
    if start is None:
        return []

    criteria = []
    idx = 0
    for line in lines[start + 1:]:
        if not line.strip().startswith("|"):
            break
        if SEP_RE.match(line.strip()):
            continue
        cells = _split_row(line)
        # A usable row has the criterion name, four level descriptions and a points cell.
        if len(cells) < 6:
            continue
        name = _strip_bold(cells[0])
        exemplary, proficient, developing, beginning, pts_cell = cells[1:6]

        # A points cell such as '-10' or one that mentions 'penalty' marks a penalty criterion;
        # the magnitude is still read as the number of points at stake.
        penalty_match = PENALTY_PTS_RE.search(pts_cell)
        if penalty_match or "penalty" in pts_cell.lower():
            plain_match = PLAIN_PTS_RE.search(pts_cell)
            points = int(plain_match.group(1)) if plain_match else 0
            penalty = True
        else:
            plain_match = PLAIN_PTS_RE.search(pts_cell)
            points = int(plain_match.group(1)) if plain_match else 0
            penalty = False

        # Criteria get sequential ids c1, c2, ... which the scorer script uses as keys.
        idx += 1
        criteria.append({
            "id": f"c{idx}",
            "name": name,
            "points": points,
            "penalty": penalty,
            "levels": {
                "exemplary": exemplary,
                "proficient": proficient,
                "developing": developing,
                "beginning": beginning,
            },
        })
    return criteria


def build_rubric_json(rubric_id, md_text, total_points=100):
    """Build the full rubric object for the scorer widget from an assignment's markdown.

    Inputs: rubric_id (identifier string), md_text (markdown containing the rubric table) and
    total_points (default 100). Returns a dict with the scales and the parsed criteria.
    """
    criteria = parse_rubric_table(md_text)
    return {
        "id": rubric_id,
        "totalPoints": total_points,
        "scale": SCALE,
        "penaltyScale": PENALTY_SCALE,
        "criteria": criteria,
    }
