"""Generate the Lecture 12B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w12b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The three figures are: the same booking screen at low, mid and high fidelity, a
screen flow for booking a class (drawn like a state machine), and an annotated
mid-fidelity wireframe of the front-desk check-in console. All names shown on the
wireframes are made-up sample data.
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


def fit(s, width, size=12, mono=False):
    """Print a warning when a line of text is probably wider than its shape (mono=True uses a wider per-character estimate)."""
    k = 0.62 if mono else 0.56
    if len(s) * size * k > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def pt(x, y):
    """Return a bare point handle (zero size) that arrows can start or end on."""
    return {"x": x, "y": y, "w": 0, "h": 0, "cx": x, "cy": y, "shape": "point"}


def lab(d, x, y, s, w, cls="dg-text", anchor="start", size=12, weight=None):
    """Draw text at (x, y) after checking that it fits within width `w`; anchor sets alignment."""
    fit(s, w, size)
    d.text(x, y, s, cls, anchor, size, weight)


# --------------------------------------------------------- fidelity ladder ---
def fidelity_ladder():
    """Draw three panels showing one screen at low, mid and high fidelity, with notes and a cost-to-change arrow."""
    d = Diagram(760, 350, title="The same screen at three fidelities",
                desc="Three panels in a row show the Pulse Fitness Book a class screen at low, mid and high fidelity. "
                     "The low panel uses dashed boxes with generic labels. The mid panel uses grey boxes with real "
                     "labels such as Cycling 6:00 a.m. and Join waitlist. The high panel adds colour, a filled header, "
                     "a Confirmed status pill and a filled Book button. Under each panel are the questions that "
                     "fidelity can answer and an illustrative cost to change. An arrow along the bottom shows detail "
                     "and cost to change increasing from left to right.")
    # Left x of the three fidelity panels, each 232px wide.
    xs = [12, 264, 516]
    heads = [("Low fidelity", "Boxes and labels"), ("Mid fidelity", "Real content, no styling"),
             ("High fidelity", "Looks like the product")]
    notes = [["Answers: which regions exist,", "their order, where people go next.", "Change cost: minutes (illustrative)"],
             ["Answers: do the real labels, status", "words and sample data make sense?", "Change cost: up to an hour"],
             ["Answers: contrast, emphasis, tap", "size, how it feels in a test.", "Change cost: hours, hard to discard"]]
    for i, x in enumerate(xs):
        d.rect(x, 8, 232, 300, "dg-box", rx=8)
        d.text(x + 116, 30, heads[i][0], size=15, weight=700)
        d.text(x + 116, 47, heads[i][1], "dg-muted", size=12)
        # Top-left corner of the small screen mock-up inside the panel.
        mx, my = x + 36, 58
        d.rect(mx - 6, my - 4, 172, 160, "dg-lane", rx=10)
        # Low fidelity: dashed boxes and generic placeholder words only.
        if i == 0:
            d.rect(mx, my, 160, 20, "dg-dash", rx=3)
            lab(d, mx + 80, my + 14, "Header", 100, "dg-muted", "middle", 11)
            for k in range(5):
                d.rect(mx + k * 33, my + 26, 29, 16, "dg-dash", rx=3)
            # Two placeholder class rows.
            for c in range(2):
                cy = my + 48 + c * 46
                d.rect(mx, cy, 160, 40, "dg-dash", rx=4)
                lab(d, mx + 8, cy + 17, "Class name", 80, "dg-muted", "start", 11)
                lab(d, mx + 8, cy + 33, "time, seats", 80, "dg-muted", "start", 10)
                d.rect(mx + 104, cy + 20, 50, 16, "dg-dash", rx=3)
                lab(d, mx + 129, cy + 32, "Action", 50, "dg-muted", "middle", 10)
            d.rect(mx, my + 140, 160, 14, "dg-dash", rx=3)
        # Mid fidelity: plain grey boxes but with real labels and sample data.
        if i == 1:
            d.rect(mx, my, 160, 20, "dg-box", rx=3)
            lab(d, mx + 8, my + 14, "Book a class", 90, "dg-text", "start", 11, 700)
            for k in range(5):
                d.rect(mx + k * 33, my + 26, 29, 16, "dg-box", rx=3)
            labels = [("Cycling", "6:00 a.m. · Full", "Join waitlist"), ("Yoga", "7:30 a.m. · 9 left", "Book")]
            for c, (a, b, btn) in enumerate(labels):
                cy = my + 48 + c * 46
                d.rect(mx, cy, 160, 40, "dg-box", rx=4)
                lab(d, mx + 8, cy + 17, a, 80, "dg-text", "start", 12, 700)
                lab(d, mx + 8, cy + 33, b, 96, "dg-muted", "start", 10)
                d.rect(mx + 94, cy + 20, 60, 16, "dg-box", rx=3)
                lab(d, mx + 124, cy + 32, btn, 58, "dg-text", "middle", 10)
            d.rect(mx, my + 140, 160, 14, "dg-box", rx=3)
        # High fidelity: color, a filled header, a status pill and a filled primary button.
        if i == 2:
            d.rect(mx, my, 160, 20, "dg-accent", rx=6)
            lab(d, mx + 8, my + 14, "Book a class", 90, "dg-text", "start", 11, 700)
            for k in range(5):
                d.rect(mx + k * 33, my + 26, 29, 16, "dg-accent" if k == 1 else "dg-box", rx=8)
            d.rect(mx, my + 48, 160, 40, "dg-box", rx=6)
            lab(d, mx + 8, my + 65, "Cycling", 80, "dg-text", "start", 12, 700)
            d.rect(mx + 8, my + 71, 56, 13, "dg-good", rx=6)
            lab(d, mx + 36, my + 81, "Confirmed", 56, "dg-text", "middle", 9)
            lab(d, mx + 124, my + 78, "Cancel", 56, "dg-text", "middle", 10)
            d.rect(mx, my + 94, 160, 40, "dg-box", rx=6)
            lab(d, mx + 8, my + 111, "Yoga", 80, "dg-text", "start", 12, 700)
            d.rect(mx + 94, my + 112, 60, 16, "dg-accent", rx=8)
            lab(d, mx + 124, my + 124, "Book", 58, "dg-text", "middle", 10, 700)
            d.rect(mx, my + 140, 160, 14, "dg-accent", rx=3)
        for j, line in enumerate(notes[i]):
            lab(d, x + 12, 238 + j * 19 + 6, line, 212, "dg-text" if j < 2 else "dg-muted", "start", 12)
    # Arrows between the panels point from lower to higher fidelity.
    for k in range(2):
        d.arrow(pt(xs[k] + 234, 130), pt(xs[k + 1] - 2, 130), kind="flow")
    # Long arrow along the bottom: more detail means more cost to change.
    d.arrow(pt(20, 336), pt(740, 336), kind="flow")
    lab(d, 380, 328, "More detail, more cost to change, more risk of defending the details", 700, "dg-muted", "middle", 12)
    d.save(OUT + "w12b-fidelity-ladder.svg")


# ------------------------------------------------------------- screen flow ---
def screen_flow():
    """Draw screens as states and taps or system events as transitions, for the booking flow."""
    d = Diagram(760, 296, title="Screen flow for booking a class",
                desc="A state-machine style flow of screens. An initial node leads to the Class list screen, then to "
                     "Class detail on tap a class. From Class detail, tap Book with the guard seats available leads to "
                     "the Booked screen showing a Confirmed booking, and tap Join waitlist with the guard class full "
                     "leads to the On waitlist screen showing a Waitlisted booking. From On waitlist, the event spot "
                     "opens with the guard next in line leads to Booked, and tap Leave waitlist leads to Cancelled. "
                     "From Booked, tap Cancel with the guard before class start leads to Cancelled.")
    # Screens are drawn as states; taps and system events are the transitions between them.
    ini = d.initial(22, 62)
    lst = d.state(40, 38, 112, 48, "Class list")
    det = d.state(226, 38, 160, 48, "Class detail")
    bkd = d.state(520, 38, 200, 56, "Booked", internal=("Booking: Confirmed",))
    wl = d.state(226, 186, 160, 56, "On waitlist", internal=("Booking: Waitlisted",))
    can = d.state(520, 186, 200, 56, "Cancelled", internal=("Booking: Cancelled",))
    d.arrow(ini, lst, kind="flow")
    d.arrow(lst, det, kind="flow")
    lab(d, 189, 52, "tap a class", 80, "dg-muted", "middle", 11)
    d.arrow(det, bkd, kind="flow")
    lab(d, 453, 52, "tap Book", 80, "dg-text", "middle", 12)
    lab(d, 453, 36, "[seats available]", 100, "dg-muted", "middle", 11)
    d.arrow(det, wl, kind="flow")
    lab(d, 316, 130, "tap Join waitlist", 110, "dg-text", "start", 12)
    lab(d, 316, 146, "[class full]", 100, "dg-muted", "start", 11)
    d.arrow(wl, bkd, kind="flow")
    lab(d, 468, 150, "spot opens", 80, "dg-text", "start", 12)
    lab(d, 468, 166, "[next in line]", 100, "dg-muted", "start", 11)
    d.arrow(wl, can, kind="flow")
    lab(d, 453, 208, "tap Leave waitlist", 120, "dg-text", "middle", 12)
    d.arrow(bkd, can, kind="flow")
    lab(d, 632, 122, "tap Cancel", 100, "dg-text", "start", 12)
    lab(d, 632, 138, "[before class start]", 120, "dg-muted", "start", 11)
    d.text(380, 276, "Screens are states, arrows are taps or system events, brackets are guards. Every screen also has the bottom navigation back to Class list.",
           "dg-muted", size=11)
    d.save(OUT + "w12b-screen-flow.svg")


# ---------------------------------------------------------- wireframe anatomy ---
def anatomy():
    """Draw a mid-fidelity wireframe of the check-in console with five numbered callouts and a legend."""
    d = Diagram(760, 400, title="Anatomy of a mid-fidelity wireframe: the front-desk check-in console",
                desc="A tablet-sized mid-fidelity wireframe of the front-desk check-in console with a header bar, a "
                     "navigation column with Roster, Walk-in and PT sessions, a search box, four roster rows with "
                     "names, class, status and a Check in button, and a message strip at the bottom. Five numbered "
                     "callouts point to a layout region, the navigation, content, an interactive element and an "
                     "annotation. A legend on the right explains each callout.")
    d.rect(10, 10, 480, 380, "dg-lane", rx=14)
    d.rect(20, 20, 460, 34, "dg-box", rx=4)
    lab(d, 32, 43, "Check in · Riverside", 160, "dg-text", "start", 13, 700)
    d.rect(386, 26, 86, 22, "dg-box", rx=4)
    lab(d, 429, 42, "Walk-in", 80, "dg-text", "middle", 12)
    # Left navigation column: the first item (Roster) is highlighted as the current one.
    # nav column
    d.rect(20, 62, 92, 262, "dg-box", rx=4)
    for i, n in enumerate(["Roster", "Walk-in", "PT sessions"]):
        d.rect(26, 70 + i * 40, 80, 32, "dg-accent" if i == 0 else "dg-lane", rx=4)
        lab(d, 66, 91 + i * 40, n, 76, "dg-text", "middle", 12, 700 if i == 0 else None)
    # work area
    d.rect(120, 62, 360, 28, "dg-box", rx=4)
    lab(d, 130, 81, "Search by name", 120, "dg-muted", "start", 12)
    # Roster rows (made-up names): (name, class, booking status, button text, button kind: live, off or done).
    rows = [("Priya Shah", "Cycling 6:00 a.m.", "Confirmed", "Check in", "btn"),
            ("Marcus Lee", "Cycling 6:00 a.m.", "Waitlisted", "Not yet", "off"),
            ("Dana Ruiz", "Cycling 6:00 a.m.", "CheckedIn", "Done", "done"),
            ("Sam Okoye", "Yoga 7:30 a.m.", "Confirmed", "Check in", "btn")]
    for i, (n, c, s, b, kind) in enumerate(rows):
        y = 96 + i * 56
        d.rect(120, y, 360, 50, "dg-box", rx=4)
        lab(d, 130, y + 21, n, 120, "dg-text", "start", 13, 700)
        lab(d, 130, y + 39, c, 130, "dg-muted", "start", 11)
        lab(d, 290, y + 30, s, 80, "dg-text", "start", 12)
        # Button style depends on kind: dashed = disabled, accent = active, green = already done.
        d.rect(392, y + 12, 78, 26, "dg-dash" if kind == "off" else "dg-accent" if kind == "btn" else "dg-good", rx=5)
        lab(d, 431, y + 29, b, 74, "dg-muted" if kind == "off" else "dg-text", "middle", 12, 700 if kind == "btn" else None)
    d.rect(20, 332, 460, 48, "dg-warn", rx=4)
    lab(d, 30, 352, "Last action: Dana Ruiz checked in, 6:02 a.m.", 330, "dg-text", "start", 12)
    lab(d, 30, 370, "Note: the row changes to CheckedIn at once; no pop-up.", 330, "dg-muted", "start", 11)
    # callouts
    # First draft of the callout positions; it is replaced by the assignment on the next line.
    marks = [(466, 36, "1"), (66, 306, "2"), (200, 108, "3"), (462, 108, "4"), (470, 356, "5")]
    # Callout marker positions (x, y, number) on the wireframe.
    marks = [(478, 22, "1"), (116, 190, "2"), (272, 128, "3"), (392, 108, "4"), (466, 352, "5")]
    for x, y, n in marks:
        d._add(f'<circle class="dg-filled" cx="{x}" cy="{y}" r="9"/>')
        # Number drawn in the surface color so it shows against the filled circle.
        d._add(f'<text class="dg-text" x="{x}" y="{y + 4}" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--surface)">{n}</text>')
    # Legend entries explaining each numbered callout.
    legend = [("1  Layout region", ["Three regions: header bar,", "navigation column, work area."]),
              ("2  Navigation", ["One destination per front-desk", "task: roster, walk-in, PT sessions."]),
              ("3  Content", ["Real names and the Booking state", "names, so the words can be tested."]),
              ("4  Interactive element", ["Check in is live only for Confirmed;", "Waitlisted rows are blocked."]),
              ("5  Annotation", ["What happens next, so a reviewer", "can judge feedback and flow."])]
    for i, (h, ls) in enumerate(legend):
        y = 34 + i * 72
        d.text(504, y, h, "dg-text", "start", 13, 700)
        for j, l in enumerate(ls):
            lab(d, 504, y + 18 + j * 16, l, 250, "dg-muted", "start", 12)
    d.save(OUT + "w12b-wireframe-anatomy.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    fidelity_ladder()
    screen_flow()
    anatomy()
    print("wrote 3 diagrams")
