"""Generator for the Week 1 Lecture A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w01a_diagrams.py

Draws three static figures with the site's dg-* classes:
  w01a-course-map.svg        the semester as the four SDLC phases, with the Pulse artifact of each
  w01a-pulse-one-pager.svg   the Pulse Fitness company at a glance
  w01a-three-tools.svg       the as-is tool map and the deadline strip
All Pulse numbers come from course/assignments/CASE-pulse-fitness.md."""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def fits(s, size, width, label=""):
    """Rough guard (no font metrics in plain Python): average glyph is about 0.52 em wide."""
    est = len(s) * size * 0.52
    assert est <= width, f"text may overflow ({est:.0f} > {width}): {label or s!r}"


def panel(d, x, y, w, h, head, lines, cls="dg-box", head_size=13, size=12, lh=16, muted_from=None):
    """A box with a bold heading and lines of text, all checked to stay inside the box."""
    d.rect(x, y, w, h, cls)
    fits(head, head_size, w - 16, head)
    d.text(x + 10, y + 21, head, "dg-text", "start", size=head_size, weight=700)
    for i, s in enumerate(lines):
        fits(s, size, w - 16, s)
        c = "dg-muted" if (muted_from is not None and i >= muted_from) else "dg-text"
        d.text(x + 10, y + 42 + i * lh, s, c, "start", size=size)


# ------------------------------------------------------------------ 1. course map
def course_map():
    d = Diagram(720, 452, title="The IST 420 course map: the semester as the four SDLC phases",
                desc="A strip of numbered weeks, one through fifteen plus the final, grouped into five stages. "
                     "Foundations covers weeks one and two. Planning is week three. Analysis covers weeks four to seven. "
                     "Design covers weeks eight to thirteen, with the midterm exam in week nine. Implementation covers "
                     "weeks fourteen and fifteen. The final exam follows. Under each stage a box names what is taught and "
                     "the Pulse Fitness artifact produced. A banner at the bottom lists what happens in every week.")
    x0, cw, y0, ch = 12, 42, 40, 34
    labels = [str(i) for i in range(1, 16)] + ["F"]
    # phase of each cell: 0 foundations, 1 planning, 2 analysis, 3 design, 4 implementation, 5 final
    phase = [0, 0, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 5]
    cls_by_phase = {0: "dg-box", 1: "dg-warn", 2: "dg-accent", 3: "dg-good", 4: "dg-box", 5: "dg-box"}
    for i, lab in enumerate(labels):
        d.rect(x0 + i * cw, y0, cw, ch, cls_by_phase[phase[i]], rx=3)
        d.text(x0 + i * cw + cw / 2, y0 + 22, lab, "dg-text", size=13, weight=600)
    d.text(x0 + 8 * cw + cw / 2, y0 - 8, "Midterm", "dg-muted", size=11)
    d.text(x0 + 15 * cw + cw / 2 - 4, y0 - 8, "Final exam", "dg-muted", size=11)
    d.text(x0, y0 - 22, "Week", "dg-muted", "start", size=12)

    # brackets under the strip, one per stage, then a leader line to the stage box
    stages = [
        ("Foundations", 0, 1, "Weeks 1 to 2",
         ["Systems,", "technology,", "society, adoption"],
         ["Pulse artifact:", "case summary;", "Lab 00 setup"], "dg-box"),
        ("Planning", 2, 2, "Week 3",
         ["The SDLC,", "feasibility,", "business case"],
         ["Pulse artifact:", "feasibility", "analysis and", "project charter"], "dg-warn"),
        ("Analysis", 3, 6, "Weeks 4 to 7",
         ["Requirements,", "use cases,", "classes, behavior"],
         ["Pulse artifacts:", "requirements plan,", "use-case model,", "class diagram,", "behavioral models"], "dg-accent"),
        ("Design", 7, 12, "Weeks 8 to 13",
         ["Layers, patterns,", "data, interface,", "architecture"],
         ["Pulse artifacts:", "method specs,", "data design,", "wireframes,", "architecture"], "dg-good"),
        ("Implementation", 13, 14, "Weeks 14 to 15",
         ["Construction,", "testing,", "installation,", "and change"],
         ["Pulse artifacts:", "test plan,", "conversion and", "change plan"], "dg-box"),
    ]
    bw, gap, by, bh = 132, 12, 134, 214
    for k, (name, a, b, weeks, teach, art, cls) in enumerate(stages):
        left = x0 + a * cw + 3
        right = x0 + (b + 1) * cw - 3
        yb = y0 + ch + 10
        d.line(left, yb, right, yb, "dg-line")
        d.line(left, yb - 4, left, yb + 4, "dg-line")
        d.line(right, yb - 4, right, yb + 4, "dg-line")
        bx = 6 + k * (bw + gap)
        d.line((left + right) / 2, yb, bx + bw / 2, by, "dg-dash")
        d.rect(bx, by, bw, bh, cls)
        fits(name, 14, bw - 16, name)
        d.text(bx + 10, by + 21, name, "dg-text", "start", size=14, weight=700)
        d.text(bx + 10, by + 38, weeks, "dg-muted", "start", size=12)
        y = by + 62
        for s in teach:
            fits(s, 12, bw - 16, s)
            d.text(bx + 10, y, s, "dg-text", "start", size=12)
            y += 16
        y += 8
        for i, s in enumerate(art):
            fits(s, 12, bw - 16, s)
            d.text(bx + 10, y, s, "dg-muted" if i == 0 else "dg-text", "start", size=12)
            y += 16
    d.rect(6, 362, 708, 76, "dg-box")
    d.text(360, 386, "Every week", "dg-text", size=13, weight=700)
    d.text(360, 406, "Lecture A and Lecture B (page, video, check yourself, 30-minute team activity)", "dg-text", size=12)
    d.text(360, 424, "A discussion prompt, a quiz in most weeks, and one lab or assignment window or two", "dg-text", size=12)
    d.save(OUT + "w01a-course-map.svg")


# ------------------------------------------------------------------ 2. company one-pager
def one_pager():
    d = Diagram(720, 458, title="Pulse Fitness company one-pager",
                desc="One page of facts about Pulse Fitness. A banner says it is a boutique fitness chain founded in 2014 "
                     "with about 9,000 active members. Four studio boxes (Riverside, Uptown, Harbor, Eastgate) each show "
                     "about 2,000 to 2,600 members and about 40 classes a week at an average capacity of 20. A dashed fifth "
                     "box shows Northside, planned to open in about ten months. Three panels list what members buy, who works "
                     "at Pulse, and the membership tiers. A footer lists the three tools in use today.")
    d.rect(6, 6, 708, 52, "dg-accent")
    d.text(360, 29, "Pulse Fitness: a boutique fitness chain, founded 2014", "dg-text", size=15, weight=700)
    d.text(360, 48, "About 9,000 active members across four studios in a mid-size metro area", "dg-text", size=13)
    bw, gap = 132, 12
    names = ["Riverside", "Uptown", "Harbor", "Eastgate"]
    for k, n in enumerate(names):
        panel(d, 6 + k * (bw + gap), 72, bw, 118, n,
              ["about 2,000 to", "2,600 members", "about 40 classes", "a week, capacity", "about 20"], "dg-box", muted_from=None)
    k = 4
    x = 6 + k * (bw + gap)
    d.rect(x, 72, bw, 118, "dg-dash")
    d.text(x + 10, 93, "Northside", "dg-text", "start", size=13, weight=700)
    d.text(x + 10, 114, "Fifth studio,", "dg-muted", "start", size=12)
    d.text(x + 10, 130, "planned to open", "dg-muted", "start", size=12)
    d.text(x + 10, 146, "in about 10 months", "dg-muted", "start", size=12)
    pw, pg = 228, 12
    panel(d, 6, 204, pw, 170, "What members buy",
          ["Group classes: yoga,", "cycling, HIIT, strength,", "Pilates", "Personal training", "Open equipment access"], "dg-box")
    panel(d, 6 + pw + pg, 204, pw, 170, "Who works at Pulse",
          ["About 20 front-desk staff", "About 35 instructors", "About 12 personal trainers",
           "4 equipment coordinators and", "4 studio managers", "Corporate: the owner, who is", "also general manager, 2 ops", "staff and 1 bookkeeper"], "dg-box", size=12, lh=15)
    panel(d, 6 + 2 * (pw + pg), 204, pw, 170, "Membership tiers (illustrative)",
          ["Basic: off-peak", "Premium: any class,", "small training discount", "Elite: any class, priority", "waitlist, larger discount"], "dg-box")
    d.rect(6, 386, 708, 66, "dg-warn")
    d.text(360, 407, "Today's tools: three, and none talk to each other", "dg-text", size=14, weight=700)
    d.text(124, 427, "ClassSpot: class booking", "dg-text", size=12)
    d.text(360, 427, "FitBill: membership billing", "dg-text", size=12)
    d.text(596, 427, "Binder and spreadsheet: equipment", "dg-text", size=12)
    d.text(360, 444, "All figures come from the Pulse Fitness case packet, version 1.0", "dg-muted", size=12)
    d.save(OUT + "w01a-pulse-one-pager.svg")


# ------------------------------------------------------------------ 3. as-is tools and deadline
def three_tools():
    d = Diagram(720, 440, title="Pulse Fitness today: three disconnected tools and an eight-month deadline",
                desc="Three tool boxes sit side by side with dashed gaps marked no link between them: ClassSpot for booking, "
                     "FitBill for membership billing, and a paper binder plus spreadsheet for equipment. A front-desk associate "
                     "box below sends arrows to ClassSpot and FitBill labeled retypes the same member. A red result box lists "
                     "the effects: double bookings, overfilled classes, about 150 or more complaints a month and about 12 percent "
                     "no-shows. A strip at the bottom shows month 1 project kickoff, month 8 when ClassSpot ends its "
                     "small-business tier, and about month 10 when the Northside studio opens.")
    tw, tg, ty, th = 200, 50, 8, 116
    xs = [10, 10 + tw + tg, 10 + 2 * (tw + tg)]
    cs = panel(d, xs[0], ty, tw, th, "ClassSpot", ["Class booking", "Consumer-grade app", "No real waitlist", "No cross-studio view"], "dg-box")
    panel(d, xs[1], ty, tw, th, "FitBill", ["Membership billing", "Payments-focused", "package"], "dg-box")
    panel(d, xs[2], ty, tw, th, "Paper binder + spreadsheet", ["Equipment condition", "Binder per studio, sheet", "updated occasionally"], "dg-box")
    for i in (0, 1):
        gx1 = xs[i] + tw
        gx2 = xs[i + 1]
        d.line(gx1, ty + th / 2, gx2, ty + th / 2, "dg-dash")
        d.text((gx1 + gx2) / 2, ty + th / 2 - 6, "no link", "dg-muted", size=11)
    a = d.box(235, 168, 250, 46, "Front-desk associate", "dg-accent")
    c1 = {"cx": xs[0] + tw / 2, "cy": ty + th, "shape": "point"}
    c2 = {"cx": xs[1] + tw / 2, "cy": ty + th, "shape": "point"}
    d.arrow(a, c1, "flow", via=[(110, 191)])
    d.arrow(a, c2, "flow")
    d.text(118, 150, "retypes the", "dg-muted", "start", size=11)
    d.text(118, 163, "same member", "dg-muted", "start", size=11)
    d.text(368, 152, "retypes the same member", "dg-muted", "start", size=11)
    d.rect(10, 234, 700, 92, "dg-bad")
    d.text(360, 257, "What that costs Pulse today", "dg-text", size=14, weight=700)
    d.text(360, 278, "Members double-book and popular classes silently overfill", "dg-text", size=12)
    d.text(360, 296, "About 150 or more booking complaints a month; no-show rate about 12 percent", "dg-text", size=12)
    d.text(360, 314, "Corporate cannot see what equipment is broken, under warranty or due for replacement", "dg-text", size=12)
    # deadline strip
    ly = 392
    xa, xb, xc = 40, 520, 657
    d.line(xa, ly, 690, ly, "dg-line")
    for x in (xa, xb, xc):
        d.line(x, ly - 7, x, ly + 7, "dg-line")
    d.rect(xa, ly - 3, xb - xa, 6, "dg-accent", rx=2)
    d.text(xa, ly - 16, "Month 1: project kickoff", "dg-text", "start", size=12)
    d.text(xb, ly - 16, "Month 8: ClassSpot tier ends", "dg-text", "middle", size=12, weight=700)
    d.text(xc + 30, ly + 28, "About month 10: Northside opens", "dg-muted", "end", size=12)
    d.text(xa, ly + 28, "Booking must be live at all four studios inside this bar", "dg-muted", "start", size=12)
    d.text(360, 350, "The deadline does not move", "dg-text", size=13, weight=700)
    d.save(OUT + "w01a-three-tools.svg")


if __name__ == "__main__":
    course_map()
    one_pager()
    three_tools()
    print("diagrams written")
