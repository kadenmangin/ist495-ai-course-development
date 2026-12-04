"""Generate the Week 6 Lecture A diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w06a_diagrams.py
"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def underlined(d, x, y, s, anchor="start", size=13, weight=700):
    d._add(f'<text class="dg-text" x="{x}" y="{y}" text-anchor="{anchor}" '
           f'style="font-size:{size}px;font-weight:{weight};text-decoration:underline;">{s}</text>')


def object_box(d, x, y, w, name, values, lh=17):
    h = 30 + len(values) * lh + 10
    d._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d._add(f'<line class="dg-line" x1="{x}" y1="{y + 30}" x2="{x + w}" y2="{y + 30}"/>')
    underlined(d, x + w / 2, y + 20, name, "middle")
    for i, v in enumerate(values):
        d.text(x + 8, y + 30 + 17 + i * lh, v, "dg-mono", "start")
    return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect"}


def class_vs_object():
    d = Diagram(760, 352, title="One class, many objects: anatomy of a Booking class",
                desc="A UML class box for Booking with three compartments: the name, the attributes bookingId, "
                     "status and createdAt with private visibility, and the operations confirm, cancel and "
                     "checkIn with public visibility. Two object boxes, b1 and b2, are instances of the class. "
                     "Each has the same structure but its own values: b1 is Confirmed and b2 is Waitlisted. "
                     "Below is a key to the visibility markers and the derived attribute slash.")
    cls = d.class_box(230, 24, 230, "Booking",
                      ["- bookingId : String", "- status : String", "- createdAt : DateTime"],
                      ["+ confirm() : void", "+ cancel() : void", "+ checkIn() : void"])
    # callouts on the left
    d.text(10, 40, "1  Name", "dg-text", "start", weight=700)
    d.text(10, 56, "singular noun, capitalised", "dg-muted", "start", size=12)
    d.line(172, 44, 230, 44, "dg-dash")
    d.text(10, 96, "2  Attributes", "dg-text", "start", weight=700)
    d.text(10, 112, "visibility name : Type", "dg-muted", "start", size=12)
    d.line(172, 100, 230, 100, "dg-dash")
    d.text(10, 160, "3  Operations", "dg-text", "start", weight=700)
    d.text(10, 176, "visibility name(params) : Return", "dg-muted", "start", size=12)
    d.line(190, 164, 230, 164, "dg-dash")
    # objects on the right
    o1 = object_box(d, 540, 24, 210, "b1 : Booking",
                    ['bookingId = "B-1001"', 'status = "Confirmed"', "createdAt = 09:15"])
    o2 = object_box(d, 540, 136, 210, "b2 : Booking",
                    ['bookingId = "B-1002"', 'status = "Waitlisted"', "createdAt = 09:42"])
    pt = lambda x, y: {"cx": x, "cy": y, "shape": "point"}
    d.arrow(pt(540, 66), pt(460, 66), kind="dependency")
    d.text(500, 58, "instance of", "dg-muted", size=11)
    d.arrow(pt(540, 168), pt(460, 128), kind="dependency")
    d.text(645, 250, "Same structure, different data", "dg-muted", size=12)
    d.text(645, 266, "(illustrative values)", "dg-muted", size=12)
    d.line(24, 282, 736, 282, "dg-dash")
    d.text(24, 304, "Visibility:   +  public (any class may call it)      -  private (only this class)      "
                    "#  protected (this class and subclasses)", "dg-text", "start", size=12)
    d.text(24, 324, "Derived attribute: a leading slash, as in /availableSeats, marks a value computed from other model data.",
           "dg-text", "start", size=12)
    d.text(24, 342, "A class is the template; an object is one instance that holds its own values.", "dg-muted", "start", size=12)
    d.save(OUT + "w06a-class-vs-object.svg")


def triage():
    d = Diagram(760, 452, title="Textual analysis triage of a Pulse Fitness use case",
                desc="Eight phrases from the Schedule a Personal Training Session use case, each sorted. A member, "
                     "a one-to-one session, a personal trainer and an active Membership become classes: Member, "
                     "PersonalTrainingSession, PersonalTrainer and Membership. A date and time becomes the attribute "
                     "scheduledTime. Checks the trainer is free becomes an operation on PersonalTrainer. The system "
                     "and both are notified are set aside.")
    d.text(20, 24, "Phrase in the use case text", "dg-text", "start", weight=700, size=13)
    d.text(380, 24, "Verdict and what it becomes", "dg-text", "start", weight=700, size=13)
    rows = [
        ("a member", "dg-accent", "Class", "Member (already known)"),
        ("a one-to-one session", "dg-accent", "Class", "PersonalTrainingSession (new)"),
        ("a personal trainer", "dg-accent", "Class", "PersonalTrainer"),
        ("an active Membership", "dg-accent", "Class", "Membership; \"active\" is a status value"),
        ("a date and time", "dg-good", "Attribute", "scheduledTime : DateTime, on the session"),
        ("checks the trainer is free", "dg-warn", "Operation", "PersonalTrainer checks its own sessions"),
        ("the system", "dg-box", "Set aside", "the thing being described, not a domain object"),
        ("both are notified", "dg-box", "Set aside", "an output; no data to remember (yet)"),
    ]
    y = 40
    for phrase, cls, tag, what in rows:
        a = d.box(20, y, 250, 38, phrase)
        b = d.rect(380, y, 360, 38, cls)
        d.text(392, y + 24, tag + ":", "dg-text", "start", weight=700, size=13)
        d.text(392 + (8 * len(tag) + 20), y + 24, what, "dg-text", "start", size=12)
        d.line(270, y + 19, 380, y + 19, "dg-line")
        y += 50
    d.text(380, 446, "", "dg-muted")
    d.save(OUT + "w06a-triage.svg")


def multiplicity():
    d = Diagram(760, 372, title="Reading multiplicity from the far end",
                desc="Member, Booking and ClassSession in a row. Between Member and Booking the number 1 sits "
                     "beside Member and 0..* beside Booking: one member has zero or more bookings and each "
                     "booking belongs to exactly one member. Between Booking and ClassSession, 0..* sits beside "
                     "Booking and 1 beside ClassSession: one class session has zero or more bookings and each "
                     "booking is for exactly one class session. Member and ClassSession are therefore many to "
                     "many, with Booking in the middle. A key lists 1, 0..1, 0..* or *, 1..* and 2..4.")
    m = d.box(20, 30, 150, 44, "Member")
    b = d.box(305, 30, 150, 44, "Booking")
    c = d.box(590, 30, 150, 44, "ClassSession")
    d.line(170, 52, 305, 52)
    d.line(455, 52, 590, 52)
    d.text(178, 44, "1", "dg-muted", "start", size=13)
    d.text(297, 44, "0..*", "dg-muted", "end", size=13)
    d.text(463, 44, "0..*", "dg-muted", "start", size=13)
    d.text(582, 44, "1", "dg-muted", "end", size=13)
    d.lines(20, 104, ["Toward Booking: one Member has",
                      "zero or more Bookings.",
                      "Toward Member: one Booking",
                      "belongs to exactly one Member."], "dg-text", lh=17, size=12)
    d.lines(400, 104, ["Toward Booking: one ClassSession has",
                       "zero or more Bookings.",
                       "Toward ClassSession: one Booking is",
                       "for exactly one ClassSession."], "dg-text", lh=17, size=12)
    d.text(380, 192, "Read the number beside a class as: how many of THAT class go with ONE of the other.",
           "dg-muted", size=12)
    d.text(380, 212, "Across the whole chain, Member to ClassSession is many to many, and Booking is the link that carries the facts.",
           "dg-muted", size=12)
    d.line(24, 230, 736, 230, "dg-dash")
    d.text(24, 252, "Symbols", "dg-text", "start", weight=700, size=13)
    syms = [("1", "exactly one"), ("0..1", "zero or one (optional)"), ("0..*  or  *", "zero or more"),
            ("1..*", "one or more"), ("2..4", "a stated range: two to four")]
    for i, (s, t) in enumerate(syms):
        d.text(40, 278 + i * 18, s, "dg-mono", "start")
        d.text(170, 278 + i * 18, t, "dg-text", "start", size=12)
    d.rect(420, 258, 316, 96, "dg-boundary", rx=6)
    d.lines(432, 280, ["Test on a real rule: Pulse says a class", "session can have many bookings, but a",
                       "booking is for one session only. So 0..*", "sits at the Booking end, 1 at ClassSession."],
            "dg-muted", lh=17, size=12)
    d.save(OUT + "w06a-multiplicity.svg")


def pts_fragment():
    d = Diagram(760, 412, title="Class diagram fragment built from the personal training use case",
                desc="Four Pulse Fitness classes. Member with memberId and name and an operation "
                     "purchaseMembership. Membership with tier and status. PersonalTrainingSession with "
                     "sessionId, scheduledTime and status, and the operations confirm and cancel. "
                     "PersonalTrainer with hourlyRate and the operation bookSession. Member to Membership is "
                     "one to zero or more. Member to PersonalTrainingSession is one to zero or more. "
                     "PersonalTrainer to PersonalTrainingSession is one to zero or more.")
    m = d.class_box(30, 24, 230, "Member", ["- memberId : String", "- name : String"], ["+ purchaseMembership()"])
    ms = d.class_box(500, 24, 230, "Membership", ["- tier : String", "- status : String"], ["+ renew()"])
    p = d.class_box(30, 214, 230, "PersonalTrainingSession",
                    ["- sessionId : String", "- scheduledTime : DateTime", "- status : String"],
                    ["+ confirm() : void", "+ cancel() : void"])
    t = d.class_box(500, 214, 230, "PersonalTrainer", ["- hourlyRate : Decimal"], ["+ bookSession() : void"])
    # Member - Membership (horizontal at header height)
    d.line(260, 39, 500, 39)
    d.text(268, 32, "1", "dg-muted", "start", size=13)
    d.text(492, 32, "0..*", "dg-muted", "end", size=13)
    # Member - PersonalTrainingSession (vertical)
    xm = 145
    d.line(xm, m["y"] + m["h"], xm, p["y"])
    d.text(xm + 8, m["y"] + m["h"] + 16, "1", "dg-muted", "start", size=13)
    d.text(xm + 8, p["y"] - 8, "0..*", "dg-muted", "start", size=13)
    # PersonalTrainer - PersonalTrainingSession (horizontal)
    d.line(260, 229, 500, 229)
    d.text(268, 222, "0..*", "dg-muted", "start", size=13)
    d.text(492, 222, "1", "dg-muted", "end", size=13)
    d.note(300, 96, 170, 56, "")
    d.text(385, 118, "PersonalTrainer inherits from", "dg-muted", size=11)
    d.text(385, 134, "StaffMember (lecture 6B)", "dg-muted", size=11)
    d.line(470, 140, 560, 214, "dg-dash")
    d.lines(30, 376, ["Every element traces to the text: the one-to-one session gave the class, \"a date and time\"",
                      "gave scheduledTime, and \"checks the trainer is free\" gave an operation on PersonalTrainer."],
            "dg-muted", lh=16, size=12)
    d.save(OUT + "w06a-pts-fragment.svg")


if __name__ == "__main__":
    class_vs_object()
    triage()
    multiplicity()
    pts_fragment()
