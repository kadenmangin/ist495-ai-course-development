"""Generate the Week 15 Lecture A diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w15a_diagrams.py
"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


# --------------------------------------------------------------------------
def change_curve():
    W, H = 760, 372
    d = Diagram(W, H, title="Change curve: unfreeze, move, refreeze",
                desc="A line chart of how well people do the work over time, with three shaded stages. During unfreeze "
                     "the line stays flat at the as-is baseline while awareness and participation build. At go-live, "
                     "which opens the move stage, the line drops as people learn the new system, reaches a low point, "
                     "and climbs during a hypercare period of extra support. In the refreeze stage it settles at a new "
                     "level slightly above the old baseline, which becomes the new normal. A post-implementation review "
                     "marks the end. The shape is illustrative, not measured data.")
    x0, x1 = 60, 736
    top, base = 74, 296
    # stage bands
    bands = [(x0, 250, "Unfreeze", "dg-box"), (250, 470, "Move", "dg-warn"), (470, x1, "Refreeze", "dg-good")]
    for a, b, name, cls in bands:
        d.rect(a, 40, b - a, 256, cls, rx=0)
        d.text((a + b) / 2, 62, name, weight=700, size=14)
    # axes
    d.line(x0, base, x1, base)
    d.line(x0, 40, x0, base)
    d.text(x0 + 6, 20, "How well the work is done (illustrative shape)", "dg-muted", anchor="start", size=12)
    d.text(x0, base + 20, "time", "dg-muted", anchor="start", size=12)
    # baseline
    yb = 150
    d._add(f'<path class="dg-dash" d="M{x0} {yb}H{x1}"/>')
    d.text(x0 + 8, yb - 6, "as-is baseline", "dg-muted", anchor="start", size=12)
    # curve
    d._add('<path class="dg-accent" style="fill:none;stroke-width:3" '
           'd="M60 150H250C268 150 280 156 292 188C310 236 336 252 360 252C400 252 430 200 466 168C490 146 520 138 560 136H730"/>')
    # markers
    d._add('<path class="dg-dash" d="M250 40V296"/>')
    d.text(250, 316, "go-live", weight=600, size=13)
    d._add('<path class="dg-dash" d="M650 40V296"/>')
    d.text(x1, 316, "post-implementation review", weight=600, size=13, anchor="end")
    d.text(358, 276, "learning dip", "dg-muted", size=12)
    d.text(730, 126, "new normal", "dg-muted", size=12, anchor="end")
    # hypercare bracket
    d._add('<path class="dg-line" d="M252 330V338H440V330"/>')
    d.text(346, 354, "hypercare: extra support", "dg-muted", size=12)
    # stage notes
    d.lines(68, 86, ["Awareness, early", "participation, a plan", "started while the", "software is built"], "dg-muted", size=12, lh=14)
    d.lines(430, 86, ["Install, convert", "data, train,", "support"], "dg-muted", size=12, lh=14, anchor="end")
    d.lines(484, 86, ["Policies, rewards", "and routines make", "it the habit"], "dg-muted", size=12, lh=14)
    d.save(OUT + "w15a-change-curve.svg")


# --------------------------------------------------------------------------
def conversion_framework():
    W, H = 760, 470
    d = Diagram(W, H, title="The migration plan: conversion plan and change management plan",
                desc="A boundary labeled migration plan holds two columns. The left column is the conversion plan, "
                     "the technical issues: install hardware, install software and convert data. A note beneath it "
                     "says three choices shape it: style (direct or parallel), location (pilot, phased or "
                     "simultaneous) and modules (whole system or modular). The right column is the change management "
                     "plan, the organizational issues: revise management policies, assess costs and benefits, "
                     "motivate adoption and conduct training. Arrows from both columns lead to a box labeled "
                     "commence operations.")
    d.rect(10, 10, 740, 372, "dg-boundary", rx=10)
    d.text(380, 34, "Migration plan, started while the software is still being built", weight=700, size=14)
    # left
    lg = d.rect(26, 52, 346, 316, "dg-lane", rx=8)
    d.text(199, 76, "Conversion plan: technical issues", weight=700, size=13)
    ys = [92, 140, 188]
    for y, t in zip(ys, ["Install hardware", "Install software", "Convert data"]):
        d.box(46, y, 306, 38, t, "dg-accent")
    d.rect(46, 244, 306, 112, "dg-note", rx=6)
    d.text(199, 264, "Three choices shape the plan", weight=600, size=13)
    d.lines(58, 286, ["Style: direct or parallel",
                      "Location: pilot, phased or simultaneous",
                      "Modules: whole system or modular"], size=13, lh=20)
    # right
    rg = d.rect(388, 52, 346, 316, "dg-lane", rx=8)
    d.text(561, 76, "Change management plan: organizational issues", weight=700, size=13)
    ys = [92, 144, 196, 248]
    for y, t in zip(ys, ["Revise management policies", "Assess costs and benefits",
                         "Motivate adoption", "Conduct training"]):
        d.box(408, y, 306, 40, t, "dg-good")
    d.lines(408, 316, ["Roles: sponsor, change agent, adopters"], "dg-muted", size=12)
    d.lines(408, 336, ["Planned in parallel with the conversion plan"], "dg-muted", size=12)
    # target
    tgt = d.box(260, 408, 240, 44, "Commence operations", "dg-box")
    d.arrow(lg, tgt, "flow", via=[(199, 395)])
    d.arrow(rg, tgt, "flow", via=[(561, 395)])
    d.save(OUT + "w15a-conversion-framework.svg")


# --------------------------------------------------------------------------
def pulse_rollout():
    W, H = 760, 360
    d = Diagram(W, H, title="Illustrative Pulse Fitness rollout, week by week",
                desc="A timeline of nine weeks counted from the pilot go-live at Riverside. Riverside goes live in "
                     "week 1 with three weeks of hypercare. Uptown goes live in week 4, Harbor in week 6 and "
                     "Eastgate in week 7, each with a shorter hypercare. Weeks 8 and 9 are a buffer, and the "
                     "ClassSpot sunset falls at the end of week 9. A separate billing row shows a parallel run with "
                     "FitBill for the first four weeks, after which PBMS is the billing system of record. The "
                     "schedule is an illustrative assumption for the exercise; only the end date and the phased "
                     "approach come from the case packet.")
    lx, x0, cw = 16, 150, 66
    rows = [("Riverside (pilot)", 1, 3, "pilot"), ("Uptown", 4, 2, "wave"), ("Harbor", 6, 1, "wave"),
            ("Eastgate", 7, 1, "wave")]
    # header
    for i in range(9):
        x = x0 + i * cw
        d.rect(x, 20, cw, 26, "dg-lane-head", rx=0)
        d.text(x + cw / 2, 38, f"W{i + 1}", weight=600, size=13)
    # rows
    y = 56
    rh = 44
    for name, start, hyper, kind in rows:
        d.text(lx, y + 27, name, anchor="start", weight=600, size=13)
        d.rect(x0, y, 9 * cw, rh - 6, "dg-lane", rx=0)
        xs = x0 + (start - 1) * cw
        d.rect(xs, y + 6, hyper * cw, rh - 18, "dg-warn", rx=4)
        d.text(xs + 8, y + 27, "go-live + hypercare" if hyper > 1 else "go-live", "dg-text", anchor="start", size=12)
        d._add(f'<path class="dg-line" d="M{xs} {y}V{y + rh - 6}" style="stroke-width:3"/>')
        # after hypercare: steady state
        xe = xs + hyper * cw
        d.rect(xe, y + 6, x0 + 9 * cw - xe, rh - 18, "dg-good", rx=4)
        d.text(xe + 8, y + 27, "PBMS in normal use", "dg-muted", anchor="start", size=12)
        y += rh
    # billing row
    d.text(lx, y + 27, "Billing", anchor="start", weight=600, size=13)
    d.rect(x0, y, 9 * cw, rh - 6, "dg-lane", rx=0)
    d.rect(x0, y + 6, 4 * cw, rh - 18, "dg-accent", rx=4)
    d.text(x0 + 8, y + 27, "parallel run with FitBill", anchor="start", size=12)
    d.rect(x0 + 4 * cw, y + 6, 5 * cw, rh - 18, "dg-good", rx=4)
    d.text(x0 + 4 * cw + 8, y + 27, "PBMS is billing of record", "dg-muted", anchor="start", size=12)
    y += rh
    # buffer + deadline
    d.text(lx, y + 27, "Buffer", anchor="start", weight=600, size=13)
    d.rect(x0, y, 9 * cw, rh - 6, "dg-lane", rx=0)
    d.rect(x0 + 7 * cw, y + 6, 2 * cw, rh - 18, "dg-box", rx=4)
    d.text(x0 + 7 * cw + 8, y + 27, "held in reserve", anchor="start", size=12)
    xd = x0 + 9 * cw
    d._add(f'<path class="dg-dash" d="M{xd} 20V{y + rh - 6}" style="stroke:var(--incorrect);stroke-width:2.4"/>')
    y += rh + 12
    d.text(xd, y + 10, "ClassSpot sunset", weight=700, size=13, anchor="end")
    d.text(x0, y + 10, "Weeks counted from the pilot go-live. Dates are illustrative assumptions.", "dg-muted", anchor="start", size=12)
    d.save(OUT + "w15a-pulse-rollout.svg")


if __name__ == "__main__":
    change_curve()
    conversion_framework()
    pulse_rollout()
    print("w15a diagrams written")
