# Assignment 2 — Solution Guide & Grading Key

**IST 420: Systems Analysis and Design** · 100 points · Instructor / TA key

---

## A-grade exemplar (condensed)

### Part A — Plan (model)

| Technique | Target | Best at surfacing | Specific risk |
|---|---|---|---|
| Interviews | One front-desk associate per studio, one instructor, one equipment coordinator | Depth on a specific role's real workflow and workarounds | Loudest-voice bias if only managers are interviewed |
| JAD | A joint session with a studio manager, a front-desk lead, and an instructor rep | Resolving the booking-flexibility-vs-simplicity conflict between instructors and front desk, live | Degenerates without a skilled neutral facilitator |
| Questionnaire | All ~9,000 members (a sample), all front-desk staff | Breadth — how widespread is the waitlist/no-show frustration, company-wide | Self-selection — only the most frustrated members may respond |
| Document analysis | ClassSpot config, FitBill reports, the paper equipment binder, the complaint log | What the current tools actually capture (and don't) without waiting on anyone's calendar | Shows designed-for workflow, not actual behavior |
| Observation | A Saturday-morning rush at one studio; a front-desk shift; an equipment-issue report in progress | The gap between stated and actual workflow | Time-limited — may miss rarer scenarios (e.g., a rare billing dispute) |

**Sequence:** (1) document analysis first — understand the three current tools before spending anyone's time; (2) interviews across roles (front desk, instructor, equipment coordinator) for depth; (3) a JAD session to resolve the instructor-vs-front-desk tension directly; (4) a member questionnaire for breadth/validation at scale; (5) observation at one or two studios as a final ground-truth check before finalizing requirements. Reasoning: cheapest/no-calendar-dependency steps first, depth before breadth, and observation last to validate what interviews/JAD produced.

### Part B — Simulated findings (model)

1. *Front-desk associate:* "Half my day is explaining why the class a member booked on their phone isn't showing up when I check them in." → *Technique:* interview/observation. *Business:* front desk needs one reliable source of truth for bookings. *Functional:* the system shall show a real-time, authoritative booking list at the front-desk console. *Nonfunctional:* booking status shown at the front desk shall be current as of the member's latest action, with no stale cache.
2. *Instructor:* "I never know who's actually coming until they walk in — ClassSpot doesn't show me a roster until the day of." → *Technique:* interview. *Functional:* the system shall provide instructors a live class roster viewable at least 24 hours before class start.
3. *Studio manager:* "I have no idea which studio has the most broken equipment right now — I find out when a member complains." → *Technique:* interview/JAD. *Business:* corporate needs cross-studio equipment visibility. *Functional:* the system shall let any studio manager view equipment status across all studios, not just their own.
4. *Member (from a questionnaire):* "I book a class and then can't tell if I'm actually in or on a waitlist." → *Technique:* questionnaire. *Functional:* the system shall clearly display a booking's status (Confirmed/Waitlisted) to the member at all times.
5. *Equipment coordinator:* "I log issues on a clipboard and half the time it doesn't make it into the spreadsheet before the next shift." → *Technique:* observation/document analysis. *Nonfunctional:* equipment-issue logging shall require no more than 2 minutes and be available to other studios' coordinators within 5 minutes of submission.

(Full submission needs ≥5 of each level across the five quotes — the above gives a representative model set; a student list will differ in wording.)

### Part C — Requirements table (model excerpt)

| ID | Requirement | Traces to |
|---|---|---|
| FR-01 | The system shall allow a member to book an available class session | Case packet, core use case |
| FR-02 | The system shall place a member on a waitlist when a class is full | Case packet |
| FR-03 | The system shall auto-promote the next waitlisted member when a spot opens | Case packet |
| FR-04 | The system shall show a real-time, authoritative booking list at the front desk | Quote 1 |
| FR-05 | The system shall provide instructors a live class roster ≥24 hours before class start | Quote 2 |
| FR-06 | The system shall let any studio manager view equipment status across all studios | Quote 3 |
| FR-07 | The system shall clearly display Confirmed/Waitlisted status to the member | Quote 4 |
| FR-08 | The system shall allow an equipment coordinator to log a maintenance issue in under 2 minutes | Quote 5 |
| FR-09 | The system shall support membership signup, tier changes, freezes, and cancellations | Case packet |
| FR-10 | The system shall produce a cross-studio utilization report (fill rates, no-shows, equipment downtime) | Case packet |

**Nonfunctional (model):** (1) Front-desk check-in shall complete in under 5 seconds per member during peak hours. (2) The system shall support all four current studios and the planned fifth without a redesign. (3) Booking status shown at the front desk shall never lag the member's most recent action by more than a few seconds.

---

## Per-criterion grading guidance

- **A1 (18):** ~3.6 per technique; a "risk" that's generic ("might not work well") rather than specific to that technique (loudest-voice, self-selection, designed-for-vs-actual, facilitator dependency, time-limited) earns partial credit only.
- **A2 (12):** must show an actual order and reference at least two trade-offs (cost/speed/depth/breadth); a bare list of five techniques with no sequencing earns ≤4.
- **B1 (25):** 5 per quote; the attribution must be plausible given the quote's content (a broad "many members feel X" statement should map to questionnaire, not a one-on-one interview, etc.).
- **B2 (15):** must hit all three levels across the set (not, e.g., 15 functional requirements and zero nonfunctional); mislabeling a functional requirement as nonfunctional (or vice versa) loses credit on that item.
- **C1 (20):** −2 per row below 10; requirements must be specific/testable, not restated quotes; "traces to" should name a real source (a quote or the case packet), not be blank.
- **C2 (10):** each nonfunctional requirement needs a genuine number/threshold — "the system should be fast" earns 0 for that item.
- **Professionalism (−10 max):** missing AI-use note, disorganized, over/under length.

### Score bands
- **90–100:** all five techniques well-covered with specific risks; a reasoned sequence; five plausible quotes correctly attributed; full requirement coverage across all three levels; a real 10-row traceable table; three genuinely testable nonfunctional requirements.
- **75–89:** solid but one technique's risk is generic, or the requirement table is short a few rows.
- **60–74:** technique attribution shaky, or nonfunctional requirements aren't testable.
- **<60:** requirements not leveled correctly (functional/nonfunctional confused); table far short of 10 rows.
