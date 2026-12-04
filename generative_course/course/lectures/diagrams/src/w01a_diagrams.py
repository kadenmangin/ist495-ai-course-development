"""Generates the three Lecture 1A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w01a_diagrams.py

Each function below builds one diagram with the Diagram helper class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and writes it as an .svg file
next to the other lecture figures. The three figures are the course map (15-week
timeline), the Pulse Fitness company one-pager, and the PBMS scope diagram (what the
new system will and will not cover). The coordinates are plain pixel positions on
each diagram's canvas, so changing a number moves or resizes a shape.
"""
# Make the shared drawing toolkit importable (run the script from the repo root).
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

# Folder where the finished SVG files are written.
OUT = "course/lectures/diagrams/"


def course_map():
    # Canvas size in pixels.
    """Draw the 15-week course map: movements band, quiz/exam rows, and lab and assignment bars."""
    W, H = 760, 372
    d = Diagram(W, H, title="IST 420 course map",
                desc="A fifteen-week timeline plus finals. Top band groups the weeks into five movements: "
                     "Foundations, Plan and discover, Model, Design, and Build and deliver, with the midterm in week 9. "
                     "Below are rows for weekly quizzes, labs and assignments, each drawn as a bar from the week it is "
                     "assigned to the week it is due.")
    # x0 = left edge of the first week column (leaves room for row labels); cw = column width.
    x0, cw = 90, 40
    # 15 weeks plus one column for finals.
    ncol = 16

    def colx(c):  # c is 1-based
        """Return the left x pixel of week column `c` (1-based); every column is `cw` pixels wide."""
        return x0 + (c - 1) * cw

    # Week header across the top ("Fin" marks the finals column).
    # week numbers
    for c in range(1, ncol + 1):
        d.text(colx(c) + cw / 2, 16, str(c) if c <= 15 else "Fin", "dg-muted", size=12)
    # movement band
    # Course "movements": (first column, last column, line 1, line 2, color class).
    bands = [(1, 2, "Foundations", "", "dg-accent"), (3, 4, "Plan and", "discover", "dg-accent"),
             (5, 8, "Model", "", "dg-accent"), (9, 9, "Mid-", "term", "dg-warn"),
             (10, 13, "Design", "", "dg-accent"), (14, 15, "Build and", "deliver", "dg-accent"),
             (16, 16, "Final", "", "dg-warn")]
    for a, b, l1, l2, cls in bands:
        # Band spans its weeks, inset 1px per side so neighbors do not touch.
        x, w = colx(a) + 1, (b - a + 1) * cw - 2
        d.rect(x, 26, w, 44, cls, rx=6)
        if l2:
            d.text(x + w / 2, 44, l1, size=12)
            d.text(x + w / 2, 60, l2, size=12)
        else:
            d.text(x + w / 2, 53, l1, size=12)
    d.text(6, 52, "Phase", "dg-muted", "start")

    # grid lines
    # Vertical extent reserved for the grid area below the band.
    gy1, gy2 = 78, H - 8

    # quiz row
    qy = 100
    d.text(6, qy + 4, "Quizzes", "dg-text", "start", size=13)
    # Weeks that have a quiz (no quiz in the midterm week, week 15 or finals).
    quiz = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14]
    for w in quiz:
        # A 14px circle (corner radius 7) centered in the week column.
        d.rect(colx(w) + cw / 2 - 7, qy - 8, 14, 14, "dg-good", rx=7)
    d.text(colx(9) + cw / 2, qy + 4, "none", "dg-muted", size=11)
    d.text(colx(15) + cw / 2, qy + 4, "none", "dg-muted", size=11)
    d.text(colx(16) + cw / 2, qy + 4, "none", "dg-muted", size=11)
    # exam row
    ey = 134
    d.text(6, ey + 4, "Exams", "dg-text", "start", size=13)
    d.rect(colx(9) + 3, ey - 11, cw - 6, 22, "dg-warn", rx=5)
    d.text(colx(9) + cw / 2, ey + 4, "M", size=12)
    d.rect(colx(16) + 3, ey - 11, cw - 6, 22, "dg-warn", rx=5)
    d.text(colx(16) + cw / 2, ey + 4, "F", size=12)

    def bars(label, y, items, cls):
        """Draw one labelled row of bars. Each item is (tag, first_week, last_week, lane); lane stacks overlapping bars on separate lines."""
        d.text(6, y + 15, label, "dg-text", "start", size=12)
        for tag, s, e, lane in items:
            x = colx(s) + 2
            w = (e - s + 1) * cw - 4
            by = y + lane * 30
            d.rect(x, by, w, 24, cls, rx=5)
            d.text(x + w / 2, by + 16, tag, size=12)

    # Each lab bar: (name, week assigned, week due, lane).
    labs = [("L0", 1, 1, 0), ("L1", 5, 6, 0), ("L2", 6, 7, 1), ("L3", 7, 8, 0), ("L4", 8, 10, 1),
            ("L5", 11, 12, 0), ("L6", 12, 13, 1)]
    bars("Labs", 168, labs, "dg-box")
    # Each assignment bar: (name, week assigned, week due, lane).
    asg = [("A1", 3, 4, 0), ("A2", 4, 5, 1), ("A3", 5, 6, 0), ("A4", 6, 8, 1), ("A5", 11, 14, 0), ("A6", 13, 16, 1)]
    bars("Assignments", 258, asg, "dg-accent")
    # Key explaining the colors and shapes.
    # legend
    ly = 334
    d.rect(90, ly - 11, 14, 14, "dg-good", rx=7)
    d.text(110, ly, "quiz in that week", "dg-muted", "start", size=12)
    d.rect(214, ly - 11, 22, 14, "dg-box", rx=3)
    d.text(242, ly, "lab", "dg-muted", "start", size=12)
    d.rect(286, ly - 11, 22, 14, "dg-accent", rx=3)
    d.text(314, ly, "assignment", "dg-muted", "start", size=12)
    d.text(90, ly + 18, "Bars run from the week assigned to the week due. L0 to L6 are labs; A1 to A6 are assignments.", "dg-muted", "start", size=12)
    d.save(OUT + "w01a-course-map.svg")


def one_pager():
    """Draw the Pulse Fitness one-pager: the four studios, the three unconnected tools and the front-desk duplicate entry."""
    W, H = 760, 470
    d = Diagram(W, H, title="Pulse Fitness company one-pager",
                desc="Pulse Fitness has four studios: Riverside, Uptown, Harbor and Eastgate, with a fifth, Northside, "
                     "planned in about ten months. Three tools serve the front desk and none of them talk to each "
                     "other: ClassSpot for class booking, FitBill for membership billing, and a paper binder plus "
                     "spreadsheet for equipment. Front-desk staff re-enter member information in two systems.")
    # Banner at the top with the company summary.
    # company header
    d.rect(10, 8, 740, 60, "dg-accent", rx=8)
    d.text(380, 32, "Pulse Fitness: boutique studio chain, founded 2014", weight=700, size=15)
    d.text(380, 54, "About 9,000 active members. Group classes, personal training, open equipment access.", "dg-muted", size=13)
    # studios
    # The four open studios.
    names = ["Riverside", "Uptown", "Harbor", "Eastgate"]
    sx = 10
    studios = []
    for i, n in enumerate(names):
        h = d.rect(sx + i * 148, 84, 136, 62, "dg-box", rx=6)
        d.text(sx + i * 148 + 68, 108, n, weight=700)
        d.text(sx + i * 148 + 68, 128, "about 40 classes a week", "dg-muted", size=11)
        studios.append(h)
    ns = d.rect(sx + 4 * 148, 84, 148, 62, "dg-box", rx=6)
    # Draw a dashed outline over the Northside box to show it is only planned.
    # dashed overlay to show "planned"
    d._add(f'<rect class="dg-dash" x="{sx + 4 * 148}" y="84" width="148" height="62" rx="6"/>')
    d.text(sx + 4 * 148 + 74, 108, "Northside", weight=700)
    d.text(sx + 4 * 148 + 74, 128, "planned, about 10 months", "dg-muted", size=11)

    d.text(10, 178, "Three tools today, none connected", weight=700, size=14, anchor="start")
    # Left x of each of the three tool boxes; bw is their shared width.
    bx = [10, 269, 528]
    bw = 214
    cb = d.rect(bx[0], 192, bw, 96, "dg-bad", rx=8)
    d.text(bx[0] + bw / 2, 216, "ClassSpot", weight=700)
    d.text(bx[0] + bw / 2, 236, "Class booking", size=13)
    d.text(bx[0] + bw / 2, 256, "No real waitlist, no cross-studio view", "dg-muted", size=11)
    d.text(bx[0] + bw / 2, 274, "Small-business tier ends in 8 months", "dg-muted", size=11)
    fb = d.rect(bx[1], 192, bw, 96, "dg-box", rx=8)
    d.text(bx[1] + bw / 2, 216, "FitBill", weight=700)
    d.text(bx[1] + bw / 2, 236, "Membership billing", size=13)
    d.text(bx[1] + bw / 2, 256, "Payments-focused package", "dg-muted", size=11)
    pb = d.rect(bx[2], 192, bw, 96, "dg-warn", rx=8)
    d.text(bx[2] + bw / 2, 216, "Binder + spreadsheet", weight=700)
    d.text(bx[2] + bw / 2, 236, "Equipment condition", size=13)
    d.text(bx[2] + bw / 2, 256, "No company-wide view", "dg-muted", size=11)
    d.text(bx[2] + bw / 2, 274, "Updated now and then", "dg-muted", size=11)
    # Dashed "no link" connectors between neighboring tool boxes show they do not integrate.
    for gx in (bx[0] + bw, bx[1] + bw):
        d.line(gx + 4, 240, gx + 41, 240, "dg-dash")
        d.text(gx + 22, 232, "no link", "dg-muted", size=11)
    # Show one person typing the same member details into two separate systems.
    # front desk types the same details into two systems
    fd = d.rect(60, 330, 380, 50, "dg-accent", rx=8)
    d.text(250, 352, "Front-desk associate", weight=700)
    d.text(250, 370, "re-enters the same member details twice", "dg-muted", size=12)
    # Arrow from a free-floating point (not a box) to the tool box, so the arrow starts under the front-desk box.
    d.arrow({"cx": 117, "cy": 330, "shape": "point"}, cb, kind="directed")
    d.arrow({"cx": 376, "cy": 330, "shape": "point"}, fb, kind="directed")
    d.text(130, 312, "types in", "dg-muted", "start", size=11)
    d.text(389, 312, "types in", "dg-muted", "start", size=11)
    # Short list of what each stakeholder group wants.
    # note + facts
    d.text(10, 410, "What each part of the company wants", weight=700, size=14, anchor="start")
    facts = ["Instructors: loyal to the brand, wary of corporate software.",
             "Front desk: fast turnover, so the software must be quick to learn.",
             "Studio managers: want visibility corporate does not have today."]
    d.lines(10, 430, facts, "dg-muted", "start", 17, 13)
    d.save(OUT + "w01a-pulse-one-pager.svg")


def pbms_scope():
    """Draw the PBMS scope diagram: capabilities inside the boundary, the external payment gateway, and out-of-scope items."""
    W, H = 760, 440
    d = Diagram(W, H, title="PBMS scope and boundary",
                desc="Informal scope diagram, not UML. Inside the PBMS boundary are five capabilities: membership "
                     "management, class scheduling and booking, front-desk check-in console, equipment tracking, and "
                     "reporting. The existing payment gateway sits outside the boundary and PBMS integrates with it. "
                     "A list of out-of-scope items sits outside the boundary.")
    # The big labelled box is the system boundary: everything inside is in scope.
    d.system_boundary(10, 10, 470, 420, "PBMS (Pulse Booking & Membership System)")
    # The five in-scope capabilities: (title, short description).
    caps = [("Membership management", "sign-up, Basic/Premium/Elite, freeze, cancel, renewals"),
            ("Class scheduling and booking", "member booking, real waitlists, cross-studio view"),
            ("Front-desk check-in console", "check-in, walk-ins, training check-in"),
            ("Equipment tracking", "inventory, condition status, maintenance history"),
            ("Reporting", "fill rates, no-show rates, equipment downtime")]
    handles = []
    for i, (t, s) in enumerate(caps):
        y = 36 + i * 78
        h = d.rect(30, y, 430, 64, "dg-accent", rx=8)
        d.text(245, y + 26, t, weight=700)
        d.text(245, y + 47, s, "dg-muted", size=12)
        handles.append(h)
    pg = d.rect(540, 36, 210, 70, "dg-box", rx=8)
    d.text(645, 62, "Existing payment gateway", weight=700, size=13)
    d.text(645, 84, "external, kept as is", "dg-muted", size=12)
    # Billing (membership management) connects to the gateway that stays outside the system.
    d.arrow(handles[0], pg, kind="directed", label="billing integrates", label_dy=-8)
    d.text(540, 150, "Explicitly out of scope", "dg-text", "start", size=14, weight=700)
    out = ["Rebuilding card processing", "Public marketing website", "Loyalty or rewards program",
           "Franchise or multi-owner support", "Nutrition and wellness tracking"]
    for i, o in enumerate(out):
        d.rect(540, 164 + i * 36, 210, 28, "dg-bad", rx=6)
        d.text(645, 183 + i * 36, o, size=12)
    d.text(540, 372, "Hard constraints", "dg-text", "start", size=14, weight=700)
    # Unused draft list (the lines drawn below use the final wording).
    cs = ["Live everywhere before the sunset", "Budget ceiling for one-time cost", "No lost bookings at go-live",
          ]
    d.lines(540, 392, ["Live at all studios in 8 months", "One-time budget ceiling: $310,000", "No lost bookings at go-live"], "dg-muted", "start", 16, 12)
    d.save(OUT + "w01a-pbms-scope.svg")


# Running the file directly regenerates all three diagrams.
if __name__ == "__main__":
    course_map()
    one_pager()
    pbms_scope()
