"""Generator for the Week 1 Lecture B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w01b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: a block diagram of the booking system, nested system
boundaries (hierarchy), the three views of an information system (technical, social
and socio-technical), and a before/after picture of technology integration.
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
    """Return a bare point (no shape) that arrows can start or end on, for flows that cross the diagram edge."""
    return {"cx": x, "cy": y, "shape": "point"}


# ---------------------------------------------------------------- 1. block diagram
def block_diagram():
    """Draw a block diagram: inputs, a boundary with four elements and a feedback loop, and outputs."""
    d = Diagram(720, 400, title="Block diagram of the Pulse Fitness booking system",
                desc="Block diagram: inputs flow in from the left (booking request and class schedule as information, "
                     "electrical power as energy) into a boundary that contains four elements (capacity check, booking "
                     "records, waitlist queue, notifier) with a feedback loop from the waitlist back to the capacity "
                     "check. Outputs flow out to the right (confirmation and utilization report as information, "
                     "waste heat as energy). The environment lies outside the boundary.")
    # Boundary box: only what is inside belongs to the system.
    d.system_boundary(170, 36, 380, 290, "Boundary: PBMS booking system")
    d.text(360, 78, "Function: reserve class seat", "dg-muted")
    # The four internal elements; each box call returns a handle that arrows can connect.
    a = d.box(196, 100, 120, 46, "Capacity check", "dg-accent")
    b = d.box(404, 100, 120, 46, "Booking records")
    c = d.box(196, 230, 120, 46, "Waitlist queue")
    e = d.box(404, 230, 120, 46, "Notifier")
    d.arrow(a, b, "directed")
    d.text(360, 118, "reads and", "dg-muted", size=11)
    d.text(360, 133, "writes", "dg-muted", size=11)
    d.arrow(a, c, "directed")
    d.text(264, 192, "class full", "dg-muted", "start", size=11)
    d.arrow(b, e, "directed")
    # feedback loop: waitlist back to capacity check, routed on the left inside the boundary
    d.arrow(c, a, "directed", via=[(184, 253), (184, 123)])
    d.text(188, 176, "spot", "dg-muted", "start", size=11)
    d.text(188, 190, "opened", "dg-muted", "start", size=11)
    d.text(188, 204, "(feedback)", "dg-muted", "start", size=11)
    # Input flows: (y position, label, kind). Kind is "information" or "energy".
    ins = [(110, "booking request", "information"), (190, "class schedule", "information"),
           (270, "electrical power", "energy")]
    # Draw an arrow from the left edge into the boundary, with its label and kind above/below.
    for y, lab, kind in ins:
        d.arrow(pt(14, y), pt(170, y), "flow")
        d.text(92, y - 8, lab, size=13)
        d.text(92, y + 16, kind, "dg-muted", size=12)
    # Output flows, drawn the same way on the right-hand side.
    outs = [(110, "confirmation", "information"), (190, "utilization report", "information"),
            (270, "waste heat", "energy")]
    for y, lab, kind in outs:
        d.arrow(pt(550, y), pt(708, y), "flow")
        d.text(629, y - 8, lab, size=13)
        d.text(629, y + 16, kind, "dg-muted", size=12)
    d.text(92, 62, "Inputs flow in", "dg-text", size=13, weight=700)
    d.text(629, 62, "Outputs flow out", "dg-text", size=13, weight=700)
    d.text(360, 358, "Environment: members, studio managers, the payment gateway, the power grid", "dg-muted")
    d.text(360, 378, "Everything outside the boundary that exchanges flows with the system", "dg-muted", size=12)
    d.save(OUT + "w01b-block-diagram.svg")


# ---------------------------------------------------------------- 2. hierarchy
def hierarchy():
    """Draw nested system boundaries: operations contain PBMS, which contains a zoomed-in booking subsystem."""
    d = Diagram(720, 410, title="Systems nest: Pulse operations, PBMS, the booking subsystem",
                desc="Nested boundaries. The outer system is Pulse Fitness operations. Inside it sit the people "
                     "(members, front desk, instructors) and the PBMS system. PBMS contains five subsystems: "
                     "membership, booking, check-in, equipment and reporting. The booking subsystem is expanded "
                     "below into capacity check, waitlist and notifications. A system at one level is a component "
                     "at the next level up.")
    d.system_boundary(8, 8, 704, 394, "Pulse Fitness operations (a larger system)")
    # Left-hand box: the people who use the system.
    people = d.box(24, 60, 130, 70, "Members, front", "dg-box", sub="desk, instructors")
    d.system_boundary(196, 40, 504, 350, "PBMS: a system, and a component of the whole")
    # Invisible point on the left edge of the PBMS boundary, used as the arrow target.
    pbms_left = {"cx": 196, "cy": 95, "shape": "point"}
    d.arrow(people, pbms_left, "plain")
    d.text(176, 82, "use", "dg-muted", "middle", size=12)
    # The five PBMS subsystems, laid out in a row 98px apart; Booking is highlighted.
    names = ["Membership", "Booking", "Check-in", "Equipment", "Reporting"]
    for i, n in enumerate(names):
        x = 212 + i * 98
        d.box(x, 70, 90, 40, n, "dg-accent" if n == "Booking" else "dg-box")
    d.system_boundary(236, 170, 444, 200, "Booking subsystem, zoomed in")
    d.box(258, 214, 118, 44, "Capacity check")
    d.box(398, 214, 118, 44, "Waitlist queue")
    d.box(538, 214, 118, 44, "Notifications")
    d.text(458, 306, "Each box could be opened into smaller parts.", "dg-muted", size=12)
    d.text(458, 326, "Where you stop is set by the question you ask.", "dg-muted", size=12)
    # Dashed lines from the Booking box to the zoomed-in view show that it is an enlargement.
    d.line(309, 110, 240, 170, "dg-dash")
    d.line(381, 110, 676, 170, "dg-dash")
    d.save(OUT + "w01b-system-hierarchy.svg")


# ---------------------------------------------------------------- 3. three views
def three_views():
    """Draw two overlapping ellipses: the technological view, the social view and their overlap."""
    d = Diagram(720, 350, title="Three views of an information system at Pulse Fitness",
                desc="Two overlapping regions. The left region is the technological view (servers, app, database, "
                     "manual procedures). The right region is the social view (front-desk staff, instructors, members, "
                     "habits and expectations). The overlap is the socio-technical view, where the waitlist feature "
                     "meets instructors' habits and front-desk workarounds.")
    # Two big overlapping ellipses (left = technology, right = social); the overlap is the socio-technical view.
    d._add('<ellipse class="dg-boundary" cx="250" cy="172" rx="240" ry="150"/>')
    d._add('<ellipse class="dg-boundary" cx="470" cy="172" rx="240" ry="150"/>')
    d.text(150, 86, "Technological view", "dg-text", size=14, weight=700)
    d.lines(52, 120, ["Servers and network", "App and database", "Rules in code",
                      "Written procedures", "Reports and models"], "dg-text", "start", lh=26, size=13)
    d.text(585, 86, "Social view", "dg-text", size=14, weight=700)
    d.lines(502, 120, ["Front-desk staff", "Instructors, regulars", "Members' habits",
                       "Norms and trust", "Who decides"], "dg-text", "start", lh=26, size=13)
    d.text(360, 112, "Socio-technical view", "dg-text", size=14, weight=700)
    d.lines(360, 148, ["Waitlist rules meet", "instructors' habits;", "the front desk invents", "workarounds"],
            "dg-muted", "middle", lh=20, size=12)
    d.text(360, 340, "The information system is what emerges where the two sides interact", "dg-muted")
    d.save(OUT + "w01b-three-views.svg")


# ---------------------------------------------------------------- 4. integration
def integration():
    """Draw a before/after comparison: three disconnected tools versus layers sharing one member record."""
    d = Diagram(740, 380, title="Technology integration at Pulse Fitness: islands versus layers",
                desc="Left panel: three disconnected tools (ClassSpot for booking, FitBill for billing, a paper "
                     "binder for equipment) with the front-desk associate re-entering member details by hand. "
                     "Right panel: an integrated design with presentation, application and data layers sharing one "
                     "member record, a payment gateway connected through an interface, and an organization band "
                     "(roles, procedures, training) beneath it.")
    d.text(170, 24, "Before: three islands", "dg-text", size=14, weight=700)
    d.box(20, 50, 130, 50, "ClassSpot", "dg-box", sub="booking")
    d.box(190, 50, 130, 50, "FitBill", "dg-box", sub="billing")
    d.box(105, 250, 130, 50, "Paper binder", "dg-box", sub="equipment")
    d.box(30, 150, 280, 46, "Front desk retypes the member", "dg-warn")
    d.line(85, 100, 85, 150, "dg-dash")
    d.line(255, 100, 255, 150, "dg-dash")
    d.text(170, 224, "same member, entered twice", "dg-muted", size=12)
    d.text(170, 330, "No shared record, no shared view for corporate", "dg-muted")
    # Vertical dashed divider between the "before" and "after" halves.
    d.line(350, 14, 350, 366, "dg-dash")
    d.text(545, 24, "After: integrated at three layers", "dg-text", size=14, weight=700)
    d.system_boundary(372, 40, 358, 242, "PBMS")
    p = d.box(392, 76, 318, 44, "Presentation: member app, front desk", "dg-box")
    a = d.box(392, 140, 318, 44, "Application: booking, membership", "dg-box")
    r = d.box(392, 204, 318, 44, "Data: one member record", "dg-accent")
    d.arrow(p, a, "directed")
    d.arrow(a, r, "directed")
    d.box(552, 302, 178, 40, "Payment gateway", "dg-box")
    # Short dashed link: the gateway connects through a defined interface.
    d.line(640, 282, 640, 302, "dg-dash")
    d.text(632, 296, "interface", "dg-muted", "end", size=11)
    d.box(372, 302, 168, 40, "Roles and training", "dg-warn")
    d.text(551, 366, "Integrate the technologies, then the organization", "dg-muted", size=12)
    d.save(OUT + "w01b-integration-layers.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    block_diagram()
    hierarchy()
    three_views()
    integration()
    print("diagrams written")
