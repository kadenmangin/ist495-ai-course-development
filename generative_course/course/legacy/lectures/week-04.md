# Week 4 — Requirements Determination

**Reading:** DWT Ch. 4
**Advances course objectives:** 3 (elicit and document requirements)

## Week-level learning objectives
By the end of this week a student can:
1. Describe interviews, JAD sessions, questionnaires, document analysis, and observation as requirements-determination techniques.
2. Evaluate the trade-offs (depth vs. breadth, cost, speed, bias risk) among these techniques and select an appropriate combination for a given situation.
3. Distinguish a **business requirement** (what the business needs) from a **functional requirement** (what the system must do) and a **nonfunctional requirement** (a quality the system must have).
4. Write a short, well-formed requirements definition entry.

## Slide outline with speaker notes

### 1. Requirements determination is detective work, not dictation
- Stakeholders rarely hand you a clean requirements list. They hand you symptoms ("booking is a mess"), habits ("I just call the front desk"), and assumptions they don't know they're making. Your job is structured investigation, not transcription.
- The single most-cited cause of systems-project failure is unclear or wrong requirements — this week is the direct countermeasure.

### 2. Interviews
- One-on-one (or small group), semi-structured. Best for **depth** — understanding one role's workflow in detail, surfacing exceptions and workarounds.
- Types of questions: open-ended ("walk me through a typical booking"), closed ("how many classes fill up in a typical week?"), probing follow-ups.
- Risk: **loudest-voice bias** if you only interview managers, not the front-desk staff who actually fight the system daily. Interview across the hierarchy, not just up it.

### 3. Joint Application Design (JAD)
- A structured, facilitated workshop with multiple stakeholder roles in the room at once (front desk, instructors, a studio manager) — resolves conflicting perspectives live, faster than serial interviews, and produces shared understanding (everyone hears the same debate).
- Needs a skilled, neutral facilitator and a clear agenda or it degenerates into the loudest voice again, just with more people watching.

### 4. Questionnaires
- Best for **breadth** — reaching many people (e.g., all 20 front-desk associates across four studios, or a sample of the 9,000 members) cheaply, in parallel.
- Weak for depth/nuance and for uncovering things respondents don't think to mention; response rates and self-selection bias are real risks (only the most annoyed members might respond).

### 5. Document analysis
- Existing forms, the ClassSpot configuration, FitBill's report templates, the paper equipment binder, policy documents, historical complaint logs. Shows you **what the current system actually captures** (and, just as valuable, what it doesn't) without waiting on anyone's calendar.
- Risk: documents show designed-for-workflow, not always actual behavior — pairs well with observation.

### 6. Observation ("job shadowing")
- Watch a real front-desk shift, a real class check-in rush, a real equipment-issue report. Catches what people *do* versus what they *say* they do — the gap is usually where the best requirements hide.
- For Pulse: watching a Saturday-morning rush at Uptown would likely reveal informal workarounds (a sticky note, a shouted head-count) that no interview would surface on its own.

### 7. Choosing and combining techniques
- No single technique is sufficient. A realistic plan for Pulse: document analysis first (understand the current tools before talking to anyone, so interview time isn't wasted on things you could've read), then interviews with each role (depth), a JAD session to resolve cross-role conflicts (e.g., instructors want flexibility, front desk wants simplicity — can't fully satisfy both), a short member questionnaire (breadth, at scale), and observation at one or two studios (ground-truth check).
- Cost/speed/depth/breadth is a genuine trade-off matrix, not a checklist — budget and timeline (from the charter) constrain how much you can do.

### 8. From findings to requirement statements
- **Business requirement** — a business-level need: *"Pulse needs to retain members who are currently canceling over booking frustration."*
- **Functional requirement** — what the system must do: *"The system shall allow a member to join a waitlist when a class is full and automatically promote the next waitlisted member when a spot opens."*
- **Nonfunctional requirement** — a quality constraint: *"Front-desk check-in shall complete in under 5 seconds per member during peak hours."* *"The system shall support all four current studios and the planned fifth without redesign."*
- A good functional requirement is specific enough that you could write a test for it (this connects directly to Week 13, testing) and traces back to a business requirement (this connects to the use cases you'll write next week).

---

## Worked example (do on the board)

**From a raw interview quote to a requirements-definition entry.**

Quote from a front-desk associate: *"Half my day is explaining to members why the class they booked on their phone isn't actually showing up when I check them in, because ClassSpot and our binder don't agree."*

Turn this into entries:
- **Business requirement:** Front-desk staff need a single, reliable source of truth for who is booked into a class, to reduce time spent resolving booking disputes at check-in.
- **Functional requirement:** The system shall show a real-time, authoritative booking list for each class session, viewable at the front-desk console, with no dependency on a separate app or manual log.
- **Nonfunctional requirement:** Booking status shown at the front desk shall be current as of the member's most recent booking action (no stale/cached view during a shift).

Point out: one sentence of raw complaint produced three distinct, testable statements at three different levels — that decomposition is the actual skill this week teaches.

---

## In-class exercise (15 min, graded as in-class engagement)

Each group gets a different raw quote (an instructor: *"I never know who's actually coming to my class until they walk in"*; a studio manager: *"I have no idea which studio has the most broken equipment right now"*; a member, from a hypothetical survey: *"I book a class and then can't tell if I'm actually in or on a waitlist"*). For each quote: identify which technique likely produced it (interview? observation? questionnaire?), and write one business, one functional, and one nonfunctional requirement from it. Two groups present; the class checks whether the functional requirement is actually testable.

---

## Discussion prompt

**(Graded Canvas post, due before Week 5.)** Pick one requirements-determination technique (interview, JAD, questionnaire, document analysis, observation) and argue for a situation where it would be actively *misleading* to rely on — not just weaker, but likely to produce a wrong requirement if used alone. In ~200 words, explain the failure mode and what technique you'd pair it with to catch it. Reply to one classmate.

---

## Key terms
requirements determination · interview (open-ended, closed, probing) · Joint Application Design (JAD) · questionnaire · document analysis · observation / job shadowing · loudest-voice bias · self-selection bias · business requirement · functional requirement · nonfunctional requirement · requirements definition document

## Common misconceptions to preempt
- *"Interviewing the manager is enough."* Loudest-voice/hierarchy bias; front-line staff often hold the ground-truth workflow knowledge.
- *"A questionnaire with a good response rate is objective."* Self-selection still biases who responds and what they emphasize.
- *"Requirements determination ends once you've talked to people."* Document analysis and observation often surface requirements no one thought to mention in an interview.
- *"Functional and nonfunctional requirements are basically the same thing, just worded differently."* Functional = what the system does; nonfunctional = a quality/constraint on how well or under what conditions it does it. Mixing them up makes both hard to test.

## Looking ahead
Week 5 turns requirements findings into the first formal UML artifact: the use-case diagram and fully dressed use-case descriptions — the bridge between "what we learned" and "what we will build." Assignment 2 (Requirements Determination Plan & Findings) is due at the start of Week 5; Assignment 3 (Use-Case Model) and Lab 01 (Use-Case Model Validator) are assigned this week.
