# Replacement Arrangement legend: show the ownership fills

Status: applied and verified. Independent read-only review: PASS (2026-11-27, `/tmp/crs-arr-legend-review.UC57DT/glm.txt`).

The four status swatches show the softer fills. The stronger ownership fills are explained only in the desktop tips and phone descriptions; add a visible key on the Arrangement page. This amends the original decision in `spec-and-tasks.md` only for the legend's visible ownership note. The four status entries, their swatches, borders and existing tips/phone descriptions remain unchanged.

- The desktop `.legend-bar` and phone **Colours & borders** sheet each show the stronger amber and red swatches beside **“Stronger fill = your pending requests or conflicts involving your classes.”** Use the exact existing Arrangement ownership tokens in both themes, not new colours, borders or hover interactions. The swatches are decorative; the visible sentence carries the meaning. The text wraps on narrow screens.
- Use one Arrangement-only Blade fragment for the key. Pass its view name to the shared legend as an optional note to include, without changing other callers' output. Keep an inert template with the same fragment in the phone view and clone it into the existing legend sheet (no new modal or row). Keep the shared grid/phone state classification, selection, eligibility, data and privacy unchanged.
- Update the Arrangement changelog and read-only `tests/arrangement-ownership-fill.spec.ts`. Verify both themes: status entries still number four and the two new samples match the rendered owned cells/phone rows; verify the note is visible without hovering and it fits a narrow phone. Screenshots and targeted checks on `class_replacement_testing` only; no SQL fixtures or `CRS-demo` changes. Keep the old no-ring assertion valid by using a separate `.arrangement-ownership-note` before the phone list and after the desktop status entries, not the obsolete `.legend-ownership-hint` border key.

## Verification

- Five read-only Chromium tests passed: four ownership cases (desktop and touch, light and dark) and the neighbouring no-free-slot case. The ownership tests match each new swatch to the owned cell or phone-row fill, preserve four entries and check sheet reopening and width at 320px touch.
- Looked at the legend at 1440px desktop and 320px touch in both themes (`/tmp/crs-arr-legend-review.UC57DT/`). 48 mobile unit checks, JS syntax, Pint, PHPStan and whitespace checks passed. No booking data or `CRS-demo` changes.
