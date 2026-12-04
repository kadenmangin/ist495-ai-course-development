"""Generate the Week 7 Lecture B diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w07b_diagrams.py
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


def mono(d, x, y, s, anchor="start", halo=True):
    txt(d, x, y, s, anchor, "dg-mono", 12, None, halo)


def path(d, pts, dash=False):
    d._marker("open")
    cls = "dg-dash" if dash else "dg-line"
    p = "M" + " L".join(f"{x} {y}" for x, y in pts)
    d._add(f'<path class="{cls}" d="{p}" marker-end="url(#m-open)"/>')


def rbox(d, x, y, w, h, name, lines=(), terminal=False):
    """A state with an optional internal-activities compartment."""
    d._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}" rx="14"/>')
    if lines:
        d.text(x + w / 2, y + 20, name, weight=700)
        d._add(f'<line class="dg-line" x1="{x}" y1="{y + 28}" x2="{x + w}" y2="{y + 28}"/>')
        for i, s in enumerate(lines):
            txt(d, x + 10, y + 46 + i * 15, s, "start", "dg-mono", 12, None, False)
    else:
        d.text(x + w / 2, y + h / 2 + 5, name, weight=700)
    if terminal:
        cx, cy = x + w - 14, (y + h - 12) if lines else (y + 14)
        d._add(f'<circle class="dg-box" cx="{cx}" cy="{cy}" r="6.5"/>')
        d._add(f'<circle class="dg-filled" cx="{cx}" cy="{cy}" r="3"/>')


# --------------------------------------------------------------------------
def state_notation():
    d = Diagram(760, 336, title="Anatomy of a state machine diagram",
                desc="Left: a state box named Frozen with a name compartment and an internal-activities compartment "
                     "listing entry, do, exit and defer lines. Right: an Active state with a transition arrow down to "
                     "a Frozen state. The arrow label reads freezeRequested, guard no bookings ahead, effect log "
                     "freeze start, with callouts naming the event, the guard and the effect. Below: an initial "
                     "state drawn as a filled circle and a final state drawn as a circle with a filled centre.")
    # left: state with compartments
    d.text(190, 22, "A state with internal activities", weight=700)
    rbox(d, 30, 38, 320, 112, "Frozen", [
        "entry / pause billing",
        "do    / show freeze notice",
        "exit  / log freeze end",
        "defer / changeTier"])
    notes = [
        (30, 180, "entry: runs once, on arrival"),
        (30, 198, "do: runs while the object stays here"),
        (30, 216, "exit: runs once, on departure"),
        (30, 234, "defer: events parked until a state can handle them"),
    ]
    for x, y, s in notes:
        txt(d, x, y, s, "start", "dg-muted", 12, None, False)
    # right: transition anatomy
    d.text(570, 22, "A transition and its label", weight=700)
    rbox(d, 480, 38, 150, 46, "Active")
    rbox(d, 480, 190, 150, 46, "Frozen")
    path(d, [(555, 84), (555, 190)])
    mono(d, 568, 124, "freezeRequested")
    mono(d, 568, 140, "[no bookings ahead]")
    mono(d, 568, 156, "/ log freeze start")
    txt(d, 480, 262, "event: what happens (the trigger)", "start", "dg-muted", 12, None, False)
    txt(d, 480, 280, "guard: a condition that must be true", "start", "dg-muted", 12, None, False)
    txt(d, 480, 298, "effect: an action done during the move", "start", "dg-muted", 12, None, False)
    # start and end markers
    d.text(190, 276, "Where the life starts and ends", weight=700)
    d.initial(70, 304, 8)
    txt(d, 86, 309, "initial state", "start", "dg-muted", 12, None, False)
    d.final(250, 304, 11)
    txt(d, 268, 309, "final state", "start", "dg-muted", 12, None, False)
    txt(d, 480, 322, "Read a label as: event [guard] / effect", "start", "dg-muted", 12, None, False)
    d.save(OUT + "w07b-state-notation.svg")


# --------------------------------------------------------------------------
def booking_machine():
    d = Diagram(760, 460, title="The Pulse Fitness Booking state machine",
                desc="Seven states and eight transitions. An initial dot enters Requested. Requested goes to "
                     "Confirmed on capacityChecked when seats are available and to Waitlisted on capacityChecked "
                     "when the class is full. Waitlisted goes to Confirmed on spotOpened when the booking is next in "
                     "line and to Cancelled on memberCancels. Confirmed goes to CheckedIn on checkIn on class day "
                     "before class end, to Cancelled on memberCancels before class start, and to NoShow on classEnds "
                     "when never checked in. CheckedIn goes to Completed on classEnds. Completed, Cancelled and "
                     "NoShow are terminal states marked with a small bullseye.")
    W, H = 126, 56
    d.initial(40, 16, 7)
    rbox(d, 24, 40, W, H, "Requested")
    rbox(d, 316, 40, W, H, "Confirmed")
    rbox(d, 608, 40, W, H, "CheckedIn")
    rbox(d, 24, 190, W, H, "Waitlisted")
    rbox(d, 608, 190, W, H, "Completed", terminal=True)
    rbox(d, 316, 340, W, H, "Cancelled", terminal=True)
    rbox(d, 470, 340, W, H, "NoShow", terminal=True)
    # initial
    path(d, [(40, 23), (40, 40)])
    # Requested -> Confirmed
    path(d, [(150, 80), (316, 80)])
    mono(d, 233, 58, "capacityChecked", "middle")
    mono(d, 233, 72, "[seats available]", "middle")
    # Confirmed -> CheckedIn
    path(d, [(442, 80), (608, 80)])
    mono(d, 525, 44, "checkIn", "middle")
    mono(d, 525, 58, "[on class day,", "middle")
    mono(d, 525, 72, "before class end]", "middle")
    # Requested -> Waitlisted
    path(d, [(70, 96), (70, 190)])
    mono(d, 80, 138, "capacityChecked")
    mono(d, 80, 152, "[class full]")
    # Waitlisted -> Confirmed
    path(d, [(150, 204), (316, 94)])
    mono(d, 232, 188, "spotOpened")
    mono(d, 232, 202, "[next in line]")
    # Waitlisted -> Cancelled
    path(d, [(70, 246), (70, 368), (316, 368)])
    mono(d, 80, 308, "memberCancels")
    # Confirmed -> Cancelled
    path(d, [(360, 96), (360, 340)])
    mono(d, 350, 250, "memberCancels", "end")
    mono(d, 350, 266, "[before class start]", "end")
    # Confirmed -> NoShow
    path(d, [(420, 96), (520, 340)])
    mono(d, 504, 270, "classEnds")
    mono(d, 504, 286, "[never checked in]")
    # CheckedIn -> Completed
    path(d, [(671, 96), (671, 190)])
    mono(d, 681, 142, "classEnds")
    # legend
    d.rect(24, 420, 712, 30, "dg-note", rx=6)
    txt(d, 380, 440, "Five events across seven states give 35 state and event pairs. Seven pairs have a transition (eight "
        "transitions in all).", "middle", "dg-text", 12, None, False)
    d.save(OUT + "w07b-booking-state-machine.svg")


# --------------------------------------------------------------------------
def pair_grid():
    d = Diagram(760, 352, title="State and event pairs of the Booking state machine",
                desc="A grid with the seven Booking states as rows and the five events capacityChecked, spotOpened, "
                     "memberCancels, checkIn and classEnds as columns. Seven cells are shaded because the pair has at "
                     "least one transition: Requested with capacityChecked has two guarded transitions to Confirmed "
                     "and Waitlisted; Waitlisted with spotOpened goes to Confirmed; Waitlisted with memberCancels goes "
                     "to Cancelled; Confirmed with memberCancels goes to Cancelled; Confirmed with checkIn goes to "
                     "CheckedIn; Confirmed with classEnds goes to NoShow; CheckedIn with classEnds goes to Completed. "
                     "The other 28 cells are blank, meaning the event is discarded in that state.")
    events = ["capacityChecked", "spotOpened", "memberCancels", "checkIn", "classEnds"]
    states = ["Requested", "Confirmed", "Waitlisted", "CheckedIn", "Completed", "Cancelled", "NoShow"]
    cells = {
        ("Requested", "capacityChecked"): ["Confirmed [g]", "Waitlisted [g]"],
        ("Waitlisted", "spotOpened"): ["Confirmed [g]"],
        ("Waitlisted", "memberCancels"): ["Cancelled"],
        ("Confirmed", "memberCancels"): ["Cancelled [g]"],
        ("Confirmed", "checkIn"): ["CheckedIn [g]"],
        ("Confirmed", "classEnds"): ["NoShow [g]"],
        ("CheckedIn", "classEnds"): ["Completed"],
    }
    x0, y0, rw, cw = 14, 14, 112, 126
    d.rect(x0, y0, rw, 34, "dg-lane-head", rx=0)
    txt(d, x0 + rw / 2, y0 + 22, "State", "middle", "dg-text", 13, 700, False)
    for j, e in enumerate(events):
        x = x0 + rw + j * cw
        d.rect(x, y0, cw, 34, "dg-lane-head", rx=0)
        txt(d, x + cw / 2, y0 + 22, e, "middle", "dg-mono", 12, None, False)
    y = y0 + 34
    for s in states:
        h = 46 if s == "Requested" else 34
        d.rect(x0, y, rw, h, "dg-lane-head", rx=0)
        txt(d, x0 + rw / 2, y + h / 2 + 4, s, "middle", "dg-text", 13, 600, False)
        for j, e in enumerate(events):
            x = x0 + rw + j * cw
            c = cells.get((s, e))
            d.rect(x, y, cw, h, "dg-accent" if c else "dg-lane", rx=0)
            if c:
                for k, line in enumerate(c):
                    ty = y + h / 2 + 4 - (len(c) - 1) * 7 + k * 14
                    txt(d, x + cw / 2, ty, line, "middle", "dg-text", 12, None, False)
        y += h
    txt(d, 14, y + 22, "Shaded: the pair has a transition. [g] means the transition is guarded and fires only when its guard is true.",
        "start", "dg-muted", 12, None, False)
    txt(d, 14, y + 40, "Blank: the state has no transition for that event, so the event is discarded (35 pairs, 7 shaded, 28 blank).",
        "start", "dg-muted", 12, None, False)
    d.save(OUT + "w07b-event-state-grid.svg")


# --------------------------------------------------------------------------
def membership_machine():
    d = Diagram(760, 636, title="The Pulse Fitness Membership state machine",
                desc="Five states: Pending, Active, Frozen, PastDue and Cancelled. An initial dot enters Pending with "
                     "the effect create record. Pending goes to Active on paymentApproved with effect set startDate, "
                     "and to Cancelled on paymentDeclined. Active holds three internal transitions: changeTier sets "
                     "the tier, paymentApproved extends endDate, and freezeRequested with bookings ahead refuses the "
                     "request. Active goes to Frozen on freezeRequested when there are no bookings ahead, to PastDue "
                     "on paymentDeclined, and to Cancelled on memberCancels. Frozen returns to Active on unfreeze with effect resume billing and "
                     "goes to Cancelled on memberCancels; Frozen defers changeTier. PastDue returns to Active on "
                     "paymentApproved and goes to Cancelled on graceExpired or memberCancels. Cancelled is terminal "
                     "and its entry action sets endDate.")
    # states
    d.initial(120, 75, 8)
    rbox(d, 320, 40, 200, 70, "Pending", ["entry / authorize payment"])
    rbox(d, 300, 190, 250, 156, "Active", [
        "entry / enable booking",
        "exit  / disable booking",
        "changeTier / set tier",
        "paymentApproved / extend endDate",
        "freezeRequested [bookings ahead]",
        "  / refuse, list the bookings"])
    rbox(d, 300, 430, 250, 110, "Frozen", [
        "entry / pause billing",
        "do    / show freeze notice",
        "exit  / log freeze end",
        "defer / changeTier"])
    rbox(d, 8, 200, 172, 94, "PastDue", [
        "entry / notify member",
        "do    / retry the charge",
        "exit  / stop retries"])
    rbox(d, 650, 240, 100, 84, "Cancelled", ["entry /", "set endDate"], terminal=True)
    # initial transition
    path(d, [(128, 75), (320, 75)])
    mono(d, 224, 64, "/ create record", "middle")
    # Pending -> Active
    path(d, [(420, 110), (420, 190)])
    mono(d, 430, 144, "paymentApproved")
    mono(d, 430, 160, "/ set startDate")
    # Pending -> Cancelled
    path(d, [(520, 75), (700, 75), (700, 240)])
    mono(d, 610, 66, "paymentDeclined", "middle")
    # Active -> Frozen
    path(d, [(340, 346), (340, 430)])
    mono(d, 350, 372, "freezeRequested")
    mono(d, 350, 388, "[no bookings ahead]")
    mono(d, 350, 404, "/ log freeze start")
    # Frozen -> Active
    path(d, [(530, 430), (530, 346)])
    mono(d, 540, 380, "unfreeze")
    mono(d, 540, 396, "/ resume billing")
    # Active -> PastDue and back
    path(d, [(300, 222), (180, 222)])
    mono(d, 240, 214, "paymentDeclined", "middle")
    path(d, [(180, 268), (300, 268)])
    mono(d, 240, 262, "paymentApproved", "middle")
    # Active -> Cancelled
    path(d, [(550, 280), (650, 280)])
    mono(d, 600, 270, "memberCancels", "middle")
    # Frozen -> Cancelled
    path(d, [(550, 500), (672, 500), (672, 324)])
    mono(d, 611, 492, "memberCancels", "middle")
    # PastDue -> Cancelled
    path(d, [(94, 294), (94, 604), (728, 604), (728, 324)])
    mono(d, 400, 596, "graceExpired, memberCancels", "middle")
    d.save(OUT + "w07b-membership-state-machine.svg")


if __name__ == "__main__":
    state_notation()
    booking_machine()
    pair_grid()
    membership_machine()
    print("wrote 4 diagrams")
