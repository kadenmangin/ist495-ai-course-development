# Week 12 — Stakeholder and Communications Management

**Reading:** Schwalbe 9e, Chapters 10 and 13
**Advances course objectives:** 8 (analyze stakeholders, design communication and engagement)

## Week-level learning objectives
By the end of this week a student can:
1. Identify stakeholders systematically and record them in a stakeholder register.
2. Analyze stakeholders with the power–interest grid and the salience model, and set a target engagement level using an engagement assessment matrix.
3. Build a communications management plan (audience, message, method, frequency, owner) and calculate the number of communication channels.
4. Choose communication methods (interactive, push, pull) and modalities appropriately, and design status reporting and information radiators.
5. Manage stakeholder expectations and resolve conflict using recognized modes (Thomas–Kilmann).
6. Adapt communication for virtual, global, and cross-organizational teams.

## Slide outline with speaker notes

### 1. Why this is not "soft" content
- Repeated failure studies put communication breakdowns and weak stakeholder engagement at or near the top. PMs spend an estimated 75–90% of their time communicating.
- Stakeholder mismanagement is how a technically successful project gets cancelled, starved, or rejected at go-live.

### 2. Who is a stakeholder
- Anyone who can affect, be affected by, or perceive themselves to be affected by the project. Positive *and* negative (a stakeholder can want the project to fail — a manager whose team shrinks after automation).
- Categories for Summit: sponsor (VP Retail Ops), steering committee (CIO, CFO, VP Merchandising, VP Stores), store managers and associates, customers, the operations/help-desk team, vendors (POS, e-commerce, payment gateway, network), the PMO, internal audit / compliance (PCI), the union (if store staff are represented), corporate communications.
- **Identify iteratively** — new stakeholders surface at every phase; re-run identification at gates.

### 3. The stakeholder register
- Per entry: name/role, organization, contact, stake/interest, expectations, influence, current attitude (unaware / resistant / neutral / supportive / leading), and (kept separately or access-controlled) an assessment of how to engage. Sensitive — this document has candid judgments; handle access carefully.

### 4. Analysis tools
- **Power–Interest grid** (also power–influence, influence–impact):
  - **High power / high interest → Manage closely** (sponsor, CFO).
  - **High power / low interest → Keep satisfied** (CEO, a regulator).
  - **Low power / high interest → Keep informed** (store associates, help desk).
  - **Low power / low interest → Monitor** (minimal effort).
- **Salience model** — classify by **power**, **legitimacy**, **urgency**:
  - all three = **definitive** stakeholder (act now);
  - two = expectant (dependent / dominant / dangerous);
  - one = latent (dormant / discretionary / demanding).
  - Useful when "interest" is too blunt — e.g., a stakeholder with urgency + legitimacy but little formal power (associates threatening to escalate) is "dependent" and needs a sponsor ally.
- **Directions of influence** — upward (sponsor, execs), downward (team), outward (vendors, customers, regulators), sideways (peer PMs competing for the same resources).
- **Engagement assessment matrix** — for each stakeholder mark **C** = current and **D** = desired engagement across unaware→leading; gaps drive specific actions in the engagement plan.

### 5. Plan and manage stakeholder engagement
- The **stakeholder engagement plan**: for each key stakeholder or group — current vs. desired engagement, the gap, specific actions to close it, who owns the relationship, and how you'll know it worked.
- **Manage engagement** (executing) — actually doing it: meetings, negotiation, addressing concerns before they become resistance.
- **Monitor engagement** (controlling) — are attitudes moving the right way? Re-survey, watch meeting behavior, adjust.

### 6. Communications planning
- A **communications management plan** row per audience: information need, message, **method** (interactive / push / pull), **format**, **frequency/timing**, **sender/owner**, escalation path, glossary, and any confidentiality/regulatory constraints.
- **Method types:**
  - **Interactive** — meetings, calls, workshops. Best for negotiation, complex or sensitive topics, building trust. Highest bandwidth, highest cost.
  - **Push** — email, status reports, memos, dashboards sent out. Confirms *sent*, not *understood*.
  - **Pull** — knowledge base, shared drive, wiki, self-serve dashboard. For large audiences and reference material.
- **Communication channels** grow fast: `n(n − 1) / 2` for n people. 6 people = 15 channels; 12 = 66; 20 = 190. Justifies a comms plan, a single source of truth, and limiting who's in the room.
- **5 Cs of written communication** — correct, concise, clear, coherent, controlled (flow). **55/38/7** (Mehrabian, use carefully) — a reminder that tone and nonverbals carry meaning that email strips out.
- **Communication barriers / "noise"** — jargon, distance, culture, hierarchy, tooling, overload. Design the plan to reduce each.

### 7. Status reporting and information radiators
- **Status report** to steering committee: RAG status, progress vs. baseline (milestones, EVM indices), top risks and issues with owners and dates, decisions needed, changes in flight. One page. Same structure every time.
- **Information radiators** — always-visible displays: burnup/burndown, Kanban board, risk heat map, milestone tracker. Reduce the "what's the status?" tax.
- **Escalation** — define in advance what gets escalated, to whom, how fast. Escalation is a healthy tool, not a failure.
- Cadence for Summit: daily standups (delivery teams), weekly PM/track-lead sync, biweekly integration sync across tracks, monthly steering committee, gate reviews at phase boundaries.

### 8. Managing expectations and conflict
- Expectation management = continuously aligning what stakeholders *think* will happen with what *will* happen. Surprises destroy trust; a well-communicated bad number beats a discovered one.
- **Sources of project conflict** (classic ranking): schedules, priorities, resources, technical opinions, administrative procedures, cost, personalities.
- **Thomas–Kilmann conflict modes** (assertiveness × cooperativeness):
  - **Confronting / problem-solving (collaborate)** — work it through to a solution both accept. Best durable outcome; costs time.
  - **Compromising** — each side gives something; nobody fully satisfied; fast.
  - **Smoothing / accommodating** — emphasize agreement, yield on your position; preserves relationship, doesn't solve the issue.
  - **Forcing / competing** — impose a decision; fast, needed in emergencies, damages relationships.
  - **Withdrawing / avoiding** — retreat; sometimes right (let it cool, or it's not your fight), often just deferral.
- The PM's default is confronting/problem-solving; the skill is knowing when the situation calls for another mode.

### 9. Virtual, global, and cross-organizational teams
- Challenges: time zones, culture, language, tooling, low spontaneous contact, weaker trust, "out of sight" stakeholders forgotten.
- Practices: a team charter and working agreements; explicit communication norms (response-time expectations, which channel for what, meeting-recording policy); overlap hours; rotate meeting times to share the pain; more written follow-ups; deliberate relationship-building; one shared toolset; be explicit about decisions and owners because hallway clarification isn't available.
- Cross-organizational (Summit + 3 vendors): a RACI across companies, joint status meetings, a shared risk register, named single points of contact, and contract terms that require the communication you need.

### 10. Assignment 5 preview
- Deliverable: a stakeholder register (≥ 12 stakeholders), a power–interest grid, an engagement assessment matrix with current/desired, and a communications management plan table for Summit, plus a one-page narrative on two hard stakeholders and how you'll move them. Rubric in the assignment file. Lab 06 automates parts of this analysis.

---

## Worked example (do on the board)

**Place five Summit stakeholders and derive actions.**

| Stakeholder | Power | Interest | Grid cell | Current → Desired engagement | Action |
|---|---|---|---|---|---|
| CFO | High | Medium (cost-focused) | Manage closely / Keep satisfied border | Neutral → Supportive | Monthly 1:1 with EVM forecast + reserve status; pre-brief before steering |
| VP Merchandising | High | High | Manage closely | Resistant (fears e-comm disruption to margins) → Supportive | Weekly working session; co-own the e-commerce PO role; show early increment wins |
| Store associates | Low | High | Keep informed | Unaware → Supportive | Roadshow, pilot-store champions, two-way feedback channel, training preview |
| Payment gateway vendor | Medium (external dependency) | Medium | Keep satisfied | Neutral → Supportive | Named SPOC, joint milestone plan, certification slot locked in the contract |
| Internal Audit / PCI compliance | High (can block go-live) | Low until late | Keep satisfied | Unaware → Neutral/Supportive | Early scoping meeting; include in gate reviews; no surprises at go-live |

Salience overlay: store associates have **legitimacy + urgency** but low **power** → "dependent" stakeholder → they need the sponsor as an advocate; don't rely on their own influence.

Channel math sanity check: the core team + track leads + key vendor SPOCs = 12 people → `12·11/2 = 66` channels. That's the argument for the weekly sync + one status format + a shared dashboard rather than ad hoc threads.

---

## In-class exercise (15 min, graded as in-class engagement)

Each group gets three Summit stakeholders with short profiles (including one negative stakeholder and one "keep satisfied" executive). Produce:
1. Power–interest placement with a one-line justification each.
2. Current vs. desired engagement level and the single most important action to close the gap.
3. For the negative stakeholder: which Thomas–Kilmann mode you'd lead with and why.

Report out; class critiques whether the "action" is specific enough to actually schedule.

## Discussion prompts

- **(Graded Canvas post #11, due before Week 13.)** Describe a time you were a "keep informed" stakeholder (low power, high interest) on something at school or work. In ~200 words: what communication would have changed your experience, and what did the project lose by not doing it? Reply to one classmate.
- In class: "A stakeholder is high-power and actively wants the project to fail. Manage closely, or keep satisfied — and what does 'manage' even mean here?"
- In class: "Compromise is fast but leaves nobody satisfied. When is that the *right* call on a project?"

## Key terms
stakeholder (positive/negative) · stakeholder register · stakeholder identification · power–interest grid · power–influence / influence–impact grids · salience model (power, legitimacy, urgency; definitive / expectant / latent) · directions of influence (up/down/out/sideways) · engagement levels (unaware, resistant, neutral, supportive, leading) · engagement assessment matrix (current/desired) · stakeholder engagement plan · communications management plan · interactive / push / pull communication · communication channels `n(n−1)/2` · 5 Cs of written communication · information radiator · status report / RAG · escalation path · expectation management · sources of project conflict · Thomas–Kilmann modes (confronting, compromising, smoothing, forcing, withdrawing) · virtual/global team practices · cross-organizational RACI

## Common misconceptions to preempt
- *"Stakeholders are the people who want the project to succeed."* Negative stakeholders are real and must be managed, not ignored.
- *"Keep satisfied = keep happy with lots of updates."* It means give high-power/low-interest people *enough* not to worry — over-communicating annoys them and wastes your time.
- *"Sending the status report is communicating."* Push confirms delivery, not understanding; important messages need interactive confirmation.
- *"Avoiding conflict is always weak."* Withdrawing is sometimes correct — to cool down, or when it's genuinely not the project's decision.
- *"Engagement level is a fixed attribute."* It's a current state you're deliberately trying to move; you plan and measure the change.

## Looking ahead
Week 13: quality, resource, and procurement management with an IT-integration lens — quality planning and control, cost of quality, team development (Tuckman), make-or-buy, contract types and risk allocation, vendor selection and the SOW, and the specifics of data migration and cutover. Assignment 5 (Stakeholder & Communications Plan) is due; Lab 06 (Stakeholder Analysis & Comms-Plan Generator) is assigned this week and due in Week 14.
