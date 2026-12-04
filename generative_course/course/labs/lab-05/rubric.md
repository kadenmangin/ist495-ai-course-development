# Lab 05 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 18). The 18 tests, grouped:

| Group | Tests | Focus |
|---|---:|---|
| member CRUD | 6 | create/get; empty-field and duplicate-email rejection |
| member update/delete | 4 | email update + missing/duplicate rejection; delete blocked while bookings exist; delete-missing rejection |
| booking create/list | 4 | create + ordered list; unknown member rejected; invalid status rejected; empty list for a booking-free member |
| booking status update | 3 | successful update; missing booking rejected; invalid status rejected |
| aggregate query | 1 | `count_bookings_by_status` over a mixed set |
| delete-without-bookings | 1 | a member with no bookings can be deleted |

Partial credit is automatic (per-test). `connect`/`init_schema`/`create_member`/`get_member` alone unlock roughly a third of the points.

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| `delete_member` and `create_booking` reuse `get_member`/`list_bookings_for_member` rather than re-querying with raw SQL inline | 5 |
| Readable names, parameterized SQL (no string-formatted queries — SQL-injection risk) | 5 |
| Every write path (`create_*`, `update_*`, `delete_*`) commits before returning | 5 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Explains why `delete_member` refuses a member with bookings rather than cascading | 6 |
| Ties the refusal to a specific, real Pulse consequence (billing history, no-show tracking, audit trail) | 6 |
| AI-use note present if AI was used; clarity | 3 |

## Common deductions
- Building SQL with an f-string instead of a parameterized query (`?` placeholders) → automatic **−5 code quality**, regardless of whether tests pass; this is a real SQL-injection anti-pattern, not just a style nit.
- Forgetting `conn.commit()` after a write — tests may still pass against the same in-memory connection object but the practice is wrong; deduct if noticed in review.
- `list_bookings_for_member` not ordered by `id` → autograder test fails (already counted).

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-05/tests -v` runs the reference solution (18/18).
