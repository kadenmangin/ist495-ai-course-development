"""Generate the Week 7 Lecture B diagrams (state machine diagrams). Run from the repo root:
    python3 course/lectures/diagrams/src/w07b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The five figures are: the anatomy of a state machine diagram, a login machine with
lockout, the Booking state machine, the Membership state machine, and a generic web
order machine used for contrast. A few small local helpers (txt, label, path, badge,
terminal) wrap the toolkit so each diagram needs only a few lines per transition.
Coordinates are pixel positions on each diagram's own canvas, so changing a number
moves or resizes a shape.
"""
import sys
from xml.sax.saxutils import escape

# Make the shared drawing toolkit (scripts/site/svgkit.py) importable. The script is meant
# to be run from the repository root, so this relative path points at it.
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

# Folder (relative to the repo root) where the finished SVG files are written.
OUT = "course/lectures/diagrams/"
# CSS for the halo: paint the stroke behind the glyphs in the page background color (4px wide, rounded joins).
HALO = "paint-order:stroke;stroke:var(--surface);stroke-width:4px;stroke-linejoin:round;"


def txt(d, x, y, s, anchor="middle", cls="dg-text", size=12, weight=None, halo=True):
    # Build the inline style: font size, optional halo, optional font weight.
    """Draw one text label as raw SVG, optionally with a "halo" (a background-colored outline) so it stays readable where it crosses a line."""
    st = f"font-size:{size}px;" + (HALO if halo else "") + (f"font-weight:{weight};" if weight else "")
    d._add(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}" style="{st}">{escape(s)}</text>')


def label(d, x, y, lines, anchor="middle", size=12, lh=14):
    """Draw several centered text lines starting at (x, y), `lh` pixels apart, each with a halo."""
    for i, s in enumerate(lines):
        txt(d, x, y + i * lh, s, anchor, size=size)


def path(d, pts, dash=False):
    # Make sure the open-arrowhead definition exists in the SVG before referring to it below.
    """Draw a transition: a polyline through the given points ending in an open arrowhead (dashed if dash is True)."""
    d._marker("open")
    cls = "dg-dash" if dash else "dg-line"
    # SVG path data: "M" = move to the first point, then "L" = line to each next point.
    p = "M" + " L".join(f"{x} {y}" for x, y in pts)
    d._add(f'<path class="{cls}" d="{p}" marker-end="url(#m-open)"/>')


def badge(d, x, y, n):
    """Draw a small numbered circle used to refer to a part of the diagram from the legend."""
    d._add(f'<circle class="dg-accent" cx="{x}" cy="{y}" r="9"/>')
    d.text(x, y + 4, str(n), size=11, weight=700)


def terminal(d, x, y, w, h, name):
    """Named terminal state: a state with no outgoing transitions, marked with a small final bullseye."""
    hd = d.state(x, y, w, h, name)
    # Position of the small bullseye in the top-right corner of the state box.
    cx, cy = x + w - 14, y + 14
    d._add(f'<circle class="dg-box" cx="{cx}" cy="{cy}" r="6.5"/>')
    d._add(f'<circle class="dg-filled" cx="{cx}" cy="{cy}" r="3"/>')
    return hd


def notation():
    """Draw a labelled example (Active to Frozen) with a legend explaining states, transition labels and internal activities."""
    d = Diagram(760, 372, title="Anatomy of a state machine diagram",
                desc="A Pulse Fitness membership excerpt. A state named Active has a transition labelled "
                     "freezeRequested, guard no bookings ahead, effect log the request, into a state named Frozen. "
                     "Frozen shows four internal activities: entry pause billing, do show frozen notice at check-in, "
                     "exit clear the frozen notice, and defer changeTier. A legend explains states, transition labels, "
                     "internal activities, the initial pseudostate (filled dot) and the final pseudostate (bullseye).")
    a = d.state(30, 70, 150, 56, "Active")
    f = d.state(440, 40, 300, 112, "Frozen",
                internal=("entry / pause billing", "do / show frozen notice at check-in",
                          "exit / clear the frozen notice", "defer / changeTier"))
    path(d, [(180, 98), (440, 98)])
    label(d, 310, 54, ["freezeRequested", "[no bookings ahead]", "/ log the request"])
    badge(d, 36, 62, 1)
    badge(d, 310, 28, 2)
    badge(d, 728, 48, 3)
    d.text(30, 168, "An excerpt of the Membership machine (full version later in the lecture).", "dg-muted", "start", size=12)
    # Legend below the diagram; numbered badges match the badges drawn on the example.
    # legend
    y0 = 206
    d.line(30, y0 - 18, 730, y0 - 18, "dg-dash")
    items = [
        (1, "State: a rounded box named for a condition that holds for an interval of time."),
        (2, "Transition label: event [guard] / effect. The event triggers it, the guard must be true, the effect runs."),
        (3, "Internal activities: entry runs on arrival, do runs while there, exit runs on leaving, defer parks events."),
    ]
    for i, (n, s) in enumerate(items):
        badge(d, 40, y0 + i * 30 - 4, n)
        d.text(58, y0 + i * 30, s, "dg-text", "start", size=13)
    # Initial pseudostate: a solid dot.
    d._add(f'<circle class="dg-filled" cx="40" cy="{y0 + 94}" r="8"/>')
    d.text(58, y0 + 98, "Initial pseudostate: a filled dot with one unlabelled arrow to the first state.", "dg-text", "start", size=13)
    # Final pseudostate: a ring around a solid dot (a bullseye).
    d._add(f'<circle class="dg-box" cx="40" cy="{y0 + 126}" r="11"/><circle class="dg-filled" cx="40" cy="{y0 + 126}" r="6.5"/>')
    d.text(58, y0 + 130, "Final pseudostate: a bullseye; the object's life is over and nothing leaves it.", "dg-text", "start", size=13)
    d.save(OUT + "w07b-state-notation.svg")


def login():
    """Draw a login state machine with a three-strikes lockout and timeouts."""
    d = Diagram(760, 362, title="Login state machine with lockout",
                desc="Four states. LoggedOut (initial) moves to Authenticating on submitCredentials. Authenticating has "
                     "do verify credentials and three completion transitions: valid goes to LoggedIn; invalid with fewer "
                     "than two earlier failures returns to LoggedOut with the failure count plus one and an error; invalid with two "
                     "or more earlier failures (the third bad attempt) goes to Locked. Locked returns to LoggedOut after fifteen minutes or on "
                     "adminUnlock. LoggedIn returns to LoggedOut on logout or after thirty minutes idle.")
    d.initial(22, 172)
    lo = d.state(50, 142, 110, 60, "LoggedOut")
    au = d.state(310, 126, 170, 64, "Authenticating", internal=("do / verify credentials",))
    li = d.state(610, 126, 120, 64, "LoggedIn")
    lk = d.state(300, 12, 190, 64, "Locked", internal=("entry / email the member",))
    path(d, [(30, 172), (50, 172)])
    path(d, [(160, 166), (310, 166)])
    label(d, 235, 156, ["submitCredentials"])
    path(d, [(480, 158), (610, 158)])
    label(d, 545, 140, ["[valid]", "/ reset failures"])
    # The failure count starts at 0, so "failures < 2" means this was the first or second bad attempt.
    # invalid, fewer than three attempts: back to LoggedOut underneath
    path(d, [(395, 190), (395, 258), (140, 258), (140, 202)])
    label(d, 268, 250, ["[invalid and failures < 2]"])
    label(d, 268, 276, ["/ failures + 1, show an error"])
    # "failures >= 2" means two earlier failures: this is the third bad attempt, so lock the account.
    # invalid, three or more: to Locked
    path(d, [(395, 126), (395, 76)])
    label(d, 405, 100, ["[invalid and failures >= 2] / lock the account"], "start")
    # A time event, after(15 minutes), or an administrator action unlocks the account.
    # Locked back to LoggedOut
    path(d, [(300, 44), (90, 44), (90, 142)])
    label(d, 200, 22, ["after(15 minutes), or adminUnlock", "/ reset failures"])
    # Long return path along the bottom: LoggedIn goes back to LoggedOut.
    # logout / timeout
    path(d, [(670, 190), (670, 318), (80, 318), (80, 202)])
    label(d, 375, 311, ["logout, or after(30 minutes) idle"])
    d.text(18, 338, "Transitions with no event, only guards, are completion transitions: they fire when do ends.",
           "dg-muted", "start", size=12)
    d.text(18, 354, "failures counts earlier bad attempts. Time values are illustrative.", "dg-muted", "start", size=12)
    d.save(OUT + "w07b-login-lockout.svg")


def booking():
    """Draw the canonical Pulse Fitness Booking state machine with three terminal states."""
    d = Diagram(760, 470, title="Booking state machine",
                desc="Canonical Pulse Fitness Booking state machine. Initial dot into Requested. Requested to Confirmed "
                     "on capacityChecked guard seats available. Requested to Waitlisted on capacityChecked guard class "
                     "full. Waitlisted to Confirmed on spotOpened guard next in line. Waitlisted to Cancelled on "
                     "memberCancels. Confirmed to Cancelled on memberCancels guard before class start. Confirmed to "
                     "CheckedIn on checkIn guard on class day, before class end. Confirmed to NoShow on classEnds "
                     "guard never checked in. CheckedIn to Completed on classEnds. Completed, Cancelled and NoShow are "
                     "terminal states with no outgoing transitions.")
    # State boxes first, then transitions. A terminal state has a small bullseye and no outgoing arrows.
    d.initial(24, 103)
    d.state(70, 76, 112, 54, "Requested")
    d.state(300, 76, 112, 54, "Confirmed")
    d.state(600, 76, 112, 54, "CheckedIn")
    d.state(70, 236, 112, 54, "Waitlisted")
    terminal(d, 210, 386, 112, 54, "Cancelled")
    terminal(d, 436, 386, 112, 54, "NoShow")
    terminal(d, 600, 236, 112, 54, "Completed")
    path(d, [(32, 103), (70, 103)])
    # Requested -> Confirmed
    path(d, [(182, 103), (300, 103)])
    label(d, 241, 74, ["capacityChecked", "[seats available]"])
    # Requested -> Waitlisted
    path(d, [(126, 130), (126, 236)])
    label(d, 118, 176, ["capacityChecked", "[class full]"], "end")
    # Waitlisted -> Confirmed
    path(d, [(172, 236), (318, 130)])
    label(d, 225, 183, ["spotOpened", "[next in line]"], "end")
    # Waitlisted -> Cancelled
    path(d, [(126, 290), (126, 413), (210, 413)])
    label(d, 118, 350, ["memberCancels"], "end")
    # Confirmed -> Cancelled
    path(d, [(346, 130), (284, 386)])
    label(d, 305, 300, ["memberCancels", "[before class start]"], "end")
    # Confirmed -> NoShow
    path(d, [(392, 130), (392, 413), (436, 413)])
    label(d, 402, 250, ["classEnds", "[never checked in]"], "start")
    # Confirmed -> CheckedIn
    path(d, [(412, 103), (600, 103)])
    label(d, 506, 56, ["checkIn", "[on class day,", "before class end]"])
    # CheckedIn -> Completed
    path(d, [(656, 130), (656, 236)])
    label(d, 664, 186, ["classEnds"], "start")
    d.text(30, 456, "Small bullseye in a corner: a terminal (final) state. Completed, Cancelled and NoShow have no outgoing transitions.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w07b-booking-state-machine.svg")


def membership():
    """Draw the Membership lifecycle: Pending, Active, Frozen, PastDue and Cancelled, with internal transitions."""
    d = Diagram(760, 490, title="Membership state machine",
                desc="Pulse Fitness Membership lifecycle. Initial dot into Pending. Pending to Active on paymentCleared; "
                     "Pending to Cancelled on signupExpired after 24 hours. Active to Frozen on freezeRequested guard no "
                     "bookings ahead. Frozen to Active on unfreeze. Active to PastDue on renewalFailed. PastDue to "
                     "Active on paymentCleared. Active, Frozen and PastDue to Cancelled on cancelRequested; PastDue to "
                     "Cancelled also on graceEnds. Active has internal transitions renewalCharged, changeTier with guard "
                     "tier differs, and freezeRequested with guard bookings ahead. Frozen and PastDue defer changeTier. Effects: unfreeze resumes billing; paymentCleared from PastDue records the payment; "
                     "every route into Cancelled stops billing and cancels future bookings.")
    # Internal activities listed inside a state (entry, do, exit, defer) happen without leaving that state.
    d.initial(60, 78)
    d.state(130, 50, 120, 56, "Pending")
    d.state(10, 170, 300, 140, "Active",
            internal=("entry / enable booking and check-in", "exit / disable booking and check-in",
                      "renewalCharged / extend end date", "changeTier [tier differs] / re-price",
                      "freezeRequested [bookings ahead] / refuse"))
    d.state(450, 50, 190, 104, "Frozen",
            internal=("entry / pause billing", "do / show frozen notice", "exit / clear frozen notice",
                      "defer / changeTier"))
    d.state(450, 330, 190, 104, "PastDue",
            internal=("entry / email member", "do / retry the card daily", "exit / clear the notice",
                      "defer / changeTier"))
    terminal(d, 650, 215, 100, 56, "Cancelled")
    path(d, [(68, 78), (130, 78)])
    # Pending -> Active
    path(d, [(190, 106), (190, 170)])
    label(d, 182, 134, ["paymentCleared", "/ issue card"], "end")
    # Routed above the diagram so it does not cross other transitions.
    # Pending -> Cancelled (time event along the top lane)
    path(d, [(190, 50), (190, 22), (735, 22), (735, 215)])
    label(d, 462, 16, ["signupExpired: after(24 hours)"])
    # Active -> Frozen
    path(d, [(310, 180), (450, 102)])
    label(d, 372, 96, ["freezeRequested", "[no bookings ahead]", "/ log the request"], "end")
    # Frozen -> Active
    path(d, [(470, 154), (310, 200)])
    label(d, 330, 216, ["unfreeze / resume billing"], "start")
    # Active -> PastDue
    path(d, [(310, 292), (450, 395)])
    label(d, 375, 378, ["renewalFailed"])
    # PastDue -> Active
    path(d, [(450, 345), (310, 270)])
    label(d, 402, 296, ["paymentCleared", "/ record the payment"], "start")
    # Active -> Cancelled
    path(d, [(310, 243), (650, 243)])
    label(d, 480, 236, ["cancelRequested / stop billing, cancel future bookings"])
    # Frozen -> Cancelled
    path(d, [(640, 140), (672, 215)])
    label(d, 655, 186, ["cancelRequested"], "end")
    # PastDue -> Cancelled
    path(d, [(640, 345), (690, 271)])
    label(d, 655, 300, ["graceEnds,", "cancelRequested"], "end")
    d.text(10, 462, "Internal transitions (in the Active box) stay in the state: no exit or entry runs. Time values are illustrative.",
           "dg-muted", "start", size=12)
    d.text(10, 480, "Every cancelRequested or graceEnds transition into Cancelled has the same effect: stop billing, cancel future bookings.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w07b-membership-state-machine.svg")


def order():
    """Draw a generic web-order state machine that shows a deferred event (cancel during packing)."""
    d = Diagram(760, 362, title="Generic web order state machine with a deferred event",
                desc="A retail order, shown for contrast with Pulse Fitness. Placed (initial) moves to Paid on "
                     "paymentAuthorized, and to Cancelled on paymentDeclined or customerCancels. Paid moves to Packing "
                     "on warehouseAccepts, or to Cancelled on customerCancels with a refund. Packing has do pick and "
                     "pack the items and defers customerCancels; when packing finishes it moves to Shipped. Shipped "
                     "moves to Delivered on carrierConfirms, or to Cancelled on customerCancels with guard parcel not "
                     "yet scanned, recalling the parcel and refunding. Delivered and Cancelled are terminal.")
    # A retail order, drawn for contrast with the gym's own state machines.
    d.initial(14, 80)
    d.state(40, 55, 110, 50, "Placed")
    d.state(270, 55, 110, 50, "Paid")
    d.state(500, 40, 200, 80, "Packing", internal=("do / pick and pack the items", "defer / customerCancels"))
    d.state(540, 224, 140, 52, "Shipped")
    terminal(d, 290, 230, 110, 46, "Delivered")
    terminal(d, 40, 230, 110, 46, "Cancelled")
    path(d, [(22, 80), (40, 80)])
    path(d, [(150, 80), (270, 80)])
    label(d, 210, 70, ["paymentAuthorized"])
    path(d, [(380, 80), (500, 80)])
    label(d, 440, 70, ["warehouseAccepts"])
    path(d, [(95, 105), (95, 230)])
    label(d, 103, 160, ["paymentDeclined,", "customerCancels"], "start")
    path(d, [(300, 105), (150, 238)])
    label(d, 262, 183, ["customerCancels", "/ refund the payment"], "start")
    path(d, [(610, 120), (610, 224)])
    # A transition with no event label fires automatically when the "do" activity finishes.
    label(d, 618, 170, ["(no event) when the", "do activity finishes"], "start")
    path(d, [(540, 250), (400, 250)])
    label(d, 470, 242, ["carrierConfirms"])
    path(d, [(640, 276), (640, 318), (95, 318), (95, 276)])
    label(d, 370, 312, ["customerCancels [parcel not yet scanned] / recall it, refund"])
    d.text(30, 338, "A cancel request made during Packing waits in the pool and is handled in Shipped.", "dg-muted", "start", size=12)
    d.text(30, 354, "If the parcel was already scanned, the guard is false and the event is discarded.", "dg-muted", "start", size=12)
    d.save(OUT + "w07b-order-lifecycle.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    notation()
    login()
    booking()
    membership()
    order()
    print("wrote 5 diagrams")
