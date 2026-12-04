# Week 10 — Architecture Design

**Reading:** DWT Ch. 9
**Advances course objectives:** 8 (architecture: coupling, cohesion, connascence, patterns, physical architecture)

## Week-level learning objectives
By the end of this week a student can:
1. Define coupling and cohesion, compute a simple afferent/efferent coupling metric and a simple cohesion (LCOM-style) metric from a module description, and explain why loose coupling and high cohesion are both desirable.
2. Describe connascence as a finer-grained way of reasoning about coupling strength and risk.
3. Recognize and apply, at a working level, four common design patterns: Factory, Observer, Strategy, and Layered Architecture.
4. Compare physical architecture options — client-server tiers, cloud deployment, IoT/edge — and select one appropriate to stated non-functional requirements.

## Slide outline with speaker notes

### 1. Architecture is the decisions that are expensive to reverse
- Everything through Week 9 described *what* the system must do and *how it will be acquired*. Architecture decides the shape the acquired-or-built system takes: how it's divided into parts, how those parts depend on each other, and where it physically runs. Get this wrong and every later change gets expensive.

### 2. Coupling — how tangled the modules are
- **Coupling** measures how strongly one module depends on another's internals. **Loose coupling is the goal**: modules can change independently without breaking each other.
- A computable proxy this course uses (and Lab 04 implements): for a module, count **afferent coupling (Ca)** — how many other modules depend on it — and **efferent coupling (Ce)** — how many other modules it depends on. **Instability = Ce / (Ca + Ce)**, ranging 0 (maximally stable — many depend on it, it depends on nothing) to 1 (maximally unstable — depends on everything, nothing depends on it).
- Neither extreme is automatically bad: a stable, widely-depended-upon module (like a core `Member` or `Booking` data class) *should* be stable (I near 0) — it's a foundation. A module high in the application (like a UI screen controller) being unstable (I near 1) is normal — it depends on lower layers and nothing depends on it. The **problem case** is a supposedly foundational module with high instability, or a supposedly disposable module many things depend on.

### 3. Cohesion — how well a module's own parts belong together
- **Cohesion** measures how strongly the elements *within* one module relate to a single, well-defined purpose. **High cohesion is the goal**: a module does one coherent thing.
- Classic spectrum (worst to best): coincidental (no real relationship), logical, temporal, procedural, communicational, sequential, **functional** (every element serves one single, well-defined task — the target).
- A computable proxy (and Lab 04 implements): a simplified **Lack of Cohesion of Methods (LCOM)** — for a class's methods, count pairs of methods that **share no common attribute** access versus pairs that **do** share at least one. High LCOM (many non-sharing pairs relative to sharing pairs) suggests the class is doing several unrelated jobs and should probably be split.
- Pulse example: a class that both computes booking-waitlist logic *and* generates PDF membership cards is doing two unrelated jobs — low cohesion, a strong candidate to split into two classes even though "it's convenient to have all the Booking-adjacent code in one place."

### 4. Putting coupling and cohesion together
- The target design has **loose coupling between modules** and **high cohesion within each module** — modules that each do one clear thing and depend on each other only through narrow, stable interfaces. Tight coupling plus low cohesion is the worst combination: everything depends on everything, and nothing inside any one module is actually related.

### 5. Connascence — a sharper lens on coupling
- Coupling asks "how much do modules depend on each other." **Connascence** (Meilir Page-Jones) asks "*what kind* of dependency, and how risky is it to change?" Two elements are connascent if changing one might require changing the other to keep the system correct.
- **Static connascence** (visible in source, generally safer/easier to manage): connascence of **name** (both must agree on an identifier's name), of **type** (both must agree on a type), of **meaning** (both must agree what a value means — e.g., status code `2` meaning "Waitlisted"), of **position** (both must agree on parameter order).
- **Dynamic connascence** (only visible at runtime, generally riskier): connascence of **algorithm** (both must implement the same algorithm, e.g., the same hashing or the same waitlist-promotion order), of **execution order**, of **timing**, of **value** (related values must stay consistent, e.g., a discount percentage used in two places), of **identity** (both must reference literally the same object instance).
- Practical rule of thumb: prefer designs whose necessary connascence is **static rather than dynamic**, and **weaker rather than stronger** — and keep strongly-connascent elements close together (same module) rather than spread across the system, since that's exactly the situation a change is most likely to silently break.

### 6. Four design patterns worth knowing now
- **Factory** — centralizes object creation so callers don't need to know which concrete class to instantiate. Pulse: a `MembershipFactory` that creates the right kind of Membership object (Basic/Premium/Elite) based on a tier code, so booking logic doesn't need tier-specific branching scattered everywhere.
- **Observer** — one object (the subject) notifies a list of dependent objects (observers) automatically when its state changes, without the subject needing to know who they are. Pulse: when a Booking's state changes from Waitlisted to Confirmed (Week 7), an Observer pattern lets the notification system, the front-desk console, and a reporting module all react independently, without the Booking class needing to know about any of them directly (this *is* loose coupling, applied).
- **Strategy** — defines a family of interchangeable algorithms behind one interface, selected at runtime. Pulse: a `NotificationStrategy` interface with interchangeable implementations (email, SMS, push) selected per member preference, without the calling code caring which one is active.
- **Layered architecture** — organizes the whole system into horizontal layers (commonly: presentation, business logic, data access), where each layer only calls the layer directly below it. This is the architectural backbone Week 11's data access layer sits inside, and it is itself a coupling discipline: the presentation layer is coupled to the business layer's interface, not to the database directly.

### 7. Physical architecture
- **Client-server tiers** — 2-tier (client talks directly to a database), 3-tier (client → application/business-logic server → database), n-tier (further splits, e.g., a separate integration tier for the payment gateway). More tiers generally trade simplicity for flexibility and independent scalability.
- **Cloud deployment** — hosting the application and database with a cloud provider rather than on-premises hardware at each studio; supports centralized updates, easier scaling to a 5th (and future) studio, and off-site backup — at the cost of depending on internet connectivity at each studio and a provider relationship (echoing Week 9's vendor-dependency lesson).
- **IoT / edge** — Pulse's equipment could eventually carry usage sensors reporting directly to the system (a real extension of the case beyond this semester's scope) — relevant here as a forward-looking non-functional consideration: an architecture that assumes only humans enter data is harder to extend to device-generated data later than one that treats "a usage event arrives" as a general capability from the start.
- **Non-functional requirements drive the choice**: Pulse's studio Wi-Fi is not enterprise-grade (case packet) → the front-desk client should tolerate brief connectivity loss (e.g., queue check-ins locally and sync) rather than assume an always-on connection; the 8-month deadline and need to add a 5th studio cheaply → favor a 3-tier, cloud-hosted architecture over building custom on-premises infrastructure per studio.

---

## Worked example (do on the board)

**Computing afferent/efferent coupling and instability for a small Pulse module set.**

| Module | Depends on | Depended on by |
|---|---|---|
| BookingService | ClassSessionRepository, NotificationService | FrontDeskController, MemberAppController |
| ClassSessionRepository | (database layer) | BookingService, ReportingService |
| NotificationService | — | BookingService |
| FrontDeskController | BookingService | — |

- **BookingService:** Ce = 2 (depends on 2), Ca = 2 (depended on by 2) → Instability = 2/(2+2) = **0.5**.
- **ClassSessionRepository:** Ce = 1, Ca = 2 → Instability = 1/3 ≈ **0.33** (fairly stable — appropriate for a repository near the data layer).
- **NotificationService:** Ce = 0, Ca = 1 → Instability = 0/1 = **0** (maximally stable — depends on nothing, which is reasonable for a self-contained utility).
- **FrontDeskController:** Ce = 1, Ca = 0 → Instability = 1/1 = **1** (maximally unstable — appropriate, it's a top-level controller nothing else depends on).

Discuss: the pattern — instability should generally *decrease* as you move from top-level controllers toward foundational services and data access. A foundational module with high instability (many things depend on it, and it also depends on many things) is the shape to be suspicious of.

---

## In-class exercise (15 min, graded as in-class engagement)

In groups: given a small 5-module dependency table (provided by the instructor, structured like the worked example), compute each module's Ca, Ce, and instability. Identify the one module whose instability looks "wrong" for its apparent role (foundational-looking but high instability, or top-level-looking but low instability) and propose one concrete change (which dependency to remove or invert) that would fix it.

---

## Discussion prompt

**(Graded Canvas post, due before Week 11.)** Name one pattern (Factory, Observer, Strategy, or Layered Architecture) you suspect is used in an app you use often, and describe the observable behavior that makes you think so (not the code — you can't see that — the *behavior* a user would notice). In ~200 words, explain your reasoning. Reply to one classmate.

---

## Key terms
architecture · coupling · afferent coupling (Ca) · efferent coupling (Ce) · instability (I = Ce/(Ca+Ce)) · cohesion · Lack of Cohesion of Methods (LCOM) · connascence (static: name, type, meaning, position; dynamic: algorithm, execution order, timing, value, identity) · Factory pattern · Observer pattern · Strategy pattern · Layered architecture · client-server tiers (2-tier, 3-tier, n-tier) · cloud deployment · IoT/edge

## Common misconceptions to preempt
- *"Low instability is always good and high instability is always bad."* Instability should match a module's role — low for foundational modules, high for top-level controllers is expected and fine.
- *"Coupling and connascence are the same idea."* Coupling is the degree of interdependence; connascence is a finer classification of *what kind* of dependency and how risky changing it is.
- *"More design patterns applied is better design."* Patterns solve specific recurring problems; applying one where there's no matching problem adds complexity without benefit.
- *"Cloud deployment removes the need to think about connectivity."* It shifts the failure mode (studio-side connectivity to the cloud) rather than removing it — the front-desk client still needs a plan for a spotty connection.

## Looking ahead
Week 11 goes one layer deeper on the data side: the data access layer, CRUD operations, ORM concepts, and designing the relational database that will actually store the classes from Week 6's class diagram. Lab 04 (Coupling & Cohesion Analyzer) is due at the start of Week 11; Lab 05 (CRUD/DAL Prototype) is assigned next week (Week 11).
