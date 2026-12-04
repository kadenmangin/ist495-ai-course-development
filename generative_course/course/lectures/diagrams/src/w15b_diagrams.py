"""Generate the four Lecture 15B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w15b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures (the final lecture of the course) are: the seven key ideas of
social informatics, component trajectories around a project, the whole course on
one SDLC map, and one requirement (FR-03, waitlist promotion) followed through every
phase of the lifecycle. Several timelines and numbers are illustrative.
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


def tbox(d, x, y, w, h, lines, cls="dg-box", bold_first=True, sub_cls="dg-text", rx=8):
    """Box with centered lines of text; the first line is bold."""
    d.rect(x, y, w, h, cls, rx=rx)
    # Lay out the lines centered vertically, 16px apart; the first line is bold.
    n = len(lines)
    for i, s in enumerate(lines):
        c = "dg-text" if i == 0 else sub_cls
        d.text(x + w / 2, y + h / 2 + 4 + (i - (n - 1) / 2) * 16, s, c,
               weight=700 if (i == 0 and bold_first) else None, size=13 if (i == 0 and bold_first) else 12)
    return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect"}


# ------------------------------------------------------------------ 1
def seven_ideas():
    """Draw seven social-informatics ideas in a boundary (context), grouped into two columns, with a consequences strip."""
    d = Diagram(720, 420, title="The seven key ideas of social informatics",
                desc="A large rounded boundary labeled context holds two groups. The left group, use and its consequences, holds three boxes: "
                     "technology is not value-neutral, use has multiple and often paradoxical effects, and use has ethical aspects. "
                     "The right group, structure and time, holds three boxes: systems are configurable and offer optionality, "
                     "systems follow trajectories, and design, development and use co-evolve. A strip at the bottom names the three consequences "
                     "of information and communication technologies for organizations: different people interpret them differently, they enable and constrain, and they move control. "
                     "Each box carries a Pulse Fitness example.")
    # Big rounded boundary: the "context" idea contains all the others.
    d.rect(8, 8, 704, 404, "dg-boundary", rx=16)
    d.text(24, 34, "Idea 1: context. Every idea below happens inside a setting that shapes meaning.", "dg-text", anchor="start", size=13, weight=700)
    d.text(190, 66, "Use and its consequences (ideas 2 to 4)", "dg-muted", size=12)
    d.text(530, 66, "Structure and time (ideas 5 to 7)", "dg-muted", size=12)
    d.rect(24, 76, 332, 262, "dg-lane", rx=10)
    d.rect(364, 76, 332, 262, "dg-lane", rx=10)
    # Left group: ideas about use and its consequences. Each entry: (idea, Pulse example).
    L = [("2  Not value-neutral", "Pulse: waitlist order favors some members"),
         ("3  Paradoxical effects", "Pulse: a waitlist that raises no-shows"),
         ("4  Ethical aspects", "Pulse: attendance data and who may see it")]
    # Right group: ideas about structure and time.
    R = [("5  Configurable, with options", "Pulse: package + custom module + gateway"),
         ("6  Follows trajectories", "Pulse: ClassSpot ends, versions march on"),
         ("7  Co-evolves with use", "Pulse: waitlist rules rewritten after launch")]
    for i, (a, b) in enumerate(L):
        tbox(d, 40, 92 + i * 80, 300, 66, [a, b], "dg-box")
    for i, (a, b) in enumerate(R):
        tbox(d, 380, 92 + i * 80, 300, 66, [a, b], "dg-accent")
    d.rect(24, 350, 672, 50, "dg-box", rx=10)
    d.text(360, 371, "Three consequences of ICTs for organizations (the lens for ideas 2 to 4)", "dg-text", size=12, weight=700)
    d.text(360, 389, "people interpret them differently  |  they enable and constrain  |  they move control", "dg-muted", size=12)
    d.save(OUT + "w15b-seven-ideas.svg")


# ------------------------------------------------------------------ 2
def trajectories():
    """Draw a 16-month timeline with rows for project milestones, the old system, a platform's releases and a gateway interface's versions."""
    d = Diagram(720, 360, title="Component trajectories around a Pulse Fitness project",
                desc="A timeline from month zero to month sixteen with four rows. The first row shows Pulse milestones: kickoff at month one, the build or buy decision at month four, "
                     "conversion in months seven and eight, and the Northside studio opening at about month ten. The second row shows ClassSpot's small-business tier ending at month eight. "
                     "The third row shows three releases of an illustrative packaged booking platform. The fourth row shows an illustrative payment gateway interface, version two, "
                     "overlapping with version three before version two is retired at month fourteen. A note says that all rows except ClassSpot's month eight end date and the Northside opening are illustrative.")
    # Month 0 is at x0 and each month is 34px wide, so month 16 is at x = 694.
    x0, mw = 150, 34  # month 0 at x0, 34 px per month -> month 16 at 694
    def X(m):
        """Convert a month number (0 to 16) into an x pixel."""
        return x0 + m * mw
    # Month axis with a tick and a label every two months.
    # axis
    d.line(x0, 58, X(16), 58, "dg-line")
    for m in range(0, 17, 2):
        d.line(X(m), 54, X(m), 62, "dg-line")
        d.text(X(m), 46, str(m), "dg-muted", size=12)
    d.text(24, 46, "Month", "dg-muted", anchor="start", size=12)
    # The four timeline rows: (label, top y).
    rows = [("Pulse milestones", 74), ("ClassSpot small-business tier", 146), ("Booking platform releases (illustrative)", 206), ("Payment gateway interface versions (illustrative)", 266)]
    for name, y in rows:
        d.text(24, y + 12, name, "dg-text", anchor="start", size=12, weight=600)
        d.line(24, y + 58, 696, y + 58, "dg-dash")
    # Pulse milestones: (month, label).
    ms = [(1, "Kickoff"), (4, "Build or buy"), (7.5, "Conversion"), (10, "Northside")]
    for m, lab in ms:
        d._add(f'<circle class="dg-accent" cx="{X(m):.0f}" cy="102" r="7"/>')
        d.text(X(m), 126, lab, "dg-text", size=12)
    # A bar spanning month 7 to 8 marks the conversion period.
    d.rect(X(7), 96, X(8) - X(7), 12, "dg-accent", rx=3)
    d.rect(X(0), 160, X(8) - X(0), 24, "dg-box", rx=4)
    d.text((X(0) + X(8)) / 2, 177, "ClassSpot works, then is withdrawn", "dg-text", size=12)
    # Red: after month 8 there is no booking system unless the data has been migrated.
    d.rect(X(8), 160, X(16) - X(8), 24, "dg-bad", rx=4)
    d.text((X(8) + X(16)) / 2, 177, "no booking system unless migrated", "dg-text", size=12)
    # Three illustrative releases of a packaged platform: (start month, end month, label).
    for a, b, lab in [(0, 5, "release 4"), (5, 11, "release 5"), (11, 16, "release 6")]:
        d.rect(X(a) + 1, 220, X(b) - X(a) - 2, 24, "dg-box", rx=4)
        d.text((X(a) + X(b)) / 2, 237, lab, "dg-text", size=12)
    d.rect(X(0), 280, X(14) - X(0), 20, "dg-box", rx=4)
    d.text((X(0) + X(14)) / 2, 295, "version 2 supported", "dg-text", size=12)
    d.rect(X(14), 280, X(16) - X(14), 20, "dg-bad", rx=4)
    d.text((X(14) + X(16)) / 2, 295, "v2 gone", "dg-text", size=12)
    # Version 3 overlaps with version 2 for a while, giving time to migrate.
    d.rect(X(9), 304, X(16) - X(9), 20, "dg-good", rx=4)
    d.text((X(9) + X(16)) / 2, 319, "version 3 available", "dg-text", size=12)
    d.text(24, 346, "Only ClassSpot's month 8 end and the Northside opening (about month 10) come from the case packet.", "dg-muted", anchor="start", size=12)
    d.save(OUT + "w15b-trajectories.svg")


# ------------------------------------------------------------------ 3
def course_map():
    """Draw the whole course as a concept map: foundations on top, four SDLC phase columns, and social informatics underneath."""
    d = Diagram(740, 544, title="The whole course on one SDLC map",
                desc="A concept map of the course. A foundations band across the top covers systems, information systems, technology and society. "
                     "Below it are four columns for the SDLC phases. Planning holds the business case and feasibility, and methodology choice. "
                     "Analysis holds requirements and traceability, use cases, the class model, and the activity, sequence and state models. "
                     "Design holds strategy and layers, class and method design, the data layers, the human interaction layer and the physical architecture. "
                     "Implementation holds construction and testing, conversion and change management, and support and post-implementation review. "
                     "Arrows run left to right between phases and a dashed arrow runs back, showing that findings return to earlier phases. "
                     "A band across the bottom shows social informatics running through every phase.")
    d.rect(10, 10, 720, 46, "dg-accent", rx=10)
    d.text(370, 31, "Foundations: systems, information systems, technology and society, adoption", "dg-text", size=13, weight=700)
    d.text(370, 48, "Weeks 1 and 2: boundary, inputs and outputs, three views, diffusion, TOE, hype cycle", "dg-muted", size=12)
    # Each phase: (name, topics, week reference for each topic; None = no week).
    cols = [
        ("Planning", ["Context and stakeholders", "Business case, feasibility", "Methodology choice"], [None, "W2, W3", "W3, W4"]),
        ("Analysis", ["Requirements, traceability", "Use-case model", "Class model", "Activity, sequence, state"], ["W4, W5", "W5", "W6", "W7"]),
        ("Design", ["Strategy and layers", "Class and method design", "Data and access layers", "Human interaction layer", "Physical architecture"], ["W8", "W10", "W11", "W12", "W13"]),
        ("Implementation", ["Construction, testing", "Conversion, change plan", "Support, assessment"], ["W14", "W15A", "W15A"]),
    ]
    # Column width, gap, left margin and top of the four phase columns.
    cw, gap, x0, ytop = 160, 26, 11, 74
    heads = []
    for i, (name, items, wk) in enumerate(cols):
        x = x0 + i * (cw + gap)
        heads.append(tbox(d, x, ytop, cw, 34, [name], "dg-accent"))
        for j, (it, w) in enumerate(zip(items, wk)):
            y = ytop + 48 + j * 52
            lines = [it] + ([w] if w else [])
            tbox(d, x, y, cw, 44, lines, "dg-box", bold_first=False)
    for i in range(3):
        d.arrow(heads[i], heads[i + 1], kind="flow")
    # A dashed arrow runs back from right to left: findings return to earlier phases.
    # feedback
    d.arrow({"x": 0, "y": 0, "w": 0, "h": 0, "cx": 650, "cy": 410, "shape": "point"},
            {"x": 0, "y": 0, "w": 0, "h": 0, "cx": 90, "cy": 410, "shape": "point"}, kind="dependency",
            label="findings return to earlier phases", label_dy=-8)
    # explanation of verification
    d.text(370, 436, "Each artifact is checked against its neighbors: balancing across models, traceability back to requirements.", "dg-muted", size=12)
    d.rect(10, 452, 720, 52, "dg-warn", rx=10)
    d.text(370, 474, "Social informatics runs through every phase", "dg-text", size=13, weight=700)
    d.text(370, 492, "Week 2 asks who gains and loses; Week 15 names all seven ideas and the closing review", "dg-muted", size=12)
    d.text(370, 530, "Midterm review (Week 9) and final review (this lecture) cut across the columns instead of adding a phase.", "dg-muted", size=12)
    d.save(OUT + "w15b-course-map.svg")


# ------------------------------------------------------------------ 4
def thread():
    """Draw twelve boxes in a 4x3 grid that follow one requirement through the lifecycle from problem to review."""
    d = Diagram(740, 372, title="One requirement through the whole lifecycle",
                desc="Twelve boxes in three rows of four, read left to right and top to bottom, follow the Pulse Fitness requirement FR-03, "
                     "automatically promote the next waitlisted member when a spot opens. Step one is the problem, about 150 booking complaints a month. "
                     "Step two is the requirement. Step three is the Join Waitlist use case extending Book a Class. Step four is the class model. "
                     "Step five is the Booking state machine transition from Waitlisted to Confirmed. Step six is the build or buy demonstration. "
                     "Step seven is the method specification. Step eight is stored waitlist data. Step nine is the screen. Step ten is the architecture. "
                     "Step eleven is the test. Step twelve is conversion and the post-implementation review.")
    # Each step: (number and name, two text lines).
    steps = [
        ("1  Problem", "About 150 booking", "complaints a month"),
        ("2  Requirement", "FR-03: promote next", "waitlisted member"),
        ("3  Use case", "Join Waitlist extends", "Book a Class"),
        ("4  Class model", "ClassSession has many", "Bookings with status"),
        ("5  State machine", "Waitlisted to Confirmed", "on spotOpened"),
        ("6  Strategy", "Demo must show Elite", "priority waitlist"),
        ("7  Method spec", "promoteNext: pre and", "postconditions"),
        ("8  Data", "Join time and tier", "stored, read in order"),
        ("9  Screen", "Class full: join waitlist", "and show position"),
        ("10  Architecture", "Promotion runs on server,", "notice via provider"),
        ("11  Test", "Cancel in full class;", "first in line confirmed"),
        ("12  Rollout, review", "Phased by studio; watch", "no-show rate vs 12%"),
    ]
    boxes = []
    # Box width, height and horizontal gap for the 4x3 grid.
    cw, ch, gx = 160, 66, 24
    x0 = 10
    for i, (a, b, c) in enumerate(steps):
        # Four boxes per row: r = row, col = column.
        r, col = divmod(i, 4)
        x = x0 + col * (cw + gx)
        y = 14 + r * 118
        # Shaded steps all depend on the same definition of "next in line".
        cls = "dg-accent" if i in (1, 4, 5, 6, 7, 10) else "dg-box"
        boxes.append(tbox(d, x, y, cw, ch, [a, b, c], cls))
    # Eleven arrows join the twelve boxes. Within a row they are direct; at the end of a row they drop below it and run back to the start of the next row.
    for i in range(11):
        r, col = divmod(i, 4)
        if col < 3:
            d.arrow(boxes[i], boxes[i + 1], kind="flow")
        else:
            a, b = boxes[i], boxes[i + 1]
            # Waypoint height in the gap between rows, so the arrow does not cross any box.
            ymid = a["y"] + a["h"] + 26
            d.arrow(a, b, kind="flow", via=[(a["cx"], ymid), (b["cx"], ymid)])
    d.text(370, 352, "Shaded boxes all depend on one definition of next in line: Elite priority first, then time of joining.", "dg-muted", size=12)
    d.save(OUT + "w15b-requirement-thread.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    seven_ideas()
    trajectories()
    course_map()
    thread()
    print("wrote 4 diagrams")
