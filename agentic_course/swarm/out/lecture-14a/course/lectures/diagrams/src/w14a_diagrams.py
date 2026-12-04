"""Generate the Lecture 14A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w14a_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def fit(s, width, size=12):
    if len(s) * size * 0.56 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def center_lines(d, cx, cy, lines, size=12, cls="dg-text", weights=None, lh=16):
    n = len(lines)
    top = cy - (n - 1) * lh / 2 + 4
    for i, ln in enumerate(lines):
        w = (weights or [None] * n)[i]
        d.text(cx, top + i * lh, ln, cls, "middle", size=size, weight=w)


# ------------------------------------------------------------ test pyramid ---
def test_pyramid():
    d = Diagram(760, 372, title="The test pyramid with the four levels of testing",
                desc="A pyramid of four stacked bands. The widest band at the bottom is unit testing, then integration testing, "
                     "then system testing, and the narrowest band at the top is acceptance testing. Beside each band is the list "
                     "of test types at that level: unit has black-box and white-box; integration has user interface, use case, "
                     "interaction and system interface; system has requirements, usability, security, performance and documentation; "
                     "acceptance has alpha and beta. A note says wider bands mean more tests that are cheaper and run more often, "
                     "and narrower bands mean fewer tests that are slower, cost more and sit closer to real use.")
    cx, ytop, ybot = 225, 24, 304
    half_top, half_bot = 34, 215
    names = ["Acceptance", "System", "Integration", "Unit"]
    right = [["Alpha and beta:", "users decide whether to accept"],
             ["Requirements, usability, security,", "performance, documentation"],
             ["User interface, use case,", "interaction, system interface"],
             ["Black-box and white-box on", "one class or method"]]
    cls = ["dg-accent", "dg-box", "dg-box", "dg-box"]
    h = (ybot - ytop) / 4

    def hw(y):
        return half_top + (y - ytop) * (half_bot - half_top) / (ybot - ytop)

    for i in range(4):
        y0, y1 = ytop + i * h, ytop + (i + 1) * h
        p = (f"M{cx - hw(y0):.1f} {y0:.1f}L{cx + hw(y0):.1f} {y0:.1f}"
             f"L{cx + hw(y1):.1f} {y1:.1f}L{cx - hw(y1):.1f} {y1:.1f}Z")
        d._add(f'<path class="{cls[i]}" d="{p}"/>')
        ymid = (y0 + y1) / 2
        d.text(cx, ymid + 5, names[i], "dg-text", "middle", size=14, weight=700)
        xe = cx + hw(ymid)
        d.line(xe + 4, ymid, 468, ymid, "dg-dash")
        for k, ln in enumerate(right[i]):
            fit(ln, 285)
            d.text(472, ymid - 5 + k * 16, ln, "dg-text", "start", size=12)
    d.text(cx, ybot + 28, "Wider: more tests, cheaper, run more often", "dg-muted", "middle", size=12)
    d.text(cx, ybot + 46, "Narrower: fewer tests, slower, costlier, closer to real use", "dg-muted", "middle", size=12)
    d.text(472, ytop - 8, "Test types at each level", "dg-muted", "start", size=12, weight=600)
    d.save(OUT + "w14a-test-pyramid.svg")


# ----------------------------------------------------- documentation map ---
def documentation_map():
    d = Diagram(740, 312, title="Types of documentation for a system",
                desc="A tree. Documentation splits into system documentation, for programmers and analysts, and user documentation, "
                     "for the people who operate the system. System documentation is largely a by-product of analysis and design and "
                     "includes the class diagram and state machines, use-case descriptions, the deployment diagram, the data dictionary, "
                     "method specifications and the test plan. User documentation has three kinds: reference documents, which help a "
                     "user perform one function; procedures documents, which describe how to perform a business task; and tutorials, "
                     "which teach the major parts of the system.")
    sysp = d.box(10, 12, 350, 46, "System documentation", "dg-accent", sub="Readers: programmers and analysts")
    usrp = d.box(390, 12, 340, 46, "User documentation", "dg-accent", sub="Readers: staff, instructors and members")
    d.rect(10, 78, 350, 222, "dg-box", rx=6)
    d.text(24, 100, "Examples for PBMS", "dg-text", "start", size=13, weight=700)
    items = ["Class diagram and state machines", "Use-case descriptions", "Deployment diagram",
             "Data dictionary and database schema", "Method specifications and contracts",
             "Test plan and test results", "Build, install and recovery notes"]
    for i, it in enumerate(items):
        fit(it, 320)
        d.text(24, 126 + i * 24, it, "dg-text", "start", size=12)
    kids = [("Reference", "Look up one function: what does Freeze do?"),
            ("Procedures", "Do a task: handle a walk-in at the desk"),
            ("Tutorials", "Learn a major part: an instructor's first login")]
    for i, (t, s) in enumerate(kids):
        y = 78 + i * 76
        d.rect(390, y, 340, 66, "dg-box", rx=6)
        d.text(560, y + 26, t, "dg-text", "middle", size=13, weight=700)
        fit(s, 320)
        d.text(560, y + 48, s, "dg-muted", "middle", size=12)
    d.save(OUT + "w14a-documentation-map.svg")


# -------------------------------------------- Booking state and event grid ---
def booking_grid():
    d = Diagram(760, 392, title="Booking state and event pairs: 7 with a transition, 28 without",
                desc="A grid of the seven Booking states (rows) against the five events (columns): capacityChecked, spotOpened, "
                     "memberCancels, checkIn and classEnds. That is 35 pairs. Seven pairs have a transition and are shaded: "
                     "Requested on capacityChecked goes to Confirmed when seats are available or Waitlisted when the class is full; "
                     "Waitlisted on spotOpened goes to Confirmed; Waitlisted on memberCancels goes to Cancelled; Confirmed on "
                     "memberCancels goes to Cancelled before class start; Confirmed on checkIn goes to CheckedIn on class day before "
                     "class end; Confirmed on classEnds goes to NoShow if never checked in; CheckedIn on classEnds goes to Completed. "
                     "The other 28 pairs have no transition, so a correct system rejects the event and leaves the state unchanged.")
    events = ["capacityChecked", "spotOpened", "memberCancels", "checkIn", "classEnds"]
    states = ["Requested", "Waitlisted", "Confirmed", "CheckedIn", "Completed", "Cancelled", "NoShow"]
    cells = {
        ("Requested", "capacityChecked"): ["Confirmed [seats]", "Waitlisted [full]"],
        ("Waitlisted", "spotOpened"): ["Confirmed"],
        ("Waitlisted", "memberCancels"): ["Cancelled"],
        ("Confirmed", "memberCancels"): ["Cancelled", "[before start]"],
        ("Confirmed", "checkIn"): ["CheckedIn", "[day, before end]"],
        ("Confirmed", "classEnds"): ["NoShow", "[not checked in]"],
        ("CheckedIn", "classEnds"): ["Completed"],
    }
    x0, lw, cw, ch = 8, 100, 124, 38
    y0 = 52
    d.text(x0 + lw / 2, 36, "State", "dg-muted", "middle", size=12, weight=600)
    for j, e in enumerate(events):
        x = x0 + lw + 4 + j * (cw + 2)
        d.rect(x, 12, cw, 34, "dg-box", rx=4)
        d.text(x + cw / 2, 34, e, "dg-mono", "middle", size=12)
    n_with = 0
    for i, s in enumerate(states):
        y = y0 + i * (ch + 2)
        d.text(x0 + lw - 4, y + ch / 2 + 5, s, "dg-text", "end", size=13, weight=700)
        for j, e in enumerate(events):
            x = x0 + lw + 4 + j * (cw + 2)
            c = cells.get((s, e))
            if c:
                n_with += 1
                d.rect(x, y, cw, ch, "dg-good", rx=4)
                for k in c:
                    fit(k, cw - 6, 11)
                center_lines(d, x + cw / 2, y + ch / 2, c, size=11, lh=14)
            else:
                d.rect(x, y, cw, ch, "dg-box", rx=4)
                d.text(x + cw / 2, y + ch / 2 + 5, "reject", "dg-muted", "middle", size=11)
    assert n_with == 7
    yl = y0 + 7 * (ch + 2) + 18
    d.text(x0, yl, "Shaded: a transition exists (7 pairs, 8 transitions; capacityChecked from Requested has two guarded outcomes).",
           "dg-muted", "start", size=11)
    d.text(x0, yl + 18, "Blank: no transition (28 pairs). The system must reject the event, keep the state and report an error.",
           "dg-muted", "start", size=11)
    d.save(OUT + "w14a-booking-test-grid.svg")


if __name__ == "__main__":
    test_pyramid()
    documentation_map()
    booking_grid()
