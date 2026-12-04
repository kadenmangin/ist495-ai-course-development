"""Generate the Week 9 Lecture A (midterm review) diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w09a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
These are midterm-review figures: a concept map of Weeks 1 to 8, two deliberately
flawed diagrams (a use-case diagram and a class diagram, each with five planted
defects for students to find), a table of which diagram answers which question, a
trace of one booking through the state machine, and an instability graph of seven
modules.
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


def badge(d, cx, cy, n):
    """Numbered marker for a planted defect."""
    d._add(f'<circle class="dg-bad" cx="{cx}" cy="{cy}" r="11"/>')
    d.text(cx, cy + 5, str(n), size=13, weight=700)


def concept_map():
    """Draw eight linked boxes summarizing the first eight weeks, plus a traceability band."""
    d = Diagram(760, 452, title="Concept map of Weeks 1 to 8",
                desc="Eight linked boxes, one per stage of the first half of the course, each with the question it "
                     "answers and its key ideas. Row one: foundations and social context (what is a system), planning "
                     "and the SDLC (should we build it), methodologies (how do we work), requirements (what must it "
                     "do). Row two: use cases (who does what), class diagrams (what does it know), behavior diagrams "
                     "(how does it act), design (how is it built). Arrows run left to right in row one, down from "
                     "requirements to use cases, then left to right in row two. A band beneath shows the traceability "
                     "thread from business need through requirement, use case, class, behavior model and design "
                     "element to test.")
    # Box width, gap between boxes and left margin for the 4x2 grid of topic boxes.
    W, G, X0 = 164, 28, 10
    # One box per stage: (week label, title, guiding question, up to five key ideas; "" leaves a blank line).
    nodes = [
        ("Weeks 1 to 2", "Foundations", "What is a system?",
         ["System, boundary, I/O", "Form versus function", "Technology and society", "TOE and hype cycle", "Winners and losers"]),
        ("Week 3", "Planning and SDLC", "Should we build it?",
         ["System request", "Feasibility: T, E, O", "Payback and ROI", "Business case, charter", "Four phases, roles"]),
        ("Week 4A", "Methodologies", "How do we work?",
         ["Predictive or adaptive", "Waterfall, RAD, UP", "Agile, XP, Scrum", "Choose by five factors", "Name the trade-off"]),
        ("Weeks 4B to 5A", "Requirements", "What must it do?",
         ["Function versus quality", "Five gathering methods", "Singular, testable", "Traceability matrix", "As-is and to-be"]),
        ("Week 5B", "Use cases", "Who does what?",
         ["Actors, system boundary", "Include versus extend", "Five business models", "OO principles", ""]),
        ("Week 6", "Class diagrams", "What does it know?",
         ["Classes, attributes, ops", "Multiplicity both ways", "Aggregation, composition", "Generalization: is-a", ""]),
        ("Week 7", "Behavior models", "How does it act?",
         ["Activity: tokens, fork", "Sequence: messages", "State machine: guards", "Defer, entry, exit", ""]),
        ("Week 8", "Moving to design", "How is it built?",
         ["Layers, package diagram", "Coupling, cohesion", "Connascence", "I = Ce / (Ca + Ce)", "Custom, buy, outsource"]),
    ]
    # y position of the two rows of boxes.
    ys = [8, 208]
    H = 168
    hs = []
    for i, (wk, title, q, items) in enumerate(nodes):
        # Four boxes per row: row = i // 4, col = i % 4.
        row, col = divmod(i, 4)
        x, y = X0 + col * (W + G), ys[row]
        # Requirements, use cases, class and behavior models (the modeling core) are highlighted.
        cls = "dg-accent" if i in (3, 4, 5, 6) else "dg-box"
        d.rect(x, y, W, H, cls, rx=8)
        d.text(x + W / 2, y + 17, wk, "dg-muted", size=12)
        d.text(x + W / 2, y + 36, title, weight=700, size=14)
        d.text(x + W / 2, y + 54, q, "dg-muted", size=12)
        d.line(x + 10, y + 63, x + W - 10, y + 63)
        for j, it in enumerate(items):
            if it:
                d.text(x + 10, y + 83 + j * 17, it, "dg-text", "start", size=12)
        # Handle dict so arrows can connect to this box.
        hs.append({"x": x, "y": y, "w": W, "h": H, "cx": x + W / 2, "cy": y + H / 2, "shape": "rect"})
    for i in range(3):
        d.arrow(hs[i], hs[i + 1], kind="directed")
    for i in range(4, 7):
        d.arrow(hs[i], hs[i + 1], kind="directed")
    # The arrow from the end of row one to the start of row two is routed through a gap line (y=190) between the rows.
    # wrap-around from requirements (end of row one) to use cases (start of row two)
    mid = 190
    d.arrow(hs[3], hs[4], kind="directed", via=[(hs[3]["cx"], mid), (hs[4]["cx"], mid)])
    # Bottom band: the same thread of traceability followed in both directions.
    # traceability thread
    d.rect(10, 392, 740, 50, "dg-good", rx=8)
    d.text(380, 413, "Traceability thread, followed both ways", weight=700, size=13)
    d.text(380, 432, "need  >  requirement  >  use case  >  class  >  behavior model  >  design element  >  test",
           "dg-text", size=12)
    d.save(OUT + "w09a-concept-map.svg")


def flawed_use_case():
    """Draw a use-case diagram with five planted defects, each marked by a numbered badge."""
    d = Diagram(760, 440, title="A flawed Pulse Fitness use-case diagram",
                desc="A use-case diagram with five planted defects, each marked with a number. Actor Maria, an "
                     "individual, is linked to Book a Class and Purchase Membership (defect 1). The Payment Gateway "
                     "actor is drawn inside the system boundary (defect 2). A dashed include arrow runs from Verify "
                     "Active Membership to Book a Class, the wrong direction (defect 3). Book a Class has an include "
                     "arrow to Join Waitlist, which is really optional behavior (defect 4). Check In at Front Desk has "
                     "an extend arrow to Book a Class, used to mean that it happens afterward (defect 5). The Front-Desk "
                     "Associate is linked to Check In at Front Desk.")
    # Everything inside the boundary box belongs to the system. Defect 2 puts the payment gateway actor here by mistake.
    d.system_boundary(130, 8, 470, 372, "PBMS")
    maria = d.actor(60, 105, "Maria", scale=0.9)
    front = d.actor(62, 300, "", scale=0.9)
    d.text(62, 342, "Front-Desk", size=13)
    d.text(62, 358, "Associate", size=13)
    book = d.usecase(260, 80, 82, 27, "Book a Class")
    join = d.usecase(500, 80, 82, 27, "Join Waitlist")
    ver = d.usecase(260, 205, 90, 30, "Verify Active\nMembership")
    chk = d.usecase(500, 205, 90, 27, "Check In at\nFront Desk")
    pur = d.usecase(260, 330, 90, 27, "Purchase Membership")
    gw = d.actor(500, 325, "Payment Gateway", scale=0.9)
    d.arrow(maria, book, kind="association")
    d.arrow(maria, pur, kind="association")
    d.arrow(front, chk, kind="association")
    d.arrow(gw, pur, kind="association")
    # Defect 3: "include" should point from the base use case (Book a Class) to the included one (Verify Active Membership).
    d.arrow(ver, book, kind="include", label_dy=-4)
    # Defect 4: Join Waitlist is optional, so it should be an extend, not an include.
    d.arrow(book, join, kind="include", label_dy=-4)
    # Defect 5: extend is misused to mean "happens afterward".
    d.arrow(chk, book, kind="extend", label_dy=-8)
    # Numbered badges mark each planted defect next to the faulty element.
    badge(d, 94, 70, 1)
    badge(d, 530, 296, 2)
    badge(d, 294, 158, 3)
    badge(d, 382, 104, 4)
    badge(d, 462, 150, 5)
    d.text(380, 408, "Five defects are planted. Name each one and the repair before you read the key in the notes.",
           "dg-muted", size=12)
    d.text(380, 428, "Use-case numbers mark defects only; they are not part of UML.", "dg-muted", size=12)
    d.save(OUT + "w09a-flawed-use-case.svg")


def flawed_class():
    """Draw a class diagram with five planted defects, each marked by a numbered badge."""
    d = Diagram(760, 452, title="A flawed Pulse Fitness class diagram",
                desc="A class diagram with five planted defects, each marked with a number. Member and Booking are "
                     "joined with the multiplicities reversed: zero or more at the Member end and one at the Booking "
                     "end (defect 1). Studio and Equipment are joined by composition, a filled diamond at Studio "
                     "(defect 2). MaintenanceRecord is joined to Equipment by a generalization triangle at Equipment "
                     "(defect 3). ClassSession stores instructor as a String attribute (defect 4) and stores "
                     "bookedCount as an ordinary attribute (defect 5). Booking and ClassSession are joined by a "
                     "correct association, zero or more Bookings to one ClassSession.")
    member = d.class_box(8, 24, 168, "Member", ["- name : String"], ["+ purchaseMembership()"])
    booking = d.class_box(240, 24, 165, "Booking", ["- status : String"], ["+ confirm() : void"])
    session = d.class_box(525, 24, 210, "ClassSession",
                          ["- startTime : DateTime", "- capacity : Integer", "- instructor : String",
                           "- bookedCount : Integer"], ["+ checkCapacity() : Boolean"])
    studio = d.class_box(8, 250, 140, "Studio", ["- name : String"], ["+ addEquipment()"])
    equip = d.class_box(240, 250, 195, "Equipment", ["- status : String"], ["+ markNeedsMaintenance()"])
    rec = d.class_box(525, 250, 210, "MaintenanceRecord", ["- reportedAt : DateTime", "- resolvedAt : DateTime"], [])
    # Defect 1: the multiplicities are reversed (they should say one member has many bookings).
    d.arrow(member, booking, kind="association", mult_a="0..*", mult_b="1")
    d.arrow(booking, session, kind="association", mult_a="0..*", mult_b="1")
    # Defect 2: composition (filled diamond) is too strong; equipment can move between studios.
    d.arrow(studio, equip, kind="composition")
    # The multiplicities for the Studio-Equipment link are drawn as text next to the diamond.
    d.text(172, 310, "1", "dg-muted", "start", size=12)
    d.text(234, 310, "0..*", "dg-muted", "end", size=12)
    # Defect 3: a maintenance record is not a kind of equipment, so a generalization triangle is wrong.
    d.arrow(rec, equip, kind="generalization")
    badge(d, 208, 36, 1)
    badge(d, 194, 262, 2)
    badge(d, 480, 262, 3)
    badge(d, 749, 100, 4)
    badge(d, 749, 121, 5)
    d.text(380, 420, "Five defects are planted. Say what each diagram claims, then say what the business really means.",
           "dg-muted", size=12)
    d.text(380, 440, "Equipment can be moved between studios or sold. Records are kept as an audit trail.",
           "dg-muted", size=12)
    d.save(OUT + "w09a-flawed-class.svg")


def which_diagram():
    """Draw a table pairing seven UML diagram types with the question each answers."""
    rows = [
        # Each row: (diagram name, family, the question it answers, Pulse example).
        ("Use case", "behavior, black box", "What does the system do, and for whom?",
         "Pulse: a member books a class; an associate checks a member in."),
        ("Class", "structure", "What does the business keep, and how many of each?",
         "Pulse: one Member has zero or more Bookings."),
        ("Activity", "behavior", "What is the flow of work: branches, parallel steps, hand-offs?",
         "Pulse: verify, check capacity, then confirm or waitlist."),
        ("Sequence", "behavior", "Which objects send which messages, in what order?",
         "Pulse: BookingService asks ClassSession to check capacity."),
        ("State machine", "behavior", "Which states can one object be in, and what moves it?",
         "Pulse: a Booking goes from Requested to Confirmed or Waitlisted."),
        ("Package", "structure", "How are classes grouped, and which group depends on which?",
         "Pulse: screens, storage and gateways depend on the problem domain."),
        ("Deployment", "structure", "Which software runs on which hardware, over what links?",
         "Pulse: front-desk tablet, application server and database server."),
    ]
    d = Diagram(760, 462, title="Which diagram answers which question",
                desc="A table of seven UML diagrams, each paired with the question it answers and a Pulse Fitness "
                     "example. Use case: what does the system do and for whom. Class: what does the business keep and "
                     "how many of each. Activity: the flow of work with branches, parallel steps and hand-offs. "
                     "Sequence: which objects send which messages in what order. State machine: which states one "
                     "object can be in and what moves it. Package: how classes are grouped and which group depends on "
                     "which. Deployment: which software runs on which hardware.")
    y = 8
    for name, fam, q, ex in rows:
        # Behavior diagrams are shaded; structure diagrams are not.
        cls = "dg-accent" if fam.startswith("behavior") else "dg-box"
        d.rect(10, y, 168, 52, cls, rx=6)
        d.text(94, y + 22, name, weight=700, size=14)
        d.text(94, y + 41, fam, "dg-muted", size=12)
        d.text(194, y + 22, q, "dg-text", "start", size=13)
        d.text(194, y + 41, ex, "dg-muted", "start", size=12)
        y += 60
    d.text(380, 452, "Shaded rows are behavior diagrams. The question being asked chooses the diagram, not the topic.",
           "dg-muted", size=12)
    d.save(OUT + "w09a-which-diagram.svg")


# CSS for the text halo: paint the outline behind the glyphs in the page background color.
HALO = "paint-order:stroke;stroke:var(--surface);stroke-width:4px;stroke-linejoin:round;"


def _txt(d, x, y, s, anchor="middle", cls="dg-text", size=12, weight=None):
    # Imported here (not at the top of the file) because only this helper needs it. escape makes the text safe inside XML.
    """Draw a text label as raw SVG with a background-colored outline ("halo") so it stays readable over lines."""
    from xml.sax.saxutils import escape
    st = f"font-size:{size}px;" + HALO + (f"font-weight:{weight};" if weight else "")
    d._add(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}" style="{st}">{escape(s)}</text>')


def _path(d, pts, hl=False):
    """Draw a transition as a polyline ending in an open arrowhead; a heavier highlighted line if `hl` is True."""
    d._marker("open")
    cls = "dg-line dg-hl" if hl else "dg-line"
    p = "M" + " L".join(f"{x} {y}" for x, y in pts)
    d._add(f'<path class="{cls}" d="{p}" marker-end="url(#m-open)"/>')


def _terminal(d, x, y, w, h, name):
    """Draw a state with a small bullseye in its corner, marking a final (terminal) state."""
    hd = d.state(x, y, w, h, name)
    cx, cy = x + w - 14, y + 14
    d._add(f'<circle class="dg-box" cx="{cx}" cy="{cy}" r="6.5"/>')
    d._add(f'<circle class="dg-filled" cx="{cx}" cy="{cy}" r="3"/>')
    return hd


def _step(d, x, y, n):
    """Draw a small numbered circle that marks the order of a step in a traced path."""
    d._add(f'<circle class="dg-accent" cx="{x}" cy="{y}" r="10"/>')
    d.text(x, y + 4, str(n), size=12, weight=700)


def booking_trace():
    """Draw the Booking state machine with one path highlighted and numbered, and a list of discarded events."""
    d = Diagram(760, 500, title="Tracing one Booking through the state machine",
                desc="The canonical Pulse Fitness Booking state machine with one trace highlighted by heavy lines and "
                     "numbered steps. Step 1: capacityChecked with class full moves Requested to Waitlisted. Step 2: "
                     "spotOpened with next in line moves Waitlisted to Confirmed. Step 3: checkIn on class day moves "
                     "Confirmed to CheckedIn. Step 4: classEnds moves CheckedIn to Completed. A note lists events that "
                     "have no enabled transition in a state and are therefore discarded, such as memberCancels while "
                     "CheckedIn and checkIn while Waitlisted.")
    # The same Booking state machine as in the Week 7B figure; the traced path is drawn heavier (hl=True) below.
    d.initial(24, 103)
    d.state(70, 76, 112, 54, "Requested")
    d.state(300, 76, 112, 54, "Confirmed")
    d.state(600, 76, 112, 54, "CheckedIn")
    d.state(70, 236, 112, 54, "Waitlisted")
    _terminal(d, 210, 386, 112, 54, "Cancelled")
    _terminal(d, 436, 386, 112, 54, "NoShow")
    _terminal(d, 600, 236, 112, 54, "Completed")
    _path(d, [(32, 103), (70, 103)])
    _path(d, [(182, 103), (300, 103)])
    _txt(d, 241, 74, "capacityChecked")
    _txt(d, 241, 88, "[seats available]")
    _path(d, [(126, 130), (126, 236)], hl=True)
    _txt(d, 118, 176, "capacityChecked", "end")
    _txt(d, 118, 190, "[class full]", "end")
    _path(d, [(172, 236), (318, 130)], hl=True)
    _txt(d, 225, 183, "spotOpened", "end")
    _txt(d, 225, 197, "[next in line]", "end")
    _path(d, [(126, 290), (126, 413), (210, 413)])
    _txt(d, 118, 350, "memberCancels", "end")
    _path(d, [(346, 130), (284, 386)])
    _txt(d, 305, 300, "memberCancels", "end")
    _txt(d, 305, 314, "[before class start]", "end")
    _path(d, [(392, 130), (392, 413), (436, 413)])
    _txt(d, 402, 250, "classEnds", "start")
    _txt(d, 402, 264, "[never checked in]", "start")
    _path(d, [(412, 103), (600, 103)], hl=True)
    _txt(d, 506, 54, "checkIn")
    _txt(d, 506, 68, "[on class day,")
    _txt(d, 506, 82, "before class end]")
    _path(d, [(656, 130), (656, 236)], hl=True)
    _txt(d, 664, 186, "classEnds", "start")
    _step(d, 150, 168, 1)
    _step(d, 266, 168, 2)
    _step(d, 506, 120, 3)
    _step(d, 636, 183, 4)
    # Box listing events that are discarded because no transition is enabled in that state.
    d.rect(580, 316, 170, 140, "dg-note", rx=6)
    d.text(665, 336, "Discarded, no move", weight=700, size=12)
    for i, s in enumerate(["checkIn while Waitlisted", "memberCancels while", "CheckedIn", "spotOpened while", "Confirmed", "memberCancels after", "class start (guard false)"]):
        d.text(590, 356 + i * 16, s, "dg-text", "start", size=12)
    d.text(30, 478, "Heavy line: the trace of a booking that starts on a full class. Numbers give the order of the four moves.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w09a-booking-trace.svg")


def instability_graph():
    """Draw seven modules with Ce, Ca and instability, linked by dependency arrows, with one warning badge."""
    d = Diagram(760, 430, title="Instability of seven Pulse Fitness modules",
                desc="A dependency graph of seven modules with Ce, Ca and instability values. DashboardUI and "
                     "FrontDeskApp have Ce 2, Ca 0 and I 1.00. ReportingService has Ce 2, Ca 1 and I 0.67. "
                     "ScheduleService has Ce 2, Ca 3 and I 0.40. WaitlistService has Ce 2, Ca 2 and I 0.50. "
                     "BookingStore and NotifyGateway have Ce 0 and I 0.00, with Ca 3 and Ca 1. Dashed arrows run from "
                     "a module to the module it depends on. One arrow, from ScheduleService to WaitlistService, points "
                     "from a more stable module to a less stable one and is marked with a warning badge.")
    # Module box size.
    W, H = 170, 54

    def mod(x, y, name, ce, ca, cls="dg-box"):
        # Instability I = Ce / (Ca + Ce); show "undefined" when the module has no dependencies at all.
        """Draw one module box showing Ce, Ca and instability I = Ce / (Ca + Ce); return its handle."""
        i = f"{ce / (ca + ce):.2f}" if ca + ce else "undefined"
        d.rect(x, y, W, H, cls, rx=6)
        d.text(x + W / 2, y + 22, name, weight=700, size=13)
        d.text(x + W / 2, y + 42, f"Ce {ce}  Ca {ca}  I {i}", "dg-mono", size=12)
        return {"x": x, "y": y, "w": W, "h": H, "cx": x + W / 2, "cy": y + H / 2, "shape": "rect"}

    # Seven modules placed in three rows: user-facing apps on top, services in the middle, storage and gateways at the bottom.
    dash = mod(40, 14, "DashboardUI", 2, 0)
    front = mod(540, 14, "FrontDeskApp", 2, 0)
    rep = mod(10, 150, "ReportingService", 2, 1)
    sch = mod(295, 150, "ScheduleService", 2, 3, "dg-accent")
    wl = mod(580, 150, "WaitlistService", 2, 2, "dg-accent")
    store = mod(170, 300, "BookingStore", 0, 3)
    note = mod(540, 300, "NotifyGateway", 0, 1)
    d.arrow(dash, rep, kind="dependency")
    d.arrow(dash, sch, kind="dependency")
    d.arrow(front, sch, kind="dependency")
    d.arrow(front, wl, kind="dependency")
    d.arrow(rep, sch, kind="dependency")
    d.arrow(sch, wl, kind="dependency")
    d.arrow(rep, store, kind="dependency")
    d.arrow(sch, store, kind="dependency")
    d.arrow(wl, store, kind="dependency")
    d.arrow(wl, note, kind="dependency")
    # Warning badge on the one dependency that points to a less stable module.
    d._add('<circle class="dg-warn" cx="498" cy="168" r="11"/>')
    d.text(498, 173, "!", size=14, weight=700)
    d.text(380, 395, "Arrows run from a module to the module it depends on. Ce counts outgoing arrows, Ca counts incoming.",
           "dg-muted", size=12)
    d.text(380, 415, "Warning badge: ScheduleService (0.40) depends on WaitlistService (0.50), a slightly less stable module.",
           "dg-muted", size=12)
    d.save(OUT + "w09a-instability-graph.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    concept_map()
    flawed_use_case()
    flawed_class()
    which_diagram()
    booking_trace()
    instability_graph()
    print("wrote w09a diagrams")
