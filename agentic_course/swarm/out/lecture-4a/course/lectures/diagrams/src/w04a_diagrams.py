"""Generate the Week 4 Lecture A diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w04a_diagrams.py
"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def decompositions():
    """Three ways to break one Pulse Fitness problem (booking a class) into parts."""
    W, H = 740, 392
    d = Diagram(W, H, title="Three ways to decompose the booking problem",
                desc="Three columns compare process-centered, data-centered and object-oriented decomposition of the Pulse "
                     "Fitness booking problem. Process-centered: a chain of steps (check capacity, confirm, notify) with data "
                     "kept elsewhere. Data-centered: entities Member, Booking and ClassSession joined by associations with "
                     "multiplicity one to zero-or-many, with no behavior. Object-oriented: a Booking class that holds its own "
                     "status and the operations confirm, waitlist, cancel and check in.")
    cw, gap, x0 = 224, 16, 10
    heads = [("Process-centered", "Core model: processes"), ("Data-centered", "Core model: data"),
             ("Object-oriented", "Core model: objects")]
    for i, (h, s) in enumerate(heads):
        x = x0 + i * (cw + gap)
        d.rect(x, 12, cw, 52, "dg-accent")
        d.text(x + cw / 2, 34, h, weight=700)
        d.text(x + cw / 2, 53, s, "dg-muted")
        d.rect(x, 74, cw, 238, "dg-box")
    # column 1: process steps
    x = x0
    steps = ["Check capacity", "Confirm or waitlist", "Notify member"]
    prev = None
    for k, s in enumerate(steps):
        b = d.box(x + 32, 92 + k * 62, cw - 64, 36, s, "dg-box")
        if prev:
            d.arrow(prev, b, kind="flow")
        prev = b
    d.text(x + cw / 2, 290, "Data sits in files the steps read", "dg-muted", size=12)
    # column 2: data entities
    x = x0 + cw + gap
    m = d.box(x + 12, 94, 90, 34, "Member")
    s = d.box(x + 122, 94, 90, 34, "ClassSession")
    b = d.box(x + 62, 214, 100, 34, "Booking")
    d.arrow(m, b, kind="association", mult_a="1", mult_b="0..*")
    d.arrow(s, b, kind="association", mult_a="1", mult_b="0..*")
    d.text(x + cw / 2, 290, "Entities and relationships, no behavior", "dg-muted", size=12)
    # column 3: class box
    x = x0 + 2 * (cw + gap)
    d.class_box(x + 24, 88, cw - 48, "Booking", ["bookingId : String", "status : String"],
                ["confirm()", "waitlist()", "cancel()", "checkIn()"])
    d.text(x + cw / 2, 290, "Data and behavior travel together", "dg-muted", size=12)
    # bottom strip
    d.rect(10, 324, W - 20, 56, "dg-note")
    d.text(W / 2, 346, "Same problem, three starting points. Decomposition style and the order of the work are separate choices.",
           "dg-text", size=13)
    d.text(W / 2, 366, "An object-oriented team can still work in a sequence; a process-centered team can still iterate.",
           "dg-muted", size=12)
    d.save(OUT + "w04a-three-decompositions.svg")


def timelines():
    """Waterfall versus an iterative approach over the eight months before the ClassSpot cut-off."""
    W, H = 740, 312
    d = Diagram(W, H, title="Waterfall and iterative timelines over eight months",
                desc="Two timelines across eight months. Top: waterfall runs planning, analysis, design, build and test, and "
                     "installation once each in sequence, so members first see working software at the end of month eight. "
                     "Bottom: an iterative approach runs four two-month iterations, each containing a short pass through "
                     "analysis, design and build, with a working increment shown to users at the end of every iteration.")
    left, right = 96, 724
    unit = (right - left) / 8.0
    # axis
    for mth in range(9):
        x = left + mth * unit
        d.line(x, 36, x, 46, "dg-line")
        d.text(x, 30, str(mth), "dg-muted", size=12)
    d.text(left - 8, 30, "Month", "dg-muted", "end", size=12)
    d.text(W / 2 + 40, 14, "Illustrative eight-month window, ending at the ClassSpot cut-off", "dg-muted", size=12)

    def bar(m0, m1, y, h, label, cls):
        x, w = left + m0 * unit, (m1 - m0) * unit
        d.rect(x + 1, y, w - 2, h, cls, rx=4)
        if label:
            d.text(x + w / 2, y + h / 2 + 4, label, size=12)

    # waterfall lane
    d.text(left - 8, 70, "Waterfall", "dg-text", "end", size=13, weight=700)
    d.text(left - 8, 86, "(sequence)", "dg-muted", "end", size=12)
    y = 56
    bar(0, 1, y, 40, "Plan", "dg-box")
    bar(1, 3, y, 40, "Analysis", "dg-accent")
    bar(3, 5, y, 40, "Design", "dg-accent")
    bar(5, 7, y, 40, "Build and test", "dg-accent")
    bar(7, 8, y, 40, "Install", "dg-good")
    d._add(f'<circle class="dg-filled" cx="{left + 8 * unit}" cy="{y + 56}" r="6"/>')
    d.text(left + 8 * unit - 12, y + 60, "First working software for members", "dg-text", "end", size=12)
    d.text(left, y + 80, "Users see paper models until month 8.", "dg-muted", "start", size=12)

    # iterative lane
    d.text(left - 8, 196, "Iterative", "dg-text", "end", size=13, weight=700)
    d.text(left - 8, 212, "(repeat)", "dg-muted", "end", size=12)
    y = 172
    for k in range(4):
        m0 = 2 * k
        x = left + m0 * unit
        w = 2 * unit
        d.rect(x + 1, y, w - 2, 40, "dg-box", rx=4)
        parts = [("A", 0.35), ("D", 0.35), ("B", 0.9), ("T", 0.4)]
        cx = x + 4
        for nm, wt in parts:
            pw = (w - 8) * wt / sum(p[1] for p in parts)
            d.rect(cx, y + 5, pw - 2, 30, "dg-accent", rx=3)
            d.text(cx + (pw - 2) / 2, y + 25, nm, size=12)
            cx += pw
        d._add(f'<circle class="dg-filled" cx="{x + w - 1}" cy="{y + 56}" r="6"/>')
        d.text(x + w / 2, y + 60, f"Increment {k + 1}", "dg-muted", size=12)
    d.text(left, y + 80, "A working increment reaches users every two months.", "dg-muted", "start", size=12)

    # legend
    d.text(left, 280, "A analysis, D design, B build, T test inside one iteration. Dots mark working software shown to users.",
           "dg-muted", "start", size=12)
    d.text(left, 298, "Month counts are an illustration, not the case packet's timeline.", "dg-muted", "start", size=12)
    d.save(OUT + "w04a-waterfall-vs-iterative.svg")


def unified_process():
    """Unified Process grid: workflows (rows) against phases (columns), shaded by relative emphasis."""
    W, H = 740, 438
    d = Diagram(W, H, title="The Unified Process: phases and workflows",
                desc="A grid with four phases across the top (Inception, Elaboration, Construction, Transition) and ten "
                     "workflows down the side: seven engineering workflows (business modeling, requirements, analysis, design, "
                     "implementation, testing, deployment) and three supporting workflows (project management, configuration "
                     "and change management, environment). Shading shows relative emphasis: requirements and analysis peak "
                     "in Inception and Elaboration, implementation peaks in Construction, testing and deployment peak in "
                     "Construction and Transition. Iterations repeat inside each phase.")
    lab_w, x0, y0 = 216, 12, 20
    cw = 128
    phases = ["Inception", "Elaboration", "Construction", "Transition"]
    rows = [
        ("Business modeling", [2, 1, 0, 0]),
        ("Requirements", [2, 3, 1, 0]),
        ("Analysis", [1, 3, 1, 0]),
        ("Design", [0, 3, 2, 0]),
        ("Implementation", [0, 1, 3, 1]),
        ("Testing", [0, 1, 3, 2]),
        ("Deployment", [0, 0, 1, 3]),
        ("Project management", [2, 2, 2, 2]),
        ("Config and change management", [1, 1, 2, 2]),
        ("Environment", [2, 2, 1, 1]),
    ]
    mix = [0, 22, 44, 70]
    rh, hh = 28, 34
    for j, p in enumerate(phases):
        d.rect(x0 + lab_w + j * cw + 2, y0, cw - 4, hh - 4, "dg-accent", rx=4)
        d.text(x0 + lab_w + j * cw + cw / 2, y0 + 20, p, weight=700, size=13)
    d.text(x0 + lab_w - 8, y0 + 20, "Phase", "dg-muted", "end", size=12)
    for i, (name, vals) in enumerate(rows):
        y = y0 + hh + i * rh + (14 if i >= 7 else 0)
        d.text(x0, y + 19, name, "dg-text", "start", size=12)
        for j, v in enumerate(vals):
            x = x0 + lab_w + j * cw
            d._add(f'<rect class="dg-line" x="{x + 2}" y="{y + 2}" width="{cw - 4}" height="{rh - 4}" rx="4" '
                   f'style="fill:color-mix(in srgb, var(--accent) {mix[v]}%, var(--surface));stroke-width:1"/>')
    ys = y0 + hh + 7 * rh + 7
    d.line(x0, ys, x0 + lab_w + 4 * cw, ys, "dg-dash")
    yb = y0 + hh + 10 * rh + 14 + 24
    d.text(x0, yb, "Above the dashed line: engineering workflows. Below it: supporting workflows.",
           "dg-muted", "start", size=12)
    d.text(x0, yb + 18, "Shading is relative emphasis, not a measurement. Each phase holds one or more iterations.",
           "dg-muted", "start", size=12)
    for k in range(4):
        x = x0 + k * 120
        d._add(f'<rect class="dg-line" x="{x}" y="{yb + 32}" width="22" height="16" rx="3" '
               f'style="fill:color-mix(in srgb, var(--accent) {mix[k]}%, var(--surface));stroke-width:1"/>')
        d.text(x + 30, yb + 45, ["None", "Low", "Medium", "High"][k], "dg-muted", "start", size=12)
    d.save(OUT + "w04a-unified-process.svg")


if __name__ == "__main__":
    decompositions()
    timelines()
    unified_process()
    print("wrote 3 diagrams")
