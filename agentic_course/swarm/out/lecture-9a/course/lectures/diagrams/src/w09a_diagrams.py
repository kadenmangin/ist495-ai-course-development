"""Generate the Lecture 9A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w09a_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def fit(s, width, size=12):
    if len(s) * size * 0.56 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def card(d, x, y, w, h, lines, cls="dg-box", size=12, weight=None):
    """A rectangle with one to three centred lines of text."""
    d.rect(x, y, w, h, cls)
    n = len(lines)
    for i, s in enumerate(lines):
        fit(s, w - 10, size)
        d.text(x + w / 2, y + h / 2 + 4 + (i - (n - 1) / 2) * 15, s, size=size, weight=weight)
    return d._box(x, y, w, h)


# ------------------------------------------------------------ concept map ---
def concept_map():
    d = Diagram(760, 440, title="Concept map of Weeks 1 to 8",
                desc="Concept map in four columns that read left to right. Column one, Weeks 1 to 3, context and "
                     "planning: systems, boundaries and flows; technology and society with diffusion, the TOE "
                     "framework and the hype cycle; planning, feasibility and the business case; the SDLC phases and "
                     "analyst roles. Column two, Weeks 4 and 5, requirements: methodologies from waterfall to agile; "
                     "functional and non-functional requirements; the five gathering techniques; traceability and "
                     "as-is versus to-be. Column three, Weeks 5 to 7, models: use-case diagram, class diagram, "
                     "activity and sequence diagrams, state machine diagram. Column four, Week 8, bridge to design: "
                     "fidelity and balancing; layers and packages; coupling, cohesion and connascence; build, buy, "
                     "outsource or hybrid. Arrows run from each column to the next. Below the columns a band for "
                     "traceability and fidelity spans columns two to four, and a band for the Pulse Fitness case spans "
                     "all four.")
    cols = [
        (10, "Weeks 1 to 3", "Context and planning",
         [["Systems, boundary,", "inputs and outputs"], ["Technology and society:", "TOE, hype cycle"],
          ["Feasibility and", "the business case"], ["SDLC phases and", "analyst roles"]]),
        (200, "Weeks 4 and 5", "Requirements",
         [["Methodologies:", "waterfall to agile"], ["Functional and", "non-functional"],
          ["Five gathering", "techniques"], ["Traceability, as-is", "and to-be"]]),
        (390, "Weeks 5 to 7", "Models",
         [["Use-case diagram:", "who, for what goal"], ["Class diagram:", "what exists"],
          ["Activity, sequence:", "flow and messages"], ["State machine:", "one object over time"]]),
        (580, "Week 8", "Bridge to design",
         [["Fidelity and", "balancing"], ["Layers and", "packages"],
          ["Coupling, cohesion,", "connascence"], ["Build, buy, outsource", "or hybrid"]]),
    ]
    w = 170
    heads = []
    for x, wk, name, items in cols:
        h = card(d, x, 14, w, 52, [wk, name], "dg-accent", 13, 700)
        heads.append(h)
        for i, ln in enumerate(items):
            card(d, x, 82 + i * 62, w, 50, ln, "dg-box", 12)
    for a, b in zip(heads, heads[1:]):
        d.arrow(a, b, kind="flow")
    card(d, 200, 340, 550, 34, ["Traceability and fidelity: requirement to model, and back"],
         "dg-warn", 12)
    card(d, 10, 388, 740, 34, ["Pulse Fitness case: one set of facts and one set of canonical models used in every week"],
         "dg-good", 12)
    d.save(OUT + "w09a-concept-map.svg")


# --------------------------------------------------------- which diagram ---
def which_diagram():
    d = Diagram(760, 470, title="Which diagram answers which question",
                desc="A decision chart with six rows. Each row pairs a question with the diagram that answers it and "
                     "cue words that point to it. Who uses the system and for what goal: use-case diagram, cue words "
                     "actor, goal, include, extend. What things must the system know about and how are they linked: "
                     "class diagram, cue words has, belongs to, how many, kind of. In what order does work happen with "
                     "decisions and parallel steps: activity diagram, cue words then, if, at the same time, who does "
                     "it. Which messages pass between parties in one scenario: sequence diagram, cue words asks, "
                     "calls, replies, in order. Which conditions does one object pass through in its life: state "
                     "machine diagram, cue words status, only when, after, guard. Which groups of classes sit in which "
                     "layer and who depends on whom: package diagram, cue words layer, depends on, partition.")
    d.text(10, 20, "The question in the scenario", "dg-text", "start", 13, 700)
    d.text(400, 20, "The diagram", "dg-text", "start", 13, 700)
    d.text(582, 20, "Cue words to listen for", "dg-text", "start", 13, 700)
    rows = [
        (["Who uses the system, and", "for what goal?"], "Use-case diagram", "Week 5",
         ["actor, goal, include,", "extend, system boundary"]),
        (["What things must the system", "know about, and how are they linked?"], "Class diagram", "Week 6",
         ["has, belongs to, how many,", "is a kind of"]),
        (["In what order does the work happen,", "with decisions and parallel steps?"], "Activity diagram", "Week 7",
         ["then, if, at the same time,", "who does this step"]),
        (["Which messages pass between", "parties in one scenario?"], "Sequence diagram", "Week 7",
         ["asks, calls, replies,", "in this order"]),
        (["Which conditions does one", "object pass through in its life?"], "State machine diagram", "Week 7",
         ["status, only when, after,", "guard, event"]),
        (["Which groups of classes sit in", "which layer, who depends on whom?"], "Package diagram", "Week 8",
         ["layer, depends on,", "partition, package"]),
    ]
    y = 34
    for q, name, wk, cue in rows:
        qh = card(d, 10, y, 340, 56, q, "dg-box", 12)
        dh = card(d, 392, y, 176, 56, [name, wk], "dg-accent", 13, 700)
        d.arrow(qh, dh, kind="flow")
        for i, c in enumerate(cue):
            fit(c, 190, 12)
            d.text(582, y + 24 + i * 15, c, "dg-muted", "start", 12)
        y += 70
    d.text(10, 462, "Cue words are hints, not proof. Read the whole question, then name the one thing it asks you to show.",
           "dg-muted", "start", 12)
    d.save(OUT + "w09a-which-diagram.svg")


# ------------------------------------------------------------ booking grid ---
def booking_grid():
    d = Diagram(760, 450, title="Booking state machine as a grid of 35 state and event pairs",
                desc="A grid of seven states (rows) against five events (columns). The states are Requested, "
                     "Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. The events are "
                     "capacityChecked, spotOpened, memberCancels, checkIn and classEnds. Seven cells are filled and "
                     "hold the eight transitions: Requested on capacityChecked has two, T1 to Confirmed and T2 to "
                     "Waitlisted; Waitlisted on spotOpened is T3 to Confirmed; Waitlisted on memberCancels is T4 to "
                     "Cancelled; Confirmed on memberCancels is T5 to Cancelled; Confirmed on checkIn is T6 to "
                     "CheckedIn; Confirmed on classEnds is T7 to NoShow; CheckedIn on classEnds is T8 to Completed. "
                     "The other 28 cells are empty, including every cell in the rows for Completed, Cancelled and "
                     "NoShow. A list under the grid gives the guard on each transition.")
    events = ["capacityChecked", "spotOpened", "memberCancels", "checkIn", "classEnds"]
    states = ["Requested", "Confirmed", "Waitlisted", "CheckedIn", "Completed", "Cancelled", "NoShow"]
    cells = {
        ("Requested", "capacityChecked"): ["T1 to Confirmed", "T2 to Waitlisted"],
        ("Waitlisted", "spotOpened"): ["T3 to Confirmed"],
        ("Waitlisted", "memberCancels"): ["T4 to Cancelled"],
        ("Confirmed", "memberCancels"): ["T5 to Cancelled"],
        ("Confirmed", "checkIn"): ["T6 to CheckedIn"],
        ("Confirmed", "classEnds"): ["T7 to NoShow"],
        ("CheckedIn", "classEnds"): ["T8 to Completed"],
    }
    x0, cw, y0 = 100, 130, 36
    d.text(10, 22, "State (row) / event (column)", "dg-muted", "start", 12)
    for j, e in enumerate(events):
        d.text(x0 + j * cw + cw / 2, 28, e, "dg-mono", "middle", 12)
    y = y0
    for s in states:
        rh = 52 if s == "Requested" else 36
        d.text(x0 - 8, y + rh / 2 + 4, s, "dg-text", "end", 13, 600)
        for j, e in enumerate(events):
            lines = cells.get((s, e))
            cls = "dg-accent" if lines else "dg-box"
            d.rect(x0 + j * cw, y, cw, rh, cls, rx=2)
            if lines:
                for i, ln in enumerate(lines):
                    fit(ln, cw - 8, 12)
                    d.text(x0 + j * cw + cw / 2, y + rh / 2 + 4 + (i - (len(lines) - 1) / 2) * 15, ln, size=12)
        y += rh
    d.text(10, y + 22, "7 filled pairs hold 8 transitions (Requested has two on one event). 28 pairs are empty. 7 x 5 = 35.",
           "dg-text", "start", 13, 700)
    guards = [
        "T1 [seats available]", "T2 [class full]", "T3 [next in line]", "T4 no guard",
        "T5 [before class start]", "T6 [on class day, before class end]", "T7 [never checked in]", "T8 no guard",
    ]
    for i, g in enumerate(guards):
        col, row = divmod(i, 4)
        d.text(10 + col * 380, y + 50 + row * 18, g, "dg-mono", "start", 12)
    d.text(10, y + 130, "Empty does not mean forgotten: most empty pairs are meaningless. A few deserve a question for the sponsor.",
           "dg-muted", "start", 12)
    d.save(OUT + "w09a-booking-grid.svg")


if __name__ == "__main__":
    concept_map()
    which_diagram()
    booking_grid()
    print("wrote w09a diagrams")
