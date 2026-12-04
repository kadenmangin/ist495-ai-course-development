"""Generate the Week 5 Lecture A diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w05a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The three figures are: a traceability chain (need to requirement to use case to
design to test), the analysis-phase activity flow, and an as-is versus to-be view of
the booking environment.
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


def pt(x, y):
    """Return a bare point (no shape) that arrows can start or end on."""
    return {"cx": x, "cy": y, "shape": "point"}


def trace_chain():
    """Draw five linked boxes (need, requirement, use case, design, test) with forward and backward trace arrows."""
    W, H = 760, 300
    d = Diagram(W, H, title="Traceability chain from business need to test",
                desc="Five boxes in a row show one Pulse Fitness thread. Business need BR-1, members start classes on time. "
                     "Requirement FR-12, find a booking by the first letters of a name and check the member in. Use case UC-06, "
                     "Check In at Front Desk. Design element, the checkIn operation on the Booking class. Test, search by first "
                     "letters and check in at peak. Solid arrows run forward from need to test (forward traceability). Dashed "
                     "arrows run backward from test to need (backward traceability). A bracket marks the first three links as "
                     "buildable this week and the last two as added in design and testing.")
    # Box width/height, gap between boxes, left margin and top of the row.
    bw, bh, gap, x0, y0 = 124, 112, 31, 8, 74
    # Each stage: (name, identifier, two text lines).
    stages = [
        ("Business need", "BR-1", ["Members start", "classes on time"]),
        ("Requirement", "FR-12", ["Find a booking by", "first letters, check in"]),
        ("Use case", "UC-06", ["Check In at", "Front Desk"]),
        ("Design", "Booking", ["checkIn()", "operation"]),
        ("Test", "TC-12", ["Search, check in,", "at peak load"]),
    ]
    hs = []
    for i, (name, ident, lines) in enumerate(stages):
        x = x0 + i * (bw + gap)
        h = d.rect(x, y0, bw, bh, "dg-box")
        d.text(x + bw / 2, y0 + 24, name, weight=700, size=13)
        d.text(x + bw / 2, y0 + 48, ident, "dg-mono", size=13)
        d.lines(x + bw / 2, y0 + 72, lines, "dg-muted", "middle", lh=16, size=12)
        hs.append(h)
    # Solid arrows run left to right, need to test (forward traceability).
    # forward arrows (solid)
    for i in range(4):
        a = hs[i]
        b = hs[i + 1]
        d.arrow(pt(a["x"] + a["w"], y0 + 40), pt(b["x"], y0 + 40), "flow")
    # Dashed arrows run right to left, test back to need (backward traceability).
    # backward arrows (dashed), below the boxes
    for i in range(4, 0, -1):
        a = hs[i]
        b = hs[i - 1]
        d.arrow(pt(a["x"], y0 + 96), pt(b["x"] + b["w"], y0 + 96), "dependency")
    d.text(W / 2, y0 + bh + 40, "Forward: does every need reach a test?   Backward: does every test answer to a need?", "dg-muted", size=12)
    # Two brackets above the row mark which links are buildable now and which come later.
    # brackets
    d.line(x0, 58, x0 + 3 * bw + 2 * gap, 58, "dg-line")
    d.line(x0, 58, x0, 66, "dg-line")
    d.line(x0 + 3 * bw + 2 * gap, 58, x0 + 3 * bw + 2 * gap, 66, "dg-line")
    d.text(x0 + (3 * bw + 2 * gap) / 2, 46, "Links you can build this week", weight=600, size=13)
    # Left x of the fourth box, where the second bracket starts.
    xs = x0 + 3 * (bw + gap)
    d.line(xs, 58, xs + 2 * bw + gap, 58, "dg-line")
    d.line(xs, 58, xs, 66, "dg-line")
    d.line(xs + 2 * bw + gap, 58, xs + 2 * bw + gap, 66, "dg-line")
    d.text(xs + (2 * bw + gap) / 2, 46, "Added in design and testing", "dg-muted", size=13)
    d.text(W / 2, 24, "One Pulse Fitness thread, traced in both directions", weight=700, size=14)
    d.note(120, 238, 520, 44, "Each box keeps a stable identifier, so a link never depends on wording.")
    d.save(OUT + "w05a-trace-chain.svg")


def analysis_flow():
    """Draw a UML activity diagram of the analysis phase, ending in a decision to revise, approve or stop."""
    W, H = 760, 340
    d = Diagram(W, H, title="Analysis phase flow from system request to proposal decision",
                desc="UML activity diagram. The system request from planning is an input. After the initial node the team chooses an "
                     "analysis strategy covering as-is and to-be, gathers and analyzes requirements, writes the requirements "
                     "definition, builds analysis models, and assembles the system proposal. A decision then branches: revise scope "
                     "returns to the requirements definition, approve moves to design, and stop ends the project.")
    ini = d.initial(22, 82)
    a1 = d.action(44, 58, 124, 48, "Analysis strategy:\nas-is and to-be")
    a2 = d.action(200, 58, 140, 48, "Gather and analyze\nrequirements")
    a3 = d.action(372, 58, 150, 48, "Write requirements\ndefinition")
    a4 = d.action(556, 58, 130, 48, "Build analysis\nmodels")
    a5 = d.action(556, 190, 130, 48, "Assemble system\nproposal")
    dec = d.decision(458, 214, 70, 46)
    ok = d.action(196, 192, 150, 48, "Move to design\n(strategy decision)")
    fin = d.final(120, 216)
    stp = d.final(458, 306)
    req = d.note(44, 150, 124, 44, "System request")
    d.arrow(ini, a1, "flow")
    d.arrow(a1, a2, "flow")
    d.arrow(a2, a3, "flow")
    d.arrow(a3, a4, "flow")
    d.arrow(a4, a5, "flow")
    d.arrow(a5, dec, "flow")
    d.arrow(dec, ok, "flow")
    d.arrow(ok, fin, "flow")
    # "Revise scope" loops back to rewrite the requirements definition.
    d.arrow(dec, a3, "flow")
    d.arrow(dec, stp, "flow")
    # Dashed arrow: the system request is an input to the analysis strategy.
    d.arrow(req, a1, "dependency")
    d.text(468, 156, "[revise scope]", "dg-muted", "start", size=12)
    d.text(386, 204, "[approve]", "dg-muted", "middle", size=12)
    d.text(468, 270, "[stop or defer]", "dg-muted", "start", size=12)
    d.save(OUT + "w05a-analysis-flow.svg")


def as_is_to_be():
    """Draw two panels, the current three-tool setup and the planned single system, plus a strip of gaps with requirement IDs."""
    W, H = 760, 400
    d = Diagram(W, H, title="As-is and to-be booking environment at Pulse Fitness",
                desc="Two panels. As-is: members book in ClassSpot, front-desk associates retype member details into FitBill, and "
                     "equipment condition lives in a paper binder; the three tools do not talk to each other. To-be: members, front-desk "
                     "associates, instructors and equipment coordinators use one PBMS covering membership, booking, check-in, equipment "
                     "and reporting, which integrates with the existing payment gateway. A gap strip below links each as-is problem to "
                     "requirement identifiers.")
    d.rect(8, 8, 352, 268, "dg-box")
    d.rect(400, 8, 352, 268, "dg-box")
    d.text(184, 30, "As-is (today)", weight=700, size=14)
    d.text(576, 30, "To-be (PBMS)", weight=700, size=14)
    # Left panel: today's separate tools and who uses them.
    # as-is
    m = d.box(24, 52, 100, 40, "Member")
    fd = d.box(24, 128, 100, 40, "Front desk")
    ec = d.box(24, 204, 100, 40, "Coordinator")
    cs = d.box(214, 52, 130, 44, "ClassSpot", sub="booking, no waitlist")
    fb = d.box(214, 128, 130, 44, "FitBill", sub="membership billing")
    pb = d.box(214, 204, 130, 44, "Paper binder", sub="equipment status")
    d.arrow(m, cs, "plain")
    d.arrow(fd, cs, "plain")
    d.arrow(fd, fb, "plain")
    d.arrow(ec, pb, "plain")
    d.text(168, 266, "no link between the three tools", "dg-muted", size=12)
    # Right panel: one integrated system used by every role.
    # to-be
    p = d.rect(520, 52, 220, 124, "dg-accent")
    d.text(630, 82, "PBMS", weight=700, size=14)
    d.text(630, 112, "membership, booking, check-in,", "dg-muted", size=12)
    d.text(630, 128, "equipment, reporting", "dg-muted", size=12)
    d.text(630, 154, "one record per member", "dg-muted", size=12)
    mm = d.box(416, 52, 84, 34, "Member")
    ff = d.box(416, 100, 84, 34, "Front desk")
    ii = d.box(416, 148, 84, 34, "Instructor")
    cc = d.box(416, 196, 84, 34, "Coordinator")
    gw = d.box(560, 212, 140, 40, "Payment gateway", sub="integrated")
    for h in (mm, ff, ii):
        d.arrow(h, p, "plain")
    # Waypoint keeps this arrow from crossing the other role boxes.
    d.arrow(cc, p, "plain", via=[(508, 213)])
    d.arrow(p, gw, "plain")
    # Bottom strip: each problem with the requirement IDs (FR-nn) that close it.
    # gap strip
    d.rect(8, 292, 744, 100, "dg-box")
    d.text(380, 314, "Gaps to close, each traced to requirements", weight=700, size=13)
    d.text(24, 340, "No real waitlist, silent overfill", "dg-text", "start", size=12)
    d.text(736, 340, "FR-02, FR-03, FR-07", "dg-mono", "end", size=12)
    d.text(24, 362, "Member details retyped in two tools", "dg-text", "start", size=12)
    d.text(736, 362, "FR-09, FR-13", "dg-mono", "end", size=12)
    d.text(24, 384, "Equipment status on paper, invisible to corporate", "dg-text", "start", size=12)
    d.text(736, 384, "FR-06, FR-08", "dg-mono", "end", size=12)
    d.save(OUT + "w05a-as-is-to-be.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    trace_chain()
    analysis_flow()
    as_is_to_be()
