# Case Packet — Pulse Fitness "Booking & Membership System" Project

**IST 420: Systems Analysis and Design** · Shared case for all assignments, labs, and exams
**Version 1.0 — posted Week 1.** Later assignments add detail; nothing here is contradicted later. When an assignment gives a number that conflicts with your assumptions, the assignment wins.

> This is a fictional company built for coursework. Any resemblance to a real fitness chain is coincidental.

---

## 1. The company

**Pulse Fitness** is a boutique fitness studio chain with **four locations** in a mid-size metro area: **Riverside**, **Uptown**, **Harbor**, and **Eastgate**. Founded in 2014, Pulse now has roughly **9,000 active members** across all four studios.

| Attribute | Value |
|---|---|
| Locations | 4 (Riverside, Uptown, Harbor, Eastgate); a 5th (**Northside**) is planned to open in ~10 months |
| Active members | ~9,000 total, roughly 2,000–2,600 per studio |
| Offerings | Group classes (yoga, cycling, HIIT, strength, Pilates), personal training, open equipment access |
| Staff | ~20 front-desk associates, ~35 instructors (mostly part-time/contract), ~12 personal trainers, 4 equipment/facilities coordinators (one per studio), 4 studio managers, a small corporate team (owner/GM, 2 ops staff, 1 bookkeeper) |
| Classes | ~40 group classes/week per studio, average capacity 20 |

Culture notes: instructors are loyal to the brand but skeptical of "corporate software" — several built personal followings on the current consumer booking app and worry a new system will disrupt their regulars. Front-desk staff turn over often (mostly part-time college students) and need software that is fast to learn. Studio managers want visibility corporate currently can't give them.

---

## 2. Why now — the problem

1. **Vendor sunset, forced timeline.** Class booking currently runs on **ClassSpot**, a consumer-grade scheduling app never designed for multi-location businesses. ClassSpot is discontinuing its small-business tier in **8 months**; after that date Pulse has no booking system unless it migrates.
2. **Booking chaos.** ClassSpot has no real waitlist or cross-studio visibility. Members double-book, popular classes silently overfill, and the front desk fields an estimated **150+ complaints per month** about booking problems. Class no-show rate is ~12%, partly because there's no reliable cancellation/waitlist flow.
3. **No equipment visibility.** Each studio tracks equipment condition on a paper binder plus an occasionally-updated spreadsheet. Corporate has no company-wide view of what's broken, what's under warranty, or what needs replacing; members sometimes discover broken equipment before staff do.
4. **Three disconnected tools.** Membership billing runs on **FitBill** (a payments-focused package), booking on ClassSpot, equipment on paper — none of the three talk to each other. Front-desk staff re-enter the same member information in two systems.
5. **Growth is blocked on this.** The planned Northside studio can't reasonably launch on the current patchwork; corporate wants one system that scales to a 5th (and eventual 6th) location.

---

## 3. The project

**Name:** Pulse Booking & Membership System (**PBMS**).
**Sponsor:** Renee Okafor, Owner/GM.
**Systems analyst / project lead (the role you occupy in the assignments):** reports to the sponsor.
**Steering stakeholders:** the 4 studio managers, the corporate ops lead, and (once selected) a vendor or development partner.

### Scope (a single integrated system)
- **Membership management** — signup, plan/tier changes (Basic / Premium / Elite), freezes, cancellations, renewal billing (billing *processing* may still integrate with a payment gateway; Pulse does not want to rebuild payment processing itself).
- **Class scheduling & booking** — a member-facing booking experience (app or mobile-responsive web) with real waitlists and cross-studio visibility; an instructor/manager-facing schedule-management view.
- **Front-desk check-in console** — fast check-in against a member's booking, walk-in handling, personal-training session check-in.
- **Equipment tracking** — an inventory of major equipment per studio with condition status and maintenance history, replacing the paper binder.
- **Reporting** — cross-studio utilization (class fill rates, no-show rates, equipment downtime) for corporate.

### Explicitly out of scope
Rebuilding payment/card processing (Pulse keeps its existing payment gateway relationship and PBMS integrates with it, not replaces it), a public marketing website, a loyalty/rewards points program, franchise/multi-owner support (Pulse is single-owner), and nutrition/wellness-tracking features. These may be revisited in a future phase.

### Hard constraints
- **Booking must be live at all locations before ClassSpot's small-business tier sunsets — 8 months from project start.** This date does not move.
- **One-time project budget ceiling: $310,000.** Ongoing hosting/subscription costs are a separate operating line, out of the one-time budget.
- **No disruption to active bookings during go-live** — members must not lose existing reservations; conversion must be phased or parallel-run, not a single flip.
- **Must support the Northside studio opening** (~10 months out), meaning the data model and architecture must add a 5th (and future) location without a redesign.

### Key assumptions (as of Version 1.0)
- Pulse's existing payment gateway (assume a Stripe-like provider) has a usable API; PBMS integrates with it rather than replacing it.
- Front-desk and instructor staff have basic computer literacy but limited patience for complex software — training time is a real constraint, not an afterthought.
- Corporate has **not yet decided** custom-build vs. packaged vs. outsourced — that decision is explicitly Week 8 (Lectures A and B, design strategy) territory, not pre-made in this packet.
- Wi-Fi and basic networking exist at all studios but were not built with a business-critical system in mind; architecture decisions should not assume enterprise-grade connectivity.

---

## 4. Timeline shape (indicative, not a schedule)

| Phase | Rough window |
|---|---|
| Project initiation, feasibility, planning | Months 1–2 |
| Requirements determination | Months 2–3 |
| Analysis (use-case, class, behavioral models) | Months 3–4 |
| Design-strategy decision (build/buy/outsource) | Month 4 |
| Architecture, data, and UI design | Months 4–6 |
| Construction and testing | Months 5–7 |
| Installation & conversion (phased by studio) | Months 7–8 |

Assume the project starts **Month 1 = project kickoff**; the hard ClassSpot deadline falls at **Month 8**.

---

## 5. Indicative cost picture (for planning; refine in your assignments)

| Category | Rough one-time cost |
|---|---|
| Analysis & design effort | $55,000 |
| Core build or license (build/buy/outsource dependent) | $140,000 |
| Data migration (membership, booking history, equipment records) | $30,000 |
| Front-desk hardware (tablets/kiosks, 4 studios) | $18,000 |
| Testing & QA | $25,000 |
| Training & change management | $20,000 |
| Project management & contingency | $22,000 |
| **Indicative total** | **≈ $310,000** (against the $310K ceiling) |

---

## 6. Stakeholder roster (starter — expand in later assignments)

| Stakeholder | Role / interest | Notes |
|---|---|---|
| Renee Okafor | Sponsor, Owner/GM | Wants the ClassSpot deadline hit and members retained; watching the budget closely |
| Studio managers (4) | Run day-to-day operations per location | Want visibility and a system that doesn't slow down the front desk |
| Front-desk associates (~20) | Use the check-in console constantly | High interest, low formal power; fast turnover means training must be simple |
| Instructors (~35) | Teach classes, some manage their own following | Attached to ClassSpot; worried about losing regulars or flexibility |
| Personal trainers (~12) | Book 1:1 sessions | Want session scheduling that doesn't conflict with class bookings |
| Equipment/facilities coordinators (4) | Track and maintain equipment | Currently invisible to corporate; want the new system to reduce paperwork, not add it |
| Members (~9,000) | End users of the booking experience | High interest, no formal power; vote with their feet (cancel membership) if the experience gets worse |
| Corporate ops lead | Wants cross-studio reporting | Needs utilization and equipment-downtime visibility |
| Payment gateway provider | External dependency | PBMS integrates with, does not replace |
| Candidate vendors / dev partners | Packaged-software vendors and outsourcing firms bidding for the build-vs-buy decision | Introduced formally in Week 8 Lectures A and B |

---

## 7. A few concrete numbers you may reuse

- Classes per week (all studios): **~160** (≈40/studio); average class capacity: **20**.
- Current monthly booking-related complaints: **~150**; target after PBMS: **under 40**.
- Current no-show rate: **~12%**; industry-typical target with a working waitlist/reminder system: **~6–8%**.
- Major equipment items per studio: **~35** (treadmills, bikes, racks, benches, specialty machines).
- Membership tiers (illustrative): **Basic** (off-peak, no personal training discount), **Premium** (any class, small PT discount), **Elite** (any class + priority waitlist + larger PT discount).
- Front-desk check-ins per studio per day: **~180** on weekdays, **~250** on weekends.

---

*End of Case Packet v1.0.*
