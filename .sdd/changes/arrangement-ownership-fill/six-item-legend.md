# Arrangement: put all six legend items in one row where they fit

Status: applied and verified (2026-11-27). Independent read-only review: PASS (`/tmp/crs-six-legend-review.j4hgTF/direct.txt`). Preserve the phone's selection tap-to-inspect/remove instruction as an optional row override. Supersedes the four entries and separate ownership note from `legend-amendment.md`; retains the same grid and phone slot styling.

| Order | Label | Swatch | Tooltip / visible phone description |
| --- | --- | --- | --- |
| 1 | Available | Existing green | Free slot you can select for the replacement. Slots inside the 3-working-day window are read-only. |
| 2 | Your Current Selection | Existing blue selection outline | The slot you selected for the replacement. |
| 3 | Your Conflict | Same stronger red as an owned grid conflict | You already have a class at this time. You can’t book this slot. |
| 4 | Your Pending Request | Same stronger amber as an owned pending grid slot | One of your replacement requests is waiting for approval in this slot. You can’t book it. |
| 5 | Student or Venue Conflict | Existing softer red | The students already have another class, or the venue is already booked. |
| 6 | Other Staff Pending | Same softer amber as another staff member’s pending grid slot | Another lecturer’s replacement request is waiting for approval. It either overlaps your students’ timetable or is holding the selected venue for this time. You can’t book this slot. |

- Define the six rows once in the Arrangement view and reuse the array for the existing shared desktop legend and an inert Blade-rendered phone list cloned by the existing sheet handler. Keep the desktop hover/keyboard/touch tooltip contract and hint; the six entries occupy one row where they fit and wrap at item boundaries on narrower widths. Phone keeps vertically stacked items and readable descriptions. Remove the standalone ownership note and its now-unused shared opt-in; other pages’ legends remain unchanged.
- Reuse the existing owned fill selectors/tokens and canonical other/selection swatch classes; no ownership ring. Keep the booking, privacy, data, colours of actual cells, labels and classifier untouched (including grouped and fallback conflicts). No DB writes or demo sync.
- Update the Arrangement changelog and old test expectations. Verify order, swatches matching grid/phone rows, 1440px one-row layout, narrow wrap without horizontal overflow, actual desktop tooltip invocation and visible/scrollable 320px phone descriptions in both themes, plus sheet reopen. Use read-only ownership specs and browser-only fixtures; do not run the SQL-writing slot ownership suite.

## Verification

Five read-only Chromium checks passed: four Arrangement ownership/legend cases across desktop and touch in both themes and the neighbouring no-free-slot case. Measured a single row at 1440px, clean wrapping at 800px, and readable descriptions in the 320px touch sheet. The two owned hover tips opened and all four conflict/pending samples matched the corresponding grid and phone fills. Screenshots: `/tmp/crs-six-legend-review.j4hgTF/`. All 48 mobile unit checks, JS syntax, Pint, PHPStan and whitespace checks passed. The SQL-gated suites were not run, and `CRS-demo` was not changed.
