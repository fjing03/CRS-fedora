# Stronger fill for your slots in Replacement Arrangement

Status: applied and verified. Independent read-only proposal review: PASS (2026-11-27).

## Decision

Carry the screen ownership cue from Student Timetable (`CohortTimetable`) and Venue Timetable into `/replacement-arrangement`: a stronger amber for the viewer's pending slot and a stronger red for a conflict involving the viewer's own class. Supersedes only the 2026-11-11 “ownership is words only” rule. Keep the four legend rows and border treatment (no ownership ring). The historical `ui-prototype/replacement-arrangement-mobile-preview.html` shows `Your Conflict`, but its “Thick border (3px) = Yours” note predates the no-ring ruling and is superseded; do not edit the prototypes.

## Acceptance and tasks

1. Share the existing screen `--tt-own-pending-fill` and `--tt-own-conflict-fill` values with a scope on the live Arrangement page, without changing the mixed timetable rules. Apply them to the actual `.cell-content.cell-pending` and `.cell-content.cell-occupied--mine`, and their phone timeline equivalents (the adapter already copies the same classes). On this page `cell-pending` is the viewer's own pending arm; `cell-reserved` is another lecturer's pending. No new status or classifier branch.
2. Keep the existing labels **Your Pending**, **Your Conflict**, **Your & Cohorts Conflict**, **Other Pending**, **Venue Conflict** and **Cohorts Conflict**. Owned hover overlays retain their stronger fill and a readable foreground (4.5:1 yardstick in both themes); other overlays stay unchanged. Phone rows retain the same reason as visible text and do not gain a hover interaction. Explain darker fill in the existing Pending and Conflict legend descriptions, not a fifth row.
3. Keep the booking and privacy contracts unchanged: no extra payload data, no reclassification, no eligibility or click changes; too-soon and holiday rules, available/selected states, other people's cells, legend swatches and other pages remain unchanged. No DB writes or `CRS-demo` sync.
4. Add a read-only browser receipt (browser-only fixtures if live data lack a state). Check own/other Pending and Conflict, the combined conflict and labels, both themes, hover foreground and touch-row contrast. Do not run the SQL-writing `arrangement-slot-ownership.spec.ts`; update any old visual assertions there only if they pin the superseded equality. Update the arrangement changelog.

Review notes: add scoped overrides alongside the base selectors, preserving the plain legend swatches and existing hover selectors. Keep `WAITING` and `OPEN` in the tips; keep the Conflict tip at two lines with `CANNOT BOOK`, `VENUE CONFLICT` and `COHORT CONFLICT`. Do not add hover-only gesture wording.

## Verification

- Four new Chromium checks passed: equivalent owned/other and combined conflicts, stronger fills, unchanged swatches and borders, the existing labels, and at least 4.5:1 for the owned hover and phone text in both themes. The neighbouring no-free-slot receipt also passed.
- Visually checked both themes at 1440px desktop and 390px touch (`/tmp/crs-arr-ownership-fill/`). The five comparison cells were made using browser-only vectors through the production grid renderer.
- Arrangement mobile unit checks (48), JS syntax, Pint, PHPStan and whitespace checks passed. No booking-write suite or database fixture ran. `CRS-demo` was not touched.
