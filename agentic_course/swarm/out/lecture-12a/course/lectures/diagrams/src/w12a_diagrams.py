"""Generate the Week 12 Lecture A diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w12a_diagrams.py
"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def card(d, x, y, w, h, lines, cls="dg-box", rx=8, size=13, bold_first=True, muted_from=None):
    """A rounded box with several centred lines of text."""
    hd = d.rect(x, y, w, h, cls, rx=rx)
    n = len(lines)
    lh = size + 4
    top = y + h / 2 - (n - 1) * lh / 2 + 4
    for i, s in enumerate(lines):
        is_muted = muted_from is not None and i >= muted_from
        d.text(x + w / 2, top + i * lh, s, "dg-muted" if is_muted else "dg-text",
               size=(size - 1) if is_muted else size, weight=600 if (bold_first and i == 0 and not is_muted) else None)
    return hd


def badge(d, cx, cy, n, r=10, cls="dg-accent"):
    d._add(f'<circle class="{cls}" cx="{cx}" cy="{cy}" r="{r}"/>')
    d.text(cx, cy + 4, str(n), size=12, weight=700)


# --------------------------------------------------------------------------
def hci_layer():
    d = Diagram(760, 300, title="The HCI layer between the user and the problem domain",
                desc="A front-desk associate actor on the left. A boundary labeled Human-computer interaction layer "
                     "contains three boxes: Navigation, where the user gives instructions with menus and buttons; Input, "
                     "where the system captures data with forms and fields; and Output, where the system presents "
                     "information as screens and reports. Solid arrows run from the actor to Navigation and Input, and "
                     "from Output back to the actor. On the right, the Problem domain layer box has a dashed dependency "
                     "arrow coming from the HCI layer and a second dashed dependency arrow coming from the Data "
                     "management layer, so both outer layers depend on the problem domain.")
    actor = d.actor(62, 150, "Front-desk")
    d.text(62, 212, "associate", size=13)
    b = d.rect(186, 12, 380, 270, "dg-boundary", rx=6)
    d.text(200, 32, "Human-computer interaction (HCI) layer", weight=700, anchor="start", size=13)
    nav = card(d, 202, 48, 348, 66, ["Navigation", "how users give instructions", "menus, buttons, commands"], "dg-accent", muted_from=1)
    inp = card(d, 202, 124, 348, 66, ["Input", "how the system captures data", "forms, fields, selection boxes"], "dg-accent", muted_from=1)
    outp = card(d, 202, 200, 348, 66, ["Output", "how the system presents information", "screens, reports, graphs"], "dg-accent", muted_from=1)
    def pt(x, y):
        return {"x": x, "y": y, "w": 0, "h": 0, "cx": x, "cy": y, "shape": "point"}
    d.line(96, 81, 96, 233, "dg-line")
    d.line(80, 150, 96, 150, "dg-line")
    d.arrow(pt(96, 81), nav, "directed", label="commands", label_dy=-6)
    d.arrow(pt(96, 157), inp, "directed", label="data", label_dy=-6)
    d.arrow(outp, pt(96, 233), "directed", label="information", label_dy=-6)
    pd = card(d, 606, 100, 140, 80, ["Problem domain", "Member, Booking,", "ClassSession ..."], "dg-box", muted_from=1)
    dm = card(d, 606, 212, 140, 60, ["Data management", "tables, files"], "dg-box", muted_from=1)
    d.arrow(b, pd, "dependency")
    d.arrow(dm, pd, "dependency")
    d.text(676, 292, "dashed arrow: depends on", "dg-muted", size=12)
    d.save(OUT + "w12a-hci-layer.svg")


# --------------------------------------------------------------------------
def screen_areas():
    d = Diagram(760, 352, title="Three screen areas and six principles on one Pulse Fitness screen",
                desc="A member app screen drawn as a frame split into three areas: a navigation area at the top with four "
                     "tabs (Classes, My bookings, Membership, Profile), a work area in the middle with a heading, day chips "
                     "and two class cards, and a status area at the bottom that reads Booked, Confirmed. Six numbered "
                     "markers sit on the left edge of the frame and match a legend on the right: 1 layout, 2 content "
                     "awareness, 3 aesthetics, 4 user experience, 5 consistency, 6 minimal user effort.")
    d.rect(120, 10, 336, 332, "dg-box", rx=10)
    # area captions
    d.text(108, 44, "Navigation", "dg-muted", "end", size=12)
    d.text(108, 59, "area", "dg-muted", "end", size=12)
    d.text(108, 190, "Work area", "dg-muted", "end", size=12)
    d.text(108, 312, "Status", "dg-muted", "end", size=12)
    d.text(108, 327, "area", "dg-muted", "end", size=12)
    # navigation area
    d.rect(128, 18, 320, 42, "dg-accent", rx=6)
    tabs = ["Classes", "My bookings", "Membership", "Profile"]
    xs = [162, 232, 322, 408]
    for t, x in zip(tabs, xs):
        d.text(x, 44, t, size=11, weight=600 if t == "Classes" else None)
    d.line(142, 54, 184, 54, "dg-hl")
    # work area
    d.rect(128, 66, 320, 214, "dg-box", rx=6)
    d.text(142, 90, "Classes, Tuesday, Uptown", "dg-text", "start", size=13, weight=700)
    for i, day in enumerate(["Mon", "Tue", "Wed", "Thu"]):
        d.rect(142 + i * 54, 100, 46, 22, "dg-accent" if day == "Tue" else "dg-box", rx=11)
        d.text(165 + i * 54, 115, day, size=11)
    d.rect(142, 134, 292, 58, "dg-box", rx=8)
    d.text(154, 156, "Cycling, 6:00 pm", "dg-text", "start", size=12, weight=600)
    d.text(154, 175, "Uptown, 3 seats left", "dg-muted", "start", size=11)
    d.rect(346, 150, 76, 28, "dg-accent", rx=6)
    d.text(384, 168, "Book", size=12, weight=600)
    d.rect(142, 204, 292, 58, "dg-box", rx=8)
    d.text(154, 226, "Pilates, 1:00 pm", "dg-text", "start", size=12, weight=600)
    d.text(154, 245, "Eastgate, full", "dg-muted", "start", size=11)
    d.rect(346, 220, 76, 28, "dg-accent", rx=6)
    d.text(384, 237, "Join waitlist", size=11, weight=600)
    # status area
    d.rect(128, 286, 320, 48, "dg-good", rx=6)
    d.text(142, 306, "Booked: Cycling, 6:00 pm, Uptown", "dg-text", "start", size=12, weight=600)
    d.text(142, 324, "Status: Confirmed", "dg-muted", "start", size=11)
    # markers on the left edge
    for n, y in [(1, 63), (2, 90), (3, 272), (4, 111), (5, 164), (6, 310)]:
        badge(d, 120, y, n)
    # legend
    items = [
        ("Layout", "Three areas, in the same place on every screen."),
        ("Content awareness", "The heading names the day and studio; the status says what happened."),
        ("Aesthetics", "White space around each card; readable type; no clutter."),
        ("User experience", "Labelled tabs teach novices; day chips speed up regulars."),
        ("Consistency", "The action sits at the right of every card and says the same words."),
        ("Minimal user effort", "Book is one tap on the card, with no extra screen."),
    ]
    y = 32
    for i, (name, test) in enumerate(items, 1):
        badge(d, 486, y, i)
        d.text(504, y + 4, name, "dg-text", "start", size=13, weight=700)
        words = test.split()
        line, lines = "", []
        for w in words:
            if len(line) + len(w) + 1 > 38:
                lines.append(line)
                line = w
            else:
                line = (line + " " + w).strip()
        lines.append(line)
        for j, ln in enumerate(lines):
            d.text(504, y + 22 + j * 15, ln, "dg-muted", "start", size=12)
        y += 54
    d.save(OUT + "w12a-screen-areas.svg")


# --------------------------------------------------------------------------
def design_process():
    d = Diagram(760, 268, title="The user-interface design process as an iterative loop",
                desc="Five boxes in a row joined by arrows: 1 use scenarios, 2 navigation structure, 3 interface "
                     "standards, 4 interface prototype, 5 evaluation. Under each box is the thing it produces for Pulse "
                     "Fitness. A dashed arrow runs over the top from evaluation back to use scenarios, labeled revise "
                     "and repeat. A bracket above the row says the process is driven by use cases and the activity and "
                     "sequence diagrams.")
    d.line(14, 32, 746, 32, "dg-line")
    d.line(14, 26, 14, 32, "dg-line")
    d.line(746, 26, 746, 32, "dg-line")
    d.text(380, 20, "Driven by the use-case, activity and sequence diagrams", "dg-muted", size=12)
    labels = [
        ["1. Use", "scenarios"],
        ["2. Navigation", "structure"],
        ["3. Interface", "standards"],
        ["4. Interface", "prototype"],
        ["5. Evaluation"],
    ]
    outs = [
        ["One path through", "Check In at Front", "Desk, step by step"],
        ["Screens and how", "they connect: the", "menu hierarchy"],
        ["Shared parts: screen", "template, wording,", "controls, colours"],
        ["A wireframe,", "storyboard or", "clickable mock-up"],
        ["Findings from a", "walkthrough or test", "with real users"],
    ]
    w, gap, x0, y0, h = 134, 18, 14, 84, 58
    boxes = []
    for i, (lab, out) in enumerate(zip(labels, outs)):
        x = x0 + i * (w + gap)
        boxes.append(card(d, x, y0, w, h, lab, "dg-accent" if i < 4 else "dg-warn", size=13))
        for j, s_ in enumerate(out):
            d.text(x + w / 2, y0 + h + 24 + j * 16, s_, "dg-muted", size=12)
    for i in range(4):
        d.arrow(boxes[i], boxes[i + 1], "flow")
    d.arrow(boxes[4], boxes[0], "dependency", via=[(boxes[4]["cx"], 58), (boxes[0]["cx"], 58)])
    d.text(380, 52, "revise and repeat", size=12)
    d.text(380, 254, "Each pass is incremental: change the scenario, the structure, the standards or the prototype, then test again.", "dg-muted", size=12)
    d.save(OUT + "w12a-design-process.svg")


# --------------------------------------------------------------------------
def nav_structure():
    d = Diagram(760, 356, title="Navigation structure of the Pulse Fitness member app with tap counts",
                desc="A tree. The Home screen at the top branches to four destinations: Classes, My bookings, Membership "
                     "and Profile, each one tap from Home. Under Classes is a class card with Book or Join waitlist, at "
                     "tap two. Under My bookings is Booking detail at tap two, then Cancel booking at tap three, then an "
                     "Are you sure confirmation at tap four, which is deliberate friction. Under Membership is a plan "
                     "screen to freeze or change tier. Under Profile is details and settings. The path to Book is shaded "
                     "as the main path and the confirmation box is shaded as a deliberate extra step.")
    root = card(d, 300, 10, 160, 40, ["Home"], "dg-box", size=14)
    w = 160
    xs = [14, 204, 394, 584]
    y1, y2, y3 = 78, 156, 256
    names = ["Classes", "My bookings", "Membership", "Profile"]
    l1 = [card(d, x, y1, w, 48, [n, "tap 1"], "dg-accent" if n == "Classes" else "dg-box", size=14, muted_from=1)
          for x, n in zip(xs, names)]
    for b_ in l1:
        d.arrow(root, b_, "directed")
    c1 = card(d, xs[0], y2, w, 62, ["Class card", "Book or Join waitlist", "tap 2, booked"], "dg-accent", size=13, muted_from=1)
    b1 = card(d, xs[1], y2, w, 62, ["Booking detail", "status and actions", "tap 2"], "dg-box", size=13, muted_from=1)
    m1 = card(d, xs[2], y2, w, 62, ["Plan screen", "freeze or change tier", "tap 2"], "dg-box", size=13, muted_from=1)
    p1 = card(d, xs[3], y2, w, 62, ["Details", "and settings", "tap 2"], "dg-box", size=13, muted_from=1)
    for a_, b_ in zip(l1, [c1, b1, m1, p1]):
        d.arrow(a_, b_, "directed")
    b2 = card(d, xs[1], y3, w, 48, ["Cancel booking", "tap 3"], "dg-box", size=13, muted_from=1)
    d.arrow(b1, b2, "directed")
    b3 = card(d, xs[2], y3, w, 48, ["Are you sure?", "tap 4"], "dg-warn", size=13, muted_from=1)
    d.arrow(b2, b3, "directed")
    d.text(xs[0] + w / 2, y3 + 12, "Main path:", "dg-text", size=12, weight=700)
    d.text(xs[0] + w / 2, y3 + 30, "Home, Classes, Book", "dg-muted", size=12)
    d.text(xs[0] + w / 2, y3 + 46, "two taps", "dg-muted", size=12)
    d.text(xs[3] + w / 2, y3 + 8, "Four taps to cancel", "dg-text", size=12, weight=700)
    d.text(xs[3] + w / 2, y3 + 26, "on purpose: the last", "dg-muted", size=12)
    d.text(xs[3] + w / 2, y3 + 42, "tap guards against a", "dg-muted", size=12)
    d.text(xs[3] + w / 2, y3 + 58, "costly mistake", "dg-muted", size=12)
    d.text(380, 342, "Illustrative structure for the exercise, not a screen list from the case packet.", "dg-muted", size=12)
    d.save(OUT + "w12a-nav-structure.svg")


# --------------------------------------------------------------------------
def validation_order():
    d = Diagram(760, 320, title="Five input validation checks in the order they run",
                desc="Five boxes left to right joined by arrows: completeness (is every required field filled, for "
                     "example a class left blank), format (right shape, for example PF1001 not 1001PF), range (within "
                     "limits, for example five seats when the limit is two), consistency (do fields agree, for example "
                     "two seats and no guest name) and database compatibility (does stored data agree, for example an "
                     "unknown member ID). A bracket under the first four reads runs on the screen, instant, no server. "
                     "A bracket under the fifth reads needs the server and the data layer. A note at the bottom says "
                     "the domain layer repeats every check because a screen can be bypassed.")
    names = [
        ("1. Completeness", ["Is every required", "field filled?"], "Class left blank"),
        ("2. Format", ["Does the value have", "the right shape?"], "1001PF, not PF1001"),
        ("3. Range", ["Is it inside the", "allowed limits?"], "5 seats, limit is 2"),
        ("4. Consistency", ["Do the fields", "agree?"], "2 seats, no guest"),
        ("5. Database", ["Does stored data", "agree?"], "Unknown member ID"),
    ]
    w, gap, x0, y0, h = 134, 18, 14, 22, 118
    boxes = []
    for i, (n, q, ex) in enumerate(names):
        x = x0 + i * (w + gap)
        cls = "dg-accent" if i < 4 else "dg-warn"
        d.rect(x, y0, w, h, cls, rx=8)
        boxes.append(d._box(x, y0, w, h))
        d.text(x + w / 2, y0 + 24, n, "dg-text", size=13, weight=700)
        for j, s in enumerate(q):
            d.text(x + w / 2, y0 + 48 + j * 16, s, "dg-text", size=12)
        d.text(x + w / 2, y0 + 92, "e.g.", "dg-muted", size=11)
        d.text(x + w / 2, y0 + 108, ex, "dg-mono", size=11)
    for i in range(4):
        d.arrow(boxes[i], boxes[i + 1], "flow")
    # brackets
    by = y0 + h + 16
    d.line(x0, by, x0 + 4 * w + 3 * gap, by, "dg-line")
    d.line(x0, by - 6, x0, by, "dg-line")
    d.line(x0 + 4 * w + 3 * gap, by - 6, x0 + 4 * w + 3 * gap, by, "dg-line")
    d.text(x0 + (4 * w + 3 * gap) / 2, by + 20, "Run on the screen: instant, no server needed", "dg-text", size=13, weight=600)
    x5 = x0 + 4 * (w + gap)
    d.line(x5, by, x5 + w, by, "dg-line")
    d.line(x5, by - 6, x5, by, "dg-line")
    d.line(x5 + w, by - 6, x5 + w, by, "dg-line")
    d.text(x5 + w / 2, by + 20, "Needs the data layer", "dg-text", size=13, weight=600)
    d.text(380, by + 62, "A failure at any step shows a message beside the field and sends nothing.", "dg-muted", size=12)
    d.text(380, by + 82, "The domain layer repeats every check, because a screen can be bypassed.", "dg-muted", size=12)
    d.save(OUT + "w12a-validation-order.svg")


if __name__ == "__main__":
    hci_layer()
    screen_areas()
    design_process()
    nav_structure()
    validation_order()
    print("wrote 5 diagrams")
