"""Generate the Week 14 Lecture B diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w14b_diagrams.py
"""
import sys
from xml.sax.saxutils import escape

sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"
HALO = "paint-order:stroke;stroke:var(--surface);stroke-width:4px;stroke-linejoin:round;"


def txt(d, x, y, s, anchor="middle", cls="dg-text", size=12, weight=None):
    st = f"font-size:{size}px;" + HALO + (f"font-weight:{weight};" if weight else "")
    d._add(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}" style="{st}">{escape(s)}</text>')


def label(d, x, y, lines, anchor="middle", size=12, lh=14):
    for i, s in enumerate(lines):
        txt(d, x, y + i * lh, s, anchor, size=size)


def path(d, pts):
    d._marker("open")
    p = "M" + " L".join(f"{x} {y}" for x, y in pts)
    d._add(f'<path class="dg-line" d="{p}" marker-end="url(#m-open)"/>')


def terminal(d, x, y, w, h, name):
    """Named final state: a state box with a small bullseye in the corner."""
    hd = d.state(x, y, w, h, name)
    cx, cy = x + w - 14, y + 14
    d._add(f'<circle class="dg-box" cx="{cx}" cy="{cy}" r="6.5"/>')
    d._add(f'<circle class="dg-filled" cx="{cx}" cy="{cy}" r="3"/>')
    return hd


# --------------------------------------------------------------------------
def lifecycle():
    d = Diagram(760, 392, title="Defect lifecycle state machine",
                desc="Pulse Fitness defect lifecycle as a UML state machine. An initial dot leads into New. New goes to "
                     "Open on triage with guard reproduced and valid, and the effect sets severity, priority and owner. "
                     "New goes to Rejected on triage with guard works as designed or cannot reproduce. New goes to "
                     "Duplicate on triage with guard matches an existing defect. Open goes to Fixed on fixDelivered. "
                     "Fixed goes to Closed on retest with guard build passes. Fixed returns to Open on retest with guard "
                     "build still fails, and the effect adds one to the reopen count. Open goes to Deferred on "
                     "deferDecision with guard severity is not Critical. Deferred returns to Open on reschedule. "
                     "Rejected returns to Open on dispute with guard new evidence. Closed and Duplicate are final states.")
    d.initial(12, 190)
    path(d, [(20, 190), (30, 190)])
    d.state(30, 165, 90, 50, "New")
    d.state(290, 165, 110, 50, "Open")
    d.state(520, 165, 110, 50, "Fixed")
    d.state(200, 34, 110, 46, "Rejected")
    d.state(290, 300, 110, 46, "Deferred")
    terminal(d, 520, 300, 110, 46, "Closed")
    terminal(d, 30, 300, 110, 46, "Duplicate")
    # New -> Open
    path(d, [(120, 190), (290, 190)])
    label(d, 205, 154, ["triage [reproduced and valid]"])
    label(d, 205, 168, ["/ set severity, priority, owner"], size=12)
    # New -> Rejected
    path(d, [(100, 165), (210, 80)])
    label(d, 192, 30, ["triage [works as designed,", "or cannot reproduce]", "/ record the reason"], "end")
    # Rejected -> Open
    path(d, [(290, 80), (310, 165)])
    label(d, 322, 42, ["dispute [new evidence]", "/ attach the evidence"], "start")
    # New -> Duplicate
    path(d, [(75, 215), (75, 300)])
    label(d, 85, 250, ["triage [matches an", "existing defect]", "/ link the original"], "start")
    # Open -> Fixed
    path(d, [(400, 190), (520, 190)])
    label(d, 460, 176, ["fixDelivered"])
    label(d, 460, 208, ["/ record the build"], size=12)
    # Fixed -> Open (retest fails)
    path(d, [(575, 165), (575, 118), (345, 118), (345, 165)])
    label(d, 460, 94, ["retest [build still fails]", "/ reopen count + 1, note the failing step"])
    # Fixed -> Closed
    path(d, [(575, 215), (575, 300)])
    label(d, 585, 250, ["retest [build passes]", "/ record build and tester"], "start")
    # Open -> Deferred
    path(d, [(375, 215), (375, 300)])
    label(d, 385, 244, ["deferDecision", "[severity is not Critical]", "/ record release, approver"], "start")
    # Deferred -> Open
    path(d, [(315, 300), (315, 215)])
    label(d, 305, 252, ["reschedule", "/ re-rank"], "end")
    d.text(30, 376, "Bullseye in a corner: a final state. Duplicate and Closed have no outgoing transitions. Rejected can be disputed.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w14b-defect-lifecycle.svg")


# --------------------------------------------------------------------------
def booking_grid():
    states = ["Requested", "Confirmed", "Waitlisted", "CheckedIn", "Completed", "Cancelled", "NoShow"]
    events = ["capacityChecked", "spotOpened", "memberCancels", "checkIn", "classEnds"]
    # (state, event) -> list of (number, target)
    cells = {
        ("Requested", "capacityChecked"): [(1, "Confirmed"), (2, "Waitlisted")],
        ("Waitlisted", "spotOpened"): [(3, "Confirmed")],
        ("Waitlisted", "memberCancels"): [(4, "Cancelled")],
        ("Confirmed", "memberCancels"): [(5, "Cancelled")],
        ("Confirmed", "checkIn"): [(6, "CheckedIn")],
        ("Confirmed", "classEnds"): [(7, "NoShow")],
        ("CheckedIn", "classEnds"): [(8, "Completed")],
    }
    guards = {
        1: "Requested to Confirmed on capacityChecked [seats available]",
        2: "Requested to Waitlisted on capacityChecked [class full]",
        3: "Waitlisted to Confirmed on spotOpened [next in line]",
        4: "Waitlisted to Cancelled on memberCancels",
        5: "Confirmed to Cancelled on memberCancels [before class start]",
        6: "Confirmed to CheckedIn on checkIn [on class day, before class end]",
        7: "Confirmed to NoShow on classEnds [never checked in]",
        8: "CheckedIn to Completed on classEnds",
    }
    W, H = 760, 540
    d = Diagram(W, H, title="Booking state and event grid for test design",
                desc="A grid of the seven Booking states against the five Booking events, thirty-five state and event "
                     "pairs. Seven pairs have a transition and are shaded: Requested with capacityChecked has two "
                     "guarded transitions, Waitlisted with spotOpened, Waitlisted with memberCancels, Confirmed with "
                     "memberCancels, Confirmed with checkIn, Confirmed with classEnds, and CheckedIn with classEnds. "
                     "The other twenty-eight pairs have no transition, so each needs a test that expects rejection "
                     "and an unchanged state. A numbered key below lists the eight transitions with their guards.")
    x0, y0, rw, cw, ch = 20, 12, 108, 126, 36
    # header
    for j, e in enumerate(events):
        d.text(x0 + rw + j * cw + cw / 2, y0 + 23, e, "dg-mono", size=12)
    d.text(x0 + rw / 2, y0 + 23, "State", "dg-muted", size=12)
    for i, s in enumerate(states):
        y = y0 + ch + i * ch
        d.text(x0 + rw / 2, y + 23, s, "dg-mono", size=12)
        for j, e in enumerate(events):
            x = x0 + rw + j * cw
            tr = cells.get((s, e))
            if tr:
                d.rect(x + 2, y + 2, cw - 4, ch - 4, "dg-accent", rx=4)
                for k, (n, tgt) in enumerate(tr):
                    if len(tr) == 1:
                        d.text(x + cw / 2, y + 23, f"{n}: to {tgt}", size=12, weight=600)
                    else:
                        d.text(x + cw / 2, y + 15 + k * 13, f"{n}: to {tgt}", size=12, weight=600)
            else:
                d.rect(x + 2, y + 2, cw - 4, ch - 4, "dg-box", rx=4)
                d.text(x + cw / 2, y + 23, "reject", "dg-muted", size=12)
    # legend / key
    ky = y0 + ch * 8 + 30
    d.line(20, ky - 16, 740, ky - 16, "dg-dash")
    d.text(20, ky, "Key to the eight transitions (shaded cells)", "dg-text", "start", size=13, weight=700)
    for n in range(1, 9):
        d.text(20, ky + 22 + (n - 1) * 18, f"{n}   {guards[n]}", "dg-text", "start", size=12)
    d.text(20, ky + 22 + 8 * 18 + 8, "7 shaded pairs have a transition and 28 grey pairs have none: 7 + 28 = 35 pairs. "
           "Every grey pair is a negative test.", "dg-muted", "start", size=12)
    d.save(OUT + "w14b-booking-test-grid.svg")


# --------------------------------------------------------------------------
def severity_priority():
    d = Diagram(760, 400, title="Severity and priority are different questions",
                desc="A two by two grid. The vertical axis is severity, the impact of the failure, low at the bottom and "
                     "high at the top. The horizontal axis is priority, how soon the business wants it fixed, low on the "
                     "left and high on the right. High severity and high priority: a waitlisted member is not promoted "
                     "when a seat opens, fix now. High severity and low priority: the utilization report crashes for a "
                     "studio with no classes yet, such as Northside before it opens, schedule it. Low severity and high "
                     "priority: the studio name is misspelled in the confirmation email the week before launch, fix "
                     "before launch. Low severity and low priority: a wording difference between an email subject and "
                     "the screens, defer it.")
    gx, gy, cw, chh = 110, 30, 300, 150
    quads = [
        (0, 0, "dg-warn", "High severity, low priority", "Schedule it",
         ["Utilization report crashes for a", "studio with no classes yet", "(Northside before it opens)"]),
        (1, 0, "dg-bad", "High severity, high priority", "Fix now",
         ["Waitlisted member is not promoted", "when a Confirmed member cancels", "(FR-03 fails)"]),
        (0, 1, "dg-box", "Low severity, low priority", "Defer or backlog",
         ["Email subject says Wait-listed,", "screens say Waitlisted"]),
        (1, 1, "dg-accent", "Low severity, high priority", "Fix before launch",
         ["Studio name misspelled in the", "confirmation email the week", "before go-live"]),
    ]
    for cx_, cy_, cls, head, act, ex in quads:
        x, y = gx + cx_ * cw, gy + cy_ * chh
        d.rect(x + 3, y + 3, cw - 6, chh - 6, cls, rx=8)
        d.text(x + cw / 2, y + 30, head, weight=700, size=14)
        d.text(x + cw / 2, y + 52, act, "dg-muted", size=13)
        for k, s in enumerate(ex):
            d.text(x + cw / 2, y + 84 + k * 18, s, size=13)
    d.text(gx + cw, gy + 2 * chh + 24, "Priority: how soon the business wants it fixed", "dg-text", size=13, weight=600)
    d.text(gx + cw / 2, gy + 2 * chh + 44, "lower", "dg-muted", size=12)
    d.text(gx + 1.5 * cw, gy + 2 * chh + 44, "higher", "dg-muted", size=12)
    d._add(f'<text class="dg-text" x="30" y="{gy + chh}" text-anchor="middle" transform="rotate(-90 30 {gy + chh})" '
           f'style="font-size:13px;font-weight:600">Severity: impact of the failure</text>')
    d._add(f'<text class="dg-muted" x="84" y="{gy + chh / 2}" text-anchor="middle" style="font-size:12px">higher</text>')
    d._add(f'<text class="dg-muted" x="84" y="{gy + 1.5 * chh}" text-anchor="middle" style="font-size:12px">lower</text>')
    d.save(OUT + "w14b-severity-priority.svg")


if __name__ == "__main__":
    lifecycle()
    booking_grid()
    severity_priority()
