# My Replacements default order — compact SDD

Status: applied and verified. User approved the ladder, the per-group secondary dates, the header override and the dropdown order.

## Supersedes

`replacement-merge-one-table` R12 / S12.3 / M14 / M17 froze "rows group needs-action first" and "direction never reorders across the needs-action group boundary". The user's 2026-11-26 ladder replaces that law: Pending now leads, and a header click is a flat sort on purpose. The archived artifacts stay as history; this change is the authority for the page's order. The client's old "the group key is the FIRST branch" comment and the `isHandledStatus` grouping helper are removed rather than left as dead law.

## Why

My Replacements opens on a two-group sort (no request / rejected first, then pending / approved / completed), so a lecturer’s **pending** requests sit below everything that still needs arranging. The page’s whole job is “what needs me”, so the opening order should say that.

## Decisions

1. **Default ladder:** Pending → Rejected → Need to Arrange → Approved → Completed. No group bands or dividers; the Status column carries the grouping.
2. **Inside a group:** Requested Slot ascending for Pending and Approved; Original Slot ascending for Rejected and Need to Arrange; ties by row id.
3. **Header override:** the default sort state is `status` ascending (arrow there). Any header click is a **flat** sort on that column with no status grouping, and returns to page 1. Clicking Status restores the ladder; a second click reverses it.
4. **Status filter dropdown** is reordered to the same ladder. Its values and labels do not change.
5. **Server emits in ladder order** so the first paint equals the client default. The `§3.4 [D]` comment is rewritten to describe the ladder.
6. A cancelled request already reaches the page as “no request”, so no sixth state exists. No new state, filter value, or vocabulary.
7. Sort state stays unremembered between visits; the phone cards inherit the order because they read the same filtered array.

## Out of scope

No database, schema, migration, route or vocabulary change. No other page. The page’s filters, chips, counts, pagination, pulse highlight, pop-ups and copy are untouched. `CRS-demo` is not synced for this change (user instruction).

## Acceptance

- First load shows Pending rows first, then Rejected, then Need to Arrange, then Approved; Completed stays hidden while the Exclude toggle is ON (its default).
- Inside Pending and Approved, the soonest **requested** slot comes first. Inside Rejected and Need to Arrange, the soonest **original** slot comes first.
- Clicking Original Slot produces one flat chronological list across all statuses and shows the arrow there with no ladder grouping; clicking Status restores the ladder.
- The Status header reads `aria-sort="ascending"` on first load; the filtered list and the dropdown agree on the order.
- The emitted payload order equals the client default, so the first row on screen is the first payload row.
- Existing receipts for filters, chips, counts, pagination, pop-ups, empties and the Completed toggle still pass.

## Tasks

1. Rewrite the payload `usort` in `app/Livewire/ReplacementHome.php` to the ladder plus the two secondary date rules, update the `§3.4 [D]` comment, and delete the now-unused `isHandledStatus` grouping helper. Tie-break is row id on both sides; a missing date sorts last (`9999-12-31`) so an unreadable proposal cannot jump the queue.
2. Rewrite the client comparator in `resources/views/livewire/replacement-home.blade.php`: a ladder rank map replacing `STATUS_RANK`, the per-group secondary date, a default `sortState` of `status` ascending, and the flat path when another field is active.
3. Reorder the six options in the Status filter dropdown; keep values, labels and the removed-Cancelled comment.
4. Rewrite — not extend — the two receipts that pinned the old law: `replacement-home-status-badges.spec.ts` receipt 4 (ladder monotonicity + the arrow on Status) and receipt 10 (dropdown order). Harden `replacement-home-qv.spec.ts`, which clicked row 1 and then expected a visible Arrange button: the ladder can put a Pending row first, and the quick view hides Arrange for a handled row. Add `replacement-home-default-order.spec.ts`, which re-labels cloned payload rows in the browser (no DB write) to prove the ladder, both secondary date rules, the flat sort, and the restore.
5. Update `page-changelogs/` for My Replacements, run Pint and PHPStan, and leave unrelated hunks unstaged. Do not push and do not touch `CRS-demo`.

## Verification

- `replacement-home-default-order.spec.ts`: 3 passed. Proves the ladder, the per-group secondary dates on a six-row fixture, the flat sort on Original Slot, Status restoring the ladder, the drawer of the arrow, and the filter order.
- `replacement-home-qv`, `replacement-home-status-badges`, `replacement-home-working-days`: 15 passed, 1 skipped (receipt 6 needs a handled row, which this testing DB does not have for that user — pre-existing skip). `my-replacements-after-submit` was **not** run: the target guard refuses it without `CRS_ALLOW_SQL=1`, and no SQL scope was approved for this task.
- Live payload check on `:8030` (`class_replacement_testing`) for staff 5770 and 5425: the emitted order matches the drawn order, `aria-sort="ascending"` sits on Request Status, and the filter lists `all, pending, rejected, none, approved, completed`.
- Pint and PHPStan pass; PHPStan flagged the deleted helper as unused, confirming nothing else read it.
