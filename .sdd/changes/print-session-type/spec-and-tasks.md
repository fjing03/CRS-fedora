# Print session type — compact SDD

Status: applied and verified. User approved all four timetables.

Independent read-only review: initial BLOCK clarified the new horizontal fit, flex row and nowrap requirements. The targeted re-review verified the actual Student Timetable centre placement and returned PASS (`/tmp/crs-print-type-review.xXl5nX/recheck.txt`).

## Decision

Extend `timetable-print-v2` without changing what prints. Use the class payload’s short `type` alongside the course code with no intervening space (`AMCS6767(T)`). If a type is missing, keep the bare code. The label stays in its current position: centre on Student Timetable and Student My Timetable, right corner on My Timetable, left corner on Venue Timetable. Courses already used as a no-cohort fallback in the centre use the same label. Keep the cohort, room, lecturer, time, and status treatment in their current roles. No screen, print filter, date, database or print setting changes.

## Acceptance and tasks

1. Update the shared print builder/shape contract so the label is formatted once and the course line is identifiable without guessing from text. Update all four shapes and keep the single timetable renderer.
2. Add a shared flex row only to blocks whose course label is in a corner; the course has priority and the room/surname can still truncate when space is tight. Set the course label to `white-space: nowrap`. Extend the existing `PrintSheet.fit()` pass with a horizontal measurement for this label only (including single-line centres), before the existing vertical fit. Preserve the centre hierarchy and vertical fit.
3. Extend `tests/timetable-print.spec.ts` across all four pages, replacing the old bracket heuristic and updating the in-memory shape fixture. Test distinct L/T/P, a missing-type fallback, narrow fit, and export real one-page A4 landscape PDFs for populated views. Do not run the Venue booking suite. Check week and semester modes without changing their existing rules. Update the page changelogs. Leave unrelated hunks unstaged and do not push.

## Verification

- Chromium on `:8030` (`class_replacement_testing`): 13 baseline tests and 14 final tests passed. Printed labels were checked on all four pages. The half-hour fixture kept L/T/P suffixes on the code and rendered a bare code for a missing type.
- Chromium exported eight PDFs: Week 5 and the whole semester for all four timetables. Each is one A4 landscape page, and none of the 90 printed course labels clipped. The supplied Student Timetable example was reproduced for `DSF2(S1)G1`, Week 5, with `AMSE2002(L)` in the centre. Receipts: `/tmp/crs-print-type-final-pdfs/`.
- Pint, PHPStan, JS syntax and diff whitespace checks passed. No application data was modified. The original sample files are unchanged.
