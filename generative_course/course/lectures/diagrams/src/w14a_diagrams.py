"""Generate the Week 14 Lecture A diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w14a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The three figures are: the test pyramid (unit, integration, system and acceptance
tests), a table of where each kind of test plan comes from, and a tree of the kinds
of documentation (system versus user).
Coordinates are pixel positions on each diagram's own canvas, so changing a number
moves or resizes a shape.
"""
import sys
# Make the shared drawing toolkit (scripts/site/svgkit.py) importable. The script is meant
# to be run from the repository root, so this relative path points at it.
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

# Folder (relative to the repo root) where the finished SVG files are written.
OUT = "course/lectures/diagrams/"

# Color class for each test stage, reused so the same stage has the same color in every figure.
STAGE_CLS = {"Unit": "dg-box", "Integration": "dg-accent", "System": "dg-warn", "Acceptance": "dg-good"}


def test_pyramid():
    """Draw a four-band pyramid of test stages, each with its guiding question and the models its plan comes from."""
    W, H = 760, 424
    d = Diagram(W, H, title="The test pyramid with four stages",
                desc="A pyramid of four bands. From the base to the top: Unit, Integration, System and Acceptance. "
                     "Beside each band is the question it answers and the models its test plan comes from. Unit asks "
                     "whether each class meets its specification, with plans from CRC cards, class diagram, contracts "
                     "and method specifications. Integration asks whether parts work together, with plans from "
                     "interface design, use cases, class and sequence diagrams and links to other systems. System asks "
                     "whether the whole system meets its requirements. Acceptance asks whether users accept it, split "
                     "into alpha with internal users and test data and beta with real users and real data. A legend "
                     "below says tests are more numerous, faster and cheaper toward the base, and fewer, slower and "
                     "costlier toward the top.")
    # Pyramid center x, top y, height of each band and the gap between bands.
    cx, top_y, band_h, gap = 215, 24, 82, 4
    # Half-width of the pyramid at the very top and at the very base.
    half_top, half_bot = 58, 190
    # Total pyramid height: four bands plus three gaps.
    total = 4 * band_h + 3 * gap

    def half(y):
        """Return the half-width of the pyramid at height y; it grows linearly from the top to the base."""
        return half_top + (half_bot - half_top) * (y - top_y) / total

    # Listed top to bottom: Acceptance sits at the narrow tip and Unit forms the wide base.
    names = ["Acceptance", "System", "Integration", "Unit"]
    subs = ["alpha, beta", "5 types", "4 types", "black box, white box"]
    # Text to the right of each band: the question it answers, then where its test plan comes from.
    panels = [
        ["Do the users accept the system?",
         "Plan from: the system tests, repeated by users",
         "Alpha: internal users on test data",
         "Beta: real users on real data"],
        ["Does the whole system meet its requirements?",
         "Plan from: system design, unit and integration",
         "tests, the system proposal, infrastructure design"],
        ["Do the parts work together?",
         "Plan from: interface design, use cases, class and",
         "sequence diagrams, links to other systems"],
        ["Does each class do what its specification says?",
         "Plan from: CRC cards, class diagram, contracts,",
         "method specifications"],
    ]
    classes = ["dg-good", "dg-warn", "dg-accent", "dg-box"]
    for i in range(4):
        y1 = top_y + i * (band_h + gap)
        y2 = y1 + band_h
        h1, h2 = half(y1), half(y2)
        # Each band is a trapezoid: the top edge uses the width at y1 and the bottom edge the wider width at y2.
        d._add(f'<path class="{classes[i]}" d="M{cx - h1:.1f} {y1}L{cx + h1:.1f} {y1}L{cx + h2:.1f} {y2}L{cx - h2:.1f} {y2}Z"/>')
        d.text(cx, y1 + band_h / 2 - 2, names[i], weight=700, size=14)
        d.text(cx, y1 + band_h / 2 + 15, subs[i], "dg-muted", size=12)
        mid = (y1 + y2) / 2
        hm = half(mid)
        # Dashed leader from the band's right edge to its text panel.
        d.line(cx + hm + 4, mid, 420, mid, "dg-dash")
        lines = panels[i]
        # Center the block of text lines vertically on the band.
        start = mid - (len(lines) - 1) * 8 + 4
        for j, s in enumerate(lines):
            d.text(430, start + j * 16, s, "dg-text" if j == 0 else "dg-muted", "start",
                   size=13 if j == 0 else 12, weight=700 if j == 0 else None)
    ybase = top_y + total + 28
    d.text(cx, ybase, "More tests, faster, cheaper toward the base", "dg-muted", size=12)
    d.text(cx, ybase + 18, "Fewer tests, slower, costlier toward the top", "dg-muted", size=12)
    d.save(OUT + "w14a-test-pyramid.svg")


def test_sources():
    """Draw 13 rows linking a source of test plans (left) to a test type and its stage (right)."""
    W, H = 760, 454
    d = Diagram(W, H, title="Where each test plan comes from",
                desc="Thirteen rows, each with a source on the left, an arrow, and a test type on the right with its "
                     "stage. CRC cards, class diagram and contracts feed black-box unit tests. Method specifications "
                     "feed white-box unit tests. Interface design feeds user interface tests. Use cases feed use case "
                     "tests. Class and sequence diagrams feed interaction tests. Use-case and deployment diagrams "
                     "feed system interface tests. System design with unit and integration tests feeds requirements "
                     "tests. Interface design and use cases feed usability tests. Infrastructure design feeds "
                     "security tests. The system proposal feeds performance tests. Help, procedures and tutorials "
                     "feed documentation tests. System tests repeated by users feed alpha tests. Beta tests have no "
                     "formal source plan.")
    rows = [
        # Each row: (source of the test plan, test type, stage).
        ("CRC cards, class diagram, contracts", "Black-box test", "Unit"),
        ("Method specifications and the code", "White-box test", "Unit"),
        ("Interface design", "User interface test", "Integration"),
        ("Use cases and their flows", "Use case test", "Integration"),
        ("Class and sequence diagrams", "Interaction test", "Integration"),
        ("Use-case and deployment diagrams", "System interface test", "Integration"),
        ("System design, unit and integration tests", "Requirements test", "System"),
        ("Interface design and use cases", "Usability test", "System"),
        ("Infrastructure design", "Security test", "System"),
        ("System proposal, performance targets", "Performance test", "System"),
        ("Help system, procedures, tutorials", "Documentation test", "System"),
        ("System tests, repeated by users", "Alpha test", "Acceptance"),
        ("No formal plan: watch real use", "Beta test", "Acceptance"),
    ]
    d.text(20, 28, "Test plan comes from", "dg-text", "start", weight=700)
    d.text(412, 28, "Test type", "dg-text", "start", weight=700)
    d.text(740, 28, "Stage", "dg-text", "end", weight=700)
    # Top of the first row, spacing between rows and the height of each row.
    y0, pitch, rh = 42, 31, 25
    for i, (src, typ, stage) in enumerate(rows):
        y = y0 + i * pitch
        a = d.rect(20, y, 330, rh, "dg-box", rx=5)
        d.text(30, y + 17, src, "dg-text", "start", size=13)
        b = d.rect(410, y, 330, rh, STAGE_CLS[stage], rx=5)
        d.text(422, y + 17, typ, "dg-text", "start", size=13, weight=600)
        d.text(728, y + 17, stage, "dg-muted", "end", size=12)
        d.arrow({"cx": 350, "cy": y + rh / 2, "shape": "point"}, {"cx": 410, "cy": y + rh / 2, "shape": "point"},
                kind="directed")
    d.save(OUT + "w14a-test-sources.svg")


def documentation_map():
    """Draw a tree splitting documentation into system and user documentation, with three kinds of user documentation."""
    W, H = 760, 408
    d = Diagram(W, H, title="Kinds of documentation",
                desc="A tree. The top box Documentation splits into System documentation, for programmers and "
                     "analysts, and User documentation, for the people who operate the system. System documentation "
                     "lists use cases, class diagram and state machines, data schema, deployment diagram and decision "
                     "log, interface contracts, and build steps and runbook. User documentation splits into three "
                     "boxes. Reference lets a reader look up one function, is ordered by feature and has short "
                     "entries; example, change a member's tier. Procedures help finish one business task, are ordered "
                     "by task in numbered steps; example, close out the day at the desk. Tutorials teach a component, "
                     "are ordered for learning and are the longest; example, your first shift on the console. A band "
                     "across the bottom says every topic needs navigation controls: contents page, index, search "
                     "box, links between topics and a help button on the screen.")
    top = d.rect(300, 12, 160, 34, "dg-box", rx=6)
    d.text(380, 34, "Documentation", weight=700)
    # Left branch: documentation for the people who build and maintain the system.
    # system box
    d.rect(20, 80, 250, 238, "dg-box", rx=8)
    d.text(145, 104, "System documentation", weight=700)
    d.text(145, 123, "For programmers and analysts", "dg-muted", size=12)
    items = ["Use cases and descriptions", "Class diagram, state machines", "Data schema",
             "Deployment diagram, decisions", "Interface contracts", "Build steps and runbook"]
    for i, s in enumerate(items):
        d.text(36, 152 + i * 24, "• " + s, "dg-text", "start", size=13)
    d.text(145, 304, "Mostly a by-product of analysis and design", "dg-muted", size=11)
    # Right branch: documentation for the people who use it.
    # user box
    d.rect(290, 80, 450, 56, "dg-accent", rx=8)
    d.text(515, 104, "User documentation", weight=700)
    d.text(515, 123, "For the people who operate the system", "dg-muted", size=12)
    # Lines forming the tree: down from the top box, across, then down to each branch.
    # connectors from top
    d.line(380, 46, 380, 62)
    d.line(145, 62, 515, 62)
    d.line(145, 62, 145, 80)
    d.line(515, 62, 515, 80)
    # Three kinds of user documentation: (name, purpose, ordering, length, example lines).
    kids = [
        ["Reference", "Look up one function", "Ordered by feature", "Short entries", "Example: change a", "member's tier"],
        ["Procedures", "Complete one task", "Ordered by task", "Numbered steps", "Example: close out", "the day at the desk"],
        ["Tutorials", "Learn a component", "Ordered for learning", "Longest, read in turn", "Example: your first", "shift on the console"],
    ]
    d.line(515, 136, 515, 160)
    xs = [290, 442, 594]
    d.line(363, 160, 667, 160)
    for x, lines in zip(xs, kids):
        d.line(x + 73, 160, x + 73, 176)
        d.rect(x, 176, 146, 142, "dg-box", rx=8)
        d.text(x + 73, 198, lines[0], weight=700)
        for j, s in enumerate(lines[1:]):
            # The two example lines are set apart by 8px and drawn in the muted style.
            d.text(x + 73, 222 + j * 17 + (8 if j >= 3 else 0), s, "dg-text" if j < 3 else "dg-muted", size=12)
    d.rect(20, 340, 720, 54, "dg-good", rx=8)
    d.text(380, 362, "Every topic needs a way in: navigation controls", weight=700)
    d.text(380, 382, "Contents page, index, search box, links between topics, and a help button on the screen", "dg-muted", size=12)
    d.save(OUT + "w14a-documentation-map.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    test_pyramid()
    test_sources()
    documentation_map()
    print("wrote w14a diagrams")
