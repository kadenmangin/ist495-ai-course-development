"""Generate the Lecture 12B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w12b_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def fit(s, width, size=12):
    if len(s) * size * 0.56 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px at {size}px): {s}")


def label(d, cx, y, s, width, size=12, cls="dg-text", weight=None):
    fit(s, width, size)
    d.text(cx, y, s, cls, size=size, weight=weight)


def left(d, x, y, s, width, size=12, cls="dg-text", weight=None):
    fit(s, width, size)
    d.text(x, y, s, cls, "start", size=size, weight=weight)


# ------------------------------------------------------------ fidelity ladder ---
def fidelity_ladder():
    d = Diagram(760, 352, title="The same Pulse Fitness screen at low, mid and high fidelity",
                desc="Three phone screens side by side showing the Book a Class list for the Riverside studio. "
                     "The low-fidelity frame uses dashed boxes, grey placeholder bars and only button labels. "
                     "The mid-fidelity frame uses real class names, times, seat counts and the Booking state words in "
                     "grayscale. The high-fidelity frame adds color, icons and a Full tag while keeping the same "
                     "structure. Under each frame is a note on what the level can decide. An arrow underneath shows "
                     "detail and cost to change increasing from left to right.")
    FW, FH, Y = 240, 218, 30
    xs = [10, 260, 510]
    names = ["Low fidelity", "Mid fidelity", "High fidelity"]
    rows = [("Cycling", "Tue 6:00 am", "3 seats left", "Book"),
            ("Yoga", "Tue 7:30 am", "6 seats left", "Book"),
            ("HIIT", "Tue 6:00 pm", "Full: 0 seats", "Join Waitlist")]
    for lv, x0 in enumerate(xs):
        label(d, x0 + FW / 2, 20, names[lv], FW, 13, weight=700)
        d.rect(x0, Y, FW, FH, "dg-boundary", rx=14)
        # navigation strip
        if lv == 0:
            d.rect(x0 + 8, Y + 8, FW - 16, 24, "dg-dash", rx=5)
            label(d, x0 + FW / 2, Y + 25, "Menu: four destinations", FW - 30, 12, "dg-muted")
        elif lv == 1:
            d.rect(x0 + 8, Y + 8, FW - 16, 24, "dg-box", rx=5)
            for i, t in enumerate(["Classes", "My bookings", "Membership", "Profile"]):
                cx = x0 + 8 + 28 + i * 58
                label(d, cx, Y + 24, t if i != 1 and i != 2 else ("Bookings" if i == 1 else "Plan"), 56, 11,
                      "dg-text", 700 if i == 0 else None)
        else:
            d.rect(x0 + 8, Y + 8, FW - 16, 24, "dg-accent", rx=12)
            for i, t in enumerate(["Classes", "Bookings", "Plan", "Profile"]):
                cx = x0 + 8 + 28 + i * 58
                label(d, cx, Y + 24, t, 56, 11, "dg-text", 700 if i == 0 else None)
        for r, (name, when, seats, btn) in enumerate(rows):
            ry = Y + 40 + r * 58
            full = btn != "Book"
            if lv == 0:
                d.rect(x0 + 8, ry, FW - 16, 54, "dg-dash", rx=6)
                d.rect(x0 + 18, ry + 10, 70, 7, "dg-box", rx=3)
                d.rect(x0 + 18, ry + 24, 52, 6, "dg-box", rx=3)
                d.rect(x0 + 18, ry + 36, 40, 6, "dg-box", rx=3)
                d.rect(x0 + FW - 108, ry + 15, 92, 24, "dg-dash", rx=5)
                label(d, x0 + FW - 62, ry + 31, btn, 88, 12)
            elif lv == 1:
                d.rect(x0 + 8, ry, FW - 16, 54, "dg-box", rx=6)
                left(d, x0 + 18, ry + 16, name, 90, 13, "dg-text", 700)
                left(d, x0 + 18, ry + 32, when, 96, 12, "dg-muted")
                left(d, x0 + 18, ry + 47, seats, 96, 12, "dg-muted")
                d.rect(x0 + FW - 108, ry + 15, 92, 24, "dg-box", rx=5)
                label(d, x0 + FW - 62, ry + 31, btn, 88, 12)
            else:
                d.rect(x0 + 8, ry, FW - 16, 54, "dg-box", rx=10)
                d._add(f'<circle class="dg-accent" cx="{x0 + 30}" cy="{ry + 27}" r="12"/>')
                label(d, x0 + 30, ry + 32, name[0], 20, 13, weight=700)
                left(d, x0 + 50, ry + 17, name, 60, 13, "dg-text", 700)
                left(d, x0 + 50, ry + 31, when, 60, 12, "dg-muted")
                d.rect(x0 + 50, ry + 36, 56, 14, "dg-bad" if full else "dg-box", rx=7)
                label(d, x0 + 78, ry + 47, "Full" if full else seats.split(" seats")[0] + " left", 52, 11, "dg-text")
                d.rect(x0 + FW - 108, ry + 15, 92, 24, "dg-box" if full else "dg-accent", rx=12)
                label(d, x0 + FW - 62, ry + 31, btn, 88, 12, weight=700 if not full else None)
        notes = [["Decides: the areas, their order,", "where the menu and the main", "action sit, how members move."],
                 ["Decides: do real words fit, are", "all states covered, do labels", "match the model, how many steps."],
                 ["Decides: look and readability,", "color not carrying meaning", "alone, sign-off and handoff."]][lv]
        for j, ln in enumerate(notes):
            label(d, x0 + FW / 2, Y + FH + 20 + j * 15, ln, FW, 12, "dg-muted")
    # progress arrow
    d._marker("filled")
    d._add('<path class="dg-line" d="M30 330 L730 330" marker-end="url(#m-filled)"/>')
    label(d, 380, 322, "More detail: slower to change, and harder to throw away", 500, 12, "dg-muted")
    d.save(OUT + "w12b-fidelity-ladder.svg")


# ------------------------------------------------------------ screen states ---
def screen_states():
    d = Diagram(760, 372, title="Four states of the Pulse Fitness Book a Class wireframe",
                desc="Four small mid-fidelity phone screens in a row. Screen one is the default browsing state: "
                     "Cycling offers Book and the full HIIT class offers Join Waitlist. Screen two is the success "
                     "state: the Cycling row says Confirmed and offers Cancel booking. Screen three shows the HIIT "
                     "row Waitlisted after joining the waitlist. Screen four shows the Yoga row Waitlisted because "
                     "the class filled as the member tapped Book. Notes under each screen name the Booking state "
                     "change and its event: Requested to Confirmed on capacityChecked when seats are available, and "
                     "Requested to Waitlisted on capacityChecked when the class is full.")
    FW, Y = 172, 10
    xs = [14, 202, 390, 578]
    base = [("Cycling, Tue 6:00 am", "3 seats left", "Book"),
            ("HIIT, Tue 6:00 pm", "Full: 0 seats left", "Join Waitlist")]
    states = [
        (None, None, ["Riverside", "4 classes shown"]),
        (0, ("Cycling, Tue 6:00 am", "Confirmed", "Cancel booking"), ["You're booked.", "Cancel until class starts."]),
        (1, ("HIIT, Tue 6:00 pm", "Waitlisted", "Cancel booking"), ["On the HIIT waitlist.", "Spot opens: confirmed."]),
        (0, ("Yoga, Tue 7:30 am", "Waitlisted", "Cancel booking"), ["Filled as you tapped.", "Cancel booking to undo."]),
    ]
    caps = [
        ["1  Default (browsing)", "No booking exists yet.", "Each row offers the action", "that fits its class."],
        ["2  Success", "Requested to Confirmed", "on capacityChecked", "[seats available]"],
        ["3  Full, joined waitlist", "Requested to Waitlisted", "on capacityChecked", "[class full]"],
        ["4  Filled during the tap", "Same transition as 3,", "but unplanned: the screen", "must explain why."],
    ]
    for i, x0 in enumerate(xs):
        d.rect(x0, Y, FW, 250, "dg-boundary", rx=14)
        d.rect(x0 + 8, Y + 8, FW - 16, 22, "dg-box", rx=5)
        label(d, x0 + FW / 2, Y + 24, "Classes > Riverside", FW - 30, 12, "dg-text", 700)
        changed, repl, status = states[i]
        rows = [list(base[0]), list(base[1])]
        if i == 3:
            rows[0] = ["Cycling, Tue 6:00 am", "3 seats left", "Book"]
            rows[1] = ["Yoga, Tue 7:30 am", "Waitlisted", "Cancel booking"]
        elif changed is not None:
            rows[changed] = list(repl)
        for r, (t1, t2, btn) in enumerate(rows):
            ry = Y + 38 + r * 84
            hot = (i == 1 and r == 0) or (i == 2 and r == 1) or (i == 3 and r == 1)
            d.rect(x0 + 8, ry, FW - 16, 76, "dg-accent" if hot else "dg-box", rx=6)
            left(d, x0 + 16, ry + 20, t1, FW - 28, 12, "dg-text", 700)
            left(d, x0 + 16, ry + 37, t2, FW - 28, 12, "dg-muted")
            d.rect(x0 + 16, ry + 46, 108, 22, "dg-box", rx=5)
            label(d, x0 + 70, ry + 61, btn, 100, 12)
        d.rect(x0 + 8, Y + 208, FW - 16, 34, "dg-box", rx=5)
        for j, s in enumerate(status):
            left(d, x0 + 16, Y + 224 + j * 13 - 3, s, FW - 28, 12, "dg-muted")
        for j, s in enumerate(caps[i]):
            label(d, x0 + FW / 2, Y + 250 + 22 + j * 16, s, FW, 12, "dg-text" if j == 0 else "dg-muted",
                  700 if j == 0 else None)
    d.save(OUT + "w12b-screen-states.svg")


# ------------------------------------------------------------------ user flow ---
def user_flow():
    d = Diagram(760, 306, title="User flow for booking a class in the Pulse Fitness member app",
                desc="An activity-style flow. From the initial node the member opens the Classes list. A decision "
                     "checks whether the class has seats. With seats, the member taps Book and the row shows "
                     "Confirmed, then the flow ends. If the class is full, the member taps Join Waitlist and the row "
                     "shows Waitlisted; when the event spotOpened fires for the next member in line, the row shows "
                     "Confirmed and the flow ends. Both routes take two taps from Home.")
    ini = d.initial(26, 124)
    a1 = d.action(52, 102, 130, 44, "Open Classes list\n(tap 1)")
    dec = d.decision(252, 124, 90, 52, "seats?")
    b = d.action(330, 28, 160, 44, "Tap Book (tap 2)\nrow shows Confirmed")
    c = d.action(330, 176, 170, 44, "Tap Join Waitlist (tap 2)\nrow shows Waitlisted")
    e = d.action(590, 176, 120, 44, "Spot opens:\nConfirmed")
    fin = d.final(740, 124)
    d.arrow(ini, a1, kind="flow")
    d.arrow(a1, dec, kind="flow")
    d.arrow(dec, b, kind="flow", via=[(252, 50)])
    d.arrow(dec, c, kind="flow", via=[(252, 198)])
    d.arrow(c, e, kind="flow")
    d.arrow(b, fin, kind="flow", via=[(740, 50)])
    d.arrow(e, fin, kind="flow", via=[(650, 250), (740, 250)])
    d.text(322, 42, "[seats left]", "dg-muted", "end", size=12)
    d.text(246, 176, "[class full]", "dg-muted", "end", size=12)
    label(d, 538, 192, "spotOpened", 100, 12, "dg-muted")
    label(d, 538, 210, "[next in line]", 100, 12, "dg-muted")
    left(d, 14, 280, "Every box that changes what the row shows is a screen state the wireframe set must draw.", 740, 12, "dg-muted")
    left(d, 14, 296, "Both routes take two taps from Home, so the flow stays inside the three-click rule of thumb.", 740, 12, "dg-muted")
    d.save(OUT + "w12b-user-flow.svg")


if __name__ == "__main__":
    fidelity_ladder()
    screen_states()
    user_flow()
