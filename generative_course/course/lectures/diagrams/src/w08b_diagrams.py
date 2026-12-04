"""Generate the Lecture 8B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w08b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: a table of four acquisition options screened against three
hard constraints, the hybrid component design (bought platform plus built
components), a map of how the analysis models must agree with each other, and a
package cycle with one way to break it. All cost and schedule numbers are
illustrative teaching figures.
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
    # Rough rule of thumb: an average character is about 0.56 of the font size wide.
    """Print a warning when a line of text is probably wider than its shape, so it can be shortened."""
    if len(s) * size * 0.56 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


# --------------------------------------------------------- screens first ---
def screens():
    """Draw a grid of four options by three pass/fail screens; any single failure rules an option out."""
    d = Diagram(760, 318, title="Screens before scores: four acquisition options against three hard constraints",
                desc="A grid with four rows, custom build, packaged, outsourced build and hybrid, and four columns: "
                     "deadline screen, budget ceiling screen, scope screen and result. Custom build fails the deadline "
                     "(ready about Month 9.5) and the ceiling ($385K) and is out. Packaged passes the deadline "
                     "(Month 6.0) and ceiling ($245K) but fails scope because it has no equipment tracking, so it is out. "
                     "Outsourced fails the deadline (Month 8.5) and ceiling ($360K) and is out. Hybrid passes all three "
                     "(Month 6.4, $290K, all capabilities) and goes on to the weighted matrix. All figures are illustrative.")
    x0 = 4
    # Left x and width of the four result columns.
    colx = [150, 320, 490, 630]
    colw = [158, 158, 128, 126]
    heads = [("Deadline screen", "ready by Month 7"), ("Budget screen", "one-time within $310K"),
             ("Scope screen", "all in-scope capabilities"), ("Result", "")]
    d.text(x0, 24, "Option", "dg-muted", "start")
    for (h, sub), cx, cw in zip(heads, colx, colw):
        d.text(cx + cw / 2, 20, h, weight=700, size=13)
        if sub:
            d.text(cx + cw / 2, 36, sub, "dg-muted", size=11)
    rows = [
        # Each row: (option, three (pass-or-fail, text) screen results, overall result).
        ("Custom build", [("bad", "Month 9.5"), ("bad", "$385K"), ("good", "all covered")], ("bad", "Out")),
        ("Packaged", [("good", "Month 6.0"), ("good", "$245K"), ("bad", "no equipment")], ("bad", "Out")),
        ("Outsourced build", [("bad", "Month 8.5"), ("bad", "$360K"), ("good", "all covered")], ("bad", "Out")),
        ("Hybrid", [("good", "Month 6.4"), ("good", "$290K"), ("good", "all covered")], ("good", "Scored next")),
    ]
    y = 48
    # Row height and the gap between rows.
    rh, gap = 46, 8
    for name, cells, res in rows:
        d.text(x0, y + rh / 2 + 5, name, size=13, anchor="start", weight=600)
        for (kind, label), cx, cw in zip(cells, colx, colw):
            d.rect(cx, y, cw - 8, rh, "dg-good" if kind == "good" else "dg-bad")
            d.text(cx + (cw - 8) / 2, y + rh / 2 + 5, ("pass: " if kind == "good" else "fail: ") + label, size=12)
        kind, label = res
        d.rect(colx[3], y, colw[3] - 8, rh, "dg-accent" if kind == "good" else "dg-box")
        d.text(colx[3] + (colw[3] - 8) / 2, y + rh / 2 + 5, label, size=13, weight=700)
        y += rh + gap
    d.text(x0, y + 12, "Reading: any single fail removes the option, however well it would score on fit or control.", "dg-muted", "start", size=12)
    d.text(x0, y + 30, "Illustrative estimates. The ceiling, deadline, Month 4 decision and Months 7 to 8 conversion come from the case packet.", "dg-muted", "start", size=12)
    d.save(OUT + "w08b-screens-before-scores.svg")


# -------------------------------------------------------------- hybrid ---
def pt(x, y):
    """Return a bare point (no shape) that arrows can start or end on."""
    return {"cx": x, "cy": y, "shape": "point"}


def hybrid():
    """Draw a UML component diagram: a bought platform, two built components and an external payment gateway."""
    d = Diagram(760, 372, title="Hybrid design for PBMS: a bought booking platform and custom equipment tracking",
                desc="UML component diagram. A bought component, the booking and membership platform (classes, bookings, "
                     "waitlists, memberships, check-in), is joined to two built components, equipment tracking and "
                     "cross-studio reporting. Equipment tracking depends on the platform's studio and staff directory. "
                     "Reporting depends on the platform's booking export and on equipment tracking's equipment status. "
                     "The platform depends on the external payment gateway. A dashed boundary marks the seam: the "
                     "interfaces and code Pulse builds, owns and maintains. Bought components are shaded one way and "
                     "built components another.")
    d.text(380, 14, "Legend: shaded blue = bought, shaded amber = built, dashed frame = the seam", "dg-muted", size=11)
    # Dashed frame around the built parts: the seam Pulse owns and maintains.
    d._add('<rect class="dg-boundary" x="330" y="28" width="416" height="312" rx="8" stroke-dasharray="7 5"/>')

    # The component icon is drawn with an empty label; a colored rectangle and the text are then drawn on top to show bought versus built.
    plat = d.component(30, 44, 240, 106, "")
    d._add('<rect class="dg-accent" x="30" y="44" width="240" height="106" rx="6"/>')
    d.text(150, 72, "Booking and membership", weight=700, size=13)
    d.text(150, 88, "platform", weight=700, size=13)
    d.text(150, 108, "classes, bookings, waitlist,", "dg-muted", size=12)
    d.text(150, 124, "memberships, check-in", "dg-muted", size=12)
    d.text(150, 142, "acquired: buy and configure", size=12)

    eq = d.component(490, 44, 240, 106, "")
    d._add('<rect class="dg-warn" x="490" y="44" width="240" height="106" rx="6"/>')
    d.text(610, 74, "Equipment tracking", weight=700, size=13)
    d.text(610, 100, "equipment, condition status,", "dg-muted", size=12)
    d.text(610, 116, "maintenance history per studio", "dg-muted", size=12)
    d.text(610, 142, "acquired: build", size=12)

    rep = d.component(400, 234, 250, 84, "")
    d._add('<rect class="dg-warn" x="400" y="234" width="250" height="84" rx="6"/>')
    d.text(525, 262, "Cross-studio reporting", weight=700, size=13)
    d.text(525, 282, "fill rates, no-shows, downtime", "dg-muted", size=12)
    d.text(525, 302, "acquired: build", size=12)

    # The external payment gateway as a 3D box (UML node) with an "external" stereotype.
    gw = d.node3d(30, 252, 170, 70, "Payment gateway", stereotype="external")

    # Dashed dependency arrows show which component needs which; waypoints route around the other shapes.
    d.arrow(eq, plat, kind="dependency", via=[(380, 96)])
    d.text(380, 86, "studio and staff directory", size=12)
    d.arrow(pt(400, 276), pt(230, 150), kind="dependency", via=[(230, 276)])
    d.text(315, 268, "booking export", size=12)
    d.arrow(pt(600, 234), pt(600, 150), kind="dependency")
    d.text(610, 196, "equipment status", size=12, anchor="start")
    d.arrow(pt(100, 150), pt(100, 258), kind="dependency")
    d.text(110, 204, "payment requests", size=12, anchor="start")
    d.text(540, 358, "The seam: interfaces and code Pulse builds, owns and maintains", "dg-muted", size=12)
    d.save(OUT + "w08b-hybrid-components.svg")


# ------------------------------------------------------------ fidelity ---
def fidelity():
    """Draw six models as boxes with arrows carrying the review question that checks one against another."""
    d = Diagram(760, 372, title="Design-model review: how the analysis models must agree with each other",
                desc="Six boxes in two rows. Top row: requirements, use-case model, sequence model. Bottom row: activity "
                     "model, state machine model, class model. Arrows carry the review question. Requirements to use "
                     "cases: every requirement traced. Use cases to sequence: each scenario has an interaction. Use cases "
                     "to activity: each flow is a path and actors become swimlanes. Sequence to class: participants are "
                     "classes and messages are operations. Class to state machine: the state attribute and guard data "
                     "exist. State machine to use cases: every state-changing alternate flow has a transition. A band "
                     "across the bottom lists the cross-cutting checks: same steps in activity and sequence, naming, "
                     "layers and packages, coupling and cohesion.")
    # Box size, then three column x values and two row y values for the 2x3 layout.
    W, H = 150, 46
    x1, x2, x3 = 20, 305, 590
    y1, y2 = 24, 190
    req = d.box(x1, y1, W, H, "Requirements", "dg-accent")
    uc = d.box(x2, y1, W, H, "Use-case model")
    seq = d.box(x3, y1, W, H, "Sequence model")
    act = d.box(x1, y2, W, H, "Activity model")
    st = d.box(x2, y2, W, H, "State machine model")
    cls = d.box(x3, y2, W, H, "Class model")

    # Each arrow is labelled with the review question that checks one model against the next.
    d.arrow(req, uc, kind="directed")
    d.text(237, y1 + 4, "every requirement", size=12)
    d.text(237, y1 + 20, "is traced", size=12)
    d.arrow(uc, seq, kind="directed")
    d.text(522, y1 + 4, "each scenario has", size=12)
    d.text(522, y1 + 20, "an interaction", size=12)
    d.arrow(seq, cls, kind="directed")
    d.text(655, 98, "participants are classes,", size=12, anchor="end")
    d.text(655, 114, "messages are operations", size=12, anchor="end")
    d.arrow(cls, st, kind="directed")
    d.text(522, y2 + 4, "state attribute and", size=12)
    d.text(522, y2 + 20, "guard data exist", size=12)
    d.arrow(st, uc, kind="directed")
    d.text(390, 120, "every state-changing", size=12, anchor="start")
    d.text(390, 136, "alternate flow has", size=12, anchor="start")
    d.text(390, 152, "a transition", size=12, anchor="start")
    d.arrow(uc, act, kind="directed")
    d.text(20, 128, "each flow is a path,", size=12, anchor="start")
    d.text(20, 144, "actors become swimlanes", size=12, anchor="start")

    # Band of checks that apply to every model.
    d.rect(20, 266, 720, 86, "dg-warn")
    d.text(380, 288, "Cross-cutting checks on every model", weight=700, size=13)
    d.text(380, 310, "activity and sequence models show the same steps in the same order", size=12)
    d.text(380, 328, "same names for the same things; every class sits in a layer and a package", size=12)
    d.text(380, 345, "no coupling or cohesion smells", size=12)
    d.save(OUT + "w08b-model-fidelity.svg")


# ------------------------------------------------------------- packages ---
def package(d, x, y, w, h, label, cls="dg-box"):
    # Package outline as one SVG path: draw the tab (56px wide, 14px tall) then the body, using relative h/v moves, and close with z.
    """Draw a UML package symbol (folder tab plus body) and return a handle for the body."""
    d._add(f'<path class="{cls}" d="M{x} {y}h56v14h{w - 56}v{h - 14}h-{w}z"/>')
    d.text(x + w / 2, y + 14 + (h - 14) / 2 + 5, label, size=13, weight=600)
    return d._box(x, y + 14, w, h - 14)


def packages():
    """Draw a Booking/Membership package dependency cycle (left) and a one-way fix using an event (right)."""
    d = Diagram(760, 330, title="A package cycle between Booking and Membership, and one way to break it",
                desc="UML package diagram in two halves. Before: package Booking depends on package Membership to verify "
                     "an active membership, and package Membership depends on package Booking to check upcoming bookings "
                     "before a freeze, forming a cycle. After: Booking depends on Membership only; Membership announces a "
                     "membershipFrozen event that Booking listens for, so the freeze rule is enforced without "
                     "Membership knowing about Booking. A layer label notes that both packages sit in the problem-domain layer.")
    d.text(190, 22, "Before: a cycle", weight=700, size=14)
    d.text(570, 22, "After: one direction", weight=700, size=14)
    d.line(380, 8, 380, 232, "dg-dash")

    # Left half: a cycle (red). Each package depends on the other.
    package(d, 20, 60, 120, 80, "Booking", "dg-bad")
    package(d, 240, 60, 120, 80, "Membership", "dg-bad")
    d.arrow(pt(140, 94), pt(240, 94), kind="dependency")
    d.text(190, 86, "verify active", size=12)
    d.arrow(pt(240, 124), pt(140, 124), kind="dependency")
    d.text(190, 142, "check bookings", size=12)
    d.text(190, 176, "Each package needs the other to compile,", "dg-muted", size=12)
    d.text(190, 192, "test and change. A rule change in one", "dg-muted", size=12)
    d.text(190, 208, "can break the other.", "dg-muted", size=12)

    # Right half: one-way dependency (green). Membership publishes an event instead of calling Booking.
    package(d, 410, 60, 120, 80, "Booking", "dg-good")
    package(d, 630, 60, 120, 80, "Membership", "dg-good")
    d.arrow(pt(530, 104), pt(630, 104), kind="dependency")
    d.text(580, 96, "verify active", size=12)
    d.text(580, 134, "listens for", "dg-muted", size=11)
    d.text(580, 150, "membershipFrozen", "dg-mono", size=11)
    d.text(570, 184, "Membership announces the event and no", "dg-muted", size=12)
    d.text(570, 200, "longer knows Booking exists. Dependencies", "dg-muted", size=12)
    d.text(570, 216, "run one way.", "dg-muted", size=12)

    d.rect(20, 248, 720, 60, "dg-warn")
    d.text(380, 272, "Both packages sit in the problem-domain layer", weight=700, size=13)
    d.text(380, 292, "Dependencies between packages should run one way; cycles are a coupling smell.", size=12)
    d.save(OUT + "w08b-package-cycle.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    screens()
    hybrid()
    fidelity()
    packages()
