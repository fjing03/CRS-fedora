# Login daily quote — handwritten attribution

Status: applied and verified. The owner chose **A**, original handwritten lettering that draws the whole author name, rather than B, an animated underline. This supersedes only the existing quote rule/portrait entrance from `login-quote-margin-ink`.

Independent read-only compact review (2026-11-26): **PASS**, no blockers. Notes addressed in the implementation: use an optional inline Blade asset so missing art has no broken-image glyph; bound the signature to 128×24 CSS px; keep all strokes fully painted outside the animation. Reviewer receipt: `/tmp/crs-signature-review.DjrjyuYY/review.txt`.

## Scope and design

- Staff and Student login use the same existing quote partial in `CRS-fedora-backend`. Keep quote text, portrait, weekday data, login behavior, and visual gate (at least 769px wide and 840px tall). No changes to the fields, unrelated login layout work, DB, or dependencies.
- Use original SVG lettering for all seven current author names, never reproducing or claiming to be an athlete’s autograph. Keep the existing portrait and readable plain attribution; the SVG is decorative. Place it beside the portrait and plain attribution in the existing caption row; reserve space from first paint, keeping width bounded and height at or below the existing portrait. Missing artwork leaves the regular attribution alone. Static rules use existing theme foreground tokens.
- Successive strokes reveal in writing order over approximately 750ms, once when the existing visible quote loads, motion-preference permitting. The quote text, author text, form, leading rule and portrait are visible throughout; remove the quote-specific rule/portrait entrance so the signature is its only motion. No repeats, input-triggered effects, JS, sound or blocking I/O. Reduced motion shows the finished lettering, as does a browser that cannot run the effect.

## Tasks and acceptance

1. Create the seven original, legible, decorative paths, wire them into the common quote caption and preserve the plain author as fallback. Check all names, left-to-right reveal order, and visible text both early and after motion.
2. Apply the one-shot, motion-gated SVG animation in the login quote CSS. Preserve the 769×840 gate, no shifts in the form or caption during the animation, light/dark tokens, and a static reduced-motion render.
3. Update login quote browser receipts to replace the previous quote-specific motion assertions. Verify both login pages, light/dark, 769×840, a wide desktop, below-gate sizes, reduced motion, and a fixture sweep of all seven authors. Update the login quote changelog. Do not commit unrelated changes or push.

## Verification

- 12 read-only Chromium tests passed against `:8030` with auth setup skipped. Early and finished stroke offsets and fixed form/quote geometry were verified, together with the static reduced-motion state and the existing gate. Before and after: Log in bottom 657px at 769×840.
- 28 fixture renders (all seven authors, both login roles, light and dark at 769×840) fit and showed complete lettering under reduced motion. Missing-art fixture rendered plain attribution on all four role/theme combinations. Contact sheet inspected: `/tmp/crs-login-signature-receipt.M4pTASNu/signatures.png`.
- Pint, PHPStan, and whitespace checks passed. Login was not submitted; no application database records were modified.
