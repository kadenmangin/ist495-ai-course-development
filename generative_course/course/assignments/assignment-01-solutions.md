# Assignment 1 — Solution Guide & Grading Key

**IST 420: Systems Analysis and Design** · 100 points · Instructor / TA key

---

## A-grade exemplar (condensed)

**A1 — Problem statement.** ClassSpot's small-business tier sunsets in **8 months**, leaving Pulse with no booking system unless it migrates. Meanwhile, booking chaos drives **~150 complaints/month** and a **~12% no-show rate** the case attributes partly to a missing waitlist; equipment issues are invisible to corporate until a member finds them first. Inaction means losing booking capability entirely at Month 8 with no replacement plan.

**A2 — Feasibility.**
- *Technical:* Moderate risk, concentrated in the payment-gateway integration and the not-yet-made build/buy/outsource decision (Week 8 Lectures A and B); the 8-month deadline is tight but not clearly infeasible if the design-strategy decision happens promptly.
- *Economic:* A plausible payback within 12–18 months from reduced complaint-handling labor and reduced churn, **if** the benefit estimates hold — the biggest assumption in the whole case.
- *Organizational:* Real risk — instructors are attached to ClassSpot and may resist; front-desk turnover means training design matters; sponsorship (Renee Okafor) is present and should be visible throughout, not just at kickoff.

**A3 — Options.**
1. *Do-nothing:* ~$0 now; fails completely at Month 8 with no booking system — reject.
2. *Stopgap (migrate booking only to another consumer app):* ~$20–30K; cheap now but doesn't fix equipment visibility or the three-tool problem, likely needs replacing again as Pulse grows to 5–6 studios.
3. *Full PBMS (case-packet scope):* ~$310K; addresses all four drivers; carries real organizational-change risk, mitigated by a phased rollout (Week 15 Lecture A) and a named change-management budget line.

**A4 — Recommendation.** Full PBMS, because the deadline and growth constraint make the stopgap a deferred cost, not an avoided one. Key assumption: the benefit estimates (complaint/churn reduction) materialize roughly as projected — flag this explicitly to the steering group.

**B2 — Sample measurable objectives.** (1) All four studios live on PBMS booking by Month 8 (the ClassSpot sunset date). (2) Total one-time spend ≤ $310,000. (3) Booking-related complaints reduced from ~150/month to under 40/month within 90 days of each studio's go-live. (4) 100% of active equipment items have a maintenance-status record visible to corporate within 30 days of each studio's go-live.

**B3 — Scope.** In: membership management, class booking with waitlists, front-desk check-in, equipment tracking, cross-studio reporting; supports the planned 5th studio. **Out:** payment/card processing itself, a public marketing site, a loyalty/rewards program, franchise/multi-owner support, nutrition/wellness tracking.

**B4 — Sample risks.** Because the design-strategy decision (build/buy/outsource) isn't made yet, a delay past Month 4 could squeeze construction against the fixed deadline. Because instructors are attached to ClassSpot, adoption resistance could undermine the booking-experience benefit even if the system works correctly. Because studio Wi-Fi isn't enterprise-grade, front-desk reliability could suffer without an offline-tolerant design. Because the payment gateway integration is unproven, a technical surprise there could consume schedule contingency.

**B5 — Milestones.** Feasibility approved Month 1; requirements signed off Month 3; design-strategy decided Month 4; architecture/design approved Month 6; construction complete Month 7; all studios converted by Month 8. Budget: one-time spend held to $310,000 per the case packet's indicative breakdown.

**B6 — Stakeholders & authority.** Sponsor: Renee Okafor. Key stakeholders: 4 studio managers, front-desk staff, instructors, equipment coordinators, members, corporate ops. Authority: the project lead may approve changes with no schedule or budget impact; changes affecting the deadline, the $310K ceiling, or cross-studio scope require steering-group approval. Signature block: sponsor + a studio-manager representative.

---

## Per-criterion grading guidance

- **A1 (10):** −3 if cost of inaction isn't addressed; −5 if mostly qualitative with <2 real data points.
- **A2 (20):** ~6–7 per lens; −4 per lens that's generic ("could be risky") rather than Pulse-specific.
- **A3 (15):** −7 if do-nothing is missing (the most common miss); −4 if options aren't genuinely different.
- **A4 (10):** −4 if only financial or only narrative reasoning; −6 if no clear single recommendation.
- **B2 (12):** −3 per objective that isn't measurable/time-bound, capped at −9.
- **B3 (8):** −4 if exclusions are missing entirely; −3 if the scope drifts into WBS/diagram-level detail (too far below charter altitude).
- **B1/B4/B5 (17):** −2 per missing/thin element; risks should be Summit-specific... i.e., **Pulse**-specific and in cause→risk→effect form where possible.
- **B6 (8):** −4 if authority is vague ("the lead has authority to run the project" with no threshold).
- **Professionalism (−10 max):** over/under length, no AI-use note when clearly used, disorganized structure.

### Score bands
- **90–100:** all three feasibility lenses genuinely Pulse-specific; do-nothing present; ≥4 truly measurable objectives; explicit exclusions; authority thresholds stated.
- **75–89:** solid but one of {a feasibility lens, do-nothing option, measurable objectives, exclusions} is weak.
- **60–74:** two or more weak; charter missing an element.
- **<60:** no real feasibility analysis or no do-nothing option; objectives not measurable.
