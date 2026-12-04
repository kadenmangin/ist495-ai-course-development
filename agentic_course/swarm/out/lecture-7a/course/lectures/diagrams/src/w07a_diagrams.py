"""Generate the Week 7 Lecture A diagrams (activity and sequence diagrams). Run from the repo root:
    python3 course/lectures/diagrams/src/w07a_diagrams.py
"""
import sys
from xml.sax.saxutils import escape

sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"
HALO = "paint-order:stroke;stroke:var(--surface);stroke-width:4px;stroke-linejoin:round;"


def txt(d, x, y, s, anchor="middle", cls="dg-text", size=12, weight=None, halo=True):
    st = f"font-size:{size}px;" + (HALO if halo else "") + (f"font-weight:{weight};" if weight else "")
    d._add(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}" style="{st}">{escape(s)}</text>')


def pt(x, y):
    return {"cx": x, "cy": y, "shape": "point"}


def flow(d, pts, dash=False):
    """Open-headed line through explicit points (control flow or reply)."""
    d._marker("open")
    cls = "dg-dash" if dash else "dg-line"
    p = "M" + " L".join(f"{x} {y}" for x, y in pts)
    d._add(f'<path class="{cls}" d="{p}" marker-end="url(#m-open)"/>')


def sync(d, pts):
    """Filled-headed solid line: synchronous call."""
    d._marker("filled")
    p = "M" + " L".join(f"{x} {y}" for x, y in pts)
    d._add(f'<path class="dg-line" d="{p}" marker-end="url(#m-filled)"/>')


def badge(d, cx, cy, n):
    d._add(f'<circle class="dg-accent" cx="{cx}" cy="{cy}" r="10"/>')
    d.text(cx, cy + 4, str(n), size=12, weight=700)


def frag(d, x, y, w, h, op, guard="", gx=None):
    """Combined fragment frame; the guard text has a halo so it stays readable over lifelines."""
    d._add(f'<rect class="dg-fragment" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d._add(f'<path class="dg-box" d="M{x} {y}h46v16l-8 8h-38z"/>')
    d.text(x + 22, y + 15, op, size=11, weight=700)
    if guard:
        txt(d, gx if gx is not None else x + 56, y + 15, f"[{guard}]", anchor="start", size=11, cls="dg-muted")


def final_flow(d, cx, cy, r=10):
    d._add(f'<circle class="dg-box" cx="{cx}" cy="{cy}" r="{r}"/>')
    k = r * 0.62
    d._add(f'<path class="dg-line" d="M{cx - k} {cy - k}L{cx + k} {cy + k}M{cx - k} {cy + k}L{cx + k} {cy - k}"/>')


# ------------------------------------------------------------ activity notation ---
def activity_notation():
    d = Diagram(720, 470, title="Activity diagram building blocks",
                desc="Five panels. Panel one shows an initial node, an action named Check the booking, and an activity "
                     "final node joined by control flows. Panel two shows a decision node with two guarded flows, "
                     "yes and no, and a merge node that brings them back together without waiting. Panel three shows a "
                     "fork bar that starts two parallel actions and a join bar that waits for both. Panel four compares "
                     "the activity final node, which ends the whole activity, with the flow final node, a circle with "
                     "a cross, which ends one path only. Panel five shows two swimlanes, Member and PBMS, each holding "
                     "an action, and a note saying a swimlane answers who does the action.")
    W, H = 168, 196

    def panel(x, y, w, h, n, title):
        d._add(f'<rect class="dg-lane" x="{x}" y="{y}" width="{w}" height="{h}"/>')
        badge(d, x + 18, y + 20, n)
        d.text(x + 36, y + 25, title, "dg-text", "start", size=13, weight=700)

    # 1 start, action, end
    x0, y0 = 10, 10
    panel(x0, y0, W, H, 1, "Start, action, end")
    s = d.initial(x0 + 84, y0 + 56)
    a = d.action(x0 + 24, y0 + 80, 120, 36, "Check the\nbooking")
    e = d.final(x0 + 84, y0 + 154)
    d.arrow(s, a, kind="directed")
    d.arrow(a, e, kind="directed")
    d.text(x0 + 84, y0 + 184, "one start, one or more ends", "dg-muted", size=11)

    # 2 decision and merge
    x1 = x0 + W + 8
    panel(x1, y0, W + 12, H, 2, "Decision and merge")
    dd = d.decision(x1 + 90, y0 + 58, 56, 34)
    left = d.action(x1 + 10, y0 + 100, 70, 32, "Refuse")
    right = d.action(x1 + 100, y0 + 100, 70, 32, "Cancel")
    m = d.decision(x1 + 90, y0 + 156, 30, 22)
    d.arrow(dd, left, kind="directed", via=[(x1 + 45, y0 + 58)])
    d.arrow(dd, right, kind="directed", via=[(x1 + 135, y0 + 58)])
    d.arrow(left, m, kind="directed", via=[(x1 + 45, y0 + 156)])
    d.arrow(right, m, kind="directed", via=[(x1 + 135, y0 + 156)])
    txt(d, x1 + 24, y0 + 54, "[no]", size=11, cls="dg-muted")
    txt(d, x1 + 156, y0 + 54, "[yes]", size=11, cls="dg-muted")
    d.text(x1 + 90, y0 + 188, "one path out; the merge never waits", "dg-muted", size=11)

    # 3 fork and join
    x2 = x1 + W + 20
    panel(x2, y0, W + 12, H, 3, "Fork and join")
    d.bar(x2 + 28, y0 + 52, 124)
    a1 = d.action(x2 + 10, y0 + 76, 72, 36, "Send\nreceipt")
    a2 = d.action(x2 + 98, y0 + 76, 72, 36, "Offer\nseat")
    d.bar(x2 + 28, y0 + 134, 124)
    d.arrow(pt(x2 + 46, y0 + 59), a1, kind="directed")
    d.arrow(pt(x2 + 134, y0 + 59), a2, kind="directed")
    d.arrow(a1, pt(x2 + 46, y0 + 134), kind="directed")
    d.arrow(a2, pt(x2 + 134, y0 + 134), kind="directed")
    d.arrow(pt(x2 + 90, y0 + 30), pt(x2 + 90, y0 + 52), kind="directed")
    d.arrow(pt(x2 + 90, y0 + 141), pt(x2 + 90, y0 + 162), kind="directed")
    d.text(x2 + 90, y0 + 182, "fork starts all; join waits for all", "dg-muted", size=11)

    # 4 two kinds of end
    x3 = x2 + W + 20
    panel(x3, y0, W - 12, H, 4, "Two kinds of end")
    d.final(x3 + 40, y0 + 66)
    d.text(x3 + 62, y0 + 62, "Activity final:", "dg-text", "start", size=12, weight=600)
    d.text(x3 + 62, y0 + 78, "everything stops", "dg-muted", "start", size=11)
    final_flow(d, x3 + 40, y0 + 130)
    d.text(x3 + 62, y0 + 126, "Flow final:", "dg-text", "start", size=12, weight=600)
    d.text(x3 + 62, y0 + 142, "this path ends,", "dg-muted", "start", size=11)
    d.text(x3 + 62, y0 + 156, "others go on", "dg-muted", "start", size=11)

    # 5 swimlanes (wide) and 6 reading rules
    y1 = y0 + H + 14
    d._add(f'<rect class="dg-lane" x="10" y="{y1}" width="350" height="{H + 30}"/>')
    badge(d, 28, y1 + 20, 5)
    d.text(46, y1 + 25, "Swimlanes: who does it", "dg-text", "start", size=13, weight=700)
    d.swimlane(26, y1 + 40, 150, 160, "Member")
    d.swimlane(176, y1 + 40, 168, 160, "PBMS")
    am = d.action(36, y1 + 76, 130, 38, "Choose Cancel\non a booking")
    ap = d.action(192, y1 + 140, 136, 38, "Check the booking\ncan be cancelled")
    d.arrow(am, ap, kind="directed", via=[(101, y1 + 159)])
    d._add(f'<rect class="dg-lane" x="370" y="{y1}" width="340" height="{H + 30}"/>')
    d.text(386, y1 + 25, "Reading rules", "dg-text", "start", size=13, weight=700)
    rules = ["Name actions with a verb and an object:",
             "Check the booking, not Booking check.",
             "Every decision flow carries a guard in",
             "square brackets. Guards must not overlap",
             "and must cover every case; [else] helps.",
             "Use a merge when paths rejoin, a join",
             "only to wait for parallel paths.",
             "Put each action in the lane of the party",
             "that does it, not the party that benefits."]
    for i, r in enumerate(rules):
        d.text(386, y1 + 52 + i * 19, r, "dg-text", "start", size=12.5)
    d.save(OUT + "w07a-activity-notation.svg")


# -------------------------------------------------------------- cancel activity ---
def cancel_activity():
    d = Diagram(720, 690, title="Cancel a Booking as an activity diagram",
                desc="UML activity diagram with three swimlanes: Member, PBMS and Next in line. In the Member lane the "
                     "flow starts and the member chooses Cancel on a booking. In the PBMS lane the system checks that "
                     "the booking can be cancelled. A decision asks whether it is cancellable. On no, the system "
                     "refuses and shows the reason, and the activity ends. On yes, the system sets the booking to "
                     "Cancelled. A fork starts two parallel paths. One path sends a receipt to the member. The other "
                     "reaches a decision on whether the booking held a seat and a waitlist exists. On yes, the system "
                     "confirms the first waitlisted booking and the waitlisted member, in the Next in line lane, reads "
                     "the seat-opened message and the flow reaches a merge. On no, the path skips straight to the merge. "
                     "After the merge, a join waits for both paths, and the activity ends.")
    top, bot = 10, 676
    d.swimlane(10, top, 130, bot - top, "Member")
    d.swimlane(140, top, 420, bot - top, "PBMS")
    d.swimlane(560, top, 150, bot - top, "Next in line")

    s = d.initial(75, 54)
    a1 = d.action(20, 74, 110, 44, "Choose Cancel\non a booking")
    a2 = d.action(235, 130, 190, 44, "Check the booking\ncan be cancelled")
    d1 = d.decision(330, 226, 140, 46, "cancellable?")
    r1 = d.action(440, 205, 108, 42, "Refuse and\nshow reason")
    ef = d.final(494, 292)
    a3 = d.action(235, 272, 190, 40, "Set booking to Cancelled")
    d.arrow(s, a1, kind="directed")
    d.arrow(a1, a2, kind="directed", via=[(330, 96)])
    d.arrow(a2, d1, kind="directed")
    d.arrow(d1, r1, kind="directed")
    d.arrow(r1, ef, kind="directed")
    d.arrow(d1, a3, kind="directed")
    txt(d, 420, 220, "[no]", size=12, cls="dg-muted")
    txt(d, 340, 263, "[yes]", anchor="start", size=12, cls="dg-muted")
    d._add('<path class="dg-note" d="M440 128H544L556 140V196H440Z"/>')
    for i, t in enumerate(["cancellable means", "Waitlisted, or", "Confirmed and the", "class not started"]):
        d.text(448, 146 + i * 14, t, "dg-muted", "start", size=11)

    # fork
    d.bar(195, 332, 260)
    d.arrow(a3, pt(330, 332), kind="directed")
    a4 = d.action(195, 362, 100, 44, "Send receipt\nto member")
    d2 = d.decision(410, 394, 110, 46, "promote?")
    d.arrow(pt(245, 339), a4, kind="directed")
    d.arrow(pt(410, 339), d2, kind="directed")

    a5 = d.action(348, 448, 124, 44, "Confirm first\nwaitlisted booking")
    a6 = d.action(570, 448, 130, 44, "Read seat-opened\nmessage")
    m = d.decision(410, 548, 34, 26)
    d.arrow(d2, a5, kind="directed")
    txt(d, 424, 432, "[held a seat and", anchor="start", size=11, cls="dg-muted")
    txt(d, 424, 444, "waitlist exists]", anchor="start", size=11, cls="dg-muted")
    d.arrow(a5, a6, kind="directed")
    d.arrow(a6, m, kind="directed", via=[(635, 548)])
    d.arrow(d2, m, kind="directed", via=[(325, 394), (325, 548)])
    txt(d, 321, 428, "[no]", anchor="end", size=12, cls="dg-muted")

    # join
    d.bar(195, 590, 260)
    d.arrow(pt(245, 406), pt(245, 590), kind="directed")
    d.arrow(m, pt(410, 590), kind="directed")
    ef2 = d.final(325, 640)
    d.arrow(pt(325, 597), ef2, kind="directed")
    d.text(75, 616, "The join waits", "dg-muted", size=11)
    d.text(75, 631, "for both paths.", "dg-muted", size=11)
    d.save(OUT + "w07a-cancel-activity.svg")


# ---------------------------------------------------------- sequence anatomy ---
def sequence_anatomy():
    d = Diagram(720, 400, title="Anatomy of a sequence diagram",
                desc="A small Pulse Fitness excerpt with the parts labelled with numbers. An actor, Member, and three "
                     "lifelines: a MemberApp screen, a Booking named b, and a Receipt named r that is created part way "
                     "down. Member sends a synchronous call to MemberApp. MemberApp calls cancel on b, which sets its "
                     "own status with a self message and replies with a dashed return. MemberApp creates r with a "
                     "dashed create message, sends it showReceipt, and r is destroyed with a cross at the end of its "
                     "lifeline. Time runs downward. A legend explains the numbered parts.")
    xa, xm, xb, xr = 48, 168, 292, 416
    d.lifeline(xm, 14, ":MemberApp", 316, w=104)
    d.lifeline(xb, 14, "b:Booking", 316, w=96)
    d.actor(xa, 36, "", scale=0.8)
    d.text(xa, 76, "Member", size=13)
    d.line(xa, 82, xa, 360, "dg-dash")
    d.activation(xm, 100, 300)
    d.activation(xb, 130, 214)
    sync(d, [(xa + 4, 100), (xm - 6, 100)])
    txt(d, 108, 94, "tap Cancel", size=12)
    sync(d, [(xm + 6, 130), (xb - 6, 130)])
    txt(d, 230, 124, "cancel(now)", size=12)
    sync(d, [(xb + 6, 154), (xb + 44, 154), (xb + 44, 176), (xb + 8, 176)])
    txt(d, xb + 52, 170, "set status", anchor="start", size=12)
    flow(d, [(xb - 6, 208), (xm + 6, 208)], dash=True)
    txt(d, 230, 202, "cancelled", size=12)
    d._add(f'<rect class="dg-box" x="{xr - 38}" y="226" width="76" height="28" rx="4"/>')
    d.text(xr, 245, "r:Receipt", weight=600, size=13)
    d.line(xr, 254, xr, 358, "dg-dash")
    flow(d, [(xm + 6, 240), (xr - 38, 240)], dash=True)
    txt(d, 335, 234, "«create»", size=12)
    sync(d, [(xm + 6, 278), (xr - 6, 278)])
    txt(d, 335, 272, "showReceipt()", size=12)
    d.activation(xr, 278, 300)
    flow(d, [(xm - 6, 300), (xa + 4, 300)], dash=True)
    txt(d, 108, 294, "receipt shown", size=12)
    d._add(f'<path class="dg-line" d="M{xr - 9} 336L{xr + 9} 354M{xr - 9} 354L{xr + 9} 336"/>')
    items = [(1, "Head box: name:Class, or an actor"),
             (2, "Lifeline: time runs down this line"),
             (3, "Activation: the object is busy"),
             (4, "Synchronous call: solid line, filled head"),
             (5, "Reply: dashed line, open head"),
             (6, "Self message: loops to its own lifeline"),
             (7, "Create: dashed, to the new head box"),
             (8, "Destroy: a cross ends one lifeline")]
    d.line(480, 14, 480, 372, "dg-dash")
    for i, (n, t) in enumerate(items):
        y = 28 + i * 44
        badge(d, 502, y, n)
        d.text(520, y + 4, t, "dg-text", "start", size=12)
    for n, (bx, by) in {1: (108, 28), 2: (xb + 16, 80), 3: (xm - 18, 190), 4: (212, 148), 5: (232, 228),
                        6: (xb + 36, 142), 7: (xr - 52, 216), 8: (xr + 26, 345)}.items():
        badge(d, bx, by, n)
    d.text(18, 384, "Time runs downward: the higher the arrow, the earlier it happens.", "dg-muted", "start", size=12)
    d.save(OUT + "w07a-sequence-anatomy.svg")


# ---------------------------------------------------------- cancel sequence ---
def cancel_sequence():
    d = Diagram(760, 640, title="Cancel a Booking as a sequence diagram",
                desc="UML sequence diagram with an actor, Member, and four lifelines: MemberApp, b the Booking being "
                     "cancelled, ClassSession and next the next waitlisted Booking. Member asks MemberApp to cancel. "
                     "MemberApp sends cancel with the current time to b. An alt fragment has two operands. In the "
                     "first, guarded by the booking being cancellable, b sets its status to Cancelled and replies, "
                     "then an opt fragment guarded by the booking having held a seat asks ClassSession for nextInLine, "
                     "which replies with the next booking or none. Inside it a nested opt fragment guarded by a next "
                     "booking existing sends confirm to next, which replies, and a note says a seat-opened message is "
                     "sent. After the opt, MemberApp shows the member a receipt. In the else operand, b replies "
                     "refused with a reason and MemberApp shows the reason.")
    xa, xm, xb, xc, xn = 40, 214, 372, 530, 684
    for x, n in ((xm, ":MemberApp"), (xb, "b:Booking"), (xc, ":ClassSession"), (xn, "next:Booking")):
        d.lifeline(x, 8, n, 590, w=108)
    d.actor(xa, 28, "", scale=0.8)
    d.text(xa, 68, "Member", size=13)
    d.line(xa, 76, xa, 604, "dg-dash")
    # fragments first so messages sit on top
    frag(d, 8, 134, 744, 452, "alt", "", None)
    frag(d, 132, 236, 612, 200, "opt", "", None)
    frag(d, 154, 314, 570, 96, "opt", "", None)
    d.line(8, 506, 752, 506, "dg-dash")
    # activations
    d.activation(xm, 82, 574)
    d.activation(xb, 108, 222)
    d.activation(xb, 534, 552)
    d.activation(xc, 268, 290)
    d.activation(xn, 346, 380)
    # messages
    sync(d, [(xa + 4, 82), (xm - 6, 82)])
    txt(d, 126, 76, "Cancel booking", size=12)
    sync(d, [(xm + 6, 108), (xb - 6, 108)])
    txt(d, 293, 102, "cancel(now)", size=12)
    sync(d, [(xb + 6, 168), (xb + 56, 168), (xb + 56, 190), (xb + 8, 190)])
    txt(d, xb + 64, 183, "status := Cancelled", anchor="start", size=12)
    flow(d, [(xb - 6, 220), (xm + 6, 220)], dash=True)
    txt(d, 293, 214, "cancelled, held a seat?", size=12)
    sync(d, [(xm + 6, 276), (xc - 6, 276)])
    txt(d, 372, 270, "nextInLine()", size=12)
    flow(d, [(xc - 6, 300), (xm + 6, 300)], dash=True)
    txt(d, 372, 294, "next booking, or none", size=12)
    sync(d, [(xm + 6, 352), (xn - 6, 352)])
    txt(d, 449, 346, "confirm()", size=12)
    flow(d, [(xn - 6, 378), (xm + 6, 378)], dash=True)
    txt(d, 449, 372, "confirmed", size=12)
    d.note(540, 386, 170, 20, "seat-opened message sent")
    flow(d, [(xm - 6, 470), (xa + 4, 470)], dash=True)
    txt(d, 127, 464, "show receipt", size=12)
    flow(d, [(xb - 6, 543), (xm + 6, 543)], dash=True)
    txt(d, 293, 537, "refused(reason)", size=12)
    flow(d, [(xm - 6, 570), (xa + 4, 570)], dash=True)
    txt(d, 127, 564, "show reason", size=12)
    txt(d, 70, 151, "[cancellable]", anchor="start", size=11, cls="dg-muted")
    txt(d, 228, 251, "[booking held a seat]", anchor="start", size=11, cls="dg-muted")
    txt(d, 228, 329, "[a next booking exists]", anchor="start", size=11, cls="dg-muted")
    txt(d, 228, 524, "[else: class started]", anchor="start", size=11, cls="dg-muted")
    d.save(OUT + "w07a-cancel-sequence.svg")


# ------------------------------------------------------------------ fragments ---
def fragments():
    d = Diagram(720, 520, title="Four combined fragments in a sequence diagram",
                desc="Four small sequence diagrams. Alt: a Booking asks ClassSession for a seat; if seats are available "
                     "it takes the seat, otherwise it joins the waitlist, and exactly one operand runs. Opt: "
                     "ClassSession confirms the next Booking only if a waitlist exists. Loop: ClassSession confirms the "
                     "next booking again and again while seats are free and members are waiting. Par: after a cancel, "
                     "MemberApp shows the receipt and confirms the next Booking in either order, because the two "
                     "operands run in parallel.")
    W, H = 350, 250
    cells = [(10, 10), (360, 10), (10, 270), (360, 270)]

    def cell(i, title, sub):
        x, y = cells[i]
        d._add(f'<rect class="dg-lane" x="{x}" y="{y}" width="{W}" height="{H}"/>')
        d.text(x + 10, y + 20, title, "dg-text", "start", size=13, weight=700)
        d.text(x + 10, y + 36, sub, "dg-muted", "start", size=11)
        return x, y

    # alt
    x, y = cell(0, "alt: one of several paths", "Exactly one operand runs.")
    xl, xr = x + 80, x + 262
    d.lifeline(xl, y + 46, "b:Booking", 156, w=96)
    d.lifeline(xr, y + 46, "s:ClassSession", 156, w=110)
    frag(d, x + 14, y + 100, W - 28, 136, "alt", "seats available")
    sync(d, [(xl + 4, y + 148), (xr - 4, y + 148)])
    txt(d, (xl + xr) / 2, y + 142, "takeSeat()", size=12)
    d.line(x + 14, y + 172, x + W - 14, y + 172, "dg-dash")
    txt(d, x + 24, y + 188, "[else: class full]", anchor="start", size=11, cls="dg-muted")
    sync(d, [(xl + 4, y + 216), (xr - 4, y + 216)])
    txt(d, (xl + xr) / 2, y + 210, "addToWaitlist()", size=12)

    # opt
    x, y = cell(1, "opt: maybe", "Runs only if the guard is true; otherwise nothing.")
    xl, xr = x + 80, x + 262
    d.lifeline(xl, y + 46, "s:ClassSession", 156, w=110)
    d.lifeline(xr, y + 46, "w:Booking", 156, w=96)
    frag(d, x + 14, y + 112, W - 28, 104, "opt", "waitlist not empty")
    sync(d, [(xl + 4, y + 170), (xr - 4, y + 170)])
    txt(d, (xl + xr) / 2, y + 164, "confirm()", size=12)
    d.text(x + 14, y + 238, "Guard false: the message is never sent.", "dg-muted", "start", size=11)

    # loop
    x, y = cell(2, "loop: repeat while true", "Illustrative: a capacity increase frees several seats.")
    xl, xr = x + 80, x + 262
    d.lifeline(xl, y + 46, "s:ClassSession", 156, w=110)
    d.lifeline(xr, y + 46, "w:Booking", 156, w=96)
    frag(d, x + 14, y + 100, W - 28, 136, "loop", "seats free and waitlist not empty")
    sync(d, [(xl + 4, y + 158), (xr - 4, y + 158)])
    txt(d, (xl + xr) / 2, y + 152, "confirm()", size=12)
    flow(d, [(xr - 4, y + 196), (xl + 4, y + 196)], dash=True)
    txt(d, (xl + xr) / 2, y + 190, "confirmed", size=12)

    # par
    x, y = cell(3, "par: no required order", "Both operands happen; their messages may interleave.")
    xa, xm, xw = x + 46, x + 160, x + 292
    d.lifeline(xa, y + 46, "Member", 156, w=76)
    d.lifeline(xm, y + 46, ":MemberApp", 156, w=96)
    d.lifeline(xw, y + 46, "w:Booking", 156, w=90)
    frag(d, x + 14, y + 100, W - 28, 136, "par", "")
    flow(d, [(xm - 4, y + 150), (xa + 4, y + 150)], dash=True)
    txt(d, (xa + xm) / 2, y + 144, "show receipt", size=12)
    d.line(x + 14, y + 178, x + W - 14, y + 178, "dg-dash")
    sync(d, [(xm + 4, y + 212), (xw - 4, y + 212)])
    txt(d, (xm + xw) / 2, y + 206, "confirm()", size=12)
    d.save(OUT + "w07a-fragments.svg")


if __name__ == "__main__":
    activity_notation()
    cancel_activity()
    sequence_anatomy()
    cancel_sequence()
    fragments()
    print("ok")
