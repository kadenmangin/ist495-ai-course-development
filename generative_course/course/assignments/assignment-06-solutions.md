# Assignment 6 — Solution Guide & Grading Key

**IST 420: Systems Analysis and Design** · 100 points · Instructor / TA key

This is the capstone — grade for **synthesis** (does the submission read as one coherent plan built on the whole semester's models) as much as for individual correct answers.

---

## Part A — Interface Design (model)

### A1 — Wireframes (described)
**Member "Book a Class" screen:** a list of upcoming class sessions (topic, time, instructor, open-seats count) with a "Book" button per row. *Success state:* the row updates to show "Confirmed ✓" with a cancel option. *Full-class state:* the "Book" button is replaced by a "Join Waitlist" button (not left clickable-then-rejected); after joining, the row shows "Waitlisted — position 3" or similar.

**Front-desk check-in console:** today's class roster already displayed (no search-by-name required first), each row showing member name and booking status. A single tap/click on a Confirmed row marks CheckedIn with an immediate visible confirmation. A member with no booking today shows a "Walk-in booking" action instead of an enabled (and doomed-to-fail) check-in button.

### A2 — Principles demonstrated
- **Book a Class screen:** *Error prevention* — the full-class state replaces "Book" with "Join Waitlist" instead of letting the member click Book and then explaining failure. *Feedback* — the row visibly updates to "Confirmed ✓" or "Waitlisted — position N" immediately after the action.
- **Front-desk console:** *Recognition over recall* — the associate sees today's roster already populated rather than having to recall/type a member's name. *Consistency* — uses the same "Confirmed/Waitlisted/CheckedIn" status language as the member app, not re-invented wording.

### A3 — Signup form validation (4 of the fields shown)
| Field | Rule | Error message |
|---|---|---|
| Email | Required; must match email format | "Enter a valid email address (e.g., name@example.com)." |
| Start date | Required; must be today or later | "Start date can't be in the past." |
| Membership tier | Required; one of Basic/Premium/Elite | "Select a membership tier." |
| Emergency contact phone | Optional; if provided, must be a valid phone format | "Enter a valid phone number, or leave this blank." |

---

## Part B — Installation & Conversion Plan (model)

### B1 — Conversion strategy
**Whole-system:** a **pilot-then-phased** strategy — convert one studio (Riverside) completely first, stabilize, capture lessons, then phase the remaining three (plus eventual Northside) in on a schedule with buffer before Month 8.
**Differentiated risk tolerance:** the **billing/membership** piece carries direct financial and member-trust consequences if wrong, so it should run **parallel** with the old FitBill process for at least one full billing cycle at the pilot studio before full cutover, even though the rest of the system converts faster. The **booking** piece has a much smaller blast radius if something is slightly off (an annoying booking glitch, not a billing error) and can reasonably go **direct** at each studio once acceptance testing passes — conversion strategy, like architecture and methodology, doesn't have to be one uniform choice.

### B2 — Rollout sequence
Riverside first (largest studio, most representative mix of class types — best stress test), stabilize for 3–4 weeks with hypercare support; then Uptown and Harbor in parallel waves (2 weeks apart) once Riverside's lessons are incorporated; then Eastgate last (smallest, lowest risk if anything remains unresolved); total sequence completing with buffer before the Month 8 deadline. Northside (the new 5th studio) onboards using the by-then-proven phased playbook once it opens (~Month 10, after this project's core deadline).

### B3 — Training plan
- **Front-desk associates** (high turnover): short, task-focused training ("how do I check someone in," "how do I handle a walk-in") delivered just before their studio's go-live, plus a **one-page quick-reference card** at the console — the fast-reference artifact this audience needs, not a full manual.
- **Instructors:** a brief session on viewing their own roster and schedule, timed to their studio's go-live; minimal scope since most of PBMS isn't instructor-facing.
- **Studio managers:** deeper training on the reporting and schedule-management views, plus direct involvement in their own studio's pilot/rollout planning so they're not surprised by the process.

---

## Part C — Change Management (model)

### C1 — Two risks and mitigations
1. **Risk:** instructors currently build personal followings via their own ClassSpot usage and informal workarounds; a unified system may feel like a loss of autonomy even though it objectively reduces member complaints. **Mitigation:** involve instructor representatives in the JAD session (Week 4 Lecture B) and pilot feedback loop directly, and preserve any genuinely valuable instructor-specific workflow (e.g., their own roster visibility) rather than treating "unified" as "identical for everyone."
2. **Risk:** front-desk associates (high turnover, already juggling three tools) may under-use new features simply from limited bandwidth to learn a fourth thing under deadline pressure. **Mitigation:** the fast-reference card (B3) plus a defined hypercare window with an easily reachable point of contact, rather than a single training session with no follow-up support.

### C2 — Cross-semester reflection (model)
"When I first derived the class diagram, I modeled Membership as always tied 1-to-1 with a Member, not accounting for membership history over time. Only in Week 11 Lecture B, designing the schema, did I realize a Member probably needs a history of Memberships (tier changes, freezes, past cancellations), which meant going back and changing the multiplicity to 1—0..*. Starting over, I'd explicitly ask in Week 4 Lecture B's requirements determination whether Pulse needs historical membership records (for billing disputes or loyalty purposes) rather than assuming 'current membership only' and discovering the gap three weeks later."

---

## Per-criterion grading guidance

- **A1 (15):** both screens need both states (success and full/waitlist) shown, not just a static "happy path."
- **A2 (10):** 2.5 per principle; must explain *how* the specific wireframe demonstrates it, not just name the principle.
- **A3 (10):** 2.5 per field; the error message must say what's wrong and how to fix it (Week 12 Lecture A's rule), not just "Invalid."
- **B1 (15):** must explicitly differentiate risk tolerance between billing and booking with reasoning, not just name a single strategy for everything.
- **B2 (15):** needs an actual named sequence (which studio first, in what order) with a stated reason, and must plausibly fit within 8 months.
- **B3 (10):** each audience needs a genuinely different approach/timing, not the same training described three times with different labels; the fast-reference artifact must be named specifically (not "documentation").
- **C1 (15):** 7.5 per risk; "people resist change" alone, with no Pulse-specific mechanism (informal instructor power, front-desk bandwidth, etc.), earns minimal credit.
- **C2 (10):** must name a real, specific earlier decision and a specific redo — a generic "I'd plan better" earns 0.
- **Professionalism (−10 max):** reads as a checklist rather than a synthesized plan; missing AI-use note.

### Score bands
- **90–100:** both wireframes fully stated with both states and well-explained principles; differentiated conversion strategy; a real named rollout sequence; a genuinely audience-differentiated training plan; two Pulse-specific change risks; a real cross-semester reflection.
- **75–89:** solid but the reflection is generic, or one wireframe is missing its waitlist/full state.
- **60–74:** conversion strategy undifferentiated; training plan repeats the same approach per audience.
- **<60:** wireframes show only a happy path; change-management risks are generic ("people don't like change").
