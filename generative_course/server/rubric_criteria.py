"""Authored rubric criteria for the written (short-answer) weekly quiz questions.

Each entry lists the key ideas a full-credit answer shows. They follow the key-idea groups that the existing
keyword grading already uses for the same question (course/quizbank/week-NN.json), written as readable
criteria. Reference answers are not stored here: tools.build() takes each variant's own model answer
from the bank, so nothing is duplicated or invented.

A criterion is (name, what full credit looks like). Points per criterion are assigned by rubrics_tool.py.
Keys are "<bank id>/<variant id>". Variants of one question that share their key ideas point to one set.

This file lives under server/, which is never published: the browser never receives it.
"""

# ---- Week 1: two senses of technology integration -------------------------------------------------------
# Naming: W<week>_V<variant> is the criteria list for that week's question variant (W06_V12 serves variants 1 and 2).
# Each tuple is (short criterion name, description of what full credit looks like).
W01_V1 = [
    ("Integration of the technologies", "Explains integration across technology layers: shared data, calling each other through interfaces, or one front end, for example booking, billing and equipment sharing one record."),
    ("Fit with the organization", "Names the second sense: fitting the technology to the organization, meaning roles, procedures and training for the people who use it."),
    ("One product is no guarantee", "Concludes that buying one product does not guarantee integration, because either sense can still be missing."),
]
W01_V2 = [
    ("Shared database is technical integration", "Identifies the shared database as integration of technologies at the data layer, which removes retyping of member data."),
    ("Fit with the organization", "Names the second sense: fitting the technology to the organization, meaning roles, procedures and training."),
    ("Technical integration is not enough", "Concludes the training budget should not be cut, because technical integration alone does not make the software used well."),
]

# ---- Week 2: ethics checklist (five questions; three or more earn full credit) -------------------------
W02 = [
    ("Purpose", "Asks what goal the data serves, or whether it is needed at all or a smaller amount would do."),
    ("Access", "Asks who can see the data and whether that is the smallest group that needs it."),
    ("Retention", "Asks how long the data is kept, or how it can be corrected or removed."),
    ("Transparency", "Asks whether the people affected are told what the data is used for."),
    ("Fairness", "Asks whether the practice treats people fairly or could be misused beyond its stated purpose."),
]

# ---- Week 3: technical feasibility read -----------------------------------------------------------------
W03_V1 = [
    ("Names the risk factor", "Names familiarity with the technology (or compatibility with the existing setup) as the applicable risk factor."),
    ("States the evidence", "Says the gateway interface is assumed usable but unproven for this team."),
    ("Recommends early testing", "Recommends testing or prototyping the interface early, for example with sample transactions in the provider's test environment."),
]
W03_V2 = [
    ("Names the risk factor", "Names compatibility with what already exists (the legacy data) as the risk factor."),
    ("States the evidence", "Names evidence to look for in the old records: duplicates, missing fields or inconsistent names across the three tools."),
    ("Recommends sampling early", "Recommends pulling and checking a sample of real records early, and budgeting the cleanup in the migration line."),
]
W03_V3 = [
    ("Names the risk factor", "Names familiarity with the technology, since nobody on the team has used the product."),
    ("States the evidence to gather", "Proposes evidence from vendor reference customers of similar size or multi-site businesses and what went wrong in their rollouts."),
    ("Recommends a response", "Recommends contacting references or trying a demo or test environment before committing, with a plan for skills gaps."),
]

# ---- Week 4: rewriting a vague requirement ---------------------------------------------------------------
W04 = [
    ("Spots the vagueness", "Says the wording is vague or subjective, so it cannot be tested."),
    ("Splits the requirement", "Separates the combined requirements into separate statements."),
    ("Adds a measure", "Gives each rewritten requirement a number or other measurable criterion."),
    ("Adds a condition", "States the condition under which the measure applies, such as peak load or the situation that triggers it."),
]

# ---- Week 5: orphan use case ------------------------------------------------------------------------------
W05 = [
    ("Names the pattern", "Names it an orphan: a use case with no requirement behind it (an empty column in the matrix)."),
    ("Explains gold plating", "Explains it may be gold plating, meaning unapproved extra scope nobody asked for."),
    ("Resolution if not needed", "Says to drop it or log it as a future enhancement, ideally with who asked for it."),
    ("Resolution if it is needed", "Says that if it is a real need, a missing requirement should be added with its source."),
]

# ---- Week 6: key attributes in an analysis class diagram -------------------------------------------------
W06_V12 = [
    ("Association already shows the link", "Says the association line already shows the relationship between the two classes."),
    ("Foreign keys are database design", "Identifies the id attribute as a foreign key, which belongs to database design (an ERD) and not the analysis class model."),
    ("The attribute duplicates the line", "Says the attribute is redundant and could drift out of step with the association."),
    ("Fix", "Says to remove the attribute and keep the association."),
]
W06_V3 = [
    ("Association already says it", "Says the association with its multiplicity already shows each booking is linked to one class session."),
    ("Foreign keys are database design", "Says foreign keys are a database design detail and not part of the analysis diagram."),
    ("A key would be redundant", "Says a key attribute would only repeat the association and could contradict it."),
    ("It is mapped later", "Says that when the class model becomes an ERD the association becomes a foreign key on the Booking table."),
]

# ---- Week 7: deferred events and the event pool ----------------------------------------------------------
W07_V1 = [
    ("Held in the event pool", "Says the request is neither applied nor discarded: it waits in the event pool."),
    ("Handled after unfreezing", "Says that when unfreeze moves the membership to Active, a state that can handle the request, it is dealt with."),
    ("Handled as if just arrived", "Says the held request is handled as if it had just arrived, including a check of its guard."),
    ("No transition in Frozen", "Says Frozen has no transition for changeTier, so the request does not trigger anything while frozen."),
]
W07_V2 = [
    ("Held in the event pool", "Says the request is neither applied nor discarded: it waits in the event pool while the member is past due."),
    ("Handled when payment clears", "Says that when paymentCleared moves the member to Active, which can handle changeTier, the request is dealt with."),
    ("Handled as if just arrived", "Says the held request is handled as if it had just arrived, including a check of its guard."),
    ("No transition in PastDue", "Says PastDue has no transition for changeTier, so it does not trigger anything while past due."),
]
W07_V3 = [
    ("Waits in the event pool", "Says the request is held in the event pool while the membership is Frozen."),
    ("Cancelled is a final state", "Says Cancelled is a final state with no outgoing transitions, so nothing can ever handle the request."),
    ("The held request is discarded", "Says the held request is discarded when the object reaches its ending."),
]

# ---- Week 8: the seam in a hybrid strategy ---------------------------------------------------------------
W08_V1 = [
    ("Defines the seam", "Defines the seam as the interfaces and glue code where the bought platform meets the module Pulse builds."),
    ("Pulse owns it", "Says Pulse owns and maintains the seam."),
    ("The vendor changes the platform", "Says the vendor changes the platform on its own schedule."),
    ("Adjust and retest", "Says each vendor change can force Pulse to adjust and retest the glue, which is ongoing work."),
]
W08_V2 = [
    ("Pulse has to respond", "Says Pulse has to respond, because it built and owns the reporting module on its side of the seam."),
    ("Names the seam", "Names the seam or interface between the bought platform and the built module as the source of the work."),
    ("Vendor sets the timing", "Says the vendor decides when the change happens, outside Pulse's control."),
    ("Update and retest; hybrid is not free", "Says Pulse must update and retest, and that a hybrid brings ongoing upkeep."),
]
W08_V3 = [
    ("Identifies the missed seam", "Says the colleague missed the seam: the equipment module depends on the platform's interfaces, so the parts do have to talk."),
    ("Design, build and maintain", "Says Pulse must design, build and maintain the integration."),
    ("Check the vendor offers it", "Says to check with vendors, for example in the demonstration, that the needed directory interface exists."),
    ("Expect to adapt", "Says Pulse should expect to adapt and retest when the vendor changes the interface."),
]

# ---- Week 10: specifications that disagree with other models ---------------------------------------------
W10_V1 = [
    ("Follows the canonical state machine", "Says the specification should follow the state machine and allow check-in until the class ends."),
    ("Logs a change request or question", "Says to log a change request to the use case and a question for the stakeholders."),
    ("Names the conflict", "Names the inconsistency between the use case and the state machine."),
    ("Does not quietly pick a side", "Says the use case should be updated or revisited instead of silently choosing the preferred reading."),
]
W10_V2 = [
    ("Follows the state machine", "Says the specification should follow the state machine."),
    ("Waitlisted bookings may be cancelled", "Says a Waitlisted booking may be cancelled after the class starts."),
    ("It holds no seat", "Says that is harmless because a Waitlisted booking holds no seat."),
    ("Logs the difference", "Says the difference from the use case is logged for the sponsor."),
]
W10_V3 = [
    ("Notices the missing message", "Notices that the message is not on the sequence diagram."),
    ("Either model may be wrong", "Says either the specification is wrong or the sequence diagram is missing a message."),
    ("Corrects one so they agree", "Says the team should decide which and correct that model so the two agree."),
    ("Notes the finding", "Says the finding should be noted or logged."),
]

# ---- Week 11: who owns the transaction boundary ----------------------------------------------------------
W11_V1 = [
    ("The service owns the boundary", "Says the service that knows the use case should own the transaction boundary."),
    ("Both updates in one transaction", "Says both updates belong in one transaction."),
    ("Protects against a failure between them", "Says that if the server stops between them, the rollback undoes the first change."),
]
W11_V2 = [
    ("The service owns the boundary", "Says the service that runs the booking use case owns the transaction boundary."),
    ("Count and insert together", "Says the count and the insert belong in one transaction."),
    ("Two members take the last seat", "Says that without it two members can both see one seat left and both be confirmed, overfilling the class."),
]
W11_V3 = [
    ("Both inserts together", "Says both inserts run inside one transaction that commits only if both succeed."),
    ("Roll back on failure", "Says that if the second insert fails the first is rolled back."),
    ("No orphaned row", "Says there must be no staff_members row left without its instructor details, and that one service method handles both."),
]

# ---- Week 12: missing wireframe states -------------------------------------------------------------------
W12_V1 = [
    ("Ties the state to the use case", "Says the missing state comes from an alternate flow or extension in the use case (Join Waitlist)."),
    ("Names the full-class state", "Names the full-class state as the one that is missing."),
    ("Replaces Book with Join waitlist", "Says the card should show Join waitlist instead of Book, so the member cannot tap an action that will fail."),
]
W12_V2 = [
    ("Ties the state to the use case", "Says the missing state comes from alternate flow 2a of the use case."),
    ("Names the no-booking state", "Names the no-booking-today state as the one that is missing."),
    ("Offers a walk-in booking", "Says the row should offer a walk-in booking instead of a Check in button that is certain to fail."),
]
W12_V3 = [
    ("Ties the state to the use case", "Says the missing state comes from an alternate flow or extension in the use case."),
    ("Names the plan-restricted state", "Names the not-allowed-on-this-plan state as the one that is missing."),
    ("Replaces Book with a plain reason", "Says the card should replace Book with a plain reason such as Premium plans only, so no failing action is offered."),
]

# ---- Week 13: single points of failure -------------------------------------------------------------------
W13_V1 = [
    ("Names the single database server", "Disagrees and names the single database server (the data tier) as the weakness."),
    ("Single point of failure", "Says that if it goes down booking stops even though the application instances are healthy."),
    ("Replicate every tier", "Says replicating one tier does not help unless every tier is replicated, for example with a standby database."),
]
W13_V2 = [
    ("Names the single load balancer", "Names the single load balancer in front of the instances as the weakness."),
    ("Single point of failure", "Says that if it fails nobody can reach either application instance."),
    ("Make it redundant", "Recommends a redundant or managed balancing service, or recording the risk with the hosting partner."),
]
W13_V3 = [
    ("Names the single virtual machine", "Says one virtual machine is still a single point of failure."),
    ("Provider gives building blocks", "Says a cloud provider offers building blocks and not availability by itself, so the service stops if the machine fails."),
    ("Run a second instance or standby", "Says Pulse must choose to run a second instance or a standby, and show it in the diagram or log."),
]

# ---- Week 14: what passing tests do and do not show ------------------------------------------------------
W14_V12 = [
    ("Tests are finite", "Says a finite set of tests cannot cover every possible input."),
    ("A pass only shows the chosen cases", "Says a passing run only shows that the chosen cases found no difference or defect."),
    ("Testing exposes gaps", "Says testing exists to expose gaps between actual and expected behavior, by looking for the cases that break the system."),
]
W14_V3 = [
    ("Negative cases are missing", "Says the suite is missing negative cases, such as invalid inputs and illegal state changes."),
    ("A pass only shows the chosen cases", "Says a 100 percent pass rate only shows that these chosen cases found no difference, not that the system is correct."),
    ("Testing exposes gaps", "Says the missing cases are the ones most likely to expose gaps between actual and expected behavior."),
]

# Lookup table used by rubrics_tool.py: '<quiz bank id>/<question variant id>' maps to a criteria list above.
# Variants that share the same key ideas share one list.
CRITERIA = {
    "week-01-quiz/w01-q10-v1": W01_V1, "week-01-quiz/w01-q10-v2": W01_V2,
    "week-02-quiz/w02-q10-v1": W02, "week-02-quiz/w02-q10-v2": W02, "week-02-quiz/w02-q10-v3": W02,
    "week-03-quiz/w03-q05-v1": W03_V1, "week-03-quiz/w03-q05-v2": W03_V2, "week-03-quiz/w03-q05-v3": W03_V3,
    "week-04-quiz/w04-q07-v1": W04, "week-04-quiz/w04-q07-v2": W04, "week-04-quiz/w04-q07-v3": W04,
    "week-05-quiz/w05-q03-v1": W05, "week-05-quiz/w05-q03-v2": W05, "week-05-quiz/w05-q03-v3": W05,
    "week-06-quiz/w06-q10-v1": W06_V12, "week-06-quiz/w06-q10-v2": W06_V12, "week-06-quiz/w06-q10-v3": W06_V3,
    "week-07-quiz/w07-q09-v1": W07_V1, "week-07-quiz/w07-q09-v2": W07_V2, "week-07-quiz/w07-q09-v3": W07_V3,
    "week-08-quiz/w08-q10-v1": W08_V1, "week-08-quiz/w08-q10-v2": W08_V2, "week-08-quiz/w08-q10-v3": W08_V3,
    "week-10-quiz/w10-q10-v1": W10_V1, "week-10-quiz/w10-q10-v2": W10_V2, "week-10-quiz/w10-q10-v3": W10_V3,
    "week-11-quiz/w11-q10-v1": W11_V1, "week-11-quiz/w11-q10-v2": W11_V2, "week-11-quiz/w11-q10-v3": W11_V3,
    "week-12-quiz/w12-q10-v1": W12_V1, "week-12-quiz/w12-q10-v2": W12_V2, "week-12-quiz/w12-q10-v3": W12_V3,
    "week-13-quiz/w13-q10-v1": W13_V1, "week-13-quiz/w13-q10-v2": W13_V2, "week-13-quiz/w13-q10-v3": W13_V3,
    "week-14-quiz/w14-q05-v1": W14_V12, "week-14-quiz/w14-q05-v2": W14_V12, "week-14-quiz/w14-q05-v3": W14_V3,
}
