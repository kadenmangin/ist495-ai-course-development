ONE edit only to the Ist420CourseRegeneration flow. Change nothing else: no models, no Dropbox actions, no step names, no step order, no connections, no state fields, no placeholders, no other step.

Step: "build_course_plan" (the Curriculum Architect agent).

REPLACE the ENTIRE input (task instructions) of this step with the text between the lines START and END below. Delete the old input completely, including the old file list, the "SOURCE LAYOUT FOR THIS RUN" block and the "PLAN STEP FIX" paragraph. The new text is the whole input. Copy it word for word. Keep ${state.dropbox_source_folder} exactly as written (it is a placeholder).

START
Build the IST 420 course plan from exactly five small files in the Dropbox folder ${state.dropbox_source_folder}. Do NOT list the folder or any subfolder. Read these five files by their exact paths, in this order, and nothing else:
1. ${state.dropbox_source_folder}/course_config.json
2. ${state.dropbox_source_folder}/videos.yaml
3. ${state.dropbox_source_folder}/plan_digest/plan-part-1.md (Weeks 1 to 5)
4. ${state.dropbox_source_folder}/plan_digest/plan-part-2.md (Weeks 6 to 10)
5. ${state.dropbox_source_folder}/plan_digest/plan-part-3.md (Weeks 11 to 15)
Never read zip files, the lecture_text folder, or any other file. Never move, rename, edit or delete anything. If a read is rejected and the error says how to fix it, make it again with that fixed, at most twice; otherwise don't repeat it.

Produce course_plan.yaml content covering all 15 weeks and both lectures (A and B) of every week, which is all 30 lectures. Per lecture: week, lecture id, topic, 3 to 6 learning objectives (from the lecture's scope and the CO objectives in course_config.json), key terms, the Pulse Fitness facts that apply (taken from the key facts in the digest), the six video parts (every lecture has six recorded parts except 2A, 2B, 9B and 15B, which are 'video pending'), the six part titles from the digest, and sources. For each week also list the labs and assignments that the course config assigns that week. Lectures 2B, 9B and 15B have no pack: write 'pack missing, needs Kaden review' and use only the scope. Count weeks, lectures, quizzes and exams from the config, never hard-coded. Keep each lecture entry under 200 words so the whole plan stays under about 7,000 words. End with a Gaps and conflicts list, each item marked 'needs Kaden review'.

Expected output: course_plan.yaml content for every lecture, and a Gaps and conflicts list. If the files returned nothing, exactly this line instead: NO DATA: Dropbox folder ${state.dropbox_source_folder} returned nothing. If every read failed: NO DATA: Dropbox folder ${state.dropbox_source_folder} could not be read, because <the exact error text, in one line, and the file path that failed>. If some reads failed, list what was read, then end with: INCOMPLETE: <count> lectures planned; <the files that failed>, because <the exact error text, in one line>. Otherwise end with: <count> lectures planned. Estimated, remembered or example values are never a substitute for these lines.
END

After the edit:
1) Show me the final input of build_course_plan in full.
2) Tell me this step's current maximum number of iterations or tool calls, if the platform shows such a setting. Do not change it.
3) Confirm that nothing else in the flow was changed.
