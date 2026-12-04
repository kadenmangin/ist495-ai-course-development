# Assignment 1: Feasibility Analysis and Project Charter

Prepared for Renee Okafor and the PBMS steering group. Numbers come from Case Packet v1.0; anything I assumed is marked (assumption).

## Part A: Feasibility Analysis and Business Case

### A1. Problem and opportunity

Pulse books classes in ClassSpot, which ends its small-business tier in 8 months, so after that date Pulse has no booking system at all. The tool is already failing us: the front desk fields about 150 booking complaints a month, about 12% of booked members no-show because there is no reliable cancellation or waitlist flow, and equipment condition lives in a paper binder that corporate cannot see. Across roughly 160 classes a week at an average capacity of 20, each point of no-show rate is idle capacity we could sell. The cost of inaction is concrete: after month 8 members cannot book, and the Northside studio planned for about month 10 cannot open on a patchwork of three disconnected tools (ClassSpot, FitBill and paper).

### A2. Feasibility, three lenses (full PBMS option)

**Technical.** Feasible with care. The scope is conventional (bookings with waitlists, membership, check-in, equipment, reporting) and the payment gateway stays out of scope, with PBMS integrating through its API. The risk is schedule, not technology: construction and testing sit in months 5 to 7, so any slip in requirements pushes directly into the hard deadline. Studio Wi-Fi was not built for a business-critical system, so the check-in console needs a graceful behavior when the connection is slow.

**Economic.** Plausible. The indicative one-time cost is about $310,000 (analysis and design $55,000, core build or license $140,000, migration $30,000, hardware $18,000, testing $25,000, training $20,000, project management and contingency $22,000), which sits exactly at the ceiling with only $22,000 of contingency. Benefits are real but not yet priced: the complaint volume target is under 40 a month from about 150, and a no-show rate near 6 to 8% would recover seats in 160 weekly classes. I would not claim a payback period until the build-or-buy choice fixes the core cost (assumption: benefits will be quantified in the business case after Week 8).

**Organizational.** The sponsor is strong: Renee Okafor wants the deadline met. The resistance sits with instructors, who are attached to ClassSpot and fear losing their regulars, and with front-desk associates, who turn over often and need software they can learn in minutes. Studio managers want the cross-studio visibility, so they are natural allies. Training and a phased conversion are part of feasibility, not an afterthought.

### A3. Options considered

| Option | Description | Rough cost | Feasibility read |
|---|---|---|---|
| 1. Do nothing | Stay on ClassSpot and the current tools | $0 one-time | Not feasible: the vendor ends the service in month 8, so the status quo disappears. |
| 2. Move to another consumer booking app | Switch to a similar off-the-shelf scheduler per studio | Low (assumption: under $40,000 plus fees) | Technically easy, but it repeats the problem: no real waitlist, no cross-studio view, no equipment tracking, and nothing for Northside. |
| 3. Full PBMS (integrated system) | One system for membership, booking, check-in, equipment and reporting, with the gateway integrated | About $310,000 | Feasible if the build-or-buy choice is made by month 4 and conversion is phased by studio. |
| 4. Phased PBMS | Booking and membership first, equipment and reporting after the deadline | About $230,000 up front (assumption) | Lowers deadline risk but leaves the paper equipment binder in place and splits training into two rounds. |

### A4. Recommendation

I recommend Option 3, the full PBMS, delivered in the order booking, membership, check-in, then equipment and reporting, so that the booking features that the hard deadline needs are built first. It answers all five problems in the case, not only the vendor sunset. The single biggest assumption is that the core build or license can be held to about $140,000; if the Week 8 decision comes back materially higher, the steering group must either cut scope to Option 4 or raise the ceiling.

## Part B: Project Charter

**B1. Purpose and justification.** This charter authorizes the Pulse Booking and Membership System project to replace ClassSpot before it is withdrawn in month 8. The business case in Part A shows that the current tools cannot support the booking volume or the planned Northside studio.

**B2. Measurable objectives and success criteria.**
1. Booking live at all four studios by the end of month 8 (the hard deadline; it does not move).
2. One-time spend at or below $310,000 at go-live, with contingency tracked monthly.
3. Booking-related complaints reduced from about 150 to under 40 a month within 3 months after go-live.
4. Class no-show rate reduced from about 12% to 8% or lower within 6 months after go-live, using the waitlist and reminders.
5. Equipment visibility: every major item (about 35 per studio, about 140 in total) recorded with a condition status in PBMS by month 8, replacing the paper binder.

**B3. High-level scope.** In scope: membership management, class scheduling and booking with waitlists, front-desk check-in console, equipment tracking, cross-studio reporting, and integration with the existing payment gateway. Out of scope: rebuilding payment or card processing, a public marketing website, a loyalty or rewards program, franchise or multi-owner support, and nutrition or wellness tracking.

**B4. High-level risks.**
- Because requirements are gathered from four studios with different habits, scope may grow, which would push construction past month 7.
- Because instructors rely on ClassSpot, they may resist the change, which could lower adoption and drive members to cancel.
- Because the cost sits at the ceiling with $22,000 of contingency, one overrun could force a scope cut.
- Because Wi-Fi at the studios was not built for a critical system, check-in could slow down at peak times, which would frustrate the front desk.
- Because the gateway integration depends on an outside API, an interface change could delay testing.

**B5. Summary milestones and budget.**

| Milestone | Target |
|---|---|
| Feasibility approved | End of month 1 |
| Requirements signed off | End of month 3 |
| Design strategy (build, buy or outsource) decided | Month 4 |
| Architecture and design approved | Month 6 |
| Construction and testing complete | Month 7 |
| Studios converted, phased: Riverside, Uptown, Harbor, Eastgate | Months 7 to 8 |

Budget: about $310,000 one-time against the $310,000 ceiling; hosting and subscriptions are a separate operating line.

**B6. Stakeholders, authority and approval.** Sponsor: Renee Okafor (Owner/GM). Key stakeholders: the four studio managers, the corporate operations lead, front-desk associates, instructors, personal trainers and equipment coordinators. As systems analyst and project lead I can decide task order, meeting cadence and documentation standards myself. I need steering-group approval for any scope change, any spend that moves the total above the ceiling, any change to the go-live date, and the build, buy or outsource choice.

Approved by: ______________________ (Renee Okafor, Sponsor)  Date: __________
Prepared by: ______________________ (Systems Analyst)  Date: __________
