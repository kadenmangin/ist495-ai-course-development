"""Generate the Lecture 10A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w10a_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def levels():
    d = Diagram(720, 372, title="Levels of abstraction for the Pulse Fitness design",
                desc="A ladder of five levels, from coarse to fine. System: the Pulse Booking and Membership System "
                     "as a whole, asking where it runs and who uses it. Package: Booking, Membership and Equipment, "
                     "asking what belongs together. Class or object: ClassSession and one yoga class, asking what it "
                     "knows and does. Attribute: capacity as an Integer, asking its type and who may see it. Method: "
                     "addBooking taking a Booking, asking what goes in and what is promised. A box on the right says "
                     "libraries are ready-made classes that any level may call. A note says specification detail "
                     "increases going down.")
    rungs = [("System", "PBMS as a whole", "Where does it run, who uses it?"),
             ("Package", "Booking, Membership, Equipment", "What belongs together?"),
             ("Class / object", "ClassSession; one yoga class", "What does it know and do?"),
             ("Attribute", "capacity : Integer", "What type, who may see it?"),
             ("Method", "addBooking(b : Booking)", "What goes in, what is promised?")]
    prev = None
    for i, (name, ex, q) in enumerate(rungs):
        y = 18 + i * 64
        cls = "dg-accent" if i >= 2 else "dg-box"
        h = d.box(20, y, 150, 46, name, cls=cls)
        d.text(190, y + 19, ex, "dg-text", "start", size=13)
        d.text(190, y + 38, q, "dg-muted", "start", size=12)
        if prev:
            d.arrow(prev, h, kind="directed")
        prev = h
    lib = d.rect(520, 100, 180, 150, "dg-warn")
    d.text(610, 128, "Libraries", weight=700, size=13)
    d.lines(532, 152, ["Ready-made classes:", "dates, files, charts.", "Any level may call", "them instead of", "rewriting them."],
            "dg-muted", lh=17, size=12)
    d.text(20, 352, "Class and method design adds specification at the three lowest rungs (shaded).",
           "dg-muted", "start", size=12)
    d.save(OUT + "w10a-abstraction-levels.svg")


def contract():
    d = Diagram(720, 300, title="A contract on a time line",
                desc="Three steps from left to right for one call from BookingService to ClassSession.addBooking. "
                     "Before the call the invariant holds: seats taken is at most capacity. At the call the "
                     "precondition is checked, which is the caller's duty: the booking is Requested and the session "
                     "has a free seat. After the return the postcondition is checked, which is the supplier's duty: "
                     "the booking is Confirmed and one more seat is taken. The invariant holds again.")
    cols = [(10, "Before the call", "dg-good", "Invariant holds",
             ["seatsTaken() <= capacity", "", "The object is at rest", "and consistent."]),
            (250, "At the call", "dg-warn", "Precondition checked",
             ["b.status = Requested", "seatsTaken() < capacity", "Caller's duty. If false,", "refuse the call."]),
            (490, "After the return", "dg-accent", "Postcondition checked",
             ["b.status = Confirmed", "one more seat taken", "Supplier's duty. If false,", "it is a defect."])]
    hs = []
    for x, head, cls, title, body in cols:
        d.text(x + 110, 28, head, weight=700, size=14)
        d.rect(x, 44, 220, 150, cls)
        d.text(x + 110, 70, title, weight=700, size=13)
        for i, t in enumerate(body):
            d.text(x + 110, 98 + i * 20, t, "dg-mono" if i < 2 else "dg-muted", size=12)
        hs.append({"cx": x + 110, "cy": 119, "x": x, "y": 44, "w": 220, "h": 150, "shape": "rect"})
    d.arrow(hs[0], hs[1], kind="flow")
    d.arrow(hs[1], hs[2], kind="flow")
    d.line(10, 230, 710, 230)
    d.text(20, 252, "Invariant: every operation keeps it true, so it holds again after the return.", "dg-muted", "start", size=12.5)
    d.text(20, 272, "Time runs left to right: BookingService calls ClassSession.addBooking(b).", "dg-muted", "start", size=12.5)
    d.save(OUT + "w10a-contract-timeline.svg")


def families():
    d = Diagram(720, 330, title="Seven design patterns in three families",
                desc="Three columns. Creational, how objects are made: Singleton, a single PulseSettings loaded at "
                     "start; Builder, a ClassSessionBuilder that assembles a session step by step; Factory, a "
                     "MembershipFactory that creates the right membership from a tier code. Structural, how objects "
                     "relate: Facade, a BookingService over four classes; Adapter, a GatewayAdapter that wraps the "
                     "payment gateway interface. Behavioral, how objects communicate: Strategy, email, text or push "
                     "notices chosen per member; Observer, a Booking that announces status changes. Each box also "
                     "names one cost.")
    cols = [("Creational", "how objects are made",
             [("Singleton", "One PulseSettings, loaded at start", "Cost: hidden global dependency"),
              ("Builder", "ClassSessionBuilder, step by step", "Cost: extra class if simple"),
              ("Factory", "MembershipFactory by tier code", "Cost: one more place to edit")]),
            ("Structural", "how objects relate",
             [("Facade", "BookingService over four classes", "Cost: can grow into a god class"),
              ("Adapter", "GatewayAdapter wraps payment API", "Cost: one more translation layer")]),
            ("Behavioral", "how objects communicate",
             [("Strategy", "Email, text or push per member", "Cost: a chooser is still needed"),
              ("Observer", "Booking announces status changes", "Cost: order not guaranteed")])]
    for ci, (head, sub, items) in enumerate(cols):
        x = 10 + ci * 238
        d.text(x + 112, 22, head, weight=700, size=15)
        d.text(x + 112, 40, sub, "dg-muted", size=12)
        for i, (name, ex, cost) in enumerate(items):
            y = 54 + i * 90
            d.rect(x, y, 224, 80, ["dg-box", "dg-accent", "dg-box"][ci])
            d.text(x + 10, y + 21, name, "dg-text", "start", weight=700, size=13)
            d.text(x + 10, y + 44, ex, "dg-text", "start", size=12)
            d.text(x + 10, y + 64, cost, "dg-muted", "start", size=12)
    d.save(OUT + "w10a-pattern-families.svg")


if __name__ == "__main__":
    levels()
    contract()
    families()
