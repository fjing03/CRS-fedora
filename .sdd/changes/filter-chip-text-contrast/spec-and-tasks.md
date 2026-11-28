# Dark-mode active filter chip contrast (C9)

Status: proposed; owner approved C9 scope. The independent reviewer timed out without a verdict. Apply requires a passing review or a task-specific waiver.

- In shared `public/css/theme.css`, dark-mode active chip labels use the existing neutral `--color-on-surface` token and the resting remove glyph inherits it from its chip. Keep the blue chip fill, hover colours of the ×, neutral Clear all control, light mode, layout and behavior unchanged. No change to form-control boundaries, copy, filter logic, or any page markup.
- Verify My Replacements, Request Approval, and Class Replacements at 1440px mouse and 390px touch in both themes. Require at least 4.5:1 for both the active label and resting ×. Verify the hover colour still passes and confirm the baseline for Clear all and light mode. Use a real tap and mouse click on the remove control for a narrow smoke check without changing persisted business data.

## Current baseline

Served `Completed hidden` chips on the three lists now measure **4.22:1** for both the dark label and resting glyph at both widths (audit baseline was 4.04:1 / 4.22:1). Light labels and glyphs measure **6.83:1**; desktop remove hover measures **8.35:1** in both themes. A browser-only probe of the dark foreground token against the rendered fill yielded **8.88:1**. Evidence: `/tmp/crs-filter-chip-contrast/before.jsonl`.
