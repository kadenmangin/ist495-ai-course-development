"""Generate the Lecture 8B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w08b_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def fit(s, width, size=12):
    if len(s) * size * 0.56 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def pt(x, y):
    return {"cx": x, "cy": y, "shape": "point"}


def mbox(d, x, y, w, h, lines, cls="dg-box", size=12, head=None, lh=16):
    """A rectangle with an optional bold heading and centred lines of text."""
    hd = d.rect(x, y, w, h, cls)
    total = len(lines) + (1 if head else 0)
    ty = y + (h - total * lh) / 2 + lh - 4
    if head:
        fit(head, w - 8, 13)
        d.text(x + w / 2, ty, head, weight=700, size=13)
        ty += lh
    for ln in lines:
        fit(ln, w - 8, size)
        d.text(x + w / 2, ty, ln, "dg-muted" if cls == "dg-box" else "dg-text", size=size)
        ty += lh
    return hd


# ------------------------------------------------- screens, then scores ---
def screens():
    d = Diagram(760, 388, title="Screens first, scores second: the Pulse Fitness booking core",
                desc="A left-to-right decision flow for the Pulse Fitness booking core. Three options (custom build, "
                     "seven months; packaged, three months; outsourced, five months) enter a box of three pass or fail "
                     "screens: live by Month 8 within four months of the decision, Elite waitlist order shown in a vendor "
                     "demonstration, and a fifth studio without redesign. Custom build and outsourced fail the deadline "
                     "screen and drop into two red boxes labeled screened out and never scored. Packaged passes and "
                     "continues to a weighted score of the survivors with a sensitivity check, then to a recommendation "
                     "with the conditions to verify before a contract: the waitlist demonstration, data export or "
                     "interface terms, and a written price for a fifth studio. A note says that if every option fails a "
                     "screen the analyst goes back to the sponsor.")
    d.text(380, 20, "Booking, waitlist and membership: one component, three options", weight=700, size=13)
    opts = [("Custom build", "7 months"), ("Packaged", "3 months"), ("Outsourced", "5 months")]
    ys = [48, 118, 188]
    for (n, m), y in zip(opts, ys):
        mbox(d, 10, y, 140, 56, [m], "dg-box", head=n, size=12)
    d.text(80, 262, "months counted from", "dg-muted", size=11)
    d.text(80, 276, "the Month 4 decision", "dg-muted", size=11)
    d.rect(190, 40, 240, 214, "dg-boundary")
    d.text(310, 62, "Hard-constraint screens", weight=700, size=13)
    d.text(310, 79, "pass or fail, before any score", "dg-muted", size=12)
    lines = [("1  Live by Month 8", "(four months after Month 4)"),
             ("2  Elite waitlist order", "(shown in the vendor demo)"),
             ("3  Fifth studio, no redesign", "(method and price in writing)")]
    y = 108
    for a, b in lines:
        d.text(206, y, a, "dg-text", "start", size=13, weight=600)
        d.text(206, y + 16, b, "dg-muted", "start", size=12)
        y += 48
    for yy in (76, 146, 216):
        d.arrow(pt(150, yy), pt(190, yy), kind="flow")
    mbox(d, 190, 284, 115, 52, ["fails: 7 months", "never scored"], "dg-bad", head="Custom build", size=11)
    mbox(d, 315, 284, 115, 52, ["fails: 5 months", "never scored"], "dg-bad", head="Outsourced", size=11)
    d.arrow(pt(247, 254), pt(247, 284), kind="flow")
    d.arrow(pt(372, 254), pt(372, 284), kind="flow")
    d.text(310, 352, "Screened out before scoring", "dg-muted", size=12)
    mbox(d, 470, 40, 280, 76, ["Weighted score of the survivors only,", "then: how far must one weight move", "before the winner changes?"],
         "dg-accent", head="Then, and only then, score", size=12)
    d.line(430, 146, 450, 146)
    d.line(450, 146, 450, 78)
    d.arrow(pt(450, 78), pt(470, 78), kind="flow")
    mbox(d, 470, 146, 280, 98, ["Packaged platform for the booking core.", "Verify before any contract: the", "waitlist demo, data export or interface,", "and the fifth-studio price."],
         "dg-good", head="Recommendation plus conditions", size=12)
    d.arrow(pt(610, 116), pt(610, 146), kind="flow")
    mbox(d, 470, 270, 280, 66, ["If every option fails a screen, do not", "pick the least bad failure. Ask the", "sponsor which constraint can change."],
         "dg-warn", size=12)
    d.text(750, 376, "Months are illustrative. Only the Month 8 date comes from the case packet.", "dg-muted", "end", size=11)
    d.save(OUT + "w08b-screen-then-score.svg")


# ----------------------------------------------------- hybrid plan ---
def hybrid():
    d = Diagram(760, 456, title="The Pulse Fitness hybrid plan: bought platform, custom modules, shared seam",
                desc="A UML component-style diagram. Inside a PBMS boundary, a packaged booking, waitlist and "
                     "membership platform (shaded as bought and configured) exposes a PlatformData interface. Two custom "
                     "modules, a reporting module and an equipment tracking module (shaded as written for Pulse), have "
                     "dashed dependency arrows to PlatformData, and the reporting module also depends on the equipment "
                     "module for downtime. Outside the boundary, the platform depends on the existing payment gateway "
                     "that Pulse keeps. Legacy sources ClassSpot and FitBill send migrated data to the platform, and "
                     "the paper binder sends migrated records to the equipment module. A legend explains the shading "
                     "and a note states the seam rule that custom modules reach platform data only through the "
                     "interface.")
    d.system_boundary(10, 30, 560, 312, "PBMS")
    px, py, pw, ph = 40, 56, 250, 112
    d._add(f'<rect class="dg-accent" x="{px}" y="{py}" width="{pw}" height="{ph}"/>')
    d._add(f'<rect class="dg-accent" x="{px - 8}" y="{py + 12}" width="16" height="9"/>')
    d._add(f'<rect class="dg-accent" x="{px - 8}" y="{py + 28}" width="16" height="9"/>')
    d.text(px + pw / 2, py + 20, "«packaged»", "dg-muted", size=12)
    d.text(px + pw / 2, py + 40, "Booking, waitlist and membership", weight=700, size=13)
    d.text(px + pw / 2, py + 60, "Member app and front-desk console", "dg-muted", size=12)
    d.text(px + pw / 2, py + 78, "Configured by Pulse, not written", "dg-muted", size=12)
    d.text(px + pw / 2, py + 96, "Vendor owns the code and the upgrades", "dg-muted", size=12)
    d.line(165, 168, 165, 196)
    d._add('<circle class="dg-box" cx="165" cy="204" r="8"/>')
    d.text(182, 208, "PlatformData (interface or export)", "dg-text", "start", size=12, weight=600)
    mods = ((40, 262, 170, 62, "Reporting module", "fill, no-show, downtime"),
            (290, 262, 190, 62, "Equipment tracking module", "Equipment, MaintenanceRecord"))
    for (x, y, w, h, name, sub) in mods:
        d._add(f'<rect class="dg-good" x="{x}" y="{y}" width="{w}" height="{h}"/>')
        d._add(f'<rect class="dg-good" x="{x - 8}" y="{y + 10}" width="16" height="9"/>')
        d._add(f'<rect class="dg-good" x="{x - 8}" y="{y + 25}" width="16" height="9"/>')
        d.text(x + w / 2, y + 20, "«custom»", "dg-muted", size=12)
        d.text(x + w / 2, y + 38, name, weight=700, size=13)
        d.text(x + w / 2, y + 54, sub, "dg-muted", size=11)
    d.arrow(pt(120, 262), pt(158, 211), kind="dependency")
    d.arrow(pt(360, 262), pt(173, 211), kind="dependency")
    d.arrow(pt(210, 293), pt(290, 293), kind="dependency")
    d.text(250, 284, "downtime", "dg-muted", size=11)
    mbox(d, 610, 44, 140, 54, ["existing, kept"], "dg-box", head="Payment gateway", size=11)
    d.arrow(pt(290, 71), pt(610, 71), kind="dependency")
    d.text(450, 62, "integrates, does not replace", "dg-muted", size=11)
    mbox(d, 610, 118, 140, 48, ["retired after cutover"], "dg-box", head="ClassSpot", size=11)
    mbox(d, 610, 180, 140, 48, ["retired after cutover"], "dg-box", head="FitBill", size=11)
    mbox(d, 610, 270, 140, 48, ["replaced by the module"], "dg-box", head="Paper binder", size=11)
    d.arrow(pt(610, 142), pt(290, 108), kind="dependency")
    d.arrow(pt(610, 204), pt(290, 138), kind="dependency")
    d.text(500, 168, "migrated data", "dg-muted", size=11)
    d.arrow(pt(610, 294), pt(480, 294), kind="dependency")
    d.text(545, 286, "migrated", "dg-muted", size=11)
    d.rect(10, 354, 16, 14, "dg-accent", rx=2)
    d.text(32, 366, "Packaged: bought, configured", "dg-muted", "start", size=12)
    d.rect(250, 354, 16, 14, "dg-good", rx=2)
    d.text(272, 366, "Custom: written for Pulse", "dg-muted", "start", size=12)
    d.rect(480, 354, 16, 14, "dg-box", rx=2)
    d.text(502, 366, "Existing or retiring system", "dg-muted", "start", size=12)
    d.note(10, 382, 740, 34, "Seam rule: custom modules read platform data only through PlatformData, never through the vendor's tables")
    d.text(10, 440, "Dashed arrow: depends on. The bought platform depends on no custom module. Costs and months are in the decision tool.", "dg-muted", "start", size=12)
    d.save(OUT + "w08b-pulse-hybrid-plan.svg")


# ------------------------------------------------- review workshop ---
def review():
    d = Diagram(760, 400, title="A design-model review workshop: process, roles, checklist and severity",
                desc="Five steps in a row with arrows: package the models and the decision record, prepare alone with the "
                     "checklist, walk through one scenario and log findings, reach a verdict (accept, accept with "
                     "changes, or re-review), and follow up until each major finding is verified. Below the steps are "
                     "four roles: facilitator, presenter, reviewers and scribe. Below the roles is a six-part checklist: "
                     "fidelity, balancing, layers, coupling and cohesion, connascence, and strategy fit. At the bottom "
                     "are three severity labels: major, minor and question.")
    steps = [("1 Package", ["Models and the", "decision record", "go out ahead"]),
             ("2 Prepare", ["Each reviewer", "reads alone with", "the checklist"]),
             ("3 Walk through", ["One scenario at", "a time; the scribe", "logs, nobody fixes"]),
             ("4 Verdict", ["Accept, accept", "with changes, or", "re-review"]),
             ("5 Follow up", ["Owner fixes;", "facilitator checks", "each major finding"])]
    xs = [7, 163, 319, 475, 631]
    for (h, ls), x in zip(steps, xs):
        mbox(d, x, 22, 122, 84, ls, "dg-accent", head=h, size=12)
    for i in range(4):
        d.arrow(pt(xs[i] + 122, 64), pt(xs[i + 1], 64), kind="flow")
    d.text(10, 134, "Roles", "dg-text", "start", size=13, weight=700)
    roles = [("Facilitator", "keeps time and rules"), ("Presenter", "the author; explains only"),
             ("Reviewers", "hunt defects, not people"), ("Scribe", "logs every finding")]
    rx = [10, 195, 380, 565]
    for (n, t), x in zip(roles, rx):
        mbox(d, x, 144, 180, 54, [t], "dg-box", head=n, size=12)
    d.text(10, 226, "Checklist drawn from Weeks 5 to 8", "dg-text", "start", size=13, weight=700)
    checks = ["Fidelity", "Balancing", "Layers", "Coupling,\ncohesion", "Connascence", "Strategy fit"]
    cw, gap = 114, 10
    for i, c in enumerate(checks):
        mbox(d, 10 + i * (cw + gap), 236, cw, 46, c.split("\n"), "dg-box", size=12)
    d.text(10, 310, "Severity of a finding", "dg-text", "start", size=13, weight=700)
    sev = [("Major", "dg-bad", ["models contradict, a rule is", "broken, or a screen fails"]),
           ("Minor", "dg-warn", ["wording, naming or layout:", "fix when convenient"]),
           ("Question", "dg-box", ["the author must answer", "before anyone can judge"])]
    sx = [10, 262, 514]
    for (n, cls, ls), x in zip(sev, sx):
        mbox(d, x, 320, 236, 66, ls, cls, head=n, size=12)
    d.save(OUT + "w08b-review-workshop.svg")


if __name__ == "__main__":
    screens()
    hybrid()
    review()
