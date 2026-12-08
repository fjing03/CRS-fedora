# Cancel same-day classes from either block

**Status:** independently reviewed (PASS), applied and verified 2026-12-08. Scope: `CRS-fedora-backend` only. Do not sync or edit `CRS-demo`, touch port 8001, or write to any demo/manual testing database.

## Problem and decision

In the viva reproduction the Friday 11 Dec 2026 grid showed Session #40 twice: the normal Week 6 occurrence at 9:00 and approved request #44 at 8:00 (original Week 9). Opening the approved replacement could select the normal class, but opening the normal class showed an empty checkbox plus a note. The owner approved making selection work in both directions. This supersedes the non-tickable-approved-note decision in `approved-replacement-cancellation` for the shared cancellation modal; its identity, eligibility, atomicity and receipt rules still govern.

## Acceptance criteria

- Day options are based on the date on the timetable. Show other eligible owned approved replacements landing that day as individually selectable **Replacement** class rows, alongside normal classes. Same-week/different-day sources also qualify when they land on the selected date. Use the actual landing span, venue and request ID, not the source week or recurring session ID, to represent a replacement. Keep cross-week pending withdrawal rows and existing pending rules unchanged. Never show dead/foreign/wrong-day replacements or duplicate the opened replacement in its own list; a different recurring occurrence with the same session ID still qualifies.
- Start unticked and folded. No options means no bulk control. Ticking an approved replacement counts as a **class**, not a pending request; one extra class produces **Yes, Cancel 2 Classes**. Keep the existing separate request count for pending withdrawals. Show the landing time, course/type and venue on the row, with a visible Replacement label.
- The normal and approved entry paths send identical target groups when the same set is chosen: normal session IDs, approved request IDs, and pending request IDs stay separate. The opened block is included once; unticked rows are not sent. With no additional selections, keep single-class behavior. Reuse `cancelClassDay` and its validated, atomic `CancelClassBatch` path. No changes to eligibility, permissions, notices, locking, receipt meaning, single-class navigation, schema or writes outside the existing cancellation action.

## Tasks and verification

- [x] Add regression assertions at the existing browser modal/Livewire-call seam and PHP `myDayClasses` / `cancelClassDay` seam. Cover normal → approved and approved → normal with the same session ID and different source weeks, correct label/count and exact argument lists, and the single/unticked case. Confirm no phantom rows, an approved same-week landing, and pending counts stay separate.
- [x] Use the existing server landing mapper for approved previews and the existing batch submit path. Keep the change local to the shared modal and day-scope resolver. Record the behavior in affected page changelogs.
- [x] Run the shared Playwright modal suite with intercepted writes and PHP cancellation/day-scope tests against an isolated socket-only PostgreSQL cluster, independently verifying host/socket, port, DB and data directory first. Verify wrong-owner/wrong-day refusals, atomic rollback, exact landing slot release and unchanged source history. Run format/static checks. Do not change, restart or test writes against the manual or viva servers.

## Verification receipt

- Independent read-only pre-apply review: CommandCode GLM 5.3 Flash, PASS for ownership, separate identities, atomicity and isolation. Receipt: `/tmp/crs-either-block.gph49g/review-verdict.txt`.
- Regression before the fix: the normal-entry browser path and other-approved-row browser case failed, as did the same-week landing preview PHP assertion. The independently existing reverse path and same-session batch writer passed.
- After the fix: **16 Chromium component tests passed** including both entry directions, no extra selections, and a 320px touch row with a 48px hit area. No browser write transport was allowed. **52 PHP feature tests passed** (994 assertions), including exact slot release and atomic refusal; **1 PostgreSQL integration race test passed** (28 assertions). Both clusters were independently verified and stopped. Pint, PHPStan, JS syntax and `git diff --check` passed. Receipts: `/tmp/crs-either-block.gph49g/`.
- Nothing applied to `CRS-demo`. No manual/viva database changes, no deploy, no push.

## Follow-up: keep the cohort above the Replacement badge

Owner approved: the right column on a replacement row uses the same cohort label as a normal class (one compact code, or `N cohorts`, with accessible full names). Stack a small **Replacement** badge below it, using the existing request badge shape with the primary-container token pair. Expose the approved request's class-session cohorts through the existing day-scope read. No new selection or write behavior. Check both cohort counts, ordering, and narrow touch fit. Applied to `CRS-fedora-backend` only. Independent read-only reviewer: PASS. Verified 16 browser tests (single and multi-cohort labels, badge below the cohort, 320px touch fit), 41 isolated PHP feature tests, and Pint/PHPStan. The final cohort payload spot-check also passed. Receipts: `/tmp/crs-cancel-cohort.9O0FTE/`.
