# Architecture

## Account-free cloud persistence

The same-origin Vercel Node function in `api/progress.js` uses the Upstash REST interface. Credentials stay server-side. Pairing accepts a case-sensitive code of six or more characters and issues a signed, expiring HttpOnly cookie. Short codes use signing material derived from the server-side Redis token. A Redis counter limits new device pairing after five incorrect submissions in a five-minute window. Requests require a custom header, mutations accept JSON, responses disable caching, and browser Origins are checked. The server validates snapshots with the same bundled catalog and rules as the client. A Redis hash stores a version and records under `fieldwork:learner:v1`, with no TTL. An atomic Lua version check prevents stale writers from replacing newer data.

Local writes stay synchronous. On navigation, change, reconnect and periodic visible-page checks, `cloud-sync.js` reconciles the browser record with Redis. IndexedDB holds the last acknowledged version for each browser installation. Daily plans, answers and drafts merge together by day; answer evidence merges by question. Study days unite. Competing edits to one unit require an explicit choice, including divergent edits to mock history. Applying incoming data uses the existing staged restore. Unsent offline changes need a later connection from that device. The old file restore is available at `index.html#transfer`.

## Phase 6 revision

The Review page uses `revision.js` for selection and `revision-ui.js` for the session. The notebook and revision selector share the merged evidence from practice and completed mocks. Recurrence counts are grouped by lesson or numerical template. Two distinct question areas precede the two formula cards. Due dates, explicit formula pins and missed lesson questions influence the formula selection. The daily plan freezes on start. The original question and formula schedulers handle responses and awards.

`fieldwork.learn.v1.revisionSession` holds the current four stable item IDs, selection reasons, answers, cursor, start day and completion day. It persists through reloads and manual transfer. The following day's session replaces a completed one when started. Earlier results remain reflected in practice evidence and formula schedules. `pin.<lesson>` is a Boolean under the same library prefix. The backup validator handles existing backups without either record. Dates use the existing Manila day ordinal. Study-plan date comparisons use each scheduled date so a preview spanning the final-week boundary shows the correct task on both sides.


## Phase 5 exams and planning

`exams.js` constructs papers, enforces deadlines, scores submitted responses and builds the study agenda. `exam-ui.js` handles setup, timed navigation, review and history. A paper uses stable IDs from the lesson catalog and at most one instance of each supplementary numerical template. Selection favors less recently used material. The allocation respects each subject's capacity, and the setup screen previews the actual counts. Subject score weights use the March 2026 PRC program as a historical reference. The task-complexity classification is editorial.

`fieldwork.learn.v1.mockRuns` stores the start, deadline, submission time, question IDs, choices, flags, position and practice familiarity at the start of each paper. Answers remain editable until submission or the deadline. An expired paper scores as of its original deadline, including after a closed browser reopens. The exam page serializes updates through the Web Locks API where supported. Reports and notebook entries derive from saved responses. Practice XP and mastery retain their existing scoring rules.

`fieldwork.learn.v1.studyPlan` contains the target date, weekdays, minutes, priority group and weekly active-day goal. The next seven days are computed from current progress and Manila dates. The existing versioned backup includes both records, validates question IDs and responses, and preserves active exam deadlines.

## Phase 1

A buildless HTML/CSS/JavaScript client lives in dist. Dashboard and library are sibling documents with relative links and a shared visual language. Lessons use hash deep links, so static hosting needs no fallback rewrite. Existing quiz templates and browser data retain their identifiers. Serve the directory over HTTP for a stable origin. No external code, font, data service or API key is necessary to study.

Keep three layers separate: authored content in lessons.js and questions.js, learning rules in learning.js, and browser rendering and interaction in app.js and library.js. The starter lesson records hold source page ranges, prerequisites, formula definitions, examples, practice items and explanations. The dashboard derives its measures from recorded answers and lesson status. Completion means the learner marked the reading reviewed. Accuracy measures responses. An exam readiness or mastery estimator requires additional longitudinal evidence in Phase 4.

The existing quiz store uses fieldwork-cele-v1 for daily and practice drafts, first answers, results and counters. Library progress uses individually keyed records under fieldwork.learn.v1 for reviewed lessons, saved lessons, last reading position and lesson quiz attempts. The two stores share an origin. Use immutable question IDs and snapshot answer ordering before publishing content changes. Preserve existing keys during migration. Browser storage is per profile and origin and can be cleared by the learner.

## Single-learner progress in Phase 2

Serve the original learning content on Vercel. Keep the friend's progress local to his browser profile. Add a versioned JSON export of Fieldwork-owned records and an import preview that shows which study record will be restored. Validate the entire file before applying it, keep a restorable copy of the destination record and test recovery after interrupted writes. Restoring an identical backup twice must preserve the same scores and history. To switch devices, transfer and restore the latest backup. Automatic synchronization across concurrently active devices is outside this design.

## Content and delivery

Keep source scans and extracted pages outside dist. Only original lessons, illustrations and problems belong in the deployment. Build verifies references, prerequisites, IDs, answer choices, example calculations and script syntax before Vercel serves dist.

## Phase 3 learning content

The dashboard, library and formula explorer load the same lesson catalog. Four subject files extend lessons.js before the learning state initializes. Stable IDs preserve saved answers and exported records. Library, formula, sheet and recall views reuse lesson notation, assumptions, examples and source references. models.js computes diagram geometry and numerical readings together. Filtered recall uses an in-memory queue and does not change first-attempt evidence.

## Phase 4 review and retention

`retention.js` indexes authored checks by stable ID. The dashboard, library and review page write responses through the same scoring rules. `evidence.<question>` preserves the first answer, latest answer, most recent assessed answer, miss details and dated recall evidence. Old first/latest records supply the starting evidence when a learner returns. `card.<lesson>` stores a formula interval and due date. `note.<question>` stores the learner's correction. `reviewDates` credits a refresher day to the heatmap. All are validated during backup import.

The initial estimate weights first-attempt accuracy at 45%, assessed performance at 35% and current delayed recall at 20%. After two successful delayed reviews of an item with current recall evidence, the weights become 15%, 35% and 50%. Incorrect answers shorten the interval. An immediate correction stays visible in the notebook, while a successful later due review supplies retention evidence. Subject levels also require coverage across the authored bank. XP counts a correct first response and a delayed recall once per authored check or numerical template family.

Manila calendar days determine due dates and challenge resets. On first open, the dashboard pins three personalized lesson check IDs in `dailyPlans[day]` alongside three reproducible supplementary problems. Starting or resuming a daily saves a draft. Completion stores the dated result and applies its answers as evidence. Archive views read the saved result. Earlier dailies without a pinned plan retain their three-question format.
