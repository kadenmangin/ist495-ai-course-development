# Week 1 — Introduction to Systems Analysis and the SDLC

**Reading:** Dennis, Wixom & Tegarden (DWT), Ch. 1
**Advances course objectives:** 1 (SDLC/methodologies)

## Week-level learning objectives
By the end of this week a student can:
1. Define "systems analysis and design" and describe what a systems analyst does day to day.
2. Name the four phases of the systems development life cycle (SDLC) and what each produces.
3. Explain what "object-oriented" means as a modeling stance and contrast it with a process/data-flow stance.
4. Describe UML at a survey level — that it is a family of diagram types, not one diagram.
5. Summarize the Pulse Fitness case and what problem the course-long project solves.

---

## Slide outline with speaker notes

### 1. Title / welcome
- Course name, instructor, meeting logistics, where the syllabus lives.
- Framing line: *"Every system you will ever build starts as somebody's badly-described problem. This course is how you turn that into something that actually works."*

### 2. A story to open with
- Pick a relatable failure: a scheduling app that double-books people, a form that asks for information nobody uses, software that solved the wrong problem perfectly. Ask: *"Was this a coding failure, or did nobody analyze the problem first?"* Nearly always the latter — the system does exactly what it was told to do; what it was told was wrong.

### 3. What is systems analysis and design?
- **Systems analysis** — understanding a business problem/opportunity and what a system must do about it.
- **Systems design** — deciding how the system will do it (architecture, data, interface, code).
- A **systems analyst** sits between "the business" and "the build" — talks to both, is fully fluent in neither's home language, translates.
- This course teaches the *discipline*: a repeatable way to go from vague need to working, tested, installed system.

### 4. The systems development life cycle (SDLC) — four phases
- **Planning** — why build this? Is it feasible? Who authorizes it? (Weeks 2–3)
- **Analysis** — what must the system do? Model it precisely. (Weeks 4–7)
- **Design** — how will it do it, technically? Architecture, data, interface. (Weeks 9–12)
- **Implementation** — build it, test it, install it, support the people using it. (Weeks 13–14)
- Emphasize: these are not strictly sequential in practice (we'll see iterative/Agile variants in Week 2) — but every methodology still answers these four questions in some order.

### 5. Why the object-oriented approach
- Two traditions for modeling systems:
  - **Process/data-flow tradition** — model the *flow of data* through processes (data flow diagrams). Good when the system is fundamentally about transforming data.
  - **Object-oriented tradition** — model the *things* (objects) that exist, what they know (attributes), what they can do (operations), and how they behave over time (states) and collaborate (interactions). This course's tradition.
- Why OO fits this course and most modern development: it maps directly onto how software is actually built today (classes, objects) and onto UML, the industry-standard modeling language built for exactly this.
- OO gives you **one vocabulary that survives the whole SDLC** — the same classes you discover in analysis become the classes a developer implements in construction.

### 6. UML — a family of diagrams, not one diagram
- UML = Unified Modeling Language. Not a method, not a process — a **notation**.
- Diagram types this course uses, and when:
  - **Use-case diagram** (Week 5) — what the system does, from outside, for whom.
  - **Class diagram** (Week 6) — the system's structure: what things exist and how they relate.
  - **State machine diagram** (Week 7) — how one object's life unfolds over time.
  - **Sequence diagram** (Week 7) — how several objects collaborate to accomplish one use case.
- One sentence to remember: *different diagrams answer different questions about the same system — none of them is "the" model by itself.*

### 7. Introducing the course project: Pulse Fitness
- Four-studio boutique fitness chain; three disconnected tools (billing, booking, a paper equipment log); a hard 8-month deadline because the booking vendor is discontinuing the tier Pulse depends on.
- This is a **realistic, moderate-complexity system** — not trivial (real actors, real data, real constraints) and not enterprise-scale (you can hold the whole thing in your head). That's deliberate: it's sized to be modeled completely across one semester.
- Every assignment and most labs build one more piece of this system's analysis and design.

### 8. The role, honestly
- A systems analyst is not "the programmer who also talks to people," and not "the business person who also knows some SQL." It's a distinct skill: structured investigation, precise modeling, and translation in both directions.
- Career reality: this role exists under many titles (business analyst, product analyst, technical product manager, solutions analyst) — the skill transfers regardless of title.

---

## Worked example (do on the board)

**Sorting "is this a process/data-flow question or an object-oriented question?"**

Take three statements about Pulse Fitness and classify which modeling tradition answers them best:

1. *"What are all the pieces of information that flow between the front desk, the booking system, and the payment gateway during a membership signup?"* → **Process/data-flow question** — about data moving through steps.
2. *"What does a Booking know about itself, and what can happen to it over its lifetime (requested, confirmed, waitlisted, cancelled)?"* → **Object-oriented question** — about one object's structure and behavior.
3. *"When a member books a class, which objects talk to which other objects, in what order, to make that happen?"* → **Object-oriented question** — a collaboration/sequence question.

Point out: real systems analysis often needs both traditions, but this course commits to OO because it's what most modern systems (and this course's diagrams) are built around.

---

## In-class exercise (15 min, graded as in-class engagement)

In pairs: each pair gets a one-paragraph description of a different small business problem (a bike shop's repair-ticket tracking, a tutoring center's appointment booking, a food truck's daily-special ordering). For each:
1. Name at least three "things" (candidate objects) in the problem.
2. For one of those things, name one attribute it would have and one action it could take.
3. State one question about the problem that is really a data-flow question, not an object question.

Share two or three pairs' answers with the room; compare how differently groups carved up the same problem — there is no single right decomposition yet, that's what the rest of the course teaches you to do rigorously.

---

## Discussion prompt

**(Graded Canvas post, due before Week 2.)** Describe a piece of software you've used that clearly didn't understand its users' actual workflow (a scheduling tool, a form, an app). In ~200 words: what do you think the *actual* requirement was that the system missed, and what phase of the SDLC (planning, analysis, design, implementation) do you think that failure traces back to? Reply to one classmate.

---

## Key terms
systems analysis · systems design · systems analyst · systems development life cycle (SDLC) · planning / analysis / design / implementation phases · process/data-flow tradition · object-oriented tradition · object · attribute · operation · UML · use-case diagram · class diagram · state machine diagram · sequence diagram

## Common misconceptions to preempt
- *"Systems analysis is just gathering requirements, then you code."* Analysis includes precise modeling — a vague requirements list isn't analysis, it's a wish list.
- *"UML is a single diagram."* It's a family of diagram types, each answering a different question; you'll need several to describe one system.
- *"Object-oriented just means 'uses an object-oriented programming language.'"* It's a way of thinking about a problem, which then happens to map cleanly onto OO programming languages — the modeling stance comes first.
- *"The SDLC phases happen once, in strict order."* Real projects revisit phases; Week 2 covers methodologies that make this explicit (iterative, Agile).

## Looking ahead
Week 2 surveys the methodologies teams actually use to move through the SDLC — Waterfall, RAD, Agile (XP, Scrum), DevOps, and the Unified Process — and gives you a framework for choosing among them rather than assuming one is always right. Lab 00 (environment setup) is due by the end of this week.
