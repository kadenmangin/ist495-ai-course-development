"""Generate the Week 4 Lecture B diagrams.

Run from the repo root:
    python3 course/lectures/diagrams/src/w04b_diagrams.py
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "..", "scripts", "site"))
from svgkit import Diagram  # noqa: E402

OUT = os.path.join(os.path.dirname(__file__), "..")


def pt(x, y):
    return {"cx": x, "cy": y, "shape": "point"}


def heatmap():
    W, H = 760, 380
    d = Diagram(W, H, title="Technique comparison heatmap",
                desc="A grid comparing five requirements gathering techniques on six rows. Types of information: interviews "
                     "and Joint Application Development cover as-is, improvements and to-be, questionnaires cover as-is and "
                     "improvements, document analysis and observation cover as-is only. Depth: interviews high, Joint "
                     "Application Development high, questionnaires medium, document analysis low, observation low. Breadth: "
                     "interviews low, Joint Application Development medium, questionnaires high, document analysis high, "
                     "observation low. Integration of information: Joint Application Development high, all others low. User "
                     "involvement: interviews medium, Joint Application Development high, questionnaires low, document analysis "
                     "low, observation low. Cost: interviews medium, Joint Application Development low to medium, "
                     "questionnaires low, document analysis low, observation low to medium. Shading shows the amount, not "
                     "whether it is good.")
    d.text(W / 2, 22, "Five gathering techniques compared", weight=700, size=14)
    techs = [("Interviews",), ("Joint Application", "Development (JAD)"), ("Questionnaires",),
             ("Document", "analysis"), ("Observation",)]
    x0, cw, gap = 146, 120, 2
    y = 36
    hh = 40
    for i, lines in enumerate(techs):
        x = x0 + i * cw
        d.rect(x + gap / 2, y, cw - gap, hh, "dg-lane-head", rx=4)
        if len(lines) == 1:
            d.text(x + cw / 2, y + 25, lines[0], weight=700, size=13)
        else:
            d.text(x + cw / 2, y + 17, lines[0], weight=700, size=11)
            d.text(x + cw / 2, y + 33, lines[1], weight=700, size=11)
    rows = [
        ("Types of information", 46, [["As-is, improve-", "ments, to-be"], ["As-is, improve-", "ments, to-be"],
                                      ["As-is,", "improvements"], ["As-is"], ["As-is"]], None),
        ("Depth", 36, ["High", "High", "Medium", "Low", "Low"], True),
        ("Breadth", 36, ["Low", "Medium", "High", "High", "Low"], True),
        ("Integration of information", 36, ["Low", "High", "Low", "Low", "Low"], True),
        ("User involvement", 36, ["Medium", "High", "Low", "Low", "Low"], True),
        ("Cost", 36, ["Medium", "Low-Medium", "Low", "Low", "Low-Medium"], True),
    ]
    y += hh + 4
    cls_for = {"Low": "dg-box", "Medium": "dg-warn", "Low-Medium": "dg-warn", "High": "dg-accent"}
    for label, h, vals, shaded in rows:
        if label == "Integration of information":
            d.text(8, y + h / 2 - 2, "Integration of", anchor="start", size=13, weight=600)
            d.text(8, y + h / 2 + 13, "information", anchor="start", size=13, weight=600)
        elif label == "Types of information":
            d.text(8, y + h / 2 - 2, "Types of", anchor="start", size=13, weight=600)
            d.text(8, y + h / 2 + 13, "information", anchor="start", size=13, weight=600)
        else:
            d.text(8, y + h / 2 + 5, label, anchor="start", size=13, weight=600)
        for i, v in enumerate(vals):
            x = x0 + i * cw
            if shaded:
                d.rect(x + gap / 2, y, cw - gap, h - 2, cls_for[v], rx=4)
                d.text(x + cw / 2, y + h / 2 + 3, v, size=13)
            else:
                d.rect(x + gap / 2, y, cw - gap, h - 2, "dg-box", rx=4)
                d.text(x + cw / 2, y + 18, v[0], "dg-muted", size=12)
                if len(v) > 1:
                    d.text(x + cw / 2, y + 33, v[1], "dg-muted", size=12)
        y += h
    # legend
    y += 14
    d.rect(146, y, 22, 16, "dg-box", rx=3)
    d.text(174, y + 13, "Low", anchor="start", size=12)
    d.rect(222, y, 22, 16, "dg-warn", rx=3)
    d.text(250, y + 13, "Medium or Low-Medium", anchor="start", size=12)
    d.rect(420, y, 22, 16, "dg-accent", rx=3)
    d.text(448, y + 13, "High", anchor="start", size=12)
    d.text(W / 2, y + 40, "Shade shows how much, not whether it is good: high depth helps, high cost does not.",
           "dg-muted", size=12)
    d.text(W / 2, y + 58, "These are general tendencies from the course textbook, not measurements of any one project.",
           "dg-muted", size=12)
    d.save(os.path.join(OUT, "w04b-technique-heatmap.svg"))


def storyboard():
    W, H = 760, 372
    d = Diagram(W, H, title="Storyboard of the Pulse Fitness waitlist",
                desc="A four-panel storyboard of a member using the waitlist. Panel one: a phone shows a Tuesday 6 pm cycling "
                     "class that is full, 20 of 20, with a Join waitlist button. Panel two: the phone shows Waitlisted and 1st "
                     "in line. Panel three: another member cancels and the next in line moves up automatically. Panel four: the "
                     "booking changes from Waitlisted to Confirmed. A box below lists three questions the storyboard raises "
                     "that the case packet does not answer: what if the promoted member is already booked into another class "
                     "at that time, how an Elite member's priority waitlist changes who is next in line, and how the member is "
                     "told.")
    d.text(W / 2, 22, "A storyboard turns a requirement into a story people can react to", weight=700, size=14)
    pw, gap, x0, y0, ph = 176, 12, 10, 40, 158
    panels = [
        ("Full class", ["Cycling, Riverside", "Tue 6:00 pm", "Full: 20 of 20"], "Join waitlist"),
        ("On the list", ["Cycling, Riverside", "Tue 6:00 pm", "Waitlisted", "1st in line"], None),
        ("A spot opens", ["Another member", "cancels. The next", "in line moves up"], None),
        ("Confirmed", ["Cycling, Riverside", "Tue 6:00 pm", "Confirmed"], None),
    ]
    caps = [
        ["1. A member finds a", "class that is full."],
        ["2. She joins the waitlist", "and sees her place in line."],
        ["3. A booked member cancels.", "The next in line moves up."],
        ["4. Her booking changes from", "Waitlisted to Confirmed."],
    ]
    hs = []
    for i, (name, lines, btn) in enumerate(panels):
        x = x0 + i * (pw + gap)
        hs.append(d.rect(x, y0, pw, ph, "dg-box", rx=8))
        d.text(x + pw / 2, y0 + 20, name, weight=700, size=13)
        px, py, pwid, phgt = x + 28, y0 + 32, pw - 56, 112
        d.rect(px, py, pwid, phgt, "dg-lane", rx=10)
        for j, s in enumerate(lines):
            style = "dg-text"
            d.text(px + pwid / 2, py + 20 + j * 18, s, style, size=12)
        if btn:
            d.rect(px + 12, py + phgt - 34, pwid - 24, 24, "dg-accent", rx=6)
            d.text(px + pwid / 2, py + phgt - 17, btn, size=12)
        for j, s in enumerate(caps[i]):
            d.text(x + pw / 2, y0 + ph + 20 + j * 16, s, "dg-muted", size=12)
    for a, b in zip(hs, hs[1:]):
        d.arrow(pt(a["x"] + a["w"] + 1, y0 + ph / 2), pt(b["x"] - 1, y0 + ph / 2), "flow")
    ny = y0 + ph + 62
    d.rect(10, ny, 740, 100, "dg-warn", rx=6)
    d.text(24, ny + 22, "Questions the storyboard raises that the case packet does not answer", anchor="start",
           weight=700, size=13)
    d.text(24, ny + 46, "1. What happens if the promoted member is already booked into another class at that time?",
           anchor="start", size=12)
    d.text(24, ny + 66, "2. How does an Elite member's priority waitlist change who counts as the next in line?",
           anchor="start", size=12)
    d.text(24, ny + 86, "3. How and when is the promoted member told?", anchor="start", size=12)
    d.save(os.path.join(OUT, "w04b-waitlist-storyboard.svg"))


def question_ladder():
    W, H = 760, 340
    d = Diagram(W, H, title="Interview question levels, top-down and bottom-up",
                desc="Three stacked boxes get narrower from top to bottom. High level, very general: How could check-in at "
                     "Pulse Fitness run better? Medium level, moderately specific: What slows the Saturday morning rush at the "
                     "front desk? Low level, very specific: When ClassSpot and the paper binder disagree, what exactly do you "
                     "do next? A downward arrow on the left is labeled top-down: start broad and narrow with follow-ups. An "
                     "upward arrow on the right is labeled bottom-up: start with specifics and widen to the big picture.")
    d.text(W / 2, 22, "The same topic asked at three levels of detail", weight=700, size=14)
    specs = [
        (460, "High level: very general", ["How could check-in at Pulse Fitness run better?"]),
        (400, "Medium level: moderately specific", ["What slows the Saturday morning rush", "at the front desk?"]),
        (340, "Low level: very specific", ["When ClassSpot and the paper binder disagree,", "what exactly do you do next?"]),
    ]
    y = 44
    bh, gap = 72, 20
    for w, label, qs in specs:
        x = (W - w) / 2
        d.rect(x, y, w, bh, "dg-accent" if w == 400 else "dg-box", rx=8)
        d.text(W / 2, y + 22, label, weight=700, size=13)
        for j, q in enumerate(qs):
            d.text(W / 2, y + 42 + j * 16, q, size=12)
        y += bh + gap
    top, bot = 54, 44 + 3 * bh + 2 * gap - 10
    d.arrow(pt(72, top + 36), pt(72, bot), "flow")
    d.text(72, top + 14, "Top-down", weight=700, size=13)
    d.text(72, bot + 22, "broad first,", "dg-muted", size=12)
    d.text(72, bot + 38, "then narrow", "dg-muted", size=12)
    d.arrow(pt(688, bot), pt(688, top + 36), "flow")
    d.text(688, top + 14, "Bottom-up", weight=700, size=13)
    d.text(688, bot + 22, "specifics first,", "dg-muted", size=12)
    d.text(688, bot + 38, "then widen", "dg-muted", size=12)
    d.save(os.path.join(OUT, "w04b-question-levels.svg"))


if __name__ == "__main__":
    heatmap()
    storyboard()
    question_ladder()
    print("wrote w04b diagrams")
