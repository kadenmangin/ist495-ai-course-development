"""Generate the Lecture 10B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w10b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: a map of where five design patterns attach in the Pulse
Fitness design, where each part of a method specification comes from, and the
sequence diagram and activity diagram for the BookingService.cancelBooking method.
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
# Line height, in pixels, of one attribute or operation row in a class box.
LH = 17
# Approximate width of one character in the 12px monospace font.
MONO = 7.25   # approximate width of one 12 px monospace character


def fit(s, width):
    """Print a warning when a line of monospace text is probably wider than its box."""
    if len(s) * MONO > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def uml(d, x, y, w, name, attrs=None, ops=None, stereotype=None, cls="dg-box"):
    # Header height; a stereotype such as <<interface>> needs an extra line.
    """Draw a UML class or interface box (name, optional stereotype, attribute and operation compartments) and return its handle.

    An attrs or ops value of None leaves that compartment out.
    """
    head = 30 + (14 if stereotype else 0)
    comps = [c for c in (attrs, ops) if c is not None]
    # Total height: header plus each compartment (at least one row, plus 10px padding).
    h = head + sum(max(len(c), 1) * LH + 10 for c in comps)
    d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    ty = y + 20
    if stereotype:
        d.text(x + w / 2, y + 15, f"«{stereotype}»", "dg-muted", size=11)
        ty = y + 33
    d.text(x + w / 2, ty, name, "dg-text", weight=700, size=13)
    cy = y + head
    for c in comps:
        d._add(f'<line class="dg-line" x1="{x}" y1="{cy}" x2="{x + w}" y2="{cy}"/>')
        for i, m in enumerate(c):
            fit(m, w - 16)
            d.text(x + 8, cy + 17 + i * LH, m, "dg-mono", "start")
        cy += max(len(c), 1) * LH + 10
    return d._box(x, y, w, h)


def plain(d, x, y, w, h, name, cls="dg-box", size=13, weight=700):
    """Draw a plain labelled rectangle and return its handle."""
    d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d.text(x + w / 2, y + h / 2 + 5, name, weight=weight, size=size)
    return d._box(x, y, w, h)


def badge(d, cx, cy, n):
    """Draw a small numbered circle."""
    d._add(f'<circle class="dg-accent" cx="{cx}" cy="{cy}" r="10"/>')
    d.text(cx, cy + 4, str(n), size=12, weight=700)


# ------------------------------------------------------------------ pattern map ---
def pattern_map():
    """Draw six panels: five design patterns attached to the Pulse design, plus a panel of declined or deferred patterns."""
    d = Diagram(720, 556, title="Where five patterns attach in the Pulse Fitness design",
                desc="Six panels. Panel 1, Factory: a reporting screen and a monthly job depend on a ReportFactory, "
                     "which creates reports behind a Report interface. Panel 2, waitlist promotion: ClassSession has "
                     "a nextInLine operation that uses a promotion sort key, and ClassSession has zero or more "
                     "waitlisted Bookings. Panel 3, Observer: Equipment appends a MaintenanceRecord as an explicit "
                     "step and announces status changes to an EquipmentObserver interface, realized by a "
                     "CoordinatorNotifier and a DashboardView. Panel 4, Adapter: an ImportService uses a "
                     "BookingSource interface, realized by a ClassSpotExportAdapter that reads the legacy ClassSpot "
                     "export. Panel 5, Facade: a front desk console and a kiosk call a CheckInDesk, which uses "
                     "Membership, ClassSession and Booking. Panel 6 lists what was declined or deferred.")
    # Size of each of the six panels; `cards` maps panel number to its top-left corner (two columns by three rows).
    W, H = 350, 172
    cards = {1: (10, 8), 2: (360, 8), 3: (10, 188), 4: (360, 188), 5: (10, 368), 6: (360, 368)}

    def card(n, title):
        """Draw the frame and title of panel `n`, and return its top-left corner so the caller can draw inside it."""
        ox, oy = cards[n]
        d._add(f'<rect class="dg-lane" x="{ox}" y="{oy}" width="{W}" height="{H}"/>')
        d.text(ox + 10, oy + 20, title, "dg-text", "start", size=14, weight=700)
        return ox, oy

    # Each panel: draw boxes with plain()/uml(), join them with arrows, then add a one-line takeaway.
    # 1 Factory
    ox, oy = card(1, "1  Factory: creating reports")
    a = plain(d, ox + 8, oy + 38, 98, 28, "ReportScreen", size=12)
    b = plain(d, ox + 8, oy + 86, 98, 28, "MonthlyJob", size=12)
    f = plain(d, ox + 124, oy + 60, 94, 32, "ReportFactory", size=12)
    r = uml(d, ox + 238, oy + 46, 104, "Report", None, ["+ run(p)"], stereotype="interface")
    d.arrow(a, f, kind="directed")
    d.arrow(b, f, kind="directed")
    d.arrow(f, r, kind="dependency")
    d.text(ox + 10, oy + 140, "Two callers, three kinds, wiring in one place.", "dg-muted", "start", size=12)
    d.text(ox + 10, oy + 158, "A fourth kind is one class and one table line.", "dg-muted", "start", size=12)

    # 2 Waitlist promotion
    ox, oy = card(2, "2  Waitlist promotion: sort key first")
    cs = uml(d, ox + 10, oy + 38, 150, "ClassSession", None, ["+ nextInLine()"])
    bk = plain(d, ox + 246, oy + 44, 92, 30, "Booking", size=13)
    pk = plain(d, ox + 10, oy + 110, 150, 28, "promotionKey(b)", size=12, weight=600)
    d.arrow(cs, bk, kind="association", mult_a="1", mult_b="0..*")
    d.text(ox + 203, oy + 36, "waitlist", "dg-muted", size=11)
    d.arrow(cs, pk, kind="dependency")
    d.text(ox + 176, oy + 118, "Elite first,", "dg-muted", "start", size=12)
    d.text(ox + 176, oy + 134, "then earliest request", "dg-muted", "start", size=12)
    d.text(ox + 10, oy + 160, "One rule today. Strategy classes wait for a second.", "dg-muted", "start", size=12)

    # 3 Observer
    ox, oy = card(3, "3  Observer: equipment status")
    eq = plain(d, ox + 8, oy + 40, 86, 30, "Equipment", size=13)
    mr = plain(d, ox + 8, oy + 104, 118, 28, "MaintenanceRecord", size=11, weight=600)
    ob = uml(d, ox + 146, oy + 30, 196, "EquipmentObserver", None, ["+ onStatusChange(e)"], stereotype="interface")
    n1 = plain(d, ox + 132, oy + 124, 120, 28, "CoordinatorNotifier", size=11, weight=600)
    n2 = plain(d, ox + 256, oy + 124, 88, 28, "DashboardView", size=11, weight=600)
    d.arrow(eq, ob, kind="directed")
    d.text(ox + 120, oy + 46, "0..*", "dg-muted", size=11)
    d.arrow(eq, mr, kind="association", mult_a="1", mult_b="0..*")
    d.arrow(n1, ob, kind="realization")
    d.arrow(n2, ob, kind="realization")
    d.text(ox + 10, oy + 166, "The record is an explicit step. Messages are observers.", "dg-muted", "start", size=12)

    # 4 Adapter
    ox, oy = card(4, "4  Adapter: reading the ClassSpot export")
    im = plain(d, ox + 8, oy + 40, 104, 30, "ImportService", size=12)
    bs = uml(d, ox + 140, oy + 32, 148, "BookingSource", None, ["+ activeBookings()"], stereotype="interface")
    ad = plain(d, ox + 98, oy + 118, 180, 28, "ClassSpotExportAdapter", size=12, weight=600)
    d._add(f'<rect class="dg-warn" x="{ox + 300}" y="{oy + 106}" width="44" height="52"/>')
    d.text(ox + 322, oy + 128, "Class", "dg-muted", size=11)
    d.text(ox + 322, oy + 142, "Spot", "dg-muted", size=11)
    # Hand-built handle for the small warning-colored box that stands for the legacy ClassSpot export.
    ex = {"x": ox + 300, "y": oy + 106, "w": 44, "h": 52, "cx": ox + 322, "cy": oy + 132, "shape": "rect"}
    d.arrow(im, bs, kind="directed")
    d.arrow(ad, bs, kind="realization")
    d.arrow(ad, ex, kind="directed")
    d.text(ox + 10, oy + 166, "Legacy format in one class; delete it at the sunset.", "dg-muted", "start", size=12)

    # 5 Facade
    ox, oy = card(5, "5  Facade: the check-in desk")
    c1 = plain(d, ox + 8, oy + 38, 76, 26, "Console", size=12)
    c2 = plain(d, ox + 8, oy + 72, 76, 26, "Kiosk", size=12)
    fa = uml(d, ox + 104, oy + 30, 160, "CheckInDesk", None, ["+ checkIn(m, s, at)"], stereotype="facade")
    s1 = plain(d, ox + 10, oy + 130, 100, 26, "Membership", size=12, weight=600)
    s2 = plain(d, ox + 124, oy + 130, 100, 26, "ClassSession", size=12, weight=600)
    s3 = plain(d, ox + 238, oy + 130, 100, 26, "Booking", size=12, weight=600)
    d.arrow(c1, fa, kind="directed")
    d.arrow(c2, fa, kind="directed")
    for s in (s1, s2, s3):
        d.arrow(fa, s, kind="dependency")
    d.text(ox + 272, oy + 52, "One sequence,", "dg-muted", "start", size=11)
    d.text(ox + 272, oy + 66, "two front ends", "dg-muted", "start", size=11)

    # The last panel lists patterns that were considered and not used, with the reason.
    # 6 Declined
    ox, oy = card(6, "6  Declined or deferred")
    items = ["Singleton: declined. The time is passed in.",
             "Builder: only if a report wizard is built.",
             "Strategy classes: wait for a second rule.",
             "Report export formats: Strategy if requested."]
    for i, t in enumerate(items):
        d.text(ox + 12, oy + 56 + i * 26, t, "dg-text", "start", size=12.5)
    d.text(ox + 12, oy + 160, "Every entry has a force, a plain option and a cost.", "dg-muted", "start", size=12)
    d.save(OUT + "w10b-pattern-map.svg")


def msg(d, x1, x2, y, label, kind, lx):
    # Translate this helper's kind names into the toolkit's arrow kinds.
    """Draw one sequence-diagram message between two x positions at height y with a label at x = lx.

    kind is "sync" (solid call) or "return" (dashed reply).
    """
    k = {"sync": "message", "return": "return"}[kind]
    d.arrow({"cx": x1, "cy": y, "shape": "point"}, {"cx": x2, "cy": y, "shape": "point"}, kind=k)
    d.text(lx, y - 6, label, size=12)


# ----------------------------------------------------------------- spec sources ---
def spec_sources():
    """Draw the models you already have (left) linked to the seven parts of a method specification (right)."""
    d = Diagram(720, 404, title="Where each part of a method specification comes from",
                desc="Two columns. On the left are the models you already have: the class diagram, the use case and "
                     "state machine, the sequence diagram, the activity diagram, and the guards, alternate flows and "
                     "business rules. On the right are seven parts of a method specification: general information, "
                     "triggering events, message passing, algorithm, contract, error handling, and notes and open "
                     "questions. Arrows run from each model to the parts it supplies. A note says every line of the "
                     "specification must be found back in a model.")
    # Left column: (model name, what it supplies, center y, box height).
    left = [("Class diagram", "names, types, visibility", 49, 40),
            ("Use case and state machine", "triggers and events", 99, 40),
            ("Sequence diagram", "messages in and out", 149, 40),
            ("Activity diagram", "steps and decisions", 199, 40),
            ("Guards, alternates, rules", "what must hold, what can fail", 274, 56)]
    lh = []
    for t, s, cy, h in left:
        lh.append(d.box(20, cy - h / 2, 250, h, t, sub=s))
    right = ["1  General information", "2  Triggering events", "3  Message passing", "4  Algorithm",
             "5  Contract: pre, post, invariants", "6  Error handling", "7  Notes and open questions"]
    rh = []
    for i, t in enumerate(right):
        # The first six parts come from models (accent); part 7 (open questions) is highlighted differently.
        cls = "dg-accent" if i < 6 else "dg-warn"
        rh.append(d.box(450, 30 + i * 50, 250, 38, t, cls=cls))
    # Which model feeds which part: pairs of (left index, right index). The last model feeds both contract and error handling.
    for a, b in [(0, 0), (1, 1), (2, 2), (3, 3), (4, 4), (4, 5)]:
        d.arrow(lh[a], rh[b], kind="directed")
    d.text(20, 345, "Check back: every line of the specification must be found in a model.", "dg-muted", "start", size=12.5)
    d.text(20, 363, "A message with no arrow, a step with no action, or a guard with", "dg-muted", "start", size=12.5)
    d.text(20, 381, "no transition is a conflict. Log it in part 7.", "dg-muted", "start", size=12.5)
    d.save(OUT + "w10b-spec-sources.svg")


# --------------------------------------------------------------- cancel sequence ---
def cancel_sequence():
    """Draw the sequence diagram for cancelBooking, with two nested "opt" fragments."""
    d = Diagram(760, 480, title="Message passing for BookingService.cancelBooking",
                desc="UML sequence diagram. Lifelines: MemberApp, BookingService, the cancelled Booking, ClassSession, "
                     "the next waitlisted Booking and BookingEvents. MemberApp sends cancelBooking to BookingService. "
                     "BookingService asks the booking isConfirmed and sends it cancel. An opt fragment guarded by the "
                     "booking having held a seat contains nextInLine to ClassSession and, in a nested opt fragment "
                     "guarded by a next booking existing, confirm to the next Booking. A note says all changes are "
                     "saved as one unit. BookingService then publishes the events to BookingEvents and returns the "
                     "outcome to MemberApp.")
    # x position of each of the six lifelines.
    xs = [60, 188, 316, 444, 572, 700]
    names = [":MemberApp", ":BookingService", "b:Booking", ":ClassSession", "next:Booking", ":BookingEvents"]
    for x, n in zip(xs, names):
        d.lifeline(x, 8, n, 436, w=104)
    d.activation(xs[1], 84, 438)
    d.activation(xs[2], 168, 188)
    # Fragments are drawn before the messages so the arrows are not hidden behind their backgrounds.
    # opt fragments (drawn first so messages sit on top)
    d.fragment(132, 214, 520, 140, "opt", "held a seat")
    d.fragment(150, 292, 484, 52, "opt", "next exists")
    d.message(xs[0], xs[1] - 6, 82, "cancelBooking(id, at)")
    d.message(xs[1] + 6, xs[2] - 6, 130, "isConfirmed()")
    d.message(xs[2] - 6, xs[1] + 6, 150, "Boolean", "return")
    d.message(xs[1] + 6, xs[2] - 6, 182, "cancel(at)")
    msg(d, xs[1] + 6, xs[3] - 6, 252, "nextInLine()", "sync", 252)
    msg(d, xs[3] - 6, xs[1] + 6, 276, "Booking or none", "return", 252)
    msg(d, xs[1] + 6, xs[4] - 6, 326, "confirm()", "sync", 252)
    # Note: the booking changes are saved together as one unit.
    n = d.note(210, 364, 190, 24, "changes saved as one unit")
    msg(d, xs[1] + 6, xs[5] - 6, 412, "publish(events)", "sync", 252)
    d.text(252, 428, "after the save", "dg-muted", size=12)
    d.message(xs[1] - 6, xs[0], 436, "CancelOutcome", "return")
    d.save(OUT + "w10b-cancel-sequence.svg")


# --------------------------------------------------------------- cancel activity ---
def cancel_activity():
    """Draw the activity diagram for the cancelBooking algorithm, including refusal branches and the optional promotion."""
    d = Diagram(720, 676, title="Algorithm for BookingService.cancelBooking",
                desc="UML activity diagram. After loading the booking and session, a decision checks that the booking "
                     "exists and a second decision checks that it is cancellable, each with a branch to a refusal "
                     "action that changes nothing. Then the booking is noted as holding a seat or not, set to "
                     "Cancelled, and a decision asks whether it held a seat and a waitlist exists. If so the next in "
                     "line is confirmed. The branches merge, all changes are saved as one unit, the status changes "
                     "are published to observers, and the outcome is returned.")
    # Center x of the main (vertical) flow.
    cx = 230
    s = d.initial(cx, 20)
    a1 = d.action(cx - 90, 44, 180, 38, "Load booking\nand session")
    # First guard: does the booking exist?
    d1 = d.decision(cx, 118, 80, 42, "found?")
    # Second guard: is its state one that can still be cancelled?
    d2 = d.decision(cx, 198, 110, 46, "cancellable?")
    a2 = d.action(cx - 100, 240, 200, 38, "Note whether the\nbooking held a seat")
    a3 = d.action(cx - 90, 296, 180, 38, "Set booking\nto Cancelled")
    d3 = d.decision(cx, 376, 100, 50, "promote?")
    a4 = d.action(380, 358, 190, 38, "Confirm next in line\n(spotOpened)")
    # Small diamond = merge: the promoted and not-promoted paths come together.
    m = d.decision(cx, 440, 34, 26)
    a5 = d.action(cx - 90, 462, 180, 38, "Save all changes\nas one unit")
    a6 = d.action(cx - 100, 520, 200, 38, "Publish status changes\nto observers")
    a7 = d.action(cx - 90, 578, 180, 34, "Return outcome")
    e = d.final(cx, 640)
    rf = d.action(470, 142, 150, 44, "Refuse with reason\nchange nothing")
    ef = d.final(670, 164)
    # Main chain of arrows, listed as (from, to) pairs.
    for a, b in [(s, a1), (a1, d1), (d1, d2), (d2, a2), (a2, a3), (a3, d3), (d3, m), (m, a5), (a5, a6), (a6, a7), (a7, e)]:
        d.arrow(a, b, kind="directed")
    d.arrow(d3, a4, kind="directed")
    d.arrow(a4, m, kind="directed", via=[(475, 440)])
    # Both failed checks lead to the same refusal action, routed through waypoints.
    d.arrow(d1, rf, kind="directed", via=[(545, 118)])
    d.arrow(d2, rf, kind="directed", via=[(545, 198)])
    d.arrow(rf, ef, kind="directed")
    d.text(cx + 8, 148, "[yes]", "dg-muted", "start", size=12)
    d.text(cx + 50, 112, "[no: NOT_FOUND]", "dg-muted", "start", size=11)
    d.text(cx + 8, 230, "[yes]", "dg-muted", "start", size=12)
    d.text(cx + 62, 192, "[no: WRONG_STATE,", "dg-muted", "start", size=11)
    d.text(cx + 62, 206, "CLASS_STARTED]", "dg-muted", "start", size=11)
    d.text(cx + 62, 348, "[held a seat and", "dg-muted", "start", size=11)
    d.text(cx + 62, 361, "a waitlist exists]", "dg-muted", "start", size=11)
    d.text(cx + 8, 418, "[no]", "dg-muted", "start", size=12)
    d.text(420, 256, "Cancellable means Waitlisted,", "dg-muted", "start", size=11)
    d.text(420, 270, "or Confirmed and before start.", "dg-muted", "start", size=11)
    d.text(420, 486, "Nothing is published until the save", "dg-muted", "start", size=11)
    d.text(420, 500, "has succeeded.", "dg-muted", "start", size=11)
    d.save(OUT + "w10b-cancel-activity.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    pattern_map()
    spec_sources()
    cancel_sequence()
    cancel_activity()
    print("ok")
