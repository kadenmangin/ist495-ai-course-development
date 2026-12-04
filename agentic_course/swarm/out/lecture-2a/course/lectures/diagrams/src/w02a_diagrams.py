"""Generate the Lecture 2A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w02a_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def path(d, dpath, cls="dg-line"):
    d._add(f'<path class="{cls}" d="{dpath}"/>')


def card(d, x, y, w, h, title, lines, cls="dg-box"):
    d.rect(x, y, w, h, cls, rx=8)
    d.text(x + w / 2, y + 22, title, weight=700)
    for i, s in enumerate(lines):
        d.text(x + w / 2, y + 42 + i * 17, s, "dg-muted")
    return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect"}


# ---------------------------------------------------------------- diagram 1
def s_curve():
    import math
    d = Diagram(720, 380, title="Cumulative adoption follows an S-curve through five adopter groups",
                desc="Line chart. Time runs along the bottom and the cumulative share of adopters rises up the side. "
                     "The curve starts flat, climbs steeply in the middle, then flattens at a ceiling labeled saturation. "
                     "Vertical dashed lines mark when each of five adopter groups joins: innovators, early adopters, early majority, "
                     "late majority and laggards. Under each group is a Pulse Fitness member-app example. The spacing is schematic.")
    x0, x1, y0, ytop = 60, 690, 290, 56
    d.line(x0, y0, x1, y0)
    d.line(x0, y0, x0, 30)
    d.text(x1, y0 + 78, "time (schematic spacing)", "dg-muted", anchor="end")
    d.text(x0 + 8, 40, "cumulative adopters", "dg-muted", anchor="start")
    d.line(x0, ytop - 6, x1, ytop - 6, "dg-dash")
    d.text(x1, ytop - 12, "saturation: almost everyone likely to adopt already has", "dg-muted", anchor="end")
    pts = []
    for i in range(0, 64):
        x = x0 + (x1 - x0) * i / 63.0
        sg = 1 / (1 + math.exp(-0.016 * (x - 375)))
        pts.append((x, y0 - 4 - (y0 - ytop - 2) * sg))
    path(d, "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts), "dg-hl dg-line")
    cuts = [186, 312, 438, 564]
    xs = [x0] + cuts + [x1]
    for c in cuts:
        d.line(c, y0, c, ytop, "dg-dash")
    names = ["Innovators", "Early adopters", "Early majority", "Late majority", "Laggards"]
    ex = [("already book on", "three apps"), ("regulars who tell", "class neighbors"), ("join once friends", "say it works"),
          ("join when the front", "desk nudges them"), ("still prefer to", "phone the desk")]
    for i, n in enumerate(names):
        mid = (xs[i] + xs[i + 1]) / 2
        d.text(mid, y0 + 20, n, weight=700, size=13)
        d.text(mid, y0 + 38, ex[i][0], "dg-muted", size=11)
        d.text(mid, y0 + 52, ex[i][1], "dg-muted", size=11)
    d.text(122, y0 - 44, "slow start:", "dg-muted")
    d.text(122, y0 - 28, "few take the risk", "dg-muted")
    d.text(392, 236, "steep middle:", "dg-muted")
    d.text(392, 252, "people copy", "dg-muted")
    d.text(392, 268, "neighbors", "dg-muted")
    d.text(502, 160, "flat is normal,", "dg-muted")
    d.text(502, 176, "not failure", "dg-muted")
    d.save(OUT + "w02a-s-curve.svg")


# ---------------------------------------------------------------- diagram 2
def toe_pulse():
    d = Diagram(720, 420, title="TOE framework applied to a Pulse Fitness wearable-sync request",
                desc="Three boxes feed one decision. Technology context: three disconnected tools (ClassSpot, FitBill, paper equipment binder), "
                     "so compatibility is the question. Organization context: small corporate team, front-desk turnover, skeptical instructors, "
                     "but an engaged sponsor, so capacity to absorb change is limited. Environment context: ClassSpot sunset in 8 months, "
                     "a fixed payment gateway partner, competitors announcing features, and possible privacy duties for health-related data. "
                     "The decision box at the bottom reads: now is a hard moment to absorb this, not a verdict on the idea.")
    w, h = 220, 232
    y = 30
    a = card(d, 20, y, w, h, "Technology", ["new thing meets what exists"], "dg-accent")
    b = card(d, 250, y, w, h, "Organization", ["can we absorb it?"], "dg-accent")
    c = card(d, 480, y, w, h, "Environment", ["what presses from outside"], "dg-accent")
    tech = ["Three tools that do not", "share data: ClassSpot,", "FitBill, paper binder", "", "Question: would a watch",
            "feed plug in, or become", "a fourth island?"]
    org = ["Small corporate team", "Front desk turns over often", "Instructors wary of", "corporate software", "Owner backs the project",
           "", "Support is strong,", "capacity is thin"]
    env = ["ClassSpot sunset in", "8 months, fixed", "Payment gateway is a", "fixed partner", "Rivals announce features",
           "Health-related data may", "carry privacy duties"]
    for col, lines in ((a, tech), (b, org), (c, env)):
        for i, s in enumerate(lines):
            d.text(col["x"] + 14, col["y"] + 82 + i * 18, s, "dg-text", anchor="start", size=13)
    dec = d.rect(150, 300, 420, 90, "dg-box", rx=10)
    d.text(360, 330, "Decision: add wearable sync to the first release?", weight=700)
    d.text(360, 352, "No context calls the idea bad. All three say the", "dg-muted")
    d.text(360, 369, "timing is hard. Weigh the factors; the table does not.", "dg-muted")
    for col in (a, b, c):
        d.arrow(col, dec, kind="directed")
    d.save(OUT + "w02a-toe-pulse.svg")


# ---------------------------------------------------------------- diagram 3
def history_timeline():
    d = Diagram(740, 340, title="Technology in organizations, 1950s to 2020s",
                desc="Horizontal timeline with eight decade markers. 1950s: automate existing processes. 1960s: third-generation languages and "
                     "faster computers. 1970s: development becomes an engineering discipline. 1980s: fourth-generation languages, CASE tools and "
                     "object-oriented methods. 1990s: integration, graphical interfaces, client-server and the Internet, with the Unified Modeling "
                     "Language consolidated. 2000s: web applications and the Agile Manifesto. 2010s: web and mobile, wireless, component-based "
                     "applications and application service providers. 2020s: data platforms, generative AI, cloud, blockchain, the Internet of "
                     "Things, machine learning and augmented reality.")
    y = 150
    d.line(10, y, 730, y)
    items = [
        ("1950s", ["Automate existing", "processes faster"]),
        ("1960s", ["Third-generation", "languages, faster", "computers"]),
        ("1970s", ["Development as an", "engineering", "discipline"]),
        ("1980s", ["4GL, CASE tools,", "object-oriented", "methods"]),
        ("1990s", ["Integration, GUIs,", "client-server,", "Internet, UML"]),
        ("2000s", ["Web applications,", "Agile Manifesto", "(2001)"]),
        ("2010s", ["Web and mobile,", "components, hosted", "applications"]),
        ("2020s", ["Data platforms,", "AI, cloud, IoT"]),
    ]
    step = 720 / 8
    for i, (dec, lines) in enumerate(items):
        cx = 10 + step * (i + 0.5)
        d._add(f'<circle class="dg-accent" cx="{cx}" cy="{y}" r="7"/>')
        up = (i % 2 == 0)
        by = y - 24 - 78 if up else y + 24
        cw = 148
        bx = max(6, min(740 - cw - 6, cx - cw / 2))
        d.rect(bx, by, cw, 78, "dg-box", rx=8)
        d.text(bx + cw / 2, by + 20, dec, weight=700)
        for j, s in enumerate(lines):
            d.text(bx + cw / 2, by + 38 + j * 15, s, "dg-muted", size=12)
        d.line(cx, y - 7 if up else y + 7, cx, by + 78 if up else by, "dg-line")
    d.text(30, 300, "Pulse Fitness: three disconnected tools are products of this history,", "dg-muted", anchor="start")
    d.text(30, 318, "each acquired to solve one problem. PBMS is an integration project built with 2020s options.", "dg-muted", anchor="start")
    d.save(OUT + "w02a-history-timeline.svg")


# ---------------------------------------------------------------- diagram 4
def build_buy_scores():
    d = Diagram(720, 440, title="Build, hybrid and buy: five factors scored for Pulse Fitness wearable sync",
                desc="A spectrum bar runs from build on the left to buy on the right, with hybrid in the middle. Below it, five horizontal bars show "
                     "illustrative scores from 1 (strongly favors build) to 5 (strongly favors buy) for the wearable sync feature: business needs 4, "
                     "budget 4, time to market 5, resources and expertise 5, scalability and future needs 3. The average is 4.2. A note says the "
                     "dominant constraint, the fixed ClassSpot deadline, matters more than the average.")
    # spectrum
    d.rect(60, 20, 200, 44, "dg-box", rx=8)
    d.text(160, 40, "Build", weight=700)
    d.text(160, 56, "control, fit, effort", "dg-muted", size=11)
    d.rect(260, 20, 200, 44, "dg-warn", rx=8)
    d.text(360, 40, "Hybrid", weight=700)
    d.text(360, 56, "buy the core, build the edge", "dg-muted", size=11)
    d.rect(460, 20, 200, 44, "dg-good", rx=8)
    d.text(560, 40, "Buy", weight=700)
    d.text(560, 56, "speed, support, less control", "dg-muted", size=11)
    # chart frame
    gx0, gx1 = 250, 640
    d.text(gx0 + (gx1 - gx0) / 5, 100, "1 = build", "dg-muted", anchor="middle")
    d.text(gx1, 100, "5 = buy", "dg-muted", anchor="middle")
    rows = [("Business needs", 4), ("Budget (lifetime cost)", 4), ("Time to market", 5),
            ("Resources and expertise", 5), ("Scalability, future needs", 3)]
    unit = (gx1 - gx0) / 5
    for i in range(0, 6):
        gx = gx0 + unit * i
        d.line(gx, 108, gx, 108 + 5 * 42 + 6, "dg-dash" if i in (0, 5) else "dg-line")
    for i, (name, sc) in enumerate(rows):
        yy = 118 + i * 42
        d.text(gx0 - 12, yy + 20, name, anchor="end", size=13)
        d.rect(gx0, yy + 4, unit * sc, 26, "dg-accent" if sc < 5 else "dg-good", rx=4)
        d.text(gx0 + unit * sc - 10, yy + 22, str(sc), anchor="end", weight=700)
    avg = (4 + 4 + 5 + 5 + 3) / 5
    ax = gx0 + unit * avg
    d.line(ax, 104, ax, 338, "dg-hl dg-line")
    d.text(ax, 358, f"average {avg:.1f}", weight=700)
    d.text(360, 394, "Scores are illustrative judgments for one feature, not facts.", "dg-muted")
    d.text(360, 412, "The dominant constraint (the fixed ClassSpot deadline) outranks the average.", "dg-muted")
    d.save(OUT + "w02a-build-buy-scores.svg")


if __name__ == "__main__":
    s_curve()
    toe_pulse()
    history_timeline()
    build_buy_scores()
    print("wrote 4 diagrams")
