"""Generate the Lecture 12A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w12a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: the three-area screen layout (navigation, work, status)
applied to a booking screen, the four-step interface design process, a navigation
structure (screen tree) for the member app, and the chain of five input
validation checks.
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
        print(f"WARN too wide ({len(s)} chars for {width}px at {size}px): {s}")


def label(d, cx, y, s, width, size=12, cls="dg-text", weight=None):
    """Draw centered text at (cx, y) after checking that it fits within `width` pixels."""
    fit(s, width, size)
    d.text(cx, y, s, cls, size=size, weight=weight)


def left(d, x, y, s, width, size=12, cls="dg-text", weight=None):
    """Draw left-aligned text starting at x after checking that it fits within `width` pixels."""
    fit(s, width, size)
    d.text(x, y, s, cls, "start", size=size, weight=weight)


# ------------------------------------------------------------ screen layout ---
def screen_layout():
    """Draw a member-app booking screen split into navigation, work and status areas, with design-principle callouts."""
    d = Diagram(760, 400, title="The three-area screen layout applied to a Pulse Fitness booking screen",
                desc="A member app screen divided into three horizontal areas. The top navigation area holds the "
                     "app menu with Classes, My bookings, Membership and Profile, plus a breadcrumb. The large middle "
                     "work area lists class sessions with a Book button on rows with seats and a Join Waitlist button "
                     "on a full class. The bottom status area says which studio and week are shown and how many "
                     "classes match. Callouts on the right tie each area to a design principle: layout, content "
                     "awareness, consistency, and minimal effort.")
    # Left edge and width of the phone-like screen mock-up; callouts sit to its right.
    X, W = 16, 440
    d.rect(X, 12, W, 376, "dg-box", rx=10)
    # Top band: the menu, always in the same place.
    # navigation area
    d.rect(X + 10, 22, W - 20, 70, "dg-accent", rx=6)
    left(d, X + 22, 44, "Navigation area", 200, 12, "dg-muted", 700)
    for i, t in enumerate(["Classes", "My bookings", "Membership", "Profile"]):
        bx = X + 22 + i * 102
        # Menu buttons are pill-shaped (corner radius = half the height).
        d.rect(bx, 54, 94, 26, "dg-box", rx=13)
        label(d, bx + 47, 72, t, 86, 12)
    # Large middle area: the list of classes the member is working with.
    # work area
    d.rect(X + 10, 100, W - 20, 216, "dg-box", rx=6)
    left(d, X + 22, 120, "Work area: Classes > Riverside > This week", 400, 12, "dg-muted", 700)
    # Each row: (class, time, button label, button style). The full HIIT class gets a highlighted Join Waitlist button.
    rows = [("Cycling", "Tue 6:00 am", "Book", "dg-box"),
            ("Yoga", "Tue 7:30 am", "Book", "dg-box"),
            ("HIIT", "Tue 6:00 pm", "Join Waitlist", "dg-accent"),
            ("Pilates", "Wed 9:00 am", "Book", "dg-box")]
    for i, (cls_, when, act, style) in enumerate(rows):
        y = 134 + i * 42
        d.rect(X + 22, y, W - 44, 34, "dg-box", rx=4)
        left(d, X + 34, y + 21, cls_, 90, 13, "dg-text", 700)
        left(d, X + 130, y + 21, when, 120, 12, "dg-muted")
        d.rect(X + W - 150, y + 5, 118, 24, style, rx=12)
        label(d, X + W - 91, y + 21, act, 108, 12)
    # Bottom band: says which studio and filter are active.
    # status area
    d.rect(X + 10, 324, W - 20, 54, "dg-accent", rx=6)
    left(d, X + 22, 345, "Status area", 200, 12, "dg-muted", 700)
    left(d, X + 22, 366, "Riverside  |  4 of 4 classes shown  |  Member view", 410, 12)
    # callouts
    cx = 490
    # Each callout: (y position of its dashed leader line, heading, two explanation lines).
    callouts = [
        (57, "Layout", ["Navigation always on top,", "same four places on every screen."]),
        (120, "Content awareness", ["The breadcrumb and title say", "where you are and what is listed."]),
        (250, "Consistency", ["Every row has the same shape;", "only the button label changes."]),
        (351, "Status area", ["Studio and count stay visible, so", "nobody wonders what is filtered."]),
    ]
    for (y, head, lines) in callouts:
        d.line(X + W + 2, y, cx - 6, y, "dg-dash")
        left(d, cx, y - 2, head, 260, 13, "dg-text", 700)
        for j, ln in enumerate(lines):
            left(d, cx, y + 14 + j * 15, ln, 260, 12, "dg-muted")
    d.save(OUT + "w12a-screen-layout.svg")


# ----------------------------------------------------------- design process ---
def design_process():
    """Draw the four design steps with Pulse examples, the analysis models feeding step 1 and an evaluation loop."""
    d = Diagram(760, 330, title="The four-step user interface design process",
                desc="A flow of four steps: use scenarios, navigation structure, interface standards and interface "
                     "prototype. Analysis models feed the first step: use cases, activity diagrams and sequence "
                     "diagrams. A user evaluation after the prototype loops back to the earlier steps. Under each "
                     "step is a Pulse Fitness example: the main flow of Check In at Front Desk, a menu tree for the "
                     "member app, a standards sheet, and a wireframe of the booking screen.")
    # Band at the top: the analysis models feed the first design step.
    # analysis inputs
    d.rect(18, 12, 724, 40, "dg-box", rx=6)
    label(d, 380, 37, "Analysis models: use cases, activity diagrams, sequence diagrams (they say what users do)", 700, 13)
    # Each step: (title, description lines, Pulse Fitness example lines).
    steps = [("1  Use scenarios", ["One path through a", "use case, in the", "user's own words"],
              ["Example: the main flow", "of Check In at Front", "Desk, then flow 2a"]),
             ("2  Navigation structure", ["The screens and the", "routes between them"],
              ["Example: the member", "app menu tree and the", "path to Book a Class"]),
             ("3  Interface standards", ["Shared elements:", "terms, controls,", "layout, messages"],
              ["Example: Book, Cancel,", "Join Waitlist worded", "the same everywhere"]),
             ("4  Interface prototype", ["A mock-up users", "can react to"],
              ["Example: a wireframe", "of Book a Class", "(Lecture 12B)"])]
    boxes = []
    for i, (head, desc, ex) in enumerate(steps):
        x = 18 + i * 185
        cls = "dg-accent" if i == 0 else "dg-box"
        d.rect(x, 86, 168, 78, cls, rx=6)
        label(d, x + 84, 106, head, 160, 12, weight=700)
        for j, ln in enumerate(desc):
            label(d, x + 84, 124 + j * 15, ln, 160, 12, "dg-muted")
        boxes.append(d._box(x, 86, 168, 78))
        d.rect(x, 180, 168, 64, "dg-box", rx=6)
        for j, ln in enumerate(ex):
            label(d, x + 84, 200 + j * 15, ln, 160, 12)
    for i in range(3):
        d.arrow(boxes[i], boxes[i + 1], kind="flow")
    # Filled arrowhead from the band down into step 1.
    # arrow from the analysis band into step 1
    d._marker("filled")
    d._add('<path class="dg-line" d="M98 52 L98 84" marker-end="url(#m-filled)"/>')
    # After the prototype, users react and the findings feed back to earlier steps.
    # evaluation loop
    d.rect(520, 266, 222, 44, "dg-warn", rx=6)
    label(d, 631, 285, "Users try it and react", 210, 13, weight=700)
    label(d, 631, 302, "Findings feed the next round", 210, 12, "dg-muted")
    d.line(641, 244, 641, 266, "dg-line")
    d._marker("open")
    # Dashed return path running left along the bottom and up into step 1.
    d._add('<path class="dg-dash" d="M520 288 L7 288 L7 125 L16 125" marker-end="url(#m-open)"/>')
    left(d, 18, 306, "Iterate: revise any earlier step, then prototype again", 400, 12, "dg-muted")
    d.save(OUT + "w12a-design-process.svg")


# ------------------------------------------------------ navigation structure ---
def navigation_structure():
    """Draw a tree of the member app's screens with click counts and one highlighted path."""
    d = Diagram(760, 372, title="A navigation structure for the Pulse Fitness member app",
                desc="A tree of screens. Home is at the top with four children: Classes, My bookings, Membership "
                     "and Profile. Classes leads to a class day list, which leads to a class detail screen where the "
                     "member books or joins the waitlist. My bookings leads to a booking detail screen, which leads "
                     "to a cancel confirmation. Membership leads to plan options and Profile leads to edit details. "
                     "The path Home, Classes, class day list, class detail is highlighted and takes three clicks "
                     "from Home.")
    # Screen box size; each node call places one screen on a grid of rows (click depth) and columns.
    W, H = 150, 46

    def node(x, y, name, sub, hot=False):
        """Draw one screen box with its name and click count; `hot` highlights it as part of the key path."""
        return d.box(x, y, W, H, name, "dg-accent" if hot else "dg-box", sub=sub)

    home = node(305, 12, "Home", "start: 0 clicks", True)
    classes = node(18, 108, "Classes", "1 click", True)
    mine = node(206, 108, "My bookings", "1 click")
    plan = node(394, 108, "Membership", "1 click")
    prof = node(582, 108, "Profile", "1 click")
    day = node(18, 204, "Class day list", "2 clicks", True)
    bdet = node(206, 204, "Booking detail", "2 clicks")
    opts = node(394, 204, "Plan options", "2 clicks")
    edit = node(582, 204, "Edit details", "2 clicks")
    det = node(18, 300, "Class detail", "3 clicks: Book", True)
    conf = node(206, 300, "Confirm cancel", "3 clicks")
    # Each tuple is (parent screen, child screen, on the highlighted path); `hot` is not used in the drawing itself.
    for h, ch, hot in ((home, classes, True), (home, mine, False), (home, plan, False), (home, prof, False),
                       (classes, day, True), (mine, bdet, False), (plan, opts, False), (prof, edit, False),
                       (day, det, True), (bdet, conf, False)):
        d.arrow(h, ch, kind="flow")
    left(d, 394, 312, "Highlighted path: the member books a class", 340, 12, "dg-text", 700)
    left(d, 394, 330, "in three clicks from Home. Every route", 340, 12, "dg-muted")
    left(d, 394, 346, "ends where a use case ends.", 340, 12, "dg-muted")
    d.save(OUT + "w12a-navigation-structure.svg")


# ---------------------------------------------------------- validation chain ---
def validation_chain():
    """Draw five validation gates in order, each with an example value it rejects, plus browser/server brackets."""
    d = Diagram(760, 372, title="Five input validation checks applied in order",
                desc="A value typed into the sign-up form passes through five gates in order: completeness, format, "
                     "range, consistency and database compatibility. Each gate asks one question and shows a Pulse "
                     "Fitness value that fails it: a blank email, an email with no at sign, a start date in the "
                     "past, a freeze that ends before it starts, and an email already registered. A bracket shows "
                     "that the first three checks need only the field and can run in the browser, while the last "
                     "two need other data and run on the server. The server repeats all five.")
    # Each gate: (name, question lines, example value that fails it).
    gates = [("Completeness", ["Is a required", "value present?"], "Email left blank"),
             ("Format", ["Is it shaped like", "the right kind?"], "kai.lee at example"),
             ("Range", ["Is it inside the", "allowed limits?"], "Start date last month"),
             ("Consistency", ["Does it agree with", "other fields?"], "Freeze ends before it starts"),
             ("Database", ["Is it compatible", "with stored data?"], "Email already registered")]
    boxes = []
    for i, (name, q, bad) in enumerate(gates):
        x = 12 + i * 148
        # The first three gates (shaded) need only the field itself.
        d.rect(x, 60, 132, 84, "dg-accent" if i < 3 else "dg-box", rx=6)
        label(d, x + 66, 82, name, 124, 13, weight=700)
        for j, ln in enumerate(q):
            label(d, x + 66, 102 + j * 15, ln, 124, 12, "dg-muted")
        boxes.append(d._box(x, 60, 132, 84))
        d.rect(x, 176, 132, 54, "dg-bad", rx=6)
        label(d, x + 66, 196, "Rejects:", 124, 12, "dg-muted")
        # Greedy wrap: fill line 1 up to 17 characters, put the rest on line 2.
        # wrap long example onto two lines
        words = bad.split()
        line1, line2 = "", ""
        for w in words:
            if len(line1 + " " + w) <= 17 and not line2:
                line1 = (line1 + " " + w).strip()
            else:
                line2 = (line2 + " " + w).strip()
        label(d, x + 66, 213 if line2 == "" else 211, line1, 124, 12)
        if line2:
            label(d, x + 66, 225, line2, 124, 12)
        d.line(x + 66, 144, x + 66, 176, "dg-dash")
    for i in range(4):
        d.arrow(boxes[i], boxes[i + 1], kind="flow")
    left(d, 12, 40, "A typed value", 200, 13, "dg-text", 700)
    d._marker("filled")
    d._add('<path class="dg-line" d="M78 46 L78 58" marker-end="url(#m-filled)"/>')
    # Brackets under the gates show which checks can run in the browser and which need the server.
    # brackets
    d.line(12, 252, 440, 252, "dg-line")
    d.line(12, 246, 12, 252, "dg-line")
    d.line(440, 246, 440, 252, "dg-line")
    label(d, 226, 272, "Needs only the field itself: can also run in the browser", 420, 12)
    label(d, 226, 289, "for instant feedback while the member types", 420, 12, "dg-muted")
    d.line(456, 252, 748, 252, "dg-line")
    d.line(456, 246, 456, 252, "dg-line")
    d.line(748, 246, 748, 252, "dg-line")
    label(d, 602, 272, "Needs other fields or stored data:", 290, 12)
    label(d, 602, 289, "runs on the server", 290, 12, "dg-muted")
    d.rect(12, 316, 736, 44, "dg-good", rx=6)
    label(d, 380, 335, "The server repeats all five checks. Browser checks are a courtesy;", 720, 13, weight=700)
    label(d, 380, 352, "the checks the system trusts are the ones it runs itself.", 720, 13)
    d.save(OUT + "w12a-validation-chain.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    screen_layout()
    design_process()
    navigation_structure()
    validation_chain()
    print("ok")
