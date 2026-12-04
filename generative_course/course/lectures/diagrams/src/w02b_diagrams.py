"""Generate the three Lecture 2B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w02b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The three figures are: a cycle showing how technology and society shape each
other, a scatter map of who gains and loses from the new system, and a feedback
loop showing how measuring downtime can hide it.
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


def node(d, x, y, w, h, title, lines, cls="dg-box"):
    # Rounded corners (rx=10) distinguish these cards from plain rectangles.
    """Draw a rounded box with a bold title and muted detail lines, and return a handle for arrows.

    The returned dict holds the box position, size, center and shape so Diagram.arrow can connect to it.
    """
    d.rect(x, y, w, h, cls, rx=10)
    d.text(x + w / 2, y + 24, title, weight=700)
    for i, s in enumerate(lines):
        d.text(x + w / 2, y + 46 + i * 17, s, "dg-muted")
    return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect"}


def wrapbox(d, x, y, w, h, lines, cls="dg-box", bold_first=False):
    """Draw a rounded box with centered, vertically stacked text lines and return its arrow handle.

    If bold_first is true the first line is bold, like a heading.
    """
    d.rect(x, y, w, h, cls, rx=10)
    n = len(lines)
    for i, s in enumerate(lines):
        # Center the block of lines vertically: offset each line by its distance from the middle line (17px line height).
        d.text(x + w / 2, y + h / 2 + 5 + (i - (n - 1) / 2) * 17, s, "dg-text", weight=700 if (bold_first and i == 0) else None)
    return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect"}


# ---------------------------------------------------------------- diagram 1
def mutual_shaping():
    """Draw a four-box cycle: social context, design choices, technology in use and consequences."""
    d = Diagram(720, 330, title="Technology and society shape each other",
                desc="Cycle diagram with four boxes. Social context shapes design choices. Design choices are deployed as technology in use. "
                     "Technology in use produces consequences, intended and unintended. Consequences reshape the social context, and the cycle repeats. "
                     "Each box carries a Pulse Fitness example.")
    # Four boxes at the corners of a rectangle; arrows go clockwise to form a cycle.
    a = node(d, 30, 30, 270, 100, "Social context", ["people, rules, power, habits", "Pulse: instructors' followings built on ClassSpot"], "dg-accent")
    b = node(d, 420, 30, 270, 100, "Design choices", ["data model, defaults, business rules", "Pulse: waitlist order, cancellation window"])
    c = node(d, 420, 200, 270, 100, "Technology in use", ["daily routines and workarounds", "Pulse: front desk runs the check-in console"])
    e = node(d, 30, 200, 270, 100, "Consequences", ["intended and unintended", "Pulse: fewer overfilled classes, new rivalries"])
    # Arrows run clockwise: context to design to technology in use to consequences, and back to context.
    d.arrow(a, b, kind="directed")
    d.arrow(b, c, kind="directed")
    d.arrow(c, e, kind="directed")
    d.arrow(e, a, kind="directed")
    d.text(360, 72, "shapes", "dg-muted")
    d.text(563, 170, "is deployed as", "dg-muted", anchor="start")
    d.text(360, 242, "produces", "dg-muted")
    d.text(157, 170, "reshapes", "dg-muted", anchor="end")
    d.text(360, 160, "Each lap starts from a changed context", "dg-muted")
    d.save(OUT + "w02b-mutual-shaping.svg")


# ---------------------------------------------------------------- diagram 2
def winners_map():
    """Draw a scatter map of stakeholders by net effect (left to right) and formal power (bottom to top)."""
    d = Diagram(720, 420, title="Illustrative map of who gains and who loses from PBMS",
                desc="Scatter diagram. The horizontal axis is the net effect of the new system on each Pulse Fitness stakeholder group, from loses on the left to gains on the right. "
                     "The vertical axis is formal power over the project. The owner and studio managers sit top right as net gainers with high power. "
                     "Members gain but have little formal power. Instructors sit left of center as net losers with low power. "
                     "Equipment coordinators and front-desk associates sit lower middle with mixed effects and little power.")
    # Plot rectangle: top-left corner and size.
    x0, y0, w, h = 80, 30, 610, 300
    d.rect(x0, y0, w, h, "dg-box", rx=4)
    # Dashed crosshair dividing the plot into four quadrants.
    d.line(x0 + w / 2, y0, x0 + w / 2, y0 + h, "dg-dash")
    d.line(x0, y0 + h / 2, x0 + w, y0 + h / 2, "dg-dash")

    def pt(fx, fy):
        """Convert fractions (0 to 1) of the plot width and height into pixel coordinates; y is flipped because SVG y grows downward."""
        return x0 + fx * w, y0 + (1 - fy) * h

    def dot(fx, fy, label, cls, side):
        """Draw a colored circle at a fractional plot position with its label on the left or right."""
        x, y = pt(fx, fy)
        d._add(f'<circle class="{cls}" cx="{x:.0f}" cy="{y:.0f}" r="9"/>')
        if side == "r":
            d.text(x + 15, y + 5, label, anchor="start")
        else:
            d.text(x - 15, y + 5, label, anchor="end")

    # Each stakeholder: (x fraction = net effect, y fraction = power, label, color, label side). Positions are illustrative judgments.
    dot(0.88, 0.92, "Owner / GM", "dg-good", "l")
    dot(0.72, 0.68, "Studio managers", "dg-good", "l")
    dot(0.20, 0.42, "Instructors", "dg-bad", "r")
    dot(0.40, 0.20, "Equipment coordinators", "dg-warn", "l")
    dot(0.55, 0.08, "Front-desk associates", "dg-warn", "r")
    dot(0.86, 0.26, "Members", "dg-good", "l")
    d.text(x0 + 8, y0 + h - 8, "Low power, net loss: easy to overlook", "dg-muted", anchor="start")
    d.text(x0 + 8, y0 + 18, "High power, net loss: rare, and heard", "dg-muted", anchor="start")
    # Axis titles; the vertical one is rotated -90 degrees to read bottom to top.
    # axis labels
    d.text(x0, y0 + h + 22, "Loses more", "dg-muted", anchor="start")
    d.text(x0 + w, y0 + h + 22, "Gains more", "dg-muted", anchor="end")
    d.text(x0 + w / 2, y0 + h + 22, "Net effect on the group (analyst's judgment)")
    d._add(f'<text class="dg-muted" transform="translate(30 {y0 + h / 2}) rotate(-90)" text-anchor="middle">Formal power over the project</text>')
    d._add(f'<text class="dg-muted" transform="translate(52 {y0 + 20}) rotate(-90)" text-anchor="middle">high</text>')
    d._add(f'<text class="dg-muted" transform="translate(52 {y0 + h - 8}) rotate(-90)" text-anchor="middle">low</text>')
    # legend
    # Legend row: color key for gain, mixed and loss.
    ly = 385
    for i, (cls, lab) in enumerate((("dg-good", "Net gain"), ("dg-warn", "Mixed"), ("dg-bad", "Net loss"))):
        lx = 200 + i * 130
        d._add(f'<circle class="{cls}" cx="{lx}" cy="{ly}" r="7"/>')
        d.text(lx + 14, ly + 5, lab, anchor="start", size=13)
    d.text(360, 412, "Placement is a judgment for discussion, not a measurement", "dg-muted")
    d.save(OUT + "w02b-winners-map.svg")


# ---------------------------------------------------------------- diagram 3
def paradox_loop():
    """Draw a six-box reinforcing loop showing how judging managers on downtime hides breakages."""
    d = Diagram(720, 300, title="A paradoxical effect: measuring downtime can hide it",
                desc="Illustrative reinforcing loop in six boxes. A report ranks studios by equipment downtime. Managers are judged on the figure. "
                     "Logging a breakage now counts against the studio. Coordinators log fewer breakages. Reported downtime looks low and nobody investigates. "
                     "Broken machines stay on the floor and complaints rise, which adds pressure for better numbers, and the loop repeats.")
    w, h = 200, 70
    # Three columns of boxes; the loop runs left to right on top, then right to left on the bottom.
    xs = [20, 260, 500]
    y1, y2 = 40, 190
    # The six steps of the loop, placed clockwise starting at top left.
    n1 = wrapbox(d, xs[0], y1, w, h, ["Report ranks studios", "by equipment downtime"], "dg-accent", True)
    n2 = wrapbox(d, xs[1], y1, w, h, ["Managers are judged", "on that one figure"])
    n3 = wrapbox(d, xs[2], y1, w, h, ["Logging a breakage now", "counts against the studio"])
    n4 = wrapbox(d, xs[2], y2, w, h, ["Coordinators log", "fewer breakages"], "dg-warn")
    n5 = wrapbox(d, xs[1], y2, w, h, ["Downtime looks low,", "nobody investigates"], "dg-warn")
    n6 = wrapbox(d, xs[0], y2, w, h, ["Broken machines stay in", "service, complaints rise"], "dg-bad")
    d.arrow(n1, n2, kind="directed")
    d.arrow(n2, n3, kind="directed")
    d.arrow(n3, n4, kind="directed")
    d.arrow(n4, n5, kind="directed")
    d.arrow(n5, n6, kind="directed")
    # Last arrow closes the loop back to the start.
    d.arrow(n6, n1, kind="directed")
    d.text(360, 20, "Intended effect: better maintenance", "dg-muted")
    # "R" marks a reinforcing feedback loop in systems-thinking notation.
    d.text(360, 150, "R", "dg-text", weight=700, size=18)
    d.text(360, 170, "reinforcing loop", "dg-muted")
    d.text(160, 292, "pressure for better numbers returns to the top", "dg-muted", anchor="middle")
    d.text(560, 292, "Illustrative scenario, not case fact", "dg-muted")
    d.save(OUT + "w02b-paradox-loop.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    mutual_shaping()
    winners_map()
    paradox_loop()
