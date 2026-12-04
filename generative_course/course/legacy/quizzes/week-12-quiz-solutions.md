# Week 12 Quiz — Solutions and Grading Key

**IST 420: Systems Analysis and Design** · 10 points · Instructor / TA key

## Q1 — B
**Correct: B.** The action should have been prevented (disabled) rather than allowed and then explained after the fact.
- **A, C, D — wrong.** Not the principle this specific scenario violates.
*Lecture ref: Week 12, "Core interface design principles" and worked example.*

## Q2 — B
**Correct: B.**
- **A — wrong.** The opposite of the principle.
- **C — wrong.** Not what the principle addresses.
- **D — wrong.** Misapplies "recall" to error messages, which should instead be visible (feedback), not memorized.
*Lecture ref: Week 12, "Core interface design principles."*

## Q3 — B
**Correct: B.**
- **A — wrong.** Silence after a successful action is explicitly named as a design defect.
- **C — wrong.** Feedback matters for both success and failure.
- **D — wrong.** Feedback is named as a core principle, not optional polish.
*Lecture ref: Week 12, "Core interface design principles."*

## Q4 — B
**Correct: B.**
- **A, D — wrong.** Contradicts the lecture's explicit point that navigation should mirror use cases, not the schema or class hierarchy.
- **C — wrong.** Not a meaningful organizing principle for navigation.
*Lecture ref: Week 12, "Navigation design."*

## Q5 — B
**Correct: B.**
- **A — wrong.** Not a UML notation requirement.
- **C — wrong.** Low fidelity is explicitly an early-stage tool, not the final deliverable in professional practice (though it is this course's required deliverable level).
- **D — wrong.** Coding speed isn't the stated reason.
*Lecture ref: Week 12, "Wireframes — fidelity is a deliberate choice."*

## Q6 — B
**Correct: B.**
- **A, C, D — wrong.** None addresses the actual defect (vagueness about what's wrong and how to fix it).
*Lecture ref: Week 12, "Forms."*

## Q7 — B
**Correct: B.**
- **A, C, D — wrong.** All contradict the lecture's explicit point that purpose and audience should drive report design, not raw data availability or visual flourish.
*Lecture ref: Week 12, "Reports."*

## Q8 — A, B, C, E
**Correct: A, B, C, E.**
- **D — wrong (leave unchecked).** Requiring a mouse for all interactions is an accessibility *failure*, not a named accessibility basic to include.
*Lecture ref: Week 12, "Accessibility basics."*

## Q9 — B
**Correct: B.** A cross-field validation rule — exactly the kind named in the lecture.
- **A — wrong.** No such fixed-duration rule stated.
- **C — wrong.** Leaving a meaningful date optional with "no consequence" isn't addressed as acceptable.
- **D — wrong.** Contradicts the lecture's explicit guidance on validating fields including dates.
*Lecture ref: Week 12, "Forms" (validation rules).*

## Q10 — Short Answer (1 pt)
**Model answer:** Recognition over recall — the redesigned screen shows today's class roster directly, so the associate recognizes the member's name in a visible list rather than recalling and typing it.

**Scoring:**
- **1.0** — names one of the four principles applied in the redesign (recognition over recall, error prevention, feedback, consistency) and explains it correctly with the matching detail from the worked example.
- **0.5** — names a correct principle but the explanation doesn't match the worked example's actual redesign detail.
- **0** — names an unrelated concept.
*Lecture ref: Week 12, worked example.*
