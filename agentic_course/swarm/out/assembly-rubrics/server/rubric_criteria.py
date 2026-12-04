"""Authored rubric criteria for the written (short-answer) weekly quiz questions.

Each entry lists the key ideas a full-credit answer shows. They follow the key-idea groups that the existing
keyword grading already uses for the same question (course/quizbank/week-NN.json), written as readable
criteria. Reference answers are not stored here: tools.build() takes each variant's own model answer
from the bank, so nothing is duplicated or invented.

A criterion is (name, what full credit looks like). Points per criterion are assigned by rubrics_tool.py.
Keys are "<bank id>/<variant id>". Variants of one question that share their key ideas point to one set.

This file lives under server/, which is never published: the browser never receives it.
"""

# ---- Week 1: why analysts work from the socio-technical view ----------------------------------------------
W01 = [
    ("The technology side", "Says the technology may work as designed (the software, screen or device passes its tests), yet that alone does not explain the result."),
    ("The people side", "Names the social side: what the people involved actually do, such as associates, instructors or members, and their training, habits or trust in the old method."),
    ("The two together", "Says the outcome depends on the technology and the people interacting, so neither side alone explains it and the analyst plans for adoption as well as function."),
]

# ---- Week 2: an unintended effect and a measure to track beside it ----------------------------------------
W02_V1 = [
    ("Unintended effect", "Names an unintended effect of the no-show fee, such as members booking fewer classes they are unsure about, so seats go empty and attendance falls."),
    ("Measure to track beside it", "Names a measure to track beside the no-show rate, such as bookings per member per week or membership cancellations."),
    ("The rate alone looks like success", "Says the no-show rate drops, so it looks like success, while bookings fall, and that the paired measure is what reveals the problem."),
]
W02_V2 = [
    ("Unintended effect", "Names an unintended effect of logging check-in seconds, such as associates rushing members or managers reading faster check-in as a reason to cut desk staffing."),
    ("Measure to track beside it", "Names a measure to track beside seconds per check-in, such as member comments, complaints or errors at the desk."),
    ("Quicker is not better", "Says quicker check-ins can come with a worse member experience, which the paired measure makes visible."),
]
W02_V3 = [
    ("Unintended effect", "Names an unintended effect of reporting fill rate, such as instructors dropping early-morning or niche classes that will not fill."),
    ("Measure to track beside it", "Names a measure to track beside fill rate, such as total attendance or the number of different classes offered."),
    ("The rate alone looks like success", "Says fill rate rises, so it looks like success, while variety and total attendance fall."),
]

# ---- Week 3: the do-nothing option in a business case -----------------------------------------------------
W03_V1 = [
    ("Baseline for comparison", "Says doing nothing is the baseline that every other option is justified against."),
    ("Shows what is rejected", "Says including it shows the decision makers what they are rejecting and why."),
    ("Cost of inaction", "Names what doing nothing means for Pulse, such as no booking system once ClassSpot ends its small-business tier, as a large cost that has to be scored."),
]
W03_V2 = [
    ("Doing nothing is not free", "Says doing nothing has its own costs and risks, such as booking disappearing when ClassSpot ends its small-business tier, with members and revenue at risk."),
    ("Used as the baseline", "Says the do-nothing case is the baseline for comparing the other options."),
    ("Scored honestly", "Says the business case should score the cost of inaction honestly and not enter it as $0."),
]
W03_V3 = [
    ("Names the missing option", "Names the do-nothing option (taking no action) as the one that is missing."),
    ("Role as the baseline", "Says it is the baseline against which the stopgap and the full PBMS are justified."),
    ("Shows what is lost", "Says it shows what is lost if Pulse takes no action, such as having no booking system once ClassSpot ends its small-business tier."),
]

# ---- Week 4: the risk of one waterfall and a better arrangement -------------------------------------------
W04_V1 = [
    ("Rules treated as settled", "Says the partly known waitlist rules would go through approval as if they were settled, so a wrong rule is likely."),
    ("Nothing working until the end", "Says nobody sees working software until the end, so a wrong rule is found when the cut-off cannot move."),
    ("Phased or iterative arrangement", "Names a better arrangement: phased delivery with short iterations (or agile iterations), so users correct the rules early."),
]
W04_V2 = [
    ("Long wait with nothing usable", "Says users and the sponsor wait a long time with nothing usable to react to."),
    ("A wrong rule is costly to fix", "Says a rule that turns out to be wrong must be fixed by reopening approved documents, which is costly."),
    ("Phased or iterative alternative", "Suggests a phased or iterative approach, with prototypes or short cycles, so users react to working software and correct the rules sooner."),
]
W04_V3 = [
    ("The problem surfaces late", "Says waterfall shows no working software until the end, so the problem comes up near launch when the date cannot move."),
    ("Fixing means reopening approved work", "Says fixing it means reopening approved analysis and design, which is expensive."),
    ("Earlier arrangement", "Names phased delivery or short iterations with demos, which would put the waitlist rule in front of instructors early, when it is cheap to change."),
]

# ---- Week 5: include and extend are about behavior, not order ---------------------------------------------
W05 = [
    ("Order is not a relationship", "Says that something happening later or next in time is not a reason to connect two use cases."),
    ("A separate goal", "Says the use case has its own goal and its own trigger (and actor or sitting), so it is its own use case with no relationship to the other."),
    ("The delete test", "Applies the delete test: the base use case is complete without it, so it does not belong in the base's flow."),
    ("What include and extend mean", "Says include is for mandatory, reusable behavior the base always needs, and extend is for optional or conditional behavior added at an extension point."),
]

# ---- Week 6: foreign keys in an analysis class diagram ----------------------------------------------------
W06_V1 = [
    ("Names the attributes to remove", "Names memberId and sessionId (the foreign keys) as the attributes to remove."),
    ("Association already says it", "Says the association lines to Member and ClassSession already state the links, so the attributes repeat them and can drift from the lines."),
    ("What can stay", "Says bookingId can stay as a business identifier."),
]
W06_V2 = [
    ("Names the attribute to remove", "Names equipmentId (the foreign key) as the attribute to remove."),
    ("Association already says it", "Says the association line to Equipment already states the link, so the attribute repeats it and can drift from the line."),
    ("What can stay", "Says recordId can stay as a business identifier."),
]
W06_V3 = [
    ("Names the attributes to remove", "Names memberId and trainerId (the foreign keys) as the attributes to remove."),
    ("Association already says it", "Says the two association lines already state the links, so the attributes duplicate them and can drift from the lines."),
    ("What can stay", "Says sessionId and scheduledTime describe the session itself and stay."),
]

# ---- Week 7: self transition versus internal transition ---------------------------------------------------
W07_V1 = [
    ("A self transition leaves and re-enters", "Says an arrow from Active back to Active leaves and re-enters the state, so the exit action and the entry action both run."),
    ("The side effect on booking", "Says the exit action disables booking and the entry action enables it again, so a member trying to book in between could be refused."),
    ("Draw an internal transition", "Says to draw changeTier as an internal transition."),
    ("It stays inside the state", "Says an internal transition is handled inside the state without leaving it, so only its effect runs."),
]
W07_V2 = [
    ("A self transition leaves and re-enters", "Says an arrow from Frozen back to Frozen leaves and re-enters the state, so the exit action and the entry action both run."),
    ("The side effect on billing", "Says the exit action logs a freeze end that never happened and the entry action pauses billing again."),
    ("Draw an internal transition", "Says to write the contact-details update as an internal transition."),
    ("It stays inside the state", "Says an internal transition is handled inside the state without leaving it, so only its effect runs."),
]
W07_V3 = [
    ("A self transition leaves and re-enters", "Says an arrow from PastDue back to PastDue leaves and re-enters the state, so the exit action and the entry action both run."),
    ("The side effect on retrying", "Says the exit action stops the retrying and the entry action notifies the member again, so the member is notified repeatedly and the retry activity restarts."),
    ("Draw an internal transition", "Says to draw paymentDeclined as an internal transition."),
    ("It stays inside the state", "Says an internal transition is handled inside the state without leaving it, so only its effect runs."),
]

# ---- Week 8: the hybrid plan depends on reading the platform's data ----------------------------------------
W08_V12 = [
    ("A separate copy of the data", "Says the module would keep its own copy of the studio or member data (typed in or retyped), which makes it another disconnected tool."),
    ("One shared record", "Says the plan depends on the modules reading one shared record, so a copy drifts out of step with the platform."),
    ("The plan fails the screen", "Says a separate copy fails the shared-record screen, so the hybrid is not valid on those terms."),
]
W08_V3 = [
    ("An interface or export", "Says the hybrid depends on the modules reading the platform's booking, member and studio data through an interface or export."),
    ("No shared, current record", "Says a manual request through a support ticket does not give a shared, current record, so the modules would work from copies."),
    ("The condition is not met", "Says the condition is not met, so the plan fails until the platform or its terms provide real access."),
]

# ---- Week 10: tripwires in a decision record ---------------------------------------------------------------
W10_V1 = [
    ("What a tripwire is", "Defines a tripwire as a concrete, observable event that tells the team to revisit the decision, such as a studio manager asking for a second ordering."),
    ("Keep the rule isolated", "Says keeping the rule isolated in one named place makes adding the pattern later a small, local change."),
    ("Why no pattern yet is sound", "Says no pattern yet is sound when only one variant exists, because the extra structure costs something now."),
]
W10_V2 = [
    ("Names a tripwire", "Says the record should name a tripwire, such as the old system being switched off for the last studio."),
    ("What is then deleted", "Says the adapter and the factory's second branch are deleted when the tripwire happens."),
    ("The cost of leaving it", "Says that without the note the structure stays after its job is done and the team keeps paying to maintain code that no longer has a purpose."),
]

# ---- Week 11: soft state change, not delete, in the data layer ---------------------------------------------
W11_V1 = [
    ("What the business loses", "Says deleting the row erases the booking's history, so reports such as the cancellation rate can no longer be produced."),
    ("Update and keep the row", "Says the layer should run an UPDATE that sets the status and leave the row in place."),
    ("Cancelled is a state", "Says Cancelled is a state in the Booking state machine, which is why a change of status is the right operation."),
]
W11_V2 = [
    ("No row to count", "Says a deleted booking leaves no row to count, so cancellations cannot be reported."),
    ("Update and keep the row", "Says Cancel should be an UPDATE that keeps the row."),
    ("Set the status to Cancelled", "Says the UPDATE sets the status to Cancelled."),
]
W11_V3 = [
    ("The seat count ignores cancelled bookings", "Says the seat count only includes Confirmed and CheckedIn bookings, so a cancelled booking no longer counts and the seat is freed without a delete."),
    ("Update the status instead", "Says to use an UPDATE that changes the status to Cancelled."),
    ("The row stays as history", "Says the row stays as history for reports."),
]

# ---- Week 12: why the domain layer repeats the screen's checks --------------------------------------------
W12_V1 = [
    ("The screen can be bypassed", "Says a person or another program can bypass the screen, so it is not the only way data arrives."),
    ("The domain layer must repeat the checks", "Says the domain layer must repeat the checks so that bad data cannot get in by any route."),
    ("Screen checks are a convenience", "Says the screen checks are only a convenience that give the user instant feedback."),
]
W12_V2 = [
    ("The screen can be bypassed", "Says the screen can be bypassed by a person or a program, for example by editing the request."),
    ("The domain layer must still check", "Says the domain layer must still check the value."),
    ("The drop-down is a good first control", "Says the drop-down is a good control because it makes a wrong entry impossible on the screen, but that does not replace the check below it."),
]

# ---- Week 13: an unclear case is an open question, not an invented rule -----------------------------------
W13 = [
    ("Records an open question", "Says the analyst records an open question with the options and their consequences and takes it to the product owner."),
    ("Spots the gap", "Says the Booking state machine has no transition for checkIn in that state, so the case does not say what should win."),
    ("Does not invent a rule", "Says the analyst should not guess or invent the rule."),
]

# ---- Week 14: what a test summary report adds to a pass rate ---------------------------------------------
W14 = [
    ("Which cases failed, by severity", "Says a pass rate hides which cases failed, and that failures should be reported by severity, since a few cosmetic failures and one that corrupts bookings are very different."),
    ("Open defects", "Says the report should list the open defects."),
    ("Recommendation and residual risk", "Says the report should end with a recommendation, measured against the exit criteria, that names the remaining risk."),
]

CRITERIA = {
    "week-01-quiz/w01-q10-v1": W01, "week-01-quiz/w01-q10-v2": W01, "week-01-quiz/w01-q10-v3": W01,
    "week-02-quiz/w02-q10-v1": W02_V1, "week-02-quiz/w02-q10-v2": W02_V2, "week-02-quiz/w02-q10-v3": W02_V3,
    "week-03-quiz/w03-q05-v1": W03_V1, "week-03-quiz/w03-q05-v2": W03_V2, "week-03-quiz/w03-q05-v3": W03_V3,
    "week-04-quiz/w04-q05-v1": W04_V1, "week-04-quiz/w04-q05-v2": W04_V2, "week-04-quiz/w04-q05-v3": W04_V3,
    "week-05-quiz/w05-q09-v1": W05, "week-05-quiz/w05-q09-v2": W05, "week-05-quiz/w05-q09-v3": W05,
    "week-06-quiz/w06-q08-v1": W06_V1, "week-06-quiz/w06-q08-v2": W06_V2, "week-06-quiz/w06-q08-v3": W06_V3,
    "week-07-quiz/w07-q10-v1": W07_V1, "week-07-quiz/w07-q10-v2": W07_V2, "week-07-quiz/w07-q10-v3": W07_V3,
    "week-08-quiz/w08-q10-v1": W08_V12, "week-08-quiz/w08-q10-v2": W08_V12, "week-08-quiz/w08-q10-v3": W08_V3,
    "week-10-quiz/w10-q10-v1": W10_V1, "week-10-quiz/w10-q10-v2": W10_V2,
    "week-11-quiz/w11-q10-v1": W11_V1, "week-11-quiz/w11-q10-v2": W11_V2, "week-11-quiz/w11-q10-v3": W11_V3,
    "week-12-quiz/w12-q05-v1": W12_V1, "week-12-quiz/w12-q05-v2": W12_V2,
    "week-13-quiz/w13-q10-v1": W13, "week-13-quiz/w13-q10-v2": W13, "week-13-quiz/w13-q10-v3": W13,
    "week-14-quiz/w14-q10-v1": W14, "week-14-quiz/w14-q10-v2": W14, "week-14-quiz/w14-q10-v3": W14,
}
