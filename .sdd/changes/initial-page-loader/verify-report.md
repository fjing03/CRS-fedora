# Verification — Initial page loader · 2026-11-20

**PASS, scoped.** Both compact SDD tasks complete. The active document shells include one loader before body content and use the same head styles. The component uses built-in browser lifecycle events only; no Livewire action handlers, data, routes, timetable copy, or prototype changes.

- `npx playwright test tests/initial-page-loader.spec.ts --project=chromium --no-deps`: **6 passed**. The browser used a network-intercepted fixture with the production loader partials, not a running CRS DB. The tests cover shell wiring, normal and reduced motion, phone and desktop sizes, light and dark palettes, slow and fast initial startup, late script injection, in-page interaction, reload, pagehide, escape timeout, print, and no JavaScript. A held image proves the loader does not wait for `window.load`.
- HTTP smoke using `scripts/dev-serve.sh 8094`, in-memory SQLite, and array sessions/cache: the welcome page, both role login pages and forgot password returned HTTP 200 with the shared loader and head styles. The isolated server was stopped afterward. No authenticated database-backed routes or writing browser suites were run.
- Blade compilation, Pint, PHPStan (1 GB), inline JS parse and `git diff --check` passed.

No database changes, commit or archive. The browser test covers late-script behavior, not an authenticated end-to-end Livewire navigation.
