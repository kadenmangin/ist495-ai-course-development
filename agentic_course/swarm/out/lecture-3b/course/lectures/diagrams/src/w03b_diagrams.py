"""Generator for the three Lecture 3B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w03b_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def sdlc_phases():
    d = Diagram(760, 430, title="The four SDLC phases, their steps and their deliverables",
                desc="Four columns left to right for the systems development life cycle. Planning asks why and how and produces a feasibility "
                     "analysis and project plan. Analysis asks who, what, where and when and produces the system proposal. Design asks how the "
                     "system will operate and produces the system specification. Implementation builds, installs and supports the system and "
                     "produces the working system and a support plan. A band under the columns says deliverables get more specific at each "
                     "phase, and a dashed arrow returns from implementation to planning for the next release or a new need.")
    w, gap, x0 = 166, 28, 6
    cols = [
        ("1  Planning", "Why? How?",
         ["Project initiation", "(value, feasibility,", "approval)", "Project management", "(workplan, staffing)"],
         ["Feasibility analysis and", "project plan"]),
        ("2  Analysis", "Who? What? Where? When?",
         ["Analysis strategy", "(as-is and to-be)", "Requirements gathering", "(and business models)", "System proposal"],
         ["System proposal", "(requirements + models)"]),
        ("3  Design", "How will it operate?",
         ["Design strategy", "(build, buy, outsource)", "Architecture and interface", "Database and files", "Program design"],
         ["System specification", "(for the programmers)"]),
        ("4  Implementation", "Build, install, support",
         ["Construction and testing", "Installation and", "training (conversion)", "Support plan"],
         ["Working system and", "support plan"]),
    ]
    heads = []
    for i, (name, q, steps, deliv) in enumerate(cols):
        x = x0 + i * (w + gap)
        h = d.rect(x, 10, w, 56, "dg-accent")
        d.text(x + w / 2, 33, name, weight=700)
        d.text(x + w / 2, 53, q, "dg-muted")
        heads.append(h)
        d.rect(x, 80, w, 150, "dg-box")
        d.text(x + 10, 98, "Steps", "dg-muted", "start")
        d.lines(x + 10, 120, steps, "dg-text", "start", lh=19, size=12)
        d.rect(x, 246, w, 66, "dg-good")
        d.text(x + 10, 264, "Deliverable", "dg-muted", "start")
        d.lines(x + 10, 284, deliv, "dg-text", "start", lh=17, size=12)
    for a, b in zip(heads, heads[1:]):
        d.arrow(a, b, "flow")
    d.text(380, 342, "Gradual refinement: each deliverable is more specific than the one before it", "dg-text", weight=600)
    d.arrow({"cx": 10, "cy": 356, "shape": "point"}, {"cx": 750, "cy": 356, "shape": "point"}, "flow")
    d.text(10, 374, "a need", "dg-muted", "start")
    d.text(255, 374, "a requirement and a model", "dg-muted")
    d.text(500, 374, "a specification", "dg-muted")
    d.text(750, 374, "a working system", "dg-muted", "end")
    d.arrow({"cx": 671, "cy": 312, "shape": "point"}, {"cx": 89, "cy": 312, "shape": "point"}, "dependency",
            via=[(671, 404), (89, 404)])
    d.text(380, 421, "Next release or new need: another pass begins at planning", "dg-muted")
    d.save(OUT + "w03b-sdlc-phases.svg")


def waitlist_thread():
    d = Diagram(760, 486, title="One Pulse Fitness idea, the waitlist, refined through the four SDLC phases",
                desc="Four stacked rows, one per SDLC phase, all about the same Pulse Fitness waitlist idea. Planning states a business need in "
                     "one sentence. Analysis states requirement FR-03 and shows an excerpt of the Booking state machine: Requested goes to "
                     "Waitlisted on capacityChecked when the class is full, and Waitlisted goes to Confirmed on spotOpened when the member is "
                     "next in line. Design records an ordering rule and a promoteNext step. Implementation records a test and training. "
                     "Arrows run down from one row to the next.")
    lx, lw, bx, bw = 6, 136, 154, 600

    def row(y, h, label, noun):
        r = d.rect(lx, y, lw, h, "dg-accent")
        d.text(lx + lw / 2, y + h / 2 - 2, label, weight=700)
        d.text(lx + lw / 2, y + h / 2 + 16, noun, "dg-muted")
        d.rect(bx, y, bw, h, "dg-box")
        return r

    r1 = row(10, 66, "1  Planning", "a need")
    d.lines(bx + 12, 34, ["Business need in the system request: ClassSpot has no real waitlist, so classes",
                          "silently overfill and members complain. About 150 complaints a month.",
                          "One sentence. Nobody could build from it yet."], "dg-text", "start", lh=19, size=13)
    y2 = 100
    r2 = row(y2, 160, "2  Analysis", "a requirement")
    d.lines(bx + 12, y2 + 24, ["Requirement FR-03: the system promotes the first Waitlisted member when a spot",
                               "opens and notifies them."], "dg-text", "start", lh=19, size=13)
    sy = y2 + 76
    ini = d.initial(bx + 28, sy + 18, 7)
    s1 = d.state(bx + 54, sy, 96, 36, "Requested")
    s2 = d.state(bx + 274, sy, 96, 36, "Waitlisted")
    s3 = d.state(bx + 494, sy, 96, 36, "Confirmed")
    d.arrow(ini, s1, "flow")
    d.arrow(s1, s2, "flow")
    d.arrow(s2, s3, "flow")
    d.text(bx + 212, sy - 1, "capacityChecked", "dg-muted", size=11)
    d.text(bx + 212, sy + 12, "[class full]", "dg-muted", size=11)
    d.text(bx + 432, sy - 1, "spotOpened", "dg-muted", size=11)
    d.text(bx + 432, sy + 12, "[next in line]", "dg-muted", size=11)
    d.text(bx + 12, y2 + 128, "Excerpt of the Booking state machine, which has eight transitions in all.", "dg-muted", "start", size=11)
    d.text(bx + 12, y2 + 144, "Gap to settle: the case does not say how \"next in line\" is ordered.", "dg-muted", "start", size=11)
    y3 = 288
    r3 = row(y3, 84, "3  Design", "a specification")
    d.lines(bx + 12, y3 + 24, ["Illustrative design decision: each class's waitlist is ordered by membership tier, then",
                               "by time joined. A promoteNext step runs when a booking is cancelled, and the",
                               "booking screen shows the member's place in line."], "dg-text", "start", lh=19, size=13)
    y4 = 400
    r4 = row(y4, 76, "4  Implementation", "a passed test")
    d.lines(bx + 12, y4 + 26, ["Test: fill a class, cancel one booking, check the first member in line becomes",
                               "Confirmed and is notified. Train desk staff; roll out one studio at a time."],
            "dg-text", "start", lh=20, size=13)
    d.arrow(r1, r2, "flow")
    d.arrow(r2, r3, "flow")
    d.arrow(r3, r4, "flow")
    d.save(OUT + "w03b-waitlist-thread.svg")


def role_matrix():
    d = Diagram(760, 360, title="Typical emphasis of the five analyst roles in each SDLC phase",
                desc="A grid with five analyst roles as rows and the four SDLC phases as columns. The business analyst leads planning and analysis "
                     "and supports design and implementation. The systems analyst supports planning, leads analysis and design, and supports "
                     "implementation. The infrastructure analyst supports planning, is consulted in analysis, and leads design and implementation. "
                     "The change management analyst is consulted in planning, supports analysis and design, and leads implementation. The project "
                     "manager manages the whole project in every phase. This is a teaching guide, not a rule.")
    rx, rw, cx0, cw, gap = 6, 190, 204, 132, 4
    phases = ["Planning", "Analysis", "Design", "Implementation"]
    for i, p in enumerate(phases):
        d.rect(cx0 + i * (cw + gap), 8, cw, 30, "dg-accent")
        d.text(cx0 + i * (cw + gap) + cw / 2, 28, p, weight=700)
    roles = [
        ("Business analyst", "business value, process", "LLSS"),
        ("Systems analyst", "IS design and standards", "SLLS"),
        ("Infrastructure analyst", "hardware, network, data", "SCLL"),
        ("Change mgmt analyst", "people, training, support", "CSSL"),
    ]
    lab = {"L": ("Leads", "dg-accent"), "S": ("Supports", "dg-box"), "C": ("Consulted", "dg-box")}
    y = 46
    for name, focus, lv in roles:
        d.rect(rx, y, rw, 46, "dg-box")
        d.text(rx + 10, y + 20, name, "dg-text", "start", weight=600)
        d.text(rx + 10, y + 37, focus, "dg-muted", "start")
        for i, c in enumerate(lv):
            text, cls = lab[c]
            d.rect(cx0 + i * (cw + gap), y, cw, 46, cls)
            d.text(cx0 + i * (cw + gap) + cw / 2, y + 28, text, "dg-text" if c != "C" else "dg-muted")
        y += 52
    d.rect(rx, y, rw, 46, "dg-box")
    d.text(rx + 10, y + 20, "Project manager", "dg-text", "start", weight=600)
    d.text(rx + 10, y + 37, "time, budget, team, sponsor", "dg-muted", "start")
    d.rect(cx0, y, 4 * cw + 3 * gap, 46, "dg-warn")
    d.text(cx0 + (4 * cw + 3 * gap) / 2, y + 28, "Manages the whole project in every phase", weight=600)
    y += 66
    d.text(rx, y, "Leads: carries the main content of the phase. Supports: contributes regularly. Consulted: called on when needed.", "dg-muted", "start")
    d.text(rx, y + 18, "A teaching guide: real teams vary, and small teams (like Pulse Fitness) combine several roles in one person.", "dg-muted", "start")
    d.save(OUT + "w03b-role-matrix.svg")


if __name__ == "__main__":
    sdlc_phases()
    waitlist_thread()
    role_matrix()
    print("wrote 3 diagrams")
