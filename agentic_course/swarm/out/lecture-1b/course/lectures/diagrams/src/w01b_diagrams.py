"""Generate the Week 1 Lecture B diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w01b_diagrams.py
These are block-style diagrams (the course's informal system pictures), not UML.
"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def pt(x, y):
    return {"cx": x, "cy": y, "shape": "point"}


def block_model():
    W, H = 720, 372
    d = Diagram(W, H, title="The block diagram model of a technological system",
                desc="A block diagram. A solid system boundary sits inside a dashed environment. Three arrows enter "
                     "from the left, labeled matter, energy and information. Inside the boundary three elements "
                     "interact to carry out a function written as a verb and a noun. Three arrows leave on the "
                     "right, labeled matter, energy and information. A dashed feedback arrow runs from the "
                     "information output, through the environment, back to the information input.")
    d.rect(8, 8, W - 16, H - 16, "dg-dash", rx=10)
    d.text(20, 30, "Environment: everything outside the boundary", "dg-muted", "start")
    d.rect(210, 50, 300, 250, "dg-boundary", rx=6)
    d.text(222, 68, "System boundary", "dg-muted", "start")
    d.text(360, 94, "Function: verb + noun", weight=700)
    d.text(360, 112, "elements interact to do it", "dg-muted", size=12)
    e1 = d.box(228, 134, 100, 40, "Element A", "dg-accent")
    e2 = d.box(392, 134, 100, 40, "Element B", "dg-accent")
    e3 = d.box(310, 226, 100, 40, "Element C", "dg-accent")
    d.arrow(e1, e2, kind="directed")
    d.arrow(e2, e3, kind="directed")
    d.arrow(e3, e1, kind="directed")
    rows = [(140, "Matter", "often none"), (200, "Energy", "e.g. electricity"), (260, "Information", "e.g. a setting")]
    for y, name, ex in rows:
        d.message(26, 210, y, f"{name} in", "sync")
        d.text(118, y + 16, ex, "dg-muted", size=11)
    outs = [(140, "Matter", "often none"), (200, "Energy", "e.g. motion, heat"), (260, "Information", "e.g. a display")]
    for y, name, ex in outs:
        d.message(510, 694, y, f"{name} out", "sync")
        d.text(602, y + 16, ex, "dg-muted", size=11)
    d.arrow(pt(660, 270), pt(60, 270), kind="dependency", via=[(660, 336), (60, 336)])
    d.text(360, 328, "Feedback through the environment: the output changes the next input", "dg-muted", size=12)
    d.save(OUT + "w01b-block-model.svg")


def form_function():
    W, H = 720, 420
    d = Diagram(W, H, title="One function, several forms, and one form, several functions",
                desc="Top: the function 'Record who is in the class' is connected to four possible forms: a paper "
                     "roster, a tablet with a class list, a check-in console at the front desk, and a self-service "
                     "kiosk. Each form has a short note on its properties. Bottom: one form, a tablet at the front "
                     "desk, is connected to three different functions: record attendance, show today's schedule, "
                     "and look up a member.")
    fn = d.box(220, 14, 280, 46, "Function: record who is in the class", "dg-accent")
    forms = [("Paper roster", "no power needed;", "easy to lose"),
             ("Tablet class list", "portable;", "needs Wi-Fi"),
             ("Check-in console", "fast lookup;", "fixed at the desk"),
             ("Self-service kiosk", "frees the desk;", "needs hardware")]
    for i, (name, l1, l2) in enumerate(forms):
        x = 20 + i * 178
        h = d.box(x, 110, 160, 44, name, "dg-box")
        d.arrow(fn, h, kind="plain")
        d.text(x + 80, 176, l1, "dg-muted", size=12)
        d.text(x + 80, 192, l2, "dg-muted", size=12)
    d.text(512, 44, "same function, different forms", "dg-muted", "start", size=12)
    d.line(20, 226, 700, 226, "dg-dash")
    d.text(360, 252, "And the other way round", weight=700)
    f = d.box(270, 270, 180, 40, "Form: tablet at the desk", "dg-box")
    fns = [("Record attendance", 40), ("Show today's schedule", 260), ("Look up a member", 480)]
    for name, x in fns:
        g = d.box(x, 356, 200, 40, name, "dg-accent")
        d.arrow(f, g, kind="plain")
    d.text(462, 294, "same form, different functions", "dg-muted", "start", size=12)
    d.save(OUT + "w01b-form-function.svg")


def three_views():
    W, H = 720, 340
    d = Diagram(W, H, title="Three views of an information system, applied to PBMS",
                desc="Two boxes side by side: the technological view, listing hardware, software, databases and "
                     "the payment gateway link, and the social view, listing front-desk associates, instructors, "
                     "members and studio managers with their routines and expectations. Arrows run from both to a "
                     "wider box below: the socio-technical view, where the information system emerges from the "
                     "interaction of the two.")
    t = d.rect(20, 14, 320, 170, "dg-box", rx=8)
    d.text(180, 40, "Technological view", weight=700)
    d.lines(36, 66, ["Servers, network and database", "Booking and membership software",
                     "Front-desk tablets and kiosks", "Link to the payment gateway",
                     "Question: does it work?"], "dg-text", "start", lh=24, size=13)
    s = d.rect(380, 14, 320, 170, "dg-box", rx=8)
    d.text(540, 40, "Social view", weight=700)
    d.lines(396, 66, ["Associates with fast turnover", "Instructors with personal followings",
                      "Members and their expectations", "Managers and their routines",
                      "Question: do people use it?"], "dg-text", "start", lh=24, size=13)
    st = d.rect(110, 238, 500, 80, "dg-accent", rx=8)
    d.text(360, 266, "Socio-technical view", weight=700)
    d.text(360, 288, "The information system is what emerges when the two interact:", size=13)
    d.text(360, 306, "Saturday check-in speed depends on console design and on training.", size=13)
    d.arrow(pt(180, 184), pt(180, 238), kind="directed")
    d.arrow(pt(540, 184), pt(540, 238), kind="directed")
    d.save(OUT + "w01b-three-views.svg")


def hierarchy():
    W, H = 720, 372
    d = Diagram(W, H, title="Systems inside systems: Pulse Fitness, PBMS, booking and the waitlist",
                desc="Nested boxes. The outer boundary is the Pulse Fitness organization. Inside it is PBMS, which "
                     "contains five parts: membership management, class booking, the front-desk check-in console, "
                     "equipment tracking and reporting. Class booking contains three elements: capacity check, "
                     "waitlist and notifications. Outside the Pulse boundary, in the environment, are the payment "
                     "gateway, the members' phones and browsers, and ClassSpot until its small-business tier ends.")
    d.rect(10, 10, 540, 352, "dg-boundary", rx=8)
    d.text(24, 32, "Level 1: Pulse Fitness, the organization", "dg-text", "start", weight=700, size=13)
    d.rect(28, 46, 506, 302, "dg-boundary", rx=8)
    d.text(42, 68, "Level 2: PBMS", "dg-text", "start", weight=700, size=13)
    d.rect(44, 82, 270, 252, "dg-accent", rx=8)
    d.text(58, 104, "Level 3: Class booking", "dg-text", "start", weight=700, size=13)
    d.box(64, 122, 230, 42, "Capacity check", "dg-box")
    d.box(64, 176, 230, 42, "Waitlist (level 4)", "dg-warn")
    d.box(64, 230, 230, 42, "Notifications", "dg-box")
    d.text(179, 304, "A part can be a system of its own", "dg-muted", size=12)
    d.text(179, 320, "when you look closer.", "dg-muted", size=12)
    for i, name in enumerate(["Membership management", "Front-desk check-in", "Equipment tracking", "Reporting"]):
        d.box(334, 92 + i * 62, 186, 46, name, "dg-box")
    d.text(630, 32, "Environment", "dg-muted", size=12)
    d.box(560, 92, 150, 46, "Payment gateway", "dg-box")
    d.box(560, 154, 150, 46, "Members' phones", "dg-box")
    d.box(560, 216, 150, 62, "ClassSpot", "dg-box", sub="until the tier ends")
    d.line(534, 115, 560, 115, "dg-line")
    d.line(534, 177, 560, 177, "dg-line")
    d.line(534, 247, 560, 247, "dg-line")
    d.save(OUT + "w01b-system-hierarchy.svg")


if __name__ == "__main__":
    block_model()
    form_function()
    three_views()
    hierarchy()
    print("wrote 4 diagrams")
