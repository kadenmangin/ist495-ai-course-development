# grading/ (private, never deployed)

This folder is **outside `docs/`**, and only `docs/` is published, so nothing here ships with the site.

| Path | What |
|---|---|
| `keys/<week>-<item>.json` | One grading file per lab and assignment, built from the course text by `python3 scripts/site/gradingfiles.py`. Do not edit by hand; edit the rubric in `course/` and rebuild. |
| `samples/` | Fake submissions used to check the grader (strong, weak, off-topic). |
| `reports/` | Output of `scripts/grade_submission.py` (gitignored: it holds student work and provisional scores). |
| `submissions/` | Where to put real submissions to grade (gitignored). |

## Grading file format

```
objective   [ {id, type: number|choice|short, prompt, points, answer+tolerance | accepted[] , choices[]} ]
autograder  labs only: the pytest run (points, command, tests) that scores the objective part
written     [ {id, title, prompt, points, criteria: [ {id, name, points, penalty, full_credit, levels} ]} ]
```

- Assignments are written deliverables, so they have `written` items only. Each item is a Part of the assignment;
  its criteria are the rows of the assignment's own rubric table (full credit is the "Exemplary" text). A
  penalty row (for example Professionalism) deducts up to its cap.
- Labs have an `autograder` block (70 points, run with pytest) plus `written` items for code quality and the
  write-up, copied from each lab's `rubric.md`.
- **No lab or assignment has number, choice or short items today**, so `objective` is empty everywhere. The
  format, its public file and a browser check exist and are tested so such items can be added later.

## Public objective files (client-side checks)

If an item has objective questions, `gradingfiles.py` also writes `docs/assets/grading/<id>.json` with only
the question ids, prompts, points and either a tolerance range (numbers) or SHA-256 hashes (choice and short).
`docs/assets/objective-check.js` checks answers against it in the browser.

**A browser check can be inspected.** Anyone who opens the file or the script can read the tolerance range or
hash guesses until one matches. Use it for practice and self-checking only. It is not secure and must not be
the only record of a graded result.

## AI grading of written work

```bash
export ANTHROPIC_API_KEY=...            # read from the environment only; never put it in a file
python3 scripts/grade_submission.py --grading grading/keys/week-03-assignment-01.json \
    --submission grading/samples/week-03-assignment-01/strong.md
python3 scripts/grade_submission.py --grading grading/keys/week-03-assignment-01.json --submissions-dir grading/submissions/a1/
python3 scripts/grade_submission.py --grading ... --submission student.md --dry-run   # show the prompt, no API call
```

Per criterion the model returns points, a verbatim quote from the submission, a one-sentence reason and a
confidence. The script enforces, in code:

- a score above zero is kept only if its quote is found in the submission; otherwise the score is **withheld**
  and the criterion is flagged *needs human review*;
- low confidence, an invalid or missing result, or an unreadable reply also flag *needs human review*;
- every output says **AI-graded, provisional**, and an incomplete total says why.

It writes `<student>.json`, a Markdown feedback report `<student>.md` and `summary.csv` under
`grading/reports/<grading id>/`. A person must review flagged criteria before any score is used.
For labs the pytest autograder is not run by this tool; pass `--autograder-points` to include it.

**Privacy:** this sends the submission text to the Anthropic API. Check your course and university policy
(for example FERPA) first, and prefer anonymised files named by student ID.
