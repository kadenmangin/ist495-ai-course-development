"""Generate the Lecture 2B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w02b_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def fit(s, width, size=13):
    if len(s) * size * 0.58 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def card(d, x, y, w, h, head, lines, cls="dg-box", size=13):
    hd = d.rect(x, y, w, h, cls)
    fit(head, w - 16, 14)
    d.text(x + w / 2, y + 24, head, weight=700)
    for i, ln in enumerate(lines):
        fit(ln, w - 16, size)
        d.text(x + w / 2, y + 46 + i * 17, ln, size=size)
    return hd


# ----------------------------------------------------------- mutual shaping ---
def mutual_shaping():
    d = Diagram(760, 430, title="Mutual shaping loop at Pulse Fitness",
                desc="A four-step loop. Social context at Pulse shapes design choices for the booking system. "
                     "Design choices are used in daily routines at four studios. Use produces consequences, "
                     "intended and unintended. Consequences change the social context, and the next lap starts "
                     "from that changed context. An outside event, the ClassSpot small-business tier ending in "
                     "eight months, sets the date of the next lap.")
    a = card(d, 20, 30, 320, 112, "1. Social context",
             ["Part-time instructors with followings,", "high front-desk turnover, members", "with waitlist workarounds"], "dg-box")
    b = card(d, 420, 30, 320, 112, "2. Design choices",
             ["Waitlist order, cancellation rule,", "who sees which screen,", "what the reports measure"], "dg-accent")
    c = card(d, 420, 220, 320, 112, "3. Use in daily routines",
             ["Front desk runs check-in at four", "studios; instructors read rosters;", "managers open the reports"], "dg-box")
    e = card(d, 20, 220, 320, 112, "4. Consequences",
             ["Intended: fewer overfull classes.", "Unintended: workarounds, habits,", "new expectations"], "dg-warn")
    d.arrow(a, b, kind="flow", label="shapes")
    d.arrow(b, c, kind="flow", label="is deployed into")
    d.arrow(c, e, kind="flow", label="produces")
    d.arrow(e, a, kind="flow", label="reshapes")
    d.text(380, 187, "Each lap starts from a changed context", "dg-muted", size=12)
    d.rect(20, 366, 720, 48, "dg-warn", rx=8)
    d.text(380, 386, "Outside event: ClassSpot ends its small-business tier in 8 months.", size=13, weight=600)
    d.text(380, 404, "A decision made elsewhere fixes the date of the next lap.", "dg-muted", size=12)
    d.save(OUT + "w02b-mutual-shaping-loop.svg")


# --------------------------------------------------------- power vs effect ---
def power_map():
    d = Diagram(760, 396, title="Stakeholder map: net effect against formal power",
                desc="A grid with net effect of the change across the bottom, from loses through mixed to gains, "
                     "and formal power over the project up the side, from low through medium to high. The owner "
                     "and corporate sit at gains and high power. Studio managers sit at gains and medium power. "
                     "Members sit at gains and low power. Front-desk associates and equipment coordinators sit "
                     "at mixed and low power. Instructors sit at loses and low power. The placement is a "
                     "discussion starter, not a measurement.")
    x0, y0 = 120, 30
    cw, rh = 205, 100
    cols = ["Loses", "Mixed", "Gains"]
    rows = ["High", "Medium", "Low"]
    for i, rname in enumerate(rows):
        for j, cname in enumerate(cols):
            d.rect(x0 + j * cw, y0 + i * rh, cw, rh, "dg-box", rx=0)
        d._add(f'<text class="dg-muted" x="{x0 - 10}" y="{y0 + i * rh + rh / 2 + 4}" text-anchor="end">{rname}</text>')
    for j, cname in enumerate(cols):
        d.text(x0 + j * cw + cw / 2, y0 + 3 * rh + 22, cname, "dg-muted", size=13)
    d._add(f'<text class="dg-muted" x="22" y="{y0 + 1.5 * rh}" text-anchor="middle" transform="rotate(-90 22 {y0 + 1.5 * rh})">Formal power over the project</text>')
    d.text(x0 + 1.5 * cw, y0 + 3 * rh + 46, "Net effect of the change on the group", "dg-muted", size=13)

    def chip(col, row, label, cls, dy=0, w=180):
        x = x0 + col * cw + (cw - w) / 2
        y = y0 + row * rh + (rh - 34) / 2 + dy
        d.rect(x, y, w, 34, cls, rx=17)
        fit(label, w - 12)
        d.text(x + w / 2, y + 22, label, size=13, weight=600)

    chip(2, 0, "Owner and corporate", "dg-good")
    chip(2, 1, "Studio managers", "dg-good")
    chip(2, 2, "Members (can cancel)", "dg-good")
    chip(1, 2, "Front-desk associates", "dg-warn", dy=-22)
    chip(1, 2, "Equipment coordinators", "dg-warn", dy=22)
    chip(0, 2, "Instructors", "dg-bad")
    d.text(x0 + 1.5 * cw, y0 + 0.5 * rh - 2, "Benefits tend to gather", "dg-muted", size=12)
    d.text(x0 + 1.5 * cw, y0 + 0.5 * rh + 15, "where formal power sits", "dg-muted", size=12)
    d.text(x0 + 0.5 * cw, y0 + 1.5 * rh - 2, "Costs tend to land", "dg-muted", size=12)
    d.text(x0 + 0.5 * cw, y0 + 1.5 * rh + 15, "where power is low", "dg-muted", size=12)
    d.save(OUT + "w02b-power-map.svg")


# ------------------------------------------------------------ downtime loop ---
def downtime_loop():
    d = Diagram(760, 400, title="The downtime paradox as a reinforcing loop",
                desc="Six steps in a loop marked R for reinforcing. Corporate ranks studios by equipment downtime. "
                     "Managers are judged on that one figure. Logging a breakage counts against the studio. "
                     "Coordinators log fewer breakages. Reported downtime looks low, so nobody investigates, and "
                     "broken machines stay in service. Complaints rise and corporate adds pressure for better "
                     "numbers, which returns to the first step. The scenario is illustrative, not case fact.")
    w, h = 220, 92
    xs = [20, 270, 520]
    top, bot = 36, 226
    s1 = card(d, xs[0], top, w, h, "1. Ranking", ["Corporate ranks the four", "studios by equipment", "downtime"], "dg-box", 13)
    s2 = card(d, xs[1], top, w, h, "2. Judgment", ["Managers are judged", "on that one figure"], "dg-box", 13)
    s3 = card(d, xs[2], top, w, h, "3. Incentive", ["Logging a breakage now", "counts against the studio"], "dg-warn", 13)
    s4 = card(d, xs[2], bot, w, h, "4. Response", ["Sensible coordinators", "log fewer breakages"], "dg-warn", 13)
    s5 = card(d, xs[1], bot, w, h, "5. Blind spot", ["Downtime looks low, so", "nobody investigates"], "dg-bad", 13)
    s6 = card(d, xs[0], bot, w, h, "6. Result", ["Broken machines stay in", "service; complaints rise"], "dg-bad", 13)
    d.arrow(s1, s2, kind="flow")
    d.arrow(s2, s3, kind="flow")
    d.arrow(s3, s4, kind="flow")
    d.arrow(s4, s5, kind="flow")
    d.arrow(s5, s6, kind="flow")
    d.arrow(s6, s1, kind="flow")
    d.text(142, 176, "pressure for better numbers", "dg-muted", anchor="start", size=12)
    d.text(380, 190, "R", "dg-text", size=26, weight=700)
    d.text(380, 210, "reinforcing", "dg-muted", size=12)
    d.text(380, 352, "Every step is reasonable on its own. No one lied, and the software worked.", size=13)
    d.text(380, 376, "Illustrative scenario, not case fact.", "dg-muted", size=12)
    d.save(OUT + "w02b-downtime-loop.svg")


if __name__ == "__main__":
    mutual_shaping()
    power_map()
    downtime_loop()
