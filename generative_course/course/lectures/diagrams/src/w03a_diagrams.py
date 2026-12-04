"""Generator for the three Lecture 3A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w03a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The three figures are: the planning-phase activity flow, the three feasibility
lenses (technical, economic, organizational) drawn with a fork and join, and a
payback chart comparing a base case with a weak-benefit case.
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


def planning_flow():
    """Draw a UML activity diagram of project planning, from business need to approval or shelving."""
    d = Diagram(760, 340, title="Planning phase flow at Pulse Fitness",
                desc="UML activity diagram. A business need leads to a system request, committee screening and a feasibility analysis. "
                     "A decision then either approves the project, which moves to the workplan, or declines or defers it.")
    d.text(12, 18, "Step 1: project initiation", "dg-muted", "start")
    d.text(455, 160, "Step 2: project management", "dg-muted", "start")
    # Activity-diagram pieces: initial node (start), actions (rounded steps), decision (diamond) and final node (end).
    i = d.initial(24, 66)
    a1 = d.action(46, 42, 150, 48, "Need or opportunity\nidentified")
    a2 = d.action(236, 42, 150, 48, "Sponsor writes the\nsystem request")
    a3 = d.action(426, 42, 150, 48, "Committee screens\nthe request")
    a4 = d.action(616, 42, 130, 48, "Feasibility\nanalysis")
    # Decision diamond: approved goes to the workplan, otherwise the request is shelved.
    dec = d.decision(681, 215, 70, 44)
    wp = d.action(426, 192, 150, 48, "Workplan, staffing\nand baseline plan")
    fin = d.final(300, 216)
    sh = d.action(606, 280, 150, 46, "Shelved, deferred or\nsent back to rework")
    d.arrow(i, a1, "flow")
    d.arrow(a1, a2, "flow")
    d.arrow(a2, a3, "flow")
    d.arrow(a3, a4, "flow")
    d.arrow(a4, dec, "flow")
    d.arrow(dec, wp, "flow")
    d.text(611, 207, "[approved]", "dg-muted", "middle", size=12)
    d.arrow(wp, fin, "flow")
    d.arrow(dec, sh, "flow")
    d.text(674, 262, "[declined or deferred]", "dg-muted", "end", size=12)
    # "via" adds a waypoint so this arrow routes under the other boxes instead of crossing them.
    d.arrow(sh, fin, "flow", via=[(300, 303)])
    d.save(OUT + "w03a-planning-flow.svg")


def feasibility_lenses():
    """Draw an activity diagram with a fork and join: one option assessed in parallel by three feasibility lenses."""
    d = Diagram(760, 330, title="Three feasibility lenses applied to one candidate option",
                desc="UML activity diagram with a fork and a join. One candidate option is assessed in parallel for technical, economic and "
                     "organizational feasibility. After the join, a decision sends the option on to the business case if no lens has a fatal gap, "
                     "or back for rescoping or rejection if one does.")
    i = d.initial(22, 165)
    c = d.action(50, 141, 100, 48, "Candidate\noption")
    # Thick vertical bars are the fork (split into parallel paths) and join (wait for all paths).
    fk = d.bar(172, 40, 7, 250)
    t = d.box(206, 40, 244, 62, "Technical feasibility", sub="Can we build or buy it in time?")
    e = d.box(206, 134, 244, 62, "Economic feasibility", sub="Do benefits outweigh costs?")
    o = d.box(206, 228, 244, 62, "Organizational feasibility", sub="Will people actually use it?")
    jn = d.bar(478, 40, 7, 250)
    dec = d.decision(552, 165, 64, 44)
    ok = d.action(612, 62, 138, 52, "Recommend: carry\ninto business case")
    no = d.action(612, 216, 138, 52, "Rescope the option\nor reject it")
    d.arrow(i, c, "flow")
    # Arrows between bare coordinates (no shape) use small point handles.
    d.arrow({"cx": 150, "cy": 165, "shape": "point"}, {"cx": 172, "cy": 165, "shape": "point"}, "flow")
    # For each lens, draw one arrow from the fork bar into the box and one from the box to the join bar.
    for b, y in ((t, 71), (e, 165), (o, 259)):
        d.arrow({"cx": 179, "cy": y, "shape": "point"}, {"cx": 206, "cy": y, "shape": "point"}, "flow")
        d.arrow({"cx": 450, "cy": y, "shape": "point"}, {"cx": 478, "cy": y, "shape": "point"}, "flow")
    d.arrow({"cx": 485, "cy": 165, "shape": "point"}, dec, "flow")
    d.arrow(dec, ok, "flow", via=[(552, 88)])
    d.arrow(dec, no, "flow", via=[(552, 242)])
    d.text(560, 128, "[no fatal gap", "dg-muted", "start", size=12)
    d.text(560, 143, "in any lens]", "dg-muted", "start", size=12)
    d.text(560, 196, "[fatal gap", "dg-muted", "start", size=12)
    d.text(560, 211, "in a lens]", "dg-muted", "start", size=12)
    d.save(OUT + "w03a-feasibility-lenses.svg")


def payback_chart():
    """Draw a line chart of cumulative net benefit over 36 months, showing when each scenario pays back."""
    W, H = 760, 340
    d = Diagram(W, H, title="Illustrative cumulative net benefit of PBMS after go-live",
                desc="Line chart of cumulative net cash in thousands of dollars over 36 months after go-live. Both lines start at minus 310 "
                     "thousand dollars. The base case line crosses zero at about 16 months and the weak-benefit line crosses at about 30 months. "
                     "All benefit figures are illustrative assumptions.")
    # Plot box: left, right, top and bottom pixels.
    x0, x1, y0, y1 = 80, 720, 40, 270   # plot box
    # Value range of the vertical axis, in $ thousands.
    ymin, ymax = -320, 400
    # Helpers to convert months and dollar values into pixel positions.
    def X(m):
        """Convert months after go-live (0 to 36) into an x pixel."""
        return x0 + (x1 - x0) * m / 36
    def Y(v):
        """Convert a value in $ thousands into a y pixel (flipped: SVG y grows downward)."""
        return y1 - (y1 - y0) * (v - ymin) / (ymax - ymin)
    # Horizontal grid lines every $100K; the zero line is solid and the others dashed.
    for v in range(-300, 401, 100):
        d.line(x0, Y(v), x1, Y(v), "dg-dash" if v else "dg-line")
        d.text(x0 - 8, Y(v) + 4, f"{v}", "dg-muted", "end", size=12)
    d.text(x0 - 40, y0 - 14, "Cumulative net, $ thousands", "dg-muted", "start", size=12)
    d.line(x0, y0, x0, y1, "dg-line")
    # Tick marks and labels every six months.
    for m in range(0, 37, 6):
        d.line(X(m), y1, X(m), y1 + 5, "dg-line")
        d.text(X(m), y1 + 20, str(m), "dg-muted", size=12)
    d.text((x0 + x1) / 2, y1 + 40, "Months after go-live", "dg-muted", size=12)
    # Straight lines: start at -$310K (the one-time cost) and add a fixed net benefit per month (19.31 for the base case, 10.39 when only 60% of benefits arrive).
    # base case: -310 + 19.31 m
    b0, bs = -310, 19.31
    d._add(f'<path class="dg-accent" style="fill:none" d="M{X(0):.1f} {Y(b0):.1f}L{X(36):.1f} {Y(b0 + bs * 36):.1f}"/>')
    w0, ws = -310, 10.39
    d._add(f'<path class="dg-dash" d="M{X(0):.1f} {Y(w0):.1f}L{X(36):.1f} {Y(w0 + ws * 36):.1f}"/>')
    # Payback month = cost / monthly benefit; mark where each line crosses zero.
    for m, cls in ((310 / bs, "dg-accent"), (310 / ws, "dg-box")):
        d._add(f'<circle class="{cls}" cx="{X(m):.1f}" cy="{Y(0):.1f}" r="5"/>')
    d.text(X(310 / bs) - 8, Y(0) - 12, "about 16 months", "dg-text", "end", size=12)
    d.text(X(310 / ws) + 2, Y(0) - 12, "about 30 months", "dg-text", "middle", size=12)
    d._add('<path class="dg-accent" style="fill:none" d="M470 218H496"/>')
    d.text(504, 222, "Base case: all estimated benefits arrive", "dg-text", "start", size=12)
    d._add('<path class="dg-dash" d="M470 242H496"/>')
    d.text(504, 246, "Weak case: only 60% of benefits arrive", "dg-text", "start", size=12)
    # Empty note box that frames the disclaimer text drawn on top of it.
    d.note(92, 46, 236, 44, "")
    d.text(210, 64, "Illustrative assumptions, not case facts.", "dg-muted", size=11)
    d.text(210, 80, "Only the $310K one-time cost is from the case.", "dg-muted", size=11)
    d.save(OUT + "w03a-payback-chart.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    planning_flow()
    feasibility_lenses()
    payback_chart()
