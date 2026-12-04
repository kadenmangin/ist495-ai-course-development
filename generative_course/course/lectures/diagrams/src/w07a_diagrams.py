"""Generate the Week 7 Lecture A diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w07a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The five figures are: a cheat sheet of UML activity-diagram notation, the Book a
Class activity diagram with swimlanes, a cheat sheet of sequence-diagram notation,
the Book a Class sequence diagram, and a table tracing one use case through all
three artifacts.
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


def P(x, y):
    """Return a bare point (no shape) that arrows can start or end on."""
    return {"cx": x, "cy": y, "shape": "point"}


def flow(d, pts, kind="directed"):
    """Polyline arrow through explicit points."""
    # The first and last points are the arrow ends; any points in between become waypoints (None if there are none).
    d.arrow(P(*pts[0]), P(*pts[-1]), kind=kind, via=[tuple(p) for p in pts[1:-1]] or None)


def cross(d, x, y, r=7):
    """Draw an X centered at (x, y) with arm length r; used for flow-final and destroy symbols."""
    d._add(f'<path class="dg-line" d="M{x - r} {y - r}L{x + r} {y + r}M{x - r} {y + r}L{x + r} {y - r}"/>')


# --------------------------------------------------------------------------
def activity_notation():
    """Draw a 4x3 grid of small samples, one per activity-diagram symbol, each with a caption."""
    d = Diagram(720, 450, title="Activity diagram notation at a glance",
                desc="Twelve small samples of UML activity diagram notation: initial node, activity final node, flow "
                     "final node, action, decision node with guards, merge node, fork bar, join bar, swimlanes, accept "
                     "time event, object node and control flow arrow.")
    cells = [
        ("Initial node", "Where the flow starts."),
        ("Activity final", "Ends the whole activity."),
        ("Flow final", "Ends one flow only."),
        ("Action", "One step of work."),
        ("Decision", "One in; one guarded out taken."),
        ("Merge", "Many in, one out, no wait."),
        ("Fork", "One in, all outs start."),
        ("Join", "Waits for all, then one out."),
        ("Swimlanes", "Who performs each action."),
        ("Accept time event", "Waits for a moment in time."),
        ("Object node", "Data passed between actions."),
        ("Control flow", "Order of execution."),
    ]
    for i, (title, cap) in enumerate(cells):
        # Lay the twelve samples out four per row.
        col, row = i % 4, i // 4
        cx = 90 + col * 180
        y0 = 8 + row * 146
        d.text(cx, y0 + 18, title, weight=700, size=13)
        d.text(cx, y0 + 126, cap, "dg-muted", size=12)
        # Vertical middle of the sample area; each sample is drawn around this line.
        my = y0 + 70  # middle of the shape area
        # One branch per symbol, in the same order as the `cells` list above.
        if i == 0:
            d.initial(cx, my, 10)
        elif i == 1:
            d.final(cx, my, 13)
        elif i == 2:
            # A flow final is a circle with an X, unlike the bullseye of an activity final.
            d._add(f'<circle class="dg-box" cx="{cx}" cy="{my}" r="13"/>')
            cross(d, cx, my, 7)
        elif i == 3:
            d.action(cx - 62, my - 20, 124, 40, "Check class\ncapacity")
        elif i == 4:
            # A decision diamond with one flow in and two guarded flows out.
            d.decision(cx, my, 56, 40)
            flow(d, [(cx, my - 40), (cx, my - 20)])
            flow(d, [(cx - 28, my), (cx - 56, my), (cx - 56, my + 30)])
            flow(d, [(cx + 28, my), (cx + 56, my), (cx + 56, my + 30)])
            d.text(cx - 62, my - 6, "[full]", "dg-muted", "end", size=11)
            d.text(cx + 62, my - 6, "[else]", "dg-muted", "start", size=11)
        elif i == 5:
            # A merge uses the same diamond shape, but with several flows in and one out.
            d.decision(cx, my - 2, 56, 40)
            flow(d, [(cx - 56, my - 36), (cx - 56, my - 2), (cx - 28, my - 2)])
            flow(d, [(cx + 56, my - 36), (cx + 56, my - 2), (cx + 28, my - 2)])
            flow(d, [(cx, my + 18), (cx, my + 40)])
        # Fork: one flow enters the bar and several parallel flows leave it.
        elif i == 6:
            d.bar(cx - 50, my - 4, 100)
            flow(d, [(cx, my - 38), (cx, my - 4)])
            flow(d, [(cx - 36, my + 3), (cx - 36, my + 36)])
            flow(d, [(cx + 36, my + 3), (cx + 36, my + 36)])
        # Join: the bar waits until every incoming flow arrives.
        elif i == 7:
            d.bar(cx - 50, my - 4, 100)
            flow(d, [(cx - 36, my - 38), (cx - 36, my - 4)])
            flow(d, [(cx + 36, my - 38), (cx + 36, my - 4)])
            flow(d, [(cx, my + 3), (cx, my + 38)])
        elif i == 8:
            d.swimlane(cx - 76, my - 40, 76, 84, "Member")
            d.swimlane(cx, my - 40, 76, 84, "System")
        elif i == 9:
            # Hourglass shape: the symbol for waiting on a time event.
            d._add(f'<path class="dg-box" d="M{cx - 14} {my - 20}H{cx + 14}L{cx} {my}L{cx + 14} {my + 20}H{cx - 14}L{cx} {my}Z"/>')
            d.text(cx + 22, my + 4, "night before", "dg-muted", "start", size=11)
        elif i == 10:
            d.rect(cx - 72, my - 18, 144, 36, "dg-box", 2)
            d.text(cx, my + 5, "Booking [Requested]", size=12)
        elif i == 11:
            d.action(cx - 70, my - 12, 52, 24, "A")
            d.action(cx + 18, my - 12, 52, 24, "B")
            flow(d, [(cx - 18, my), (cx + 18, my)])
    d.save(OUT + "w07a-activity-notation.svg")


# --------------------------------------------------------------------------

def book_activity():
    """Draw the Book a Class activity diagram with Member and system swimlanes, decisions, a fork/join and a merge."""
    d = Diagram(720, 676, title="Book a Class as an activity diagram with swimlanes",
                desc="UML activity diagram with two swimlanes, Member and Booking system. The Member selects a class and "
                     "requests a booking. The system verifies the membership. A decision sends a membership that is not "
                     "active to a renewal prompt and an activity final node. Otherwise the system creates a Requested "
                     "booking and checks capacity. A second decision sends a full class to two actions, place the booking "
                     "on the waitlist and send a waitlist notice, and a class with seats to a confirm action. After "
                     "confirming, a fork starts two parallel actions, add the booking to the class roster and send a "
                     "confirmation, and a join waits for both. A merge brings the confirmed and waitlisted paths "
                     "together before the Member reads the outcome and the activity ends.")
    # Two swimlanes: the left lane is the user, the wide right lane is the system.
    d.swimlane(10, 8, 180, 660, "Member")
    d.swimlane(190, 8, 520, 660, "Booking system (PBMS)")
    d.initial(100, 48, 8)
    d.action(20, 76, 160, 40, "Select a class and\nrequest a booking")
    flow(d, [(100, 56), (100, 76)])
    d.action(220, 76, 140, 40, "Verify active\nmembership")
    flow(d, [(180, 96), (220, 96)])
    flow(d, [(290, 116), (290, 136)])
    # First decision: is the membership active? No leads to the renewal prompt and an immediate end.
    d.decision(290, 160, 96, 48)
    d.action(570, 138, 120, 44, "Show renewal\nprompt")
    flow(d, [(338, 160), (570, 160)])
    d.text(454, 153, "[membership not active]", size=12)
    d.final(630, 218, 11)
    flow(d, [(630, 182), (630, 207)])
    flow(d, [(290, 184), (290, 206)])
    d.text(298, 200, "[membership active]", size=12, anchor="start")
    d.action(220, 206, 140, 40, "Create booking\n(Requested)")
    flow(d, [(290, 246), (290, 270)])
    d.action(220, 270, 140, 40, "Check class\ncapacity")
    flow(d, [(290, 310), (290, 332)])
    # Second decision: is there room in the class? Full means waitlist, otherwise confirm.
    d.decision(290, 356, 96, 48)
    d.action(570, 334, 120, 44, "Place booking\non waitlist")
    flow(d, [(338, 356), (570, 356)])
    d.text(454, 349, "[class full]", size=12)
    flow(d, [(630, 378), (630, 400)])
    d.action(570, 400, 120, 44, "Send waitlist\nnotice")
    flow(d, [(290, 380), (290, 404)])
    d.text(298, 398, "[seats available]", size=12, anchor="start")
    d.action(220, 404, 140, 40, "Confirm the\nbooking")
    flow(d, [(290, 444), (290, 468)])
    # Fork bar: adding to the roster and sending the confirmation run in parallel.
    d.bar(262, 468, 216)
    flow(d, [(290, 475), (290, 496)])
    flow(d, [(450, 475), (450, 496)])
    d.text(496, 474, "fork: both start", "dg-muted", "start", size=12)
    d.action(220, 496, 140, 40, "Add booking to\nthe roster")
    d.action(380, 496, 140, 40, "Send\nconfirmation")
    flow(d, [(290, 536), (290, 560)])
    flow(d, [(450, 536), (450, 560)])
    # Join bar: wait for both parallel actions to finish.
    d.bar(262, 560, 216)
    d.text(496, 568, "join: waits for both", "dg-muted", "start", size=12)
    flow(d, [(290, 567), (290, 583)])
    # Merge: the confirmed path and the waitlisted path come back together here.
    d.decision(290, 600, 48, 34)
    d.action(20, 580, 160, 40, "Read the outcome")
    flow(d, [(266, 600), (180, 600)])
    # The waitlist path travels down the right side and joins the merge from the right.
    flow(d, [(630, 444), (630, 600), (314, 600)])
    d.text(306, 636, "merge: whichever path arrives continues", "dg-muted", "start", size=12)
    d.final(100, 650, 11)
    flow(d, [(100, 620), (100, 639)])
    d.save(OUT + "w07a-book-class-activity.svg")


# --------------------------------------------------------------------------
def sequence_notation():
    """Draw sequence-diagram notation samples: message kinds, create/destroy and alt/opt/loop fragments."""
    d = Diagram(720, 478, title="Sequence diagram notation at a glance",
                desc="Left: two lifelines with activation bars showing a found message, a synchronous call, a self "
                     "message, a dashed reply, an asynchronous signal, a create message to a new lifeline, a destroy "
                     "cross at the end of a lifeline and a lost message. Right: three combined fragments, alt with two "
                     "guarded operands separated by a dashed line, opt with one guarded operand and loop with a guard.")
    # x positions of the two lifelines and of the new object created later.
    ax, bx, nx = 96, 232, 372
    d.lifeline(ax, 12, ":Caller", 330, w=96)
    d.lifeline(bx, 12, ":Callee", 330, w=96)
    # A found message comes from an unknown sender (a filled dot at the start).
    # found message
    d._add('<circle class="dg-filled" cx="22" cy="86" r="5"/>')
    flow(d, [(27, 86), (ax - 6, 86)], "message")
    d.text(48, 78, "found", "dg-muted", size=11)
    d.activation(ax, 86, 352)
    # Solid arrow = call, a looped arrow back to the same lifeline = self message, dashed arrow = reply.
    # synchronous call, self message, reply
    d.activation(bx, 116, 200)
    flow(d, [(ax + 6, 116), (bx - 6, 116)], "message")
    d.text((ax + bx) / 2, 109, "sync call()", size=12)
    d.activation(bx + 6, 140, 162, 10)
    flow(d, [(bx + 11, 140), (bx + 40, 140), (bx + 40, 162), (bx + 11, 162)], "message")
    d.text(bx + 46, 155, "self call", "dg-muted", "start", size=11)
    flow(d, [(bx - 6, 196), (ax + 6, 196)], "return")
    d.text((ax + bx) / 2, 189, "reply", size=12)
    # Open arrowhead: the sender does not wait for a reply.
    # asynchronous
    d.activation(bx, 232, 252)
    flow(d, [(ax + 6, 232), (bx - 6, 232)], "directed")
    d.text((ax + bx) / 2, 225, "async signal()", size=12)
    # A create message points at the new object's box, which appears lower down the diagram.
    # create
    d._add(f'<rect class="dg-box" x="{nx - 50}" y="270" width="100" height="30" rx="4"/>')
    d.text(nx, 290, ":NewObject", weight=600, size=13)
    flow(d, [(ax + 6, 285), (nx - 50, 285)], "return")
    d.text(282, 278, "«create»", size=12)
    d._add(f'<line class="dg-dash" x1="{nx}" y1="300" x2="{nx}" y2="346"/>')
    cross(d, nx, 354, 8)
    d.text(nx + 14, 358, "destroy", "dg-muted", "start", size=11)
    # A lost message ends in a filled dot because its receiver is unknown.
    # lost
    flow(d, [(ax + 6, 330), (190, 330)], "message")
    d._add('<circle class="dg-filled" cx="196" cy="330" r="5"/>')
    d.text(150, 322, "lost", "dg-muted", size=11)
    d.lines(10, 404, ["Solid line, filled head: synchronous call.",
                      "Dashed line, open head: reply to a call.",
                      "Solid line, open head: asynchronous signal.",
                      "Dashed line to a lifeline head: create."], "dg-muted", "start", 17, 12)
    # Combined fragments: alt (either-or), opt (maybe) and loop (repeat).
    # fragments (right)
    fx, fw = 446, 266
    d.fragment(fx, 14, fw, 124, "alt", "seats available")
    d.text(fx + 14, 62, "confirm()", "dg-mono", "start", size=12)
    d._add(f'<line class="dg-dash" x1="{fx}" y1="84" x2="{fx + fw}" y2="84"/>')
    d.text(fx + 8, 100, "[class full]", "dg-muted", "start", size=11)
    d.text(fx + 14, 124, "waitlist()", "dg-mono", "start", size=12)
    d.fragment(fx, 154, fw, 74, "opt", "receipt requested")
    d.text(fx + 14, 206, "sendReceipt()", "dg-mono", "start", size=12)
    d.fragment(fx, 244, fw, 74, "loop", "each Confirmed booking")
    d.text(fx + 14, 296, "sendReminder()", "dg-mono", "start", size=12)
    d.lines(fx, 346, ["alt: exactly one operand runs;", "the dashed line separates operands.",
                      "opt: the operand runs only if its", "guard is true, otherwise it is skipped.",
                      "loop: the operand repeats while", "its guard stays true."], "dg-muted", "start", 17, 12)
    d.save(OUT + "w07a-sequence-notation.svg")


# --------------------------------------------------------------------------
def book_sequence():
    """Draw the Book a Class sequence diagram with nested alt fragments for membership and seat availability."""
    d = Diagram(720, 668, title="Book a Class as a sequence diagram",
                desc="UML sequence diagram with lifelines for Member, BookingService, ClassSession and Booking. The Member "
                     "sends requestBooking to BookingService, which checks the membership with a self message. An alt "
                     "fragment on membership active contains a create message that makes a Booking, a checkCapacity "
                     "call to ClassSession with a hasSpace reply, and a nested alt: when seats are available, "
                     "BookingService confirms the booking, adds it to the class and notifies the member; when the class "
                     "is full it waitlists the booking and notifies the member of the waitlist. The outer second operand, "
                     "membership not active, sends a renewal prompt.")
    # x positions of the four lifelines: Member, BookingService, ClassSession, Booking.
    mx, sx, cx, bx = 80, 250, 440, 620
    # Vertical extent of the lifelines.
    top, bottom = 44, 644
    d.text(mx, 36, "«actor»", "dg-muted", size=11)
    d.lifeline(mx, top, ":Member", bottom - top - 30, w=100)
    d.lifeline(sx, top, ":BookingService", bottom - top - 30, w=140)
    d.lifeline(cx, top, ":ClassSession", bottom - top - 30, w=120)
    # Height where the Booking object is created, so its box starts lower than the others.
    cy = 224
    d._add(f'<rect class="dg-box" x="{bx - 55}" y="{cy - 15}" width="110" height="30" rx="4"/>')
    d.text(bx, cy + 5, ":Booking", weight=600, size=13)
    d._add(f'<line class="dg-dash" x1="{bx}" y1="{cy + 15}" x2="{bx}" y2="{bottom}"/>')

    # Outer alt: the whole booking flow versus the not-active branch.
    d.fragment(30, 176, 670, 470, "alt", "membership active")
    # Nested alt inside the first operand: seats available versus class full.
    d.fragment(50, 312, 634, 242, "alt", "seats available")
    d._add('<line class="dg-dash" x1="50" y1="446" x2="684" y2="446"/>')
    d.text(96, 462, "[class full]", "dg-muted", "start", size=11)
    d._add('<line class="dg-dash" x1="30" y1="572" x2="700" y2="572"/>')
    d.text(96, 588, "[membership not active]", "dg-muted", "start", size=11)

    d.activation(sx, 104, 638)
    d.activation(sx + 6, 138, 158, 10)
    d.activation(cx, 266, 292)
    d.activation(cx, 384, 402)
    d.activation(bx, 350, 368)
    d.activation(bx, 480, 504)

    def msg(x1, x2, y, label, kind="message", lab_x=None):
        """Draw one message arrow between two x positions at height y with a label (centered, or starting at lab_x)."""
        flow(d, [(x1, y), (x2, y)], kind)
        if lab_x is None:
            d.text((x1 + x2) / 2, y - 6, label, size=12)
        else:
            d.text(lab_x, y - 6, label, size=12, anchor="start")

    # Right and left edges of the BookingService activation bar, so arrows touch the bar and not the center line.
    sr, sl = sx + 6, sx - 6
    msg(mx, sl, 104, "requestBooking()")
    flow(d, [(sx + 16, 138), (sx + 44, 138), (sx + 44, 158), (sx + 16, 158)], "message")
    d.text(sx + 50, 152, "isMembershipActive()", size=12, anchor="start")
    # A create message is drawn dashed and ends at the new object's box.
    msg(sr, bx - 55, 224, "«create»", "return", lab_x=sr + 20)
    msg(sr, cx - 6, 266, "checkCapacity()")
    msg(cx - 6, sr, 292, "hasSpace", "return")
    msg(sr, bx - 6, 350, "confirm()", lab_x=sr + 20)
    msg(sr, cx - 6, 384, "addBooking(b)")
    msg(sl, mx + 2, 420, "notifyConfirmed()")
    msg(sr, bx - 6, 480, "waitlist()", lab_x=sr + 20)
    msg(bx - 6, sr, 504, "position", "return", lab_x=sr + 20)
    msg(sl, mx + 2, 536, "notifyWaitlisted()")
    msg(sl, mx + 2, 612, "promptRenewal()")
    d.save(OUT + "w07a-book-class-sequence.svg")


# --------------------------------------------------------------------------
def trace():
    """Draw a three-column table linking use-case steps to activity-diagram elements and sequence messages."""
    d = Diagram(720, 536, title="One use case in three artifacts",
                desc="A three-column trace for Book a Class. Left column: use case steps. Middle column: matching "
                     "activity diagram elements. Right column: matching sequence diagram messages. Each row links one "
                     "use case step or alternate flow to the activity element and the messages that realize it. The two "
                     "alternate flows are shaded.")
    # The three columns of the trace: (left x, heading).
    cols = [(10, "Use case description"), (255, "Activity diagram"), (500, "Sequence diagram")]
    for x, t in cols:
        d.box(x, 8, 210, 30, t, cls="dg-accent")
    rows = [
        # Each row: (use-case lines, activity-diagram lines, sequence-diagram lines).
        (["1. Member selects a class", "session and requests a booking"],
         ["Action in the Member lane:", "Select a class and request"],
         ["requestBooking() from", ":Member to :BookingService"]),
        (["2. System verifies the", "membership is active"],
         ["Action: Verify active", "membership, then a decision"],
         ["Self message on", ":BookingService"]),
        (["2a. Membership not active:", "renewal prompt, no booking"],
         ["Guard [membership not active],", "Show renewal prompt, final"],
         ["alt operand [membership not", "active]: promptRenewal()"]),
        (["3. System creates a booking", "and checks capacity"],
         ["Actions: Create booking,", "Check class capacity"],
         ["«create» :Booking, then", "checkCapacity() and reply"]),
        (["3a. Class full: booking is", "waitlisted, member told"],
         ["Guard [class full], Place on", "waitlist, Send waitlist notice"],
         ["alt operand [class full]:", "waitlist(), notifyWaitlisted()"]),
        (["4. Seats available:", "system confirms the booking"],
         ["Guard [seats available],", "Confirm the booking"],
         ["alt operand [seats available]:", "confirm()"]),
        (["5. System adds the booking to", "the roster and confirms, any order"],
         ["Fork, Add booking to the", "roster and Send confirmation, join"],
         ["addBooking(b), then", "notifyConfirmed()"]),
    ]
    y = 50
    for i, (a, b, c) in enumerate(rows):
        # Alternate flows (rows 2 and 4, zero-based) are shaded.
        cls = "dg-warn" if i in (2, 4) else "dg-box"
        h = 50
        for (x, _), lines in zip(cols, (a, b, c)):
            d.rect(x, y, 210, h, cls, 6)
            d.lines(x + 12, y + 21, lines, "dg-text", "start", 17, 12)
        # Connect the three cells of the row with two short lines.
        for k in range(2):
            flow(d, [(cols[k][0] + 210, y + h / 2), (cols[k + 1][0], y + h / 2)], "plain")
        y += h + 10
    d.text(10, y + 12, "Shaded rows are alternate flows. Each one needs a guard in the activity diagram", "dg-muted", "start", size=12)
    d.text(10, y + 30, "and an operand of an alt fragment (or its own diagram) in the sequence diagram.", "dg-muted", "start", size=12)
    d.save(OUT + "w07a-three-artifacts.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    activity_notation()
    book_activity()
    sequence_notation()
    book_sequence()
    trace()
    print("wrote w07a diagrams")
