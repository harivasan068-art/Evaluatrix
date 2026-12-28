# Evaluatrix 2.0 implementation and review

Open index.html with the project files together. The static Hub uses HTML, CSS and vanilla JavaScript. No build, account, Python installation or network connection is required to study. Use the same browser profile and origin to retain local data. Before moving the folder, export a Hub backup from Settings.

## Phase record

The table groups the implementation by workstream. Checks that exercise more than one phase ran on the integrated build. The work was done in the shared project directory without Git history.

### Phase 1 follow-up — browser accessibility and controls

The Metropolis app no longer cancels text selection, copy, cut, paste, context-menu, browser shortcut or screenshot key events. These client-side handlers could not protect question data and interfered with ordinary study and assistive workflows; the screenshot handler also attempted to clear the clipboard. The existing in-quiz focus shield for visibility and window blur remains. The back link now returns to the Hub Games section. Regression checks cover text selection, copy, context menu, keyboard shortcuts and the link destination. `node check.cjs` and `node check.cjs --layout` passed after the change.

| Phase | Modified files | New files | Result, issues and checks |
| --- | --- | --- | --- |
| 1. Audit | REVIEW.md | None | Baseline Chrome checks passed at 1366 and 375. Checked IDs and answer references in 60 classic questions, 50 module questions and 51 separate sample items. Duplicate 32 remains excluded from Hub practice. Unused dojo-tricks.js overlaps metropolis-data.js. questions-level2.js remains a separate sample paper with visual and programming tasks. Hub and quest use separate keys and ordinary links. |
| 2. Design | home.js, academy.css, index.html, study.css | None | Replaced the four-path dashboard with eight destinations, compact mobile navigation, original campus line art, real counts, focus styles, dark theme and large text. Initial settings navigation test failed as expected on the old build. Corrected four-path truncation and mobile menu dismissal. Reviewed desktop and phone screenshots. |
| 3. Learning engine | study.js, study.css | None | Added filters, estimates, suggested prerequisites, lesson outlines, contextual help, diagrams, solutions, related practice, three-question mini tests and custom sets. Original short lessons needed extra exercises. Chrome opened all 63 lessons and checked rendered text. |
| 4. Curriculum | index.html, study.js | curriculum.js, traces.js | Added 35 grouped lessons and 118 exercises. The 18 fixed Python traces have code, guided state changes and expected outputs checked against local Python with synthetic input. Existing lesson IDs are unchanged. The browser does not run user code. |
| 5. Metropolis | study.js, app.js, quest.html, styles.css | None | Six new Hub districts connect study, skill checks, games, bosses and exams. Classic Metropolis keeps its original district order, speed tricks, ciphers, focus rules, profile keys and solutions. Stopped classic repeat-answer XP and protected unreadable profile records. Tested a full Hub aptitude district, guest and local profile entry and profile reload. |
| 6. Games | index.html, study.js | games.js, games.css | Ten interactive games with three difficulties, hints, explanations, restart and score tracking. Isolated Chrome tests completed 30 game and difficulty combinations. Integration checks start all ten, solve Percentage Challenge, save a best score and unlock a boss. |
| 7. Company preparation | study.js | placement.js | Twelve independent practice plans configure module order and emphasis. Eligibility has a separate field for verified information. No current employer criteria or official question claims are supplied. Checked company pages and mock entry. |
| 8. Interview Lab | study.js, placement.js | None | 23 prompts covering HR and technical topics. The original six maintain their draft indices. Added sample responses, follow-ups, reflection checklists and local draft persistence. Tested draft reload and technical navigation. |
| 9. Assessment | study.js, placement.js | None | Seven sections of three questions each. Six written scenario questions probe interview judgment. Only a finished 21-question set generates a report. Strong coverage requires at least 80% overall and two of three in every area. Checked all seven sections at full score. Fixed a test bug matching multiline Python code. |
| 10. Data, accessibility and QA | check.cjs, study.js, study.css, index.html, app.js, quest.html | storage.js | Versioned the Hub schema, added backup, import, export, reset, recovery and warnings. Tested v1 migration, malformed storage recovery, a JSON round trip, timed practice entry, keyboard controls and dark enlarged layouts. |

## Learning and scoring decisions

A lesson is complete when all its current questions have correct latest answers. Supplementary practice on previously short lessons can require additional answers even though old answers remain saved. Viewing a solution or timing out adds the question to review. A correct retry removes it. Prior progress still counts toward learning completion. XP awards begin with answers recorded by the new Hub.

The Hub awards 10 XP once per correctly answered question, 50 per unique stage or district badge, and up to 20 per game based on the best score. A correct skill answer and a positive district game score unlock the boss. Boss and final thresholds are 67% rounded. Weekly activity uses the last seven local calendar days. The active streak allows studying later today if yesterday was active. The assessment reports actual answer time and accuracy separately from XP. The Hub retains the latest 100 completed activities when recording a new quiz.

## Storage and defensive review

- evaluatrix.study.v1 remains the key. The stored payload has version 2. Reading an earlier supported record validates maps, writes and verifies a timestamped backup, writes the upgraded payload and checks readback. Reset and import also back up the previous raw record. Restoration selects the newest readable backup. A failed read blocks routine writes. A browser denying storage can only support temporary study.
- evaluatrix_metropolis_profiles_v1 and evaluatrix_metropolis_active_gmail_v1 are unchanged. Classic guest progress and named profiles are separate from the Hub export. The classic format uses an email-shaped identifier with no authentication. Use a fictional one.
- There is no server-side access control. Anyone with browser access can see or edit records, interview drafts, backups and scores. Local reset retains a recovery copy. Clear site data through the browser to remove all local copies, including Classic records. Keep exported JSON private.
- Imported Hub data is limited to 2 MB. The reader validates field types and numeric ranges, rejects unsupported versions, and discards unknown top-level fields. User text is escaped or assigned through DOM properties. Local progress is not tamper-proof. No new runtime dependency, analytics, remote fonts or upload endpoint was added. The classic app and unused sample banks stay out of the Hub script list.

## Verification and limits

Run `node check.cjs` with Chrome and the configured Windows Playwright library. Set PLAYWRIGHT_PATH to override the library location. `node check.cjs --layout` runs only the additional layout, migration, keyboard and profile checks. Chrome uses isolated profiles, local files and synthetic records. Home screenshots are written to the temporary directory.

The full test checks 233 distinct Hub question IDs, option sets, explanations, rendering, scoring and review removal. It uses the stored answer keys. This detects wiring and consistency faults but cannot independently certify the curriculum. The 51-item external sample bank is excluded from that count. Local file paint timings are indicative only. The layout pass checks selected routes at 375, 390, 768, 1024, 1366 and 1600 CSS pixels. There is no configured lint, build or type-check command. Node syntax checks cover project scripts.

The new districts run inside the Hub. The original quest remains a separate classic experience. The test suite does not complete every classic arena, simulate physical phones, evaluate speech, guarantee job selection, or establish screen-reader compatibility or full WCAG conformance. Content is grouped into lessons, so several related topics share examples and short practice sets. Company mocks sample the shared practice pool. No live employer research or application is performed.
