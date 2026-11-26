# Venue Timetable: holiday markers only in empty slots

Status: applied and verified. The independent compact reviewer timed out without a verdict; the user explicitly waived review for this change.

## Reproduction

Protected testing server, Venue B010, Week 8 (21–27 Dec 2026), Thursday 24 Dec: other lecturer’s AMCS2093(P) at 13:30–14:30. Desktop has a translucent red event over a translucent `.offday-slot` parent (25% + 25% in light). The mobile window has two `.v-off` `PH` marker nodes in the same grid column/rows as the translucent event card (35% + 35% in dark). This is background painting, not an ownership misclassification. The opaque own class hides the issue on mobile.

## Scope and checks

- On the Venue screen’s full grid, keep the existing holiday tint in empty cells, but remove the parent tint from the occupied holiday cell holding the class block. Do not change the block’s own palette, click target, or colspan.
- In the Venue window grid, omit the holiday background tile (including `PH`) in every half-hour covered by a rendered event. Pass coverage from the shared window renderer’s existing placement result (`col.lay.placed`) to the free-cell hook; do not recompute ownership, booking availability, or class precedence. Use the rendered span, not only the start slot. Shared consumers that do not opt in should render identically. Do not change the grid rows, sticky header, or empty PH / Sunday OFF markers.
- Verify the served B010 case in both themes on desktop, phone and multi-day window. Check own and other blocks, empty PH slots, Sunday, weekday availability, and print/Cohort isolation. Use genuine touch when selecting a day; do not transact or alter data.

## Verification

All 17 scoped Playwright checks passed, including auth, B010 at 1440/390/820px in both themes, Earliest bookable, Cohort isolation and the print key. Both rendered classes retain two half-hours; no responsive PH tile sits beneath either half-hour, and the preceding empty half-hour retains its PH marker. The desktop parent behind each event is transparent and empty holiday cells retain their tint. Sunday markers and weekday available slots remain. Node syntax check, Pint and PHPStan passed. Rendered receipts: `/tmp/crs-venue-holiday-occupied/`.
