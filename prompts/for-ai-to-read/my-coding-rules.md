# My Coding Rules — READ BEFORE ANY CODING OR DESIGN TASK

> The always-read form of the user's coding rules for `CRS-fedora-backend`.
> Distilled from `CodingMAIN.md §10` (Coding Conventions + UI Design Rules, user-mandated 2026-08-01)
> and `AGENTS.md` standing rules. On any conflict, **CodingMAIN.md §10 wins** — and tell the user
> this file has drifted so it can be re-synced. Last synced: **2026-11-17** (adds: the three replacement pop-ups' shared shape — short tabs, a badge-led strip, a `Days Left` row, one primary that is never `Close`; a list cell prints the code and the type but never the name; the 48×48 floor is a **capability** (`any-pointer: coarse`), not a width, with native `<option>` exempt; one badge geometry; and the **SDD cost cut** — one compact artifact + one review round). Previous sync 2026-11-16: a pending proposal replaces the `Cancelled` word; TODAY lands on today's DAY; a public holiday keeps its classes; the phone band ends at 767 and a label must fit its control; no hover effect on a touch screen.

## 1. UI Design Rules — non-negotiable, every page, every change

> **The prototypes are in the repo: `ui-prototype/`** (since 2026-11-15; they used to sit one level
> above it). They are the picture, and they carry the design intent in **code comments**. Open the
> matching one before designing; in the lane paper, point at it and quote it rather than restating it.
> Only a *decision* change needs the paper edited. Saved live pages need the dev server
> (`<base href="http://127.0.0.1:8000/">`); hand-built previews load `../public/css/theme.css`.

1. **Colors: tokens only.** All colors come from the CSS custom-property set in `public/css/theme.css` (`--color-bg`, `--color-surface`, `--color-primary/secondary/tertiary/error` + their `-container`/`-on-*` variants; defined once for dark + once for light). **NEVER hardcode hex/rgb/rgba** in a page's `@section('page-styles')` — use `var(--color-...)`. A new color needed → add the token to `theme.css` ONCE.
   - Sole sanctioned exception (FOUC guard) in `resources/views/layouts/ui-template.blade.php`: `html.dark { background: #0D1B2A; }` / `html.light { background: #F0F3F7; }` — if the theme bg token ever changes, update BOTH together (grep `html.dark`). No other hardcoded color is permitted.
   - Slot-grid colors fixed token-mapped: Green=`--color-secondary`, Red=`--color-error`, Yellow=`--color-tertiary`, Grey=`--color-outline-strong`, Blue=`--color-primary`.
2. **Same name + same color for the same meaning — everywhere.** The canonical pairs below are the single source of truth: never give a concept a different label or color on another page, never invent a synonym. Identical component = identical class name across pages (`.badge`, `.legend-item`, `.summary-card`, `.filter-select`, `.cell-code`, `.empty-state`, …), defined once in `theme.css`.
   - **One action, one icon** (2026-11-10): the Arrange Replacement action draws the same swap glyph
     everywhere it appears (the ACTION column's primary button, Replacement Details' `#qvArrangeBtn`, the
     modal's `#btnReplaceNow`) — 15 px, stroke 2. A glyph that means one thing must not change shape page to page.
   - **A modal names the subject once and the room once** (2026-11-10): the subtitle owns the subject (no
     `Subject` row), the `Venue` row owns the room with its seats (`B002 — Tutorial Room (35 seats)`), and the
     wording comes from `ModalFacts` — never a copy per builder.
   - **A page's own name is one name in four places** (2026-11-09): tab title, nav label, route (keep the old
     address as an alias) and the `<h1>` — which comes from `partials/ui-page-header`'s `title` argument and is the
     one a rename forgets. The student page is **Class Replacements**, not "Replacement History".
   - **A conflict badge names the KIND, the popup prints the detail** (2026-11-11): tables/phone cards show only
     `Public Holiday` or `Class Cancelled` (detail in the hover); the details popup prints the full
     `Public Holiday — <name>` / `Class Cancelled — <reason>`. The student side does not receive the
     lecturer's cancellation reason.
   - **Every summary card states its formula** (2026-11-11): description first, `+N` explained only where it
     prints. My Timetable and Student My Timetable split **Total Classes** and **Teaching Hours** into
     `finished +pending` (`9+1`, `12+1`) through `{ splitPending: true }`.
   - **One details-popup width: 680px** (2026-11-11/12). The student Class Replacements popup is the staff
     Replacement Details popup — same renderer, same shape: short tabs `Requested` · `Original` ·
     `Class Info` · `Status` (long names stay as each tab's caption; the staff and student pop-ups have
     three until a proposal exists), a facts strip of **one badge-led fact per row** (`Status` on top,
     the reason/conflict at the bottom), the countdown on its own `Days Left` row, and **one filled
     button at most — never `Close`**. `Class Info` holds the people (cohorts, students, and the
     proposer's staff ID + copy-email chip on the PL pop-up). `.modal-tabs` wraps below 520px. Do not
     shave one page's modal narrower.
   - **680 is a ceiling, not a fixed width** (2026-11-14). ONE shared `theme.css` rule sizes every pop-up — no
     page pins its own width. Above 600px: `width: fit-content`, 420px floor, `max-height: 85dvh`; at ≤600px: a
     full-width phone sheet. Variant ceilings: details 680 · guide 520 · summary 420 · Cancel Class 560 (588 at
     ≥1025). Close button 48×48; the phone footer stretches every button; header / scrolling body / footer are
     pinned separately. The grey facts strip never decides the width (`width: 0; min-width: 100%`).
   - **A table cell prints the code and the type, never the name** (2026-11-17). The three list tables'
     Course cell reads `AMSE2003 (L)` on one line; `cell-name` is gone. Request Approval's Staff cell is
     the proposer's **name alone** — the `(staffId)` and the copy-email chip moved to the pop-up's
     `Class Info`, and the column keeps its 600-weight wrapper and its `Staff (Proposer)` header.
   - **Touch is a capability, not a width** (2026-11-17). The 48×48 floor is
     `@media (any-pointer: coarse)`, never a breakpoint; native `<option>` values are exempt. Badges
     speak **one geometry** — `.badge` `inline-flex`, 22px min-height, `3px 10px`, `.badge-sm` 18px —
     and no colour lives in that rule.
   - **A list opened inside a pop-up is never clipped** (2026-11-14): `overflow: visible` while it is open; on
     phones it opens upward inside the sheet. One arrow language inside pop-ups — the `.week-select` chevron at
     a 12px inset, same stroke in both themes.
   - **A card never hides the action it exists for** (2026-11-14). The arrangement Selection Summary
     cannot fold — its chevron could hide the picked slots, the totals and Submit Request. The other two
     cards keep their toggles. A collapsible region may hide reference detail, never the card's action.
   - **A list row is a stack, not a sentence** (2026-11-14). Slot rows read: type + week + date → time
     (`~`) → venue → `CODES (N cohorts)`, badge top-aligned. The bracket counts the cohorts underneath,
     not the distinct codes. Keep `.slot-dd-item-label` / `.slot-dd-item-cohort` (specs click/read them).
   - **One icon home per page** (2026-11-14): glyph strings in one page-level constant (`RA_ICONS`),
     never copied into a second builder.
   - **Phone hides the cards behind one header button** (2026-11-14, lane `summary-cards-button`):
     ≤768px moves `#summarySection` (never copies it) into the shared sheet from `ui-summary-bar`.
     The move is the point — the pages hide that section via inline `display`; ids and card arrays stay.
   - **A sheet is an overlay, not `<dialog>`, when something must open above it** (2026-11-14): top layer
     beats any `z-index`, so lift the upper dialog instead (1200 sheet / 1400 dialog / 9999 tooltips).
     **One Escape, one layer**: capture-phase listener that no-ops while the upper dialog is open, and a
     Tab trap suspended for that time. **A scroll lock is per surface** — never reuse `summary-locked`.
   - **A control hides when its target is hidden** (2026-11-14): read the target's own computed `display`
     on a `MutationObserver` (runtime hides exist), never `offsetParent` (null inside a closed overlay).
     A sheet never prints: `@media print` + `beforeprint` un-relocate + `afterprint` restore.
   - **A cancelled original hides only for its OWN approval** (2026-11-14): its block leaves the timetable
     only when that exact class occurrence's replacement request is **Approved**. Pending, rejected,
     withdrawn/cancelled, auto-rejected and no-request states keep the cancelled block; another
     occurrence's approval never hides it. The server filters the exact source pair before counts and
     layout; stored history, reasons and the approved landing's true span stay unchanged.
   - **A pending proposal replaces the Cancelled word** (2026-11-16): a cancelled block or card whose
     note already says `(Proposed ⏳)` does not also print `✕ Cancelled` — one answer, and the proposal
     is the live one. Only the cancelled word stands down (a plain cancelled block keeps it; a conflicted
     block with a proposal keeps `⚠ Conflict`), on both surfaces (desktop `makeEventBlock()` and
     `TimetableResponsive._card()`). Tips, the details pop-up's Status row and the payload still say
     Cancelled — that is the server's truth.
   - **The timetable's own two rules** (2026-11-16, both found by the user using the pages): **TODAY
     always lands on today's DAY**, not just today's week — the button moves the week while the strip
     keeps the weekday you were reading, so the day has to be put back; and **a public holiday keeps its
     class cards**, with the holiday notice ABOVE them (the notice is additive; a holiday day with
     classes shows both).
   - **Read-only timetable blocks** use the **frozen two-axis language**: `event-mine` / `event-others` / `event-mine-pending` / `event-others-pending` / `event-conflict` / `event-public-holiday`; ownership hint *"thick border (3px) = your classes · thin border (0.5px) = others'"*; tooltips render `name · lecturer · status` via `data-name` + `data-tip2`. **The arrangement grid is the exception since 2026-11-11:** no ownership ring, four-row legend, ownership only in the hover words.

### Canonical legend / status → color map (single source of truth)

Two semantic contexts share one palette — green=free/ok, red=conflict/occupied, yellow=pending, blue=primary, grey=reserved/neutral.

**A. Read-only timetable legend** (block classes in `theme.css`):

| Block class | Fill / border | Meaning |
|-------------|--------------|---------|
| `event-mine` / `event-others` | fill `--color-success-container`; border 3px `--color-success` / 0.5px `--color-outline-strong` | scheduled class (border weight = ownership) |
| `event-mine-pending` / `event-others-pending` | fill `--color-tertiary-container`; border 3px `--color-tertiary` / 0.5px `--color-outline-strong` | awaiting PL approval |
| `event-mine-replacement` / `event-others-replacement` | fill `--color-primary-container`; border 3px `--color-primary` / 0.5px `--color-outline-strong` | approved replacement (the my-timetable replacement hue extended to cohort + venue, user-mandated 2026-10-19) |
| `event-conflict` | fill `--color-error-container`; 3px `--color-error` border | YOUR conflict or public-holiday class |
| `event-public-holiday` | fill `--color-error-container`; 0.5px `--color-outline-strong` border | others' conflict / holiday |

**B. Replacement-arrangement slot grid legend** (booking interface, slot states — four rows since 2026-11-11):

| Label | Token | Meaning |
|-------|-------|---------|
| Available | `--color-success-container` (green) | satisfies all constraints |
| Your Current Selection | `--color-primary-container` + `--color-primary` border (blue) | active pick |
| Pending | `--color-tertiary-container` (yellow) | waiting for approval; no ownership ring |
| Conflict | `--color-error-container` (red) | cannot book; no ownership ring |

The **cell's** hover label names the *reason* (`Venue Conflict`, `Cohorts Conflict`,
`Your Conflict`, `Your & Cohorts Conflict`, `Your Pending`, `Other Pending`) — chosen by one
resolver (`classifyState()` in the page script) from the busy rows' `mine` + `arms` and the grid's
`status 1`. The legend has **four rows and no ownership-hint line**; ownership is words only. Venue
and Cohort keep the 0.5px hairline and their own legend line. The words are a real
`<span class="cell-state-label">` in the cell (2 lines, 11 px), never the CSS overlay.

**C. Request-history status badges** (`.status-*`):

| Label | Container tokens |
|-------|------------------|
| Pending | `--color-tertiary-container` / `-on-tertiary-container` |
| Approved | `--color-secondary-container` / `-on-secondary-container` |
| Rejected | `--color-error-container` / `-on-error-container` |
| Cancelled | `--color-surface-variant` / `-on-surface-variant` |
| Completed | `--color-primary-container` / `-on-primary-container` |

**D. Day-countdown bands** (`.urgency-*` — `theme.css`, one rule for both pages):

| Band | Token | Meaning |
|------|-------|---------|
| `.urgency-high` | `--color-error` (red) | past or `Today` |
| `.urgency-mid` | `--color-warning` (amber) | 1–7 working days left |
| `.urgency-low` | `--color-success` (green) | 8+ working days left |

The band is chosen by `urgencyBandClass(days)` in `ui-common.js` — never by a page. Words:
`Today` · `1 Working Day Left` · `N Working Days Left` · `Overdue (N Working Day Ago)`;
working days = Mon–Fri minus the timetable's holidays. **Placement:** the countdown is its own
line under the date (date / urgency / time) in the table columns, and **its own `Days Left` row
under `Day & Date`** in the three replacement pop-ups (2026-11-17, task 10 — this supersedes the
bracketed `9 Nov 2026 (1 Working Day Left)` form for those three; the words and colours did not
change, only their home). The student page hides that row once the row is approved or completed:
a solved class is not late. A pending request also shows
the make-up countdown on the requested date; approved/completed print `—` in the table.

Adding a new status/legend item = **ONE row** in the relevant table above + **ONE class** in `theme.css`, then reuse it everywhere.

**`Class Cancelled` is grey, never red** (2026-11-15, user): `.badge-cancelled` takes the same
pair as `Cancelled` above (`--color-surface-variant` / `-on-surface-variant`) — the chip My
Replacements already prints. Red is **Public Holiday**'s and **Conflict**'s; a third meaning
would blunt it. `theme.css` has no `.badge-cancelled` skin yet — that line is owed, and it
copies `.badge-reason`, not `.badge-conflict`.

3. **Utilise OOP concepts** (§2 below): no copy-paste — reuse layout / partials / shared modules.
4. **Minimise plain text, maximise icon buttons.** Icon buttons for self-evident actions (edit ✎, cancel ✕, approve ✓, view 👁, chevrons ‹ ›, sort ▲▼, theme-toggle, notifications) with `title`/`aria-label` for accessibility; visible text only for page title, table headers, status badges, and the key data. Reuse the inline SVG set in `resources/views/flux/icon/` — no ad-hoc SVGs per page.
5. **Don't overwhelm — detail goes in modals.** Page surface = grid/table + filters + summary cards + primary actions. Anything "nice to know" rather than "need to scan" opens in a modal behind an icon button, never inline.
6. **Promote-on-3rd-duplication (DRY/OOP).** A markup block / CSS class / JS helper identical across 3+ pages → promote to `resources/views/partials/`, `theme.css`, or `ui-common.js` and refactor the duplicates away. Record every promotion in the SDD `design.md` "Promoted to shared" section.
7. **Minimise steps — fewest clicks.** Pre-select sensible defaults; no page-hopping for a single task; >~3 clicks → rethink the flow.
8. **Confirm critical actions, and say when it is final.** Delete / submit / cancel / approve / reject → confirmation popup BEFORE executing. A decision that cannot be taken back also carries the shared sentence **"This action cannot be UNDONE."** — one partial, `resources/views/partials/ui-irreversible-line.blade.php`, included by the Approve, Reject, Cancel Request and Cancel Class modals. Reversible actions do not get it. **Cancel Class wears the SHORT form** (user 2026-11-10): the same partial's opt-in `compact` arm prints **`CANNOT UNDONE`** in the modal FOOTER, right-aligned above Yes, and only while Yes is armed — the other three keep the long sentence. **The modal can also cancel the whole day** (2026-11-11): the optional block ticks every class the lecturer teaches that day; one transaction cancels the set, closes pending/approved requests and releases slots; the make-up block is a note, never a tickable row; the single-class path stays unchanged. **Cancel Class acts on what was clicked** (2026-11-14): an approved replacement is cancelled by its own request plus the shown landing day, never by re-cancelling its already-cancelled source; the success list and count name only what the server actually saved.
9. **Mobile responsive on every page** (≤768px breakpoint): nav drawer, card layout for tables, 2-col summary cards, flex-wrap legend, bottom-sheet modals, swipe week navigation, `clamp()` typography, safe-area insets, full-width inputs, viewport meta with `viewport-fit=cover`. Shared CSS in `theme.css`, JS helpers in `ui-common.js`. **Touch targets are 48 × 48px on touch-capable devices only** (2026-11-15, user): gate on `@media (any-pointer: coarse)`, never on width, so a touch laptop or an iPad Pro at ≥1280px still qualifies while a mouse desktop keeps its compact geometry unchanged. Grow the real hit box, never invisible overlapping padding; day chips scroll rather than shrink; type sizes are untouched. **No hover on a touch screen** (2026-11-16, user; this rule is for EVERY page, not just the timetable prototypes): every hover style lives inside `@media (hover: hover) and (pointer: fine)`, and `theme.css`'s own `:hover` rules are neutralised for `@media (hover: none)` — week arrows, print, week select, Today, theme toggle, bell, nav + drawer, modal buttons, table cells, day columns, day badges, event blocks and summary cards. A tap must never leave a hover look behind. Focus styles stay exactly as they are (focus is not hover), so keyboard and screen-reader affordances are untouched, and a hover-only tooltip stops listening to pointer events on such devices while `focus`/`focusin` still shows the same tip. Reference implementation: `ui-prototype/Cohort timetable/cohort-timetable-responsive-preview.html`. **`/replacement-arrangement` uses its dedicated phone day view** (2026-11-12): one day at a time, compact weekday/date picker, shared bottom-sheet frame, fixed action footer; desktop keeps the grid. Do not fork that page's mobile layout into another page.
   - **A floating box stays inside the window** (2026-11-14). Any box floating over the page needs a width
     ceiling (`max-width: min(340px, calc(100vw - 24px))`) and JS that clamps it 8px inside every edge, opens it
     ABOVE the anchor when there is no room below, re-places it on `resize` (after layout), and hides it when a
     pop-up opens over it. Measure it at `left: 8px` first — measuring at the final spot loops and ends on the edge.
10. **Toast bar for critical actions.** Bottom-left toast with the success message, auto-dismiss after **5 seconds** — `toast.show(message, undoCallback, duration)` in `ui-common.js`, CSS in `theme.css`. **Undo is offered only where the action is genuinely reversible** (hiding a notification, clearing a selection). **Cancel Class is FINAL** (user ruling 2026-11-05: *"i give up all UNDONE function"*) — no undo button, no undo callback, no server undo route; the confirmation itself is the receipt. The cancellation reminder is **one-shot**: it may return on ONE later page load, never on every load, and a `?blocked=` arrival speaks first (its own message wins; the reminder keeps its turn for the next load).
11. **Dates and times speak one format — already shipped, keep it.** Date `5 Nov 2026` (no leading zero, day first); time `2:00 PM`; range `2:00 PM ~ 4:00 PM` (the tilde is the joiner; a hyphen is acceptable but never mix joiners in one element; the en dash `–` is not a range joiner). Day word `Thu` in compact lines (table cells, cards, chips, picker labels, tooltips) and `Thursday` in prose (sentences, questions, toasts, expanded modal rows). The 24-hour grid hour axis is a scale and stays 24-hour; notification tooltips stay short (no year). Emails carry the full date + 12-hour range (`Mon, 9 Nov 2026, 1:30 PM ~ 3:30 PM`) via `ReplacementRequestMapper::mailSchedule()`. Full audit + batch log: `docs/date-time-format-audit-2026-11-07.md`. New surface → use the standard, never invent a fourth shape.

**Pop-up footers.** **`Close` is never the filled button** (2026-11-15, user) — closing is not an
action worth the fill, so a footer with no real action shows one quiet outline `Close` and a
footer with an action fills the action. Covers all five details/class pop-ups (the two
timetable class ones and the three replacement ones). This reverses the 2026-11-14 "Close
fills when it is alone" rule: delete any `is-primary` toggle on a Close, never re-add it.

## 2. OOP at every layer (FYP rubric evaluates this)

- **Inheritance** — every page `@extends('layouts.ui-template')` filling `@section('content')`, `@section('page-styles')`, `@section('page-scripts')`, `@yield('title')`. Eloquent models extend `Model`; `User` extends `Authenticatable`; middleware extends base classes; migrations use anonymous `class extends Migration`.
- **Composition** — Blade partials via `@include`: `ui-nav-bar` (with `activeNav`), `ui-summary-bar`, `ui-page-header`, `ui-week-nav` (incl. `showPrint`, opt-in `showEarliestBtn`), `ui-guide-block`, `ui-legend-bar` (incl. `ownershipHint`), `ui-empty-state`, `ui-grid-table`, `ui-class-detail-modal`, `ui-cancel-class-modal`, `ui-today-btn`, `ui-venue-dropdown`. (`ui-logout-modal` was deleted for good on 2026-11-10 — the logout buttons submit `#logout-form` directly.)
- **Encapsulation & DRY — shared homes:**
  - `public/css/theme.css` — ALL shared CSS (page-specific styles stay in `@section('page-styles')`).
  - `public/js/ui-common.js` — shared JS helpers (`buildTimetableGrid` two-axis default rendering + span coalescing, `WeekNavigator`, `computeSummary`, `buildReplacementNote`, `openClassModal`, `CancelClass`, `toast.show`, theme helpers).
  - `public/js/mock-data.js` — `window.MockData` single source of truth. Treat it as **read-only** (`slice()`/spread before mutating); new data = ONE new section in `mock-data.js`, never an inline page dataset. Real-data pages override `MockData.currentUser` / semester / holidays from the server payload.
  - **One flash mechanic, tones — never a second animation.** `flashRowPulse(el, tone)` in
    `ui-common.js` is the only highlight: green (Earliest bookable / Notifications / Go to My Timetable /
    after-submit `?new-req=`), blue (Today column) and `'warning'` (the just-cancelled row,
    `bookable-flash--warning`). New highlight → a tone on this function + a CSS arm, never new JS.
  - **A cancelled request is displayed as "no active request", never as its old proposal** (user
    brief 2026-11-06). `ReplacementHome::buildRow()` flips an owner-cancelled row to the no-request
    state (Need to Arrange badge, em-dash REQUESTED cell, no Proposed tab) — the RECORD stays
    `cancelled` with its audit and the release. Normalise in the payload, not in three JS branches.
    The page's status filter therefore has **no Cancelled option** any more, and a filter saved before
    the removal is mapped onto Need to Arrange at restore.
  - **A week filter says WHICH weeks it means — the two pages mean different ones** (user
    2026-11-07; labels re-worded to **SLOT** on 2026-11-10). My Replacements = the **original slot**
    week: chip `Original Slot Week: …`, option `All Original Slot Weeks`. Request Approval = the
    **requested slot** week (the slot being approved): chip `Requested Slot Week: …`, option
    `All Requested Slot Weeks`, and its status column header reads **REQUEST STATUS**.
    `isInWeek(value, week)` filters whatever date the page hands it — `classDate` on one page,
    `replacementDate` on the other; never swap them. One builder of an "all" option:
    `populateWeekSelect(sel, { includeAll, allLabel })`.
  - **A JS-owned control must survive a Livewire round-trip.** A page component's re-render morphs the
    DOM from the server's HTML; anything the server renders EMPTY but JavaScript fills (the week
    selects, `#filterChips`) is deleted by that morph. Never park state there without a guard: the
    week selects are snapshot+restored around `pageLivewire().call()` by
    `withWeekLivewireGuard()` in `ui-common.js` (2026-11-06 — the blank-Week bug). If a restore must
    land before the caller's `.then()` (because that `.then()` reads the value), do it there, not in a
    `setTimeout`.
  - **A page function used by an inline `onclick=` in a shared partial must be exported on
    `window`** (`window.closeSlotWarning = closeSlotWarning;` beside the existing exports near the
    end of the page's `DOMContentLoaded` block). The page script runs inside that closure, so only
    the explicitly exported names are reachable from the partial's markup — the symptom is a modal
    that opens but refuses to close with *"… is not defined"*.
  - **A notification row's tooltip comes from ONE composer.** `App\Support\Notifications\NotificationTip`
    decides the kind from the tile `type` + stored title and prints the shared label set (Subject /
    schedules / `Rejection Reason` / `Reason` / `Request ID`), holiday-first reason in the Original
    line's parentheses, `Rejection Reason: Automatically Rejected by System` when `approver_id IS NULL`,
    students without the Staff lines, and the legacy `title — body` only for an unknown kind. New kind →
    a branch there + one receipt, never a page-local tip.
  - **The arrangement grid has no ownership ring (2026-11-11).** Colour alone says "cannot book":
    amber = pending, red = conflict; there is no 3px "yours" border and no "thick = yours" legend
    line. Ownership is **data** in the hover words only (the busy tuple's 6th key `mine`, the venue
    payload's `status 3` vs `4`) — never the holder text, never the colour. Rows that are the same
    fact are merged in the payload so the tooltip keeps one block. The legend has four rows
    (Available / Your Current Selection / Pending / Conflict); a swatch must carry the real cell
    class, or it will drift from the grid. Venue and Cohort keep the 0.5px hairline.
  - **A `data-tip` is TEXT, not HTML.** The shared engine (`initDataTipTooltips` in
    `ui-common.js`) sets `textContent` and switches to `pre-line` when the string contains a
    newline, so a multi-line tooltip is `"line one\nline two"` — a `<br>` prints literally. Keep
    the copy in ONE server-side source (a status tip belongs in
    `App\Services\ReplacementRequestMapper::statusTip()`), never a page-local copy.
  - **NEVER** copy-paste nav bar, tables, or helpers into a new page.
  - Theme toggle: `localStorage('theme')` = `dark`/`light`, `<html class="dark">` default; login pages use `.login-theme-toggle`.
- **No business logic in controllers/views** — core logic lives in service classes (NFR 5.3): `App\Services\MatrixIntersectionEngine`, `App\Services\OCCValidator`.
- **No new dependencies** — reuse Flux / Livewire / Tailwind + `theme.css` + `ui-common.js`.

## 3. PHP / Laravel conventions

- PSR-4 (`App\`); anonymous classes for migrations; `protected function casts()` for attribute casting.
- Route model binding; Eloquent relationships typed with return types + PHPDoc.
- Role gating follows the existing middleware pattern (`CheckRole`, `CheckPl`) — no new gating styles.
- **A request keeps its own length.** A replacement slot is a 30-minute cell, and the release
  actions (reject / cancel / auto-reject) delete the junction rows that recorded how many cells a
  proposal covered. `replacement_requests.replacement_span` stores the width at submit and
  `ReplacementRequestMapper::spanFromAnchor()` is the ONLY place that turns a junction-less
  request into a time range (a null width = the legacy single cell). Never rebuild that shape in
  a second place — a duplicate is exactly what kept printing `11:00 AM ~ 11:30 AM` for a 2-hour
  rejection after the fix shipped.
- **A rule the page enforces must also exist in the action.** The browser is a convenience; the
  server is the truth. TWO rules were page-only until 2026-11-06 and both now live in
  `SubmitReplacementRequest`: FR 2.17's 3-working-day notice (`slot_too_soon`, on
  `App\Support\WorkingHours`) and D2's holiday landing rule (`holiday`). New gate → the action, the
  page copy, and one test; `tests/Feature/SubmitGatesTest.php` is that file.
- Layout by convention: Fortify actions in `app/Actions/Fortify/`, concerns/traits in `app/Concerns/`, Livewire components in `app/Livewire/`.
- **Quality gates before finishing any PHP-touching task**: `composer run lint:check` AND `vendor/bin/phpstan analyse --memory-limit=1G`. **NEVER** `composer run types:check` (crashes at the default 128M).

## 4. Naming

- Blade templates: `kebab-case-UI-design-template.blade.php` for UI mocks; `layouts/ui-template` for the real layout.
- Tables: `snake_case` plural; models: `StudlyCase` singular.
- CSS classes: semantic kebab-case (`.col-code`, `.badge`, `.summary-card`, `.filter-select`).
- Service classes: `StudlyCase` in `App\Services\`.

## 5. Git & commits

- Primary working branch: **`fedora-backend`**. Conventional commits only: `ui:`, `feat:`, `fix:`, `refactor:`, `oop:`, `style:`, `docs:`, `test:`.
- Never commit secrets.
- **Push ONLY when the user explicitly says "push"** — `origin` (`fjing03/CRS-fedora.git`) is the only push target; `upstream` is PULL-ONLY. Verify `git remote -v && git branch --show-current` before any push.
- Every change runs through SDD: `.sdd/changes/<change-name>/` (`proposal.md`, `design.md`, `tasks.md`, `review-log.md`) → verify → archive to `.sdd/archive/`. **No proposal, no change** — and review gates are honest (a real reviewer round or an explicitly logged user waiver; never self-declare frozen).
  - **Small-change exemption (user, 2026-11-14).** A change may skip the lane when
    ALL of these hold — it is about blast radius, not line count:
    1. **Confined** — every hunk touches copy, markup or CSS whose consumers you
       can name and count (one component, one page). A shared file is allowed
       only when the hunk sits inside a selector/scope with a single consumer.
    2. **No logic** — no JS state machine, no Livewire/PHP behaviour, no DB,
       schema or migration.
    3. **Undoable** — a single `git revert` restores the prior behaviour.
    4. **Not a pattern** — it does not create something a 3rd page would reuse
       (that would trigger promote-on-3rd-duplication, which always needs a lane).
    5. **User says go** — the exemption is granted per change, not assumed.
    Everything else gets a lane. "It looked small" is not criterion 1.
  - **SDD cost cut (user, 2026-11-17).** A lane may write **one compact artifact** — proposal +
    decisions + acceptance criteria + tasks in a single file — and run **one review round** per task
    instead of one per stage. Specs and tasks fold together when the design is already frozen; the
    review is still a real reviewer round, never self-declared. Task 12 (`table-column-trims`) ran this
    way: one combined `spec-and-tasks.md`, one round, three wording fixes.
- **After a hunk-wise commit, diff the index against the worktree for every lane file** (2026-11-14).
  Staging selected hunks out of files that also hold another session's work is the right move, but a
  hunk filter keyed on a marker string silently drops the hunks that carry no marker — one lane's
  keydown/mouseout delegations were committed missing this way, and only `git diff` after the commit
  showed it. `git diff --stat` for your files must be empty of YOUR lines before you call it done; if a
  line of yours sits on a line another session rewrote, build the index entry from `HEAD` + your change
  (`git hash-object` + `update-index --cacheinfo`) instead of committing their half.

## 6. Hard session-ops absolutes live elsewhere — obey both, don't duplicate

The demo-DB sanctity rules (never re-seed `class_replacement_fresh`/`class_replacement_viva`; **`class_replacement_testing` is protected manual data since 2026-11-14 — never reset/reseed/RefreshDatabase or run writing fixtures there without permission; refresh tests use a separate verified PostgreSQL instance with the same literal DB name**; **⛔ never `--env=testing` any destructive command — no `.env.testing` exists, it silently boots `.env` = the demo DB**; **snapshot law: verified `pg_dump -Fc` before any demo-DB write and after any demo-worthy milestone**; every demo-DB edit user-gated + logged in `docs/demo-db-data-changes.md`; **schema migrations are additive-only on the demo DBs — snapshot → rehearse on `class_replacement_testing` → print the target → plain `migrate` (fresh, then viva) → row-count receipt**), the ⛔TC70 `--grep-invert` guard, **the fail-closed Playwright write-guard (`tests/helpers/receipt-target-guard.ts`: a writing spec refuses to run unless `CRS_MODE=testing`, `CRS_BASE=http://127.0.0.1:8030` and `CRS_ALLOW_SQL=1` are exactly right — never loosen it, never add a soft skip; it checks flags only, not which DB cluster `:8030` uses — verify the connection separately)**, the separate **PHP race harness** (`tests/Feature/CancelledSlotConcurrencyTest.php` and `tests/helpers/cancelled-slot-concurrency-worker.php`) accepts `class_replacement_testing` **or** a throwaway `crs_scratch_*` database and refuses a demonstration database by name; the Playwright guard is unchanged (owner ruling 2026-11-29), the stale-cache restart (**`scripts/dev-serve.sh [port]`**; never `pkill -9 php`, never one combined kill-and-serve string), the port map (`:8000` dev · `:8001` viva twin · **`:8030` = the user's manual testing lane on `class_replacement_testing`, leave it running and never reseed it**) + re-login 5770, honest zeros, and the after-UI-change changelog requirement are owned by **`AGENTS.md`** + the pi skill **`crs-workspace`** + **`CodingMAIN.md` §4 Database safety** — read those too before acting.

## 7. How to talk to me (every session)

- Use simple, everyday English; avoid unnecessary technical terms and long explanations.
- When I must decide: explain it in plain terms, list the options with their main risks and benefits, and recommend one if appropriate — phrase the question as **"So the question in plain terms: …"**.
- Ask one clear question at a time, and do not proceed with an action that needs my approval until I confirm.
