"""Generate the Lecture 15A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w15a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: the change curve (unfreeze, move, refreeze), conversion
options rated on risk, cost and time, an illustrative cost-benefit map of who adopts
the new system, and an eight-week Pulse Fitness rollout timeline. Placements and
schedules are illustrative judgments for the exercise.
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


def fit(s, width, size=12):
    """Print a warning when a line of text is probably wider than its shape."""
    if len(s) * size * 0.58 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def cell(d, x, y, w, h, lines, cls="dg-box", size=12, weight=None):
    """Draw a rounded box with one or more centered text lines inside it."""
    d.rect(x, y, w, h, cls, rx=5)
    n = len(lines)
    # Vertical start so the block of lines is centered in the box (16px per line).
    top = y + h / 2 - (n - 1) * 8 + 4
    for i, ln in enumerate(lines):
        fit(ln, w - 8, size)
        d.text(x + w / 2, top + i * 16, ln, "dg-text", "middle", size=size, weight=weight)


# ------------------------------------------------------------ change curve ---
def change_curve():
    """Draw a conceptual curve of how well work goes through unfreeze, move and refreeze, with a rushed alternative branch."""
    d = Diagram(740, 372, title="The change curve: unfreeze, move and refreeze",
                desc="A conceptual line chart of how well work is going over time. A dashed horizontal line marks the "
                     "old level. In the unfreeze stage the curve dips slightly. At go-live, in the move stage, it dips "
                     "much deeper, then climbs through the refreeze stage to a plateau above the old level. A dashed "
                     "branch shows a rushed move: recovery stalls and the line settles slightly below the old level as "
                     "habits and workarounds return. Notes under each stage list the work that belongs to it.")
    # Three stage bands across the top: Unfreeze, Move and Refreeze, with dashed dividers.
    # stage bands
    bands = [("Unfreeze", 60, 240), ("Move", 240, 430), ("Refreeze", 430, 720)]
    for name, x1, x2 in bands:
        d.rect(x1, 58, x2 - x1, 26, "dg-lane-head", rx=0)
        d.text((x1 + x2) / 2, 76, name, "dg-text", "middle", size=14, weight=700)
    for x in (240, 430):
        d.line(x, 84, x, 300, "dg-dash")
    # Simple L-shaped axes: a vertical line and a horizontal line.
    # axes
    d.line(60, 84, 60, 300, "dg-line")
    d.line(60, 300, 722, 300, "dg-line")
    d.text(60, 46, "How well the work is going (conceptual scale)", "dg-text", "start", size=13, weight=700)
    d.text(722, 320, "Time", "dg-muted", "end", size=12)
    # Dashed reference line: how well things worked with the old system.
    # old level
    d.line(60, 170, 722, 170, "dg-dash")
    d.text(66, 162, "Old level (as-is system)", "dg-muted", "start", size=12)
    # Hand-drawn SVG curve: "C" segments are cubic Bezier curves (control points shape the dip and recovery); it ends above the old level.
    # main curve
    d._add('<path class="dg-line dg-hl" d="M60 170 L120 170 C170 170 205 180 240 190 '
           'C268 198 285 238 318 250 C360 262 395 222 430 190 C470 155 520 128 575 121 '
           'C630 116 680 116 720 116"/>')
    # Dashed alternative: when the move is rushed, recovery stalls below the old level.
    # rushed branch
    d._add('<path class="dg-dash" d="M400 206 C440 190 470 182 510 180 C570 180 620 190 660 198 L720 206"/>')
    # Vertical dashed line at the go-live moment.
    # go-live marker
    d.line(300, 200, 300, 300, "dg-dash")
    d.text(300, 316, "Go-live", "dg-text", "middle", size=12, weight=700)
    d.text(720, 104, "Done well: ends above the old level", "dg-text", "end", size=12)
    d.text(720, 232, "Rushed: old habits and workarounds return", "dg-muted", "end", size=12)
    d.text(352, 284, "Deepest dip", "dg-muted", "start", size=12)
    # Short notes under each stage listing the work that belongs there: (center x, two lines).
    # notes
    notes = [(150, ["Explain why, involve", "users, start training"]),
             (335, ["Convert data, train,", "give hypercare support"]),
             (575, ["Close the old route, rewrite", "procedures, support, measure"])]
    for cx, ls in notes:
        for i, ln in enumerate(ls):
            fit(ln, 250 if cx > 500 else 180, 12)
            d.text(cx, 344 + i * 16, ln, "dg-text", "middle", size=12)
    d.save(OUT + "w15a-change-curve.svg")


# ------------------------------------------------------ conversion options ---
def conversion_axes():
    """Draw seven conversion options grouped by axis (style, location, modules), colored by risk, cost and time."""
    d = Diagram(690, 424, title="Conversion options on three axes, rated on risk, cost and time",
                desc="A table-like chart. Rows are the seven conversion options grouped by axis: style (direct, "
                     "parallel), location (pilot, phased, simultaneous) and modules (whole system, modular). Columns "
                     "are risk, cost and time. Direct: high risk, low cost, short time. Parallel: low risk, high cost, "
                     "long time. Pilot: low risk, medium cost, medium time. Phased: medium risk, medium cost, long time. "
                     "Simultaneous: high risk, high cost, short time. Whole system: high risk, medium cost, short time. "
                     "Modular: medium risk, high cost, long time. Green cells are better for the organization and red "
                     "cells are worse.")
    # Left x of the three rating columns (risk, cost, time), each 150px wide.
    xs = [214, 370, 526]
    cw = 150
    heads = [("Risk", "how bad if wrong"), ("Cost", "money and effort"), ("Time", "calendar to switch")]
    for i, (h, s) in enumerate(heads):
        d.text(xs[i] + cw / 2, 22, h, "dg-text", "middle", size=14, weight=700)
        d.text(xs[i] + cw / 2, 40, s, "dg-muted", "middle", size=12)
    # Each group: (axis title, rows of (option, risk, cost, time)).
    groups = [
        ("Style: how old and new overlap", [("Direct", "High", "Low", "Short"), ("Parallel", "Low", "High", "Long")]),
        ("Location: which sites move when", [("Pilot", "Low", "Medium", "Medium"), ("Phased", "Medium", "Medium", "Long"),
                                             ("Simultaneous", "High", "High", "Short")]),
        ("Modules: how much moves at once", [("Whole system", "High", "Medium", "Short"), ("Modular", "Medium", "High", "Long")]),
    ]
    # Cell colors by rating value: "High" and "Long" are bad for every column, "Low" and "Short" are good.
    cls_for = {"High": "dg-bad", "Long": "dg-bad", "Medium": "dg-warn", "Low": "dg-good", "Short": "dg-good"}
    # The same scale works for every column: lower risk, lower cost and shorter time are all better.
    # cost "Low" is good; risk "Low" is good; time "Short" is good: High/Long bad everywhere
    y = 50
    for title, rows in groups:
        d.text(8, y + 16, title, "dg-text", "start", size=13, weight=700)
        y += 24
        for name, r, c, t in rows:
            d.text(8, y + 21, name, "dg-text", "start", size=13)
            for i, v in enumerate((r, c, t)):
                cell(d, xs[i], y, cw, 30, [v], cls_for[v], 13, 600)
            y += 36
        y += 6
    d.text(8, y + 12, "Green is better for the organization, amber is middling, red is worse.", "dg-muted", "start", size=12)
    d.text(8, y + 30, "The ratings are typical tendencies, not laws. A plan combines one option from each axis.", "dg-muted", "start", size=12)
    d.save(OUT + "w15a-conversion-axes.svg")


# ----------------------------------------------------------- adoption map ---
def adoption_map():
    """Draw a scatter map of adopter groups by perceived benefit (x) and perceived cost (y)."""
    d = Diagram(700, 420, title="Illustrative cost-benefit map of PBMS adopters",
                desc="A scatter plot. The horizontal axis is perceived benefit to the group from low to high. The "
                     "vertical axis is perceived cost from low to high. A dashed diagonal line marks where benefit "
                     "equals cost. Below the line, where benefits exceed costs, are members, equipment coordinators, "
                     "studio managers, front-desk associates and personal trainers, labeled informational strategy. "
                     "Above the line, where costs exceed benefits, are instructors, labeled political strategy paired "
                     "with ways to reduce their costs. Placements are the analyst's judgment for the exercise.")

    def X(b):
        """Convert a benefit score (0 to 10) into an x pixel."""
        return 70 + 59 * b

    def Y(c):
        """Convert a cost score (0 to 10) into a y pixel; larger costs are drawn higher."""
        return 360 - 32 * c

    d.line(70, 360, 670, 360, "dg-line")
    d.line(70, 360, 70, 36, "dg-line")
    # The diagonal where benefit equals cost.
    d.line(70, 360, X(10), Y(10), "dg-dash")
    d.text(70, 24, "Perceived cost to the group", "dg-text", "start", size=13, weight=700)
    d.text(370, 392, "Perceived benefit to the group", "dg-text", "middle", size=13, weight=700)
    d.text(64, 374, "low", "dg-muted", "end", size=12)
    d.text(64, 48, "high", "dg-muted", "end", size=12)
    d.text(670, 376, "high", "dg-muted", "end", size=12)
    d.text(90, 66, "Costs exceed benefits:", "dg-text", "start", size=12, weight=700)
    d.text(90, 82, "political strategy, with real", "dg-muted", "start", size=12)
    d.text(90, 98, "ways to reduce the costs", "dg-muted", "start", size=12)
    d.text(666, 336, "Benefits exceed costs:", "dg-text", "end", size=12, weight=700)
    d.text(666, 352, "informational strategy", "dg-muted", "end", size=12)
    # Each adopter group: (label, benefit 0-10, cost 0-10, color). Instructors are amber because their costs exceed their benefits.
    pts = [("Members", 9.0, 1.8, "dg-accent"), ("Coordinators", 7.5, 3.0, "dg-accent"),
           ("Studio managers", 7.5, 5.5, "dg-accent"), ("Front desk", 6.5, 4.0, "dg-accent"),
           ("Trainers", 5.0, 2.0, "dg-accent"), ("Instructors", 3.5, 7.0, "dg-warn")]
    for name, b, c, cls in pts:
        w = 124
        cell(d, X(b) - w / 2, Y(c) - 13, w, 26, [name], cls, 12, 600)
    d.text(8, 410, "Placements are the analyst's judgment for the exercise, not survey data.", "dg-muted", "start", size=12)
    d.save(OUT + "w15a-adoption-map.svg")


# -------------------------------------------------------- pulse rollout ---
def pulse_rollout():
    """Draw an eight-week rollout timeline: pilot studio, staggered studio go-lives, parallel billing and the old system as fallback."""
    d = Diagram(740, 396, title="Illustrative Pulse Fitness rollout in eight weeks",
                desc="A weekly timeline for weeks one to eight. Riverside is the pilot: go-live in week one then "
                     "stabilization through week three, followed by a go or no-go review at the end of week three. "
                     "Uptown goes live in week four with hypercare in week five. Harbor goes live in week six with "
                     "hypercare in week seven. Eastgate goes live in week seven with hypercare in week eight. Billing "
                     "for the Riverside members runs in parallel with FitBill for weeks one to four, then switches "
                     "when the totals match. ClassSpot stays running as the fallback until the sunset at the end of "
                     "week eight. Week eight is the only buffer.")
    # Left edge of week 1 and the width of each week column.
    x0, cw = 176, 68
    for w in range(8):
        d.text(x0 + w * cw + cw / 2, 22, f"Week {w + 1}", "dg-text", "middle", size=12, weight=700)
        d.line(x0 + w * cw, 32, x0 + w * cw, 330, "dg-dash")
    d.line(x0 + 8 * cw, 32, x0 + 8 * cw, 330, "dg-dash")
    rows = ["Riverside (pilot)", "Go or no-go review", "Uptown", "Harbor", "Eastgate", "Billing at Riverside",
            "ClassSpot (fallback)"]
    # Top y of each row (40px apart).
    ys = [40 + i * 40 for i in range(len(rows))]
    for name, y in zip(rows, ys):
        d.text(8, y + 22, name, "dg-text", "start", size=13)

    def bar(row, w1, w2, label, cls):
        """Draw one labelled bar for a row, running from week w1 to week w2 inclusive."""
        x = x0 + (w1 - 1) * cw + 2
        cell(d, x, ys[row] + 2, (w2 - w1 + 1) * cw - 4, 30, [label], cls, 11)

    # Rows are drawn as bars: (row, first week, last week, label, color).
    bar(0, 1, 1, "Go-live", "dg-accent")
    bar(0, 2, 3, "Stabilize, support", "dg-box")
    # Diamond = a decision gate: the go or no-go review after the pilot.
    d.decision(x0 + 3 * cw, ys[1] + 17, 36, 30)
    cell(d, x0 + 3 * cw + 26, ys[1] + 5, 186, 24, ["Lessons applied, then go"], "dg-lane", 12)
    bar(2, 4, 4, "Go-live", "dg-accent")
    bar(2, 5, 5, "Support", "dg-box")
    bar(3, 6, 6, "Go-live", "dg-accent")
    bar(3, 7, 7, "Support", "dg-box")
    bar(4, 7, 7, "Go-live", "dg-accent")
    bar(4, 8, 8, "Support", "dg-box")
    bar(5, 1, 4, "Parallel run with FitBill", "dg-warn")
    # Diamond = a decision gate: switch billing once the totals match.
    d.decision(x0 + 4 * cw, ys[5] + 17, 36, 30)
    cell(d, x0 + 4 * cw + 26, ys[5] + 5, 168, 24, ["Totals match, switch"], "dg-lane", 12)
    bar(6, 1, 8, "Still running where studios have not yet converted", "dg-box")
    # Red vertical bar at the end of week 8: the date the old system stops.
    # sunset marker
    d.rect(x0 + 8 * cw - 2, 32, 5, 298, "dg-bad", rx=1)
    d.text(x0 + 8 * cw, 350, "ClassSpot sunset", "dg-text", "end", size=12, weight=700)
    d.text(x0 + 8 * cw, 366, "(end of Month 8)", "dg-muted", "end", size=12)
    d.text(8, 350, "Week 8 holds the only slack: a slip in the pilot spends it.", "dg-muted", "start", size=12)
    d.text(8, 370, "Illustrative plan: the case packet fixes the sunset, not these weeks.", "dg-muted", "start", size=12)
    d.save(OUT + "w15a-pulse-rollout.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    change_curve()
    conversion_axes()
    adoption_map()
    pulse_rollout()
    print("ok")
