"""Generate the Lecture 15B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w15b_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def card(d, x, y, w, h, title, lines, cls="dg-box", tsize=None):
    """Rounded box with a bold title line and muted detail lines, all centred."""
    d.rect(x, y, w, h, cls, rx=9)
    d.text(x + w / 2, y + 22, title, weight=700, size=tsize)
    for i, s in enumerate(lines):
        d.text(x + w / 2, y + 42 + i * 17, s, "dg-muted", size=12)
    return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect"}


# ---------------------------------------------------------------- diagram 1
def seven_ideas():
    d = Diagram(720, 410, title="The seven social informatics ideas as one picture",
                desc="A large boundary labelled idea one, context, surrounds two groups. The left group, what use produces, holds idea two, "
                     "design is not value neutral, idea three, multiple and paradoxical effects, and idea four, ethical aspects. "
                     "The right group, the system through time, holds idea five, configurability, idea six, trajectories, and idea seven, co-evolution. "
                     "Each idea carries the question an analyst asks about Pulse Fitness.")
    d.rect(10, 10, 700, 390, "dg-boundary", rx=10)
    d.text(360, 36, "1  Context: where and by whom will it be used?", weight=700)
    d.rect(26, 52, 326, 308, "dg-box", rx=10)
    d.rect(368, 52, 326, 308, "dg-box", rx=10)
    d.text(189, 76, "What use produces", "dg-muted")
    d.text(531, 76, "The system through time", "dg-muted")
    left = [("2  Not value-neutral", ["Who benefits, who pays,", "who decided?"]),
            ("3  Paradoxical effects", ["What will a reasonable person", "do in response to this rule?"]),
            ("4  Ethical aspects", ["Do we need this data,", "and who sees it?"])]
    right = [("5  Configurable", ["What did we choose and configure,", "and who owns each setting?"]),
             ("6  Trajectories", ["Where is each component heading,", "and what did we already lock in?"]),
             ("7  Co-evolution", ["How will we hear what", "daily use teaches us?"])]
    for i, (t, ls) in enumerate(left):
        card(d, 42, 88 + i * 90, 294, 78, t, ls)
    for i, (t, ls) in enumerate(right):
        card(d, 384, 88 + i * 90, 294, 78, t, ls, cls="dg-accent")
    d.text(360, 383, "Findings from studies of real organizations, used as questions rather than laws.", "dg-muted", size=12)
    d.save(OUT + "w15b-seven-ideas.svg")


# ---------------------------------------------------------------- diagram 2
def trajectories():
    d = Diagram(740, 400, title="Pulse Fitness among component trajectories",
                desc="A timeline from month zero to month sixteen with four rows. The first row shows Pulse milestones from the case packet: "
                     "the build or buy decision at month four, conversion in months seven and eight, and the Northside opening at about month ten. "
                     "The second row shows the ClassSpot small-business tier working until month eight and withdrawn after. "
                     "The third row shows three illustrative booking platform releases, with the Northside opening landing inside release five. "
                     "The fourth row shows an illustrative payment gateway interface: version two supported until month fourteen then retired, "
                     "and version three available from month nine, so months nine to fourteen are an overlap window.")
    x0, x1 = 190, 710
    per = (x1 - x0) / 16.0

    def X(m):
        return x0 + m * per

    # month grid
    for m in range(0, 17, 2):
        d.line(X(m), 40, X(m), 318, "dg-dash")
        d.text(X(m), 336, str(m), "dg-muted", size=12)
    d.text(x0 - 12, 336, "Month", "dg-muted", anchor="end", size=12)
    rows = [(66, "Pulse milestones", "(case packet)"), (140, "ClassSpot tier", "(case packet)"),
            (212, "Booking platform", "(illustrative)"), (282, "Payment gateway", "(illustrative)")]
    for y, a, b in rows:
        d.text(14, y + 4, a, anchor="start", weight=700)
        d.text(14, y + 21, b, "dg-muted", anchor="start", size=12)
    # row 1: milestones
    y = 66
    d._add(f'<rect class="dg-accent" x="{X(4) - 7:.0f}" y="{y - 7}" width="14" height="14" transform="rotate(45 {X(4):.0f} {y})"/>')
    d.text(X(4), y + 30, "build or buy", size=12)
    d.rect(X(7), y - 9, X(8) - X(7), 18, "dg-accent", rx=4)
    d.text(X(7.5), y + 30, "conversion", size=12)
    d._add(f'<rect class="dg-accent" x="{X(10) - 7:.0f}" y="{y - 7}" width="14" height="14" transform="rotate(45 {X(10):.0f} {y})"/>')
    d.text(X(10), y + 30, "Northside opens", size=12)
    # Northside marker line
    d.line(X(10), 104, X(10), 300, "dg-dash")
    # row 2: ClassSpot
    d.rect(x0, 126, X(8) - x0, 30, "dg-good", rx=5)
    d.text((x0 + X(8)) / 2, 146, "ClassSpot works", size=13)
    d.rect(X(8), 126, x1 - X(8), 30, "dg-bad", rx=5)
    d.text((X(8) + x1) / 2, 146, "tier withdrawn", size=13)
    # row 3: platform releases
    for a, b, lab in ((0, 6, "release 4"), (6, 13, "release 5"), (13, 16, "release 6")):
        d.rect(X(a) + 1, 197, X(b) - X(a) - 2, 30, "dg-box", rx=5)
        d.text((X(a) + X(b)) / 2, 217, lab, size=13)
    d.text(X(10) + 6, 240, "Northside lands inside release 5", anchor="start", size=12)
    # row 4: gateway
    d.rect(x0, 264, X(14) - x0, 26, "dg-warn", rx=5)
    d.text((x0 + X(14)) / 2, 282, "version 2 supported", size=13)
    d.rect(X(14), 264, X(15) - X(14), 26, "dg-bad", rx=5)
    d.text(X(15) + 6, 282, "retired", anchor="start", size=12)
    d.rect(X(9), 294, x1 - X(9), 22, "dg-good", rx=5)
    d.text((X(9) + x1) / 2, 310, "version 3 available", size=12)
    # overlap bracket
    d.line(X(9), 260, X(14), 260, "dg-line")
    d.line(X(9), 256, X(9), 264, "dg-line")
    d.line(X(14), 256, X(14), 264, "dg-line")
    d.text((X(9) + X(14)) / 2, 254, "overlap window: both versions work", size=12)
    d.text(14, 372, "Only the build or buy month, the conversion months, the ClassSpot end and the Northside opening come from the case packet.", "dg-muted", anchor="start", size=12)
    d.text(14, 390, "A component's trajectory runs on another party's calendar and can become your project.", "dg-muted", anchor="start", size=12)
    d.save(OUT + "w15b-trajectories.svg")


# ---------------------------------------------------------------- diagram 3
def course_map():
    d = Diagram(760, 470, title="The whole course on one map",
                desc="The system development life cycle drawn as four phase boxes from left to right: planning, analysis, design and implementation, "
                     "with foundations in weeks one and two underneath all of them. Each box lists what the phase produces and how it is checked. "
                     "A dashed arrow runs right to left under the boxes, showing that findings travel back to earlier phases. "
                     "Three threads cross every phase: traceability, trade-offs written down, and the social informatics pass. "
                     "A change enters at the earliest artifact it touches.")
    d.rect(20, 14, 720, 40, "dg-box", rx=8)
    d.text(380, 39, "Foundations: systems, technology, society and adoption", weight=700)
    phases = [("Planning", ["a decision to proceed"], ["three feasibility lenses", "payback", "an honest do-nothing", "option"], "dg-box"),
              ("Analysis", ["requirements", "use cases", "class model", "behavioral models"], ["traceability", "balancing of models"], "dg-box"),
              ("Design", ["strategy, layers", "method specifications", "data and screens", "architecture"], ["fidelity to analysis", "coupling and cohesion", "instability", "NFR trace"], "dg-box"),
              ("Implementation", ["build and test", "delivery", "conversion", "operation and review"], ["four levels of testing", "change management", "post-implementation", "review"], "dg-box")]
    xs = [20, 205, 390, 575]
    handles = []
    for (name, prod, chk, cls), x in zip(phases, xs):
        d.rect(x, 74, 165, 214, cls, rx=9)
        d.text(x + 82, 98, name, weight=700, size=14)
        d.text(x + 10, 122, "Produces", "dg-muted", anchor="start", size=12)
        for i, s in enumerate(prod):
            d.text(x + 10, 140 + i * 15, s, anchor="start", size=12)
        d.text(x + 10, 214, "Checked by", "dg-muted", anchor="start", size=12)
        for i, s in enumerate(chk):
            d.text(x + 10, 231 + i * 15, s, anchor="start", size=12)
        handles.append({"x": x, "y": 74, "w": 165, "h": 214, "cx": x + 82.5, "cy": 181, "shape": "rect"})
    for a, b in zip(handles, handles[1:]):
        d.arrow(a, b, kind="directed")
    d._add('<defs><marker id="m-back" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="11" markerHeight="11" orient="auto"><path class="dg-head" d="M1 1L11 6L1 11"/></marker></defs>')
    d._add('<path class="dg-dash" d="M700 308H60" marker-end="url(#m-back)"/>')
    d.text(380, 330, "findings travel back to earlier phases", "dg-muted", size=12)
    threads = [("Thread 1", "Traceability: follow a requirement to its test"),
               ("Thread 2", "Trade-offs written down, with an owner"),
               ("Thread 3", "Social context: the seven-idea pass")]
    for i, (a, b) in enumerate(threads):
        y = 346 + i * 36
        d.rect(20, y, 720, 30, "dg-accent" if i == 2 else "dg-box", rx=6)
        d.text(34, y + 20, a, anchor="start", weight=700)
        d.text(120, y + 20, b, anchor="start")
    d.text(380, 462, "A change enters at the earliest artifact it touches and ripples forward.", "dg-muted", size=12)
    d.save(OUT + "w15b-course-map.svg")


# ---------------------------------------------------------------- diagram 4
def fr03_chain():
    d = Diagram(760, 440, title="One requirement through twelve artifacts: FR-03",
                desc="Twelve boxes in three rows of four, numbered one to twelve, trace the Pulse Fitness requirement FR-03, automatic promotion from the waitlist. "
                     "Row one: the problem, the requirement, the use case Join Waitlist extending Book a Class, and the class model. "
                     "Row two: the state machine, the strategy and scripted demonstration, the promoteNext method specification, and the data design. "
                     "Row three: the screen, the architecture, the test, and rollout with review. "
                     "A banner states that every box depends on one definition of next in line.")
    items = [("1  Problem", "about 150 booking", "complaints a month"),
             ("2  Requirement", "FR-03: promote the", "next waitlisted member"),
             ("3  Use case", "Join Waitlist extends", "Book a Class"),
             ("4  Class model", "ClassSession holds", "Bookings with a status"),
             ("5  State machine", "Waitlisted to Confirmed", "on spotOpened"),
             ("6  Strategy", "scripted demo of the", "Elite priority waitlist"),
             ("7  Method spec", "promoteNext: pre- and", "postcondition"),
             ("8  Data", "tier and join time", "stored, order computed"),
             ("9  Screen", "class full: join list,", "show position"),
             ("10  Architecture", "promotion on the server,", "notices via a provider"),
             ("11  Test", "cancel in a full class:", "first in line confirmed"),
             ("12  Rollout and review", "phased by studio,", "no-shows against 12%")]
    xs = [20, 205, 390, 575]
    ys = [16, 126, 236]
    hs = []
    for i, (t, a, b) in enumerate(items):
        r, c = divmod(i, 4)
        cls = "dg-accent" if i == 1 else "dg-box"
        d.rect(xs[c], ys[r], 165, 80, cls, rx=9)
        d.text(xs[c] + 82, ys[r] + 24, t, weight=700, size=13)
        d.text(xs[c] + 82, ys[r] + 46, a, "dg-muted", size=12)
        d.text(xs[c] + 82, ys[r] + 63, b, "dg-muted", size=12)
        hs.append({"x": xs[c], "y": ys[r], "w": 165, "h": 80, "cx": xs[c] + 82.5, "cy": ys[r] + 40, "shape": "rect"})
    for i in range(11):
        r, c = divmod(i, 4)
        if c < 3:
            d.arrow(hs[i], hs[i + 1], kind="directed")
        else:
            a, b = hs[i], hs[i + 1]
            ymid = ys[r] + 80 + 15
            d.arrow(a, b, kind="directed", via=[(a["cx"], ymid), (b["cx"], ymid)])
    d.rect(20, 340, 720, 62, "dg-warn", rx=8)
    d.text(380, 364, "Every box depends on one definition of next in line:", weight=700)
    d.text(380, 385, "Elite priority first, then time of joining. Define it once and trace it, or the copies drift.", size=13)
    d.text(380, 424, "FR-03 comes from the Assignment 2 requirements table. The twelve boxes are the chain of artifacts you drew this semester.", "dg-muted", size=12)
    d.save(OUT + "w15b-fr03-chain.svg")


# ---------------------------------------------------------------- diagram 5
def co_evolution():
    d = Diagram(720, 330, title="Three loops of co-evolution",
                desc="Three boxes: design and development, use, and context. "
                     "Loop one runs from use back to design: workarounds and requests reveal needs that become requirements. "
                     "Loop two runs from use to context: once members get a feature at one studio they expect it at the others, so the setting itself changes. "
                     "Loop three runs from design to use: rules teach behavior, for example free waitlists teach members to join many. "
                     "The changed context then raises the next requirement.")
    a = card(d, 30, 40, 240, 86, "Design and development", ["rules, screens, settings", "Pulse: waitlist rule, cutoff"])
    b = card(d, 240, 214, 240, 86, "Use (technology-in-use)", ["what people actually do", "Pulse: a paper note by the console"], cls="dg-accent")
    c = card(d, 450, 40, 240, 86, "Context", ["expectations, habits, power", "Pulse: Eastgate wants Riverside's rules"])
    d.arrow(a, b, kind="directed", via=[(150, 257)])
    d.arrow(b, a, kind="directed", via=[(300, 150), (190, 150)])
    d.arrow(b, c, kind="directed", via=[(580, 257)])
    d.arrow(c, a, kind="dependency")
    d.text(76, 190, "3  rules teach behavior", anchor="start", size=12)
    d.text(330, 168, "1  use reveals", anchor="start", size=12)
    d.text(330, 184, "requirements", anchor="start", size=12)
    d.text(530, 190, "2  use changes", anchor="start", size=12)
    d.text(530, 206, "the context", anchor="start", size=12)
    d.text(360, 66, "context raises", "dg-muted", size=12)
    d.text(360, 82, "the next requirement", "dg-muted", size=12)
    d.save(OUT + "w15b-co-evolution.svg")


if __name__ == "__main__":
    seven_ideas()
    trajectories()
    course_map()
    fr03_chain()
    co_evolution()
    print("wrote 5 diagrams")
