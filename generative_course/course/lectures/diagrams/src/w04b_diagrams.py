"""Generate the Week 4 Lecture B diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w04b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: a heatmap comparing requirements-gathering techniques, a
trace from one stakeholder quote to three kinds of requirement, a funnel of
interview question levels, and the suggested order of techniques for Pulse Fitness.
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


def heatmap():
    # Rows of the heatmap (techniques) and its columns (criteria).
    """Draw a 5x5 heatmap rating each gathering technique (Interviews, JAD, ...) on five criteria."""
    techs = ["Interviews", "JAD", "Questionnaires", "Document analysis", "Observation"]
    crit = ["Depth", "Breadth", "Integration", "User involvement", "Cost"]
    # relative ratings reasoned from how each technique works (0 low, 1 medium, 2 high)
    # Ratings per technique, one number per criterion in the same order as `crit`: 0 = low, 1 = medium, 2 = high.
    data = {
        "Interviews":        [2, 0, 0, 1, 1],
        "JAD":               [2, 1, 2, 2, 1],
        "Questionnaires":    [0, 2, 0, 0, 0],
        "Document analysis": [0, 2, 0, 0, 0],
        "Observation":       [1, 0, 0, 0, 1],
    }
    names = ["Low", "Medium", "High"]
    # Percent of the accent color mixed into the cell background for Low, Medium and High (darker = higher).
    mix = [6, 28, 52]
    W, H = 720, 372
    d = Diagram(W, H, title="Technique comparison heatmap",
                desc="Heatmap of five requirements-gathering techniques rated Low, Medium or High on depth, breadth, "
                     "integration of information, user involvement and cost. Interviews: high depth, low breadth, low "
                     "integration, medium involvement, medium cost. JAD: high depth, medium breadth, high integration, "
                     "high involvement, medium cost. Questionnaires: low depth, high breadth, low integration, low "
                     "involvement, low cost. Document analysis: low depth, high breadth, low integration, low "
                     "involvement, low cost. Observation: medium depth, low breadth, low integration, low involvement, "
                     "medium cost.")
    x0, y0 = 20, 20
    # Label column width, cell width, cell height and header height.
    lab_w, cw, ch, hh = 150, 104, 44, 50
    for j, c in enumerate(crit):
        cx = x0 + lab_w + j * cw + cw / 2
        # This one heading is too long for one line, so it is split in two.
        if c == "User involvement":
            d.text(cx, y0 + 22, "User", weight=600, size=13)
            d.text(cx, y0 + 38, "involvement", weight=600, size=13)
        else:
            d.text(cx, y0 + 32, c, weight=600, size=13)
    for i, t in enumerate(techs):
        y = y0 + hh + i * ch
        d.text(x0, y + ch / 2 + 5, t, anchor="start", weight=600, size=13)
        for j in range(5):
            v = data[t][j]
            x = x0 + lab_w + j * cw
            # Raw SVG rect: color-mix() blends the theme accent color with the surface color so the shading follows light/dark mode.
            d._add(f'<rect class="dg-line" x="{x + 2}" y="{y + 2}" width="{cw - 4}" height="{ch - 4}" rx="6" '
                   f'style="fill:color-mix(in srgb, var(--accent) {mix[v]}%, var(--surface));stroke-width:1"/>')
            d.text(x + cw / 2, y + ch / 2 + 5, names[v], size=13)
    ly = y0 + hh + 5 * ch + 24
    d.text(x0, ly, "Shade shows how much of each quantity a technique typically gives. For Cost, darker means more expensive.",
           "dg-muted", "start", size=12)
    d.text(x0, ly + 20, "Relative ratings reasoned from how each technique works; real projects shift them.",
           "dg-muted", "start", size=12)
    # Legend swatches for Low, Medium and High, using the same shading.
    for k in range(3):
        x = x0 + lab_w + k * 130
        d._add(f'<rect class="dg-line" x="{x}" y="{ly + 34}" width="22" height="16" rx="3" '
               f'style="fill:color-mix(in srgb, var(--accent) {mix[k]}%, var(--surface));stroke-width:1"/>')
        d.text(x + 30, ly + 47, names[k], "dg-muted", "start", size=12)
    d.save(OUT + "w04b-technique-heatmap.svg")


def derivation():
    """Draw one stakeholder quote with arrows to a business, a functional and a non-functional requirement."""
    d = Diagram(720, 330, title="From one stakeholder quote to three requirements",
                desc="A front-desk associate's quote on the left leads, with arrows, to a business requirement (why), a "
                     "functional requirement (what the system does) and a non-functional requirement (how well it does "
                     "it), each traced back to the quote by an identifier.")
    # Note box holding the quote (its text is drawn on top as separate lines).
    q = d.note(14, 80, 200, 170, "")
    d.lines(26, 112, ['"On a Saturday rush', 'I call names across', 'the lobby because', 'the tablet is slow', 'to find anyone."'],
            "dg-text", "start", 19)
    d.text(114, 268, "Quote Q1: front-desk associate", "dg-muted", size=12)
    d.text(114, 286, "(interview and observation)", "dg-muted", size=12)
    # Left x and width of the three requirement boxes on the right.
    bx, bw = 300, 400
    b1 = d.box(bx, 14, bw, 84, "", cls="dg-accent")
    d.text(bx + 14, 38, "Business requirement  (why)", "dg-text", "start", weight=700)
    d.lines(bx + 14, 58, ["BR-1  Members should start classes on time,", "so front-desk check-in must not form a queue",
                          "at peak."], "dg-text", "start", 16, 13)
    b2 = d.box(bx, 118, bw, 92, "", cls="dg-box")
    d.text(bx + 14, 142, "Functional requirement  (what the system does)", "dg-text", "start", weight=700)
    d.lines(bx + 14, 162, ["FR-1  The system shall let an associate find a", "member's booking by typing the first letters",
                           "of the member's name, and check them in."], "dg-text", "start", 16, 13)
    b3 = d.box(bx, 230, bw, 84, "", cls="dg-box")
    d.text(bx + 14, 254, "Non-functional requirement  (how well)", "dg-text", "start", weight=700)
    d.lines(bx + 14, 274, ["NFR-1  From search to confirmation, check-in", "shall take 5 seconds or less for 95 percent of",
                           "members at peak."], "dg-text", "start", 16, 13)
    # Each requirement is traced back to the same quote.
    for b in (b1, b2, b3):
        d.arrow(q, b, kind="flow")
    d.save(OUT + "w04b-quote-to-requirements.svg")


def funnel():
    """Draw three levels of interview question, from very general to very specific, with top-down and bottom-up arrows."""
    d = Diagram(720, 340, title="Top-down and bottom-up interview question order",
                desc="Three levels of interview question from very general to very specific, with Pulse Fitness examples. "
                     "A top-down interview starts at the general level and moves down; a bottom-up interview starts with "
                     "specific questions and moves up.")
    # Each level: (title, example question, box width, top y). Wider boxes at the top give the funnel shape.
    rows = [("High level, very general", "How could booking work better at Pulse?", 500, 40),
            ("Medium level, moderately specific", "How could we cut class no-shows?", 460, 140),
            ("Low level, very specific", "What reminder would have stopped your last no-show?", 420, 240)]
    # Horizontal center line of the funnel.
    mid = 360
    handles = []
    for title, ex, w, y in rows:
        x = mid - w / 2
        d.rect(x, y, w, 78, "dg-box")
        d.text(mid, y + 28, title, weight=700, size=13)
        d.text(mid, y + 52, ex, "dg-muted", size=12)
    d.text(mid, 22, "Interview question levels", weight=700, size=14)
    # Left arrow points down: a top-down interview starts general and gets specific.
    d.arrow({"cx": 70, "cy": 60, "shape": "point"}, {"cx": 70, "cy": 300, "shape": "point"}, kind="flow")
    d.text(70, 322, "Top-down", weight=700, size=13)
    d.text(70, 46, "start general", "dg-muted", size=12)
    # Right arrow points up: a bottom-up interview starts specific and ends general.
    d.arrow({"cx": 650, "cy": 300, "shape": "point"}, {"cx": 650, "cy": 60, "shape": "point"}, kind="flow")
    d.text(650, 322, "Bottom-up", weight=700, size=13)
    d.text(650, 46, "end general", "dg-muted", size=12)
    d.save(OUT + "w04b-interview-levels.svg")


def sequence():
    """Draw the five techniques as a numbered vertical sequence, each with a one-line reason."""
    d = Diagram(720, 400, title="Suggested technique sequence for Pulse Fitness",
                desc="Five requirements-gathering techniques in order: document analysis, interviews, JAD session, "
                     "member questionnaire, observation, each with a one-line reason for its position.")
    # Each step: (title, two lines explaining why it sits in that position).
    steps = [("1  Document analysis", ["Cheapest step, needs no one's calendar, and", "sharpens the questions for the interviews."]),
             ("2  Interviews", ["Depth by role: front desk, instructors,", "coordinators and studio managers."]),
             ("3  JAD session", ["Settle conflicts, such as instructor flexibility", "versus front-desk speed, in one room."]),
             ("4  Questionnaire", ["Test how widespread each need is across", "about 9,000 members."]),
             ("5  Observation", ["Ground truth: compare what people said with", "what they do during a peak shift."])]
    y = 14
    prev = None
    for i, (a, b) in enumerate(steps):
        h = d.box(14, y, 190, 52, a, cls="dg-accent" if i == 0 else "dg-box")
        d.lines(226, y + 22, b, "dg-text", "start", 17, 13)
        if prev is not None:
            d.arrow(prev, h, kind="flow")
        prev = h
        # Move down for the next step box.
        y += 76
    d.save(OUT + "w04b-pulse-sequence.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    heatmap()
    derivation()
    funnel()
    sequence()
