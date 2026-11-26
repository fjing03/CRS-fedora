# Login daily quote — Margin Note + Ink Reveal

Status: applied and verified. The user selected and approved the combined browser preview. The independent compact review timed out without a verdict. The user explicitly waived independent review for this change.

- Retain the quote inside the Staff and Student login card. Give it the approved left-aligned Margin Note treatment: lightly tinted surface, contrast-safe text, a thin leading rule, and compact portrait/author row. Reuse the approved preview and theme tokens. Do not change quote text, portrait assets, weekday selection, either form, background, or DOM order.
- Only the leading rule and decorative portrait animate, once on page load, under 450ms. Quote text and attribution have no delayed reveal. Use CSS transforms/opacity without moving the element’s layout, no dependencies, JS, repeat animation, or sound. Reduced motion shows the finished note statically. Preserve the existing desktop visibility threshold (769px and 840px) and mobile/short-height behavior.
- Check both login roles and themes, long quote fit at the reveal threshold, hidden mobile/short screens, reduced motion, and immediate legibility. Keep the current sign-in flow and other work in the login layout untouched. No DB changes.

Approved browser-only previews: `/tmp/crs-login-quote-options/ac-{light,dark}.gif` and `ac-{light,dark}-full.png`.

Verification: 12 read-only Chromium checks passed (both routes, current reveal boundary, short/phone, animation and static reduced motion). Corrected the old test’s 700px assumption to match the already-shipped 840px gate. Quote contrast on the painted background was 12.85:1 light and 10.66:1 dark. All seven existing strings fit at 769×840 in both roles/themes in a browser-only sweep; lowest button edge 678px. Pint and PHPStan passed. Screens and logs: `/tmp/crs-login-quote-margin-ink/`.
