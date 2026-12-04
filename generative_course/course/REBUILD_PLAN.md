# IST 420 rebuild: plan, status and resume guide

Single source of truth for the course shape: `course/plan.json` (15 weeks x lectures A/B, 29 narrated lectures + the Week 9 exam-info page, 13 quizzes, 7 labs, 6 assignments). Authoring contract: `course/AUTHORING.md`. Reference material (local only, gitignored): `reference/`.

## Status (update as work lands)

| Piece | State |
|---|---|
| Build tooling (plan, lecture renderer, hub, syllabus sync, script tools, bank validator, originality check, widget smoke test, svgkit) | done |
| Randomized quiz engine v2 (seeded variants, shuffle, grading, results JSON) | done, verified in browser and Node |
| Labs and assignments re-timed to the new weeks | done (text); DWT chapter numbers and the canon items below are logged for the instructor, not changed |
| All narrated lectures (page, script, diagrams, widget) | done, all checkers pass |
| Quiz banks Weeks 1 to 8 and 10 to 14, midterm, final | done, all validators pass |
| Syllabus counts, hub, week overviews | generated from plan.json |
| README.md and SETUP.md rewrite | done |
| Final verification (tests, build, link check, widget smoke, browser checks at desktop, dark and 375px) | done |

## How to resume

```bash
source course/.venv/bin/activate
python3 scripts/site/lecture_check.py      # which lectures pass the page contract
python3 scripts/site/script_tools.py       # which scripts pass; writes scenes.json etc.
python3 scripts/site/bank.py               # which banks exist and pass
python3 scripts/site/agent_brief.py 9a     # self-contained work brief for any lecture id
python3 scripts/site/agent_brief.py bank 5 # brief for a week's quiz bank (after both lectures exist)
python3 scripts/site/agent_brief.py exam midterm   # (and final) after the lectures exist
```

Run at most four authoring agents at once (a session usage limit cut off eight earlier). Brief each with "run agent_brief.py <id> and follow it" plus the lecture-specific notes in `plan.json` `scope`. Agents must not edit shared files.

## Remaining order of work

1. Finish 7A, 7B, 8A, 8B; then lectures 9A, 10A/B, 11A/B, 12A/B, 13A/B, 14A/B, 15A/B (9B is generated).
2. Quiz banks for Weeks 5 to 8 and 10 to 14, then `midterm` and `final` banks.
3. Cleanup pass: reconcile DWT chapter numbers (plan vs `assignment-0N.md`); CASE packet says the build/buy decision is Week 9 (it is Week 8); the Assignment 3 key makes Personal Trainer a specialization of Instructor while the Assignment 4 key makes both subclasses of StaffMember; wearable sync is not in the case packet (lectures label it hypothetical); Lab 01 orphan rule vs included use cases; Week 1 quiz has no item on the three views; Week 4 numeric item uses the lecture's 8 months about 32 weeks simplification.
4. `python3 scripts/site/sync_course.py`, `python3 scripts/site/build_pages.py`, `python3 scripts/site/build_quizzes.py`, `python3 scripts/site/check_links.py`, then `python3 -m pytest tests -q`, `GRADE_SOLUTION=1 pytest course/labs -q`, `node scripts/dev/widget_smoke.js`.
5. Browser checks (screenshots): a deck-based lecture with an interactive visual, a gap-filled lecture, a week overview, a shuffled quiz; dark mode and phone width on one page; grep `docs/` for external http(s) loads (the copied syllabus-walkthrough player contains an optional ElevenLabs call that only runs if a user pastes a key).
6. Rewrite README.md and SETUP.md; keep `inbox/config.json` on `draft_only`; remove or keep `course/legacy/` (the old single-week video command still reads it).

## Corrections from the instructor's notes (applied in lectures)

Trough (not Through); client-based vs client-server (two-tier, three-tier, n-tier; three-tier and n-tier are mainstream); MongoDB is a document store with JSON-like documents; time-series databases; Scrum is a lightweight framework with Product Owner, Scrum Master, developers and self-managing teams; Hawthorne effect; conversion plan; realistic hardware specs; connascence per DWT with "verify against DWT" notes; include = mandatory, extend = optional or conditional; deferred events are held in a pool; UML dated to the 1990s, not the 1980s; RAD taught as a pacing choice, not "data-centric"; DAD and SAFe described as agile scaling frameworks. Further fixes found while writing are listed in each agent's report in the git history of the lecture files.

## Canon inconsistencies found by the lecture authors (reconcile in the cleanup pass)

- Assignment 3 UC-06 (check-in) says the class has not yet started; the canonical Booking machine and Lab 03 allow check-in on class day, before class end. Its alternate flow 2b blocks frozen or cancelled memberships; the state machine has no membership guard.
- Waitlist "next in line" is undefined; the class model has no priority data for the Elite tier.
- `status` is a free string in the class model while the state machine names seven states.
- FR-10 (cross-studio utilization report) has no owning class; Assignment 4 C2 mentions a ReportingService that is not one of the 11 classes.
- Assignment 3 key makes Personal Trainer a specialization of Instructor; Assignment 4 key makes both siblings under StaffMember.
- Equipment to MaintenanceRecord: Assignment 4 key says association; the legacy midterm key said association or composition.
- Requirement IDs: Week 4B uses NFR-01 and NFR-04 for the same check-in target in different places; Week 5A uses NFR-01 (matches the Assignment 2 key).
- Use-case numbering differs across files (UC-01 vs UC-04); lectures mark numbering as illustrative.
- DWT chapter numbers disagree between plan.json and assignment texts for Weeks 3, 4, 5 and 6.
- Assignment 6 timing: plan.json has it assigned in Week 13; the legacy Week 11 and 12 notes say Week 12 (and Assignment 5 due start of Week 13; plan.json says Week 14). Lectures name only Lab 06 as assigned in Week 12 and point to the week overview for dates.
- Legacy week-13 notes number Book a Class as UC-04, give a 5-second check-in target and put construction in Week 13; Assignment 4 uses UC-01, Week 13B requirement N1 says 2 seconds at 95 percent, and plan.json puts construction in Week 14.
- 12A adds interface evaluation as a fifth design-process step from DWT; verify against DWT.
- 15A adds the four maintenance types (corrective, adaptive, perfective, preventive), which are not in the deck. 15A's pilot at Riverside comes from the Assignment 6 key and is labeled an assumption.
- The 14A Hofstede note (original survey drawn from one multinational's employees) is from the author's own knowledge; verify.
