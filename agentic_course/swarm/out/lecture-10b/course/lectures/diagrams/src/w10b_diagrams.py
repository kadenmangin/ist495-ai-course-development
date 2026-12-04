"""Generate the Lecture 10B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w10b_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"
LH = 17
MONO = 7.25


def fit(s, width):
    if len(s) * MONO > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def uml(d, x, y, w, name, attrs=None, ops=None, stereotype=None, cls="dg-box"):
    head = 30 + (14 if stereotype else 0)
    comps = [c for c in (attrs, ops) if c is not None]
    h = head + sum(max(len(c), 1) * LH + 10 for c in comps)
    d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    ty = y + 20
    if stereotype:
        d.text(x + w / 2, y + 15, f"«{stereotype}»", "dg-muted", size=11)
        ty = y + 33
    d.text(x + w / 2, ty, name, "dg-text", weight=700)
    cy = y + head
    for c in comps:
        d._add(f'<line class="dg-line" x1="{x}" y1="{cy}" x2="{x + w}" y2="{cy}"/>')
        for i, m in enumerate(c):
            fit(m, w - 16)
            d.text(x + 8, cy + 17 + i * LH, m, "dg-mono", "start")
        cy += max(len(c), 1) * LH + 10
    return d._box(x, y, w, h)


def plain(d, x, y, w, h, name, cls="dg-box", size=14):
    d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d.text(x + w / 2, y + h / 2 + 5, name, weight=700, size=size)
    return d._box(x, y, w, h)


def note(d, x, y, w, lines, mono=True, lh=16):
    h = len(lines) * lh + 14
    d._add(f'<path class="dg-note" d="M{x} {y}H{x + w - 12}L{x + w} {y + 12}V{y + h}H{x}Z"/>')
    d._add(f'<path class="dg-line" d="M{x + w - 12} {y}V{y + 12}H{x + w}"/>')
    for i, s in enumerate(lines):
        if mono:
            fit(s, w - 16)
        d.text(x + 10, y + 20 + i * lh, s, "dg-mono" if mono else "dg-text", "start", size=None if mono else 12)
    return d._box(x, y, w, h)


def pt(x, y):
    return {"cx": x, "cy": y, "shape": "point"}


# ---------------------------------------------------------------- workshop loop ---
def workshop_loop():
    d = Diagram(720, 360, title="The workshop method",
                desc="Seven steps in two rows: state the problem in one sentence, list candidate patterns including no "
                     "pattern, sketch the UML, sketch the code beside it, write the contract, check and test, and record "
                     "the decision. A return arrow from check and test back to the sketches shows that a failed check "
                     "sends you back.")
    steps = [
        ("1  Problem", "one sentence, no", "pattern name in it"),
        ("2  Candidates", "two or three, and", "always 'no pattern'"),
        ("3  UML sketch", "roles and arrows,", "only what you need"),
        ("4  Code sketch", "headers and one", "key method, beside UML"),
        ("5  Contract", "pre, post and invariant", "for the key method"),
        ("6  Check and test", "balance with models,", "derive test cases"),
        ("7  Decision record", "choice, rejected option,", "cost, tripwire"),
    ]
    bw, bh = 150, 84
    xs = [20, 190, 360, 530]
    hs = []
    for i, (t, l1, l2) in enumerate(steps):
        row, col = divmod(i, 4)
        x = xs[col] if row == 0 else xs[col] + 85
        y = 30 if row == 0 else 200
        cls = "dg-accent" if i in (2, 3) else ("dg-good" if i == 6 else "dg-box")
        d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{bw}" height="{bh}" rx="8"/>')
        d.text(x + bw / 2, y + 28, t, weight=700, size=14)
        d.text(x + bw / 2, y + 52, l1, "dg-muted", size=12)
        d.text(x + bw / 2, y + 68, l2, "dg-muted", size=12)
        hs.append({"x": x, "y": y, "w": bw, "h": bh, "cx": x + bw / 2, "cy": y + bh / 2, "shape": "rect"})
    for i in range(6):
        if i == 3:
            d.arrow(hs[3], hs[4], kind="flow", via=[(605, 160), (180, 160)])
        else:
            d.arrow(hs[i], hs[i + 1], kind="flow")
    # return loop from step 6 back to step 3
    d.arrow(hs[5], hs[2], kind="dependency")
    d.text(500, 192, "check fails: back to 3", "dg-muted", "start", size=11)
    d.text(20, 20, "Steps 3 and 4 are drawn side by side on one page.", "dg-muted", "start", size=12)
    d.text(20, 326, "Example: report across two systems. Step 2 lists Adapter, Factory and no pattern;", "dg-muted", "start", size=12)
    d.text(20, 344, "step 5 finds that ClassSpot can overfill a class, so the contract must allow for it.", "dg-muted", "start", size=12)
    d.save(OUT + "w10b-workshop-loop.svg")


# --------------------------------------------------------------- usage adapter ---
def usage_adapter():
    d = Diagram(720, 402, title="Report across two systems: Adapter and Factory",
                desc="UML class diagram. ReportRunner depends on the UsageSource interface and on UsageSourceFactory. "
                     "PbmsUsageSource and ClassSpotUsageAdapter both realize UsageSource. The adapter holds a "
                     "ClassSpotClient, the vendor-side adaptee. The factory creates one of the two sources for a studio "
                     "and day, depending on the studio's cutover date.")
    runner = uml(d, 20, 18, 170, "ReportRunner", None, ["+ run(r : Request)"])
    src = uml(d, 330, 18, 370, "UsageSource", None,
              ["+ usageFor(s : Studio, from, to)", "    : List<ClassUsage>"], stereotype="interface")
    pb = uml(d, 264, 170, 192, "PbmsUsageSource", None, ["+ usageFor(s, from, to)"])
    ad = uml(d, 480, 170, 220, "ClassSpotUsageAdapter", ["- client : ClassSpotClient"], ["+ usageFor(s, from, to)"])
    cl = uml(d, 480, 290, 220, "ClassSpotClient", None, ["+ fetchStats(code, from, to)"], stereotype="vendor")
    fa = uml(d, 20, 170, 190, "UsageSourceFactory", None, ["+ forStudio(s, day)"])
    d.arrow(runner, src, kind="directed", label="uses", label_dy=-8)
    d.arrow(pb, src, kind="realization")
    d.arrow(ad, src, kind="realization")
    d.arrow(ad, cl, kind="directed")
    d.arrow(fa, pb, kind="dependency", label="creates", label_dy=-10)
    d.arrow(fa, ad, kind="dependency", via=[(115, 330), (468, 330), (468, 215)])
    d.arrow(runner, fa, kind="dependency", label="asks", label_dy=-8)
    d.text(250, 346, "creates, for days before cutover", "dg-muted", "middle", size=11)
    d.text(20, 392, "ClassSpot has no waitlist and can overfill a class, so the interface must say how an over-capacity row is reported.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w10b-usage-adapter.svg")


# --------------------------------------------------------- promote sequence ---
def promote_sequence():
    d = Diagram(720, 486, title="Sequence for promoteNext",
                desc="UML sequence diagram with lifelines for BookingService, ClassSession, a waiting Booking and "
                     "BookingObserver. A found message promoteNext arrives at BookingService. It asks ClassSession "
                     "checkCapacity and receives hasSpace, inside an opt fragment it asks nextInLine and receives a "
                     "booking, then sends confirm to the booking, which announces its status change to the observer, "
                     "and finally returns the booking.")
    xs = {"s": 140, "c": 330, "b": 500, "n": 650}
    top, h = 14, 392
    d.lifeline(xs["s"], top, ":BookingService", h, w=140)
    d.lifeline(xs["c"], top, ":ClassSession", h, w=120)
    d.lifeline(xs["b"], top, "w:Booking", h, w=100)
    d.lifeline(xs["n"], top, ":BookingObserver", h, w=140)
    d.activation(xs["s"], 70, 428)
    d.arrow(pt(14, 78), pt(xs["s"] - 6, 78), kind="message")
    d.text(12, 66, "promoteNext(session, at)", size=11, anchor="start")
    d.message(xs["s"] + 6, xs["c"] - 6, 110, "checkCapacity()")
    d.activation(xs["c"], 110, 126)
    d.message(xs["c"] - 6, xs["s"] + 6, 126, "hasSpace", kind="return")
    d.fragment(30, 142, 660, 252, "opt", "hasSpace")
    d.message(xs["s"] + 6, xs["c"] - 6, 190, "nextInLine()")
    d.activation(xs["c"], 190, 206)
    d.message(xs["c"] - 6, xs["s"] + 6, 206, "w, or none", kind="return")
    d.fragment(46, 224, 628, 156, "opt", "a waiting booking was found")
    d.message(xs["s"] + 6, xs["b"] - 6, 280, "confirm()")
    d.activation(xs["b"], 280, 336)
    d.message(xs["b"] + 6, xs["n"] - 6, 306, "statusChanged(e)", kind="async")
    d.message(xs["b"] - 6, xs["s"] + 6, 336, "status is Confirmed", kind="return")
    d.message(xs["s"] + 6, 14 + 4, 428, "returns w, or none", kind="return")
    d.text(20, 456, "confirm() handles spotOpened [next in line]: Waitlisted to Confirmed.", "dg-muted", "start", size=12)
    d.text(20, 474, "Booking announces the change to its observers, so promoteNext never names the notifier.", "dg-muted", "start", size=12)
    d.save(OUT + "w10b-promote-sequence.svg")


# ------------------------------------------------------- contract to tests ---
def contract_to_tests():
    d = Diagram(720, 412, title="From contract to code to tests",
                desc="Three rows, one per contract part. Precondition becomes a guard that refuses the call and leaves "
                     "the object unchanged, tested by one case per clause. Postcondition becomes a check on the result "
                     "and the new state, tested by examples at the boundaries 19, 20 and 21 for capacity 20. Invariant "
                     "becomes a check run at the end of every public operation, tested after sequences of operations.")
    d.text(110, 22, "Contract", weight=700)
    d.text(360, 22, "Code", weight=700)
    d.text(600, 22, "Test cases", weight=700)
    rows = [
        (36, "dg-accent", "Precondition", ["status = Waitlisted, or", "Confirmed and class", "not started"],
         ["if (!allowed)", "    return refused(reason);", "// state untouched"],
         ["Waitlisted: cancels", "Confirmed before start: ok", "Confirmed, started: refused", "CheckedIn: refused"]),
        (156, "dg-good", "Postcondition", ["status = Cancelled;", "a Confirmed seat is", "released"],
         ["assert status == CANCELLED;", "assert seatsAfter ==", "       seatsBefore - 1;"],
         ["capacity 20, 19 taken: 18", "capacity 20, 20 taken: 19", "waitlist cancel: seats same"]),
        (276, "dg-warn", "Invariant", ["seats taken never", "exceed capacity"],
         ["checkInvariant();", "// last line of every", "// public operation"],
         ["after 21 requests: 20 + 1", "waitlisted, never 21", "after cancel then promote:", "still at most 20"]),
    ]
    for y, cls, t, c, k, tests in rows:
        d._add(f'<rect class="{cls}" x="14" y="{y}" width="186" height="104" rx="6"/>')
        d.text(107, y + 20, t, weight=700, size=13)
        for i, s in enumerate(c):
            d.text(24, y + 42 + i * 16, s, "dg-mono", "start")
        d._add(f'<rect class="dg-box" x="244" y="{y}" width="230" height="104" rx="6"/>')
        for i, s in enumerate(k):
            d.text(254, y + 26 + i * 18, s, "dg-mono", "start")
        d._add(f'<rect class="dg-box" x="514" y="{y}" width="192" height="104" rx="6"/>')
        for i, s in enumerate(tests):
            d.text(522, y + 24 + i * 18, s, "dg-muted", "start", size=11)
        d.arrow(pt(200, y + 52), pt(244, y + 52), kind="flow")
        d.arrow(pt(474, y + 52), pt(514, y + 52), kind="flow")
    d.text(20, 404, "Capacity 20 is the case packet average; 19, 20 and 21 are the boundaries to test. The row texts are illustrative.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w10b-contract-to-tests.svg")


if __name__ == "__main__":
    workshop_loop()
    usage_adapter()
    promote_sequence()
    contract_to_tests()
    print("ok")
