# Local checkpoint · Phase 6

## Automatic progress sync

The study desk now offers one-time device pairing and cloud status. The Vercel API uses a single Upstash Redis study record. Existing progress uploads from its original origin, independent device edits merge, and offline changes retry. Added a Node local server and deployment instructions in README.md. API tests cover access checks, version conflicts, validation and store failure. The cloud browser journey exercised the actual client and API across two isolated browser profiles using a local Redis REST stand-in. Verification against the owner's provisioned Upstash database and Vercel URL awaits deployment.

## Phase 6 delivery

Final revision pairs two practice questions from distinct lessons or numerical families with two formula recalls. The selection considers recurring misses in practice and completed mocks, due dates, manual formula pins and available evidence. A new learner gets an introductory session. Each item gives feedback and its next review date. An unfinished session can continue on another day or in a restored backup. The final seven days of the planner use the learner’s selected weekdays. The target day offers an optional review.

Expanded the channel-sections and Atterberg lessons with four original numerical examples. The inventory records the remaining source discrepancies and coverage gaps. The production build and all 30 Node tests passed. Three browser journeys covered mobile navigation and focus, exam expiry, full and partial progress transfers, revision resumption, daily replay protection and date rollover. Checked the local app at 127.0.0.1:8000. Hosting and production-origin backup/restore remain with the owner after finalization.

## Phase 5 delivery

The Exam room supports mixed and single-subject papers, custom length and duration, stable question and option order within a paper, navigation, flags and automatic scoring on timeout. Saved papers retain their original deadlines across reloads and manual device transfers. Completed papers show explanations, missed items, breakdowns by subject, topic and task difficulty, and a dated score history. Incorrect mock answers appear in the mistake notebook. The Study plan uses Manila study days, minutes, weekly goal, priority subject, due reviews and recent mock mistakes to suggest the next seven days. The desk shows the next session and the countdown to the learner's chosen target.

The bank supports up to 126 distinct questions or template families per hydraulics/geotechnical paper, 12 per mathematics-group paper and four per structural paper. A mixed paper can use up to 142. The 53 lessons and 118 authored checks carry forward. Two questions were clarified so they can stand alone outside their original lessons. No new source pages were incorporated. The mixed report includes a historical weighted score from the March 2026 program. Difficulty labels describe editorial task complexity. Independent educational sign-off remains open.

The production build, static checks and all 24 Node tests passed. Both browser journeys passed, including saved flags, restoring an active paper, early submission, deadline expiry, notebook and schedule persistence, and phone/tablet/desktop layouts. The desktop setup screen was visually inspected. Phase 6 is next.

## Phase 4 delivery

The Review page recommends a question or formula and shows what comes due next. The mistake notebook keeps corrections, explanations, notes and links to related practice. Subject and lesson estimates use distinct authored questions and dated recalls. The six-question daily saves its selection on opening and reveals solutions on completion. Earlier three-question results and unfinished three-question challenges still open. All progress remains in the existing single-learner browser record and can travel in a JSON backup.

The build, asset checks and 20 Node tests passed. The local browser journey exercised six-question drafts, archive replay across a simulated Manila date change, legacy quiz compatibility, confidence input, note persistence, formula scheduling, progress transfer and layouts at 375, 768 and 1200 pixels. The Windows headless shell intermittently exited before emitting a test result. A repeat run completed the entire journey. The source inventory and library size remain at the Phase 3 checkpoint. Phase 5 begins with timed mocks.

## Phase 3 delivery

The local library has 53 lessons and 118 knowledge checks after adding 12 fluid mechanics, seven hydraulics, 13 soil mechanics and 11 foundation engineering lessons. The formula explorer supports search, learning-path filters, application and limitation notes, example calculations, lesson deep links, a printable cheat sheet, and self-rated recall rounds. Seven adjustable diagrams cover floating draft, gate loads, flow splits, channel shape, effective stress, critical seepage and wall pressure. Formula recall rounds are session-local. Persistent, scheduled review is Phase 4. All 21 unique PDFs are cited; see CONTENT_INVENTORY.md for limits and disputed source entries.

The build and 15 automated tests passed. Tested lesson feedback in all four new batches, filtered print-sheet dispatch, round-trip links, recall rounds, calculator outputs, phone/tablet/desktop layouts and backup/restore journeys in local headless Chromium. Desktop visual inspection completed. No GitHub or Vercel publication at this checkpoint. Independent instructor review remains outstanding.


## Phase 2 delivery

Ten lessons and 31 checks are available. The Water in pipes path covers manometry, continuity, Bernoulli and losses, ending with a four-part mixed pipeline problem. Each new lesson cites the supplied pages and has a recalculated worked example. Device transfer exports a versioned JSON record with bookmarks, completed lessons, preferences, answers, daily history and drafts. Restore previews the file and preserves the previous browser record for undo. A repeated identical restore has no effect.

The release runs locally. The owner intends to push to GitHub and deploy to Vercel after finalization. Independent educational sign-off and live hosting verification are outstanding. Phase 3 followed this checkpoint.

Phase 2 verification passed the build, six Node tests, and the Chromium journey at phone, tablet and desktop widths. Transfer tests covered invalid files, export and restore into a simulated fresh device, exact record equality, resumed drafts, duplicate import, undo and a failed write during staging. Verified the local library over HTTP.

## Phase 1 history

## Implemented

- Inventoried 22 supplied files (21 unique, 381 distinct pages) with subject/subtopic paths, page ranges, dependencies, coverage states and verification flags.
- Built a dashboard with a next lesson, continuation and missed-concept recommendation, countdown, reading completion, first-attempt accuracy, unique answer count, current/longest streak, and selectable 16-week activity heatmap. Intensities count activity, while the date detail reports the daily quiz score separately.
- Published six original lessons with three checks apiece. Search, filter by path or saved lessons, bookmark, mark reviewed, follow prerequisites, inspect citations, solve cases and retry mistakes. Pressure head has an adjustable tap. Soil phases have a proportional volume diagram.
- Preserved the existing three-question daily and five-question topic drills, old data keys and question IDs. The seven-topic supplemental bank uses 24 parametric templates. New lesson questions use distinct conceptual and calculation tasks. Dashboard first-answer accuracy includes both banks. Per-topic drill cards describe performance in the supplemental drills.
- Added responsive light/dark themes, keyboard controls, persistent drafts/bookmarks/completion, Vercel settings and a zero-dependency static build. Sources stay outside the served directory.
- Updated the full requirements, roadmap, architecture, content inventory and run/deploy guide.

## Verification

Node 22 build passes: asset/link/markup and syntax checks plus five automated test suites for source ranges, IDs, prerequisites, all six worked numerical examples, numerical quiz keys, first-attempt preservation, recommendation changes, Manila date boundary, current/longest streaks, activity and uniqueness of choices in all legacy variants. Reviewed the authored conceptual keys and reasoning; independent instructor validation is outstanding.

Passed local headless Chromium browser journeys at 375, 768 and 1200 CSS pixels: reading a recommendation, bookmarks and filtering, quiz feedback and persistence after reload, topic quiz resume, daily completion/replay/rotation, pressure slider readout, cross-page theme persistence and page-width checks. Inspected the desktop dashboard rendering. Tested via local HTTP. The headless shell runs directly because the available WebDriver failed to establish a browser session. Live Vercel verification is pending.

## Deferred and known limits

- Progress belongs to a browser profile and origin. Manual backup and restore now support device transfers. See ROADMAP.md for the updated single-learner plan.
- The 53 lessons concentrate on fluid mechanics, hydraulics and geotechnical engineering. Supplementary drills cover additional subjects. Independent educational sign-off and broader source-backed exam coverage remain open.
- Lessons with two distinct questions can reach Proficient. Advanced and Mastered need at least three distinct checks and evidence of delayed recall. Estimates describe performance within the available bank.
- Earlier quiz formats sometimes saved only correctness. The notebook labels missing choices and dates explicitly. The heatmap includes first answers, first lesson reviews, completed dailies and days with refresher activity.
- Verification flags in CONTENT_INVENTORY.md should be resolved before authoring those specific topics.

