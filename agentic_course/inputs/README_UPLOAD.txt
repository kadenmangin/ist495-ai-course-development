IST 420 course regeneration: upload folder for the CrewAI flow
===============================================================

1. IST420_Course_Spec_for_CrewAI.md   The full course specification (facts, page layouts, authoring rules, quizzes, exams,
                                       grading, troubleshooting, videos, checks, golden examples). Read this first.
2. videos.yaml                         Lecture video list: part order, titles, lengths, and original file names. 26 lectures
                                       recorded; 2A, 2B, 9B and 15B are pending.
3. lecture_packs/                      27 lecture packs (zip), named WeekNNX_Generator_Packs.zip. Packs 1A to 15A except 2B, 9B and 15B.
                                       Weeks 1B, 2A, 7A to 15A hold the full set (54 files: 6 scripts, 42 figures at 1920x1080 and
                                       6 one-page fact sheets). Packs 3A to 6B are from the earlier, smaller format and hold
                                       fewer files (23 to 53). 1A is the full format too.
   STILL MISSING: 2B, 9B and 15B (no pack found).
4. reference_docs/                     Course_Agent_Architecture.docx (the agent design the supervisor asked for) and the CrewAI
                                       starter guide for lecture-pack agents.
5. sad-crew_reference/                 Code from the local guarded CrewAI crew and swarm (reference only): author and reviewer
                                       agents, write guards, allowlisted checks, parallel runner. No keys, no run logs.

Not included on purpose: answer keys, lab solutions, the instructor's reference decks and notes, grading files, .env files and
any API keys, admin documents (Gantt, faculty agreement, scope), and the weekly activity logs.
Copies only: the originals were not moved or changed.

NEW (for the flow): 
6. lecture_text/                       The 27 packs UNPACKED to plain text, one folder per lecture (WeekNNX): six part scripts,
                                       figures_list.txt, Pulse_Fitness_Fact_Sheet_LectureNNX.txt and .pdf (six fact sheets). Start with
                                       lecture_text/00_source_index.md. The flow reads these, not the zips.
7. course_config.json                  The course configuration: weeks, lectures, quizzes, assignments, labs, exams, grade weights,
                                       objectives (from the course plan).
