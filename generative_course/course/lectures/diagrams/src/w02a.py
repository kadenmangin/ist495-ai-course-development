"""Generate the Lecture 2A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w02a.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: a timeline of technology in organizations, the TOE
(Technology, Organization, Environment) adoption framework, a diffusion S-curve of
adopter groups, and a build / hybrid / buy comparison. Unlike most sibling scripts,
this one has no __main__ guard: the four functions are called at the bottom as soon
as the file is run.
Coordinates are pixel positions on each diagram's own canvas, so changing a number
moves or resizes a shape.
"""
import math
import sys
# Make the shared drawing toolkit (scripts/site/svgkit.py) importable. The script is meant
# to be run from the repository root, so this relative path points at it.
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

# Folder (relative to the repo root) where the finished SVG files are written.
OUT = "course/lectures/diagrams/"


def fit(s, width, size=12):
    """Warn when a line is probably wider than its shape."""
    # Rough rule of thumb: an average character is about 0.56 of the font size wide.
    if len(s) * size * 0.56 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


# ------------------------------------------------------------ timeline ---
def timeline():
    """Draw eight decade cards (1950s to 2020s) in two rows of four, joined by flow arrows."""
    d = Diagram(760, 340, title="Modern history of technology in organizations, 1950s to 2020s",
                desc="Timeline in two rows of four decades. First row: 1950s efficient automation of existing "
                     "processes, 1960s procedural third-generation languages, 1970s systems development becomes "
                     "an engineering discipline, 1980s fourth-generation languages, CASE tools and object-oriented "
                     "methods. Second row: 1990s integration, graphical applications, client/server and the "
                     "Internet, 2000s bridge decade of maturing web applications, 2010s web, wireless and "
                     "smartphones, 2020s data platforms, cloud, generative AI and the Internet of Things.")
    # One card per decade: (label, text lines, color class). Warn and accent colors flag the added bridge decade and the current one.
    cards = [
        ("1950s", ["Efficient automation", "of existing processes;", "began in manufacturing", "and industrial", "engineering"], "dg-box"),
        ("1960s", ["Procedural third-", "generation languages", "(3GL); computers get", "faster and more", "reliable"], "dg-box"),
        ("1970s", ["System development", "starts to look like", "an engineering", "discipline"], "dg-box"),
        ("1980s", ["4GL, CASE tools and", "object-oriented", "methods break", "through"], "dg-box"),
        ("1990s", ["Integration focus: GUI", "apps, client/server,", "the Internet; UML", "unifies OO notations"], "dg-box"),
        ("2000s", ["Bridge decade: web", "applications mature;", "Agile Manifesto", "appears (2001)"], "dg-warn"),
        ("2010s", ["Web apps, wireless,", "smartphones,", "component-based apps,", "service providers (ASP)"], "dg-box"),
        ("2020s", ["Data platforms, cloud,", "generative AI, machine", "learning, blockchain,", "IoT, augmented reality"], "dg-accent"),
    ]
    # Card width, height, gap between cards and left margin.
    w, h, gap, x0 = 174, 126, 18, 4
    # Two rows: (top y, row heading, the four cards in that row).
    rows = [(34, "Building the discipline", cards[:4]), (196, "Connecting, distributing, platforms", cards[4:])]
    for y, head, row in rows:
        d.text(x0, y - 12, head, "dg-muted", anchor="start")
        hs = []
        for i, (dec, lines, cls) in enumerate(row):
            x = x0 + i * (w + gap)
            hs.append(d.rect(x, y, w, h, cls))
            d.text(x + w / 2, y + 22, dec, weight=700)
            for j, ln in enumerate(lines):
                fit(ln, w - 12)
                d.text(x + w / 2, y + 44 + j * 16, ln, size=12)
        # Pair each card with the next one to draw the arrows left to right.
        for a, b in zip(hs, hs[1:]):
            d.arrow(a, b, kind="flow")
    d.text(4, 334, "Shaded card: a bridge decade added so the 1990s connect to the 2010s.", "dg-muted", anchor="start")
    d.save(OUT + "w02a-history-timeline.svg")


# ---------------------------------------------------------------- TOE ---
def toe():
    """Draw the three TOE context boxes feeding one "adoption decision" box."""
    d = Diagram(760, 366, title="The TOE framework applied to a Pulse Fitness adoption decision",
                desc="Three boxes, Technology, Organization and Environment, each list factors from Tornatzky and "
                     "Fleischer and a Pulse Fitness example. Arrows from all three point down to one box, the "
                     "adoption decision: adopt now, pilot, delay or reject.")
    # One entry per TOE context: (heading, general factors, Pulse Fitness example).
    cols = [
        ("Technology context", ["Existing infrastructure", "Compatibility with it", "Complexity of the new tool", "Maturity of current tools"],
         ["Pulse: three tools that", "do not talk to each other"]),
        ("Organization context", ["Size and spare resources", "Top management support", "Governance structure", "Absorptive capacity"],
         ["Pulse: small corporate team,", "fast front-desk turnover"]),
        ("Environment context", ["Industry structure", "Regulation and standards", "Market and competition", "Maturity of vendor market"],
         ["Pulse: ClassSpot sunset,", "payment gateway, data rules"]),
    ]
    # Column width/height, gap, left margin and top margin.
    w, h, gap, x0, y0 = 238, 226, 20, 2, 12
    hs = []
    for i, (head, factors, pulse) in enumerate(cols):
        x = x0 + i * (w + gap)
        hs.append(d.rect(x, y0, w, h, "dg-box"))
        d.text(x + w / 2, y0 + 26, head, weight=700)
        d.line(x + 14, y0 + 38, x + w - 14, y0 + 38)
        for j, f in enumerate(factors):
            fit(f, w - 30)
            d.text(x + 18, y0 + 62 + j * 20, "• " + f, anchor="start", size=13)
        d.line(x + 14, y0 + 154, x + w - 14, y0 + 154, "dg-dash")
        for j, p in enumerate(pulse):
            fit(p, w - 30)
            d.text(x + 18, y0 + 180 + j * 18, p, "dg-muted", anchor="start", size=12)
    # Decision box at the bottom, fed by all three columns.
    dec = d.rect(190, 296, 380, 62, "dg-accent")
    d.text(380, 321, "Adoption decision", weight=700)
    d.text(380, 342, "adopt now, pilot, delay or reject", size=12)
    d._marker("open")
    # Raw SVG: a vertical line down from the middle of each column to a shared horizontal bar at y=270.
    for x in (2 + w / 2, 2 + w + 20 + w / 2, 2 + 2 * (w + 20) + w / 2):
        d._add(f'<line class="dg-line" x1="{x}" y1="{y0 + h}" x2="{x}" y2="270"/>')
    d._add(f'<line class="dg-line" x1="{2 + w / 2}" y1="270" x2="{2 + 2 * (w + 20) + w / 2}" y2="270"/>')
    # Single arrow from the bar down into the decision box.
    d._add('<path class="dg-line" d="M380 270 V296" marker-end="url(#m-open)"/>')
    d.save(OUT + "w02a-toe-framework.svg")


# ------------------------------------------------------------- S-curve ---
def phi(z):
    """Return the standard normal cumulative distribution at z (0 to 1), used to shape the S-curve."""
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))


def scurve():
    """Draw a cumulative-adoption S-curve with the five adopter groups beneath it."""
    d = Diagram(660, 330, title="Diffusion S-curve with five adopter groups",
                desc="A cumulative adoption curve rising slowly, then quickly, then flattening toward a saturation "
                     "line. Below the curve, five adopter groups follow one another in time: innovators, early "
                     "adopters, early majority, late majority and laggards.")
    # Plot area: left/right x, baseline y and the y of the saturation level.
    x0, x1, yb, ytop = 50, 640, 220, 44
    pts = []
    for x in range(x0, x1 + 1, 5):
        # Normal CDF centered at x=335 with a spread of 90px, flipped because SVG y grows downward.
        pts.append((x, yb - (yb - ytop) * phi((x - 335) / 90)))
    # SVG path string: "M" moves to the first point, each "L" draws a line to the next.
    path = "M" + " L".join(f"{x} {y:.1f}" for x, y in pts)
    # The axes: a vertical line down then a horizontal line right.
    d._add(f'<path class="dg-line" d="M{x0} 12 V{yb} H{x1}"/>')
    d._add(f'<line class="dg-dash" x1="{x0}" y1="{ytop}" x2="{x1}" y2="{ytop}"/>')
    d.text(x1, ytop - 6, "Saturation level", "dg-muted", anchor="end")
    d._add(f'<path class="dg-accent" style="fill:none;stroke-width:3" d="{path}"/>')
    d.text(x1, yb + 18, "Time", "dg-muted", anchor="end")
    d.text(x0 + 6, 20, "Cumulative adopters", "dg-muted", anchor="start", size=12)
    # x positions where one adopter group ends and the next begins.
    bounds = [x0, 160, 245, 335, 425, x1]
    labels = [["Innovators"], ["Early", "adopters"], ["Early", "majority"], ["Late", "majority"], ["Laggards"]]
    for i, lab in enumerate(labels):
        xa, xb = bounds[i], bounds[i + 1]
        d.rect(xa + 2, 240, xb - xa - 4, 52, "dg-box")
        for j, t in enumerate(lab):
            # Center the label in its box. The two (8 if ...) terms cancel out, so the vertical position is just 262 + 16 per line.
            d.text((xa + xb) / 2, 262 + j * 16 - (8 if len(lab) == 1 else 0) + (8 if len(lab) == 1 else 0), t, size=12)
    # Dashed drop lines from the curve to the group boundaries.
    for xb in bounds[1:-1]:
        d._add(f'<line class="dg-dash" x1="{xb}" y1="{yb - 6}" x2="{xb}" y2="240"/>')
    d.text(335, 312, "Each group adopts after the one before it, until few non-adopters remain.", "dg-muted", size=12)
    d.save(OUT + "w02a-diffusion-s-curve.svg")


# ----------------------------------------------------- build vs buy ---
def buildbuy():
    """Draw the build / hybrid / buy spectrum and the table of five deciding factors."""
    d = Diagram(760, 352, title="Build, hybrid and buy as a spectrum with five deciding factors",
                desc="A spectrum from build in-house on the left, through hybrid in the middle, to buy a packaged "
                     "or SaaS product on the right. Below it a table gives, for each of five factors (business "
                     "needs, budget, time to market, resources and expertise, scalability and future needs), the "
                     "condition that pushes toward build and the condition that pushes toward buy.")
    # Box width, top y and height for the three options.
    bw, by, bh = 236, 10, 96
    boxes = [
        (4, "Build in-house", ["Custom code written", "and run by your team"], "dg-box"),
        (262, "Hybrid", ["Buy the commodity core,", "build what is unique"], "dg-accent"),
        (520, "Buy", ["Packaged or SaaS product,", "configured, not coded"], "dg-box"),
    ]
    for x, head, lines, cls in boxes:
        d.rect(x, by, bw, bh, cls)
        d.text(x + bw / 2, by + 28, head, weight=700)
        for j, ln in enumerate(lines):
            fit(ln, bw - 20)
            d.text(x + bw / 2, by + 54 + j * 18, ln, size=13)
    # Double-headed arrow showing the spectrum from control to speed.
    d._add('<path class="dg-line" d="M30 128 H730" marker-start="url(#m-open)" marker-end="url(#m-open)"/>')
    d._marker("open")
    d.text(30, 148, "more control, more effort", "dg-muted", anchor="start")
    d.text(730, 148, "more speed, less control", "dg-muted", anchor="end")
    rows = [
        # Table rows: (factor, condition favoring build, condition favoring buy).
        ("Business needs", "Needs are specific or unusual", "Needs are standard"),
        ("Budget", "Can fund a large upfront effort", "Prefers a smaller upfront cost"),
        ("Time to market", "Deadline allows months", "Deadline is close"),
        ("Resources, expertise", "Skilled developers on staff", "Little in-house capability"),
        ("Scalability, future", "Must evolve exactly your way", "Vendor roadmap fits growth"),
    ]
    y = 168
    # Column headings for the table.
    d.text(130, y, "Pushes toward build", "dg-muted", weight=700)
    d.text(380, y, "Factor", "dg-muted", weight=700)
    d.text(630, y, "Pushes toward buy", "dg-muted", weight=700)
    for i, (f, l, r) in enumerate(rows):
        # Each table row is 34px below the last.
        ry = y + 12 + i * 34
        d.rect(4, ry, 246, 28, "dg-box")
        d.rect(262, ry, 236, 28, "dg-box")
        d.rect(510, ry, 246, 28, "dg-box")
        fit(l, 230); fit(r, 230); fit(f, 220)
        d.text(127, ry + 19, l, size=12)
        d.text(380, ry + 19, f, size=12, weight=600)
        d.text(633, ry + 19, r, size=12)
    d.save(OUT + "w02a-build-buy-spectrum.svg")


# Build every diagram when the script runs.
timeline()
toe()
scurve()
buildbuy()
