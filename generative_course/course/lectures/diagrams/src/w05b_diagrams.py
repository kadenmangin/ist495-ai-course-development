"""Generate the Week 5 Lecture B diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w05b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The seven figures are: the UML diagram families, the five business models and the
diagram that expresses each, the full Pulse Fitness use-case diagram, a side-by-side
explanation of include and extend, four object-oriented principles, the black-box
versus white-box views, and the five steps for building a use-case model.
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


def pill(d, x, y, w, h, label, sub=None, cls="dg-box"):
    """Draw a rounded label box with a bold name and an optional smaller sub-label, and return its handle."""
    hd = d.rect(x, y, w, h, cls, rx=8)
    if sub:
        d.text(x + w / 2, y + h / 2 - 2, label, weight=600, size=13)
        d.text(x + w / 2, y + h / 2 + 14, sub, "dg-muted", size=11)
    else:
        d.text(x + w / 2, y + h / 2 + 5, label, weight=600, size=13)
    return hd


# --------------------------------------------------------------------------
def uml_families():
    """Draw a tree of UML diagram types grouped into structure and behavior families."""
    W, H = 760, 392
    d = Diagram(W, H, title="UML diagram families: structure and behavior",
                desc="A tree with UML diagrams at the top and two families beneath it. Structure diagrams show what the "
                     "system is made of: class, object, component, package and deployment diagrams. Behavior diagrams "
                     "show what happens over time: use-case, activity and state machine diagrams, plus the interaction "
                     "diagrams (sequence, communication and timing). Diagrams drawn in this course are shaded, with the "
                     "week in which each appears. A note says that black-box versus white-box is a separate question "
                     "about how much of the inside a diagram shows.")
    root = pill(d, 300, 14, 160, 36, "UML diagram")
    # Two framed groups (structure on the left, behavior on the right) hang off the root.
    # structure group
    d.rect(16, 98, 352, 196, "dg-boundary", rx=8)
    d.rect(392, 98, 352, 196, "dg-boundary", rx=8)
    # Hand-built handles (position, size, center) so arrows can attach to the group frames.
    g1 = {"x": 16, "y": 98, "w": 352, "h": 196, "cx": 192, "cy": 196, "shape": "rect"}
    g2 = {"x": 392, "y": 98, "w": 352, "h": 196, "cx": 568, "cy": 196, "shape": "rect"}
    d.arrow(root, g1, "plain")
    d.arrow(root, g2, "plain")
    d.text(192, 120, "Structure diagrams", weight=700, size=14)
    d.text(192, 137, "what the system is made of", "dg-muted", size=12)
    d.text(568, 120, "Behavior diagrams", weight=700, size=14)
    d.text(568, 137, "what happens over time", "dg-muted", size=12)
    bw, bh = 100, 44
    # structure items
    # Structure diagram types: (name, week it first appears, 1 if drawn in this course). Shaded ones are covered.
    items = [("Class", "Week 6", 1), ("Object", "", 0), ("Component", "", 0),
             ("Package", "Week 8", 1), ("Deployment", "Week 13", 1)]
    for i, (n, w, on) in enumerate(items):
        # Lay the items out in a grid three per row: r = row, c = column.
        r, c = divmod(i, 3)
        x = 28 + c * 110
        y = 152 + r * 58
        pill(d, x, y, bw, bh, n, w or None, "dg-accent" if on else "dg-box")
    # behavior items
    # Behavior diagram types, same format.
    items = [("Use case", "Week 5", 1), ("Activity", "Week 7", 1), ("State machine", "Week 7", 1)]
    for i, (n, w, on) in enumerate(items):
        pill(d, 404 + i * 110, 152, bw, bh, n, w, "dg-accent" if on else "dg-box")
    d.text(568, 224, "Interaction diagrams", "dg-muted", size=12)
    # Interaction diagrams are a sub-family of behavior diagrams.
    items = [("Sequence", "Week 7", 1), ("Communication", "", 0), ("Timing", "", 0)]
    for i, (n, w, on) in enumerate(items):
        pill(d, 404 + i * 110, 232, bw, 44, n, w or None, "dg-accent" if on else "dg-box")
    # legend and note
    d.rect(16, 314, 20, 14, "dg-accent", rx=3)
    d.text(44, 326, "Shaded: drawn in this course, with the week where it first appears.", "dg-muted", "start", size=12)
    d.text(16, 354, "Black-box versus white-box is a different question. It asks how much of the inside a diagram shows,",
           "dg-muted", "start", size=12)
    d.text(16, 372, "not which family it belongs to. A use-case diagram treats the system as a black box on purpose.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w05b-uml-families.svg")


# --------------------------------------------------------------------------
def five_models():
    """Draw a five-row table linking each business model to its question, UML diagram and Pulse example."""
    W, H = 760, 372
    d = Diagram(W, H, title="Five business models and the diagrams that express them",
                desc="A table with five rows. Business structure is expressed with a class diagram and answers what "
                     "things the business keeps track of. Business functions use a use-case diagram and answer what the "
                     "system does for whom. Business processes use an activity diagram and answer in what order work "
                     "happens and who does it. Object life cycle uses a state machine diagram and answers what states "
                     "one kind of object passes through. Information flows use a sequence diagram and answer which "
                     "messages pass between parties and in what order. Structure is one family; the other four are "
                     "behavior.")
    # Left x and width of the four table columns.
    xs = [16, 166, 436, 600]
    ws = [150, 270, 164, 144]
    heads = ["Business model", "The question it answers", "UML diagram", "Pulse Fitness example"]
    for x, w, h in zip(xs, ws, heads):
        d.text(x + 6, 32, h, "dg-text", "start", weight=700, size=13)
    d.line(16, 42, 744, 42)
    rows = [
        # Each row: (model, question line 1 and 2, UML diagram, example line 1 and 2, True if it is a structure diagram).
        ("Structure", "What things does the business", "keep track of, and how do they relate?",
         "Class diagram", "Member, Booking,", "ClassSession", True),
        ("Functions", "What does the system do for", "whom, as seen from outside?",
         "Use-case diagram", "Member books a class", "", False),
        ("Processes", "In what order does the work", "happen, and who does each step?",
         "Activity diagram", "Booking to check-in", "workflow", False),
        ("Object life cycle", "Which states does one kind of", "object pass through, and what moves it?",
         "State machine diagram", "Booking: Requested", "to Completed", False),
        ("Information flows", "Which messages pass between", "parties, and in what order?",
         "Sequence diagram", "Member, app, booking", "service messages", False),
    ]
    # Row height in pixels (including the gap between rows).
    rh = 62
    for i, (m, q1, q2, dg, e1, e2, struct) in enumerate(rows):
        y = 50 + i * rh
        # The second row (functions / use cases) is highlighted as this week's focus.
        cls = "dg-accent" if i == 1 else "dg-box"
        d.rect(16, y, 728, rh - 8, cls, rx=8)
        d.text(26, y + 22, m, "dg-text", "start", weight=700, size=13)
        d.text(26, y + 40, "structure" if struct else "behavior", "dg-muted", "start", size=11)
        d.text(172, y + 22, q1, "dg-text", "start", size=12)
        d.text(172, y + 40, q2, "dg-text", "start", size=12)
        d.text(442, y + 31, dg, "dg-text", "start", weight=600, size=12)
        d.text(606, y + 22, e1, "dg-muted", "start", size=12)
        if e2:
            d.text(606, y + 40, e2, "dg-muted", "start", size=12)
    d.text(16, 362, "The shaded row is today's focus. Weeks 6 and 7 take the other four rows in turn.", "dg-muted",
           "start", size=12)
    d.save(OUT + "w05b-five-models.svg")


# --------------------------------------------------------------------------
def actor2(d, cx, cy, l1, l2=None):
    """Stick figure with a one or two line label."""
    h = d.actor(cx, cy, "")
    d.text(cx, cy + 46, l1, size=13)
    if l2:
        d.text(cx, cy + 62, l2, size=13)
    return h


def pulse_overview():
    """Draw the full use-case diagram for the booking and membership system (14 use cases, 8 actors)."""
    W, H = 760, 760
    d = Diagram(W, H, title="Pulse Fitness use-case diagram",
                desc="Use-case diagram for the Pulse Booking and Membership System. Inside the system boundary are "
                     "fourteen use cases. Member is associated with Purchase Membership, Renew Membership, Freeze "
                     "Membership, Cancel Membership, Book a Class and Cancel a Booking. Payment Gateway, a supporting "
                     "actor, is associated with Purchase Membership and Renew Membership. Front-Desk Associate is "
                     "associated with Check In at Front Desk. Personal Trainer is associated with Schedule a Personal "
                     "Training Session and is a specialization of Instructor, who is associated with View Class "
                     "Roster. Equipment Coordinator is associated with Log an Equipment Issue. Studio Manager is "
                     "associated with Generate Utilization Report. Book a Class and Schedule a Personal Training "
                     "Session each include Verify Active Membership. Join Waitlist extends Book a Class, and Update "
                     "Equipment Status extends Log an Equipment Issue.")
    d.system_boundary(150, 8, 480, H - 16, "PBMS (Pulse Booking and Membership System)")
    # Center x of the two columns of use-case ellipses; rx, ry are the ellipse radii.
    c1, c2 = 282, 522
    rx, ry = 92, 27
    # Registry of use-case handles by short name, filled by U() and used when drawing arrows.
    uc = {}

    def U(key, cx, cy, label):
        """Draw one use-case ellipse at (cx, cy) with a label and remember it in the `uc` dict under `key`."""
        uc[key] = d.usecase(cx, cy, rx, ry, label)

    # Place the 14 use cases: left column = membership, booking, check-in and roster; right column = supporting and included cases.
    U("purchase", c1, 78, "Purchase Membership")
    U("renew", c1, 142, "Renew Membership")
    U("freeze", c1, 206, "Freeze Membership")
    U("cancelm", c1, 270, "Cancel Membership")
    U("book", c1, 352, "Book a Class")
    U("cancelb", c1, 420, "Cancel a Booking")
    U("checkin", c1, 492, "Check In at Front Desk")
    U("pt", c1, 566, "Schedule a Personal\nTraining Session")
    U("roster", c1, 650, "View Class Roster")
    U("waitlist", c2, 300, "Join Waitlist")
    U("verify", c2, 455, "Verify Active\nMembership")
    U("report", c2, 548, "Generate Utilization\nReport")
    U("log", c2, 625, "Log an Equipment Issue")
    U("update", c2, 705, "Update Equipment Status")

    # Actors: primary actors on the left, supporting and back-office actors on the right.
    mem = actor2(d, 62, 215, "Member")
    fda = actor2(d, 62, 450, "Front-Desk", "Associate")
    ptr = actor2(d, 62, 565, "Personal", "Trainer")
    ins = actor2(d, 62, 690, "Instructor")
    pay = actor2(d, 700, 110, "Payment", "Gateway")
    # \u00ab and \u00bb are the guillemet quotes that UML uses around stereotypes such as <<external system>>.
    d.text(700, 187, "\u00abexternal system\u00bb", "dg-muted", size=11)
    mgr = actor2(d, 700, 470, "Studio", "Manager")
    eqc = actor2(d, 700, 625, "Equipment", "Coordinator")

    # Member is associated with these six use cases.
    for k in ("purchase", "renew", "freeze", "cancelm", "book", "cancelb"):
        d.arrow(mem, uc[k], "association")
    d.arrow(ptr, uc["pt"], "association")
    d.arrow(fda, uc["checkin"], "association")
    d.arrow(ins, uc["roster"], "association")
    d.arrow(pay, uc["purchase"], "association")
    d.arrow(pay, uc["renew"], "association")
    d.arrow(mgr, uc["report"], "association")
    d.arrow(eqc, uc["log"], "association")
    # Personal Trainer is a specialization of Instructor, routed down the left margin with waypoints.
    # actor generalization: Personal Trainer specializes Instructor (routed down the left margin)
    d.arrow(ptr, ins, "generalization", via=[(14, 563), (14, 688)])
    # Include: dashed arrow from the base use case to the one it always needs.
    # include: dashed open arrow from base to included use case
    d.arrow(uc["book"], uc["verify"], "dependency")
    d.arrow(uc["pt"], uc["verify"], "dependency")
    d.text(392, 386, "\u00abinclude\u00bb", "dg-muted", size=11)
    d.text(384, 524, "\u00abinclude\u00bb", "dg-muted", size=11)
    # Extend: dashed arrow from the optional extension to the base use case it adds to.
    # extend: dashed open arrow from extension to base
    d.arrow(uc["waitlist"], uc["book"], "dependency")
    d.text(386, 312, "\u00abextend\u00bb", "dg-muted", size=11)
    d.arrow(uc["update"], uc["log"], "dependency")
    d.text(514, 668, "\u00abextend\u00bb", "dg-muted", "end", size=11)
    d.save(OUT + "w05b-pulse-use-cases.svg")


# --------------------------------------------------------------------------
def include_extend():
    """Draw two panels contrasting the include relationship (mandatory) with extend (optional)."""
    W, H = 760, 400
    d = Diagram(W, H, title="Reading include and extend",
                desc="Two panels. Left panel, include: Book a Class and Schedule a Personal Training Session each have "
                     "a dashed arrow labeled include pointing to Verify Active Membership. The included behavior is "
                     "mandatory and shared, so the base use case is incomplete without it. Right panel, extend: Join "
                     "Waitlist has a dashed arrow labeled extend pointing to Book a Class, which lists the extension "
                     "point class is full. The extension is optional and conditional, so Book a Class is complete "
                     "without it.")
    d.rect(10, 10, 360, 380, "dg-boundary", rx=8)
    d.rect(390, 10, 360, 380, "dg-boundary", rx=8)
    d.text(190, 36, "«include»: mandatory, reusable", weight=700, size=14)
    d.text(570, 36, "«extend»: optional, conditional", weight=700, size=14)

    # Left panel: two use cases both include "Verify Active Membership".
    # include panel
    b1 = d.usecase(104, 96, 76, 28, "Book a Class")
    b2 = d.usecase(110, 200, 88, 32, "Schedule a Personal\nTraining Session")
    v = d.usecase(302, 148, 58, 32, "Verify Active\nMembership")
    # label_dy shifts each label up or down so the two "include" labels do not overlap.
    d.arrow(b1, v, "include", label_dy=-10)
    d.arrow(b2, v, "include", label_dy=22)
    d.lines(24, 250, ["The arrow runs from the base to the", "included use case: the base needs it.",
                      "Shared by two use cases, so it is", "drawn once and reused."],
            "dg-text", "start", lh=17, size=12)
    d.text(24, 340, "Test: can the base finish without it?", "dg-muted", "start", size=12)
    d.text(24, 358, "No. Every booking checks membership.", "dg-text", "start", size=12, weight=600)

    # Right panel: "Join Waitlist" optionally extends "Book a Class".
    # extend panel
    base = d.usecase(660, 112, 80, 28, "Book a Class")
    ext = d.usecase(470, 112, 62, 28, "Join Waitlist")
    d.arrow(ext, base, "extend", label_dy=-8)
    # The base use case names where it can be extended (its extension point).
    d.note(560, 176, 176, 40, "Extension point: class is full")
    d.line(660, 140, 660, 176, "dg-dash")
    d.text(565, 154, "[class is full]", "dg-muted", size=12)
    d.lines(404, 250, ["The arrow runs from the extension to the", "base: the extension needs the base,",
                       "never the reverse. Most bookings never", "use it, and the base is complete alone."],
            "dg-text", "start", lh=17, size=12)
    d.text(404, 340, "Test: can the base finish without it?", "dg-muted", "start", size=12)
    d.text(404, 358, "Yes. A booking succeeds when seats remain.", "dg-text", "start", size=12, weight=600)
    d.save(OUT + "w05b-include-extend.svg")


# --------------------------------------------------------------------------
def oo_principles():
    """Draw class boxes that illustrate encapsulation, abstraction, inheritance and polymorphism."""
    W, H = 760, 470
    d = Diagram(W, H, title="Four object-oriented principles on Pulse Fitness classes",
                desc="Left: a Booking class with a private status attribute and public operations confirm, waitlist, "
                     "cancel and checkIn, illustrating encapsulation and abstraction. Right: StaffMember is the "
                     "superclass of Instructor and PersonalTrainer, joined by hollow-triangle generalization arrows, "
                     "illustrating inheritance. The operation upcomingCommitments, an illustrative operation, appears "
                     "in all three classes and responds differently in each subclass, illustrating polymorphism.")
    # Class box: name, attributes (the "-" prefix means private) and operations (the "+" prefix means public).
    bk = d.class_box(20, 24, 210, "Booking",
                     ["- bookingId : String", "- status : String", "- createdAt : DateTime"],
                     ["+ confirm()", "+ waitlist()", "+ cancel()", "+ checkIn()"])
    d.text(20, 226, "Encapsulation", "dg-text", "start", weight=700, size=13)
    d.lines(20, 244, ["The minus sign marks private data.", "Status changes only through the", "operations, which enforce the rules."],
            "dg-muted", "start", lh=16, size=12)
    d.text(20, 308, "Abstraction", "dg-text", "start", weight=700, size=13)
    d.lines(20, 326, ["A caller asks for checkIn() and never", "sees the capacity and date checks", "behind it."],
            "dg-muted", "start", lh=16, size=12)

    # Superclass; the two subclasses below inherit its attributes.
    st = d.class_box(426, 24, 250, "StaffMember",
                     ["- staffId : String", "- name : String", "- contactInfo : String", "- employmentType : String"],
                     ["+ upcomingCommitments()"])
    ins = d.class_box(330, 214, 204, "Instructor",
                      ["- certifications : String"],
                      ["+ upcomingCommitments()", "+ teachClass()", "+ viewRoster()"])
    ptr = d.class_box(550, 214, 204, "PersonalTrainer",
                      ["- hourlyRate : Decimal"],
                      ["+ upcomingCommitments()", "+ bookSession()"])
    # Hollow-triangle arrows point from each subclass to the superclass.
    d.arrow(ins, st, "generalization")
    d.arrow(ptr, st, "generalization")
    d.text(330, 372, "Inheritance", "dg-text", "start", weight=700, size=13)
    d.lines(330, 390, ["Instructor and PersonalTrainer receive staffId,", "name and contact data from StaffMember."],
            "dg-muted", "start", lh=16, size=12)
    d.text(330, 428, "Polymorphism", "dg-text", "start", weight=700, size=13)
    d.lines(330, 446, ["One message, two answers: an instructor lists", "classes taught, a trainer lists training sessions."],
            "dg-muted", "start", lh=16, size=12)
    d.save(OUT + "w05b-oo-principles.svg")


# --------------------------------------------------------------------------
def two_views():
    """Draw the same system twice: as a closed black box (outside view) and an open white box (inside view)."""
    W, H = 760, 340
    d = Diagram(W, H, title="One model, two views of Pulse Fitness",
                desc="Two panels. In the external view, a member and the payment gateway sit outside a closed box "
                     "labeled PBMS, and only messages cross its edge: book a class, booking confirmed, charge fee. "
                     "This is the black-box view that use-case diagrams take. In the internal view the box is open and "
                     "shows the booking, capacity rules, membership and equipment records and the front-desk "
                     "console used by associates. This is the white-box view that activity diagrams "
                     "with swimlanes, class diagrams and internal sequence diagrams take.")
    d.rect(10, 10, 360, 320, "dg-boundary", rx=8)
    d.rect(390, 10, 360, 320, "dg-boundary", rx=8)
    d.text(190, 36, "External view: black box", weight=700, size=14)
    d.text(570, 36, "Internal view: white box", weight=700, size=14)
    # Left panel: the system is a closed box; only messages cross its boundary.
    # external
    m = d.actor(56, 140, "Member")
    sysb = d.rect(150, 78, 88, 130, "dg-accent", rx=8)
    d.text(194, 148, "PBMS", weight=700, size=14)
    d.text(194, 166, "(hidden)", "dg-muted", size=11)
    g = d.box(300, 118, 62, 50, "Gateway", "dg-box", sub="payment")
    d.arrow(m, sysb, "directed")
    d.arrow(sysb, g, "directed")
    d.text(112, 128, "book a class", "dg-muted", size=11)
    d.text(269, 160, "charge fee", "dg-muted", size=11)
    d.lines(24, 252, ["Seen from outside: who talks to the system,", "and which goals it serves. No staff, no", "tables, no steps inside."],
            "dg-text", "start", lh=16, size=12)
    d.text(24, 312, "Use-case diagram. Outside-in sequence diagram.", "dg-muted", "start", size=12)
    # Right panel: the box is open and shows the parts inside.
    # internal
    d.rect(404, 58, 332, 160, "dg-accent", rx=8)
    d.text(420, 78, "PBMS", "dg-text", "start", weight=700, size=13)
    d.box(412, 92, 98, 44, "Booking", "dg-box", sub="record")
    d.box(518, 92, 98, 44, "Capacity", "dg-box", sub="rules")
    d.box(624, 92, 104, 44, "Membership", "dg-box", sub="record")
    d.box(412, 152, 98, 44, "Equipment", "dg-box", sub="record")
    d.box(518, 152, 210, 44, "Front-desk console", "dg-box", sub="used by associates")
    d.lines(404, 252, ["Seen from inside: the records, the rules and", "the staff who work the process. Staff and tools", "appear as parts of the business."],
            "dg-text", "start", lh=16, size=12)
    d.text(404, 312, "Class diagram. Swimlane activity diagram.", "dg-muted", "start", size=12)
    d.save(OUT + "w05b-two-views.svg")


def five_steps():
    """Draw five boxes for the steps of building a use-case model, each with its output."""
    W, H = 760, 330
    d = Diagram(W, H, title="Five steps for building a use-case model",
                desc="Five boxes in a row joined by arrows. Step one describe the system, producing a purpose "
                     "statement and boundary. Step two identify actors, producing primary and supporting actors. "
                     "Step three define actor goals, producing a list of verb-noun use cases. Step four create "
                     "scenarios, producing a main flow and alternate flows, which is where include and extend "
                     "relationships are discovered. Step five identify preconditions, triggers and postconditions. "
                     "A note says the model is revised whenever a later step exposes a problem.")
    # Box headings (a newline splits them into two lines) and the output listed for each step.
    heads = ["1 Describe\nthe system", "2 Identify\nactors", "3 Define\nactor goals", "4 Create\nscenarios",
             "5 Pin down\nconditions"]
    outs = [["Purpose and", "boundary: PBMS,", "not the payment", "gateway"],
            ["Primary: Member,", "Front-Desk,", "Instructor, ...", "Supporting:", "Payment Gateway"],
            ["Verb-noun goals:", "Book a Class,", "Join Waitlist,", "Log an Equipment", "Issue"],
            ["Main flow plus", "alternate flows;", "shared or", "conditional parts", "reveal include", "and extend"],
            ["Precondition:", "active membership.", "Trigger: member", "selects a class.", "Postcondition:", "booking Confirmed"]]
    # Width of each step box and the gap between boxes.
    bw, gap = 128, 20
    prev = None
    for i in range(5):
        x = 16 + i * (bw + gap)
        h = d.rect(x, 20, bw, 58, "dg-accent" if i in (1, 2) else "dg-box", rx=8)
        hl = heads[i].split("\n")
        for k, t in enumerate(hl):
            # One-line headings are nudged down 8px so they sit centered in the box.
            d.text(x + bw / 2, 44 + k * 16 - (0 if len(hl) > 1 else -8), t, weight=700, size=13)
        d.rect(x, 96, bw, 118, "dg-box", rx=6)
        d.lines(x + 8, 116, outs[i], "dg-text", "start", lh=16, size=12)
        if prev:
            d.arrow(prev, h, "directed")
        prev = h
    d.text(16, 240, "Shaded: the steps that give you the first diagram. Steps 4 and 5 give you the descriptions", "dg-muted", "start", size=12)
    d.text(16, 258, "that Assignment 3 Part B asks for, and they are where you find out which links need a relationship.", "dg-muted", "start", size=12)
    d.text(16, 290, "Iterate: when a flow reveals a missing actor or a step shared by two goals, go back and revise.", "dg-text", "start", size=12, weight=600)
    d.text(16, 312, "A model is never finished in one pass; it is reviewed, corrected and kept current.", "dg-muted", "start", size=12)
    d.save(OUT + "w05b-five-steps.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    uml_families()
    five_models()
    pulse_overview()
    include_extend()
    oo_principles()
    two_views()
    five_steps()
    print("wrote 7 diagrams")
