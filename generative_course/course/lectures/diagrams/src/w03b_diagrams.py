"""Generate the Lecture 3B diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w03b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The three figures are: the four SDLC phases with their steps and deliverables, and
two matrix charts (analyst roles by phase, and analyst roles by skill family). The
matrix charts share one generic drawing function, which reads its legend and footer
text from two module-level variables.
Coordinates are pixel positions on each diagram's own canvas, so changing a number
moves or resizes a shape.
"""
import os
import sys

# Make the shared drawing toolkit (scripts/site/svgkit.py) importable. Run from the repo root.
sys.path.insert(0, "scripts/site")
from svgkit import Diagram  # noqa: E402

# Output folder (relative to the repo root); no trailing slash because paths are joined with "/".
OUT = "course/lectures/diagrams"


def phases():
    """Draw the four SDLC phases (Planning, Analysis, Design, Implementation) with steps, deliverables and a return arrow."""
    d = Diagram(760, 392, title="The four phases of the SDLC with steps and deliverables",
                desc="Four phase boxes in a row: Planning, Analysis, Design and Implementation. Under each are its steps "
                     "and its main deliverable. Arrows run left to right; a long arrow shows gradual refinement and a "
                     "return arrow from Implementation back to Planning shows the next round.")
    # Left x of each phase column; w is the shared column width.
    xs = [20, 205, 390, 575]
    w = 165
    # Phase heading and its guiding question.
    heads = [("1  Planning", "Why build it? How?"),
             ("2  Analysis", "Who, what, where, when?"),
             ("3  Design", "How will it work?"),
             ("4  Implementation", "Build, deliver, support")]
    # Steps listed in each phase. Entries starting with spaces are wrapped continuation lines.
    steps = [["Project initiation", "Project management"],
             ["Analysis strategy", "Requirements", "  gathering", "System proposal"],
             ["Design strategy", "Architecture and", "  interface design", "Database and file", "  specifications",
              "Program design"],
             ["Construction", "Installation", "Support plan"]]
    # The main deliverable of each phase.
    deliv = [["Project plan"], ["System proposal"], ["System specification"],
             ["Working system and", "support plan"]]
    hh = []
    dh = []
    # Per phase: heading box, steps box and deliverable box, stacked top to bottom.
    for i, x in enumerate(xs):
        hd = d.rect(x, 16, w, 58, "dg-accent")
        d.text(x + w / 2, 40, heads[i][0], weight=700)
        d.text(x + w / 2, 60, heads[i][1], "dg-muted")
        hh.append(hd)
        d.rect(x, 90, w, 126, "dg-box")
        d.text(x + 10, 109, "Steps", "dg-muted", "start", size=11)
        for j, s in enumerate(steps[i]):
            d.text(x + 10, 128 + j * 16, s, "dg-text", "start", size=12)
        dd = d.rect(x, 232, w, 58, "dg-good")
        d.text(x + 10, 249, "Deliverable", "dg-muted", "start", size=11)
        for j, s in enumerate(deliv[i]):
            d.text(x + 10, 268 + j * 16, s, "dg-text", "start", size=13, weight=600)
        dh.append(dd)
    # Arrows between the heading boxes show the left-to-right flow of phases.
    for i in range(3):
        d.arrow(hh[i], hh[i + 1], kind="flow")
    # Long arrow under all columns: each phase refines the previous one.
    d.arrow({"cx": 20, "cy": 322, "shape": "point"}, {"cx": 625, "cy": 322, "shape": "point"}, kind="flow")
    d.text(404, 314, "Gradual refinement: each phase adds detail to what the phase before it decided", size=12)
    # Return arrow routed below the diagram (waypoints) from the last deliverable back to the first phase.
    d.arrow(dh[3], dh[0], kind="flow", via=[(657, 366), (102, 366)])
    d.text(380, 358, "Support requests and new ideas start the next round", "dg-muted", size=12)
    d.save(f"{OUT}/w03b-sdlc-phases.svg")


def matrix(path, title, desc, rows, cols, cells, legend, row_w, col_w, head_h, foot):
    """Generic text matrix: cells[r][c] in ('A', 'B', 'C') -> labels from legend dict."""
    # Compute the canvas size from the grid: margins, row label width, columns, 50px rows, legend and footer.
    width = 20 + row_w + col_w * len(cols) + 20
    height = 16 + head_h + len(rows) * 50 + 12 + 34 + foot
    d = Diagram(width, height, title=title, desc=desc)
    # Left edge of the first data column (after the row labels).
    x0 = 20 + row_w
    for c, name in enumerate(cols):
        # Column names may contain a newline to wrap long headings.
        lines = name.split("\n")
        for k, ln in enumerate(lines):
            d.text(x0 + c * col_w + col_w / 2, 16 + 20 + k * 15 - (len(lines) - 1) * 7, ln, weight=700, size=13)
    for r, rname in enumerate(rows):
        # Top y of this row (50px per row).
        y = 16 + head_h + r * 50
        d.text(20, y + 28, rname, "dg-text", "start", size=13, weight=600)
        for c in range(len(cols)):
            # Each cell holds a code letter; the legend maps it to a label and a color.
            kind = cells[r][c]
            label, cls = legend[kind]
            d.rect(x0 + c * col_w + 3, y, col_w - 6, 42, cls, rx=6)
            d.text(x0 + c * col_w + col_w / 2, y + 26, label, "dg-text", size=13)
    # Legend sits just below the last row.
    ly = 16 + head_h + len(rows) * 50 + 12
    lx = 20
    for kind in ("A", "B", "C"):
        # Some matrices use fewer than three levels, so skip unused legend codes.
        if kind not in legend:
            continue
        label, cls = legend[kind]
        d.rect(lx, ly, 22, 16, cls, rx=3)
        d.text(lx + 30, ly + 13, legend_text[kind], "dg-muted", "start", size=12)
        # Move right for the next legend item.
        lx += 215
    d.text(20, ly + 40, foot_text, "dg-muted", "start", size=12)
    d.save(path)


# Module-level state read by matrix(): set by each caller before drawing (legend wording and footer note).
legend_text = {}
foot_text = ""


def roles_by_phase():
    # Declare that we are assigning the module-level variables, not local ones.
    """Draw a matrix of five analyst roles against the four phases (lead, support or light involvement)."""
    global legend_text, foot_text
    legend_text = {"A": "Lead: most of the work", "B": "Support: regular input",
                   "C": "Light: consulted"}
    foot_text = "Teaching judgment for a typical project, not a standard. On small projects one person wears several roles."
    rows = ["Business analyst", "Systems analyst", "Infrastructure analyst", "Change management analyst",
            "Project manager"]
    cols = ["Planning", "Analysis", "Design", "Implementation"]
    # One row of codes per role; each column is a phase. A = lead, B = support, C = light.
    cells = [["A", "A", "B", "B"],
             ["B", "A", "A", "B"],
             ["C", "B", "A", "A"],
             ["C", "B", "B", "A"],
             ["A", "B", "B", "A"]]
    legend = {"A": ("Lead", "dg-accent"), "B": ("Support", "dg-box"), "C": ("Light", "dg-warn")}
    matrix(f"{OUT}/w03b-roles-by-phase.svg", "Analyst roles by SDLC phase",
           "A matrix of five analyst roles against the four SDLC phases showing where each role leads, supports or is "
           "lightly involved on a typical project.",
           # Last four numbers: row label width, column width, header height, footer height.
           rows, cols, cells, legend, 210, 124, 44, 30)


def role_skills():
    """Draw a matrix of five analyst roles against six skill families (core or useful)."""
    global legend_text, foot_text
    legend_text = {"A": "Core: role depends on it", "B": "Useful: helps, others can cover"}
    foot_text = "Skill families follow DWT; the ratings are teaching judgment. Ethical skill is core for every role."
    rows = ["Business analyst", "Systems analyst", "Infrastructure analyst", "Change management analyst",
            "Project manager"]
    cols = ["Technical", "Business", "Analytical", "Inter-\npersonal", "Manage-\nment", "Ethical"]
    # One row of codes per role; each column is a skill family. A = core, B = useful.
    cells = [["B", "A", "A", "A", "B", "A"],
             ["A", "A", "A", "A", "B", "A"],
             ["A", "B", "A", "B", "B", "A"],
             ["B", "A", "B", "A", "A", "A"],
             ["B", "A", "B", "A", "A", "A"]]
    legend = {"A": ("Core", "dg-accent"), "B": ("Useful", "dg-box")}
    matrix(f"{OUT}/w03b-role-skills.svg", "Analyst roles and the skills they lean on",
           "A matrix of five analyst roles against six skill families: technical, business, analytical, interpersonal, "
           "management and ethical, marking each as core or useful.",
           # Last four numbers: row label width, column width, header height (taller for two-line names), footer height.
           rows, cols, cells, legend, 210, 84, 52, 30)


if __name__ == "__main__":
    phases()
    roles_by_phase()
    role_skills()
    print("ok")
