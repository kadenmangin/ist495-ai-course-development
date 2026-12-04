"""Generate the Week 4 Lecture A diagrams.

Run from the repo root:
    python3 course/lectures/diagrams/src/w04a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The three figures are: three ways to break one problem into parts (process,
data, object-oriented), a waterfall versus agile schedule comparison, and the
Unified Process grid of phases and workflows.
Coordinates are pixel positions on each diagram's own canvas, so changing a number
moves or resizes a shape.
"""
import os
import sys

# Add scripts/site (found relative to this file, so the script works from any directory) to the import path.
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "..", "scripts", "site"))
from svgkit import Diagram  # noqa: E402

# Output folder: the diagrams directory, one level above this src folder.
OUT = os.path.join(os.path.dirname(__file__), "..")


def decomposition():
    """Draw three side-by-side panels decomposing the class-booking problem three ways."""
    d = Diagram(720, 330, title="Three ways to decompose the same problem",
                desc="Three panels show the Pulse Fitness problem of booking a class decomposed three ways. "
                     "Process-centered: a chain of steps (check capacity, record booking, send confirmation). "
                     "Data-centered: entities Member, Booking and ClassSession linked by one-to-many associations. "
                     "Object-oriented: a Booking class holding both attributes and operations.")
    # Each panel is a swimlane (labelled column) with its own content.
    # Panel 1: process-centered
    d.swimlane(10, 10, 220, 310, "Process-centered")
    steps = ["Check capacity", "Record booking", "Send confirmation"]
    hs = []
    for i, s in enumerate(steps):
        hs.append(d.action(40, 52 + i * 62, 160, 36, s))
    for a, b in zip(hs, hs[1:]):
        d.arrow(a, b, kind="flow")
    d.text(120, 262, "Starts from the steps", "dg-text", size=13, weight=600)
    d.text(120, 280, "and the order they run in.", "dg-muted")
    d.text(120, 304, "Core model: process model", "dg-muted")
    # Panel 2: data-centered
    d.swimlane(250, 10, 220, 310, "Data-centered")
    m = d.box(290, 52, 140, 40, "Member", sub="memberId, name")
    b = d.box(290, 126, 140, 40, "Booking", sub="status, bookedAt")
    c = d.box(290, 200, 140, 40, "ClassSession", sub="startTime, capacity")
    # Multiplicity labels: one member has many bookings.
    d.arrow(m, b, kind="association", mult_a="1", mult_b="*")
    # One class session also has many bookings.
    d.arrow(c, b, kind="association", mult_a="1", mult_b="*")
    d.text(360, 262, "Starts from what is stored", "dg-text", size=13, weight=600)
    d.text(360, 280, "and how records relate.", "dg-muted")
    d.text(360, 304, "Core model: data model", "dg-muted")
    # Panel 3: object-oriented
    d.swimlane(490, 10, 220, 310, "Object-oriented")
    d.class_box(502, 48, 196, "Booking",
                attrs=["- status : BookingState", "- bookedAt : DateTime"],
                ops=["+ confirm() : void", "+ cancel() : void", "+ checkIn() : void"])
    d.text(600, 236, "Data and behavior", "dg-text", size=13, weight=600)
    d.text(600, 252, "travel together.", "dg-text", size=13, weight=600)
    d.text(600, 280, "Starts from things that act.", "dg-muted")
    d.text(600, 304, "Core model: use cases + classes", "dg-muted")
    d.save(os.path.join(OUT, "w04a-decomposition.svg"))


def timeline():
    """Draw two eight-month lanes, waterfall and agile, ending at the old system's sunset date."""
    d = Diagram(640, 290, title="Waterfall versus agile over eight months",
                desc="Two timelines across thirty-two weeks ending at the ClassSpot sunset date. "
                     "The waterfall lane runs plan, analyze, design, build and test in sequence, so users first "
                     "see working software at week thirty-two, and a late requirement forces rework past the sunset date. "
                     "The agile lane delivers a two-week increment each sprint, users see working software from week four, "
                     "and the same requirement is absorbed in the third sprint.")
    # X0 = left edge of the timeline; PX = pixels per week.
    X0, PX = 64, 14.7

    def xw(w):
        """Convert a week number to an x pixel on the timeline."""
        return X0 + PX * w

    # Month labels and tick marks along the top (4 weeks per month).
    for m in range(8):
        d.text(xw(m * 4 + 2), 18, f"Month {m + 1}", "dg-muted", size=11)
        d.line(xw(m * 4), 24, xw(m * 4), 30)
    d.line(xw(0), 30, xw(38), 30)
    # waterfall
    d.text(X0, 54, "Waterfall: one phase after another", "dg-text", anchor="start", size=13, weight=600)
    # Running start week: each phase begins where the previous one ended.
    s = 0
    # Waterfall phases and their lengths in weeks (total 32).
    for name, dur in [("Plan", 4), ("Analyze", 8), ("Design", 8), ("Build", 8), ("Test", 4)]:
        d.rect(xw(s), 62, dur * PX - 1.5, 34, "dg-accent", rx=3)
        d.text(xw(s) + (dur * PX - 1.5) / 2, 83, name, size=12)
        s += dur
    # Rework after week 32: six extra weeks because the late requirement is found only at the end.
    d.rect(xw(32), 62, 6 * PX, 34, "dg-bad", rx=3)
    d.text(xw(35), 83, "Rework", size=12)
    d.text(xw(32) - 6, 112, "First look at working software: week 32", "dg-muted", anchor="end", size=11)
    d.text(xw(32) + 6, 112, "Fix 6 weeks late", "dg-muted", anchor="start", size=11)
    # agile
    d.text(X0, 142, "Agile: a working increment every two weeks", "dg-text", anchor="start", size=13, weight=600)
    # Sixteen two-week sprints; the third one (index 2) is highlighted because it absorbs the late request.
    for i in range(16):
        cls = "dg-warn" if i == 2 else "dg-accent"
        d.rect(xw(i * 2) + 0.5, 150, 2 * PX - 1.5, 34, cls, rx=2)
    d.text(xw(5), 171, "Fix", size=12)
    # Small diamond marker (SVG path) pointing at week 4.
    d._add(f'<path class="dg-accent" d="M{xw(4)} 188 l5 7 l-5 7 l-5 -7 Z"/>')
    d.text(xw(4) + 12, 200, "First look at working software: week 4", "dg-muted", anchor="start", size=11)
    d.text(320, 224, "Same request found in week 4, built in sprint three, date kept", "dg-muted", size=11)
    # Dashed vertical line at week 32, the old system's end date.
    # sunset
    d._add(f'<line class="dg-dash" x1="{xw(32)}" y1="30" x2="{xw(32)}" y2="232"/>')
    d.text(xw(32), 250, "ClassSpot sunset (week 32)", "dg-text", size=12)
    d.text(320, 278, "Illustrative schedule: the six-week rework is an assumption for the exercise.", "dg-muted", size=11)
    d.save(os.path.join(OUT, "w04a-waterfall-vs-agile.svg"))


def unified_process():
    """Draw the Unified Process grid: bars show how much each workflow is emphasized in each phase."""
    d = Diagram(720, 412, title="The Unified Process: phases and workflows",
                desc="A grid with four phases across the top (Inception, Elaboration, Construction, Transition) and ten "
                     "workflows down the side, seven engineering and three supporting. Bars in each cell show stylized "
                     "relative emphasis: business modeling and requirements peak early, implementation peaks in construction, "
                     "deployment peaks in transition. Iteration boxes under each phase show that every phase contains iterations.")
    phases = ["Inception", "Elaboration", "Construction", "Transition"]
    # X0 = left edge of the grid; CW = width of one phase column.
    X0, CW = 190, 130
    for i, p in enumerate(phases):
        d.rect(X0 + i * CW, 10, CW - 4, 30, "dg-accent", rx=4)
        d.text(X0 + i * CW + (CW - 4) / 2, 30, p, size=13, weight=600)
    # (workflow name, emphasis levels 0 to 4 for the four phases). None marks a section heading.
    rows = [
        ("Engineering workflows", None),
        ("Business modeling", [3, 1, 0, 0]),
        ("Requirements", [3, 4, 1, 0]),
        ("Analysis", [1, 4, 2, 0]),
        ("Design", [0, 4, 3, 0]),
        ("Implementation", [0, 2, 4, 1]),
        ("Testing", [0, 1, 3, 3]),
        ("Deployment", [0, 0, 1, 4]),
        ("Supporting workflows", None),
        ("Project management", [2, 2, 2, 2]),
        ("Configuration and change", [1, 2, 3, 3]),
        ("Environment", [3, 2, 1, 1]),
    ]
    y = 50
    for name, lv in rows:
        # Section heading row: print the title and a divider line.
        if lv is None:
            d.text(10, y + 14, name, "dg-muted", anchor="start", size=12, weight=700)
            d.line(10, y + 20, X0 + 4 * CW - 4, y + 20)
            y += 24
            continue
        d.text(10, y + 15, name, anchor="start", size=13)
        for i, l in enumerate(lv):
            d.rect(X0 + i * CW, y + 2, CW - 4, 18, "dg-box", rx=3)
            if l:
                # Bar width is proportional to the emphasis level (out of 4).
                d.rect(X0 + i * CW, y + 2, (CW - 4) * l / 4, 18, "dg-accent", rx=3)
        y += 25
    y += 6
    d.text(10, y + 20, "Iterations (the count varies)", "dg-muted", anchor="start", size=12)
    # Number of iterations drawn in each phase; split the column width evenly among them.
    for i, n in enumerate([1, 2, 3, 2]):
        w = (CW - 4 - (n - 1) * 4) / n
        for k in range(n):
            d.rect(X0 + i * CW + k * (w + 4), y + 6, w, 22, "dg-good", rx=3)
            d.text(X0 + i * CW + k * (w + 4) + w / 2, y + 22, f"#{k + 1}", size=11)
    d.text(360, y + 50, "Bar length is stylized emphasis, not measured effort. Verify exact emphasis against DWT.", "dg-muted", size=11)
    d.save(os.path.join(OUT, "w04a-unified-process.svg"))


if __name__ == "__main__":
    decomposition()
    timeline()
    unified_process()
    print("wrote 3 diagrams")
