# Assignment 4 — Solution Guide & Grading Key

**IST 420: Systems Analysis and Design** · 100 points · Instructor / TA key

This model diagram is the **canonical reference** reused by Lab 02 (Class Diagram Checker), Week 11 Lectures A and B (data layer design), and later assignments. Student diagrams will vary; grade the criteria below, not an exact match to this key.

---

## A-grade exemplar (condensed)

### CRC cards (A1, 5 shown; PersonalTrainingSession is the self-discovered class)

| Class | Responsibilities | Collaborators |
|---|---|---|
| Booking | Know its status and member/session; confirm/waitlist/cancel/check in itself | Member, ClassSession |
| ClassSession | Know its capacity and current booking count; check whether it has room | Studio, Instructor, Booking |
| Equipment | Know its condition status; transition to NeedsMaintenance | Studio, MaintenanceRecord |
| Membership | Know its tier and status; activate/freeze/cancel/renew itself | Member |
| **PersonalTrainingSession** *(self-discovered)* | Know its scheduled time, the trainer and member involved; confirm/cancel itself | Member, PersonalTrainer |

*(Discovered while deriving classes from the "Schedule a Personal Training Session" use case — there was no class yet to hold a PT session's own data, since it's not simply a ClassSession.)*

### Class diagram (table-based format; B1)

| Class | Key attributes (typed) | Key operations |
|---|---|---|
| Member | memberId: String, name: String, email: String, joinDate: Date | purchaseMembership(), freezeMembership() |
| Membership | membershipId: String, tier: String, status: String, startDate: Date, endDate: Date | activate(), freeze(), cancel(), renew() |
| Studio | studioId: String, name: String, address: String | addEquipment(), scheduleClass() |
| ClassSession | sessionId: String, topic: String, startTime: DateTime, capacity: Integer | checkCapacity(), addBooking() |
| Booking | bookingId: String, status: String, createdAt: DateTime | confirm(), waitlist(), cancel(), checkIn() |
| StaffMember | staffId: String, name: String, contactInfo: String, employmentType: String | — (base class) |
| Instructor | certifications: String | teachClass(), viewRoster() |
| PersonalTrainer | hourlyRate: Decimal | bookSession() |
| PersonalTrainingSession | sessionId: String, scheduledTime: DateTime, status: String | confirm(), cancel() |
| Equipment | equipmentId: String, name: String, status: String, purchaseDate: Date | markNeedsMaintenance(), markInService() |
| MaintenanceRecord | recordId: String, description: String, reportedAt: DateTime, resolvedAt: DateTime | — (append-only) |

(11 classes shown, ≥8 required.)

### Associations (B2)

| Class A | Mult. A | Mult. B | Class B | Relationship |
|---|---:|---:|---|---|
| Member | 1 | 0..* | Membership | Association |
| Member | 1 | 0..* | Booking | Association |
| ClassSession | 1 | 0..* | Booking | Association |
| Studio | 1 | 0..* | ClassSession | Association |
| Instructor | 1 | 0..* | ClassSession | Association |
| Studio | 1 | 0..* | Equipment | **Aggregation** |
| Equipment | 1 | 0..* | MaintenanceRecord | Association |
| Member | 1 | 0..* | PersonalTrainingSession | Association |
| PersonalTrainer | 1 | 0..* | PersonalTrainingSession | Association |

(9 associations shown, ≥8 required; every multiplicity reads consistently from both ends — e.g., "one ClassSession has 0..* Bookings; one Booking belongs to exactly one ClassSession.")

### Aggregation/composition (B3)
`Studio "1" —— "0..*" Equipment` is modeled as **aggregation**: equipment is administratively tied to a studio but could conceivably be reassigned between studios or sold independently — the equipment's own record doesn't have to disappear if the studio's association ends, so ownership is weak rather than the studio's whole reason for existing.

### Generalization (B4)
`Instructor` and `PersonalTrainer` generalize from `StaffMember`: both are genuinely "a kind of" staff member (share name, contact info, employment type) while each adds role-specific attributes/operations (Instructor: certifications, teachClass(); PersonalTrainer: hourlyRate, bookSession()) — a real is-a relationship, not two classes that merely share an attribute name.

### Traceability (C1, model)
- `Booking`'s status attribute and confirm/waitlist/cancel/checkIn operations trace directly to UC-01 (Book a Class) and UC-02 (Join Waitlist)'s main and alternate flows.
- `Equipment`'s status attribute and markNeedsMaintenance() trace to UC-09 (Log an Equipment Issue).
- `PersonalTrainingSession` traces to the "Schedule a Personal Training Session" use case, which had no home in the original class list.

### Consistency check (C2, model)
"Building the class diagram, I realized my use-case model never actually specified who could *view* the utilization report — 'Generate Utilization Report' only said the system produces it, not who's authorized to see it. I went back and added Studio Manager as a primary actor on that use case, since the class diagram's ReportingService needed a caller."

---

## Per-criterion grading guidance

- **A1 (20):** 4 per card; the self-discovered class must genuinely not have been a named starter class (Member, Membership, Studio, ClassSession, Booking, Instructor, Equipment, MaintenanceRecord); PersonalTrainingSession, NotificationPreference, or similar count; a renamed starter class does not.
- **B1 (15):** −2 per class below 8; −1 per missing type on an attribute; operations should be domain-level, not getters/setters.
- **B2 (20):** −2 per association below 8; **any contradictory multiplicity pair (Week 6 Lecture B's flagged defect) is an automatic −5** regardless of count, since it signals the diagram doesn't actually agree with itself.
- **B3 (10):** the aggregation/composition choice needs a lifecycle-dependency justification, not just "they're related."
- **B4 (10):** the generalization needs an explicit is-a justification; "they have a similar attribute" alone earns partial credit only (the Week 6 Lecture B misuse warning).
- **C1 (15):** 5 per class; the derivation must point to a specific use-case detail (an attribute or operation ← a specific flow step), not a vague "this class is needed."
- **C2 (10):** must be a real, specific gap (a missing actor, a missing use case, a scoping fix), not a restatement of something already fixed in Assignment 3.
- **Professionalism (−10 max):** inconsistent table formatting, missing AI-use note.

### Score bands
- **90–100:** ≥8 well-typed classes; ≥8 mutually consistent associations; aggregation/composition and generalization both present and well-justified; real traceability and a genuine found-gap.
- **75–89:** solid but one relationship type's justification is weak, or one traceability item is vague.
- **60–74:** a multiplicity contradiction present, or fewer than 8 classes/associations.
- **<60:** generalization used for superficial similarity; multiplicities systematically backwards.
