"""Generate the Lecture 14B diagrams (test planning and defect tracking). Run from the repo root:
    python3 course/lectures/diagrams/src/w14b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: traceability from a requirement through a use case and the
state machine down to test cases, the defect-report lifecycle as a state machine,
a severity-versus-priority grid, and boundary values for seat capacity and
cancel/check-in times.
Coordinates are pixel positions on each diagram's own canvas, so changing a number
moves or resizes a shape.
"""
import sys
from xml.sax.saxutils import escape

# Make the shared drawing toolkit (scripts/site/svgkit.py) importable. The script is meant
# to be run from the repository root, so this relative path points at it.
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

# Folder (relative to the repo root) where the finished SVG files are written.
OUT = "course/lectures/diagrams/"
# CSS for the halo: paint the outline behind the glyphs in the page background color.
HALO = "paint-order:stroke;stroke:var(--surface);stroke-width:4px;stroke-linejoin:round;"


def txt(d, x, y, s, anchor="middle", cls="dg-text", size=12, weight=None, halo=True):
    """Draw one text label as raw SVG, with an optional "halo" (background-colored outline) so it stays readable over lines."""
    st = f"font-size:{size}px;" + (HALO if halo else "") + (f"font-weight:{weight};" if weight else "")
    d._add(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}" style="{st}">{escape(s)}</text>')


def lab(d, x, y, lines, anchor="middle", size=12, lh=14, cls="dg-text"):
    """Draw several centered text lines starting at (x, y), `lh` pixels apart."""
    for i, s in enumerate(lines):
        txt(d, x, y + i * lh, s, anchor, cls=cls, size=size)


def path(d, pts, dash=False, marker=True):
    """Draw an arrow as a polyline through the given points (dashed if `dash`; arrowhead unless marker is False)."""
    d._marker("open")
    cls = "dg-dash" if dash else "dg-line"
    # SVG path data: "M" = move to the first point, then "L" = line to each next point.
    p = "M" + " L".join(f"{x} {y}" for x, y in pts)
    m = ' marker-end="url(#m-open)"' if marker else ""
    d._add(f'<path class="{cls}" d="{p}"{m}/>')


def badge(d, x, y, n):
    """Draw a small numbered circle used to refer to a row in the legend."""
    d._add(f'<circle class="dg-accent" cx="{x}" cy="{y}" r="9"/>')
    d.text(x, y + 4, str(n), size=11, weight=700)


def cbox(d, x, y, w, h, cls, lines, size=12, lh=15, weight=None, rx=6):
    """Rectangle with centered, possibly multi-line text."""
    d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}"/>')
    n = len(lines)
    # Vertical start so the block of lines is centered in the box.
    y0 = y + h / 2 - (n - 1) * lh / 2 + 4
    for i, s in enumerate(lines):
        d.text(x + w / 2, y0 + i * lh, s, size=size, weight=weight if i == 0 else None)
    return d._box(x, y, w, h)


def state_box(d, x, y, w, h, name, cls="dg-box"):
    """Draw a pill-shaped state box with its name centered."""
    d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}" rx="16"/>')
    d.text(x + w / 2, y + h / 2 + 5, name, weight=600, size=13)


# --------------------------------------------------------------------------------------
def traceability():
    """Draw a requirement, a use case with its flows, state-machine rules and test cases, joined by "traces to" arrows."""
    d = Diagram(760, 452, title="Traceability from requirement to test case",
                desc="Left, requirement FR-04: a real-time authoritative booking list at the front desk. Middle top, "
                     "use case UC-06 Check In at Front Desk with its main flow and alternate flows 2a (no booking today) "
                     "and 2b (membership frozen or cancelled). Middle bottom, two rules from the Booking state machine: "
                     "Confirmed to CheckedIn on checkIn with guard on class day before class end, and checkIn is not "
                     "accepted in any other state. Right, five test cases TC-06-01 to TC-06-05, each with a dashed "
                     "arrow to the flow or rule it verifies. UC-06 has a dashed arrow to FR-04.")
    # Left: the requirement being verified.
    # requirement
    fr = cbox(d, 12, 120, 150, 96, "dg-accent",
              ["FR-04", "Real-time, authoritative", "booking list at", "the front desk"], weight=700)
    # Middle top: the use case with its main flow and two alternate flows.
    # use case group
    d._add('<rect class="dg-boundary" x="214" y="14" width="260" height="262" rx="6"/>')
    txt(d, 226, 34, "UC-06 Check In at Front Desk", "start", weight=700, size=13)
    f1 = cbox(d, 230, 48, 228, 56, "dg-box", ["Main flow", "select member, verify, mark CheckedIn"])
    f2 = cbox(d, 230, 118, 228, 56, "dg-box", ["Alternate 2a", "no booking today: offer walk-in"])
    f3 = cbox(d, 230, 188, 228, 56, "dg-box", ["Alternate 2b", "membership frozen or cancelled: block"])
    # Middle bottom: two rules taken from the Booking state machine.
    # state machine group
    d._add('<rect class="dg-boundary" x="214" y="296" width="260" height="146" rx="6"/>')
    txt(d, 226, 316, "Booking state machine (Week 7B)", "start", weight=700, size=13)
    r1 = cbox(d, 230, 328, 228, 50, "dg-box", ["checkIn: Confirmed to CheckedIn", "[on class day, before class end]"], size=12, lh=15)
    r2 = cbox(d, 230, 386, 228, 46, "dg-box", ["No other state accepts checkIn", "(Waitlisted, Cancelled, ...)"], size=12, lh=15)
    # Right: one test case per flow or rule, each with a dashed arrow to what it verifies.
    # tests
    ts = []
    specs = [(48, "TC-06-01", "Check in a Confirmed booking", f1),
             (118, "TC-06-02", "Arrive with no booking today", f2),
             (188, "TC-06-03", "Frozen membership is blocked", f3),
             (328, "TC-06-04", "Arrive 1 min before / after class end", r1),
             (386, "TC-06-05", "Cancelled or Waitlisted: rejected", r2)]
    for y, tid, name, tgt in specs:
        # Test boxes match the height of the box they point at.
        h = 56 if y < 300 else (50 if y == 328 else 46)
        t = cbox(d, 530, y, 218, h, "dg-good", [tid, name], weight=700)
        d.arrow(t, tgt, kind="dependency")
        ts.append(t)
    # Dashed arrow showing the use case traces back to the requirement.
    # UC-06 traces to FR-04
    path(d, [(214, 168), (162, 168)], dash=True)
    txt(d, 188, 160, "traces to", "middle", cls="dg-muted", size=11)
    d.text(380, 289, "Every flow and rule has at least one test; every test points at something.", "dg-muted", size=12)
    d.save(OUT + "w14b-test-traceability.svg")


# --------------------------------------------------------------------------------------
def lifecycle():
    """Draw the defect lifecycle state machine with numbered transitions and a legend of events, guards and effects."""
    d = Diagram(760, 560, title="Defect lifecycle state machine",
                desc="State machine for a defect report. Initial dot into New. New to Open on triageAccepts with guard "
                     "reproduced, in scope and not a duplicate; New to Rejected on triageRejects; New to Duplicate on triageDuplicate. "
                     "Open to Fixed on fixCommitted; Fixed to Closed on retestPasses with guard passes in the fix build; "
                     "Fixed back to Open on retestFails. Open to Deferred on deferDecision with guard severity is not "
                     "Critical; Deferred to Open on releaseScheduled. Open to Rejected on notADefect; Rejected to Open on "
                     "newEvidence. Closed to Open on defectReturns. A numbered list below gives the full event, guard "
                     "and effect for each transition. Duplicate is terminal.")
    W, H = 96, 48
    # The main path New, Open, Fixed, Closed runs left to right on one row; side states sit above and below.
    # spine
    NX, OX, FX, CX = 40, 236, 452, 650
    SY = 150
    # Positions of the side states (Rejected, Duplicate, Deferred).
    rows = {"Rejected": (NX, 50), "Duplicate": (NX, 250), "Deferred": (OX, 250)}
    state_box(d, NX, SY, W, H, "New")
    state_box(d, OX, SY, W, H, "Open")
    state_box(d, FX, SY, W, H, "Fixed", "dg-accent")
    state_box(d, CX, SY, W, H, "Closed", "dg-good")
    state_box(d, NX, 50, W, H, "Rejected", "dg-warn")
    state_box(d, OX, 250, W, H, "Deferred", "dg-warn")
    state_box(d, NX, 250, W, H, "Duplicate", "dg-warn")
    # Small bullseye in the corner marks Duplicate as a terminal state.
    # terminal marker on Duplicate
    cx, cy = NX + W - 12, 250 + 12
    d._add(f'<circle class="dg-box" cx="{cx}" cy="{cy}" r="6.5"/><circle class="dg-filled" cx="{cx}" cy="{cy}" r="3"/>')
    # initial
    d.initial(16, SY + 24, r=6)
    path(d, [(22, SY + 24), (NX, SY + 24)])
    # 1 New -> Open
    path(d, [(NX + W, SY + 24), (OX, SY + 24)])
    txt(d, (NX + W + OX) / 2, SY + 16, "triageAccepts")
    badge(d, (NX + W + OX) / 2, SY + 42, 1)
    # 2 New -> Rejected
    path(d, [(NX + 30, SY), (NX + 30, 98)])
    txt(d, NX + 38, 130, "triageRejects", "start")
    badge(d, NX + 14, 124, 2)
    # 3 New -> Duplicate
    path(d, [(NX + 30, SY + H), (NX + 30, 250)])
    txt(d, NX + 38, 226, "triageDuplicate", "start")
    badge(d, NX + 14, 220, 3)
    # 4 Open -> Fixed (upper), 5 Fixed -> Open (lower)
    path(d, [(OX + W, SY + 12), (FX, SY + 12)])
    txt(d, (OX + W + FX) / 2, SY + 4, "fixCommitted")
    badge(d, (OX + W + FX) / 2 + 66, SY + 4 - 4, 4)
    path(d, [(FX, SY + 36), (OX + W, SY + 36)])
    txt(d, (OX + W + FX) / 2, SY + 54, "retestFails")
    badge(d, (OX + W + FX) / 2 + 52, SY + 52, 5)
    # 6 Fixed -> Closed
    path(d, [(FX + W, SY + 24), (CX, SY + 24)])
    txt(d, (FX + W + CX) / 2, SY + 16, "retestPasses")
    badge(d, (FX + W + CX) / 2, SY + 42, 6)
    # 7 Open -> Deferred, 8 Deferred -> Open
    path(d, [(OX + 28, SY + H), (OX + 28, 250)])
    txt(d, OX + 20, 238, "deferDecision", "end")
    badge(d, OX + 44, 222, 7)
    path(d, [(OX + 68, 250), (OX + 68, SY + H)])
    txt(d, OX + 84, 238, "releaseScheduled", "start")
    badge(d, OX + 88, 222, 8)
    # 9 Open -> Rejected (notADefect), 10 Rejected -> Open (newEvidence)
    path(d, [(OX + 24, SY), (OX + 24, 74), (NX + W, 74)])
    txt(d, 178, 68, "notADefect")
    badge(d, OX + 40, 112, 9)
    path(d, [(NX + 48, 50), (NX + 48, 20), (OX + 56, 20), (OX + 56, SY)])
    txt(d, 164, 14, "newEvidence")
    badge(d, OX + 72, 112, 10)
    # 11 Closed -> Open (defectReturns)
    path(d, [(CX + 48, SY), (CX + 48, 40), (OX + 80, 40), (OX + 80, SY)])
    txt(d, 520, 34, "defectReturns")
    badge(d, 590, 55, 11)
    # Numbered legend: each badge on the diagram matches a line giving the event, guard and effect.
    # legend list
    ly = 336
    txt(d, 12, ly, "Transitions: event [guard] / effect", "start", weight=700, size=13, halo=False)
    items = [
        "1  triageAccepts [reproduced, in scope, not a duplicate] / set severity, priority and owner",
        "2  triageRejects [as specified or not reproducible, not a duplicate] / record the reason",
        "3  triageDuplicate [matches an existing report] / link to the original, merge evidence",
        "4  fixCommitted [change is in a test build] / record the build number",
        "5  retestFails [defect still present in the fix build] / attach new evidence, notify the developer",
        "6  retestPasses [passes in the fix build, checked by a tester, not the developer] / run regression tests",
        "7  deferDecision [severity is not Critical, triage board approves] / record the target release",
        "8  releaseScheduled [target release reached] / reassign an owner",
        "9  notADefect [triage board agrees the behavior matches the specification] / record the reason",
        "10 newEvidence [reporter shows the behavior breaks the specification] / reopen for triage",
        "11 defectReturns [same defect reproduces in a later build] / link the build (policy choice, see text)",
    ]
    for i, s in enumerate(items):
        txt(d, 12, ly + 22 + i * 17, s, "start", cls="dg-mono", size=11, halo=False)
    d.text(12, ly + 22 + len(items) * 17 + 6,
           "Duplicate (bullseye) is terminal. Closed is not final here because policy allows a returning defect to reopen.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w14b-defect-lifecycle.svg")


# --------------------------------------------------------------------------------------
def severity_priority():
    """Draw a 2x2 grid of severity against priority with an example defect and action in each cell."""
    d = Diagram(720, 430, title="Severity versus priority grid",
                desc="A two by two grid. Columns are priority, low then high. Rows are severity, high then low. "
                     "High severity and high priority: the last seat is granted to two members at once, fix now. High "
                     "severity and low priority: the utilization report export crashes for a three year custom range "
                     "that nobody has asked for, plan it and offer a workaround. Low severity and high priority: the "
                     "studio name is misspelled on the booking confirmation days before launch, fix it first. Low "
                     "severity and low priority: help text is slightly misaligned on the manager dashboard, defer.")
    # Grid origin and size of each cell.
    gx, gy, cw, ch = 130, 56, 290, 150
    txt(d, gx + cw, 24, "Priority: how soon the business needs the fix", "middle", weight=700, size=13, halo=False)
    txt(d, gx + cw / 2, 48, "Lower", "middle", cls="dg-muted", halo=False)
    txt(d, gx + cw * 1.5, 48, "Higher", "middle", cls="dg-muted", halo=False)
    # Vertical axis title, rotated 90 degrees.
    d._add(f'<text class="dg-text" transform="translate(30 {gy + ch}) rotate(-90)" text-anchor="middle" '
           f'style="font-size:13px;font-weight:700">Severity: how bad the effect is</text>')
    txt(d, gx - 10, gy + ch / 2 + 4, "Higher", "end", cls="dg-muted", halo=False)
    txt(d, gx - 10, gy + ch * 1.5 + 4, "Lower", "end", cls="dg-muted", halo=False)
    cells = [
        # Each cell: (column, row, color, [action, example lines]). Column 1 = higher priority, row 0 = higher severity.
        (0, 0, "dg-warn", ["Plan it, offer a workaround", "Report export crashes on a", "three-year custom range that", "nobody has requested yet"]),
        (1, 0, "dg-bad", ["Fix now", "The last seat is granted to", "two members at once"]),
        (0, 1, "dg-box", ["Defer, review each release", "Help text is slightly", "misaligned on the manager", "dashboard"]),
        (1, 1, "dg-accent", ["Fix early, it is cheap", "Studio name is misspelled on", "the booking confirmation,", "days before launch"]),
    ]
    for c, r, cls, lines in cells:
        x, y = gx + c * cw, gy + r * ch
        d._add(f'<rect class="{cls}" x="{x + 4}" y="{y + 4}" width="{cw - 8}" height="{ch - 8}" rx="8"/>')
        d.text(x + cw / 2, y + 34, lines[0], weight=700, size=14)
        for i, s in enumerate(lines[1:]):
            d.text(x + cw / 2, y + 62 + i * 18, s, size=13)
    d.text(gx + cw, gy + 2 * ch + 28, "Testers propose severity from the effect; the business sets priority at triage.",
           "dg-muted", size=12)
    d.text(gx + cw, gy + 2 * ch + 46, "The two can disagree, and that is why there are two fields.", "dg-muted", size=12)
    d.save(OUT + "w14b-severity-priority.svg")


# --------------------------------------------------------------------------------------
def boundaries():
    """Draw boundary-value test points for seat capacity (top) and for cancel and check-in times (bottom)."""
    d = Diagram(760, 392, title="Boundary values for capacity and class time",
                desc="Top: requests for a class with capacity 20. Requests 1 to 20 are Confirmed and request 21 onward "
                     "is Waitlisted. Test points are the 19th, 20th and 21st request, with the 1st at the lower edge. "
                     "Bottom: a time line with class start and class end. A member may cancel before class start and "
                     "check in on the class day before class end. Test points are one minute before and one minute "
                     "after each cutoff, and the cutoff itself, which is where off-by-one comparisons fail.")
    txt(d, 12, 24, "Seats: capacity is 20, so the edge is between the 20th and 21st request", "start", weight=700, size=13, halo=False)
    x0, x1, y = 40, 720, 96
    # Pixels per request number: the scale holds requests 1 to 22 plus margin.
    unit = (x1 - x0) / 23
    def px(n):
        """Convert a request number on the seat scale into an x pixel."""
        return x0 + n * unit
    # The first 20 requests get seats (Confirmed); later ones are Waitlisted. The edge sits at 20.5, between request 20 and 21.
    d._add(f'<rect class="dg-good" x="{px(0)}" y="{y}" width="{px(20.5) - px(0)}" height="34" rx="4"/>')
    d._add(f'<rect class="dg-warn" x="{px(20.5)}" y="{y}" width="{px(23) - px(20.5)}" height="34" rx="4"/>')
    txt(d, (px(0) + px(20.5)) / 2 - 30, y + 22, "Confirmed", "middle", weight=700, halo=False)
    txt(d, (px(20.5) + px(23)) / 2, y + 22, "Waitlisted", "middle", weight=700, halo=False)
    # Tick marks and numbers for the requests around the edge.
    for n in (1, 18, 19, 20, 21, 22):
        d._add(f'<line class="dg-line" x1="{px(n - 0.5)}" y1="{y + 34}" x2="{px(n - 0.5)}" y2="{y + 42}"/>')
        txt(d, px(n - 0.5), y + 56, str(n), "middle", cls="dg-muted", size=12, halo=False)
    txt(d, px(0), y + 76, "Numbers on the scale are the request number for that booking attempt.", "start", cls="dg-muted", size=12, halo=False)
    # The test points: first request, one under the edge, the last seat and the first over.
    for n, note, anc, ly in ((1, "lowest edge", "start", 38), (19, "one under", "end", 38),
                             (20, "last seat", "middle", 56), (21, "first over", "start", 38)):
        xx = px(n - 0.5)
        d._add(f'<circle class="dg-accent" cx="{xx}" cy="{y - 22}" r="7"/>')
        d._add(f'<line class="dg-dash" x1="{xx}" y1="{y - 15}" x2="{xx}" y2="{y}"/>')
        txt(d, xx + (-4 if anc == "end" else 4 if anc == "start" else 0), y - ly, note, anc, size=12, halo=False)
    txt(d, 12, 216, "Time: cancellation and check-in cutoffs from the Booking state machine", "start", weight=700, size=13, halo=False)
    ty = 276
    tx0, tx1 = 40, 720
    # Pixels per time unit on a 0 to 10 scale.
    tu = (tx1 - tx0) / 10
    def tp(n):
        """Convert a position on the time line (0 to 10) into an x pixel."""
        return tx0 + n * tu
    # Cancel is allowed until the class starts (position 4); check-in is allowed from then until the class ends (position 8).
    # bands: cancel allowed [0..4], check-in allowed [1..8]
    d._add(f'<rect class="dg-good" x="{tp(0)}" y="{ty - 34}" width="{tp(4) - tp(0)}" height="22" rx="4"/>')
    txt(d, (tp(0) + tp(4)) / 2, ty - 18, "memberCancels allowed", "middle", halo=False)
    d._add(f'<rect class="dg-accent" x="{tp(4)}" y="{ty - 34}" width="{tp(8) - tp(4)}" height="22" rx="4"/>')
    txt(d, (tp(4) + tp(8)) / 2, ty - 18, "checkIn allowed", "middle", halo=False)
    d._add(f'<line class="dg-line" x1="{tp(0)}" y1="{ty}" x2="{tp(10)}" y2="{ty}"/>')
    for n, name in ((4, "class starts"), (8, "class ends")):
        d._add(f'<line class="dg-line" x1="{tp(n)}" y1="{ty - 40}" x2="{tp(n)}" y2="{ty + 10}" style="stroke-width:2.4"/>')
        txt(d, tp(n), ty + 28, name, "middle", weight=700, size=12, halo=False)
    # Off-by-one test points: one minute before, at, and one minute after each cutoff.
    for n in (3.5, 4, 4.5, 7.5, 8, 8.5):
        d._add(f'<circle class="dg-accent" cx="{tp(n)}" cy="{ty}" r="6"/>')
    txt(d, tp(3.5), ty + 46, "-1 min", "middle", cls="dg-muted", halo=False)
    txt(d, tp(4.5), ty + 46, "+1 min", "middle", cls="dg-muted", halo=False)
    txt(d, tp(7.5), ty + 46, "-1 min", "middle", cls="dg-muted", halo=False)
    txt(d, tp(8.5), ty + 46, "+1 min", "middle", cls="dg-muted", halo=False)
    txt(d, tp(4), ty + 62, "at the cutoff", "middle", cls="dg-muted", halo=False)
    txt(d, tp(8), ty + 62, "at the cutoff", "middle", cls="dg-muted", halo=False)
    d.text(tp(0), ty + 28, "earlier", "dg-muted", "start", size=12)
    d.save(OUT + "w14b-boundary-values.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    traceability()
    lifecycle()
    severity_priority()
    boundaries()
    print("wrote 4 diagrams")
