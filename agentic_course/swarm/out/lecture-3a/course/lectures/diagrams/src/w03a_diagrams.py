"""Generate the Lecture 3A diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w03a_diagrams.py

Figures written:
  w03a-initiation-flow.svg  UML activity diagram with swimlanes: from a business need to a decision
  w03a-three-lenses.svg     the three feasibility lenses with Pulse Fitness checks
  w03a-payback-curve.svg    cumulative net cash for the illustrative PBMS business case
"""
import os
import sys

sys.path.insert(0, "scripts/site")
from svgkit import Diagram  # noqa: E402

OUT = "course/lectures/diagrams"


def P(x, y):
    return {"cx": x, "cy": y, "shape": "point"}


# --------------------------------------------------------------------------
def initiation_flow():
    d = Diagram(720, 650, title="From a business need to an approval decision",
                desc="UML activity diagram with three swimlanes: project sponsor, systems analyst and approval committee. "
                     "The sponsor identifies a business need and submits a system request. The analyst assesses "
                     "technical, economic and organizational feasibility and drafts a business case with options. The "
                     "committee reviews it and decides. If approved, project management begins. If more work is needed, "
                     "the flow returns to the feasibility assessment. If declined, the sponsor is informed and the "
                     "reasons are recorded.")
    top, h = 8, 634
    d.swimlane(10, top, 230, h, "Project sponsor")
    d.swimlane(240, top, 240, h, "Systems analyst")
    d.swimlane(480, top, 230, h, "Approval committee")

    ini = d.initial(125, 62, 9)
    need = d.action(35, 84, 180, 40, "Identify a business\nneed")
    req = d.action(35, 154, 180, 40, "Submit the system\nrequest")
    feas = d.action(255, 222, 210, 58, "Assess technical, economic\nand organizational\nfeasibility")
    case = d.action(255, 304, 210, 50, "Draft the business case\nwith options")
    rev = d.action(505, 384, 180, 58, "Review request,\nfeasibility read and\nbusiness case")
    dec = d.decision(595, 486, 64, 44)
    pm = d.action(260, 536, 200, 44, "Begin project management:\nworkplan and staffing")
    inf = d.action(30, 536, 190, 44, "Inform sponsor and\nrecord the reasons")
    fin_a = d.final(360, 612, 11)
    fin_b = d.final(125, 612, 11)

    d.arrow(ini, need, kind="directed")
    d.arrow(need, req, kind="directed")
    d.arrow(req, feas, kind="directed")
    d.arrow(feas, case, kind="directed")
    d.arrow(case, rev, kind="directed")
    d.arrow(rev, dec, kind="directed")
    # approved
    d.arrow(dec, pm, kind="directed", via=[(595, 558)])
    d.text(604, 524, "[approved]", "dg-muted", "start", size=11)
    d.arrow(pm, fin_a, kind="directed")
    # declined
    d.arrow(dec, inf, kind="directed", via=[(125, 486)])
    d.text(555, 478, "[declined]", "dg-muted", "end", size=11)
    d.arrow(inf, fin_b, kind="directed")
    # needs more work: back to feasibility assessment
    d.arrow(dec, feas, kind="directed", via=[(698, 486), (698, 251)])
    d.text(692, 366, "[needs more work]", "dg-muted", "end", size=11)
    d.save(f"{OUT}/w03a-initiation-flow.svg")


# --------------------------------------------------------------------------
def three_lenses():
    d = Diagram(740, 426, title="The three feasibility lenses applied to PBMS",
                desc="A system request box feeds three columns: technical feasibility asks whether the team can build and "
                     "run it, economic feasibility asks whether benefits justify the cost, and organizational "
                     "feasibility asks whether people will accept and use it. Each column lists its checks with a "
                     "Pulse Fitness example and an illustrative read for the full PBMS option. All three reads feed a "
                     "decision to go, revise or stop.")
    req = d.box(250, 10, 240, 44, "System request", "dg-accent", "need, sponsor, value, constraints")
    cols = [
        (14, "Technical", "Can we build it and run it?",
         ["Familiarity with the application", "Familiarity with the technology", "Project size and schedule",
          "Fit with existing systems"],
         "Pulse: gateway link, Month 8", "dg-warn", "Moderate risk, one hotspot"),
        (260, "Economic", "Do benefits justify the cost?",
         ["One-time and running costs", "Tangible benefits in money", "Intangible benefits, listed",
          "Payback, return, net present value"],
         "Pulse: $310K one-time ceiling", "dg-warn", "Plausible if benefits hold"),
        (506, "Organizational", "Will people accept and use it?",
         ["Strategic fit and sponsor", "Stakeholder support, resistance", "Training and change capacity",
          "Who loses something"],
         "Pulse: instructors, front desk", "dg-warn", "Strong sponsor, adoption risk"),
    ]
    heads = []
    chips = []
    for x, name, question, checks, pulse, chipcls, chip in cols:
        w = 220
        hd = d.rect(x, 90, w, 54, "dg-accent")
        d.text(x + w / 2, 112, name, weight=700, size=14)
        d.text(x + w / 2, 133, question, "dg-muted", size=12)
        d.rect(x, 144, w, 126, "dg-box")
        d.text(x + 10, 164, "Checks", "dg-muted", "start", size=11)
        for i, c in enumerate(checks):
            d.text(x + 10, 184 + i * 17, c, "dg-text", "start", size=12)
        d.text(x + 10, 254, pulse, "dg-muted", "start", size=12)
        heads.append(hd)
        d.text(x + w / 2, 292, "Illustrative read, full PBMS", "dg-muted", size=11)
        ch = d.rect(x, 300, w, 34, chipcls)
        d.text(x + w / 2, 322, chip, "dg-text", size=13, weight=600)
        chips.append(ch)
    for hd in heads:
        d.arrow(req, hd, kind="directed")
    out = d.box(250, 372, 240, 44, "Go, revise or stop", "dg-good")
    for ch in chips:
        d.arrow(ch, out, kind="directed")
    d.save(f"{OUT}/w03a-three-lenses.svg")


# --------------------------------------------------------------------------
def payback_curve():
    one_time = 310.0
    benefits = 147.12
    running = 50.0
    net_a = benefits - running
    net_b = 0.6 * benefits - running
    d = Diagram(740, 350, title="Cumulative net cash for the illustrative PBMS business case",
                desc=f"Line chart over five years. Starting at minus $310K, the base case gains about ${net_a:.0f}K a "
                     f"year and crosses zero near year {one_time / net_a:.1f}. If benefits are only 60 percent of the "
                     f"estimate, the line gains about ${net_b:.0f}K a year and is still below zero at year five.")
    x0, x1 = 90, 620
    ymin, ymax = -340.0, 220.0
    top, bot = 36, 292

    def X(t):
        return x0 + (x1 - x0) * t / 5.0

    def Y(v):
        return top + (ymax - v) * (bot - top) / (ymax - ymin)

    # grid and y labels
    for v in (-300, -200, -100, 0, 100, 200):
        cls = "dg-line" if v == 0 else "dg-dash"
        d.line(x0, Y(v), x1, Y(v), cls)
        label = f"${v}K" if v >= 0 else f"-${abs(v)}K"
        d.text(x0 - 8, Y(v) + 4, label, "dg-muted", "end", size=12)
    d.line(x0, top - 6, x0, bot + 6, "dg-line")
    for t in range(6):
        d.text(X(t), bot + 22, f"Year {t}" if t else "Start", "dg-muted", size=12)
    d.text((x0 + x1) / 2, bot + 44, "Cumulative net cash: benefits minus running cost, less the one-time cost", "dg-muted", size=12)

    def path(net, cls):
        pts = [(X(t), Y(-one_time + net * t)) for t in range(6)]
        dpath = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts)
        d._add(f'<path class="{cls}" d="{dpath}"/>')
        return pts

    pb = path(net_b, "dg-line")
    pa = path(net_a, "dg-line dg-hl")
    for x, y in pa:
        d._add(f'<circle class="dg-box dg-hl" cx="{x:.1f}" cy="{y:.1f}" r="4"/>')
    # payback marker
    tp = one_time / net_a
    d._add(f'<circle class="dg-good" cx="{X(tp):.1f}" cy="{Y(0):.1f}" r="7"/>')
    d.text(X(tp) + 12, Y(0) + 24, f"Payback near year {tp:.1f}", "dg-text", "start", size=13, weight=600)
    # series labels at the right-hand end of each line
    ya = Y(-one_time + net_a * 5)
    yb = Y(-one_time + net_b * 5)
    d.text(x1 + 12, ya + 4, "Base case", "dg-text", "start", size=12, weight=600)
    d.text(x1 + 12, ya + 20, f"${net_a:.0f}K a year", "dg-muted", "start", size=12)
    d.text(x1 + 12, yb + 4, "60 percent of", "dg-text", "start", size=12, weight=600)
    d.text(x1 + 12, yb + 20, "the benefits", "dg-text", "start", size=12, weight=600)
    d.text(x1 + 12, yb + 36, f"${net_b:.0f}K a year", "dg-muted", "start", size=12)
    d.save(f"{OUT}/w03a-payback-curve.svg")


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    initiation_flow()
    three_lenses()
    payback_curve()
    print("wrote 3 diagrams")
