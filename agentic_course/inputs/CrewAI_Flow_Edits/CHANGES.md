# Edited copy of the CrewAI flow (original download untouched)

Files here: flow.json (edited copy), RULES_DIGEST.md (the rules text that was added to the prompts).

## What changed, step by step
1. build_course_plan: told to read the UNPACKED text under lecture_text/ (never zips), to read course_config.json, videos.yaml and
   lecture_text/00_source_index.md, to read only each lecture's fact sheet text and figures_list.txt (scripts only if the fact sheet is
   missing), and to write each lecture's digest before moving on. It is told not to open the big spec file.
2. generate_week1 (all six tasks): the house rules are embedded in each task: global rules and Pulse Fitness canon, the exact lecture page
   format, the script/scene-notes format (matched to the existing videos), the quiz JSON format, the lab and assignment format.
   The quiz task now writes JSON (the format the existing site builder reads) instead of YAML.
3. generate_remaining_weeks: same rules in all four tasks; the writer reads one lecture's scripts at a time from lecture_text/WeekNNX/
   (new input source_folder added); assessments are JSON banks.
4. write_exams_and_course_pages: exam JSON format (midterm about 40 items, final about 60, 100 points each), grade weights, letter
   scale, late and AI policies.
5. build_and_check_site: note that it only builds an HTML PREVIEW; the official site is built later by the course's own builder.

## How to apply
Paste the changed prompts into the matching steps in the CrewAI platform, or import this flow.json as a replacement. Compare with
the original first. The edits only add text and one input (source_folder); no tools, models or step order changed.

## Not tested
These edits were made by reading the flow file. They have not been run on the platform. The first run (Week 1 and the cost estimate) is
the test.

## Known limits
- Lectures 2B, 9B and 15B have no pack; the flow will mark them "pack missing".
- The flow cannot make the diagrams (SVG) or interactive widgets; those stay "needs Kaden review".
- Packs 3A to 6B are the older, smaller format (fewer figures, same six scripts and fact sheets).
- A single agent reading many lectures in one task may hit its context limit; the prompts tell it to work one lecture at a time.
