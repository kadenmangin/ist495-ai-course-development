"""Generate the Lecture 8A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w08a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: the five architecture layers as a UML package diagram, a
shared class factored out of two classes, an instability scale for a module graph,
and a grid of connascence (coupling) strength against distance.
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


def package(d, x, y, w, h, name, lines, cls="dg-box", lh=16, size=12):
    """UML package: a folder tab on top of a body, name inside, classes listed in monospace."""
    # The small folder tab is at most 150px wide, or 60% of the package for narrow ones.
    tab_w = min(150, w * 0.6)
    d._add(f'<rect class="{cls}" x="{x}" y="{y - 18}" width="{tab_w}" height="18"/>')
    d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d.text(x + 8, y - 5, "package", "dg-muted", "start", size=11)
    d.text(x + w / 2, y + 20, name, weight=700, size=13)
    for i, ln in enumerate(lines):
        fit(ln, w - 16, size)
        d.text(x + w / 2, y + 42 + i * lh, ln, "dg-mono", "middle", size=size)
    return d._box(x, y, w, h)


# ------------------------------------------------------------- layers ---
def layers():
    """Draw the five-layer package diagram with dependency arrows pointing toward the problem domain and foundation."""
    d = Diagram(760, 430, title="Pulse Fitness package diagram: the five layers",
                desc="UML package diagram of five layers for the Pulse Fitness Booking and Membership System. "
                     "A top row holds three packages: Human-computer interaction (MemberApp, FrontDeskConsole, "
                     "ManagerDashboard), Physical architecture (NotificationGateway, PaymentGatewayClient, "
                     "LocalCache) and Data management (BookingRepository, MemberRepository, EquipmentRepository). "
                     "Each of these has a dashed dependency arrow to the Problem domain package in the middle, which "
                     "lists the eleven analysis classes. The Problem domain package has a dashed dependency arrow to the "
                     "Foundation package at the bottom (Date, DateTime, Money, Queue, List, String, Integer). A note "
                     "says every package also depends on Foundation, with those arrows omitted.")
    # Top row of three packages; the problem-domain and foundation packages sit below them.
    top_y, top_h = 40, 104
    cols = [(14, "Human-computer interaction", ["MemberApp", "FrontDeskConsole", "ManagerDashboard"]),
            (270, "Physical architecture", ["NotificationGateway", "PaymentGatewayClient", "LocalCache"]),
            (526, "Data management", ["BookingRepository", "MemberRepository", "EquipmentRepository"])]
    w = 220
    for x, name, cl in cols:
        package(d, x, top_y, w, top_h, name, cl)
    pd_y, pd_h = 202, 84
    package(d, 14, pd_y, 732, pd_h, "Problem domain",
            ["Member  Membership  Booking  ClassSession  Studio  StaffMember  Instructor",
             "PersonalTrainer  PersonalTrainingSession  Equipment  MaintenanceRecord"], lh=18)
    fy, fh = 342, 62
    package(d, 14, fy, 732, fh, "Foundation", ["Date  DateTime  Money  Queue  List  String  Integer"])
    # One dependency arrow from each top-row package down to the problem domain. The first column's arrow is shifted 50px right so it does not overlap the label.
    for x, _, _ in cols:
        cx = x + w / 2 + (50 if x == 14 else 0)
        d.arrow({"cx": cx, "cy": top_y + top_h, "shape": "point"}, {"cx": cx, "cy": pd_y, "shape": "point"}, kind="dependency")
    # The problem domain depends on the foundation, never the other way around.
    d.arrow({"cx": 380, "cy": pd_y + pd_h, "shape": "point"}, {"cx": 380, "cy": fy, "shape": "point"}, kind="dependency")
    d.text(14, 424, "Dashed arrow: depends on. The domain depends on no layer above it. Every layer also depends on Foundation (arrows omitted).",
           "dg-muted", "start", size=12)
    d.save(OUT + "w08a-pulse-layers.svg")


# ----------------------------------------------------------- factoring ---
def factoring():
    """Draw before and after class diagrams showing shared attributes moved into a StaffMember superclass."""
    d = Diagram(760, 330, title="Factoring a shared class out of two Pulse Fitness classes",
                desc="Left panel, before factoring: Instructor and PersonalTrainer each repeat the attributes staffId, "
                     "name, contactInfo and employmentType, plus their own attribute (certifications or hourlyRate) and "
                     "operation (teachClass or bookSession). Right panel, after factoring: a StaffMember superclass holds "
                     "the four shared attributes, and Instructor and PersonalTrainer each have a hollow-triangle "
                     "generalization arrow to StaffMember and keep only their own attribute and operation. An up arrow is "
                     "labeled abstraction and a down arrow is labeled refinement.")
    d.text(177, 22, "Before: the same four facts twice", weight=700, size=13)
    # The four attributes both classes repeat before factoring.
    shared = ["staffId", "name", "contactInfo", "employmentType"]
    d.class_box(8, 40, 165, "Instructor", shared + ["certifications"], ["teachClass()"])
    d.class_box(181, 40, 165, "PersonalTrainer", shared + ["hourlyRate"], ["bookSession()"])
    d.text(177, 246, "A change to contactInfo must be made in both.", "dg-muted", size=12)
    d.text(177, 264, "Fix one and forget the other, and they drift apart.", "dg-muted", size=12)
    d.text(585, 22, "After: shared facts live in one place", weight=700, size=13)
    sm = d.class_box(465, 40, 240, "StaffMember", shared, [])
    i = d.class_box(420, 214, 165, "Instructor", ["certifications"], ["teachClass()"])
    p = d.class_box(595, 214, 155, "PersonalTrainer", ["hourlyRate"], ["bookSession()"])
    # Waypoints bring both subclass arrows into one shared point under the superclass.
    d.arrow(i, sm, kind="generalization", via=[(502, 190), (585, 190)])
    d.arrow(p, sm, kind="generalization", via=[(672, 190), (585, 190)])
    d.text(398, 110, "abstraction", "dg-text", "middle", size=12, weight=700)
    d.text(398, 126, "bottom-up", "dg-muted", "middle", size=11)
    d.text(398, 152, "refinement", "dg-text", "middle", size=12, weight=700)
    d.text(398, 168, "top-down", "dg-muted", "middle", size=11)
    d.text(10, 316, "Same rule either way: the triangle is justified only if every Instructor and PersonalTrainer truly is a StaffMember.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w08a-factoring.svg")


# ---------------------------------------------------- instability scale ---
def instability():
    """Draw a 0 to 1 instability scale with modules placed at I = Ce / (Ca + Ce)."""
    d = Diagram(760, 290, title="Instability scale for the loose Pulse Fitness module graph",
                desc="A horizontal scale from instability 0, stable, on the left to instability 1, unstable, on the "
                     "right. At 0.00 sit BookingRepository (Ce 0, Ca 2), NotificationService (Ce 0, Ca 1) and "
                     "PaymentGateway (Ce 0, Ca 1). MembershipService (Ce 1, Ca 2) sits at 0.33. BookingService "
                     "(Ce 3, Ca 2) sits at 0.60. At 1.00 sit MemberApp (Ce 1, Ca 0), FrontDeskConsole (Ce 2, Ca 0) and "
                     "ReportingService (Ce 1, Ca 0). A caption says dependencies should point toward the stable end.")
    # y position of the horizontal instability axis.
    ax_y = 172
    d.line(40, ax_y, 720, ax_y)
    # Modules grouped by instability value; each entry is "name  Ce n Ca n" (Ce = outgoing, Ca = incoming dependencies).
    mods = [(0.00, ["BookingRepository  Ce 0 Ca 2", "NotificationService  Ce 0 Ca 1", "PaymentGateway  Ce 0 Ca 1"]),
            (0.33, ["MembershipService  Ce 1 Ca 2"]),
            (0.60, ["BookingService  Ce 3 Ca 2"]),
            (1.00, ["MemberApp  Ce 1 Ca 0", "FrontDeskConsole  Ce 2 Ca 0", "ReportingService  Ce 1 Ca 0"])]
    for i_val, items in mods:
        # Map instability 0..1 onto x pixels 72..688.
        cx = 72 + 616 * i_val
        d.line(cx, ax_y - 4, cx, ax_y + 4)
        d.text(cx, ax_y + 22, f"I = {i_val:.2f}", weight=700, size=13)
        for k, it in enumerate(items):
            # Split the entry into the module name and its Ce/Ca numbers at the first double space.
            name, nums = it.split("  ", 1)
            # Stack boxes above the axis, 46px apart.
            y = ax_y - 18 - 46 * (k + 1) + 6
            # Color: stable = green, middle = yellow, fully unstable = accent.
            cls = "dg-good" if i_val == 0 else ("dg-warn" if i_val < 1 else "dg-box")
            if i_val == 1:
                cls = "dg-accent"
            d.rect(cx - 66, y, 132, 40, cls)
            d.text(cx, y + 17, name, size=12, weight=600)
            d.text(cx, y + 33, nums, "dg-muted", size=11)
    d.text(40, 216, "stable: many depend on it,", "dg-muted", "start", size=12)
    d.text(40, 232, "it depends on few", "dg-muted", "start", size=12)
    d.text(720, 216, "unstable: it depends on many,", "dg-muted", "end", size=12)
    d.text(720, 232, "few or none depend on it", "dg-muted", "end", size=12)
    d.text(380, 258, "I = Ce / (Ca + Ce). Dependencies should point left, toward the stable end.", size=13, weight=600)
    d.text(380, 277, "Illustrative graph used by the coupling-ripple widget in its loose preset, not measured data.", "dg-muted", size=12)
    d.save(OUT + "w08a-instability-scale.svg")


# --------------------------------------------------- connascence grid ---
def connascence():
    """Draw a 3x3 grid rating connascence by strength (rows) and distance (columns)."""
    d = Diagram(760, 372, title="Connascence: strength against distance",
                desc="A three by three grid. Rows are strength of connascence: weak (name, type), middle (meaning, "
                     "position, algorithm) and strong (execution order, timing, value, identity). Columns are distance: "
                     "inside one class, across classes in one package, and across packages, services or teams. "
                     "Weak and near is good. Weak across packages is good. Middle strength is fine inside a class, a "
                     "warning across classes and bad across packages. Strong forms are a warning inside one class and bad "
                     "beyond it. Each cell holds a short Pulse Fitness example.")
    # Left edge of the grid (after row labels), cell width and row height.
    lx, cw, rh = 190, 186, 82
    heads = ["Inside one class", "Across classes, one package", "Across packages or teams"]
    d.text(lx - 10, 20, "strength", "dg-muted", "end", size=12)
    for c, h in enumerate(heads):
        d.text(lx + c * (cw + 6) + cw / 2, 22, h, weight=700, size=13)
    rows = [
        # Each row: (strength, forms of connascence, three cells for the three distances). A cell is (verdict color, verdict text, example).
        ("Weak", "name, type", [("good", "fine", "bookClass is called by name"),
                                ("good", "fine", "callers use the name checkIn"),
                                ("good", "fine", "a typed public interface")]),
        ("Middle", "meaning, position, algorithm", [("good", "acceptable", "status 3 means Waitlisted"),
                                                    ("warn", "refactor soon", "six positional arguments"),
                                                    ("bad", "refactor now", "two services repeat one rule")]),
        ("Strong", "order, timing, value, identity", [("warn", "contain it", "steps must run in order"),
                                                     ("bad", "refactor now", "two copies of the booking cap"),
                                                     ("bad", "refactor now", "must finish before a timeout")]),
    ]
    y = 36
    for name, sub, cells in rows:
        d.text(lx - 10, y + 32, name, "dg-text", "end", size=13, weight=700)
        d.text(lx - 10, y + 49, sub, "dg-muted", "end", size=11)
        for c, (kind, verdict, ex) in enumerate(cells):
            x = lx + c * (cw + 6)
            # The color class is built from the verdict ("dg-good", "dg-warn" or "dg-bad").
            d.rect(x, y, cw, rh - 6, "dg-" + kind)
            d.text(x + cw / 2, y + 26, verdict, weight=700, size=13)
            fit(ex, cw - 12, 12)
            d.text(x + cw / 2, y + 48, ex, "dg-muted", size=12)
        y += rh
    d.text(10, y + 18, "Rows run from the weakest forms to the strongest. Static forms (name, type, meaning, position, algorithm) can be", "dg-muted", "start", size=12)
    d.text(10, y + 35, "found by reading the code; dynamic forms (execution order, timing, value, identity) show up only when it runs.", "dg-muted", "start", size=12)
    d.text(10, y + 52, "Ordering of the middle and strong rows follows common teaching lists. Verify against DWT.", "dg-muted", "start", size=12)
    d.save(OUT + "w08a-connascence-grid.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    layers()
    factoring()
    instability()
    connascence()
