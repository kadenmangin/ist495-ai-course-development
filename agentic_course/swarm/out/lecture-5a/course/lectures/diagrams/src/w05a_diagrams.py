"""Generate the Week 5 Lecture A diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w05a_diagrams.py
"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def pt(x, y):
    return {"cx": x, "cy": y, "shape": "point"}


def document_flow():
    d = Diagram(760, 340, title="From system request to system proposal",
                desc="UML activity diagram in two rows. Planning row: a business need becomes a system request, which is screened and "
                     "checked for feasibility, then approved. Analysis row: analysis strategy compares the as-is and to-be systems, "
                     "requirements gathering feeds the requirements definition document, models and review follow, and the system "
                     "proposal goes to the sponsor for a go, revise or stop decision. A dashed loop returns from the proposal to "
                     "requirements gathering when gaps are found.")
    d.text(12, 18, "Planning phase", "dg-muted", "start")
    d.text(12, 150, "Analysis phase", "dg-muted", "start")
    i = d.initial(24, 66)
    a1 = d.action(44, 42, 110, 48, "Business\nneed")
    a2 = d.action(180, 42, 130, 48, "System\nrequest")
    a3 = d.action(336, 42, 150, 48, "Screening and\nfeasibility")
    dec = d.decision(560, 66, 90, 46, "Approved?")
    d.arrow(i, a1, "flow")
    d.arrow(a1, a2, "flow")
    d.arrow(a2, a3, "flow")
    d.arrow(a3, dec, "flow")
    b1 = d.action(12, 196, 130, 48, "As-is and to-be\nstrategy")
    b2 = d.action(162, 196, 130, 48, "Requirements\ngathering")
    b3 = d.action(312, 196, 130, 48, "Requirements\ndefinition")
    b4 = d.action(462, 196, 120, 48, "Models and\nreview")
    b5 = d.action(602, 196, 146, 48, "System\nproposal")
    d.arrow(dec, b1, "flow", via=[(560, 128), (77, 128)])
    d.text(570, 122, "[approved]", "dg-muted", "start", size=12)
    d.arrow(b1, b2, "flow")
    d.arrow(b2, b3, "flow")
    d.arrow(b3, b4, "flow")
    d.arrow(b4, b5, "flow")
    d.arrow(b5, b2, "flow", via=[(675, 170), (227, 170)])
    d.text(451, 164, "[gaps found: return to gathering]", "dg-muted", "middle", size=12)
    notes = [(77, ["ClassSpot, FitBill and", "binder versus PBMS"]),
             (227, ["Interviews, JAD,", "documents, observation"]),
             (377, ["FR-01 to FR-10 and", "the NFR list"]),
             (522, ["Use cases and", "other models"]),
             (675, ["Sponsor: go, revise", "or stop"])]
    for x, ls in notes:
        d.lines(x, 268, ls, "dg-muted", "middle", 15, 12)
    d.text(380, 328, "Each box produces or updates a document the sponsor can read.", "dg-muted", "middle", size=12)
    d.save(OUT + "w05a-document-flow.svg")


def as_is_to_be():
    d = Diagram(760, 372, title="As-is and to-be at Pulse Fitness",
                desc="Two panels. As-is: three disconnected tools, ClassSpot for booking, FitBill for billing and a paper binder plus "
                     "spreadsheet for equipment. A dashed arrow between ClassSpot and FitBill shows member data re-keyed by hand, "
                     "and the binder has no link to either. To-be: one integrated system, PBMS, with membership, booking and waitlist, "
                     "check-in, equipment tracking and reporting, connected to the existing payment gateway. A band between the panels "
                     "says the differences are the candidate requirements.")
    d.text(12, 22, "As-is: three tools that do not talk", "dg-text", "start", weight=700, size=14)
    cs = d.box(20, 50, 130, 56, "ClassSpot", sub="booking")
    fb = d.box(190, 50, 130, 56, "FitBill", sub="billing")
    bd = d.box(100, 168, 150, 62, "Paper binder", sub="and spreadsheet")
    d.arrow(cs, fb, "dependency")
    d.text(170, 126, "member data re-keyed by hand", "dg-muted", "middle", size=12)
    d.text(170, 148, "(front desk, twice)", "dg-muted", "middle", size=12)
    d.text(175, 252, "equipment: no company-wide view", "dg-muted", "middle", size=12)
    d.lines(20, 292, ["No real waitlist; about 150 booking", "complaints a month; no-shows near 12%.", "ClassSpot's small-business tier ends in 8 months."], "dg-muted", "start", 16, 12)
    d.lines(380, 140, ["the gap", "between the", "panels is the", "set of", "candidate", "requirements"], "dg-muted", "middle", 16, 12)
    d.arrow(pt(350, 250), pt(412, 250), "flow")
    d.text(448, 22, "To-be: one integrated system", "dg-text", "start", weight=700, size=14)
    d.system_boundary(440, 40, 308, 244, "PBMS")
    mods = ["Membership management", "Class booking and waitlist", "Front-desk check-in console", "Equipment tracking", "Reporting across studios"]
    for k, m in enumerate(mods):
        d.box(462, 62 + k * 40, 264, 32, m)
    pg = d.box(520, 306, 150, 40, "Payment gateway")
    d.arrow(pg, {"cx": 594, "cy": 284, "shape": "point"}, "directed")
    d.text(690, 330, "stays outside", "dg-muted", "start", size=12)
    d.save(OUT + "w05a-as-is-to-be.svg")


def trace_chain():
    d = Diagram(760, 340, title="Forward and backward traceability",
                desc="A chain of five boxes: a source such as the Q1 front-desk quote, requirement FR-04, the use case Check In at "
                     "Front Desk, design and code, and test cases. Solid arrows run forward along the chain and dashed arrows run "
                     "backward. Below, two broken traces: requirement FR-05 has no use case, which is a gap, and the use case Renew "
                     "Membership has no requirement, which is an orphan.")
    xs = [10, 164, 318, 472, 626]
    labs = [("Source", ["Q1 front-desk", "quote"]), ("Requirement", ["FR-04 live", "booking list"]),
            ("Use case", ["Check In at", "Front Desk"]), ("Design, code", ["built in later", "weeks"]),
            ("Test cases", ["written in later", "weeks"])]
    for x, (a, b) in zip(xs, labs):
        d.rect(x, 70, 124, 62)
        d.text(x + 62, 91, a, weight=700, size=13)
        d.lines(x + 62, 108, b, "dg-muted", "middle", 14, 12)
    for k in range(4):
        d.arrow(pt(xs[k] + 124, 88), pt(xs[k + 1], 88), "flow")
        d.arrow(pt(xs[k + 1], 118), pt(xs[k] + 124, 118), "dependency")
    d.text(380, 38, "Forward trace: from a need toward what satisfies it  (solid arrows)", "dg-text", "middle", size=13)
    d.text(380, 168, "Backward trace: from any item to why it exists  (dashed arrows)", "dg-text", "middle", size=13)
    d.text(12, 214, "Broken traces a matrix should expose", "dg-text", "start", weight=700, size=13)
    r = d.box(10, 232, 150, 44, "FR-05 live roster", "dg-warn")
    n = d.box(206, 232, 130, 44, "no use case", "dg-bad")
    d.arrow(r, n, "dependency")
    d.text(10, 302, "Gap: a requirement nothing realizes.", "dg-muted", "start", size=12)
    n2 = d.box(424, 232, 130, 44, "no requirement", "dg-bad")
    u = d.box(600, 232, 150, 44, "Renew Membership", "dg-warn")
    d.arrow(u, n2, "dependency")
    d.text(424, 302, "Orphan: a use case nothing justifies.", "dg-muted", "start", size=12)
    d.save(OUT + "w05a-trace-chain.svg")


if __name__ == "__main__":
    document_flow()
    as_is_to_be()
    trace_chain()
