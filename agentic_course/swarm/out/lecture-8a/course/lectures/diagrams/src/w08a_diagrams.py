"""Generate the Lecture 8A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w08a_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def package(d, x, y, w, h, title, lines, cls="dg-box", size=12):
    """UML package: the name sits in a tab above the top-left corner, the contents in the body."""
    tw = min(w - 10, int(len(title) * 7.8 + 22))
    d._add(f'<rect class="{cls}" x="{x}" y="{y - 22}" width="{tw}" height="22" rx="3"/>')
    d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}" rx="3"/>')
    d.text(x + 10, y - 6, title, "dg-text", "start", weight=700, size=13)
    for i, s in enumerate(lines):
        d.text(x + 10, y + 22 + i * 17, s, "dg-mono", "start", size=size)
    return d._box(x, y, w, h)


# ------------------------------------------------------------- layers ---
def layers():
    d = Diagram(760, 474, title="PBMS layers drawn as a UML package diagram",
                desc="UML package diagram with five packages. Three packages on the top row, Human-Computer Interaction "
                     "(BookingScreen, CheckInConsole, RosterView), Data Management (BookingStore, MemberStore, "
                     "EquipmentStore) and Physical Architecture (NotifyGateway, PaymentGatewayAdapter, NetworkLink), "
                     "each have a dashed open-arrow dependency pointing down to the Problem Domain package, which holds "
                     "the Pulse Fitness class model classes plus BookingService. The Problem Domain package has a dashed "
                     "dependency arrow down to the Foundation package holding Date, DateTime, String, Integer, Decimal "
                     "and List. No arrow points from the Problem Domain package up to the three packages above it.")
    hci = package(d, 14, 52, 230, 90, "Human-Computer Interaction", ["BookingScreen", "CheckInConsole", "RosterView"])
    dm = package(d, 265, 52, 230, 90, "Data Management", ["BookingStore", "MemberStore", "EquipmentStore"])
    pa = package(d, 516, 52, 230, 90, "Physical Architecture", ["NotifyGateway", "PaymentGatewayAdapter", "NetworkLink"])
    pd = package(d, 90, 226, 580, 102, "Problem Domain", [
        "Member  Membership  Studio  ClassSession  Booking",
        "StaffMember  Instructor  PersonalTrainer",
        "PersonalTrainingSession  Equipment  MaintenanceRecord",
        "BookingService  (added in design)"], cls="dg-accent")
    fd = package(d, 90, 396, 580, 44, "Foundation", ["Date  DateTime  String  Integer  Decimal  List"])
    d.arrow(hci, pd, kind="dependency")
    d.arrow(dm, pd, kind="dependency")
    d.arrow(pa, pd, kind="dependency")
    d.arrow(pd, fd, kind="dependency")
    d.text(380, 14, "A dashed arrow means: depends on. Every package also uses Foundation (arrows omitted).",
           "dg-muted", size=12)
    d.text(380, 464, "Nothing in the Problem Domain points up at a screen, a store or a gateway.", "dg-muted", size=12)
    d.save(OUT + "w08a-layered-architecture.svg")


# ---------------------------------------------------------- factoring ---
def factoring():
    d = Diagram(760, 362, title="Factoring, abstraction and refinement on the Pulse Fitness staff classes",
                desc="Left side, an early draft: Instructor and PersonalTrainer each repeat the attributes staffId, "
                     "name, contactInfo and employmentType, then add certifications and teachClass for Instructor and "
                     "hourlyRate and bookSession for PersonalTrainer. Right side, after factoring: the repeated "
                     "attributes move into one StaffMember class, and Instructor and PersonalTrainer are subclasses "
                     "joined to it by hollow-triangle generalization arrows that keep only what is different.")
    d.text(192, 20, "Early draft: the shared part is repeated", weight=700, size=13)
    d.text(572, 20, "After factoring: the shared part is one class", weight=700, size=13)
    shared = ["staffId : String", "name : String", "contactInfo : String", "employmentType : String"]
    d.class_box(4, 40, 185, "Instructor", shared + ["certifications : String"], ["teachClass()"])
    d.class_box(196, 40, 185, "PersonalTrainer", shared + ["hourlyRate : Decimal"], ["bookSession()"])
    d._add('<line class="dg-dash" x1="388" y1="30" x2="388" y2="330"/>')
    sm = d.class_box(470, 40, 200, "StaffMember", shared, [])
    ins = d.class_box(394, 218, 185, "Instructor", ["certifications : String"], ["teachClass()"])
    pt = d.class_box(585, 218, 170, "PersonalTrainer", ["hourlyRate : Decimal"], ["bookSession()"])
    d.arrow(ins, sm, kind="generalization")
    d.arrow(pt, sm, kind="generalization")
    d.text(380, 350, "Abstraction moves up (two classes become StaffMember). Refinement moves down (StaffMember splits into two).",
           "dg-muted", size=12)
    d.save(OUT + "w08a-factoring.svg")


# ------------------------------------------------------------ ladders ---
def ladders():
    d = Diagram(760, 452, title="Interaction coupling and method cohesion, from best to worst, with Pulse Fitness examples",
                desc="Two ladders. Left, interaction coupling from loosest to tightest: no direct coupling, data, stamp, "
                     "control, common or global, content. Right, method cohesion from strongest to weakest: functional, "
                     "sequential, communicational, procedural, temporal, logical, coincidental. Each rung has a one line "
                     "Pulse Fitness example. A box under the coupling ladder defines efferent coupling Ce, afferent "
                     "coupling Ca and instability I as Ce divided by Ca plus Ce.")
    d.text(190, 18, "Interaction coupling", weight=700, size=14)
    d.text(190, 34, "loosest at the top, tightest at the bottom", "dg-muted", size=12)
    d.text(570, 18, "Method cohesion", weight=700, size=14)
    d.text(570, 34, "strongest at the top, weakest at the bottom", "dg-muted", size=12)
    coup = [
        ("No direct coupling", "Instructor and MaintenanceRecord never call each other", "dg-good"),
        ("Data", "cancel(bookingId): only a simple value is passed", "dg-good"),
        ("Stamp", "cancel(booking): a whole object passed, one field used", "dg-box"),
        ("Control", "book(session, true): a flag chooses which path runs", "dg-box"),
        ("Common (global)", "many classes read one shared global, such as a clock", "dg-bad"),
        ("Content", "one class edits another class's private data", "dg-bad"),
    ]
    coh = [
        ("Functional", "confirmBooking() does one task", "dg-good"),
        ("Sequential", "findSeat() output feeds reserveSeat() in one method", "dg-good"),
        ("Communicational", "every step works on the same Booking record", "dg-box"),
        ("Procedural", "steps grouped only because they run in this order", "dg-box"),
        ("Temporal", "startDay() groups jobs that run at the same time", "dg-box"),
        ("Logical", "handle(kind) uses a flag to pick promote or email", "dg-bad"),
        ("Coincidental", "doStuff() mixes rounding, emails and reports", "dg-bad"),
    ]
    y0, rh, gap = 46, 42, 5
    for i, (n, ex, c) in enumerate(coup):
        y = y0 + i * (rh + gap)
        d.rect(8, y, 364, rh, c)
        d.text(18, y + 17, n, "dg-text", "start", weight=700, size=13)
        d.text(18, y + 34, ex, "dg-muted", "start", size=12)
    for i, (n, ex, c) in enumerate(coh):
        y = y0 + i * (rh + gap)
        d.rect(388, y, 364, rh, c)
        d.text(398, y + 17, n, "dg-text", "start", weight=700, size=13)
        d.text(398, y + 34, ex, "dg-muted", "start", size=12)
    yb = y0 + 6 * (rh + gap) + 2
    d.rect(8, yb, 364, 46, "dg-accent")
    d.text(18, yb + 18, "Counting it: Ce = modules this one depends on;", "dg-text", "start", size=12)
    d.text(18, yb + 35, "Ca = modules that depend on it; I = Ce / (Ca + Ce)", "dg-text", "start", size=12)
    d.save(OUT + "w08a-coupling-cohesion-ladders.svg")


if __name__ == "__main__":
    layers()
    factoring()
    ladders()
    print("wrote w08a diagrams")
