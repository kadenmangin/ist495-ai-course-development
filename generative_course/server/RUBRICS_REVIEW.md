# Written-question rubrics: review sheet

Generated from `rubric_criteria.py` and the quiz banks. **Nothing here has been approved.** Each rubric is a draft until you run `python3 server/rubrics_tool.py approve ...`. Every rubric totals 10 points; the reference answer is each variant's own model answer.

## week-01-quiz/w01-q10-v1  (draft)

**Question:** Renee Okafor asks: "If we buy one packaged product that replaces ClassSpot, FitBill and the equipment binder, will Pulse be integrated?" In two to four sentences, answer using the two senses of technology integration.

**Reference answer:** Not necessarily. Integration has two senses. One is connecting technologies at their layers: whether booking, billing and equipment share one record at the data layer, call each other through interfaces, or present one front end. The other is fitting the technology to the organization: roles, procedures and training for front-desk associates and instructors. A single product can still leave people and procedures disconnected, and it may still need an interface to the payment gateway, so buying one product does not guarantee integration.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Integration of the technologies | 4 | Explains integration across technology layers: shared data, calling each other through interfaces, or one front end, for example booking, billing and equipment sharing one record. |
| Fit with the organization | 3 | Names the second sense: fitting the technology to the organization, meaning roles, procedures and training for the people who use it. |
| One product is no guarantee | 3 | Concludes that buying one product does not guarantee integration, because either sense can still be missing. |

## week-01-quiz/w01-q10-v2  (draft)

**Question:** A vendor demo shows Pulse's booking, billing and equipment screens all reading from one shared database. Renee wants to cut the training budget to zero because the software is now connected. In two to four sentences, explain whether she should, using the two senses of technology integration.

**Reference answer:** She should not cut it. A shared database is integration of technologies at the data layer, which removes the retyping of member data. The second sense is integrating the technology with the organization, which covers roles, procedures and training. Front-desk associates turn over often and instructors are skeptical, so without training and clear procedures the connected software will not be used well. Technical integration alone is not enough.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Shared database is technical integration | 4 | Identifies the shared database as integration of technologies at the data layer, which removes retyping of member data. |
| Fit with the organization | 3 | Names the second sense: fitting the technology to the organization, meaning roles, procedures and training. |
| Technical integration is not enough | 3 | Concludes the training budget should not be cut, because technical integration alone does not make the software used well. |

## week-02-quiz/w02-q10-v1  (draft)

**Question:** A studio manager asks that PBMS record how many seconds each front-desk associate spends on every check-in and display a ranked list to all managers. In two to four sentences, name the questions you would raise before agreeing, drawing on the ethics checklist.

**Reference answer:** I would first ask what goal the data serves and whether we need per-associate timings or only an average per studio. Then I would ask who can see the ranking and whether that is the smallest group that needs it, how long the logs are kept, and whether associates will be told in writing what the data is used for. I would also check that the ranking does not treat associates unfairly, for example by blaming them for slow busy-hour lines caused by a bad console.

**Full quiz credit at:** 6 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Purpose | 2 | Asks what goal the data serves, or whether it is needed at all or a smaller amount would do. |
| Access | 2 | Asks who can see the data and whether that is the smallest group that needs it. |
| Retention | 2 | Asks how long the data is kept, or how it can be corrected or removed. |
| Transparency | 2 | Asks whether the people affected are told what the data is used for. |
| Fairness | 2 | Asks whether the practice treats people fairly or could be misused beyond its stated purpose. |

## week-02-quiz/w02-q10-v2  (draft)

**Question:** The owner wants PBMS to keep every member's full attendance history indefinitely and send instructors a weekly list of members with the most no-shows by name. In two to four sentences, describe the questions you would raise first, drawing on the ethics checklist.

**Reference answer:** I would ask what purpose the full history and named lists serve, and whether instructors need names or only class-level no-show rates. I would ask who can see the lists, how long attendance data is kept and how a member can correct it, and whether members are told how it is used. I would also ask whether publicly naming people treats members fairly and whether the rule would be easy to explain to the member it affects.

**Full quiz credit at:** 6 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Purpose | 2 | Asks what goal the data serves, or whether it is needed at all or a smaller amount would do. |
| Access | 2 | Asks who can see the data and whether that is the smallest group that needs it. |
| Retention | 2 | Asks how long the data is kept, or how it can be corrected or removed. |
| Transparency | 2 | Asks whether the people affected are told what the data is used for. |
| Fairness | 2 | Asks whether the practice treats people fairly or could be misused beyond its stated purpose. |

## week-02-quiz/w02-q10-v3  (draft)

**Question:** Pulse is considering a photo at check-in so front-desk associates can verify members quickly. In two to four sentences, name the questions you would raise before agreeing, drawing on the ethics checklist.

**Reference answer:** I would ask whether a photo is necessary to meet the stated goal or whether the existing check-in against a booking is enough. I would ask who can see the stored photos, how long they are kept and how a member can have one removed or corrected, and whether members are clearly told what the photo is used for. I would also ask whether the process works equally well for all members and could not be used for anything other than the reason we gave.

**Full quiz credit at:** 6 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Purpose | 2 | Asks what goal the data serves, or whether it is needed at all or a smaller amount would do. |
| Access | 2 | Asks who can see the data and whether that is the smallest group that needs it. |
| Retention | 2 | Asks how long the data is kept, or how it can be corrected or removed. |
| Transparency | 2 | Asks whether the people affected are told what the data is used for. |
| Fairness | 2 | Asks whether the practice treats people fairly or could be misused beyond its stated purpose. |

## week-03-quiz/w03-q05-v1  (draft)

**Question:** Pulse Fitness will take payments through an outside payment gateway that the team has never connected to, and the schedule is tight. In two or three sentences, give a technical feasibility read for this part of the project: name which risk factor applies, state the evidence, and say what the team should do about it.

**Reference answer:** The main risk is familiarity with the technology (and compatibility with the existing setup): the gateway interface is assumed usable but unproven for this team. Moderate risk, reduced by testing the interface early, for example pushing sample transactions through the provider's test environment in the first month, before the schedule depends on it.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Names the risk factor | 4 | Names familiarity with the technology (or compatibility with the existing setup) as the applicable risk factor. |
| States the evidence | 3 | Says the gateway interface is assumed usable but unproven for this team. |
| Recommends early testing | 3 | Recommends testing or prototyping the interface early, for example with sample transactions in the provider's test environment. |

## week-03-quiz/w03-q05-v2  (draft)

**Question:** Pulse Fitness members, bookings and equipment records live in three disconnected tools, and the new system must load data from them. In two or three sentences, give a technical feasibility read for this part of the project: name which risk factor applies, state the evidence you would look for, and say what the team should do about it.

**Reference answer:** The risk factor is compatibility with what already exists. The evidence is the quality of the old records: duplicates, missing fields and inconsistent names across the three tools. Respond by pulling a sample of real records early and checking them, then budget the cleanup in the migration line.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Names the risk factor | 4 | Names compatibility with what already exists (the legacy data) as the risk factor. |
| States the evidence | 3 | Names evidence to look for in the old records: duplicates, missing fields or inconsistent names across the three tools. |
| Recommends sampling early | 3 | Recommends pulling and checking a sample of real records early, and budgeting the cleanup in the migration line. |

## week-03-quiz/w03-q05-v3  (draft)

**Question:** Pulse Fitness is leaning toward a packaged product from a vendor whose software nobody on the team has used before. In two or three sentences, give a technical feasibility read: name which risk factor applies, what evidence you would gather, and what the team should do about it.

**Reference answer:** The risk factor is familiarity with the technology: nobody has used this product, so learning time and hidden defects are likely. Gather evidence from vendor reference customers of similar size, ideally multi-site businesses, and ask what went wrong in their rollouts. Respond with a skills inventory and a plan to train, hire or contract for gaps, and try a demo or test environment before committing.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Names the risk factor | 4 | Names familiarity with the technology, since nobody on the team has used the product. |
| States the evidence to gather | 3 | Proposes evidence from vendor reference customers of similar size or multi-site businesses and what went wrong in their rollouts. |
| Recommends a response | 3 | Recommends contacting references or trying a demo or test environment before committing, with a plan for skills gaps. |

## week-04-quiz/w04-q07-v1  (draft)

**Question:** A draft Pulse Fitness requirement reads: "The check-in screen should be fast and easy to read." In two or three sentences, explain what is wrong with it and how you would rewrite it.

**Reference answer:** The statement packs two requirements into one sentence (speed and legibility) and uses vague words, so neither can be tested. Split it, then give each a measure and a condition, for example: check-in takes 5 seconds or less for 95 percent of members at peak, and roster text is legible at arm's length on the front-desk tablet.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Spots the vagueness | 3 | Says the wording is vague or subjective, so it cannot be tested. |
| Splits the requirement | 3 | Separates the combined requirements into separate statements. |
| Adds a measure | 2 | Gives each rewritten requirement a number or other measurable criterion. |
| Adds a condition | 2 | States the condition under which the measure applies, such as peak load or the situation that triggers it. |

## week-04-quiz/w04-q07-v2  (draft)

**Question:** A draft requirement for the Pulse Fitness booking app says: "The app should handle waitlists and respond quickly." In two or three sentences, explain what is wrong with it and how you would improve it.

**Reference answer:** It combines a function (handle waitlists) and a quality (respond quickly) in one sentence, and both are vague. Split them: when a Confirmed booking is cancelled and the class has Waitlisted bookings, the system moves the first Waitlisted booking to Confirmed and notifies the member; class search results appear within 2 seconds for 95 percent of searches during peak hours.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Spots the vagueness | 3 | Says the wording is vague or subjective, so it cannot be tested. |
| Splits the requirement | 3 | Separates the combined requirements into separate statements. |
| Adds a measure | 2 | Gives each rewritten requirement a number or other measurable criterion. |
| Adds a condition | 2 | States the condition under which the measure applies, such as peak load or the situation that triggers it. |

## week-04-quiz/w04-q07-v3  (draft)

**Question:** A draft Pulse Fitness requirement says: "Members should find the system secure and reliable." In two or three sentences, explain the problem and how you would rewrite it.

**Reference answer:** It bundles two qualities (security and reliability) and names them with feelings rather than measures, so no test could show it is met. Write separate statements, each with a measure and a condition, for example: card numbers are encrypted in storage and in transit, and booking is available 99.9 percent of studio opening hours.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Spots the vagueness | 3 | Says the wording is vague or subjective, so it cannot be tested. |
| Splits the requirement | 3 | Separates the combined requirements into separate statements. |
| Adds a measure | 2 | Gives each rewritten requirement a number or other measurable criterion. |
| Adds a condition | 2 | States the condition under which the measure applies, such as peak load or the situation that triggers it. |

## week-05-quiz/w05-q03-v1  (draft)

**Question:** While reviewing the Pulse Fitness traceability matrix, you find that the use case Redeem Loyalty Points has no requirement behind it, and the case packet lists a loyalty program as out of scope. In two or three sentences, name what this pattern is and say what the analyst should do.

**Reference answer:** This is an orphan: a use case with no requirement behind it. Because loyalty is out of scope it is gold plating (unapproved extra scope), so the analyst drops it from the model and logs the idea as a future enhancement with the name of whoever asked. If it had been a real need, the fix would be to add the missing requirement instead.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Names the pattern | 3 | Names it an orphan: a use case with no requirement behind it (an empty column in the matrix). |
| Explains gold plating | 3 | Explains it may be gold plating, meaning unapproved extra scope nobody asked for. |
| Resolution if not needed | 2 | Says to drop it or log it as a future enhancement, ideally with who asked for it. |
| Resolution if it is needed | 2 | Says that if it is a real need, a missing requirement should be added with its source. |

## week-05-quiz/w05-q03-v2  (draft)

**Question:** A teammate's draft model for Pulse Fitness includes the use case Send Birthday Coupon. No row in the requirements table mentions coupons or birthdays, and nobody can name who asked for it. In two or three sentences, name the pattern and explain how you would resolve it.

**Reference answer:** A use case with no requirement behind it is an orphan, shown as an empty column in the matrix. It is either gold plating, extra scope nobody approved, or a sign that a real requirement is missing, so ask the sponsor and stakeholders who wanted it. If nobody did, drop it or log it as a future enhancement; if someone did, add a requirement with its source.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Names the pattern | 3 | Names it an orphan: a use case with no requirement behind it (an empty column in the matrix). |
| Explains gold plating | 3 | Explains it may be gold plating, meaning unapproved extra scope nobody asked for. |
| Resolution if not needed | 2 | Says to drop it or log it as a future enhancement, ideally with who asked for it. |
| Resolution if it is needed | 2 | Says that if it is a real need, a missing requirement should be added with its source. |

## week-05-quiz/w05-q03-v3  (draft)

**Question:** In a student's Assignment 3 matrix, the use case Share Workout Playlists has an empty column, while every requirement row has at least one mark. In two or three sentences, say what the empty column means and what the student should do about it.

**Reference answer:** The empty column is an orphan: the use case answers to no requirement. Check whether it is unapproved extra scope, which is gold plating and should be dropped or logged as a future enhancement, or whether a real requirement was never written down, in which case add it with its source. Keeping it unexamined would let unapproved scope into the model.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Names the pattern | 3 | Names it an orphan: a use case with no requirement behind it (an empty column in the matrix). |
| Explains gold plating | 3 | Explains it may be gold plating, meaning unapproved extra scope nobody asked for. |
| Resolution if not needed | 2 | Says to drop it or log it as a future enhancement, ideally with who asked for it. |
| Resolution if it is needed | 2 | Says that if it is a real need, a missing requirement should be added with its source. |

## week-06-quiz/w06-q10-v1  (draft)

**Question:** A teammate gives Booking an attribute sessionId : String and also keeps the association line from Booking to ClassSession (1 beside ClassSession, 0..* beside Booking). In two or three sentences, say what is wrong and what you would change.

**Reference answer:** The association line already says that each booking is linked to one class session, so sessionId duplicates the relationship and can drift out of step with it. A key like this is database thinking that belongs in an ERD or the design stage, not in the analysis class diagram. Remove the attribute and keep the line.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Association already shows the link | 3 | Says the association line already shows the relationship between the two classes. |
| Foreign keys are database design | 3 | Identifies the id attribute as a foreign key, which belongs to database design (an ERD) and not the analysis class model. |
| The attribute duplicates the line | 2 | Says the attribute is redundant and could drift out of step with the association. |
| Fix | 2 | Says to remove the attribute and keep the association. |

## week-06-quiz/w06-q10-v2  (draft)

**Question:** A PersonalTrainingSession class in a student's diagram lists memberId : String and trainerId : String as attributes, and is also joined to Member and PersonalTrainer by associations. Explain the problem and the fix in two or three sentences.

**Reference answer:** The two associations already show which member and trainer a session belongs to, so the memberId and trainerId attributes say the same thing a second time. Those identifiers are foreign keys, which belong to the database design in an ERD, not to the analysis class model. Delete both attributes and keep the associations.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Association already shows the link | 3 | Says the association line already shows the relationship between the two classes. |
| Foreign keys are database design | 3 | Identifies the id attribute as a foreign key, which belongs to database design (an ERD) and not the analysis class model. |
| The attribute duplicates the line | 2 | Says the attribute is redundant and could drift out of step with the association. |
| Fix | 2 | Says to remove the attribute and keep the association. |

## week-06-quiz/w06-q10-v3  (draft)

**Question:** A developer asks why the Pulse class diagram has no session_id column in Booking, since the database will need one. In two or three sentences, explain why the analysis diagram leaves it out.

**Reference answer:** The association between Booking and ClassSession, with its multiplicity, already says each booking is linked to one session, so a key attribute would only repeat it and could contradict it. Foreign keys are a database design detail: when the class model becomes an ERD, the one-to-many association is implemented as a session_id foreign key on the Booking table.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Association already says it | 3 | Says the association with its multiplicity already shows each booking is linked to one class session. |
| Foreign keys are database design | 3 | Says foreign keys are a database design detail and not part of the analysis diagram. |
| A key would be redundant | 2 | Says a key attribute would only repeat the association and could contradict it. |
| It is mapped later | 2 | Says that when the class model becomes an ERD the association becomes a foreign key on the Booking table. |

## week-07-quiz/w07-q09-v1  (draft)

**Question:** In the Pulse Fitness Membership machine, the Frozen state lists defer / changeTier. A frozen member asks to move up to Elite, and two weeks later unfreezes. In two or three sentences, explain what the machine does with the request in the meantime and when it is finally handled.

**Reference answer:** Frozen does not handle changeTier, so the request is not applied and not thrown away. It waits in the event pool. When unfreeze moves the membership to Active, a state that does not defer it and can handle it, the request is handled as if it had just arrived, including a check of its guard.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Held in the event pool | 3 | Says the request is neither applied nor discarded: it waits in the event pool. |
| Handled after unfreezing | 3 | Says that when unfreeze moves the membership to Active, a state that can handle the request, it is dealt with. |
| Handled as if just arrived | 2 | Says the held request is handled as if it had just arrived, including a check of its guard. |
| No transition in Frozen | 2 | Says Frozen has no transition for changeTier, so the request does not trigger anything while frozen. |

## week-07-quiz/w07-q09-v2  (draft)

**Question:** The PastDue state of the Membership machine also defers changeTier. A member whose renewal failed asks for Premium while still past due, and a week later paymentCleared arrives. In two or three sentences, describe where the tier request waits and what happens to it when the payment clears.

**Reference answer:** PastDue lists changeTier as deferred, so the request is neither applied nor discarded; it waits in the event pool. When paymentCleared moves the member to Active, which can handle changeTier, the held request is handled as if it had just arrived and its guard is checked.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Held in the event pool | 3 | Says the request is neither applied nor discarded: it waits in the event pool while the member is past due. |
| Handled when payment clears | 3 | Says that when paymentCleared moves the member to Active, which can handle changeTier, the request is dealt with. |
| Handled as if just arrived | 2 | Says the held request is handled as if it had just arrived, including a check of its guard. |
| No transition in PastDue | 2 | Says PastDue has no transition for changeTier, so it does not trigger anything while past due. |

## week-07-quiz/w07-q09-v3  (draft)

**Question:** Frozen defers changeTier. A frozen member asks for Elite, and then cancels the membership before unfreezing, so it reaches Cancelled, a final state. In two or three sentences, say what happens to the request and why.

**Reference answer:** The request waits in the event pool while the membership is Frozen. Cancelled is a final state with no outgoing transitions, so nothing can ever handle the held request, and it is discarded when the object reaches that ending.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Waits in the event pool | 4 | Says the request is held in the event pool while the membership is Frozen. |
| Cancelled is a final state | 3 | Says Cancelled is a final state with no outgoing transitions, so nothing can ever handle the request. |
| The held request is discarded | 3 | Says the held request is discarded when the object reaches its ending. |

## week-08-quiz/w08-q10-v1  (draft)

**Question:** Pulse Fitness is considering a hybrid: buy a booking and membership platform and build equipment tracking. In two or three sentences, explain what the seam is and why it creates ongoing work for Pulse.

**Reference answer:** The seam is the set of interfaces and glue code where the bought platform meets the equipment module Pulse builds. Pulse owns and maintains it, and because the vendor changes the platform on its own schedule, each change can force Pulse to adjust and retest the glue.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Defines the seam | 3 | Defines the seam as the interfaces and glue code where the bought platform meets the module Pulse builds. |
| Pulse owns it | 3 | Says Pulse owns and maintains the seam. |
| The vendor changes the platform | 2 | Says the vendor changes the platform on its own schedule. |
| Adjust and retest | 2 | Says each vendor change can force Pulse to adjust and retest the glue, which is ongoing work. |

## week-08-quiz/w08-q10-v2  (draft)

**Question:** Under the hybrid, Pulse's built reporting module reads the booking export of the bought platform. The vendor announces a new format for that export. In two or three sentences, say who has to respond, and what this shows about the hybrid strategy.

**Reference answer:** Pulse has to respond, because it built and owns the reporting module on its side of the seam. The vendor sets the timing of the change, so Pulse must update and retest the integration. A hybrid is not free: the seam brings ongoing upkeep that depends on the vendor's schedule.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Pulse has to respond | 3 | Says Pulse has to respond, because it built and owns the reporting module on its side of the seam. |
| Names the seam | 3 | Names the seam or interface between the bought platform and the built module as the source of the work. |
| Vendor sets the timing | 2 | Says the vendor decides when the change happens, outside Pulse's control. |
| Update and retest; hybrid is not free | 2 | Says Pulse must update and retest, and that a hybrid brings ongoing upkeep. |

## week-08-quiz/w08-q10-v3  (draft)

**Question:** A colleague says that buying the booking platform and building only equipment tracking is cheaper and simpler because the two parts never have to talk. The equipment module actually needs the platform's studio and staff directory. In two or three sentences, say what the colleague has missed and what Pulse should plan for.

**Reference answer:** The colleague missed the seam: the equipment module depends on the platform's interfaces, so the parts do have to talk. Pulse must design, build and maintain that integration, check with vendors in the demonstration that the directory interface exists, and expect to adapt when the vendor changes it.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Identifies the missed seam | 3 | Says the colleague missed the seam: the equipment module depends on the platform's interfaces, so the parts do have to talk. |
| Design, build and maintain | 3 | Says Pulse must design, build and maintain the integration. |
| Check the vendor offers it | 2 | Says to check with vendors, for example in the demonstration, that the needed directory interface exists. |
| Expect to adapt | 2 | Says Pulse should expect to adapt and retest when the vendor changes the interface. |

## week-10-quiz/w10-q10-v1  (draft)

**Question:** While writing the specification for Booking.checkIn, a team finds that the use case says the class must not have started, but the Booking state machine allows check-in until the class ends. In two or three sentences, say what the specification should do and why.

**Reference answer:** The specification should follow the canonical state machine, allowing check-in until the class ends. It should log the conflict as a change request to the use case and a question for the front-desk stakeholders, instead of quietly picking the reading it prefers.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Follows the canonical state machine | 3 | Says the specification should follow the state machine and allow check-in until the class ends. |
| Logs a change request or question | 3 | Says to log a change request to the use case and a question for the stakeholders. |
| Names the conflict | 2 | Names the inconsistency between the use case and the state machine. |
| Does not quietly pick a side | 2 | Says the use case should be updated or revisited instead of silently choosing the preferred reading. |

## week-10-quiz/w10-q10-v2  (draft)

**Question:** The use case for cancelling checks the class start time for every cancel, but the Booking state machine applies that guard only to Confirmed bookings. In two or three sentences, say what the cancel specification should do and why.

**Reference answer:** The specification should follow the state machine, so a Waitlisted booking may be cancelled after the class starts. That is harmless because it holds no seat. The difference from the use case is logged for the sponsor.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Follows the state machine | 3 | Says the specification should follow the state machine. |
| Waitlisted bookings may be cancelled | 3 | Says a Waitlisted booking may be cancelled after the class starts. |
| It holds no seat | 2 | Says that is harmless because a Waitlisted booking holds no seat. |
| Logs the difference | 2 | Says the difference from the use case is logged for the sponsor. |

## week-10-quiz/w10-q10-v3  (draft)

**Question:** A draft specification lists a message notifyConfirmed() in its message-passing part, but that message does not appear on the sequence diagram. In two or three sentences, say what the team should do and why.

**Reference answer:** Either the specification is wrong or the sequence diagram is missing a message. The team should decide which, correct that model so the two agree, and note the finding. A specification should never contain content that cannot be found in a model.

**Full quiz credit at:** 7.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Notices the missing message | 3 | Notices that the message is not on the sequence diagram. |
| Either model may be wrong | 3 | Says either the specification is wrong or the sequence diagram is missing a message. |
| Corrects one so they agree | 2 | Says the team should decide which and correct that model so the two agree. |
| Notes the finding | 2 | Says the finding should be noted or logged. |

## week-11-quiz/w11-q10-v1  (draft)

**Question:** Cancelling a Pulse booking and promoting the next waitlisted member are two UPDATE statements, each in its own data access method. In two or three sentences, say who should own the transaction boundary and what it protects against.

**Reference answer:** The service that knows the use case should own the boundary and wrap both updates in one transaction. If the server stops between them, the rollback undoes the first change, so no seat is left empty with a waiting member unaware.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| The service owns the boundary | 4 | Says the service that knows the use case should own the transaction boundary. |
| Both updates in one transaction | 3 | Says both updates belong in one transaction. |
| Protects against a failure between them | 3 | Says that if the server stops between them, the rollback undoes the first change. |

## week-11-quiz/w11-q10-v2  (draft)

**Question:** Booking the last seat in a Pulse class means counting the confirmed bookings and then inserting a new booking. In two or three sentences, say where the transaction boundary belongs and what goes wrong without it.

**Reference answer:** The service that runs the booking use case should put the count and the insert in one transaction. Without it, two members can both read one seat left and both be confirmed, overfilling the class.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| The service owns the boundary | 4 | Says the service that runs the booking use case owns the transaction boundary. |
| Count and insert together | 3 | Says the count and the insert belong in one transaction. |
| Two members take the last seat | 3 | Says that without it two members can both see one seat left and both be confirmed, overfilling the class. |

## week-11-quiz/w11-q10-v3  (draft)

**Question:** Under the class-table mapping, adding a new Pulse instructor means inserting a row into staff_members and a row into instructors. In two or three sentences, say how the two inserts should be handled and what a failure of the second must not leave behind.

**Reference answer:** Both inserts should run inside one transaction that commits only if both succeed. If the second insert fails, the first is rolled back, so there is no staff_members row with no matching instructor details.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Both inserts together | 4 | Says both inserts run inside one transaction that commits only if both succeed. |
| Roll back on failure | 3 | Says that if the second insert fails the first is rolled back. |
| No orphaned row | 3 | Says there must be no staff_members row left without its instructor details, and that one service method handles both. |

## week-12-quiz/w12-q10-v1  (draft)

**Question:** A teammate's Book a class wireframe shows only the default browsing state, where every card has a live Book button. In two or three sentences, say which state is missing and how the card should change, and why.

**Reference answer:** The full-class state is missing, and it comes from the Join Waitlist extension in the use case. On a full class the card should show Join waitlist instead of Book, so the member cannot tap an action that will fail.

**Full quiz credit at:** 6.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Ties the state to the use case | 4 | Says the missing state comes from an alternate flow or extension in the use case (Join Waitlist). |
| Names the full-class state | 3 | Names the full-class state as the one that is missing. |
| Replaces Book with Join waitlist | 3 | Says the card should show Join waitlist instead of Book, so the member cannot tap an action that will fail. |

## week-12-quiz/w12-q10-v2  (draft)

**Question:** A teammate's front-desk console wireframe shows only the roster with a Confirmed member and a live Check in button. In two or three sentences, say what state is missing for a member with no booking today and how the row action should change.

**Reference answer:** The no-booking-today state from alternate flow 2a is missing. The row should offer a walk-in booking instead of a Check in button that is certain to fail.

**Full quiz credit at:** 6.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Ties the state to the use case | 4 | Says the missing state comes from alternate flow 2a of the use case. |
| Names the no-booking state | 3 | Names the no-booking-today state as the one that is missing. |
| Offers a walk-in booking | 3 | Says the row should offer a walk-in booking instead of a Check in button that is certain to fail. |

## week-12-quiz/w12-q10-v3  (draft)

**Question:** A teammate's Book a class wireframe shows no drawing for a Basic member looking at a class limited to Premium plans. In two or three sentences, say what the card should show instead of a live Book button and why.

**Reference answer:** The not-allowed-on-this-plan state is missing. The card should replace Book with a plain reason such as Premium plans only, so the member never taps something that will fail and no booking is created.

**Full quiz credit at:** 6.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Ties the state to the use case | 4 | Says the missing state comes from an alternate flow or extension in the use case. |
| Names the plan-restricted state | 3 | Names the not-allowed-on-this-plan state as the one that is missing. |
| Replaces Book with a plain reason | 3 | Says the card should replace Book with a plain reason such as Premium plans only, so no failing action is offered. |

## week-13-quiz/w13-q10-v1  (draft)

**Question:** Pulse runs two application instances behind a managed, redundant load balancer, but only one database server. A manager calls the design highly available. In two or three sentences, say whether you agree and why.

**Reference answer:** I disagree. The single database server is a single point of failure: if it goes down, booking stops even though both application instances are healthy. Replicating one tier does not help unless every tier in the chain is replicated, for example with a standby database.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Names the single database server | 4 | Disagrees and names the single database server (the data tier) as the weakness. |
| Single point of failure | 3 | Says that if it goes down booking stops even though the application instances are healthy. |
| Replicate every tier | 3 | Says replicating one tier does not help unless every tier is replicated, for example with a standby database. |

## week-13-quiz/w13-q10-v2  (draft)

**Question:** Pulse runs two application instances and a standby database, but only one load balancer in front of the instances. In two or three sentences, explain what weakness a reviewer should flag and how to address it.

**Reference answer:** The single load balancer is a single point of failure: if it fails, nobody can reach either application instance, so the pair is wasted. Use a redundant or managed balancing service, or record the risk with the hosting partner.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Names the single load balancer | 4 | Names the single load balancer in front of the instances as the weakness. |
| Single point of failure | 3 | Says that if it fails nobody can reach either application instance. |
| Make it redundant | 3 | Recommends a redundant or managed balancing service, or recording the risk with the hosting partner. |

## week-13-quiz/w13-q10-v3  (draft)

**Question:** A manager says that because PBMS is hosted by a cloud provider it will always be available, even though it runs on one virtual machine. In two or three sentences, respond.

**Reference answer:** A cloud provider offers building blocks, not the quality. One virtual machine is still a single point of failure, so if it fails the service stops. Pulse has to choose to run a second instance or a standby, and show it in the diagram and the log.

**Full quiz credit at:** 10 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Names the single virtual machine | 4 | Says one virtual machine is still a single point of failure. |
| Provider gives building blocks | 3 | Says a cloud provider offers building blocks and not availability by itself, so the service stops if the machine fails. |
| Run a second instance or standby | 3 | Says Pulse must choose to run a second instance or a standby, and show it in the diagram or log. |

## week-14-quiz/w14-q05-v1  (draft)

**Question:** After the first cycle, a Pulse project manager says 'all 120 tests passed, so the booking service has no bugs'. In two or three sentences, explain why that conclusion is not supported and what testing is actually for.

**Reference answer:** A finite set of tests cannot prove that a system with a huge number of possible inputs is flawless; a passing run only shows that the chosen cases did not find a difference. Testing exists to expose gaps between how the system behaves and how it should behave, so testers should look for the cases that break it.

**Full quiz credit at:** 6.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Tests are finite | 4 | Says a finite set of tests cannot cover every possible input. |
| A pass only shows the chosen cases | 3 | Says a passing run only shows that the chosen cases found no difference or defect. |
| Testing exposes gaps | 3 | Says testing exists to expose gaps between actual and expected behavior, by looking for the cases that break the system. |

## week-14-quiz/w14-q05-v2  (draft)

**Question:** A Pulse sponsor asks the analyst to guarantee that the system has no defects once the test plan is complete. In two or three sentences, explain why the analyst cannot give that guarantee and how testers should think instead.

**Reference answer:** No finite set of tests can cover the near-infinite space of inputs, so a complete plan still only shows that the chosen cases found no difference. Testers should hunt for the case that breaks the system and expose gaps between actual and expected behavior.

**Full quiz credit at:** 6.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Tests are finite | 4 | Says a finite set of tests cannot cover every possible input. |
| A pass only shows the chosen cases | 3 | Says a passing run only shows that the chosen cases found no difference or defect. |
| Testing exposes gaps | 3 | Says testing exists to expose gaps between actual and expected behavior, by looking for the cases that break the system. |

## week-14-quiz/w14-q05-v3  (draft)

**Question:** A teammate writes a Pulse test suite that contains only valid inputs and legal state changes, and it passes 100 percent. In two or three sentences, say what the pass rate does and does not show, and what kind of cases the suite is missing.

**Reference answer:** A 100 percent pass rate only shows that these chosen cases found no difference; it does not show the system is correct. The suite is missing negative cases, such as invalid inputs and illegal state changes, which are the cases most likely to expose gaps.

**Full quiz credit at:** 6.5 of 10 rubric points

| Criterion | Pts | Full credit looks like |
|---|---:|---|
| Negative cases are missing | 4 | Says the suite is missing negative cases, such as invalid inputs and illegal state changes. |
| A pass only shows the chosen cases | 3 | Says a 100 percent pass rate only shows that these chosen cases found no difference, not that the system is correct. |
| Testing exposes gaps | 3 | Says the missing cases are the ones most likely to expose gaps between actual and expected behavior. |
