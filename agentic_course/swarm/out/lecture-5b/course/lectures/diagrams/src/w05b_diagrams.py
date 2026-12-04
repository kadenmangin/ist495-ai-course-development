"""Generate the Week 5 Lecture B diagrams (UML families, object-oriented ideas, use-case diagrams).
Run from the repo root:
    python3 course/lectures/diagrams/src/w05b_diagrams.py
"""
import sys
from xml.sax.saxutils import escape

sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"
HALO = "paint-order:stroke;stroke:var(--surface);stroke-width:4px;stroke-linejoin:round;"


def txt(d, x, y, s, anchor="middle", cls="dg-text", size=13, weight=None, halo=True):
    st = f"font-size:{size}px;" + (HALO if halo else "") + (f"font-weight:{weight};" if weight else "")
    d._add(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}" style="{st}">{escape(s)}</text>')


def lines(d, x, y, items, anchor="start", cls="dg-text", size=13, lh=17, weight=None):
    for i, s in enumerate(items):
        txt(d, x, y + i * lh, s, anchor, cls, size, weight, halo=False)


def badge(d, x, y, n):
    d._add(f'<circle class="dg-accent" cx="{x}" cy="{y}" r="10"/>')
    d.text(x, y + 4, str(n), size=12, weight=700)


def assoc(d, a, b):
    d.arrow(a, b, kind="association")


def rel(d, a, b, kind, lx, ly, anchor="middle", via=None):
    """Dashed include or extend arrow with a hand-placed stereotype label."""
    d.arrow(a, b, kind="dependency", via=via)
    txt(d, lx, ly, f"«{kind}»", anchor, "dg-muted", 12)


def gen(d, a, b, via=None):
    d.arrow(a, b, kind="generalization", via=via)


# ------------------------------------------------------------------------
def families():
    d = Diagram(760, 430, title="UML diagram families for the five business models",
                desc="Five rows pair a business model with the UML diagram that draws it, the Pulse Fitness question it answers, and the week that teaches it. The use-case row is highlighted.")
    for x, s, a in ((10, "Business model", "start"), (200, "UML diagram", "start"), (410, "Question it answers at Pulse Fitness", "start"), (750, "Taught", "end")):
        txt(d, x, 22, s, a, "dg-muted", 12, 700, halo=False)
    rows = [
        ("Business structure", "structure view", "Class diagram",
         ["What does Pulse keep track of,", "and how many of each?"], "Weeks 6A, 6B", "dg-box"),
        ("Business functions", "behavior, black box", "Use-case diagram",
         ["What can each role do with", "PBMS, seen from outside?"], "This lecture", "dg-accent"),
        ("Business processes", "behavior view", "Activity diagram",
         ["How does the work flow, step", "by step, and who does what?"], "Week 7A", "dg-box"),
        ("Object life cycle", "behavior view", "State machine diagram",
         ["Which states can one Booking", "be in, and what moves it?"], "Week 7B", "dg-box"),
        ("Information flows", "behavior view", "Sequence diagram",
         ["Which object sends which", "message, in what order?"], "Week 7A", "dg-box"),
    ]
    y = 36
    for model, sub, diag, q, wk, cls in rows:
        m = d.rect(10, y, 170, 56, "dg-box")
        txt(d, 95, y + 24, model, size=13, weight=700, halo=False)
        txt(d, 95, y + 43, sub, cls="dg-muted", size=12, halo=False)
        g = d.rect(200, y, 190, 56, cls)
        txt(d, 295, y + 33, diag, size=13, weight=700, halo=False)
        d.line(180, y + 28, 200, y + 28)
        lines(d, 410, y + 24, q, size=13)
        txt(d, 750, y + 33, wk, "end", "dg-muted", 12, halo=False)
        y += 66
    txt(d, 10, 412, "Package and deployment diagrams (code grouping and hardware) join in later, during design.", "start", "dg-muted", 12, halo=False)
    d.save(OUT + "w05b-uml-families.svg")


# ------------------------------------------------------------------------
def oo_ideas():
    d = Diagram(760, 500, title="Four object-oriented ideas drawn with Pulse Fitness classes",
                desc="Four panels. Encapsulation: a Booking class with a private status and public operations. Abstraction: the front desk sees checkIn only and the rules stay hidden. Inheritance: Instructor and PersonalTrainer specialize StaffMember. Polymorphism: one cancel message sent to a Booking and to a PersonalTrainingSession gets two different responses.")
    pw, ph = 365, 235
    for (x, y, title) in ((10, 8, "1  Encapsulation"), (385, 8, "2  Abstraction"), (10, 255, "3  Inheritance"), (385, 255, "4  Polymorphism")):
        d._add(f'<rect class="dg-fragment" x="{x}" y="{y}" width="{pw}" height="{ph}" rx="6"/>')
        txt(d, x + 12, y + 22, title, "start", size=14, weight=700, halo=False)

    # 1 encapsulation
    d.class_box(30, 44, 170, "Booking", ["- status : String"], ["+ confirm()", "+ cancel()", "+ checkIn()"])
    lines(d, 215, 80, ["Only the operations", "may change status.", "", "A Cancelled booking", "cannot be forced to", "CheckedIn from outside."], size=12, lh=15)

    # 2 abstraction
    a = d.rect(405, 50, 150, 52, "dg-accent")
    txt(d, 480, 82, "checkIn()", size=14, weight=700, halo=False)
    lines(d, 405, 122, ["The associate sees one", "operation and its result."], size=12, lh=15)
    h = d.rect(575, 50, 160, 90, "dg-box")
    d._add('<rect class="dg-fragment" x="575" y="50" width="160" height="90" rx="6" style="stroke-dasharray:6 4"/>')
    txt(d, 655, 72, "Hidden inside", size=12, cls="dg-muted", halo=False)
    lines(d, 655, 92, ["capacity check", "status rules", "reminder message"], "middle", size=12, lh=16)
    d.arrow({"cx": 555, "cy": 76, "shape": "point"}, {"cx": 575, "cy": 76, "shape": "point"}, kind="directed")
    lines(d, 405, 170, ["Abstraction decides what to show;", "encapsulation enforces the hiding."], size=12, lh=15)

    # 3 inheritance
    sm = d.class_box(110, 282, 150, "StaffMember", ["name : String"], [], lh=17)
    ins = d.class_box(30, 395, 140, "Instructor", ["certifications"], [])
    pt = d.class_box(205, 395, 150, "PersonalTrainer", ["hourlyRate"], [])
    gen(d, ins, sm, via=[(100, 360)])
    gen(d, pt, sm, via=[(280, 360)])
    lines(d, 272, 310, ["Each subclass is", "a StaffMember and", "adds its own data."], size=12, lh=15)

    # 4 polymorphism
    s = d.rect(405, 300, 100, 46, "dg-box")
    txt(d, 455, 327, "Front desk", size=13, halo=False)
    b = d.rect(590, 280, 150, 50, "dg-accent")
    txt(d, 665, 301, "Booking", size=13, weight=700, halo=False)
    txt(d, 665, 319, "frees a seat", cls="dg-muted", size=12, halo=False)
    p = d.rect(590, 360, 150, 62, "dg-accent")
    txt(d, 665, 380, "PersonalTraining", size=13, weight=700, halo=False)
    txt(d, 665, 396, "Session", size=13, weight=700, halo=False)
    txt(d, 665, 414, "frees a trainer slot", cls="dg-muted", size=12, halo=False)
    d.arrow(s, b, kind="directed", via=[(548, 323)])
    d.arrow(s, p, kind="directed", via=[(548, 391)])
    txt(d, 548, 358, "cancel()", size=12, cls="dg-muted", halo=True)
    lines(d, 405, 445, ["Same message, a different", "response from each object."], size=12, lh=15)
    d.save(OUT + "w05b-oo-ideas.svg")


# ------------------------------------------------------------------------
def notation():
    d = Diagram(760, 400, title="Use-case diagram notation with Pulse Fitness examples",
                desc="A PBMS system boundary contains the use cases Book a Class, Verify Active Membership, Join Waitlist and View Class Roster. Member is associated with Book a Class. Book a Class includes Verify Active Membership. Join Waitlist extends Book a Class at class is full. Instructor is associated with View Class Roster, and Personal Trainer is a specialization of Instructor. Numbered badges mark the seven notation elements.")
    d.system_boundary(175, 12, 575, 376, "PBMS")
    member = d.actor(70, 100, "Member")
    ins = d.actor(70, 235, "Instructor")
    pt = d.actor(70, 345, "Personal Trainer", 0.9)
    book = d.usecase(340, 100, 85, 28, "Book a Class")
    ver = d.usecase(615, 100, 95, 30, "Verify Active\nMembership")
    wait = d.usecase(340, 215, 75, 28, "Join Waitlist")
    ros = d.usecase(340, 330, 90, 28, "View Class Roster")
    assoc(d, member, book)
    assoc(d, ins, ros)
    rel(d, book, ver, "include", 478, 92)
    rel(d, wait, book, "extend", 330, 160, "end")
    gen(d, pt, ins, via=[(112, 330), (112, 235)])
    # extension condition note
    d.note(440, 150, 150, 44, "[class is full]")
    d._add('<path class="dg-dash" d="M440 172H350" style="stroke-opacity:.7"/>')
    # badges
    badge(d, 30, 62, 1)
    badge(d, 410, 128, 2)
    badge(d, 245, 22, 3)
    badge(d, 190, 118, 4)
    badge(d, 478, 72, 5)
    badge(d, 362, 160, 6)
    badge(d, 128, 285, 7)
    d.save(OUT + "w05b-uc-notation.svg")


# ------------------------------------------------------------------------
def booking():
    d = Diagram(760, 340, title="Use-case diagram: booking area of PBMS",
                desc="Member is associated with Book a Class and Cancel a Booking. Personal Trainer is associated with Schedule a Personal Training Session. Book a Class and Schedule a Personal Training Session both include Verify Active Membership. Join Waitlist extends Book a Class at the extension point class is full.")
    d.system_boundary(150, 10, 470, 320, "PBMS: booking")
    member = d.actor(60, 130, "Member")
    trainer = d.actor(700, 215, "Personal Trainer", 0.95)
    book = d.usecase(260, 70, 82, 28, "Book a Class")
    wait = d.usecase(260, 170, 75, 26, "Join Waitlist")
    cancel = d.usecase(260, 270, 82, 26, "Cancel a Booking")
    ver = d.usecase(500, 70, 95, 30, "Verify Active\nMembership")
    pts = d.usecase(500, 215, 100, 34, "Schedule a Personal\nTraining Session")
    assoc(d, member, book)
    assoc(d, member, cancel)
    assoc(d, trainer, pts)
    rel(d, book, ver, "include", 380, 62)
    rel(d, pts, ver, "include", 508, 148, "start")
    rel(d, wait, book, "extend", 272, 124, "start")
    d.note(335, 128, 140, 44, "[class is full]")
    d._add('<path class="dg-dash" d="M335 150H288" style="stroke-opacity:.7"/>')
    d.save(OUT + "w05b-uc-booking.svg")


def membership():
    d = Diagram(760, 340, title="Use-case diagram: membership area of PBMS",
                desc="Member is associated with Purchase Membership, Renew Membership, Freeze Membership and Cancel Membership. Payment Gateway, a supporting actor outside the boundary, is associated with Purchase Membership and Renew Membership. No include or extend lines are needed.")
    d.system_boundary(150, 10, 410, 320, "PBMS: membership")
    member = d.actor(60, 160, "Member")
    gw = d.actor(690, 120, "Payment Gateway")
    txt(d, 690, 188, "supporting actor", "middle", "dg-muted", 12, halo=False)
    pur = d.usecase(355, 62, 105, 26, "Purchase Membership")
    ren = d.usecase(355, 132, 100, 26, "Renew Membership")
    fre = d.usecase(355, 202, 100, 26, "Freeze Membership")
    can = d.usecase(355, 272, 100, 26, "Cancel Membership")
    for u in (pur, ren, fre, can):
        assoc(d, member, u)
    assoc(d, gw, pur)
    assoc(d, gw, ren)
    d.note(580, 232, 170, 74, "")
    lines(d, 590, 254, ["Four goals, not one", "'Manage Memberships':", "freeze keeps the plan,", "cancel ends it."], size=12, lh=15)
    d.save(OUT + "w05b-uc-membership.svg")


def equipment():
    d = Diagram(760, 330, title="Use-case diagram: equipment and reporting area of PBMS",
                desc="Equipment Coordinator is associated with Log an Equipment Issue and Update Equipment Status. Update Equipment Status extends Log an Equipment Issue at the extension point coordinator confirms severity. Studio Manager is associated with Generate Utilization Report.")
    d.system_boundary(150, 10, 470, 310, "PBMS: equipment and reporting")
    coord = d.actor(72, 125, "Equipment Coordinator", 0.95)
    mgr = d.actor(700, 235, "Studio Manager", 0.95)
    log = d.usecase(330, 70, 100, 28, "Log an Equipment Issue")
    upd = d.usecase(330, 210, 100, 28, "Update Equipment Status")
    rep = d.usecase(500, 265, 95, 26, "Generate Utilization\nReport")
    assoc(d, coord, log)
    assoc(d, coord, upd)
    assoc(d, mgr, rep)
    rel(d, upd, log, "extend", 342, 148, "start")
    d.note(405, 112, 205, 44, "[coordinator confirms severity]")
    d._add('<path class="dg-dash" d="M405 134H340" style="stroke-opacity:.7"/>')
    d.save(OUT + "w05b-uc-equipment.svg")


def desk():
    d = Diagram(760, 330, title="Use-case diagram: front desk and instructors in PBMS",
                desc="Front-Desk Associate is associated with Check In at Front Desk. Instructor is associated with View Class Roster. Personal Trainer is a specialization of Instructor, so a trainer can also view a class roster.")
    d.system_boundary(150, 10, 470, 310, "PBMS: front desk and floor")
    fda = d.actor(75, 90, "Front-Desk Associate", 0.95)
    ins = d.actor(700, 130, "Instructor", 0.95)
    pt = d.actor(700, 255, "Personal Trainer", 0.95)
    chk = d.usecase(350, 80, 100, 28, "Check In at Front Desk")
    ros = d.usecase(350, 205, 95, 28, "View Class Roster")
    assoc(d, fda, chk)
    assoc(d, ins, ros)
    gen(d, pt, ins, via=[(740, 210), (740, 150)])
    d.note(200, 255, 270, 44, "Trainer inherits every Instructor use case")
    d.save(OUT + "w05b-uc-desk.svg")


# ------------------------------------------------------------------------
def repair():
    d = Diagram(760, 400, title="A use-case diagram repaired: sequencing arrows replaced by real relationships",
                desc="Left panel, before: Book a Class includes Check In at Front Desk, includes a fragment called Click the Book button, and includes Join Waitlist, all of which mean happens next or happens sometimes rather than shared or optional behavior. Right panel, after: Book a Class includes Verify Active Membership, Join Waitlist extends Book a Class, and Check In at Front Desk is its own goal for the Front-Desk Associate.")
    d._add('<rect class="dg-fragment" x="5" y="5" width="365" height="390" rx="6"/>')
    d._add('<rect class="dg-fragment" x="390" y="5" width="365" height="390" rx="6"/>')
    txt(d, 18, 27, "Before: arrows mean 'happens next'", "start", size=13, weight=700, halo=False)
    txt(d, 403, 27, "After: arrows mean shared or optional", "start", size=13, weight=700, halo=False)
    # before
    m = d.actor(45, 100, "Member")
    book = d.usecase(210, 100, 62, 26, "Book a Class")
    chk = d.usecase(90, 245, 62, 28, "Check In at\nFront Desk", "dg-bad")
    clk = d.usecase(285, 245, 62, 28, "Click the\nBook button", "dg-bad")
    wl = d.usecase(210, 345, 56, 24, "Join Waitlist", "dg-bad")
    assoc(d, m, book)
    rel(d, book, chk, "include", 150, 168, "end")
    rel(d, book, clk, "include", 262, 168, "start")
    rel(d, book, wl, "include", 242, 290, "start", via=[(210, 205)])
    # after
    m2 = d.actor(430, 100, "Member")
    book2 = d.usecase(595, 100, 62, 26, "Book a Class")
    ver = d.usecase(660, 225, 62, 28, "Verify Active\nMembership", "dg-good")
    wl2 = d.usecase(520, 225, 56, 24, "Join Waitlist", "dg-good")
    fda = d.actor(462, 335, "Front-Desk Associate", 0.8)
    chk2 = d.usecase(595, 335, 62, 28, "Check In at\nFront Desk", "dg-good")
    assoc(d, m2, book2)
    rel(d, book2, ver, "include", 655, 170, "start")
    rel(d, wl2, book2, "extend", 538, 170, "end")
    assoc(d, fda, chk2)
    d.save(OUT + "w05b-uc-repair.svg")


if __name__ == "__main__":
    families()
    oo_ideas()
    notation()
    booking()
    membership()
    equipment()
    desk()
    repair()
    print("wrote w05b diagrams")
