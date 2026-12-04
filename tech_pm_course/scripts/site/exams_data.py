# -*- coding: utf-8 -*-
"""Structured exam content (midterm + final) for the ETI 3XX interactive site.

Multi-part quantitative problems are split into individually answerable
sub-items so each can be auto-graded or self-scored; a shared "context" block
(the scenario / given data) renders once above each problem's sub-items via
the quiz engine's context-grouping support.

How it is used: build_quizzes.py imports EXAMS (a list with two entries, the midterm and the final) and writes one page per
exam. Each exam is a dict with page details and a "questions" list. Question types are the same as in quizzes_data.py (mc, short,
numeric) plus "essay" (written, self-scored with the "selfOptions" score choices). Many questions share a "context" scenario,
so they are shown grouped under one heading ("contextLabel").
"""
# COURSE_LABEL is the header text; base and network_table are shared helpers (network_table builds an HTML table of activities).
from quizzes_data import COURSE_LABEL, base, network_table  # noqa: F401

# The list that build_quizzes.py reads; the midterm and final are appended at the end of their sections.
EXAMS = []

# =============================================================== Midterm ===
# Page details of the midterm exam. "questions" starts empty and is filled in by the code below.
exam = {
    "id": "midterm",
    "kind": "exam",
    "courseLabel": COURSE_LABEL,
    "pagetitle": "Midterm Exam",
    "title": "Midterm Exam",
    "subtitle": "Weeks 1–7 · Fundamentals through Cost & EVM",
    "description": "Interactive practice version of the ETI 3XX midterm: 100 points across multiple choice, quantitative problems, and scenario essays.",
    "points": 100, "minutes": 75, "attempts": 1, "objective": "CO-1–CO-5",
    "resourcesNote": "One double-sided note page · Calculator · No devices",
    "backHref": "../index.html", "backLabel": "Course Home",
    "instructions": (
        "<p>Covers Weeks 1–7 (Ch. 1–7; Ch. 11 risk content not included). Section I is "
        "multiple choice/short answer (38 pts), Section II is quantitative (37 pts, show your work), "
        "Section III is scenario essay — answer any two of the three (25 pts, self-scored here).</p>"
        "<p>For quantitative items, a correct method with an arithmetic slip earns most of the credit — "
        "this practice version grades the final number, so treat a near-miss as a signal to recheck your work, "
        "not necessarily a zero on the real exam.</p>"
    ),
    "questions": [],
}

# ---- Section I: MC (14 x 2 pts) + short answer (2 x 5 pts) ----
# Midterm multiple choice questions as tuples: (id, question text, the four options, the correct letter, feedback by letter).
mc_items = [
    ("m1", "A project is best defined as:",
     ["Any large, complex, expensive undertaking",
      "A temporary endeavor undertaken to create a unique product, service, or result",
      "A permanent team organized around a technology",
      "A set of operational tasks with a deadline"], "B",
     {"B": "Correct.", "A": "Too loose — size/cost/complexity don't define a project.",
      "C": "Describes an ongoing operational team, not a project.",
      "D": "Operational tasks with a deadline are still operations, not a unique deliverable."}),
    ("m2", "“Progressive elaboration” means:",
     ["Continuously adding new features as stakeholders request them",
      "Developing project detail in greater depth as more becomes known",
      "Escalating decisions up the management chain",
      "Increasing the budget as the project proceeds"], "B",
     {"B": "Correct.", "A": "That is scope creep.", "C": "That is escalation.",
      "D": "That is budget/estimate refinement, a different concept."}),
    ("m3", "In a <strong>balanced matrix</strong> organization, project-manager authority is best described as:",
     ["None — functional managers control everything",
      "Total — the team reports solely to the PM",
      "Shared — genuine negotiation between the PM and functional managers",
      "Limited to budget decisions only"], "C",
     {"C": "Correct — shared authority, real negotiation.", "A": "That's a weak matrix.",
      "B": "That's a projectized (or strong-matrix) structure.",
      "D": "Not how balanced-matrix authority is split."}),
    ("m4", "Which is the correct order of the five process groups as they <em>begin</em>?",
     ["Planning, Initiating, Executing, Closing, Monitoring &amp; Controlling",
      "Initiating, Planning, Executing, Monitoring &amp; Controlling, Closing",
      "Initiating, Executing, Planning, Closing, Monitoring &amp; Controlling",
      "Planning, Executing, Monitoring &amp; Controlling, Initiating, Closing"], "B",
     {"B": "Correct (they still overlap/repeat within phases).", "A": "Out of order.",
      "C": "Out of order.", "D": "Out of order."}),
    ("m5", "The project charter's main purpose is to:",
     ["Provide a detailed work breakdown structure",
      "Formally authorize the project and give the PM authority to apply resources",
      "Record the daily status of the project",
      "List every project risk with a response plan"], "B",
     {"B": "Correct.", "A": "A planning output (Week 4), not charter content.",
      "C": "That is status reporting.", "D": "High-level risks only belong in the charter; full response plans are Week 8–9 work."}),
    ("m6", "A business case should always include, among its options, a:",
     ["Fixed-price contract", "Do-nothing / minimal option", "Cloud-hosting option", "Change control board"], "B",
     {"B": "Correct — always include do-nothing/minimal as the comparison baseline.",
      "A": "A possible analysis, not a required option.", "C": "A possible analysis, not a required option.",
      "D": "A governance mechanism, not a business-case option."}),
    ("m7", "NPV is preferred to simple payback period because NPV:",
     ["Requires no discount rate", "Accounts for the time value of money and the full analysis horizon",
      "Is always positive for good projects", "Ignores cash flows after breakeven"], "B",
     {"B": "Correct.", "A": "False — NPV needs a discount rate.",
      "C": "“Good” projects can still show negative NPV under a high hurdle rate.",
      "D": "That describes payback, which NPV corrects for."}),
    ("m8", "Which is a <strong>measurable</strong> objective suitable for a charter?",
     ["“Improve the customer checkout experience”", "“Deliver a reliable, modern POS”",
      "“Achieve median transaction time ≤ 45 seconds within 60 days of a store's go-live”",
      "“Make stakeholders happy”"], "C",
     {"C": "Correct — specific, measurable, time-bound.", "A": "Not measurable.",
      "B": "Not measurable.", "D": "Not measurable."}),
    ("m9", "The scope baseline consists of:",
     ["The charter and the business case", "The approved scope statement, the WBS, and the WBS dictionary",
      "The schedule baseline and the cost baseline", "The requirements traceability matrix only"], "B",
     {"B": "Correct.", "A": "Initiating documents, not the scope baseline.",
      "C": "Those are the other two baselines.", "D": "The RTM supports scope but isn't the baseline."}),
    ("m10", "The <strong>100% rule</strong> for a WBS means:",
     ["Every work package is exactly 100 hours",
      "The children of each element together represent all — and only — the work of that element",
      "100% of the team must sign off on the WBS", "The WBS must be 100% complete before planning starts"], "B",
     {"B": "Correct — at every level.", "A": "Confuses it with the 8/80 sizing guideline.",
      "C": "Not about team voting.", "D": "Nonsense timing claim."}),
    ("m11", "“Gold plating” is:",
     ["Uncontrolled expansion of scope requested by stakeholders",
      "The team adding features that were never requested",
      "Formal customer acceptance of deliverables", "A schedule-compression technique"], "B",
     {"B": "Correct.", "A": "That is scope creep.", "C": "That is validate scope.",
      "D": "A scheduling concept, unrelated."}),
    ("m12", "On a schedule network, an activity's <strong>total float</strong> is:",
     ["LS − ES (time it can slip without delaying the project finish)",
      "The number of resources assigned", "The difference between its optimistic and pessimistic estimates",
      "Always zero for the first activity"], "A",
     {"A": "Correct.", "B": "Float is a time property, not a resource count.",
      "C": "That is the estimate range, unrelated.", "D": "The first activity is often but not always critical."}),
    ("m13", "Crashing shortens a project only when applied to an activity that is:",
     ["The most expensive in the plan", "On the critical path and effort-driven",
      "The one with the most total float", "Performed by an external vendor"], "B",
     {"B": "Correct.", "A": "Cost/size is irrelevant to crash effectiveness.",
      "C": "Largest float means it's not critical.", "D": "Vendor status doesn't determine crash effectiveness."}),
    ("m14", "If CPI = 0.90 and SPI = 1.05, the project is:",
     ["Over budget and behind schedule", "Over budget but ahead of schedule",
      "Under budget and ahead of schedule", "Exactly on plan"], "B",
     {"B": "Correct — CPI &lt; 1 → over budget; SPI &gt; 1 → ahead of schedule.",
      "A": "SPI &gt; 1 means ahead, not behind.", "C": "CPI &lt; 1 means over budget, not under.",
      "D": "On plan would be CPI = SPI = 1.0."}),
]
# Turn each tuple into a full question dict. Options get the letters A to D in order; every item is worth 2 points.
for qid, prompt, opts, ans, fb in mc_items:
    letters = "ABCD"
    exam["questions"].append({
        "id": qid, "type": "mc", "points": 2, "difficulty": "Mixed", "obj": "Wks 1–7",
        "prompt": prompt,
        "options": [{"k": letters[i], "t": t} for i, t in enumerate(opts)],
        "answer": ans, "feedback": fb, "ref": "Midterm Section I.",
    })

# Short-answer questions are not auto-graded: the student compares with the model answer and scores themselves with the rubric.
exam["questions"].append({
    "id": "m15", "type": "short", "points": 5, "difficulty": "Short answer", "obj": "Wks 1–2",
    "prompt": "In two or three sentences, explain the difference between the <strong>project life cycle</strong>, the <strong>systems development life cycle (SDLC)</strong>, and the <strong>product life cycle</strong>, with one example of each from an IT context.",
    "model": "The <em>project life cycle</em> is the management arc of the project (e.g., Concept → Plan → Execute → Close for the POS program). The <em>SDLC</em> is the build recipe used during execution (e.g., requirements → design → build → test → deploy for the e-commerce software). The <em>product life cycle</em> is the delivered product's market/service life (e.g., the POS system in production use for ~10 years, through upgrades, until retirement).",
    "rubric": ["1 pt per correct definition (3 total).", "1 pt for two correct distinct examples.",
               "1 pt for the third example (cap 5).", "−2 if SDLC and product life cycle are swapped."],
    "ref": "Midterm Q15.",
})
exam["questions"].append({
    "id": "m16", "type": "short", "points": 5, "difficulty": "Short answer", "obj": "Wk 3",
    "prompt": "A store manager emails you a “small” new requirement. Describe the steps of <strong>integrated change control</strong> you would follow, and explain why both “always say yes” and “always say no” are wrong.",
    "model": "(1) Log the request in a change log; (2) perform impact analysis across scope, schedule, cost, risk, quality; (3) route to the decision authority — the PM under a pre-set threshold, otherwise the change control board; (4) if approved, update the baselines and plan, then communicate and execute; if rejected, record why. “Always say yes” causes uncontrolled scope creep that silently breaks schedule/budget; “always say no” blocks legitimate value and drives stakeholders to work around the PM.",
    "rubric": ["3 pts — the process steps, especially impact analysis + baseline update.",
               "2 pts — the yes/no explanation."],
    "ref": "Midterm Q16.",
})

# ---- Section II: Problem A (financial justification) ----
# CTX_A is a scenario shared by all the Problem A questions; it is shown once above them.
CTX_A = (
    "A technology project requires <strong>$300,000</strong> now (period 0). It returns net cash flows of "
    "<strong>$90,000</strong>, <strong>$140,000</strong>, and <strong>$160,000</strong> at the end of years 1, 2, "
    "and 3. The discount rate is <strong>10%</strong>."
)
# A "numeric" question is auto-graded: a reply within "tolerance" of "answer" is correct.
exam["questions"].append({
    "id": "a1", "type": "numeric", "points": 3, "difficulty": "Application", "obj": "Wk 3",
    "context": CTX_A, "contextLabel": "Problem A — Financial Justification (9 pts)",
    "prompt": "Compute the <strong>simple (undiscounted) payback period</strong>, to one decimal place (years).",
    "answer": 2.4, "unit": "years", "tolerance": 0.05,
    "feedback": {
        "ok": "Correct. Cumulative: −300,000 → −210,000 (Y1) → −70,000 (Y2) → +90,000 (Y3). Payback = 2 + 70,000/160,000 = 2.4 years.",
        "no": "Payback = 2 + 70,000/160,000 = 2.4 years. A bare “3” ignores within-year interpolation.",
    },
    "ref": "Midterm Problem A1.",
})
exam["questions"].append({
    "id": "a2", "type": "numeric", "points": 5, "difficulty": "Application", "obj": "Wk 3",
    "context": CTX_A, "contextLabel": "Problem A — Financial Justification (9 pts)",
    "prompt": "Compute the <strong>NPV</strong> at 10%. (On the real exam, show the discounted cash flow for each year — the table itself is worth credit there.)",
    "answer": 17730, "unit": "$", "tolerance": 200,
    "feedback": {
        "ok": "Correct — discounted: 81,818 + 115,702 + 120,210 = 317,730; NPV = 317,730 − 300,000 = +$17,730.",
        "no": "PV by year: 90,000/1.1=81,818; 140,000/1.21=115,702; 160,000/1.331=120,210. Sum 317,730; NPV = 317,730 − 300,000 = +$17,730. Summing undiscounted flows (390,000 − 300,000 = 90,000) is the most common miss.",
    },
    "ref": "Midterm Problem A2.",
})
exam["questions"].append({
    "id": "a3", "type": "short", "points": 1, "difficulty": "Application", "obj": "Wk 3",
    "context": CTX_A, "contextLabel": "Problem A — Financial Justification (9 pts)",
    "prompt": "State whether the NPV supports proceeding, and why.",
    "model": "NPV &gt; 0 → proceed; the project clears the 10% required return.",
    "rubric": ["1.0 — says proceed, and connects it to clearing the discount-rate hurdle.", "0 — no clear recommendation."],
    "ref": "Midterm Problem A3.",
})

# ---- Section II: Problem B (CPM) ----
# CTX_B: the activity table and rules for Problem B (critical path method).
CTX_B = (
    "All dependencies are Finish-to-Start. Durations in working days. Day 1 is the first working day; "
    "EF = ES + Duration − 1."
    + network_table(
        "Network for Problem B",
        [("A", "6", "—"), ("B", "8", "A"), ("C", "5", "A"), ("D", "9", "B, C"), ("E", "4", "C"), ("F", "3", "D, E")],
    )
)
# An "essay" question: the student writes a full answer, then compares with the model answer and picks their own score from selfOptions.
exam["questions"].append({
    "id": "b1", "type": "essay", "points": 8, "difficulty": "Application", "obj": "Wk 5",
    "context": CTX_B, "contextLabel": "Problem B — Critical Path Method (16 pts)",
    "prompt": "Compute <strong>ES, EF, LS, LF, and total float</strong> for every activity. Write your table (one line per activity is fine).",
    "model": (
        "<table><thead><tr><th>Act</th><th>Dur</th><th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>Float</th></tr></thead><tbody>"
        "<tr><td>A</td><td>6</td><td>1</td><td>6</td><td>1</td><td>6</td><td>0</td></tr>"
        "<tr><td>B</td><td>8</td><td>7</td><td>14</td><td>7</td><td>14</td><td>0</td></tr>"
        "<tr><td>C</td><td>5</td><td>7</td><td>11</td><td>10</td><td>14</td><td>3</td></tr>"
        "<tr><td>D</td><td>9</td><td>15</td><td>23</td><td>15</td><td>23</td><td>0</td></tr>"
        "<tr><td>E</td><td>4</td><td>12</td><td>15</td><td>20</td><td>23</td><td>8</td></tr>"
        "<tr><td>F</td><td>3</td><td>24</td><td>26</td><td>24</td><td>26</td><td>0</td></tr>"
        "</tbody></table>"
    ),
    "rubric": ["8 pts total, −0.5 per wrong cell (cap −4 if propagation is consistent).", "Float column required for full credit."],
    "selfOptions": ["8", "6", "4", "2", "0"],
    "ref": "Midterm Problem B1.",
})
exam["questions"].append({
    "id": "b2path", "type": "short", "points": 2, "difficulty": "Application", "obj": "Wk 5",
    "context": CTX_B, "contextLabel": "Problem B — Critical Path Method (16 pts)",
    "prompt": "State the <strong>critical path</strong>.",
    "model": "A → B → D → F.",
    "rubric": ["2.0 — A, B, D, F.", "0 — names B as non-critical, or the longest single activity."],
    "ref": "Midterm Problem B2.",
})
exam["questions"].append({
    "id": "b2dur", "type": "numeric", "points": 2, "difficulty": "Application", "obj": "Wk 5",
    "context": CTX_B, "contextLabel": "Problem B — Critical Path Method (16 pts)",
    "prompt": "State the <strong>project duration</strong>, in working days.",
    "answer": 26, "unit": "working days",
    "feedback": {"ok": "Correct — 26 working days (A+B+D+F = 6+8+9+3).",
                 "no": "26 working days (A+B+D+F = 6+8+9+3)."},
    "ref": "Midterm Problem B2.",
})
exam["questions"].append({
    "id": "b3num", "type": "numeric", "points": 2, "difficulty": "Analysis", "obj": "Wk 5",
    "context": CTX_B, "contextLabel": "Problem B — Critical Path Method (16 pts)",
    "prompt": "Activity <strong>C</strong> slips by 3 days (now 8, was 5). By how many days does the <strong>project finish date</strong> move?",
    "answer": 0, "unit": "days",
    "feedback": {
        "ok": "Correct — 0 days. C has 3 days of total float; slipping exactly 3 days consumes it. C's path A-C-D-F becomes 6+8+9+3 = 26, tying the critical path.",
        "no": "0 days. C has 3 days of total float, and the slip is exactly 3 days — fully absorbed. “3 days later” ignores the float.",
    },
    "ref": "Midterm Problem B3.",
})
exam["questions"].append({
    "id": "b3short", "type": "short", "points": 2, "difficulty": "Analysis", "obj": "Wk 5",
    "context": CTX_B, "contextLabel": "Problem B — Critical Path Method (16 pts)",
    "prompt": "Explain your Problem B3 answer using float.",
    "model": "C has 3 days of total float (LS − ES = 10 − 7). Slipping C by exactly 3 days consumes all of that float without pushing C's finish past the critical path's pace, so the project finish date does not move — though C's path (A-C-D-F = 26) now ties the original critical path, so there are two critical paths going forward.",
    "rubric": ["2.0 — correctly cites C's float and explains why the finish doesn't move.", "0 — no float-based reasoning."],
    "ref": "Midterm Problem B3.",
})

# ---- Section II: Problem C (EVM) ----
# CTX_C: the data for the earned-value problem.
CTX_C = (
    "Status date: end of Month 5. <strong>BAC = $900,000.</strong> PV = $400,000 · EV = $340,000 · AC = $400,000."
)
# The Problem C numeric questions follow one pattern, so they are generated from tuples: (id, points, prompt, correct number, tolerance, unit, feedback if right, feedback if wrong).
for qid, pts, prompt, ans, tol, unit, fb_ok, fb_no in [
    ("c1cv", 1.5, "Compute <strong>CV</strong>. Include the sign.", -60000, 1, "$",
     "Correct — CV = EV − AC = 340,000 − 400,000 = −$60,000 (over cost).",
     "CV = EV − AC = 340,000 − 400,000 = −$60,000."),
    ("c1sv", 1.5, "Compute <strong>SV</strong>. Include the sign.", -60000, 1, "$",
     "Correct — SV = EV − PV = 340,000 − 400,000 = −$60,000 (behind schedule).",
     "SV = EV − PV = 340,000 − 400,000 = −$60,000."),
    ("c1cpi", 1.5, "Compute <strong>CPI</strong>. Round to two decimals.", 0.85, 0.005, "",
     "Correct — CPI = EV / AC = 340,000 / 400,000 = 0.85.",
     "CPI = EV / AC = 340,000 / 400,000 = 0.85. Inverting (AC/EV) gives 1.18, a common error."),
    ("c1spi", 1.5, "Compute <strong>SPI</strong>. Round to two decimals.", 0.85, 0.005, "",
     "Correct — SPI = EV / PV = 340,000 / 400,000 = 0.85.",
     "SPI = EV / PV = 340,000 / 400,000 = 0.85."),
]:
    exam["questions"].append({
        "id": qid, "type": "numeric", "points": pts, "difficulty": "Application", "obj": "Wk 7",
        "context": CTX_C, "contextLabel": "Problem C — Earned Value Management (12 pts)",
        "prompt": prompt, "answer": ans, "unit": unit, "tolerance": tol,
        "feedback": {"ok": fb_ok, "no": fb_no}, "ref": "Midterm Problem C1.",
    })
exam["questions"].append({
    "id": "c2eac", "type": "numeric", "points": 2, "difficulty": "Application", "obj": "Wk 7",
    "context": CTX_C, "contextLabel": "Problem C — Earned Value Management (12 pts)",
    "prompt": "Compute <strong>EAC</strong> assuming CPI continues.",
    "answer": 1058824, "unit": "$", "tolerance": 50,
    "feedback": {"ok": "Correct — EAC = BAC / CPI = 900,000 / 0.85 = $1,058,824.",
                 "no": "EAC = BAC / CPI = 900,000 / 0.85 = $1,058,824. Using AC + (BAC − EV) is the wrong formula for “CPI continues.”"},
    "ref": "Midterm Problem C2.",
})
exam["questions"].append({
    "id": "c2vac", "type": "numeric", "points": 2, "difficulty": "Application", "obj": "Wk 7",
    "context": CTX_C, "contextLabel": "Problem C — Earned Value Management (12 pts)",
    "prompt": "Compute <strong>VAC</strong> (using the EAC above).",
    "answer": -158824, "unit": "$", "tolerance": 50,
    "feedback": {"ok": "Correct — VAC = BAC − EAC = 900,000 − 1,058,824 = −$158,824.",
                 "no": "VAC = BAC − EAC = 900,000 − 1,058,824 = −$158,824."},
    "ref": "Midterm Problem C2.",
})
exam["questions"].append({
    "id": "c3tcpi", "type": "numeric", "points": 1, "difficulty": "Application", "obj": "Wk 7",
    "context": CTX_C, "contextLabel": "Problem C — Earned Value Management (12 pts)",
    "prompt": "Compute <strong>TCPI to hit BAC</strong>. Round to two decimals.",
    "answer": 1.12, "unit": "", "tolerance": 0.01,
    "feedback": {"ok": "Correct — (900,000−340,000)/(900,000−400,000) = 560,000/500,000 = 1.12.",
                 "no": "(900,000−340,000)/(900,000−400,000) = 560,000/500,000 = 1.12."},
    "ref": "Midterm Problem C3.",
})
exam["questions"].append({
    "id": "c3judge", "type": "short", "points": 1, "difficulty": "Analysis", "obj": "Wk 7",
    "context": CTX_C, "contextLabel": "Problem C — Earned Value Management (12 pts)",
    "prompt": "State in one sentence whether hitting BAC is credible.",
    "model": "Not credible — the team is running CPI 0.85 but would need to sustain 1.12 on all remaining work, without a scope cut, added funding, or a re-baseline.",
    "rubric": ["1.0 — says not credible and contrasts 0.85 vs. 1.12.", "0 — says the budget is still achievable with no change."],
    "ref": "Midterm Problem C3.",
})

# ---- Section III: essays (answer 2 of 3, self-scored) ----
# Added to each essay prompt so students know the real exam asks for only two of the three.
ESSAY_NOTE = " On the real exam, answer only two of the three; here, try whichever you like and self-score."
exam["questions"].append({
    "id": "s1", "type": "essay", "points": 12.5, "difficulty": "Essay", "obj": "Wks 2, 10–11",
    "prompt": "<strong>Life-cycle choice.</strong> Summit Outdoors must (a) roll out new POS hardware and software to 120 stores and (b) build a new customer-facing e-commerce site. Recommend a delivery approach (predictive, Agile, or hybrid) for each, and justify each choice against at least three factors. Explain why one program can legitimately run two different approaches." + ESSAY_NOTE,
    "model": "POS rollout → <strong>predictive</strong> (all-or-nothing per store; stable, regulated payment requirements; high cost of in-store rework; logistics-driven — accept “predictive with Kanban for wave logistics”). E-commerce → <strong>Agile</strong> (decomposable features; changing market/merchandising priorities; product owner available; early increments give real feedback). Must explain that different workstreams have different characteristics, so one hybrid program legitimately runs both, coordinated at the program level.",
    "rubric": ["5 — correctness of concepts", "5 — application to the specifics given", "2.5 — clarity and organization",
               "Deduct for: one approach recommended for both with no justification; fewer than 3 factors cited; no explanation of why hybrid is coherent."],
    "ref": "Midterm S1.",
})
exam["questions"].append({
    "id": "s2", "type": "essay", "points": 12.5, "difficulty": "Essay", "obj": "Wk 3",
    "prompt": "<strong>Charter quality.</strong> You are handed a draft charter whose objectives read: “modernize the POS,” “keep costs reasonable,” and “satisfy the stores.” Rewrite each as a measurable objective, and explain what specific problems a vague charter causes later in scope, schedule, and change control." + ESSAY_NOTE,
    "model": "Examples: “modernize the POS” → “all 120 stores live on the new POS by Sept 30, with median transaction time ≤ 45 s and uptime ≥ 99.9% in the first 60 days”; “keep costs reasonable” → “total one-time spend ≤ $6.2M; monthly cost variance within ±5% of baseline after Month 3”; “satisfy the stores” → “≥ 90% of store managers rate go-live support 'satisfactory or better'; ≤ 1 Sev-1 incident per store in the first 30 days.” A vague charter causes scope disputes (no baseline to test “in scope?”), unfalsifiable acceptance, and change control with nothing to measure impact against.",
    "rubric": ["5 — correctness of concepts", "5 — application to the specifics given", "2.5 — clarity and organization",
               "Deduct for rewrites that are still not measurable, or no discussion of downstream consequences."],
    "ref": "Midterm S2.",
})
exam["questions"].append({
    "id": "s3", "type": "essay", "points": 12.5, "difficulty": "Essay", "obj": "Wk 7",
    "prompt": "<strong>EVM narrative.</strong> A workstream reports CPI 0.82 and SPI 0.88 at the one-third mark, against a hard external go-live date. Write the status narrative you would give the steering committee: what the numbers mean, whether the original budget is still credible, how the schedule pressure and the cost pressure interact, and what you recommend." + ESSAY_NOTE,
    "model": "CPI 0.82 = getting $0.82 of value per $1; SPI 0.88 = ~88% of planned progress; at the one-third mark both well below 1.0 is a serious early signal. Original budget: not credible — EAC ≈ BAC/0.82 ≈ 22% over; recovering needs a TCPI far above current performance. Interaction: the hard date means schedule risk dominates, so the likely moves (crash, add resources, overtime) worsen the cost trend — the two pressures compound. Recommendation: escalate now for reserve, bring a de-scope option, re-baseline after the next gate, protect the date.",
    "rubric": ["5 — correctness of concepts", "5 — application to the specifics given", "2.5 — clarity and organization",
               "Deduct for: only restating numbers with no forecast; claiming the budget is recoverable “with effort”; ignoring the date/cost interaction."],
    "ref": "Midterm S3.",
})

# The midterm is finished; add it to the list of exams.
EXAMS.append(exam)

# ================================================================= Final ===
# Page details of the final exam, built the same way as the midterm; "questions" is filled in below.
final = {
    "id": "final",
    "kind": "exam",
    "courseLabel": COURSE_LABEL,
    "pagetitle": "Final Exam",
    "title": "Final Exam",
    "subtitle": "Cumulative · ~65% Weeks 8–14",
    "description": "Interactive practice version of the ETI 3XX cumulative final: risk, Agile/Scrum, Kanban, stakeholders, procurement, and an integrative pilot-gate scenario.",
    "points": 100, "minutes": 110, "attempts": 1, "objective": "Cumulative",
    "resourcesNote": "Two double-sided note pages · Calculator · No devices",
    "backHref": "../index.html", "backLabel": "Course Home",
    "instructions": (
        "<p>Cumulative: ~35% Weeks 1–7, ~65% Weeks 8–14. Section I is multiple choice/short answer (30 pts), "
        "Section II is quantitative (30 pts), Section III is short essay — answer any two of the three (20 pts, "
        "self-scored here), Section IV is one integrative scenario (20 pts).</p>"
    ),
    "questions": [],
}

# Final exam multiple choice questions, in the same tuple format as the midterm's.
mc_items2 = [
    ("f1", "Executive sponsorship is repeatedly identified as the top predictor of IT project success mainly because the sponsor:",
     ["Writes the code review standards",
      "Provides funding, priority, and organizational air-cover for decisions the PM cannot make alone",
      "Runs the daily standup", "Owns the risk register"], "B",
     {"B": "Correct.", "A": "Not a sponsor function.", "C": "That's the Scrum Master/team, not the sponsor.",
      "D": "The PM owns the risk register."}),
    ("f2", "A risk differs from an issue in that a risk:",
     ["Is always negative", "Has already occurred", "Is a future, uncertain event", "Does not need an owner"], "C",
     {"C": "Correct.", "A": "Opportunities (positive risks) exist too.",
      "B": "That describes an issue.", "D": "Every risk needs a named owner."}),
    ("f3", "Using probability × impact with calibrated scales to rank risks quickly is:",
     ["Quantitative risk analysis", "Qualitative risk analysis", "Monte Carlo simulation", "A decision tree"], "B",
     {"B": "Correct.", "A": "Quantitative analysis (EMV, simulation) comes after this triage.",
      "C": "A quantitative technique, not this.", "D": "A quantitative technique, not this."}),
    ("f4", "Expected monetary value of a threat with probability 0.3 and impact −$200,000 is:",
     ["−$60,000", "−$200,000", "+$60,000", "−$666,667"], "A",
     {"A": "Correct — 0.3 × (−200,000) = −$60,000.", "B": "That's the impact, not the EMV.",
      "C": "Sign error — it's a threat.", "D": "Divides instead of multiplies."}),
    ("f5", "“Transfer” as a threat response:",
     ["Eliminates the risk entirely", "Shifts impact and ownership to a third party for a premium, leaving residual and possible secondary risk",
      "Is only used for opportunities", "Means adding contingency reserve"], "B",
     {"B": "Correct.", "A": "Residual and secondary risk remain.", "C": "Transfer is a threat response; enhance/share are the opportunity analogues.",
      "D": "Reserve sizing is a separate concept."}),
    ("f6", "In a Monte Carlo cost result, the <strong>P80</strong> value is:",
     ["The most likely single cost", "The cost at or below which 80% of simulated outcomes fall",
      "80% of the budget", "The probability the project fails"], "B",
     {"B": "Correct.", "A": "That's closer to the mode, not P80.", "C": "P80 is a confidence percentile, not spend.",
      "D": "Not a failure probability."}),
    ("f7", "The three pillars of empirical process control (Scrum) are:",
     ["Roles, events, artifacts", "Transparency, inspection, adaptation", "Plan, do, check", "Scope, schedule, cost"], "B",
     {"B": "Correct.", "A": "Scrum's components, not the empirical pillars.",
      "C": "A quality-improvement cycle, not this.", "D": "Triple constraint."}),
    ("f8", "Which is the commitment associated with the <strong>Increment</strong>?",
     ["The Product Goal", "The Sprint Goal", "The Definition of Done", "The release plan"], "C",
     {"C": "Correct.", "A": "Product Backlog → Product Goal.", "B": "Sprint Backlog → Sprint Goal.",
      "D": "Not a Scrum artifact commitment."}),
    ("f9", "Story points are:",
     ["Hours of work", "A relative measure of size/effort/complexity/uncertainty", "A priority ranking", "A defect count"], "B",
     {"B": "Correct.", "A": "Deliberately not hours.", "C": "Priority is the PO's backlog ordering, a separate concept.",
      "D": "Unrelated."}),
    ("f10", "Little's Law implies that, holding throughput roughly constant, reducing work-in-progress:",
     ["Increases cycle time", "Has no effect on cycle time", "Reduces cycle time roughly proportionally", "Reduces quality"], "C",
     {"C": "Correct — cycle time ≈ WIP / throughput.", "A": "Opposite direction.", "B": "They are directly related.",
      "D": "Not implied by Little's Law."}),
    ("f11", "“Water-Scrum-fall” is:",
     ["A defect-tracking method", "A hybrid pattern with predictive front and back ends and an Agile build in the middle",
      "A scaling framework competing with SAFe", "Scrum without a Product Owner"], "B",
     {"B": "Correct.", "A": "Not a tool.", "C": "Not a scaling framework.", "D": "Not about a missing PO."}),
    ("f12", "On a power–interest grid, a high-power / low-interest stakeholder should be:",
     ["Managed closely", "Kept satisfied", "Kept informed", "Monitored only"], "B",
     {"B": "Correct.", "A": "High power / high interest.", "C": "Low power / high interest.", "D": "Low power / low interest."}),
    ("f13", "The salience model classifies stakeholders by:",
     ["Probability, impact, urgency", "Power, legitimacy, urgency", "Cost, schedule, scope", "Skill, availability, location"], "B",
     {"B": "Correct.", "A": "Risk attributes.", "C": "Triple constraint.", "D": "Resource attributes."}),
    ("f14", "Which contract type places the <strong>most</strong> cost risk on the <strong>buyer</strong>?",
     ["Firm fixed price (FFP)", "Fixed price incentive fee (FPIF)", "Cost plus fixed fee (CPFF)",
      "Time and materials with a not-to-exceed cap"], "C",
     {"C": "Correct — the buyer bears cost overrun risk.", "A": "Puts cost risk on the seller.",
      "B": "Shares risk via the incentive but mostly seller-borne.", "D": "The cap limits buyer exposure."}),
    ("f15", "In cost-of-quality terms, a defect found by the customer in production is:",
     ["A prevention cost", "An appraisal cost", "An internal failure cost", "An external failure cost — typically the most expensive"], "D",
     {"D": "Correct.", "A": "Proactive spend, not an escaped defect.", "B": "Testing/review effort, not a production incident.",
      "C": "Caught before the customer, not after."}),
    ("f16", "A phase gate (kill point) exists so that governance can:",
     ["Assign story points", "Decide go / conditions / hold / kill based on whether the business case still holds and deliverables/risks are acceptable",
      "Replace the project manager", "Approve the Definition of Done"], "B",
     {"B": "Correct.", "A": "Not a gate function.", "C": "Not the purpose of a gate.", "D": "A team-level Scrum artifact, unrelated."}),
]
# Turn each tuple into a question dict (here each item is worth 1.5 points).
for qid, prompt, opts, ans, fb in mc_items2:
    letters = "ABCD"
    final["questions"].append({
        "id": qid, "type": "mc", "points": 1.5, "difficulty": "Mixed", "obj": "Cumulative",
        "prompt": prompt,
        "options": [{"k": letters[i], "t": t} for i, t in enumerate(opts)],
        "answer": ans, "feedback": fb, "ref": "Final Section I.",
    })

final["questions"].append({
    "id": "f17", "type": "short", "points": 3, "difficulty": "Short answer", "obj": "Wk 9",
    "prompt": "Define <strong>residual risk</strong> and <strong>secondary risk</strong>, and give one example of a secondary risk created by transferring a risk via a firm fixed-price contract.",
    "model": "<em>Residual risk</em> = what remains after a response is applied. <em>Secondary risk</em> = a new risk created by the response itself. FFP example: transferring delivery risk to a vendor via firm fixed price can create the secondary risk that the vendor, squeezed on margin, cuts quality/testing corners (or floods the project with change orders).",
    "rubric": ["1 pt per definition (2 total).", "1 pt for a valid FFP-driven secondary risk."],
    "ref": "Final Q17.",
})
final["questions"].append({
    "id": "f18", "type": "short", "points": 3, "difficulty": "Short answer", "obj": "Wk 14",
    "prompt": "Explain why <strong>benefits realization</strong> must be owned by someone outside the project team, and name who would own the “faster finance close” benefit at Summit Outdoors and roughly when it would be measured.",
    "model": "Benefits show up over months–years through adoption, tuning, and process change the disbanding project team is not staffed to do; without an operational owner and a measurement date, the benefit becomes nobody's job and the business case goes unrealized. At Summit, the “faster finance close” benefit is owned by the <strong>Controller</strong> (finance operations), measured over the first ~3 monthly close cycles after the data-warehouse DC feed is stable (~6–12 months post-go-live).",
    "rubric": ["2 pts — the ownership-transfer rationale.", "1 pt — a correct owner + timing."],
    "ref": "Final Q18.",
})

# ---- Section II: Problem A (decision tree) ----
# CTX_FA: scenario shared by the Problem A questions (decision tree).
CTX_FA = (
    "A program faces a data-corruption risk. Without mitigation: probability of corruption at cutover is "
    "<strong>0.4</strong>; impact if it occurs is <strong>$250,000</strong> (re-load + rework). With a "
    "<strong>$30,000</strong> mitigation now, probability drops to <strong>0.1</strong> and impact (if it still "
    "occurs) drops to <strong>$100,000</strong>."
)
final["questions"].append({
    "id": "fa1a", "type": "numeric", "points": 3, "difficulty": "Application", "obj": "Wk 9",
    "context": CTX_FA, "contextLabel": "Problem A — Decision Tree (10 pts)",
    "prompt": "Compute the EMV of <strong>do nothing</strong>.",
    "answer": -100000, "unit": "$",
    "feedback": {"ok": "Correct — 0.4 × (−250,000) + 0.6 × 0 = −$100,000.",
                 "no": "0.4 × (−250,000) + 0.6 × 0 = −$100,000."},
    "ref": "Final Problem A1.",
})
final["questions"].append({
    "id": "fa1b", "type": "numeric", "points": 3, "difficulty": "Application", "obj": "Wk 9",
    "context": CTX_FA, "contextLabel": "Problem A — Decision Tree (10 pts)",
    "prompt": "Compute the EMV of <strong>mitigate</strong> (include the $30,000 cost).",
    "answer": -40000, "unit": "$",
    "feedback": {"ok": "Correct — −30,000 (certain) + [0.1×(−100,000) + 0.9×0] = −30,000 − 10,000 = −$40,000.",
                 "no": "−30,000 (certain) + [0.1×(−100,000) + 0.9×0] = −$40,000. Forgetting the $30,000 cost gives −$10,000, a common slip."},
    "ref": "Final Problem A1.",
})
final["questions"].append({
    "id": "fa2", "type": "short", "points": 2, "difficulty": "Analysis", "obj": "Wk 9",
    "context": CTX_FA, "contextLabel": "Problem A — Decision Tree (10 pts)",
    "prompt": "Which choice do you make, and what is the expected value of making it versus the alternative?",
    "model": "Choose <strong>Mitigate</strong> (−$40,000 beats −$100,000). Expected value of mitigating vs. not = −40,000 − (−100,000) = <strong>+$60,000</strong> better.",
    "rubric": ["1 pt — correct choice (Mitigate).", "1 pt — the $60,000 figure."],
    "ref": "Final Problem A2.",
})
final["questions"].append({
    "id": "fa3", "type": "short", "points": 2, "difficulty": "Application", "obj": "Wk 9",
    "context": CTX_FA, "contextLabel": "Problem A — Decision Tree (10 pts)",
    "prompt": "State one residual risk and one secondary risk of the mitigation.",
    "model": "Residual: a 0.1 × $100,000 = $10,000 expected exposure remains → hold ~$10K contingency. Secondary: the mitigation sprint consumes scarce data-engineer time and can delay another workstream (e.g., a warehouse feed).",
    "rubric": ["1 pt — a valid residual risk.", "1 pt — a valid secondary risk."],
    "ref": "Final Problem A3.",
})

# ---- Section II: Problem B (Agile metrics) ----
# CTX_FB: velocity data for the Agile metrics problem.
CTX_FB = "A team's accepted-work velocities for its last five Sprints are <strong>26, 22, 30, 28, 24</strong> points. The remaining release backlog is <strong>135</strong> points. Sprints are 2 weeks."
final["questions"].append({
    "id": "fb1avg", "type": "numeric", "points": 1, "difficulty": "Application", "obj": "Wk 10",
    "context": CTX_FB, "contextLabel": "Problem B — Agile Metrics (10 pts)",
    "prompt": "Compute the average velocity.",
    "answer": 26, "unit": "points/Sprint",
    "feedback": {"ok": "Correct — (26+22+30+28+24)/5 = 130/5 = 26.", "no": "(26+22+30+28+24)/5 = 130/5 = 26."},
    "ref": "Final Problem B1.",
})
final["questions"].append({
    "id": "fb1sprints", "type": "numeric", "points": 1, "difficulty": "Application", "obj": "Wk 10",
    "context": CTX_FB, "contextLabel": "Problem B — Agile Metrics (10 pts)",
    "prompt": "Forecast the number of <strong>Sprints</strong> to finish the 135-point backlog.",
    "answer": 6, "unit": "Sprints",
    "feedback": {"ok": "Correct — 135/26 = 5.19 → 6 Sprints.", "no": "135/26 = 5.19 → round up to 6 Sprints."},
    "ref": "Final Problem B1.",
})
final["questions"].append({
    "id": "fb1weeks", "type": "numeric", "points": 1, "difficulty": "Application", "obj": "Wk 10",
    "context": CTX_FB, "contextLabel": "Problem B — Agile Metrics (10 pts)",
    "prompt": "Convert that to <strong>calendar weeks</strong>.",
    "answer": 12, "unit": "weeks",
    "feedback": {"ok": "Correct — 6 Sprints × 2 weeks = 12 weeks.", "no": "6 Sprints × 2 weeks/Sprint = 12 weeks."},
    "ref": "Final Problem B1.",
})
final["questions"].append({
    "id": "fb2num", "type": "numeric", "points": 1, "difficulty": "Analysis", "obj": "Wk 10",
    "context": CTX_FB, "contextLabel": "Problem B — Agile Metrics (10 pts)",
    "prompt": "The Product Owner adds a 20-point feature mid-release (backlog now 155). Recompute the Sprint forecast.",
    "answer": 6, "unit": "Sprints",
    "feedback": {"ok": "Correct — 155/26 = 5.96 → still 6 Sprints, but with almost no buffer left (5.96 of 6.00).",
                 "no": "155/26 = 5.96 → still rounds up to 6 Sprints — but notice there's now essentially no buffer."},
    "ref": "Final Problem B2.",
})
final["questions"].append({
    "id": "fb2burnup", "type": "short", "points": 2, "difficulty": "Analysis", "obj": "Wk 10",
    "context": CTX_FB, "contextLabel": "Problem B — Agile Metrics (10 pts)",
    "prompt": "Describe how the added 20-point feature would appear on a <strong>release burnup</strong> chart.",
    "model": "The total-scope line steps up by 20 at the Sprint the feature was added, while the completed line keeps rising at ~26/Sprint — the added scope is visible as the top line moving, not hidden the way it would be on a shrinking burndown.",
    "rubric": ["2.0 — describes the scope line stepping up, visible rather than hidden.", "0 — describes a burndown instead, or says nothing changes."],
    "ref": "Final Problem B2.",
})
final["questions"].append({
    "id": "fb3", "type": "short", "points": 4, "difficulty": "Analysis", "obj": "Wk 10",
    "context": CTX_FB, "contextLabel": "Problem B — Agile Metrics (10 pts)",
    "prompt": "The team's manager proposes setting next quarter's velocity target at 35 and comparing the team to another team that “does 40.” Give two specific reasons this misuses velocity.",
    "model": "(1) Velocity is measured in the team's own relative points, so comparing to another team's “40” is meaningless — points are not a standard unit. (2) Setting a numeric target invites point inflation (estimate the same work higher) and DoD/quality shortcuts rather than real throughput gains — Goodhart's Law. (Also acceptable: velocity is a forecasting input, not a performance metric.)",
    "rubric": ["2 pts per valid reason (any two of: team-relative/not comparable; invites inflation/Goodhart's Law; forecasting input, not a goal)."],
    "ref": "Final Problem B3.",
})

# ---- Section II: Problem C (EVM refresher) ----
# CTX_FC: the status-date numbers for the earned-value refresher.
CTX_FC = "Status date: end of Month 6. <strong>BAC = $1,000,000.</strong> PV = $520,000 · EV = $455,000 · AC = $520,000."
# Same tuple pattern as the midterm's Problem C: (id, points, prompt, correct number, tolerance, unit, feedback if right, feedback if wrong).
for qid, pts, prompt, ans, tol, unit, ok, no in [
    ("fc1cv", 1.25, "Compute <strong>CV</strong>.", -65000, 1, "$", "Correct — CV = 455,000−520,000 = −$65,000.", "CV = 455,000−520,000 = −$65,000."),
    ("fc1sv", 1.25, "Compute <strong>SV</strong>.", -65000, 1, "$", "Correct — SV = 455,000−520,000 = −$65,000.", "SV = 455,000−520,000 = −$65,000."),
    ("fc1cpi", 1.25, "Compute <strong>CPI</strong>. Round to two decimals.", 0.88, 0.005, "", "Correct — CPI = 455,000/520,000 = 0.88 (0.875).", "CPI = 455,000/520,000 = 0.88 (0.875)."),
    ("fc1spi", 1.25, "Compute <strong>SPI</strong>. Round to two decimals.", 0.88, 0.005, "", "Correct — SPI = 455,000/520,000 = 0.88.", "SPI = 455,000/520,000 = 0.88."),
]:
    final["questions"].append({
        "id": qid, "type": "numeric", "points": pts, "difficulty": "Application", "obj": "Wk 7",
        "context": CTX_FC, "contextLabel": "Problem C — EVM Refresher (10 pts)",
        "prompt": prompt, "answer": ans, "unit": unit, "tolerance": tol,
        "feedback": {"ok": ok, "no": no}, "ref": "Final Problem C1.",
    })
final["questions"].append({
    "id": "fc2eac", "type": "numeric", "points": 1.5, "difficulty": "Application", "obj": "Wk 7",
    "context": CTX_FC, "contextLabel": "Problem C — EVM Refresher (10 pts)",
    "prompt": "Compute <strong>EAC</strong> assuming CPI continues.",
    "answer": 1142857, "unit": "$", "tolerance": 50,
    "feedback": {"ok": "Correct — EAC = 1,000,000/0.875 = $1,142,857.", "no": "EAC = BAC/CPI = 1,000,000/0.875 = $1,142,857."},
    "ref": "Final Problem C2.",
})
final["questions"].append({
    "id": "fc2vac", "type": "numeric", "points": 1.5, "difficulty": "Application", "obj": "Wk 7",
    "context": CTX_FC, "contextLabel": "Problem C — EVM Refresher (10 pts)",
    "prompt": "Compute <strong>VAC</strong>.",
    "answer": -142857, "unit": "$", "tolerance": 50,
    "feedback": {"ok": "Correct — VAC = 1,000,000 − 1,142,857 = −$142,857.", "no": "VAC = BAC − EAC = 1,000,000 − 1,142,857 = −$142,857."},
    "ref": "Final Problem C2.",
})
final["questions"].append({
    "id": "fc3tcpi", "type": "numeric", "points": 1, "difficulty": "Application", "obj": "Wk 7",
    "context": CTX_FC, "contextLabel": "Problem C — EVM Refresher (10 pts)",
    "prompt": "Compute <strong>TCPI-to-BAC</strong>. Round to two decimals.",
    "answer": 1.14, "unit": "", "tolerance": 0.01,
    "feedback": {"ok": "Correct — (1,000,000−455,000)/(1,000,000−520,000) = 545,000/480,000 = 1.14.",
                 "no": "(1,000,000−455,000)/(1,000,000−520,000) = 545,000/480,000 = 1.14."},
    "ref": "Final Problem C3.",
})
final["questions"].append({
    "id": "fc3judge", "type": "short", "points": 1, "difficulty": "Analysis", "obj": "Wk 7",
    "context": CTX_FC, "contextLabel": "Problem C — EVM Refresher (10 pts)",
    "prompt": "State whether hitting BAC is credible.",
    "model": "Not credible — running 0.88 but needing to sustain 1.14 on all remaining work, without a scope cut, more funding, or a re-baseline.",
    "rubric": ["1.0 — says not credible, contrasting 0.88 vs. 1.14.", "0 — says achievable with no change."],
    "ref": "Final Problem C3.",
})

# ---- Section III: essays (answer 2 of 3, self-scored) ----
final["questions"].append({
    "id": "fs1", "type": "essay", "points": 10, "difficulty": "Essay", "obj": "Wks 5, 10–11",
    "prompt": "<strong>Choosing an approach.</strong> For each of these Summit workstreams, recommend predictive, Scrum, or Kanban and justify with the decision factors: (a) migrating 41,000 SKUs into the data warehouse; (b) the 24×7 go-live command center handling incidents during rollout; (c) the customer-facing e-commerce feature backlog. Then explain the one program-level coordination mechanism a hybrid of these needs most." + ESSAY_NOTE,
    "model": "(a) SKU migration → <strong>Incremental</strong> (or predictive with iterated mock runs) — bounded, data-quality-driven; not a good pure-Scrum fit (little user-facing increment). (b) 24×7 command center → <strong>Kanban</strong> — unpredictable incident arrival, short cycle time needed, no sprint-sized content, service-level expectations. (c) E-commerce backlog → <strong>Scrum</strong> — decomposable features, changing priorities, product owner available, value in slices. Coordination mechanism: a single program heartbeat — one shared milestone calendar / biweekly integration sync / one risk register / one change-control board.",
    "rubric": ["5 — concept correctness", "3 — application to the specifics", "2 — clarity",
               "Deduct for “use Agile for everything” with no differentiated reasoning."],
    "ref": "Final S1.",
})
final["questions"].append({
    "id": "fs2", "type": "essay", "points": 10, "difficulty": "Essay", "obj": "Wk 12",
    "prompt": "<strong>Stakeholder strategy.</strong> The VP Merchandising is a high-power stakeholder who believes the program will starve e-commerce to protect the POS deadline, and is currently “resistant.” Lay out a plan to move them to “supportive”: their likely reasons, three specific moves, and which Thomas–Kilmann conflict mode you would lead with if a real scope fight breaks out, and why." + ESSAY_NOTE,
    "model": "Reasons: past experience of POS-first programs starving other work; a hard deadline that structurally favors POS. Moves: co-ownership of the WS-2 product-owner role; a protected WS-2 capacity floor steering must vote to breach; a standing biweekly e-commerce review at steering; early visible e-commerce increments. Salience: the VP is a <em>definitive</em> stakeholder (power + legitimacy + urgency), so this cannot be deferred. Conflict mode: <strong>confronting/problem-solving</strong> — time exists and a durable structural solution (the capacity floor) is available; forcing would confirm their fear.",
    "rubric": ["5 — concept correctness", "3 — application to the specifics", "2 — clarity",
               "Deduct for generic “communicate more” moves or no TK justification."],
    "ref": "Final S2.",
})
final["questions"].append({
    "id": "fs3", "type": "essay", "points": 10, "difficulty": "Essay", "obj": "Wk 13",
    "prompt": "<strong>Procurement and risk allocation.</strong> Summit must contract a vendor to survey and upgrade store networks at up to 20 sites where the scope is genuinely uncertain until testing is done. Compare firm fixed-price versus time-and-materials with a not-to-exceed cap. Explain which you would choose, the risk-allocation principle behind it, and one secondary risk your choice creates." + ESSAY_NOTE,
    "model": "FFP on genuinely uncertain scope → padded bid, change orders, adversarial behavior. <strong>T&amp;M with a not-to-exceed cap</strong> is the better choice while scope is unknown, converting to FFP per-site once the standard is set (from the pilot). Risk-allocation principle: the party best able to control an uncertainty should bear its risk — Summit controls “which sites / how much,” so Summit should carry that until it's known. Secondary risk of T&amp;M: weaker vendor incentive to be efficient — mitigate with the cap, rate benchmarks, and a not-to-exceed by site.",
    "rubric": ["5 — concept correctness", "3 — application to the specifics", "2 — clarity",
               "Deduct for choosing FFP with no acknowledgment of the scope-uncertainty problem."],
    "ref": "Final S3.",
})

# ---- Section IV: integrative scenario ----
# CTX_IV: the integrative pilot-gate scenario shown above the Section IV questions.
CTX_IV = (
    "<strong>The pilot gate.</strong> Summit's Store Systems Modernization program has completed its 8-store "
    "pilot. Results: all 8 pilot stores are live on the new POS; transaction success rate <strong>99.4%</strong> "
    "(target 99.9%), two Sev-1 defects during hypercare both fixed within SLA. The rural-bandwidth risk "
    "materialized at 2 of the 8 pilot stores; extrapolated, an estimated <strong>15–20 stores</strong> will "
    "need upgrades (~<strong>$450K</strong>, not in the current budget). The pilot finished <strong>2 weeks "
    "late</strong>; the hard POS deadline is still ~5 months out. Pilot-phase CPI <strong>0.93</strong>; "
    "extrapolated program EAC is ~8% over the $6.2M baseline. E-commerce: 3 of 5 planned increments shipped; the "
    "data-warehouse e-commerce feed is not live. The sponsor is still committed; the POS vendor's end-of-support "
    "date has not moved."
)
final["questions"].append({
    "id": "iv1", "type": "essay", "points": 6, "difficulty": "Essay", "obj": "Wk 14",
    "context": CTX_IV, "contextLabel": "Section IV — Integrative Scenario (20 pts)",
    "prompt": "Make a <strong>gate recommendation</strong>: go / go-with-conditions / hold / kill. Justify it against: business case still valid?, deliverables acceptable?, residual risk acceptable?, schedule feasible? If “go-with-conditions,” list at least four specific conditions with an owner for each.",
    "model": "<strong>Go-with-conditions.</strong> Business case still valid (POS/PCI risk retiring; deadline firm; issues bounded); deliverables acceptable with a punch list; residual risk acceptable if bandwidth is funded and owned; schedule feasible with ~5 months runway and the slip recoverable by wave parallelization. Conditions (≥4, each owned): (1) fund/schedule bandwidth pre-checks + upgrades for non-urban stores before wave scheduling — Network Lead; (2) achieve ≥ 99.9% POS success for 2 consecutive weeks before wave 2 — POS Ops Lead; (3) bring a funded plan for the ~$450K bandwidth cost to steering — PM/Sponsor; (4) close the e-commerce DW feed and ship increments 4–5 before wave 3 — Data/E-comm Leads; (5) re-baseline the schedule absorbing the 2-week slip — PM.",
    "rubric": ["2 pts — a defensible call tested against all four gate questions.",
               "4 pts — ≥4 specific, owned conditions (1 each).",
               "“Kill” or unconditional “go” caps at 3 unless exceptionally argued."],
    "ref": "Final IV-1.",
})
final["questions"].append({
    "id": "iv2", "type": "essay", "points": 5, "difficulty": "Essay", "obj": "Wk 9",
    "context": CTX_IV, "contextLabel": "Section IV — Integrative Scenario (20 pts)",
    "prompt": "The bandwidth cost (~$450K) is not funded. Describe the options you would bring to the steering committee (at least three), including the reserve/change-control mechanism for each, and your recommendation.",
    "model": "Options: (1) release management reserve (~$350–450K, sponsor approval); (2) ceiling increase to ~$6.6–6.8M (steering change request); (3) de-scope — defer e-commerce increments 4–5 and/or the DW inventory feed via change control; (4) phase the upgrades — only fund confirmed pre-check failures, spreading cost across two fiscal periods. Recommendation: fund confirmed failures from reserve now, bring a ceiling-increase request for the remainder, hold de-scope as the fallback.",
    "rubric": ["1 pt per option + mechanism (cap 3).", "2 pts — a coherent recommendation."],
    "ref": "Final IV-2.",
})
final["questions"].append({
    "id": "iv3", "type": "essay", "points": 5, "difficulty": "Essay", "obj": "Wk 8–9",
    "context": CTX_IV, "contextLabel": "Section IV — Integrative Scenario (20 pts)",
    "prompt": "Identify the <strong>two most urgent risks</strong> going into the rollout given these results, write each as cause → risk → effect, and give a specific response strategy and owner for each.",
    "model": "(1) Because the bandwidth risk hit 25% of pilot stores and 15–20 rollout stores are unverified, cloud POS may fail at multiple stores during waves, delaying store go-lives past the deadline. Response: mitigate — mandatory per-store pre-check gate before a store enters a wave; pre-order upgrades; sequence failures late. Owner: Network Lead. (2) Because POS transaction success is 99.4% vs. 99.9% target, defect rates at scale could overwhelm hypercare during high-volume waves. Response: mitigate — root-cause the pilot defects and hit 99.9% for 2 weeks before wave 2; staff hypercare to wave volume. Owner: POS Ops Lead.",
    "rubric": ["2.5 pts per risk: 1 for a correct cause→risk→effect statement, 1 for a fitting strategy + action, 0.5 for a named owner."],
    "ref": "Final IV-3.",
})
final["questions"].append({
    "id": "iv4", "type": "essay", "points": 4, "difficulty": "Essay", "obj": "Wk 12",
    "context": CTX_IV, "contextLabel": "Section IV — Integrative Scenario (20 pts)",
    "prompt": "Two of the five e-commerce increments are behind. The merchandising VP wants team members moved from POS to e-commerce. Given the hard POS deadline, how do you respond — and how do you communicate the decision to the merchandising VP so they stay engaged rather than resistant?",
    "model": "The hard POS deadline plus the pilot slip means POS keeps priority — do not pull the POS team wholesale. Quantify what moving people would cost the POS date; protect a minimum e-commerce capacity floor so increments 4–5 still progress; set an explicit decision that freed POS capacity shifts to e-commerce after the last wave. Communicate by showing the schedule math (not just “no”), giving the capacity-floor commitment in writing plus a steering review of e-commerce progress, and framing it as sequencing, not deprioritization. Lead with confronting/problem-solving, not forcing.",
    "rubric": ["2 pts — a defensible resourcing decision respecting the hard date.",
               "2 pts — a communication approach using evidence + a concrete commitment."],
    "ref": "Final IV-4.",
})

# The final is finished; add it to the list of exams.
EXAMS.append(final)
