# Initial page loader (compact SDD)

## Proposal

Give users one clear loading signal when they open or refresh any CRS page. Include the eight live timetable/replacement screens and their fallback layouts, both role logins, welcome, dashboard, settings, Fortify account pages, and the application's custom 403. Do not change routes, server rendering, auth, or data. Static prototypes, framework-generated errors and non-HTML responses are not CRS screens in scope. Do not apply the separate mobile timetable empty-state changes.

## Design and acceptance criteria

- **One shared component:** include the same early-body Blade partial and critical head styles in the rendered full-document shells: `layouts/ui-template`, `layouts/login-template`, `layouts/app/sidebar`, `layouts/auth/simple`, and the standalone welcome, dashboard and custom 403. The settings and Fortify shells share `partials/head`; unused alternate shells are not changed. The component is a viewport-centred 64–88 px rotating ring, with `Loading…` below it. Use `theme.css` tokens when available and theme-aware system colours where the shell does not load those tokens. No assets, dependencies, or duplicate component implementations.
- **Start only during a fresh document parse.** The early inline script returns without arming any timers unless `document.readyState === 'loading'`. It is hidden by default, appears if initialisation is still pending after 150 ms, and is removed on `DOMContentLoaded`. Existing CRS startup renders synchronously in that event; the browser paints once its listeners complete. No minimum display time and no waiting for incidental images or `window.load`. In-page actions (week changes, filters, Livewire updates and soft navigation) must not trigger this overlay. Reloading runs a new instance. A page cannot show its own loader before the server sends its markup.
- **Fail open.** If script is disabled/blocked the hidden overlay stays hidden. Use a 10-second escape timer for stalled startup. While visible the cover intercepts pointer clicks without an action. Dismiss on focus entering a page control so keyboard users never interact behind a cover, and on `pagehide` so a history restore cannot retain it. No scroll lock, no focus trap, no extra history entries. Never print the overlay. Reduced-motion users see a stationary ring and the same label.
- **Verify without database writes.** Check all shell hooks by source, and exercise the production partials in an isolated browser fixture: fast, slow, reload, post-start action, late injection, cleanup, reduced motion, print, and no JavaScript. Verify normal theme and non-CRS fallback colours at phone and desktop widths. Blade compile and project lint/type checks are separate from browser coverage.

## Tasks

- [x] Add the shared Blade markup, styles and initial-document lifecycle; wire it into the document shells.
- [x] Add a database-free browser regression, record the shared UI changelog and run scoped verification. Preserve unrelated work and do not commit or archive without instruction.
