"""Generate the Week 6 Lecture B diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w06b_diagrams.py
"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def crc_card(d, x, y, w, name, resp, collab, h=150):
    """A CRC card: class name across the top, responsibilities on the left, collaborators on the right."""
    split = x + w - 98
    d.rect(x, y, w, h, "dg-box", rx=4)
    d.line(x, y + 28, x + w, y + 28)
    d.line(split, y + 28, split, y + h)
    d.text(x + w / 2, y + 19, name, weight=700)
    d.text(x + 8, y + 46, "Responsibilities", "dg-muted", "start", size=11)
    d.text(split + 8, y + 46, "Collaborators", "dg-muted", "start", size=11)
    for i, r in enumerate(resp):
        d.text(x + 8, y + 66 + i * 19, r, "dg-text", "start", size=12)
    for i, c in enumerate(collab):
        d.text(split + 8, y + 66 + i * 19, c, "dg-text", "start", size=12)
    return d._box(x, y, w, h)


def crc_walkthrough():
    d = Diagram(760, 420, title="A CRC walkthrough for a full class",
                desc="Four CRC cards for Pulse Fitness, Member, Membership, Booking and ClassSession, each with "
                     "responsibilities on the left and collaborators on the right. Numbered request arrows trace the "
                     "scenario in which a member tries to book a full cycling class. Request 1 runs from Booking to "
                     "Member asking whether the membership is active. Request 2 runs from Member to Membership asking "
                     "for its status. Request 3 runs from Booking to ClassSession asking whether there is room, and "
                     "the answer comes back that the class is full. Step 4 is Booking marking itself Waitlisted, "
                     "which needs no other card.")
    mem = crc_card(d, 20, 20, 262, "Member",
                   ["Know name and email", "Know its memberships", "Say if one is active"], ["Membership"])
    ms = crc_card(d, 478, 20, 262, "Membership",
                  ["Know tier and status", "Activate, freeze, cancel", "Renew itself"], ["Member"])
    bk = crc_card(d, 20, 230, 262, "Booking",
                  ["Know its status", "Start as Requested", "Waitlist itself if full"], ["Member", "ClassSession"])
    cs = crc_card(d, 478, 230, 262, "ClassSession",
                  ["Know capacity, time", "Count its bookings", "Say if it has room"], ["Booking", "Studio"])
    d.arrow(bk, mem, kind="directed", via=[(150, 200)])
    d.text(160, 208, "1  active membership?", "dg-text", "start", size=12)
    d.arrow(mem, ms, kind="directed")
    d.text(380, 78, "2  what is your status?", "dg-text", "middle", size=12)
    d.arrow({"cx": 282, "cy": 290, "shape": "point"}, {"cx": 478, "cy": 290, "shape": "point"}, kind="directed")
    d.text(380, 282, "3  is there room?", "dg-text", "middle", size=12)
    d.arrow({"cx": 478, "cy": 316, "shape": "point"}, {"cx": 282, "cy": 316, "shape": "point"}, kind="return")
    d.text(380, 336, "answer: full", "dg-muted", "middle", size=12)
    d.note(20, 392, 720, 22, "4  Booking marks itself Waitlisted. No other card is needed, so no new collaborator.")
    d.save(OUT + "w06b-crc-walkthrough.svg")


def whole_part():
    d = Diagram(760, 340, title="Three whole-part decisions",
                desc="Three small class fragments side by side. On the left, aggregation: Studio with a hollow "
                     "diamond at its end of a line to Equipment, multiplicity 1 at Studio and 0..* at Equipment, for "
                     "equipment that can be sold or moved. In the middle, composition: Member with a filled diamond at "
                     "its end of a line to NotificationPreference, an illustrative class that is not in the canonical "
                     "model, for a part that is deleted with its whole. On the right, a plain association between "
                     "Equipment and MaintenanceRecord, with no diamond, because repair history is kept after a "
                     "machine is retired.")
    xs = [20, 270, 520]
    titles = ["Aggregation", "Composition", "Plain association"]
    wholes = ["Studio", "Member", "Equipment"]
    parts = ["Equipment", "NotificationPreference", "MaintenanceRecord"]
    kinds = ["aggregation", "composition", "association"]
    notes = [["Part can be sold or moved.", "Its record outlives the", "studio's link to it."],
             ["Part belongs to one whole", "and is deleted with it.", "(Illustrative class.)"],
             ["History is kept after the", "machine is retired, so the", "record is not a deletable part."]]
    tests = ["Hollow diamond at the whole", "Filled diamond at the whole", "Plain line, no diamond"]
    for i, x in enumerate(xs):
        d.rect(x, 12, 220, 316, "dg-fragment", rx=6)
        d.text(x + 110, 36, titles[i], weight=700)
        w = d.box(x + 40, 54, 140, 34, wholes[i])
        p = d.box(x + 30, 160, 160, 34, parts[i])
        d.arrow(w, p, kind=kinds[i], mult_b="0..*")
        d.text(x + 126, 106, "1", "dg-muted", "start", size=12)
        d.text(x + 110, 226, tests[i], "dg-muted", "middle", size=12)
        d.lines(x + 12, 254, notes[i], "dg-text", "start", lh=18, size=12)
    d.save(OUT + "w06b-whole-part.svg")


def staff_hierarchy():
    d = Diagram(760, 400, title="Testing a generalization with is-a",
                desc="Left, a rejected drawing in which PersonalTrainer sits under Instructor with a hollow triangle "
                     "at Instructor, which would make every trainer an instructor and give every trainer the "
                     "certifications attribute. Right, the canonical drawing: StaffMember is the superclass with "
                     "staffId, name, contactInfo and employmentType, and Instructor and PersonalTrainer each point a "
                     "hollow triangle at StaffMember and add their own attribute, certifications and hourlyRate.")
    d.text(20, 22, "Rejected: trainer drawn as a kind of instructor", "dg-muted", "start", size=12)
    ins = d.class_box(20, 50, 190, "Instructor", ["- certifications : String"], ["+ teachClass()"])
    pt = d.class_box(20, 230, 190, "PersonalTrainer", ["- hourlyRate : Decimal"], ["+ bookSession()"])
    d.arrow(pt, ins, kind="generalization")
    d.text(130, 205, "Claims every trainer teaches", "dg-text", "start", size=12)
    d.rect(20, 322, 190, 52, "dg-bad", rx=4)
    d.text(30, 344, "Fails the is-a test: trainers", "dg-text", "start", size=12)
    d.text(30, 362, "are not defined as instructors.", "dg-text", "start", size=12)
    d.text(280, 22, "Canonical: both are kinds of staff member", "dg-muted", "start", size=12)
    sm = d.class_box(430, 50, 290, "StaffMember",
                     ["- staffId : String", "- name : String", "- contactInfo : String",
                      "- employmentType : String"], [])
    i2 = d.class_box(290, 250, 200, "Instructor", ["- certifications : String"], ["+ teachClass()"])
    p2 = d.class_box(530, 250, 200, "PersonalTrainer", ["- hourlyRate : Decimal"], ["+ bookSession()"])
    d.arrow(i2, sm, kind="generalization", via=[(390, 218), (500, 218)])
    d.arrow(p2, sm, kind="generalization", via=[(630, 218), (620, 218)])
    d.text(540, 392, "Each subclass inherits all four StaffMember attributes.", "dg-muted", "middle", size=12)
    d.save(OUT + "w06b-staff-hierarchy.svg")


def class_vs_table():
    d = Diagram(760, 360, title="One Pulse fact in a class diagram and in a table",
                desc="On the left, the Booking class with attributes bookingId, status and createdAt and operations "
                     "confirm, waitlist, cancel and checkIn, drawn with visibility symbols and with no key columns. "
                     "On the right, the bookings table with columns id marked primary key, member_id and session_id "
                     "marked foreign key, status and created_at, and with no operations. A dashed arrow labelled "
                     "design, Week 11 runs from the class to the table. Notes say the associations to Member and "
                     "ClassSession become the foreign keys, and that the operations stay behind in the class.")
    d.text(20, 20, "Class diagram (analysis)", "dg-muted", "start", size=12)
    d.text(440, 20, "Table (design)", "dg-muted", "start", size=12)
    cls = d.class_box(20, 34, 280, "Booking",
                      ["- bookingId : String", "- status : String", "- createdAt : DateTime"],
                      ["+ confirm()", "+ waitlist()", "+ cancel()", "+ checkIn()"])
    tx, ty, tw = 440, 34, 300
    d.rect(tx, ty, tw, 196, "dg-box", rx=4)
    d.rect(tx, ty, tw, 30, "dg-accent", rx=4)
    d.text(tx + tw / 2, ty + 20, "bookings", weight=700)
    rows = [("id", "INTEGER", "PK"), ("member_id", "INTEGER", "FK"), ("session_id", "INTEGER", "FK"),
            ("status", "TEXT", ""), ("created_at", "TEXT", "")]
    for i, (c, t, k) in enumerate(rows):
        yy = ty + 52 + i * 28
        d.line(tx, yy - 18, tx + tw, yy - 18)
        d.text(tx + 10, yy, c, "dg-mono", "start")
        d.text(tx + 150, yy, t, "dg-mono", "start")
        if k:
            d.text(tx + tw - 12, yy, k, "dg-text", "end", size=12, weight=700)
    d.arrow({"cx": 300, "cy": 130, "shape": "point"}, {"cx": 440, "cy": 130, "shape": "point"}, kind="dependency")
    d.text(370, 120, "design", "dg-muted", "middle", size=12)
    d.text(370, 146, "(Week 11)", "dg-muted", "middle", size=12)
    d.lines(20, 276, ["Shows: operations, visibility, multiplicity,", "associations, generalization.",
                      "Hides: keys and column types."], "dg-text", "start", lh=18, size=12)
    d.lines(440, 276, ["Shows: keys, column types, constraints.", "Hides: operations and visibility.",
                       "Associations become foreign keys (FK)."], "dg-text", "start", lh=18, size=12)
    d.save(OUT + "w06b-class-vs-table.svg")


if __name__ == "__main__":
    crc_walkthrough()
    whole_part()
    staff_hierarchy()
    class_vs_table()
    print("wrote 4 diagrams")
