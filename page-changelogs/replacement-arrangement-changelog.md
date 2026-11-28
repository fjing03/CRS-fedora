## 2026-11-27 — show the occupied-slot warning as a modal

When a slot from Venue Timetable is already occupied, Replacement Arrangement now opens **Slot no longer available** instead of showing the red banner. The warning names the venue, date and time. **Close** sits at the bottom left and leaves the lecturer on the same grid without selecting or booking anything. The other arrival reminders stay inline.

## 2026-11-27 — six entries in the arrangement legend

The desktop legend now shows one row where there’s room, in this order: **Available**, **Your Current Selection**, **Your Conflict**, **Your Pending Request**, **Student or Venue Conflict**, **Other Staff Pending**. It wraps on narrower screens. The separate “Stronger fill” note is gone; the **Your Conflict** and **Your Pending Request** swatches show the existing stronger red and amber beside their labels.

**Your Conflict** says “You already have a class at this time. You can’t book this slot.” **Your Pending Request** says “One of your replacement requests is waiting for approval in this slot. You can’t book it.” **Student or Venue Conflict** says “The students already have another class, or the venue is already booked.” **Other Staff Pending** says “Another lecturer’s replacement request is waiting for approval. It either overlaps your students’ timetable or is holding the selected venue for this time. You can’t book this slot.” The phone’s **Colours & borders** sheet lists the same six entries with visible descriptions. No grid states, colours or booking rules changed.

## 2026-11-27 — use “Student Conflict” on the arrangement page

The grid and phone day view now say **Student Conflict** instead of **Cohorts Conflict**, or **Your Class + Student Conflict** when both apply. The cell tooltip and legend use the same student wording. This is a user-approved copy-only change; the colours, conflict checks and booking rules are unchanged.

## 2026-11-27 — the legend shows which fills are yours

The desktop legend bar and the phone’s **Colours & borders** sheet now show the stronger amber and red next to “Stronger fill = your pending requests or conflicts involving your classes.” The four status swatches keep their existing fills. No booking rules or borders changed.

## 2026-11-27 — your pending slots and conflicts stand out

Your pending slots use a stronger amber, and conflicts involving your own classes use a stronger red, on the grid and in the phone day view. The grid still says **Your Pending**, **Your Conflict**, or **Your & Cohorts Conflict** on hover. The phone view shows those words on the row.

Other slots keep their existing fills. The four legend entries and border styles stay as they were; the Pending and Conflict descriptions now explain the stronger fills. What you can book is unchanged.

## 2026-11-27 — a week with no free cell now says so

The grid answered "nothing is available this week" with silence. Every cell read as taken and the
reader had to infer the state from the absence of green — the one promise in Chapter 1 §1.1.1's
third check that had no surface of its own.

A line now sits between the setup cards and the timetable, so it is read before the empty cells are:
**No common free slot this week. Try another week, or another venue.** It borrows the grey box the cancel modal and the submit review already use
(`--color-surface-variant`, `--radius-sm`, 10 × 12px), so it reads as a note and not as an error.
It appears only when the grid has cells and **none** of them is selectable, so a page with no
subject chosen yet stays clean, and it clears itself the moment a free cell returns. `role="status"`
announces it when it appears. No new colour, no new font size step, no new dependency.

It follows the DOM rather than any one call site, because the grid is rebuilt on a week change, a
venue change and a venue re-filter — one `MutationObserver` per grid wrapper, guarded so a Livewire
re-morph cannot stack listeners.

Receipt: `tests/arrangement-no-free-slot-note.spec.ts` — hidden with free cells, visible when none
is free, hidden again after one returns. No seeded week has zero free cells, so the trigger is
reached by a disclosed client-only class swap in the open page, the same technique
`timetable-responsive.spec.ts` item 11 uses for the empty week. No database write.

**Seeing it by hand.** Open `/replacement-arrangement?session=1&week=12&from=my-timetable` as staff
`4363`, pick **Week 12** in the Week control (the page opens one week behind the URL), then run this
in the browser console:

```js
document.querySelectorAll('#tableBody .cell-content.cell-available').forEach(c => c.classList.remove('cell-available'))
```

The line appears under the setup cards; refresh to clear it. Nothing is saved. Checked on
2026-11-27 against all 102 classes in the manual box (`class_replacement_manual`, `:8031`), weeks
1–14 — 1,428 class/week pairs in all: not one is empty, and the emptiest still offers 16 bookable
one-hour slots (class 101, week 14). Saturday is always open, so the note cannot be reached by
clicking alone; it takes a holiday week plus a venue closed at weekends to occur for real. The note
is a safety net, not a routine message.

## 2026-11-20 — the timetable starts higher on tablets

From 769 to 1100px, the setup cards sit two per row instead of stacking. Without an original slot, the empty Class Details card stays out of the way and Selection Summary spans the row. At 1024×768, the timetable header and part of the first day are visible without scrolling. The phone sheet and wider desktop layout are unchanged.

## 2026-11-20 — the submit confirmation reads as facts, not a sentence

“Submit Replacement Request?” reviewed the block in a single 13px line —
`B010 · (Week 4) Fri, 27 Nov 2026, 2:00 PM ~ 3:00 PM · 2 slots` — that wrapped wherever the box ran
out of room, so the venue, week, date, time and length had to be picked apart by eye at exactly the
moment the lecturer checks them. The block is now **six facts on six rows**: Course, Venue, Week,
Date, Time, Slots, each with the page’s own 13px stroked icon, a fixed 62px label column, and every
value starting on the same x. Course is new to the review (the subject is what the request is filed
against); week and date are separate rows; the range uses an en dash and the length keeps the
summary card’s own wording, `4 slots (2 hrs)`.

The bordered, 200px-tall scroll box that held them is gone, but the facts do not float loose either:
they sit in the **same grey box the “Cancel this Class?” modal uses** (`var(--color-surface-variant)`,
`--radius-sm`, 12 × 14px), so a confirmation screen looks like a confirmation screen in both modals.
Two saved blocks get two boxes instead of a scroll area inside the pop-up’s own scrolling body. Rows
share a 20px line box, so icons, labels and values sit on one optical line, with a single 6px beat
between the slot’s identity (course, venue) and its schedule (week, date, time, slots). There is no
border of its own and nothing width-gated: checked at 320, 390, 768, 1024 and 1280 in light and dark,
the widest value (`10:00 AM – 12:00 PM`) stays on one line inside the 420px dialog and the full-width
phone sheet, and the 2-block case needs no inner scroll.

The submission path is untouched: same values from the same sources, same “Yes, Submit Request” /
“No, Keep My Selection” pair, same Livewire call, same guards. `RA_ICONS` gained `course` (an open
book) and `date` (the week calendar marked with the day’s dot) in the existing 13px /
`currentColor` / `stroke-width: 2` vocabulary.

## 2026-11-26 — clearer venue rules wording

**Venue rules** now names the class it describes as the **Original class**, with the weekday and date, so the date is not mistaken for the replacement being arranged. Each verdict names the class's own session type, and the room's list reads **Standard types for this room** instead of a second use of “default”. Capacity states the arithmetic — room seats, class size and the difference — rather than an “enough seats” verdict. The scope line moved under the class and now names what the tab leaves unchecked: free times, lecturer clashes and cohort clashes.

## 2026-11-18 — explain the selected room in the guide

**How to use this page → Venue rules** explains the current room’s default session types, any programme restriction, and seat capacity. Once an original slot is chosen or validly pinned, it explains permission and capacity for that exact class. It does not check whether a replacement time is free, change the venue list, or touch an unsent selection. On compact phones the arrangement footer no longer extends past the viewport and pulls the guide sheet sideways.

## 2026-11-18 — final guide polish

The tabbed guide uses a consistent stroked Close icon. Its redundant tooltip no longer covers the icon when the guide opens. The entrance and control transitions are skipped when the device requests reduced motion. Guide wording, controls and legacy guide behavior are unchanged.

## 2026-11-18 — phone guide touch and reading layout

The two tabs fill the phone sheet’s width with equal tap areas. Guide prose is 16px at default size, and longer tab labels can wrap. The pinned footer handles the home-indicator inset once, and the automatically focused header Close no longer shows a tooltip on touch-first phones. Desktop and legacy guides are unchanged.

## 2026-11-18 — clearer getting-started instructions

The four steps now tell the lecturer to check the original date, count weekdays that aren’t public holidays, look for the full selected block, and distinguish **Submit Request** (review) from **Yes, Submit Request** (send). The approval deadline, other tabs and booking behavior are unchanged.

## 2026-11-18 — guide typography

The guide keeps the system typeface. Its title leads more clearly, prose is 15px at default text size, and inline emphasis is lighter than the numbered and reference headings. Tables stay compact at 14px, with shortcut keys in the same family. Text wraps within the existing reading pane, and wording and controls are unchanged.

## 2026-11-18 — guide layout on short screens

The title, tabs, reading pane and Close now share one horizontal inset. The note after submission has more separation from step 4. On short phones and in landscape, the guide uses more of the available height and tighter padding so more text fits without shrinking the controls. Wording and behavior are unchanged.

## 2026-11-18 — shorter Getting started guide

The default tab now gives four short steps, with the three-working-day notice and three-working-hour approval deadline still in view as part of the guide. Booking details and troubleshooting are grouped in **Full reference**. The modal controls, Shortcuts tab and booking behavior are unchanged.

## 2026-11-18 — mobile guide shows only the two reading tabs

**Shortcuts** is hidden in the mobile timetable, where the grid keys do not run. It remains available in desktop view, including on a touch-capable laptop. If the window narrows while Shortcuts is open, the guide switches to **Getting started**.

## 2026-11-18 — keyboard shortcuts in the page guide

The guide now has a **Shortcuts** tab with the desktop grid keys. Pressing `?` in the desktop timetable opens that tab directly instead of opening a separate overlay. The help button (including Enter or Space on it) still opens **Getting started**. The keyboard shortcut stays inactive in mobile view and in text fields or dropdowns. All three tabs fit at 320px with touch targets of at least 48px.

## 2026-11-18 — two-tab “How to use this page” pilot

The question-mark button now opens **Getting started** and **Full reference** instead of expanding the old inline help. Each open starts at the top of **Getting started**. The tabs and Close stay visible while the guide scrolls. The guide keeps booking shortcuts from firing behind it; the separate keyboard-shortcuts overlay is unchanged.

This pilot uses the approved Arrangement wording and changes no booking rules. Only Arrangement opts in. The read-only Playwright receipt passed **9 checks**, covering desktop and touch phones at 390px and 320px in both themes, keyboard isolation, and both legacy guide layouts. Rollout to the other seven pages awaits approval.

## 2026-11-17 — the empty Class Details column is gone, and the schedule takes its space

At rest — no course, no slot — Class Details held a full `5fr` column (248px at 1440, 294 at 1280)
to say one sentence, while the Replacement Schedule — the card whose content actually grows — was
squeezed to 397px. A quarter of the top zone bought nothing at the moment the lecturer is deciding.

Now the empty card is **hidden** at `>=1101px` and its neighbour **spans the vacated tracks**. Hiding
alone is not enough and was measured: a hidden grid child leaves its track standing, so the survivors
re-flow into the wrong columns (replacement into 248px, the Summary into 397px, the 280px column empty).
One rule — `grid-column: 2 / 4` on `#classDetailsCard + section` — covers tracks 2–3 in both bands
(`8/5/7` at 1101–1319 and `8/5/8/280` at `>=1320`) and in the `conflict-collapsed` variants for free.

Measured at 1440, before → after: Class Details `248 → 0` · Replacement Schedule `397 → 657` ·
Selection Summary `280` at the right edge, unmoved · `document.scrollWidth` unchanged at 1024 / 1101 /
1280 / 1440. The track template is untouched: **no new grid template, and no JavaScript** — the card
already carries `has-slot` from the existing refresh.

The hint moved rather than disappeared. `#detailsEmpty` now lives under the Course field in the
Conflict Schedule card, keeps its id (so the same refresh drives it), and is reworded because it
promised a panel that is now invisible at rest: *"Class details appear once you pick a course and
slot."* It hides exactly when the card appears.

Deliberate, per the owner: the widened controls keep their full width (a menu 657px wide for
"B103 — 35 seats" is loose, but capping it would add a rule and a ragged band for no function), and
the uneven top row — 397 against 657 — is the intended shape. Below 1101px and on the phone day view
nothing changes; the phone already hid this card when empty.

Receipt: `tests/top-zone-round2.spec.ts` 14/15 — the empty state shows three visible panels, the card
hidden, the hint visible from its new home, the schedule spanning `track2 + track3 + 12px` (>=600), and
the `+ section` document order pinned so a markup reorder fails loudly; a picked slot brings the card
back and retires the hint. **15/15.** `selection-summary-collapse` and `session-arrival-pin-guard` 7/7.

That spec's last test was red before this lane and had gone stale rather than broken: it asserted the
venue *timetable* page's dropdown columns were *not* 150px, but when that page was ported to its
responsive layout (`e386106`) it adopted the same 150px columns behind its own wrapper
`.semester-bar--venue`. Both pages now draw 150px, each scoped to its own page — so the test now
asserts the scoping in both directions (each page's wrapper is absent on the other, and neither rule's
selector matches there) instead of the number.

## 2026-11-17 — the grid says when the week continues

At 1440 the grid is 1976px wide inside a 1390px card: 586px of the week sat off to the right
behind a clipped `15:00 / 16:00` header, and Chromium's overlay scrollbars take no space, so
nothing on screen said so. The user's ruling: **keep the density, make the hidden part obvious.**

So the grid partial now ships a small chevron pill at the edge the content runs off, with a
40px fade behind it. It appears only when there is something hidden on that side, flips to the
other edge once you scroll, and disappears at the end — a fact about the grid, not decoration.
It is `aria-hidden`, `pointer-events: none` (never a target) and hidden in print, along with the
fade. No cell resized, no column removed, no new dependency, tokens only.

Receipt: `tests/grid-scroll-cue.spec.ts` 4/4 — shows when it should, hides at the end, silent on
a grid that fits, and absent in print.

## 2026-11-14 — the commented-out summary block is gone

The page carried a `{{-- Summary Bar — commented out for now … --}}` copy of the five-card summary
include (and the only place its ids `#sumTotal` / `#sumAvailable` / `#sumPending` / `#sumUnavailable`
were ever rendered). Removed at the user's instruction so nobody mistakes it for a live plan. Nothing
changed on screen — it never rendered, and the page is verified 200 / zero page errors / 154 grid cells
at both 1360 and 390. This page gets no Summary button: it shows no statistics cards, only the
Selection Summary (the picked-slot panel), which is a different thing.

## 2026-11-14 — the Selection Summary cannot fold, and each slot row is readable

Two asks from one message.

**The Selection Summary is no longer foldable.** It used to carry a chevron that folded its body
away — and with it the picked slots, the totals and the Submit Request button. The button, its
click listener and the now-unreachable `.is-collapsed` rule are gone; the card is always open at
every width. Conflict Schedule and Class Details keep their own toggles (unchanged), so the
removal is scoped to this card.

**Each row in the slot list is a stack of four labelled rows** instead of one wrapping sentence:

- `📅 (P) Week 8 · Nov 9, 2026` — type, week and date, with the status badge on the right;
- `🕐 11:00 AM ~ 1:00 PM` — the time range, now with the standard `~` joiner (it used `-`);
- `📍 B110` — the venue, on its own row instead of trailing `@ ...`;
- `👥 DFT2 + DSF2 (2 cohorts)` — the cohort code(s), then **how many cohorts** attend.

The cohort bracket counts the cohorts underneath, not the distinct codes: two cohorts that shorten
to the same word still read `DSF2 (2 cohorts)`, one cohort reads `DSF2` with no bracket, and a
session with no cohorts gets no cohort row at all.

Both faces use the page's existing 13px glyphs, now declared once (`RA_ICONS`) instead of being
copied into each builder. `.slot-dd-item-label`, `.slot-dd-item-cohort` and the whole click /
selection flow are unchanged, so nothing that locates a row by those names was touched. The hover
pop-up still prints the one-line detail (`… @ B110`), since the row is now the summary.

Verified at 1360 in both themes and on the phone shell: four rows, badge aligned with the first
row, no page errors. Two specs pin the old behaviour and were updated honestly:
`tests/selection-summary-collapse.spec.ts` now asserts the toggle is **absent** and the body always
open, and the `@ B` assertion in `tests/rearrangement-toolbar-tooltips.spec.ts` became the venue row.

## 2026-11-14 — the phone venue sheet's grey captions became folding bars

The "Choose venue" sheet listed 23 rooms under grey captions (`Block B · Floor 0`,
`Block B · Floor 1`). The captions were decoration — they did nothing, and the list
was a long scroll of rooms with no way to skip a block.

- **Each caption is now a bar you can tap or click to fold its rooms away**, with a
  small arrow that turns. It is a real button, so Tab reaches it and Enter or Space
  toggles it; the focus ring is the shared primary outline.
- **The first block is open when the sheet opens; the rest start folded.**
- **A search opens every block that has a match** — otherwise your result could sit
  hidden inside a folded block. One room search still behaves as before.
- **Opening the sheet again, or typing, resets the folding on purpose.** That is the
  same behaviour as the venue page's own picker, so the two sheets no longer disagree.
  One consequence worth knowing: a room you picked from a later block is not visible
  when you reopen the sheet — the first block is open again. Not a defect.
- The bar is sticky at the top of the scrolling list, so while you scroll a long
  block its name stays visible.

Nothing else changed: the rows themselves, the search box, the seat counts, picking
a room and the chip are byte-identical, and the desktop four-column picker is
untouched. Verified at 390px in both themes, by mouse and by keyboard, plus a new
test that pins the fold state, the bar's own fill, the arrow, and the
"search opens every matching block" rule across two groups.

**Same pattern as the venue page** (`venue-timetable.blade.php`, `.venue-picker-group`)
— this is the second copy. If a third page needs it, it must move into `theme.css`.

**Ownership note:** `renderArrangementVenuePicker` belongs to this change. The
`cancelled-slot-reuse` work (**B02/B03**) touched the same file and this changelog and
must not revert it.

## 2026-11-13 — cancelled-slot-reuse Part B: the room-only holder is now the ACTUAL holder (S24/S25)

**What a room-only blocked cell says.** A cell blocked only by the ROOM (the viewer
shares neither the lecturer nor a cohort) now names its ACTUAL active holder on hover:
`ROOM · CODE (TYPE) · 2:00 PM ~ 4:00 PM`, the lecturer line (the same `You — ` ownership
prefix), the cohorts, and a final public state word — exactly `NORMAL` (a recurring
class), `PENDING` (a pending proposal) or `REPLACEMENT` (an approved one). The old
engine-wins rule DROPPED this holder whenever any engine block existed (your own class
in another room hid the venue's real holder); the two arms now merge into ONE tip,
deduplicated by canonical holder identity (the deduped `holderTexts` library index), so
the same factual holder prints once across the room/own/cohort arms while two different
holders stay distinct even with identical display strings.

**Holder resolution is evidence-based (the stale-id fix).** The venue arm no longer
picks labels by geometric containment over a merged class+make-up map. Each occupied/
pending slot resolves its holder: a PROVEN live request claim (the same strict junction/
anchor-span core the release paths use — `OriginalOccurrenceReservation::validateRequestClaim`
via the new `App\Services\ArrangementSlotHolders`) names that request with its FULL
actual span (junction min/max or the mapper's anchor+`replacement_span` fallback — never
the anchor or a half-cell) and outranks any stale `class_session_id`; a MALFORMED,
contradictory or contested claim stays NEUTRAL (`Venue Conflict`, no fabricated class);
a still-occupied pre-cleanup cancelled original is never described as a holder; released
cells stay unannotated and available cells carry no cancellation note. The label library
is now IDENTITY-deduped (`session:<id>` / `request:<id>`) instead of string-deduped.

**Copy/format changes in the same vocabulary.** Holder blocks' times switched to the
common 12-hour `start ~ end` joiner (the one shared formatter,
`ReplacementRequestMapper::mailTime`'s shape) and the state word was added as the final
line — the tip header, why-tags, cell labels, colours, classifyState precedence and
eligibility are unchanged. The class-label pass now reads its sessions with ONE
eager-loaded query (the per-row re-read was an N+1).

**Mobile.** No second renderer: the phone day view already reads the desktop cell's
text via the snapshot (`detailText`), so the merged holder text reaches the blocked-row
sheet with `textContent` only — verified in both themes.

**Receipts.** `tests/Feature/CancelledSlotRoomHolderTest.php` (backend payload: room-only
own/other, full spans, stale id vs live receipt, junction-less stored span, malformed/
contested neutral, pre-cleanup neutral, released cells, one-identity dedup, distinct
identical-string holders, no private leak) and `tests/cancelled-slot-room-holder.spec.ts`
(guarded 8030 browser receipt: real room-only pending fixture desktop+phone, plus a
disclosed synthetic payload stage for merge/escaping/themes/eligibility). Run with the
exact `CRS_MODE=testing CRS_ALLOW_SQL=1 CRS_BASE=http://127.0.0.1:8030` guard.

**Completed scoped checks (later continuation).** Backend **98/98, 1,712 assertions**;
older selected-day/venue/ownership browser checks **24/24 (21 cases + 3 auth setups)**;
lifecycle/layout/planner **26/26 (23 + 3)**; new holder checks **8/8 (5 + 3)**. The real
holder browser fixture reuses the guarded CSR runner and real submit action; its lecturer
and cohort differ from the viewer's, all four covered cells show the full two-hour range,
and the same non-selectable cell is checked on desktop and phone in both themes. The
separate synthetic stage checks merged identities and escaped text without DB writes.
Main inspected all four light/dark desktop/phone PNGs in
`/tmp/crs-reconcile-b/room-holder-results-r5/`. Lint, PHPStan 1G, JS syntax, Blade cache
and whitespace checks pass. Backend rereview passed after fixing two refused-fallback
edge cases. No final full-suite/SDD Verify claim: the unrelated history-shape error remains.
User approved separate continuation commits: older test fixes are `ca98fb5`; Part B
ships in the separate feature commit containing this entry. Independent browser/fixture
review passed, and the final seven-spec browser run passed **52/52 (49 cases + 3 shared
setups)**. No push or demo cleanup was performed; final whole-feature Verify stays open.

## 2026-11-12 — desktop top zone Round 2: three setup cards, conditional Summary, rails

User-approved Round 2 desktop layout. Mobile keeps its existing lane and receives one
compatibility relocation.

**Three setup cards + conditional Summary.** The top zone now renders **Conflict
Schedule**, **Class Details** and **Replacement Schedule** (`8fr 5fr 7fr`), plus the
existing `#selSummary` as a fourth card only while a replacement is selected. At
`1101–1319px` the Summary drops to a full-width second row; at `>=1320px` the row is
`8fr 5fr 8fr + 280px`; at `<=1100px` the zone is one column. `#selSummary` keeps every ID
and is hidden with the `has-summary` wrapper class, never `hidden`.

**Class Details card.** Details moves out of the Conflict card into its own
`#classDetailsCard`; `#details` stays the inner container and `#detailsEmpty` is the
no-slot guidance. The heading keeps a small chevron, the body stacks on desktop, and the
card collapses to a 56px rail independently of the Conflict card. A manual collapse
survives slot changes; clearing the slot resets the empty state.

**Rails and arrows.** Conflict and Details collapse to 56px vertical rails (vertical
eyebrow, centred toggle, `12px 8px` padding). Desktop chevrons point left when open and
right when closed; below 1101px they point up/down. The Conflict two-line collapsed
summary remains at `<=1100px` and is hidden in the desktop rail.

**Replacement card and venue panel.** Labels are now **Venue** and **Week**. The
Replacement card stacks Venue then Week, and **Earliest bookable** fills the card width.
The week select keeps the shared chevron (page-local `background-color`, not the
`background` shorthand). Above 768px the venue panel uses four 150px columns (~603px)
and clamps 12px inside the viewport; `<=768px` is unchanged.

**Visual receipt correction (2026-11-12).** The first live pass still matched the old
45/55 Conflict controls and kept the 216px Venue-trigger cap; the approved prototype
does neither. The top zone now stacks **Course over Slot** at full card width, and the
**Venue trigger fills the venue row** (the description chip stays at the tail). This is
the live parity fix for the user's side-by-side screenshot comparison.

**Mobile.** Exactly one relocation entry moves `.ra-class-details` into the Original
class facts after `#subjectInfo`, with transparent chrome, no desktop heading and no
empty card. A desktop manual collapse cannot hide mobile facts. `T23_NODES` now guards
the new node.

Receipts: new `tests/top-zone-round2.spec.ts` (grid matrix, rails/arrows, Earliest width,
week chevron, Summary rebuild/clear, venue panel fit and other-page scoping);
`tests/arrangement-mobile.spec.ts` 769px conditional Summary + empty/slotted mobile card,
and its Tip test now makes a real selection before the desktop tooltip assertion;
`tests/session-arrival-pin-guard.spec.ts` reads cohorts from `#classDetailsCard`.

## 2026-11-12 — desktop top zone: two cards, Course/Slot, details and venue

User-approved desktop top-zone redesign. Mobile keeps its owned layout and receives the
compatibility rules below.

**Two cards.** `.toolbar-restructure` is now a column wrapper around a **Conflict
Schedule** card (`#subjectInfo`) and a **Replacement Schedule** card. The old
`.conflict-strip` strip and single mixed toolbar row are gone.

**Conflict Schedule.** The visible field label is now **Course** (not Subject); internal
IDs such as `subjectSelector` stay. Course and Slot use `--color-surface-variant`, 44px
high (Course 52.8px on mobile), with the 45/55 split on desktop. The Slot trigger is
two lines: `(L/T/P) Week N · Day, D Mon YEAR` and `time ~ time @ [venue pill]`. The venue
pill is outlined and uses `surface` inside the variant trigger. Details is expanded by
default and shows Reason / Cohorts / Students from one shared `reasonFacts()` helper
(cancelled before holiday; plain clash = neutral `Conflict`). Cohort tooltips use the new
additive `cohortFullNames` payload; the student badge shows `24` or `7 + 18 = 25`.
The full/short summary is measured and swapped only on overflow.

**Whole-card collapse.** A second arrow on the Conflict Schedule heading collapses the
card. When collapsed it shows `CODE (T) · W8 · Fri, 19 Nov` and
`2:00 PM ~ 3:00 PM @ venue pill`; the arrow is disabled until a Course exists, and a
Course without a Slot shows the code only. The heading, arrow and collapsed summary
stay visible on mobile too.

**Replacement Schedule.** The real shared `VenueDropdown` is kept; its trigger now shows
`B009` + `28 seats` with an 8.8px gap and the arrow at the far right. The description chip
stays; the separate `#venueCapacity` chip is removed. Venue and week backgrounds use
`--color-surface-variant`.

**Mobile compatibility.** Course/Slot are full-width; the Course select is 52.8px high;
the Desktop heading text is hidden only by the mobile adapter's own ownership, but the
Conflict Schedule heading and 44px collapse arrow remain; Reason/Cohorts/Students wrap as
one row of whole items with 34px pill badges; labels and badges stay left-aligned. The
shared venue and week controls keep their page-local label/background rules after the
mobile relocation. `#subjectInfo` remains the mount; `.toolbar-restructure` and
`.toolbar-filters .week-nav` remain the relocation hooks.

**Prototype alignment follow-up (2026-11-12).** The six visible gaps against
`ui-prototype/replacement-arrangement-top-zone-preview.html` are closed: the replacement
week row and `Earliest bookable` stay on one line; the replacement card uses the
content-width venue group plus right-aligned week group; Slot line 2 is 12px/500 muted;
the collapsed summary drops the year; the Replacement Schedule uses the swap glyph; and
the venue info chip is the larger 14px info icon and no longer disappears when a room has
no description. A 900px stack rule was added for the two control rows.

**Slot date law.** The two-line Slot trigger now keeps `weekData`'s day-first date
(`24 Dec 2026`) instead of reversing it to month-first; mobile still trims the year.
The collapsed summary follows the same order.

**Evidence (static + browser).** PHP lint, Blade compile, inline JS syntax, Pint,
PHPStan (0 errors), and `LectureSessionCatalogTest` (5 passed, 31 assertions) on
`class_replacement_testing`. On the disposable `:8030` testing DB, 17/17 core top-zone
Playwright checks passed and the mobile suite passed 51/51; the remaining affected run
was 57 passed, 3 skipped. Four unrelated/time-dependent checks are recorded in the SDD
`review-log.md` (fixed W8 fixtures now filtered by the lead-time rule and an outdated
`#clearAllBtn` assertion). No demo database or booking was touched.

## 2026-11-12 — mobile round 1: top zone, compact dates, sheets and footer

User-approved mobile polish for `/replacement-arrangement` after the day-view suite went
green. Desktop is unchanged.

**Top zone.** The mobile header is now a full-bleed light-blue
(`--color-primary-container`) bar. The crest and two-line title stay side-by-side and are
centred as one pair. The back control is a text-less 44px pill with `aria-label="Back"`,
and the 44px theme toggle uses the existing sun/moon icon swap (`updateIcon()`): sun in
light mode, moon in dark mode.

**Footer gap.** The blank band between the last available row and the footer is gone. The
fixed action bar's clearance now sits below the footer content, so the footer stays
visible and the last row is followed immediately by the footer.

**Other polish.**

- `Earliest bookable` is icon-only on mobile; its tooltip/accessible name is unchanged.
- `Colours & borders` has a palette icon and light card rows in its sheet; Pending and
  Conflict remain borderless.
- The day picker is compact: weekday over bold date (`Tue` / `17`), with the full date
  kept in `aria-label`.
- All mobile pop-ups now share the Saved Selection bottom-sheet frame: sticky header,
  text Close, safe-area padding and full-width actions. This covers Unsaved Changes,
  the change/submit/conflict guards, the info/legend/Tip sheets and the shortcuts card.

**Evidence.** `tests/arrangement-mobile.spec.ts`: **47 passed, 3 skipped, 0 failed** on
the disposable `class_replacement_testing` lane at 390px; the new round-1 test covers the
top zone, compact picker and footer clearance. Static gates: unit 48/48, Pint, PHPStan
0 errors, Blade compile, JS syntax. Real-phone touch/rotation, device text enlargement and
screen-reader checks were **not tested**; the design was approved in the browser viewport.
No demo database or live booking was touched.

## 2026-11-11 — the ownership ring is gone; the legend matches the grid

User ruling (2026-11-11, four answers): colour alone says "cannot book".

**The ring is gone.** `.cell-occupied--mine` and `.cell-pending` lost their
`3px` border, so your own conflict and your own pending slot draw exactly like a venue/cohort
conflict and another staff member's pending. `--mine` stays on the element (the hover words, the
classification and the summary counters read it) but paints nothing.

**The legend tells the truth again.** The ownership hint line ("Thick border (3px) = Yours · No
border = Others'") is DELETED — it described a border the page no longer draws — and the two rows
that only differed by a ring collapse into four looks total:

| Row | Swatch | Hover |
|---|---|---|
| Available | green cell | FREE SLOT — CLICK … |
| Your Current Selection | blue outline | the slot(s) you have SELECTED … |
| Pending | amber, borderless | waiting for approval · hover the slot to see whether it is YOURS |
| Conflict | red, borderless | cannot book · hover to see WHY (your own class / venue / cohort) |

Measured on the demo data (nothing written): every `.cell-content` family reports `0px` border,
`.legend-ownership-hint` count 0, the four swatches report `0px` except the blue selection chip
(2px outline by design), 0 console errors.

*Scope: this page only.* The Venue and Cohort grids keep their 0.5px hairline ownership border and
their own legend line.

Tests: `tests/Feature/SlotBorderAndReasonBadgeTest.php` (block-scoped: no `border:` in either rule,
the background tokens untouched, the legend has no ownership hint, the conflict swatch is the plain
class). `tests/arrangement-slot-ownership.spec.ts` was re-pointed from "3px = yours" to the new law
(rings `0px` everywhere, four legend rows, no hint line): its three read-only tests pass; its write
test is blocked by a pre-existing date-dependent fixture (`Week 8` no longer offers a bookable slot on
2026-11-11) which fails identically on unmodified HEAD.
## 2026-11-11 — the Earliest-bookable tooltip named the day before

User report: the `#earliestBtn` tooltip read **`Sunday, 16 Nov 2026 (Week 9)`** — 16 Nov 2026 is a
**Monday**.

**Cause.** The date was right; the *name* was wrong. The weekday came from

```js
const dayNames = ['Sunday','Monday',…,'Saturday'];   // Sunday-first
… + dayNames[earliest.day] + …                       // earliest.day is MONDAY-based
```

`firstBookableDay()` / `weekData.days` follow the server order — `['Mon','Tue',…,'Sun']`
(`ResolvesTimetableTimeline::weekData()`) — so index `0` is Monday while the array said Sunday. Every
name printed one day early. Nothing about the calendar, lead time or week numbers was wrong.

**Fix — the name comes from the DATE, not from an index.** `DateHelper.weekdayName(dateStr)` (ui-common.js)
parses `16 Nov 2026`, `2026-11-16` or `16-Nov-2026` at local midnight (all parts range-checked) and answers
`Monday`. The older `DateHelper.isoDayName()` now delegates to it, so there is one reader, not two.

    before:  Jump to the earliest bookable slot — Sunday, 16 Nov 2026 (Week 9)
    after:   Jump to the earliest bookable slot — Monday, 16 Nov 2026 (Week 9)

Applied to every owner of that button: this page, `/venue-timetable-ui`, and the frozen
`replacement-arrangement-UIdesign-template` (parity). The grid header, the slot picker, the lead-time tip
and the details pop-up were audited too — their weekday words were already correct, because they either
read `days[i].abbr` from the server or pair a Sunday-first array with `getDay()`.

Receipt: `tests/Feature/EarliestBookableWeekdayTest.php` (3 tests) pins the shared helper, its use by all
three views, and the absence of the Sunday-first indexing. Browser audit on both pages: every
weekday+date pair on screen and in every `data-tip` matches its date (1 pair checked on each page, 0
mismatches, 0 console errors).

## 2026-11-11 — the legend drops to four rows and the ownership hint gets its exact wording

The legend now reads:

| row | swatch | tooltip |
|---|---|---|
| Available | real `.cell-available` | unchanged |
| Your Current Selection | real `.event-selection` | unchanged |
| Pending | thick `.cell-pending` | both old Pending tips, one per line |
| Conflict | thick `.cell-occupied.cell-occupied--mine` | both old Conflict tips, one per line |

The hover instruction is unchanged (`Hover a colour to learn more`). The
ownership hint is now exactly:

    Thick border (3px) = Yours · No border = Others' (Cohorts or Venue)

The grid's border language is unchanged: thick = yours, no border = others'.
The combined rows show the thick "yours" swatch (the user's choice), while the
tooltip still explains both variants.

## 2026-11-11 — the tip becomes a compact `[💡 Tip]` trigger beside Submit Request

The long hint line in the summary card's action row is now a compact outline
chip: lightbulb icon + `Tip`, immediately to the left of **Submit Request**
(the row is right-aligned, 10px gap). Hovering or keyboard-focusing the chip
opens the shared `data-tip` tooltip with:

    Click an available (green) time slot to begin.

The tooltip still follows the selection state, as before:

| state | tooltip |
|---|---|
| nothing selected | `Click an available (green) time slot to begin.` |
| a block selected | `Click the selected block to remove it.` |
| MAX reached | `Maximum selection reached.` / `Click the selected block to remove it.` |

`initDataTipTooltips()` now also listens for `focusin` / `focusout`, so every
`data-tip` element shows/hides its tooltip on keyboard focus as well as hover.
The visible chip is a ghost outline (`--color-outline`, transparent fill,
32px high, 12px/600) with a primary focus ring; the marker is a lightbulb SVG.

Booking behaviour is untouched: `#submitRequestBtn`, `proceed()`, the
`#submitTip` wrapper and its state-aware tip all stay as they were.

## 2026-11-10 (later) — the "Showing venues that fit N students" note is removed

The line `Showing venues that fit N students` (`.venue-count-note` / `#venueCountNote`) above the grid is
gone — markup and both writers removed.

What did NOT change is the thing behind it: `buildVenueFilter()` still filters the venue picker to the
venues that can host the picked occurrence (`venueEligible(v, courseCtx())`), and it is still cleared
when no subject is picked. The note was only narration on top of that filter.

Three places touched:

| where | before | now |
|---|---|---|
| markup | `<div class="venue-count-note" id="venueCountNote" …>` | removed (comment marks the spot) |
| `applySubjectChange()` | hid the note on subject change | no note to hide |
| `buildVenueFilter()` | wrote the seat sentence + showed/hid it | applies the filter only |

`arr-slot-original-venue-sync.spec.ts` asserted that sentence, so it now pins the **absence** of
`#venueCountNote` and keeps checking the eligible venue types it was really about.

Measured: `#venueCountNote` count = 0; after picking AMSE2003 the panel still narrows to
`Tutorial › Lecture Hall ›` for the (L, 15) occurrence and the trigger reads `B100 — Tutorial Room`;
zero console errors.

## 2026-11-10 (later) — the slot badge names Public Holiday / Cancelled / Conflict from data

The slot picker's badge said a flat **`Conflict`** for every slot whose status was `conflict`, and
`Cancelled` for the rest — so a class that cannot run because of a public holiday was described as a
conflict. It now names the real reason, read from the slot's own data:

| slot | badge | tone |
|---|---|---|
| the day is a public holiday | **`Public Holiday`** | red container (same family as Conflict) |
| the class is cancelled | `Cancelled` | surface-variant (unchanged) |
| anything else (a clash) | `Conflict` | red container (unchanged) |

The holiday fact is the SAME one the grid paints — `weekData[week].days[day].holiday`, filled by
`generateWeekData` from `MockData.holidays` — so the badge can never disagree with the greyed cells
behind it. Nothing is hardcoded to one occurrence.

Measured on the demo data (every course in the picker):

    AMSE1003  (L) Week 8 · Nov 9, 2026   → Public Holiday   (was: Conflict)
    BMSE3153  (P) Week 8 · Nov 10, 2026  → Cancelled        (unchanged)
    AMSE2003  (L) Week 14 · Dec 24, 2026 → Public Holiday   (Christmas Eve; was: Conflict)

Note for real data: in this demo every `conflict` occurrence happens to fall on a holiday, so the
`Conflict` arm is preserved but unreachable here — it still answers for a genuine non-holiday clash.

The `.slot-dd-item-badge` styling is untouched (11 px, the same 2px/8px padding, the same radius); only
the label and the token pair per state changed.

## 2026-11-10 (later) — too-soon: short cell label, rule + earliest date in the tooltip

The cell keeps a short, glanceable hover label — **`Min 3`  /  `Working Days`** (a real `<br>` inside the
cell) — and the long explanation moved to the cell's `data-tip` tooltip:

    Rule : Only bookable at least 3 working days from today.
    Earliest Bookable : Friday, 13 Nov 2026.

**`<br>` vs the tooltip.** The in-cell label is a real element, so it takes a real `<br>`. The `data-tip`
tooltip renders TEXT (`textContent`) — a literal `<br>` there would print as four visible characters —
so that surface uses `\n`, which its multi-line class turns into a line break via `white-space:
pre-line`. The user-visible result is the same two lines in both places.

**The date is generated, never typed**: `leadTimeTip()` → `leadTimeCutoff(weekData)`, the same call the
grid uses to decide which cells are too soon, now formatted with the FULL weekday name
(`Friday, 13 Nov 2026`). Change the clock and the sentence follows.

Ruling C still holds: a too-soon cell that also has a blocking class appends that reason under the two
lines, after a blank line (`⚠ Occupied — 1 class in the way · …`).

Fitting: the label is back to two short words, 10 px desktop / 9 px phone inside the 48 px cell — the
sentence-era 8 px sizing and the hidden-second-line rule were both removed.

Untouched, as asked: the grey `.cell-too-soon` skin, the read-only behaviour, `toggleCell`'s refusal,
and the `.cell-ph` / `.cell-pending` preservation.

## 2026-11-10 (later) — the action area joins the summary card (Submit right of the tip, Clear ALL commented)

The action area at the bottom of the page was its own boxed strip (`.footer-area`, a bordered card with a
left group and a right group). It is gone, and the buttons now live in the summary card itself.

**Submit Request moved** into `.sel-summary-action`, the row that holds the tip — **tip on the left,
button on the right**. The button is a SIBLING of `#summaryTip`, deliberately: that node's `innerHTML`
is rewritten on every render (the tip changes with the selection), so a button inside it would be
deleted the first time a slot is picked.

**Clear ALL is commented out, not deleted** — the whole `#clearTip` / `#clearAllBtn` span stays in the
file as a comment so it can come back with multi-block selection. Nothing breaks while it is out of
the DOM: `updateCounter()` has always null-guarded `#clearAllBtn` and `#clearTip`, and `clearAll()`
itself is untouched.

**`.footer-area` removed completely** — the wrapper, `.footer-left`, `.footer-left strong`,
`.footer-right`, and all four mobile overrides (`.footer-area`, `.footer-left`, `.footer-right`,
`.footer-right .btn`). `.selection-counter` stays (it styles the counter chip wherever it returns).

Responsive: the action row is a row on desktop and **stacks on a phone** (tip centred above a
full-width Submit button), which is what the old footer's mobile override did.

The submit lookup got tighter in the same move: `updateCounter()` now disables
`#submitRequestBtn` by id instead of `document.querySelector('.btn-primary')`, which could have hit
another primary button on the page.

No rule was added above the action row on purpose: the grid already ends with one and the info strip
adds a second when it shows, so a border here would have doubled it — the old tip row had none.

## 2026-11-10 (later) — the lead-time banner moves into the too-soon tooltip

The standalone banner above the grid (`#leadTimeNote`, "Some slots this week are too soon — Monday to
Thursday. A minimum of 3 working days' advance notice is required. Bookable from Friday, 13 Nov 2026
onward.") is **gone**. Its message now rides the too-soon cell's own hover text, in exactly the two
lines the user asked for:

    Min. 3 working days' notice required.
    Bookable from Fri, 13 Nov 2026.

**The date is not hard-coded.** It comes from `leadTimeTip()` → `leadTimeCutoff(weekData)`, the same
call that decides which cells are too soon, formatted like the banner used to (`Fri, 13 Nov 2026`), so
the words can never drift from the rule as the clock moves.

Two surfaces, one wording:

| surface | how it is fed | why |
|---|---|---|
| in-cell hover label | `tooSoonTip.html` — a real `<br>` between the lines | a cell can hold two lines; CSS `content:` cannot |
| shared tooltip above the cell | `tooSoonTip.text` — `\n`, with ruling C's reason appended after a blank line | that tooltip renders text, not markup |

**Fitting.** The sentence is longer than `Min. 3 Working Days`, so the label wraps on words
(`white-space: normal; overflow-wrap: break-word`) at 10 px inside the 80 px desktop cell. On a phone
(48 px cell) it drops to 8 px and **hides the second line** — a tiny in-cell box cannot hold a date —
while the floating tooltip still shows the whole message, so nothing is lost. `preserve` asks honoured:
the grey `.cell-too-soon` skin, the read-only behaviour and every booking restriction are untouched.

Measured facts behind the copy: today Tue 10 Nov 2026 → cutoff Fri 13 Nov 2026; week 8 has 64 too-soon
cells, 29 of them carrying a blocking reason under the new sentence.

## 2026-11-10 (later) — too-soon cells: the lead time wins, the reason stays (UI Update 2, ruling C)

Ruling C (the user's choice): the 3-working-day rule now **outranks the ownership classes** on the
grid. Every date before the boundary reads `cell-too-soon` — even when a class sits in that half
hour — and the reason the slot is blocked stays one hover away instead of being thrown away.

Measured on week 8 / venue B111 (today = Tue 10 Nov 2026, boundary = Fri 13 Nov):

| Day | before | after |
|---|---|---|
| Mon 9 Nov (public holiday) | 22 × `cell-ph` | 22 × `cell-ph` — **preserved** |
| Tue 10 Nov | 14 too-soon + **8 red occupied** | **22 too-soon** |
| Wed 11 Nov | 12 too-soon + **10 red occupied--mine** | **22 too-soon** |
| Thu 12 Nov | 9 too-soon + **11 red** + 2 amber pending | **20 too-soon + 2 `cell-pending`** — pending preserved |
| Fri 13 Nov (boundary) | 16 available + 6 occupied | unchanged — the boundary is bookable |
| Sun 15 Nov | 22 `cell-sun` | unchanged |

So `.cell-occupied` is applied to **0** cells in Mon–Thu (the 6 left are all on Friday), which is the
brief's "do not apply `.cell-occupied` to these slots".

**The hover words.** `Min. 3 working days ahead` → **`Min. 3 Working Days`**, and they are now a real
`.cell-state-label` element with a deliberate `<br>` — `Min. 3` / `Working Days`. The old CSS
`::after` string could not hold a `<br>` and overflowed a cell; `:has()` retires it exactly where the
span exists, the same mechanic the conflict labels already use.

**The reason (ruling C).** A blocked too-soon cell's tooltip reads:

    Min. 3 Working Days

    ⚠ Occupied — 1 class in the way

    🏛️ Venue conflict · 👥 Cohorts conflict
    B111 · AMIS1003 (L) · 10:00–12:00
    Mohd Nur Rahmat Bin Mohd Taat (5516)
    DFT1(S1)G1, DSF1(S1)G1

and its aria line is `Too soon — minimum 3 working days ahead. <the same reason>`. 29 of the 64
too-soon cells carry a reason; the other 35 are plain `Min. 3 Working Days`.

**Fitting the cell.** Measured: desktop cell 80×80 → label 80×80, 11 px, two lines, no clipping.
Phone (390 px) cell 48×48 → label 48×48 at 9 px, no clipping, **0 px spill** — the label used to
anchor to an ancestor there (`.cell-content` is `position: static` on the phone grid) and spilled
~12 px into the next column.

⛔ The first attempt at that fix made `.cell-content` `position: relative` globally, which unhooked
the desktop cell from its `position: absolute; inset: 0` fill and collapsed every cell's height to
0 — caught live and re-scoped to the phone media query. `TooSoonCellsTest` now pins all of it.

Nothing about the booking rule changed: too-soon cells still have no click/keyboard handlers and
`toggleCell` still refuses them.

## 2026-11-10 (later) — the selected-slot card: four icon rows, one typography

The selected-slot card carried wide/differently-styled lines: venue (13 px/700), week (14 px/600), date
(11 px, 70 % opacity), time+slots (12 px/500). It is now four icon rows, in the user's order, all at
ONE size, weight and colour:

    1  B111                       ← hover tooltip: `Lecture Hall (80 seats)`
    2  W8, Fri, 13 Nov 2026
    3  10:00 AM ~ 12:00 PM
    4  4 slots (2 Hours)

`Week 8` prints as `W8`, "Day, date" collapsed onto the week row, and the slot count + hours sit on
their own row instead of trailing the time. Icons: map-pin / calendar / clock / hourglass, 13 px.

The tooltip reuses the one venue wording — `ModalFacts.roomName(code, name)` (new, extracted from
`ModalFacts.venue`) strips the copy of the code the DB name carries, so the tip reads
`Lecture Hall (80 seats)`, never `Lecture Hall B111 (80 seats)`. The tip is only on the venue row;
the rest of the card keeps its "Click to Go to This Selected Slot on the Timetable" tip.

`.card-venue/.card-day/.card-date/.card-time` are replaced by one `.card-row` rule (12 px/500, 11 px
on a phone); the card's × remove button, click-to-navigate, keyboard handler, draft save and every
selection rule are untouched.

Measured on a live 4-slot selection: rows exactly `["B111", "W8, Fri, 13 Nov 2026", "10:00 AM ~
12:00 PM", "4 slots (2 Hours)"]`, every row 12 px / 500 / same colour, each with its icon, and the
venue tooltip reads `Lecture Hall (80 seats)`.

## 2026-11-10 — Code cleanup: no venue favourite star; the occupied tooltip STAYS

Two decisions on the user's word.

**1. The venue "Add to Favourite" feature is PERMANENTLY REMOVED.** The leftover was the
**star beside a room in the venue dropdown** (the user saw it on B103). It came from the
shared `VenueDropdown` in `ui-common.js`: an `isFav` branch in `_createRoomItem()` — so every
previously favourited room painted a star, even though the Favourites *group* had been
commented out since 2026-10-19. Removed with it: `getFavourites()`, `toggleFavourite()`,
`refreshFavourites()`, `updateFavStar()`, the `storageKey`/`maxFavourites` options, the
`'favourite'` group arm of `_buildUnitColumn()`, and this page's own dead `toggleFavourite()`
/ `updateFavStar()` functions plus their three call sites (which would have thrown once the
methods were gone). **Recent venues are untouched** (the 🕐 icon and its keys stay).

Measured on `:8010`: with `localStorage.venueFavourites = ["B103"]` seeded, the room row now
renders `<div class="venue-col-item venue-col-item-room" data-code="B103" data-tip="B103 ·
Tutorial Room · Floor 1, Block B">` with **no icon** and no star; the panel reports
`stars: 0` on both the venue page and this page.

**2. The `.cell-content.cell-occupied` hover tooltip is KEPT — permanently.** The earlier
"remove it before the viva" request is **REVOKED**. The label is the real
`.cell-state-label` span (`arrangement-cell-state-labels`), revealed on hover; the `:has()`
rule keeps the CSS `::after` overlay switched off where the span exists. Both `theme.css`
and this page now carry a ⛔ note saying so, and a test pins it. Measured on hover: the span
is present and visible, text `YourConflict` (two lines), no console errors.

Receipts: `tests/Feature/CodeCleanupRemovalsTest.php` **6/6**, targeted PHPUnit 90/90,
pint passed, phpstan 0, `view:cache` OK, `node --check` OK.

## 2026-11-08 (SDD `arrangement-week-keep-on-subject-switch`) — switching subject no longer throws away the week you are reading

**The bug (user brief 2026-11-07).** Changing the **Subject** dropdown jumped the **Week** dropdown to
the new subject's first clashing class — measured: open for AMSE1003 (lands Week 8), browse to
**Week 12**, switch to AMSE2003 → the page jumped to **Week 14**. The jump lived in
`applySubjectChange()`'s post-boot auto-nav.

**The rule now.** On a subject switch the week **stays** when that week is bookable for the new subject —
the date rule (not Sunday, not a holiday, not inside the 3-working-day window) **and** at least one free
cell in the room the page settles on (the pinned class's own room). Otherwise it moves to the
**earliest bookable** week. If nothing is bookable it stays put and says nothing.

**Unchanged on purpose** (eight grilling decisions, D1–D8 in the SDD lane): the earliest clash is still
auto-pinned, the slot box still names it, it is still auto-ticked, the venue still syncs to that class's
room, and every other week-jump path keeps its own law — pinned arrivals (`?session=` still lands on the
earliest bookable week), booking intents (`?venue&date&time`), the saved-block restore, the arrows, the
dropdown, and the "Earliest bookable" button.

**The free-cell test mirrors the grid exactly.** "Free" is the *absence* of an occupancy row: the page's
slot map is a TAKEN register (`venueSlotsByWeekPayload()` emits rows only for occupied/pending
`time_slots`), so the predicate walks the 6 × 22 span with the same gates the grid paints with
(`venueEligible`, `blockedVenues`, busy vectors, `isSlotTooSoon`, Sunday/holiday). The date rule is
evaluated first and is never fail-open, so a payload glitch can never keep a week the selector hides.

Measured after: same route, Week 12 kept, slot box still naming `Week 14 · Dec 24, 2026 · 9:00 AM ~ 11:00 AM`,
venue synced to B100, zero console errors (`/tmp/opencode/t3-week-kept.png`).

**Two honest notes.** (1) The week can now move *backwards* on the miss path (kept week unbookable →
earliest bookable) — that follows D5 by ruling, not a regression. (2) `window.__switchWeek` is a
read-only receipt/debug surface (house pattern: `window.classifyCell`), not page UI.

Receipts: `tests/arrangement-conflict-autoselect.spec.ts` rewritten — **10/10 green twice** (3 auth setup
+ 7 tests), zero fixture residue (statuses back to 34677 available / 3963 occupied). The six proposal
criteria each have a witness: kept week + pin (AC1/AC6), unbookable kept week → earliest (AC2), the walk
skipping a filled clash week (AC3), nothing bookable → `why:'none'` (AC4), the kept week holding the
subject's own clash → `why:'kept'` (AC5). Two fixture helpers reserve a whole room-week with `pending`
rows (inserted rows version 999, flipped rows 998, both released in `afterEach`). **Red-check:** restoring
the old jump fails the main test at the "week stays" assertion. Also: the picker row's time separator is
` - ` (the strip's is ` ~ `) — the old assertion was stale and now accepts either. pint passed, phpstan 0,
`view:cache` OK, targeted PHPUnit 49/49.

## 2026-11-07 (later) — the legend keeps five rows and groups the rest into "Others Conflict"

User: keep **Available**, **Your Current Selection**, **Your Pending**, **Other Pending**,
**Your Conflict**; add **Others Conflict** (the previous row's wording); drop the separate
**Venue Conflict**, **Cohorts Conflict** and **Your & Cohorts Conflict** rows.

The legend is six rows again. The CELL still names the reason (`Venue Conflict`,
`Cohorts Conflict`, `Your & Cohorts Conflict`) — the legend deliberately groups every NON-yours
red into one row, whose tip keeps the two-line wording:

```
CANNOT BOOK — VENUE CONFLICT (this slot is used by another class in this room),
COHORT CONFLICT (the related cohorts have another class at that time)
```

Swatches still carry the REAL cell classes: `Your Conflict` = `cell-occupied--mine` (3px),
`Others Conflict` = `cell-occupied` (no border).

Receipt: `tests/arrangement-slot-ownership.spec.ts` 7/7 — six rows with the expected labels,
`--mine` on row 5 only, and the grouped row's tip asserted two-line + `<br>`-free.
Screenshot `/tmp/opencode/legend-6rows.png`.

## 2026-11-07 (later) — the tip's why-tag says "Your conflict", not "Own conflict"

User: *"also change the hover tooltip: 'Own Conflict' to 'Your Conflict'"*. The block tag was
`👤 Own conflict` while the cell's own label had become `Your Conflict` — two words for one fact.
The tag now reads **`👤 Your conflict`** (sentence case, matching its neighbours `🏛 Venue
conflict` / `👥 Cohorts conflict`); the comment above `tagsFor()` was updated with it.

Receipt (`tests/arrangement-slot-ownership.spec.ts`, T9a): hovers a real own-class cell and
asserts the visible tip contains `Your conflict` and no longer contains `Own conflict`. 7/7 green.
Screenshot `/tmp/opencode/tip-your-conflict.png`.

## 2026-11-07 (later) — the cell's tip sits above the cell

User: *"can u place the hovertooltip above the hour-cell?"* The conflict tip was pinned
`data-tip-pos="left"`, so a multi-line block of text (header + one block per class) laid itself
over the neighbouring day columns. The pin is gone from both attach paths (`attachHolder()` and
the grid-arm branch), which puts the cell back on the shared engine's DEFAULT placement:
horizontally centred **above** the element, 6 px clear, and automatically flipped BELOW only
when there is no room above (the first grid row).

Every other tooltip is untouched — the top-bar buttons keep `left`.

Receipt (`tests/arrangement-slot-ownership.spec.ts`, T9a): hovers a real cell and asserts the
`.data-tip-tooltip` box ends at or above the cell top, still overlaps that cell horizontally, is
visible, and that the cell carries no `data-tip-pos` any more. 7/7 green. Screenshots:
`/tmp/opencode/tip-above-middle.png` (tip above "Your Conflict", Tue 13:00).

## 2026-11-07 (later) — the cell says WHY it is blocked

User brief *UI Update — Hour-Cell Hover Labels* (grilled: answers 1A 2A 3A 4A 5B 6A).
The hour cell used to show one word on hover — `Occupied`, `Pending` or `Reserved` — which
hid two facts the page already knew: **whose** block it is and **why** it is blocked.

| Cell state | Before | Now | Colour |
|---|---|---|---|
| your pending | `Pending` | **`Your Pending`** | amber |
| another staff member's pending | `Reserved` | **`Other Pending`** | amber (the overlay used to be grey) |
| another class in this room | `Occupied` | **`Venue Conflict`** | red |
| the related cohorts have a class | `Occupied` | **`Cohorts Conflict`** | red |
| your own class / replacement | `Occupied` | **`Your Conflict`** | red, 3px |
| yours **and** the cohorts' | `Occupied` | **`Your & Cohorts Conflict`** | red, 3px |

**The reason is DATA now (1A).** Each busy row gained a 7th tuple key, `arms`
(`own` | `cohort`) filled by the engine's two vectors, and `dedupeBusyRanges()` unions the
arms of merged twins — so a class that is both yours and the cohorts' keeps both reasons.
The venue arm stays the grid payload's `status 1`. Nothing parses a holder string any more
(the tooltip's `🏛 / 👥 / 👤` tags still do; the cell label does not).

**One resolver (3A).** `classifyState(facts)` returns `{cls, label}`; `classifyCell()` keeps
its old string contract byte-identically (the ownership receipt's 12 pinned verdicts pass
untouched) and `cellStateLabel()` returns the words. The four-way red precedence is own+cohort
→ own → cohort → venue, with `Occupied` left as the safety net for a row that names no arm.

**A real element in the cell.** The hover words are now `<span class="cell-state-label">`
inside the cell (the old CSS `::after` overlay is retired exactly where that span exists, via
`:has()`), so `<br>` and wrapping work: 11 px, two lines, clipped inside the cell — verified
unclipped at 390 px (48×48 cells), 768, 1024 and 1440 px, including `Your & Cohorts Conflict`.

**Legend speaks the same words (5B):** eight rows — Available · Your Current Selection · Your
Pending · Other Pending · Venue Conflict · Cohorts Conflict · Your Conflict · Your &
Cohorts Conflict — each swatch still carrying the REAL cell class, and the ownership hint
(`thick border (3px) = yours` / `no border = others'`).

Untouched: the tooltips (`data-tip`), the booking rules, the cell colours, the ownership
ring, and every other page (`venue-timetable` keeps its own `--hover-label`).

**Receipts** (`tests/arrangement-slot-ownership.spec.ts`, run ALONE): **7/7** — the six
labels from crafted facts with real tuple shapes; a REAL hover on the owner's pending
(`Your Pending`), the other viewer's (`Other Pending`) and an own-class cell (`Your Conflict`),
each asserting the text, that the box stays inside the cell, that it is not clipped, that
`::after` is `none`, and that `data-tip` is still attached; a grid-wide sweep proving no cell
invents a word outside the six; and the eight-row legend with its tips and rings.
PHP: `ReplacementArrangementTest` (7-key tuples, arm union on the twin) + `MakeUpBusyVectorTest`
66/66 in the arrangement/engine/venue-rules filter.

## 2026-11-07 (date/time batch 3, `docs/date-time-format-audit-2026-11-07.md`) — day-first dates in the slot picker and confirmation summary

The conflicted-slot picker label and its hover tip now read `(L) Week 14 · Thu, 24 Dec 2026 ·
12:00 PM ~ 1:00 PM @ B102` — abbreviated day word and a day-first unpadded date (was
`Thursday, Dec 24`). The confirmation summary swaps the em dash before the range for a comma:
`Thu, 24 Dec 2026, 12:00 PM ~ 1:00 PM`. Selection, conflict rules and the submitted payload are
untouched.

## 2026-11-07 (date/time batch 2, `docs/date-time-format-audit-2026-11-07.md`) — every slot line on the page joins with `~`

The remaining en dashes are gone: the duplicate-conflict error line, the booking toast, the
picked-slot toolbar line, the slot-picker trigger, its hover tip and the picker row label. All read
`2:00 PM ~ 4:00 PM` now, and the two hyphen rows in the picker went with them so the picker and the
toolbar agree. No selection, validation or booking logic changed.

## 2026-11-07 (date/time batch 1, `docs/date-time-format-audit-2026-11-07.md`) — the selected slot says `~`

The picked-block card and the merged event block printed `2:00 PM – 4:00 PM` with an en dash — the
only place on the page using it as a range joiner. Both now read `2:00 PM ~ 4:00 PM`, matching the
slot picker's existing `~` lines. Selection logic, colours and the toolbar are untouched.

## 2026-11-07 (bug fix, user report) — the legend squares stopped painting the whole screen

**Symptom:** hovering a legend square and moving the mouse away made the grid area
flash red / amber / grey for a split second.

**Cause (measured):** the squares carry the grid's real cell classes, and those own a
"hover label" overlay — `.cell-occupied::after` / `.cell-pending::after` /
`.cell-reserved::after` (`content: var(--hover-label)` = *Occupied* / *Pending* /
*Reserved*, `position:absolute; inset:0`, `transition: opacity 0.15s`). In the grid it
fills a cell (`td.hour-cell:has(.cell-content){position:relative}`). A swatch has **no
positioned ancestor** (`theme.css:1689` sets none, and nor does `.legend-item`,
`.legend-items`, `.legend-bar`, `.lw-page`, `.app-container` — all measured
`position: static`), so its containing block is the **initial containing block = the
viewport**.

While hovering it looked fine by accident: `.cell-*:hover { filter: brightness(1.2) }`
makes the swatch a containing block, so the overlay measured **8×8 px** (the 14 px box
minus the 3 px borders). On mouse-out the filter goes **instantly** while the overlay
keeps fading for 150 ms — measured at leave+0 ms **1440×900 px, opacity 0.258**,
+40 ms `0.031`, +120 ms `0`. That rectangle is the flash. No JavaScript is involved
(no listener touches it; injecting only `content: none` removes it).

**Fix:** one rule, next to the cell family so it wins on source order (same specificity):

```css
.legend-swatch::after { content: none; }
```

The swatch keeps exactly what it is for — the state fill and the 3px / no-border owner
ring — and the grid keeps its hover labels (verified: a red cell still shows *Occupied*
filling its 74×74 px cell). It also removes the second, smaller symptom: the 13 px
label text used to spill out of the 14 px square over the legend wording.

**Why the rule has to sit after `.cell-*::after`:** same specificity, so the first
placement (in the generic legend block at :1689) silently lost to the later cell rules —
the fix looked applied and did nothing. The receipt caught it.

**Receipt:** `tests/arrangement-slot-ownership.spec.ts` (existing legend test, +12
assertions): every swatch has `::after` content `none` before hover, during hover and
40 ms after leaving, its box is never viewport-sized, and the grid cell still renders
`Occupied`. Green 6/6; **red-check** with the rule removed fails at "legend swatch 2
paints no hover-label overlay". Screenshots: `/tmp/opencode/after-fix-leave40-{dark,light}.png`
(clean), against the pre-fix `/tmp/opencode/lg-leave-4-40.png` (whole page washed red).
Re-measured in dark and light themes; the cohort/venue legends use `event-*` classes
with `content: none` already, so they are untouched.

## 2026-11-06 (UI + bug fix, user brief `UI Update & Bug Fix — Pending Slots, Conflicts & Legend Styling.md`) — colour = state, border = owner

**The bug, measured:** a cell was painted by two independent arms and the engine arm won by
being checked first. The grid arm tests ownership (`proposer_id === auth()->id()`); the engine's
**busy vectors do not** — the cohort layer is ownerless by design, and any pending make-up row
painted `cell-pending`, the "Pending (You)" amber. Live proof on the demo DB: request 28
(proposer staff **5770**) on B111 week 9 Mon 13:30–15:30 appears in
`cohortBusyRanges(semester 1, cohort [4], 9)` — so as **5425** (any subject that shares cohort 4)
those cells styled themselves as *her* pending. With a subject that does not share the cohort the
same cells fell to the grid arm and read "Reserved by Others". That subject-dependence is the
"sometimes" in the report.

**The fix — ownership is data, then ONE resolver:**

- `MatrixIntersectionEngine` rows gain `mine`: lecturer-vector rows `true`; cohort class rows
  `false`; cohort make-up rows `proposer_id === viewer` (new optional `?int $viewerId`, default
  `null` = inert, so the enforcement callers are untouched).
- The page's busy tuple gains a 6th key `mine`. Rows that are the **same blocking fact** (my own
  class that also carries my selected cohort) are **merged** in `busyByWeekPayload()` with
  `mine = OR(twins)` — without that the cell tooltip would have printed "2 classes in the way".
- `classifyCell()` (one pure function, exported on `window`) decides the class from **both arms**:
  own pending → others' pending → own conflict → any block → too-soon/available. A red cell is
  3px iff **any** blocking row is mine ("is any row mine?", never "is any row not mine?").

**The visual law (user's table, verbatim):** pending = `--color-tertiary-container` + **3px
`--color-tertiary`** when it is yours, **no border** when it is another staff member's; conflict =
`--color-error-container` + **3px `--color-error`** when a cause is yours, **no border** for a
cohort's class, another lecturer's class in the room, or a venue that cannot host the class type.
Grey is left to `.cell-too-soon` alone (it used to double as "reserved by others").
`.cell-occupied--mine` is **added to** the base class, so the summary counters still count every
red cell once (an others'-pending cell now counts as Reserved → Unavailable instead of Pending —
the honest number; the summary bar is commented out today, so nothing visible moves).

**Legend — six rows, each swatch a real cell class** (so fill *and* border show, and it can never
drift from the grid):

| Swatch | Label | Hover text |
|---|---|---|
| `cell-available` | Available | FREE SLOT — CLICK to select as the replacement (slots inside the 3-working-day window are read-only) |
| `event-selection` | Your Current Selection | The slot(s) you have SELECTED for the replacement |
| `cell-pending` | Pending (You) | Your replacement request for this slot is WAITING for approval — thick border (3px) |
| `cell-reserved` | Pending (Others) | Another staff member's replacement request is WAITING for approval here — no border, you CANNOT BOOK it |
| `cell-occupied cell-occupied--mine` | Conflict (Yours) | CANNOT BOOK — your own Normal class or Replacement class is in this slot — thick border (3px) |
| `cell-occupied` | Conflict (Others) | CANNOT BOOK — VENUE CONFLICT (this slot is used by another class in this room),⏎COHORT CONFLICT (the related cohorts have another class at that time) |

Ownership hint line: `thick border (3px) = yours · no border = others'`. The shared partial
(`ui-legend-bar`) accepts either `true` (cohort/venue keep their exact wording and 0.5px demo) or a
list of demo/text lines; the borderless demo is the bare `.osd-demo`, so **no new CSS** was added
for it.

**Tips are plain text:** emphasis is capitalisation, and the Conflict (Others) break is a `\n`
(the engine renders with `pre-line`) — a `<br>` would print literally. One scoped rule keeps the
selection swatch's primary ring on hover (the grid's red flip is the deselect affordance).

**Known, by the user's call:** the room-type red (a lecture in a 28-seat lab) has **no** legend
line — VENUE CONFLICT means "occupied", not "unsuitable"; those cells are explained by their own
tooltip. Also observed, untouched: `?week=` deep links land one week late on this page (a
pre-existing arrival quirk; the week selector is the reliable path).

**Receipts** (testing DB, `:8030`, guarded fixture — the spec runs alone because
`week-filter-preserved` re-seeds `TestingFixtureSeeder`, which deletes every request):
`tests/arrangement-slot-ownership.spec.ts` **6/6** — as 5770 his pending is `cell-pending` 3px and
her pending `cell-reserved` 0px, as 5425 the mirror image, the same Thursday class is 3px for its
owner and 0px for her, the engine arm alone (real payload tuples + the real resolver) flags
`mine` correctly for both viewers, the five resolver rules + three crossing cases, and the legend's
six rows/tips. Red-check: with the pre-fix "always mine" flag the spec fails.
`tests/Feature/MakeUpBusyVectorTest.php` +2 cases, `ReplacementArrangementTest.php` +1 case,
`tests/Feature/UiLegendBarTest.php` (new) 4/4 including both reference pages' unchanged hint line.
Screenshots: `/tmp/opencode/arrangement-ownership-light.png` / `-dark.png`.
`venue-status-parity.spec.ts` is **data-dependent on the old demo state** (it pins request 26 on
B010 week 7) and fails on a freshly seeded DB — pre-existing rot, unrelated to this change.

## 2026-11-05 (UI/UX, user brief `UIUX Update — My Replacements After Submit.md`) — the success toast is gone; the new row is the receipt

**Change:** a successful submission no longer shows the `✓ Submitted — Pending Approval`
toast (with its `View →` link and details line) and no longer sits on a **1.2 s**
timer — the pause existed only so that toast could be read. The page now navigates
to My Replacements **immediately**, carrying the id of the request it just created:

```js
const newIds = (results || []).filter(r => r && r.ok && r.request_id).map(r => r.request_id);
window.location.href = '/my-replacements' + (newIds.length ? '?new-req=' + newIds.join(',') : '');
```

- `buildSubmissionToastMessage()` deleted (grepped first: the only other caller is the
  reference mock-up under `resources/views/ui-design-templates/`, which is not a loaded page).
- **Everything else in the success branch is untouched**: the ledger's
  `markConsumedByCode()`, `setRecentSlot()`, `deselectBlock()`, the slot clearing, the
  `selectionHistory` wipe and `updateCounter()` all still run before the redirect.
- The **conflict** branch is byte-identical — a failed submission keeps its modal, no
  redirect, no highlight.

**Server (additive only):** `ReplacementArrangement::submitBlocks()` now returns
`request_id` on each per-block result (null for a failure). `SubmitReplacementRequest`
already returned it; the Livewire layer simply dropped it. Nothing else reads that array.

**Measured** (disposable testing DB, fresh seed, `:8030`, guarded receipt
`tests/my-replacements-after-submit.spec.ts`):
submit → navigation **510 ms** (the old flow could never beat 1200); **zero** toasts
(the observer watches both documents and never saw one); arrival URL
`/my-replacements?new-req=1`; exactly one row flashed, and its cell animation was
`bookable-pulse 0.5s × 3` (the shared pulse, no new CSS); the URL cleaned itself; a
reload showed no pulse; the conflict path unchanged.

## 2026-11-05 (UI/UX pass, display only) — the duplicate-occurrence conflict reads as two labelled lines

The user's submission-conflict note, applied to the modal this page raises when `submitBlocks()` refuses a pick:

**Before** one mixed line — `B110 · Fri, 20 Nov 2026 · 12:00 PM–2:00 PM — This occurrence already has an active
replacement request — see My Replacements.`

**Now** two clearly labelled lines inside the same red conflict box:

```
Conflicted Slot: Week 6, Fri, 20 Nov 2026 · 12:00 PM ~ 2:00 PM @B110
This Occurrence: Already Has An Active Replacement Request.
```

- The slot half is rebuilt from the block being submitted (`weekData[week].label` + the day's abbr/date + the
  half-hour indices + the venue) — real values, never the example above.
- The `— see My Replacements` tail is gone from the modal. The server's own `duplicate_active_request` sentence is
  untouched (it is the signal the branch matches on, and `ReplacementArrangementTest` pins it).
- The trailing NOTE line is Title Case now: `Another Staff Member May Have Booked This Slot Before Your Submission.`
- Every other conflict type (occupied / span overlap / holiday / engine pre-check …) keeps its existing row verbatim.

**Receipt:** `ReplacementArrangementTest` still pins the server sentence this branch matches
(`already has an active replacement request`), and the page parses clean (the whole inline script boots: `weekData`
and `hours` are live). The conflict modal itself was **not** re-driven live in this pass — the only spec that reaches
it (`submission-conflict-refresh.spec.ts`) is the known-open `T3d` lane and is not green; that is unchanged by this
display edit.

## 2026-11-05 (SDD-waived — display/behaviour only) — the blocked arrival speaks first, and the cancel reminder stops being permanent

**Found by the user** during the manual `submission-conflict-refresh` walkthrough:
after the submission-conflict modal's **Refresh Page**, the arrival at
`/my-replacements?blocked=request-pending` showed *"Class cancelled — arrange
replacement when ready"* — a reminder about a cancellation **that no longer
existed** — and the entry-guard message ("This class already has a PENDING
replacement request.") never appeared.

Two separate faults, both in `public/js/ui-common.js`:

1. **Priority.** The `DOMContentLoaded` bootstrap asked
   `ClassCancellation.needsLoadToast()` FIRST and only fell through to
   `showEntryGuardToast()` in the `else` branch, so any live ledger note swallowed
   the arrival message. Now a `?blocked=request-pending|request-approved` arrival
   calls `showEntryGuardToast()` and **returns** — the note is neither shown nor
   spent, so it keeps its turn for the NEXT page load.
2. **An immortal note.** `applyLedger()` deliberately NEVER drops a
   *server-bridged* entry (`sessionId` + `exceptionId`) whose matches resolve to
   nothing — a rule from the era when **undo** could make a cancellation vanish.
   Undo is gone (2026-11-05), so that retention can now hold a note the app can
   never clear; `needsLoadToast()` therefore nagged on every single page load.
   The reminder is now **ONE-SHOT**: `markLoadToastShown()` writes
   `toastShown: true` through `ledgerUpdate()` the moment the toast is actually
   displayed (the bootstrap only), and `needsLoadToast()` ignores spent entries.
   A NEW cancellation is a fresh entry and still reminds once.

**Deliberately unchanged:** `showCancelToast()` (the immediate confirmation from
"I'll Do It Later"), the ✕ snooze semantics, the ledger's replay of the cancelled
block and its chip, and `applyLedger()`'s retention rule itself (it protects a
LIVE cancellation whose week simply is not on the current page).

**Measured** (read-only page loads against the demo data on `:8010`, a
server-bridged entry whose cancellation does not exist):
- first load of `/my-replacements` → the reminder appears **once**, and the stored
  entry gains `"toastShown":true`;
- an immediate reload → **no toast** (it previously appeared on every load);
- `?blocked=request-pending` → *"This class already has a PENDING replacement
  request."* with the **My Replacements** link, the cancel toast **absent**, and
  the stored entry still **unspent**;
- the next plain load → the cancellation reminder appears — deferred, not lost.

**Gates:** `node --check public/js/ui-common.js` · `tests/cancel-class.spec.ts`
on the disposable testing DB (fresh seed, `:8030`): **12 passed / 4 skipped**, so
the immediate confirmation toast, the ledger replay and the two-tab refusal are
unaffected.

## 2026-11-03 (SDD-waived by the user; the decision is recorded in `docs/venue-restrictions.md` R3) — the lab roster now matches the timetable

**Change:** `LectureSessionCatalog::ruleMap()` gained **nine** subjects in BOTH
`lab_access_module_codes` and `b006_allowed_module_codes`: BMIT2013, AMCS1013,
AMCS1043, AMIS1003, AMSE1003, BMCS3033, BMIS2003, BMIT1173, BMIT1723.

**Why (user rulings, verbatim):** *"allow this class : BMIT2013 (L) to execute
in lab."* and then *"are there any other subjects' L/T execute in lab but
disallowed ?? add them to the array."*

Every one of them already sits in a lab in the seeded real timetable — the
"9 kept as printed" set (`dataset/DATASET-NOTES.md` §3); class **#24**
(`BMIT2013 L`, Tue 14:00–16:00, **B009**, RSD2(S1)G2+G3, 14 students) is a
pinned seed invariant (`TimetableSeedInvariantsTest:69`). R1's `L → tutorial,
lecture_hall` therefore contradicted the timetable the app ships with. The
roster is **per-subject**: their L/T may now book any lab, and B006 too (RSD/DSF
cohorts pass R6); `P` keeps its base R1 row.

**Blast radius:** the map is the single authority — the engine `validateSlot`,
the Select-a-Session/producer pool and the client matrix
(`replacement-arrangement.blade.php:3628`) all read it. **No migration, no
demo-DB write**; `venues/modules.allowed_session_types` stay reference inventory
(editing them would have changed nothing).

**Behaviour now:** labs appear in the venue dropdown for those subjects' L/T, a
lab replacement passes the engine, and subjects OUTSIDE the timetable's lab-L/T
population (e.g. BMCS2053) stay denied.

**Receipts:** `SessionAllowedForVenueMatrixTest` sp5/sp6/sp8/sp15–sp20;
`EnforcementEngineValidateSlotTest` sp6/sp9/sp15/sp18–sp20;
`TimetableSeedInvariantsTest::test_t8_every_seeded_lab_lt_session_is_on_the_lab_roster`
(new — fails if a future import adds a lab-L/T subject that the roster lacks);
`venue-restrictions-enforcement.spec.ts` **2/2 green** on `:8000` (the client
negative re-pointed from BMIS2003/4288 to BMCS2053/5514, because BMIS2003 is now
on the roster). 51 targeted PHPUnit tests green; pint + phpstan clean.

## 2026-11-01 (SDD-waived bug fix #2 — the user's "skip sdd if possible") — reselecting the SAME slot no longer pops "Change Time Slot?"

**Bug:** with grid selections live, re-picking the EXACT SAME slot in the picker
popped `Change Time Slot? — You have selected slots on the grid. Changing the
time slot will remove them.` even though nothing changes.

**Root cause:** the selectSlot guard compared INDEXES only —
`(selectedBlock || getGlobalTotal() > 0) && index !== lastSlotIndex`. A session
arrival's anchor mirror is deliberately UNCOMMITTED (`lastSlotIndex` null), so
re-picking the online-mirrored slot — the very slot the trigger already names —
hit the guard (`0 !== null`) and popped the modal. (When the slot HAD been
committed first, `index === lastSlotIndex` skipped silently — which is why the
bug only bites the arrival flow.)

**Fix (guard comparison only, +1 closing brace included):** identity, not
index — `sameSlot` when the clicked slot matches the COMMITTED pick
(`slotPickerSlots[lastSlotIndex]` by sessionId + week + day + start + venue)
or, when nothing is bound, the same identity as the PINNED anchor
(`window.pinnedOccurrence` + `anchorSlotFromPinned()`); `!sameSlot` keeps the
existing confirm pair byte-identical. Same-session commit re-keys nothing
(`commitSlotSelection` only reacts to an identity CHANGE) → the grid
selections survive the unchanged re-pick untouched.

**Receipt (read-only, :8000, staff 5770, session=97&week=8):** arrival →
place a 4-slot block (day 5, hour 0) → re-pick item 0 → **NO modal**, 4
cells stay selected; re-pick item 1 (DIFFERENT slot) → the confirm DOES pop
(genuine-change law preserved). Zero page errors; every served inline script
`node --check` clean. Pre-fix repro: `confirmAfterSameReselect: true`.
Diagnostics `/tmp/same-slot4`...
Gates: pint ✓ phpstan errors:0 ✓ suite 279/279 ✓.

## 2026-11-01 (SDD-waived bug fix — the user's explicit "is it possible to skip sdd?") — the arrival conflict slot is visually auto-selected

**Bug (staff 5770):** on `/replacement-arrangement?session=97&week=8&from=my-timetable`
the strip named the conflict schedule (`AMCS2093 — Operating Systems (L) · Week 8 ·
Mon, Nov 09 2026 · 11:00 AM–1:00 PM @ B110 · DFT2 + DSF2`) but NO dropdown item
carried `.selected` until a manual click.

**Root cause:** `.slot-dd-item.selected` was written in exactly ONE place —
inside `selectSlot()`. Session-path arrivals deliberately skip
`applyDefaultSlotSelection` (the pinned-pair law never commits a pick —
`selectedOriginalSlot` stays null; the pair rides `pinnedOccurrence`), and the
boot-tail mirror `writeSlotTriggerFromAnchor()` Cosmetically wrote ONLY the
trigger label + tooltip — the visual class was never applied. Slot MATCHING
was fully correct (verified: trigger text + `Conflicted SLOT Selector:` tip
agreed the pinned identity byte-for-byte); purely a visual-parity gap.

**Fix (ONE block inside `writeSlotTriggerFromAnchor()`, +25 lines):** after the
anchor mirror toggles the matching item by FULL identity — `sessionId + 0-based
week + day + start + venue`, never "index 0" — `document.querySelectorAll('.slot-dd-item')
`. NO match → no toggle (fail-open). No state writes: no `selectSlot`/
`selectedOriginalSlot`/`lastSlotIndex` — the confirm-change guards, the
pinned-pair submit law and intent matching are byte-identical.

**Receipt (read-only, :8000, staff 5770):** arrival → item 0 (the conflict
slot) `selected: true`, items 1/2 false; `#confirmModal` NOT open on boot;
strip headline byte-identical ("Conflict Schedule / AMCS2093 — Operating
Systems (L) / Week 8 · Mon, Nov 09 2026 · 11:00 AM–1:00 PM @ B110"); manual
pick still works (item 1 → selected, item 0 drops); zero page errors.
Diagnostics: `/tmp/inv-arrival-selected.json` (pre-fix repro),
`/tmp/arrival-verify.json` (post-fix). Gates: `php -l` ✓, pint ✓, phpstan
errors:0 ✓, full suite 279/279 ✓.



All three are `data-tip` attributes on the EXISTING elements of
`.toolbar.toolbar-restructure` — **visible texts byte-identical**, shared
tooltip mechanism unchanged (renders **ABOVE**), zero new CSS/JS, no
PHP/DB/route changes (process: user-waived LEAN path — proposal only, no
reviewer rounds; source `prompts/pi-prompt-UIUX Update Replacement
Arrangement Toolbar.md`).

**a) The conflicted-slot picker** (`#slotTriggerText`) now tips
`Conflicted SLOT Picker : (L) Week 14, Thursday, 24 Dec 2026, 9:00 AM -
11:00 AM @ B100` — assembled from the slot's REAL fields (type letter,
0-based `week + 1`, `slotDayNames`, `slot.date`, `to12h` times, venue
code) by one page-local `applySlotTip(slot)` called at EVERY trigger
writer (arrival anchor :2661, auto-pin :3445, picker reset :3620,
revert-fallback :3708, pick :3896). **Fail-open:** the tip is removed
whenever the trigger reads `Select a slot to replace` or the data is
genuinely absent (an empty `session_type` — never a fabricated letter).
**Same-day user report (the apply's ONE PHP change):** the URL-arrival
boot-tail anchor restore was CLOBBERING the auto-pin's tip — the virtual
anchor carried no type, so fail-open wiped it (label visible, no
tooltip). Fixed at the honest source: `pinnedSessionPayload` now ships
the REAL `session_type` (+ the numeric day) → the arrival trigger tips
the full slot (`(T) Week 14, Thursday, 24 Dec 2026, 2:30 PM - 3:30 PM @
B107`), and the revert-restore anchor path (:3708) tips fully too.

**b) The week select** (`#weekSelector`) gains
`Select the WEEK that you want to arrange the replacement in` through the
`ui-week-nav` partial's EXISTING `selectTip` param (null-by-default →
every other page byte-identical; the prev/next arrow tips untouched).

**c) The subject select** (`#subjectSelector`) tips
`Conflicted SUBJECT Selector : AMSE1003 - Software Engineering` — one
`applySubjectTip(sel)` re-assembles `code + ' - ' + name` (the options
read `CODE — NAME` with an em dash; the TIP's hyphen is per the frozen
format) and is bound at boot `change` + every programmatic set path
(`onSubjectChange` :2846, confirm-cancel revert :2859, build :2829).
**Fail-open:** cleared whenever nothing is selected — this REPLACES the
old `syncSubjectTip` writer, whose empty-state hint ("Select a subject
first to trigger the timeslots selector") is gone by the fail-open law.

Gates: pint ✓ · phpstan(1G) 0 ✓ · page-script `node --check` ✓ · receipt
`tests/rearrangement-toolbar-tooltips.spec.ts` (run green at apply).


## 2026-10-25 (SDD arrangement-clear-guards-cross-week, BUG-08 user report) — the clearing-change confirms fire cross-week

**The bug (Playwright-replied to the user's report):** pick a slot at
Week 6 (the earliest-bookable landing of `?session=67&week=14`) → hop
`weekSelector` to Week 8 → a venue change, a subject change AND a
conflicted-slot change ALL proceeded SILENTLY — no "Change Venue?" /
"Clear Current Selection?" modal — while the internal store still held
the selection (the counter stayed "4 of 4 slots" through every step).
The same changes WITHOUT the hop popped the modals (the legacy receipts).

**Root cause:** the three clearing-change guards keyed on the CURRENT-
WEEK pointer (`selectedBlock`) alone; the multi-week store
(`selectedSlotsByVenue[venue][week]`) — which the counter/Clear-All/
leave-guards read via `getGlobalTotal()` — never entered their
conditions, so any hop away from the selection week disarmed them
(`loadCurrentWeek()` nulls the pointer on a selection-less week).

**The fix (users' expected contract kept verbatim — the copy never
moved):**
1. the THREE guards widen to the leave-guard family
   `(selectedBlock || getGlobalTotal() > 0)` at `onVenueChange`,
   `onSubjectChange`, `selectSlot`;
2. `confirmChangeWithSelection`'s early-out widens the same
   (`!selectedBlock && getGlobalTotal() === 0`) — otherwise the widened
   subject/slot guards reeled through it silently (review R1 blocker 1);
3. NEW `discardAllSelections()` — the "Yes, Change" proceed wipes the
   WHOLE store (no cross-week residue → the counter drops honestly to
   "0 of N"; the BUG-06 disagreement class dies with it), pays its OWN
   `updateCounter()` + `updateSelectionSummary()` (review R1 blocker 2 —
   `deselectBlock()`'s rider is dead when the pointer is already null),
   clears the undo stack (the proceed()/pageshow explicit-discard law),
   and SPENDS the booking intent by a STORE-WIDE scan with the exact
   `intentMatchesBlock` fields (review R1 blocker 3 — the pointer-only
   capture missed the cross-week case and the pre-fill would have
   RESURRECTED on the next reload against the user's explicit discard);
4. the hop itself stays silent-by-design (the multi-week persistence law
   — pinned in a test row).

**Gates:** the new spec `tests/clear-guards-cross-week.spec.ts` 8/8 ×2
(rows: the hop-silent receipt; venue-fired + No-restores + the counter
stays; venue-Yes honest-clear incl. `#selCount`/Clear-All disabled;
subject-fired + cancel-revert + Yes; slot-fired; the no-hop baseline);
`tests/confirm-guards.spec.ts` 16/16 tripwire; pint; phpstan-1G 0;
phpunit 258/258. One widget-walk flake observed in an intermediate run —
all decisive reruns green.

## 2026-10-24 (SDD selection-budget-original-duration, user law) — the selection
budget flexes to the Original Conflicted Class duration

**The bug (the user's live report, screenshot-backed):** the pinned 1-hour
AMSE2003 (T) W14 class allowed TWO 1-hour selections in two different weeks
(Week 6 + Week 7 = 2 + 2 slots = the stale 4-slot budget). The budget
booted at 4 and the commit clamp only RAISED it (`Math.max`) — it never
clamped DOWN to the 1-hour occurrence's own span.

**The law (user verdict, verbatim intent): "make it flexible to the
Original Class Conflicted duration"** — the budget `MAX_SELECTION` =
the occurrence's own span at EVERY occurrence-grain site (three:
the boot URL branch, the pinned hydration, the commit clamp). A 1-hour
class → "2 of 2 slots"; a 2-hour class → "4 of 4 slots"; the second pick
in another week refused with the occurrence-grain toast wording.
**SUPERSEReded:** the Oct-09 "4-slot floor so a shorter class can book
twice" decision.

**The F-8 narrowing:** the "URL keeps INITIAL authority" renames to the
BLOCK-WIDTH authority only — `urlSpanLocked && opts.auto` commits keep
their block width but the BUDGET still flexes to the committed span (the
handoff path's row rides the same law).

Receipts: the lane spec 5/5 (the T-row second-pick refusal + the L-row
regression guard); confirm-guards 16/16 (the file's storage-state anchor
added — the rows died on the login redirect EVEN BEFORE this change —
the regime re-anchor); ui-regression TC-4.x dynamic-strings (the
`of 4` literals re-pointed); MANUAL-TEST-CASES row re-pointed; pint;
phpstan-1G; phpunit 258/258; the spot battery green (replace-now 6/6
standalone after the first-run flake).

## 2026-10-24 (SDD venue-restrictions-enforcement) — the venue dropdown + the booking-intent fallback ride the enforced module matrix

**The matrix (data-only change):** `PAGE_DATA.ruleMap` now carries the
module-conditioned keys (`lab_access_module_codes`, `b006_allowed_module_codes`,
`b006_focs_programmes`, `b006_banned_programmes`, `b006_venue_code`). The
client's one composition helper `venueMatrixAllows(type, rawRoomType,
venueCode, moduleCode, cohortCodes)` mirrors the PHP gate (design D2) — ONE
formula, no early-return chain; the programme = the ALPHA PREFIX of the
stripped compact cohort labels. THREE consumers delegate:
`venueEligible(v, ctx)` (the dropdown filter), the `blockedVenuesPayload`
server change (per-session gate via `sessionVenueEligible` — the grid's
occupancy truth is now module-conditioned), and `consumeBookingIntent`'s
prefill predicate (the one-source drift the frozen design closed).

**What you will SEE:** a networking subject's L/T ctx now offers the labs
(B009/B010/B011/B005-per-R2-capacity/B006) in the dropdown + the grid,
where today only halls/tutorials were offered; non-networking L/T ctx
shows zero new rooms; B005 stays hidden for D* cohorts exactly as before;
no copy, no flags, no legend changes (the silence law).

**Gates:** pint/phpstan-1G(0); phpunit **258/258** (19 new receipts;
`VenueRestrictionConflictTest` + seed invariants untouched + green); the
spot battery 25/25 (`--grep-invert "TC70"`) + venue-db/timetable-wiring
11/11 extra; Playwright `venue-restrictions-enforcement.spec.ts` 5/5
(browser rows: the dropdown positive/negative; the modal browser row
BLOCKED — no conflicted networking-L on the demo deck, the Feature
harness covers the pool instead).
## 2026-10-24 (SDD arr-slot-original-venue-sync, Bug 2 of the 5425 investigation, user-approved) — the venue label follows the picked schedule's ORIGINAL room

**The law (user, 2026-10-24):** every NON-AUTO `slotTrigger` pick re-selects
the picked conflict schedule's ORIGINAL room — `slot.venue`, read at runtime
(never hardcoded): BOTH the dropdown's underlying selected value AND the
`.venue-dd-label` (parity). The OPTIONS keep the `buildVenueFilter` law
untouched. Orig NOT offered → the standing fallback law: the first filtered
venue ONLY when the current venue would render dead (else keep current — no
new toast/chrome). This closes **Gap A** (a same-session pick ran the venue
family zero times before) and **Gap B** (a session-change pick kept an
eligible-but-inherited venue).

**Where:** `commitSlotSelection()` in `replacement-arrangement.blade.php`.
The session-change branch keeps the re-derive + the eligibility fallback
VERBATIM but now explicitly on `opts.auto` — the pre-boot arrival laws
(default pick, urlParams pick) stay byte-identical; the first boot shows the
NEW parity hook `window.__venueSelected()` (read-only; the Test-5 surface,
like `__fillVenueChips`/__rDebug). The new synchronisation runs under
`window.__bootDone && !(opts && opts.auto)` on EVERY manual pick.

**Reality check (probe receipts, staff-5425):** 99/8 = AMSE1003 L W8 @ B111;
38/14 = BMSE2163 P W14 @ B010; 67/14 = AMSE2003 L W14 @ B100 (+T @ B100).
No session carries multiple conflicted occurrences and every orig room
self-fits its own ctx — the pure multi-week Gap-A variant and the
orig-not-offered row stay BLOCKED (documented in the lane, never invented);
the fallback half is covered by its verbatim clone (the arrival law) in the
spot battery.

**Gates:** `tests/arr-slot-original-venue-sync.spec.ts` 5/5 ×2 (plus setup
3/3); spot battery (strip-anchor / session-arrival-pin-guard / default-pin /
venue-cross-week-handoff / arrangement-earliest-week-default /
venue-intent-modal / replace-now, `--grep-invert "TC70"`) 25/25;
pint passed; phpstan-1G 0 errors; phpunit 230/230. NO PUSH.

**Round 2 — the 68/14 whole-red sighting (the user's report, 2026-10-24):**
the auto-pin's default pick NEVER reaches `commitSlotSelection`
(`applyDefaultSlotSelection`'s branch-1 pinned-slot early-return — the
facts hydrated from `PAGE_DATA.pinnedSession`), so a subject switch left the
inherited venue (B100 for the 68/14 landing — P-ineligible) = the STRIP read
`@ B010` while every cell red. The sync is now a SHARED
`syncVenueFamily(slot, phase)`: the manual pick path (commitSlotSelection)
and the POST-boot auto-pin path (applySubjectChange's tail; equal/no-target
rebuild skipped) both call it — the venue agrees with the strip BEFORE a
manual pick; pre-boot arrivals stay excluded by the `__bootDone` guard
(byte-identical bridge fallback). **Gates:** spec 9/9 ×2 incl. the NEW
68-sighting row (label B010 + bookable cells WITHOUT a manual pick); spot
battery 25/25; pint; phpstan-1G 0; phpunit 230/230. NO PUSH.

## 2026-10-24 (the user's keyword-voice UI directive) — Won't Fit toasts + the booking-intent banner speaks in colors

**The voice rule (applied to this family):** the keyword that carries the
message = CAP + bold + a theme token — 🔴 red = the problem (`Won't Fit`,
`no longer available`), 🔵 blue = the reason/bridge (`— some part is taken.`,
`— an existing class already occupies it.`), 🟢 green = the action (`Free
Cell`, `Cell`, `Pick another slot`). Tokens only (`--color-on-error /
on-primary / on-success-container`) — no hex; both themes carry all three.

**1) The two `selectBlock` refusals (`fitBlock` guard)** — the old 108-char
lines overflowed the 480px toast bar (the user's clipping report) and read
wordy. Now `showRich` (see 4):
- span-end: **"Won't Fit Today — pick an earlier Cell."**
- part-taken: **"120-min block Won't Fit — some part is taken. Pick a free
  cell below."** (the "The …-minute block does not fit here — part of it is
  already taken…" prose is gone).

**2) The manual-arrival banner reason (slot gone):** the ambiguous "(a block
already holds it)" is rephrased — "is **no longer available** on the B002
grid — an existing class already occupies it. **Pick another slot**
manually."

**3) The banner attribution clause:** now 🟢 **Pre-selected AMCS2093 (L)** ·
🔵 its sessions fit B002; · bold `pick another free slot` · 🟢 **the
pre-selection stays** (one voice, per venue-intent-banner-kind).

**4) Mechanism — `ToastManager.showRich()` (opt-in, `ui-common.js`):**
`show()` now delegates to a shared `_present(msg, opts, asHtml)`; the plain
path is byte-for-byte the same contract (every positional caller untouched),
`showRich(msg, duration)` renders `innerHTML` for the keyword spans.
Developer-authored CONSTANT strings only — comment says so at the call site.

**5) The toast bar widened 480→560px** (`theme.css`) — the user's call, so
the new CAP+bold lines fit without clipping. Shared bar → global effect, all
pages.

**Test contract: ZERO edits needed** — every locked phrase survives verbatim:
`no longer available` (venue-intent-modal B002 row), `Pre-selected
AMCS2093`, `its sessions fit B110`, `the pre-selection stays` (C2b + B002).
Receipts: `tests/venue-intent-modal.spec.ts --grep-invert TC70` green, all
rows.


## 2026-10-24 (follow-up to replacement-strip-stale-anchor, user-directed) — the trigger speaks the picked-slot format + the slot picker 60% wider

**1) The trigger format (the user's "why 'Auto-pinned: the W14 occurrence …'?"):**
the post-switch auto-pin note now uses the SAME short human format as a
picked slot — `W14 · Dec 24 · 12:00 PM–1:00 PM`. Mechanism: promoted a shared
`slotTriggerLabel(slot)` formatter (single source for BOTH writers: the
user's pick in `commitSlotSelection` and the post-switch auto-pin in
`applySubjectChange`; the 2026-10-11 BRIDGE PATCH's +1 week-number law lives
inside the helper). No 'Select a slot to replace' regression (the no-row path
stays).

**2) The slot picker 60% wider (the user's width rule):** `.slot-dd` flex-basis
180→288px, cap 240→384px; `.slot-dd-panel` min-width 320→512px (×1.6 on all
three, commented in the blade's <style>).

Gates: `replacement-strip-anchor` **4/4** (the trigger assert retargeted to
the new format); the spot battery (intent-modal + pin-guard + default-pin +
cross-week + earliest + replace-now) **24/24**; pint ✓ · phpstan-1G **0**.
phpunit NOT re-run this micro-round (Blade-only string/CSS change; 230/230
stands from `548c84d` 40 minutes ago). Demo DB untouched.


## 2026-10-24 (SDD replacement-strip-stale-anchor, Bug 1 of the 5425 investigation, user-approved) — the Conflict-Schedule strip follows the LIVE pin after a subject change

**The user's Playwright-gated Bug 1:** on `?session=99&week=8&from=replacement-home`
(AMSE1003 · W8 · B111), changing `subjectSelector` → BMSE2163 reset
`slotTrigger` to "Select a slot to replace" while the Conflict Schedule strip
kept painting the **boot-pinned occurrence** (Week 8 · Mon, Nov 09 2026 ·
9:00–11:00 @ B111) under the NEW subject's name; the picker lived in W14.

**Root (verified):** two "selected slot" sources — T18's POST-BOOT switch
auto-pins the new subject's earliest conflict (`window.pinnedOccurrence =
{38, 14}`, week-nav → W14) but `renderTitleSummary`'s slot line built its
anchor from `anchorSlotFromPinned()` — a virtual anchor frozen at boot from
`PAGE_DATA.pinnedSession` + the boot-hydrated `urlParams`. (Second half: the
"Auto-pinned: the W14 occurrence …" trigger note was written BEFORE
`renderSlotPicker`, which re-sets "Select a slot to replace" internally —
the note never survived.)

**The fix (one blade, two parts, pre-boot behavior untouched):**
- `renderTitleSummary()`: after boot, when a live `window.pinnedOccurrence`
  exists and its occurrence is in the CURRENT subject's conflict list, the
  anchor = that real pick-shaped slot (reused `extractSlotsForSubject` — no
  new data path); otherwise the boot anchor (byte-identical pre-boot).
- `applySubjectChange()`: the trigger note is written AFTER
  `renderSlotPicker(slots)` so "Auto-pinned: the W14 occurrence …" survives.

**Live receipt:** 99/8 → BMSE2163 → the strip reads `Week 14 · Thu, Dec 24
2026 · 12:00 PM–1:00 PM @ B010` (no Nov-09/B111 remnant) + the trigger =
"Auto-pinned: the W14 occurrence (Thursday) — the grid highlights it; submit
when ready". Bug 2 (the venue label re-validation) = HELD by the user.

Gates: the NEW `tests/replacement-strip-anchor.spec.ts` **4/4**; the spot
battery (pin-guard + default-pin + cross-week + earliest + intent-modal +
replace-now) **24/24**; pint ✓ · phpstan-1G **0** · phpunit **230/230**
(the blade = a PHP file). TC70 never ran; the demo DB untouched.


## 2026-10-23 (the user's wording corrections + the chip staleness fix)

The user's live report + corrections:
- **The staleness fix (root of his "B005/B006 = Computer Lab" sighting):**
  the arrangement's chip fill ran ONCE at boot — a venue switch left the
  chips stale (my probes re-freshed every load and saw correct values, so
  the = the boot-only pass = the = = = held until the = named
  `window.__fillVenueChips(code)` now re-fills on EVERY venue switch
  (`applyVenueChange`). Live receipt: B006 boot ✓ → dd switch to B005 → the
  info chip = "Lab. For PRACTICAL Class. DEGREE students only." + the cap
  chip = "Capacity — 28 seats" ✓.
- **The wording corrections (DB + migration drafts + mock-data mirror):**
  - B005: "Lab. For PRACTICAL Class. DEGREE students only." (no Hardware
    Lab; degree-only restated per the user).
  - B006: "Cisco Lab. Networking & IoT equipment room. For FOCS cohorts
    only." (no "not permitted" phrasing).
  - Every Tutorial Room: "Tutorial Room. For PRACTICAL and TUTORIAL."
    (no "Seats 35").
  - B009–B011: "Computer Lab. For PRACTICAL." ; B110/111: "Lecture Hall.
    For LECTURE." (the = the = the user's CAP/no-s convention applied).
  - The subject types = CAPS as asked; BOLD inside the hover tooltips is
    not possible (the shared tooltip renders text-only) — recorded.
- Receipts: 16 spot green; pint ✓; phpstan 0 ✓.


## 2026-10-23 (chip parity fix) — the capacity badge paints IDENTICALLY on both pages

The user spotted the venue page's capacity chip looking different from the
arrangement's. Root = TWO CSS traps: (1) the `.badge-capacity` blue class
was scoped under `.venue-side-chips` — a wrapper the venue page doesn't use
(its chip sits beside the dd without the group), so the blue never reached
there; (2) a `.venue-side-chips .badge` padding override (3×8) outranked
the base/standalone 4×10 by specificity on the arrangement only.
Fix: `.badge-capacity` = a STANDALONE class (blue bg + radius + padding +
its own svg sizing) consumed both pages; the group rule lost the padding
override (a receipt comment explains the trap). Live parity receipt:
bg/color/radius/padding/height all EQUAL (23px) on both pages.


## 2026-10-23 (the user's chip ask, round 2) — the capacity chip = the cs-badge look

The user referred to the arrangement page's cs-badge (the blue pill at the
Conflict Session strip): the capacity chip now reuses that design —
- the new shared class `.venue-side-chips .badge-capacity` in theme.css =
  the cs-badge shape (the primary-container BLUE background, the
  on-primary-container text, the same 4×10 padding + 999px radius; a
  120px overflow guard), replacing the neutral badge-past on BOTH pages'
  #venueCapacity;
- the content = one row guaranteed (the inline-flex row, height ~23px,
  the = verified live: oneRow true, bg = the blue container token, flex);
  the digit sits right of the 👥 icon with a 4px gap.
- The description info-chip stays neutral (the user's ask covered only the
  capacity badge).
Spot battery: C2+pin rows green; cross-week green; pint ✓.


## 2026-10-23 (the user's chip ask, inside SDD venue-description-doc-b006-rule) — venue-side chips

The user amended the description display into reused pill chips (theme.css's
.badge family + the shared data-tip hover system; neutral .badge-past only):
- **Capacity chip** [👥-icon + number] right of the venue dropdown, tooltip
  "Capacity — N seats": on the venue page it REPLACES the plain
  "Capacity: N" span (same id #venueCapacity, same spot); on the
  arrangement page it is NEW (the = the = it fills from
  MockData.venues = the venues payload).
- **Description chip** [info-icon, tooltip = the FULL text]: arrangement page
  ONLY (the = the = the = = = the user's option: not ok on the venue page
  yet = TBD); the plain description line on the arrangement is retired (the
  tooltip carries it). The venue page keeps its plain description line.
- Placement = the user's word: "right side of venue dd — 靠着它" (a
  .venue-side-chips group appended after the dropdown). No new colors; token
  CSS only (added in theme.css).
- Live receipts: B006 — the venue page cap chip = 32 + "Capacity — 32 seats"
  + the desc line still on; the arrangement page = 2 chips (the svg count = 2),
  the desc tooltip = the full FOCS sentence. Spot battery **71 green** (only
  the documented TC34/35 reds); pint ✓; phpstan-1G 0 ✓.


## 2026-10-23 (SDD venue-description-doc-b006-rule, the sv's directive) — every room carries a plain DESCRIPTION (venue + arrangement pages)

The sv (via the user): "add descriptions to every ROOM… ignore advanced
functions/backend like priority." Choice A applied to the viva DB:
- The reversible migration `2026_10_23_000001_add_description_to_venues_table`
  added `venues.description` (nullable) + filled the first-draft texts; the
  DOWN drops the column. A pre-migration snapshot exists at
  `backups/venues-description-baseline-2026-10-23.dump` (pg_dump -Fc, 27 tables).
- The venue page: a `.venue-description` line under the venue dropdown
  (hidden until the payload fills it); the payload serves `$venuesJs[].description`
  + the viewed room's `$venue.description`.
- The arrangement page: the same line under the venue dropdown trigger;
  the payload = `venuesPayload[]`.description (canonical from the DB).
- `mock-data.js` venue entries mirror the DB texts (documented drift guard:
  update both or the DB wins).
- Live receipts: B006 shows "Cisco Lab. Networking equipment room. FOCS only:
  DFT, DSF, RSD permitted; RAF, RBU not permitted." on BOTH pages; B002 shows
  the tutorial line.
- The docs: `docs/venue-restrictions.md` gains **R6** (B006 = FOCS-only gate:
  DFT/DSF/RSD allowed; RAF/RBU never; scope = B006 only; the priority nuance
  dropped per the user; the 2 live AMCS1013 DSF sessions = future conflicts
  cross-ref) + **R7** (descriptions enforced) + the positive restatement of
  R2 ("B005 is ONLY allowed degree students").

Gates: pint ✓ · phpstan-1G **0** ✓ · phpunit **230/230** ✓ · the spot battery
(venue-timetable + intent-modal + default-pin + pin-guard) **69 green with
only the documented TC34/35 baseline reds**. No demo-DB reseed; TC70 never ran.


## 2026-10-23 (SDD venue-intent-ghost-success-spot, the user's live bug report) — the ghost success despawns honestly

**The report:** the venue-page modal ("Arrange a replacement in B002 on
Fri, 30 Oct 2026 at 12:00 → AMCS2093 (L) W8 Nov 9 11:00~13:00 → Arrange")
landed with the success toast "Pre-selected from your venue booking…"
**but zero cells pre-selected** (B002 Fri: 12:00–13:00 free, 13:00–14:00
occupied — a 2-hour class cannot span there).

**Root:** the boot's PRE-build consume judged the not-yet-painted grid
(`r:manual?false`, span 4 pass), placed a ghost + fired the success toast;
the boot's own `buildTimetable()` then painted the REAL occupancy and
`loadCurrentWeek()`'s restore guard despawned the block silently
(a span cell not `cell-available`), the intent already spent — no banner.

**The fix (the boot tail, one strike):**
- After the real grid paints, the SAVED selection is re-validated against
  the real cells (the ghost is detectable only via `selectedSlotsByVenue`
  — `selectedBlock` is already nulled by `loadCurrentWeek`).
- A ghost: the saved entry drops, the lying success toast RETRACTS
  (`toast.dismiss()`), the intent re-arms from the untouched `urlParams`
  via `resolveBookingIntent()` (the session-cancel rule stays honored), and
  `evaluateBookingFit()` speaks the honest manual banner — with the
  venue-intent-banner-kind attribution clause, now armed for the SESSION
  path too (from the = the = MockData module/session facts).
- The success toast only ever valid when the block SURVIVES the real grid.

Receipts: repro ✓ → fixed end-state (the banner + the clause + no ghost
cells, `barVisible: false`). venue-intent-modal **10/10** (the NEW B002 row);
the battery spot (cross-week + venue-book + pin-guard + earliest-week) **17/17**;
pint ✓ · phpstan-1G 0 ✓ · phpunit **230/230** (the blade = a PHP file). The
demo DB untouched; TC70 never ran.

## 2026-10-23 (SDD venue-intent-banner-kind, the user's option 2) — the manual-arrival banner is kind-complete

The C2 follow-up (venue-c2-toast-noise 56d769b): the own-busy arrival (a
booked slot the proposer himself teaches, or a placeholder cell) is NOT
silent — it already speaks via the amber `#bookingIntent` banner + the
cell pulse + the subject pre-select. A floating toast = a redundant third
voice, rejected. **The one voice now says everything:**

- The manual-branch banner (`renderBookingIntent()`, the `intentNeedsManual`
  family) gains the fallback ATTRIBUTION clause when the fallback prefill
  armed this arrival (the manual path never consumed it):
  *Pre-selected AMCS2093 (L) — its sessions fit B110; pick another free
  slot — the pre-selection stays.* (echoes the success-toast wording).
- The no-match banner (the zero-compatible family) + the selectBlock
  user-click toast = untouched. No new colors/CSS (a plain `<em>` inherits
  the banner tokens).

Receipts: venue-intent-modal spec **9/9** (the NEW C2b row 2.7s; C2b ×2 solo
green 11.8s each); battery spot (cross-week + venue-book + pin-guard) **14/14**;
pint ✓ · phpstan-1G 0 ✓ · phpunit **230/230** (the blade is a PHP file). The
demo DB untouched; TC70 never ran.

# Changelog — Replacement Arrangement (Selected Subject Page)

## 2026-10-20 (SDD arrival-grid-no-pin — the user's arrival law, the A decision) — the ?session pin = data only; the grid never follows it

**The reversal**: a pinned arrival (`?session=…&week=N`) does NOT
position the calendar anymore. The bridge's two position writers are
retired — the boot's `weekNav._currentWeek = pinned.week - 1` branch and
the post-populate `selectWeek(pinnedIdx)` call (which also persisted
`arrangementWeek = the pinned week` — that storage rent dies here; the
saved weeks = the user's own navigation only). The landing:

- plain + saved week → the saved week (the Q2-A working-week promise);
- plain + memoryless → Earliest Bookable (3c60977's default);
- **pinned (any `?session=…&week=N`) → Earliest Bookable ALWAYS**
  ("doesn't matter where they came from"), saved included;
- **combined pinned+intent URLs** (`?session+&venue&date&time` — the
  venue-[Arrange] family, the A6 flow): the `resolveBookingIntent`
  jump WINs the landing (the booked-date week + the auto-placed block)
  — the destination = the choice made seconds ago (the user's A
  decision), while the pinned pair keeps riding the strip + the submit.

The pin retains ALL its data lives: `pinnedSessionPayload` untouched (no
server change), the strip's occurrence facts + highlight unchanged, the
submit pair unchanged. The now-stale receipts were retuned:
`session-arrival-pin-guard` S1 (its selector assert = the earliest
derived at runtime; the arrangementWeek-saved assert deleted; the
S3 row's click leg hardened — the class-modal's SHOW transition made
the button wobble under load), and
`arrangement-earliest-week-default` D-row3 inverted + its header chain
reworded. The new `tests/arrival-grid-no-pin.spec.ts` carries the law:
the pinned-memoryless landing, the pinned-with-saved landing (the saved
week untouchsafely left in localStorage against the bridge), the
destination-jump receipt. Degenerate edge: no bookable week anywhere →
the pinned arrivals stand on week 1 like the memoryless family (the
`if (eb)` guard). No phpunit delta (blade-JS only).
## 2026-10-20 (SDD arrangement-earliest-week-default — the user's own idea, Q1–Q3 decided) — fresh landings stand on the Earliest Bookable week

`#weekSelector` on `/replacement-arrangement` now follows the priority
chain (frozen): **URL pin → saved week (`arrangementWeek`, else the
legacy `currentWeek` migration) → Earliest Bookable → week 1**. A plain,
no-URL, MEMORYLESS landing (first visit / cleared storage) stands on
`firstBookableDay(weekData)` — the same truth the page's own "Earliest
bookable" button uses (Sundays + holidays + lead-time skipped). A saved
week keeps winning (the working-week promise, Q2 = A); the landing is
SILENT (Q3 = A — this change adds no toast; the page's own pre-existing
"Undo" bar family on plain landings is unrelated — stash-proven on the
baseline). The probe for "did a saved week exist" runs BEFORE
`weekNav.load()` on purpose: load()'s one-time legacy migration would
promote the `currentWeek` key mid-run. Rows: the new
`tests/arrangement-earliest-week-default.spec.ts` — D-row1 (memoryless =
Earliest Bookable; the storageState-enforced clean context), D-row2 (a
saved bookable week beats the default — no hardcoded value, derived at
runtime), D-row3 (the pinned bridge wins even memoryless: the selector
= 13 and `arrangementWeek` = '13' — consistent with
`session-arrival-pin-guard`'s receipts). Regression set green:
(default-pin 3/3, replace-now, venue-cross-week-handoff 2/2,
session-arrival-pin-guard 3/3, venue-intent-modal 7/8) with the
documented pre-existing family: C2's toast-poll noise + the two
venue-timetable baseline rows (TC34/TC35). No phpunit delta (blade-JS
only). The intent nuance (design D3): `?venue=&date=&time=` memoryless
landings may still auto-jump via `resolveBookingIntent` — that path's
own pre-existing contract, untouched.
## 2026-10-20 (SDD session-arrival-pin-guard — user report, 2 sightings, user-approved) — the ?session= arrival pin is no longer hijacked

Every `?session=` handoff (my-timetable Replace Now, replacement-home
Arrange Replacement, the venue intent handoff) hydrates an honest server
pin — then the boot's OWN subject programming (pre-`__bootDone`) let the
T18 earliest-conflict auto-pin HIJACK it: `window.pinnedOccurrence` was
rewritten to `{97, 8}` (the joint (L) lecture's Deepavali Monday) while
the user had clicked the practicals' Christmas sessions, the strip
rendered the lecture's `(L)` + joint cohorts + `18 + 15 = 33` over the
pinned practical, and submit would file the lecture's pair.

The fix (2 edits, one file): (1) the auto-pin gate gains
`window.__bootDone` — on arrivals the existing else-ride keeps the
pinned session and `courseCtx()` resolves the strip from the pinned
session's own facts; (2) the `window.urlParams` shadow write (a true
repo-wide zero-reader fork) is DELETED — no local reroute (routing it
would have re-created the hijack on the POST-BOOT path).

Verified live (the user's two sightings, staff 5770):
- `?session=49&week=14&from=my-timetable` → strip = `(P) | Week 14 ·
  Fri, Dec 25 2026 · 11:00 AM–12:00 PM @ B011 | DFT2 (S1) G1 | 18`,
  pin = `{49, 14}` (was `(L) … 18 + 15 = 33`, pin `{97, 8}`).
- `?session=39&week=14&from=replacement-home` → strip = `(P) | Week 14 ·
  Thu, Dec 24 2026 · 1:30 PM–2:30 PM @ B010 | DSF2 (S1) G1 | 15`,
  pin = `{39, 14}`.

Post-boot T18 semantics byte-identical (default-pin 3/3 green — genuine
subject switches still auto-pin + auto-navigate the earliest conflict).
The grid auto-nav residual (the arrival grid landing/persisting the
earliest conflict's week) was RESOLVED THE SAME DAY per the user's
explicit decision B: the auto-nav block gains the same `__bootDone`
conjunct — arrivals keep the grid standing on the PINNED week, nothing
is persisted by the jump (the saved working-week memory holds the
user's clicked week, e.g. `arrangementWeek` = 13 on the 49 receipt,
never the earliest-conflict 7), and post-boot auto-navigation is
byte-identical. The venue-intent A6 family + the replace-now family
stayed green; C2's toast-poll fail remains the stash-proven
pre-existing noise.
Sequencing: this change applied only together with/after
`venue-cross-week-handoff` (0eec527 first — the ordering rule in its
T7). Playwright: the new `tests/session-arrival-pin-guard.spec.ts` 3/3;
the regression set (default-pin / replace-now / venue-intent-modal /
venue-cross-week-handoff) 15 green + C2's toast-poll fail = the
stash-proven pre-existing noise (fails identically without both
changes). The amendment lineage of the still-open
`occurrence-week-pin-truthfulness` T18 rider — this change amends
exactly that rider's arrival firing.
## 2026-10-20 (SDD venue-cross-week-handoff — the arrival side of the threaded week)

The `?session=…&week=N` handoff's `week` now carries THE PINNED
OCCURRENCE'S week (the venue page's producer edit writes the picked dd
row's own week). `pinnedSessionPayload` already read `week` verbatim —
no server/consumer edit; the pinned pair the boot hydrates is the pair
the user picked, so the strip's slot line and the submit payload target
the real occurrence. Honest residual (design D5): a cross-week pick of a
NON-earliest occurrence still diverges (strip shows the picked W14 line
while the T18 auto-pin re-writes the pin to the module's earliest)
until `session-arrival-pin-guard` lands — that change applies AFTER/
with this one, never alone before it. Playwright: the new
`tests/venue-cross-week-handoff.spec.ts` (S1 repro + S2 byte-parity
control) 2/2; the A6/C2/venue-book/default-pin families ran with the
TC70 guard — C2's toast-poll failure reproduced on the pre-change
stash baseline = pre-existing noise, not from this change.
## 2026-10-20 (T18 T19 — the arrangement's dd UX two riders)

**T18 (the user's 'defaultly choose the first conflicted slot')**: a
SUBJECT switch auto-pins the EARLIEST conflicted occurrence (the same facts
the picker would surface) — `window.pinnedOccurrence` + `urlParams`
(day/start/venue) + the grid auto-navigates to its week; the picker-first
ask remains for subjects with NO conflicted occurrence (the honest guard).
**T19 (the 'undefined' strip bug)**: the slot line's weekday name re-reads
from the grid's day row by slot-week/index when a REAL-pick slot object
lacks `weekdayName` — 'Week 14 · undefined, Dec 24 …' dies.
## 2026-10-20 (SDD lh-l-only-revert) — the Lecture Hall narrows back to L-only

`ruleMap()`'s T row narrows to `['tutorial']` (the L row stays dual).
The car phạm wording splits per raw type: `Lecture (L)` (halls),
`Tutorial (L/T)` (tutorials), `Practical (P)` (labs); the 'only' family
rejoins halls (the wrapper keys on the raw type). The pinned T row in the
catalog suite retunes as the designed contract change.
## 2026-10-19 (SDD occurrence-week-pin-truthfulness) — the pin is MANDATORY and truthful

`submitBlocks` loses its silent `$occurrenceWeek ?? $week` fallback: a
submit without a hydrated pin gets the per-block `no_occurrence_pin` loser
(the positional results[i]↔blocks[i] contract preserved), and a pin whose
`<session, week>` carries NO live conflict fact gets the flat
`occurrence_not_conflicted` loser server-side (before create; no comp). The
client mirrors the gate with a picker-first message. The two loser copies
render through the existing `conflictText()` map.
## 2026-10-19 (SDD lt-venue-capacity-rule) — the venue dd admits L/T in tutorials & halls

The user ruling froze the dual-admission law; the page's venue dropdown
filter now reads the shared `window.__ruleMap` over the venue's raw
`room_type` (fail-closed when the map is absent) instead of the strict
type-vocabulary literals — an L class for 15 students now sees its tutorial
rooms beside the lecture halls. The zero-fit notice / booking-intent
banner / type-reason sentence + `requiredTypeHuman()` consume the shared
`venueTypeWording()` helper (promoted to ui-common.js — the 4 duplicated
literal maps retired); the 'only' suffix stays anchored to the P sentence.
## 2026-10-19 (user directive) — the dd's Favourites & Recent groups commented out

Same shared-`VenueDropdown` change as the venue page: the type column's
`★ Favourites` / `Recent` parent rows are commented out first (storage
helpers intact for restore).
## [2026-10-09f] Summary card shows the selection duration

- Selection summary card time line now ends `· N slots (xH)` — hours derived from the 30-min slot count: 4 → `(2H)`, 3 → `(1.5H)`, 2 → `(1H)`, 1 → `(0.5H)`.

## [2026-10-09e] Selection tip keyword styling (selection summary)

- "Maximum selection reached" tip reworked: **MAX** white + caps + no bold; **SELECTED BLOCK** primary blue + bold + caps; **REMOVE** white + bold + caps; surrounding text plain (`--color-on-surface`) instead of muted variant. Same markup applied to the under-max "Click the selected block to remove it." tip for consistency. New page CSS: `.tip-plain/.tip-max/.tip-remove`, `.tip-action` gains `text-transform: uppercase`.

## [2026-10-09d] Guard-modal dismiss button relabelled "Cancel" → "Close"

- The shared `#confirmModal` footer dismiss button (subject / venue / time-slot / week-nav / back-button guards) now reads **Close**, matching the alert modal's Close — behaviour unchanged (still dismisses + restores).

## [2026-10-09c] URL `&duration=` now actually governs the selection span

- **Bug**: arriving from my-timetable with `&duration=1` (1 h conflict class) still demanded a 4-slot (2 h) block. `DOMContentLoaded` sized `BLOCK_SPAN` from the URL correctly, but `applyUrlParams`' slot match missed (the clicked holiday-conflict isn't a seeded picker slot), so `applyDefaultSlotSelection()` fell through to "first option" and auto-committed the w3 6–9 (2 h) slot — and `commitSlotSelection()` resized `BLOCK_SPAN` 2 → 4, overriding the URL (the F-8 comment claimed "URL branch keeps INITIAL authority" but nothing enforced it).
- **Fix**: new `urlSpanLocked` flag set when the URL carries `&duration=`; auto default picks (`applyDefaultSlotSelection` favourite/recent/first-option + `applyUrlParams`' URL match, via `selectSlot(..., {auto:true})`) can no longer resize a URL-sized block. **Explicit** user picks in the slot panel still resize (choosing a 2 h conflict means a 2 h replacement).
- Verified: the exact my-timetable handoff URL → `BLOCK_SPAN=2`, grid click selects 2 cells (was 4/4); manual 2 h panel pick → 4; plain arrival (no params) → auto-pick still sizes from the slot. 0 console errors.

## [2026-10-09b] "Clear current selection" alert gains a Clear action button

- Clicking a grid slot while another block is selected showed an alert with only an OK dismiss — the user had to dismiss, manually remove the block, then re-click. The alert now carries a **Close** (dismiss) and a **Clear Current Selection** button (bottom-right, primary) wired to `userDeselectSelectedBlock()` (the same explicit-discard primitive as the block's ×, so a booking pre-fill is spent correctly).
- `showAlertModal()` gained an optional `action = {label, fn}` parameter: the action renders as the primary bottom-right button and **OK** demotes to outline; `hideConfirmModal()` resets the button and OK's weight so no stray action leaks into the confirm guards.

## [2026-10-09] Confirm-modals now actually CLEAR the selection (booking pre-fill spent, not re-armed)

### Problem

Arriving from venue-timetable (`?venue=B011&date=…&time=…`), picking a subject pre-fills the booked slot. Changing the subject popped "Clear Current Selection? … will remove them. Continue?" — but on **Confirm** the old code **re-armed the booking intent** (`pendingBookingIntent = {...bookingIntentMemory}`, the N5 "keep the booking alive" rule), and `applySubjectChange()`'s trailing `consumeBookingIntent()` immediately **re-selected the slot**. The modal promised a clear; the user got the block back.

### Fix (2026-10-09 user decision: confirming = explicit discard)

- `confirmChangeWithSelection()` (subject + time-slot guards): when the cleared block **is** the booking pre-fill, call `markBookingCancelled()` instead of re-arming — the booking is spent, the reminder banner clears, and `bookingIntentCancelled` in sessionStorage stops a reload from resurrecting it (same contract as clicking the block's ×).
- `onVenueChange()` confirm: same re-arm pattern removed — captured `isBooking` before `deselectBlock()`, spends the booking after the venue applies.
- Manual (non-booking) selections were already cleared correctly and are unchanged; Cancel paths still restore everything.

### Verified

Booking URL → subject pick → pre-fill → subject change → Confirm: 0 selected cells, `selectedSlotsByVenue` empty, `bookingIntentCancelled = B011|12 Oct 2026|11:30`, banner empty; reload + subject pick → still nothing re-selected. Venue change → Confirm: same clear. 0 console errors.

## [2026-08-31] Sync upstream/fjing UI refactor (merge fd8c403)

Merged `upstream/fjing` (267 commits `cfc1bb1..f44cc5c`) into `fedora-backend`. Policy: **theirs-first for UI**; backend-only files (`MatrixIntersectionEngine`, `OCCValidator`) kept local for the upcoming wiring phase. Verification: PHPStan 0, PHPUnit 94/94, smoke 12/12 routes 200 (`/replacement-arrangement` 200).

### Files Changed
- `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php` — **theirs**
- `resources/views/partials/ui-venue-dropdown.blade.php` — **theirs**
- Shared: `theme.css`, `ui-common.js`, `mock-data.js`, `layouts/ui-template`, `partials/ui-nav-bar` — **theirs**

---

## [2026-08-19] Fix: week-navigation confirmation preserves selection + back button checks saved slots

### Problem

1. `guardedWeekNav` called `deselectBlock()` which permanently destroyed the saved selection (`selectedSlotsByVenue[currentVenue][week] = null`). Navigating back to the original week did NOT restore the user's selection.
2. `goBack()` and `navigateTo()` only checked `selectedBlock` — if the user had saved selections in other weeks (from a week-change guard), the back button skipped the confirmation and silently lost all saved data.

### Fix

- Added `clearVisualSelection()` — clears the grid visuals and `selectedBlock` WITHOUT nulling `selectedSlotsByVenue`. The selection is preserved and restored by `loadCurrentWeek()` when navigating back.
- `guardedWeekNav` now: calls `saveCurrentWeek()` → temporarily suppresses `weekNav.onBeforeNavigate` (prevents `saveCurrentWeek` from overwriting with null during navigation) → calls `clearVisualSelection()` → navigates → restores callback.
- `guardedWeekChange` uses the same save-before-clear pattern.
- `guardedJumpToToday` delegates to `guardedWeekNav` (removed redundant `saveCurrentWeek` that was undoing the save).
- `goBack()` / `navigateTo()` now check `selectedBlock || getGlobalTotal() > 0` — catches saved selections across all venues/weeks.
- Confirmation message updated: "Your selection will be **saved**. You can return to this week later to continue."

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| `clearVisualSelection()` | Added | Clears grid visuals + `selectedBlock` without touching `selectedSlotsByVenue` |
| `guardedWeekNav()` | Fixed | Saves via `saveCurrentWeek()`, suppresses `onBeforeNavigate`, uses `clearVisualSelection()` instead of `deselectBlock()` |
| `guardedJumpToToday()` | Fixed | Removed redundant `saveCurrentWeek()` inside actionFn |
| `guardedWeekChange()` | Fixed | Uses same save-before-clear + suppress pattern |
| `goBack()` | Fixed | Checks `getGlobalTotal() > 0` in addition to `selectedBlock` |
| `navigateTo()` | Fixed | Same `getGlobalTotal()` check + updated message |

#### `tests/confirm-guards.spec.ts`

| Location | Change | Detail |
|---|---|---|
| Week next arrow test | Added | Verifies confirmation popup + confirm navigates |
| Week prev arrow test | Added | Verifies cancel keeps selection |
| Week dropdown test | Added | Verifies cancel restores dropdown value |
| Back button test | Added | Verifies back button shows confirmation for saved selections |

---

## [2026-08-19] Fix subject dropdown lock + week-navigation confirmation guards

Two fixes addressing bugs reported after the dropdown guard feature was added.

### Fix 1 — Subject dropdown disabled when arriving from replacement-home

When visiting `/replacement-arrangement` with URL params (e.g. from `/replacement-home-ui`), the subject dropdown was permanently disabled (`sel.disabled = true`). Removed the disable so the user can change subjects. The existing guard in `onSubjectChange()` handles confirmation when a grid selection exists.

### Fix 2 — Week-navigation confirmation when grid slots are selected

Added confirmation guards to all week-navigation entry points (prev/next arrows, week dropdown, Today button). When `selectedBlock` is active and the user navigates to a different week, a confirmation modal appears. Confirm clears the selection and navigates; Cancel stays on the current week (dropdown value restored if changed).

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| `applyUrlParams()` | Removed | `sel.disabled = true` line removed — subject selector stays editable |
| `guardedWeekNav()` | Added | Shared guard for week navigation: confirm → `deselectBlock()` + proceed |
| `guardedPrevWeek()` | Added | Guard wrapper for prev-week arrow |
| `guardedNextWeek()` | Added | Guard wrapper for next-week arrow |
| `guardedJumpToToday()` | Added | Guard wrapper for Today button |
| `guardedWeekChange()` | Added | Guard wrapper for week dropdown; restores select value on cancel |
| `ui-week-nav` include | Updated | `prevOnclick` → `guardedPrevWeek()`, `nextOnclick` → `guardedNextWeek()`, `selectOnclick` → `guardedWeekChange()` |
| Today button handler | Updated | Uses `guardedJumpToToday()` |

---

## [2026-08-19] Confirmation guards on dropdown changes when slots are selected

When the user has selected grid slots (`selectedBlock`), changing the **venue**, **subject**, or **original slot to replace** now pops a confirmation modal warning that the selection will be removed. Cancel restores the previous value; Confirm clears the selection and applies the change. No popup when nothing is selected. `Clear ALL` already had its own confirmation — unchanged.

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| State vars | Added | `revertingChange`, `lastSubject`, `lastSlotIndex`, `slotPickerSlots` for guard tracking + cancel snap-back. |
| `hideConfirmModal()` | Updated | Resets the Cancel button to default after custom handlers. |
| `confirmChangeWithSelection()` | Added | Shared guard: skips when no `selectedBlock`; otherwise confirm → `deselectBlock()` + proceed, cancel → cancelFn. |
| `onVenueChange()` | Updated | Guards via `confirmChangeWithSelection`; cancel re-selects previous venue (suppressed by `revertingChange`); body moved to `applyVenueChange()`. |
| `onSubjectChange()` | Updated | Guards subject changes; cancel restores `#subjectSelector` to `lastSubject`; body moved to `applySubjectChange()`. |
| `renderSlotPicker()` | Updated | Stores rendered slots in `slotPickerSlots` for cancel restore. |
| `selectSlot()` | Updated | Guards re-picks while slots are selected; cancel restores previous pick; body moved to `commitSlotSelection()`. |
| `DOMContentLoaded` | Updated | Sets `lastSubject` after `applyUrlParams()` (no guard triggers at load). |

#### `tests/confirm-guards.spec.ts`

| Location | Change | Detail |
|---|---|---|
| New file | Added | 7 Playwright tests covering venue/subject/slot-trigger guards (confirm + cancel paths), Clear ALL cancel, and no-popup-without-selection. |

---

## [2026-08-16] Moved `.info-label` from local `<style>` to shared `theme.css`

The `.info-label` class (used for field overlines in the info panel) was defined locally in the page's `<style>` block. Moved to `theme.css` as a shared utility class so other pages can reuse it.

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Location | Change |
|---|---|
| `<style>` block ~line 591 | Removed local `.info-label` definition (now in `theme.css`) |

---

## [2026-08-15] Selection target from URL `duration` param

The page now reads a `duration` (hours) query param and caps the replacement selection at `duration × 2` (30-min slots) via `MAX_SELECTION`, so the proposed replacement matches the original class length. Defaults to 4 slots (2 hours) when the param is absent/invalid. Done with the user's explicit note that URL params are **not** trusted authority in the real backend — this is mock-phase convenience.

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| `MAX_SELECTION` | Updated | `const` → `let`, default 4. |
| `readUrlParams()` | Updated | Reads `duration`. |
| `DOMContentLoaded` | Updated | Sets `MAX_SELECTION = round(duration * 2)` when a valid positive `duration` is present. |

---

## [2026-08-15] Page-specific summary card descriptions

### Summary

Added page-specific `description` text to each summary card (Total Slots / Available / Pending / Unavailable) instead of relying on the shared generic descriptions.

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| Summary bar cards | Updated | Each card now passes a page-specific `description` (e.g. Available = "Free slots you can select as the replacement"). |

---

## [2026-08-15] Summary bar added; Occupied/Reserved/Sunday/PH → one "Unavailable" card

### Summary

Added the shared summary bar (like the venue timetable) with cards **Total Slots / Available / Pending / Unavailable**, so users immediately see the breakdown of the current week's slots. `Unavailable` groups every "cannot book" reason — Occupied, Reserved by Others, Sunday, and Public Holiday — matching the "one Unavailable card" convention from the venue page.

- `updateSummaryStats()` counts exactly the grid's rendered cells, so `Total = Available + Pending + Unavailable` always matches the timetable (incl. overlapping/selected states).
- "Available" includes the user's current selection (still a pickable slot), keeping the total stable while selecting.
- Legend updated: "Reserved by Others" + "Occupied / Class on Public Holiday" → single **Unavailable** entry; tooltip explains the grouped reasons.
- Guide bullet updated to match.

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| After legend | Added `@include('partials.ui-summary-bar', ...)` | Cards: Total Slots, Available, Pending, Unavailable (`sumTotal`/`sumAvailable`/`sumPending`/`sumUnavailable`). |
| Legend bar items | Updated | Collapsed "Reserved by Others" + "Occupied / Class on Public Holiday" into one "Unavailable" entry (`Cannot book — booked by others, Sunday, or public holiday`). |
| Guide bullet | Updated | `Slot status — Available (green), Unavailable (booked / Sunday / public holiday)`. |
| `updateSummaryStats()` (new) | Added | Counts rendered cells: available(+selected), pending, unavailable(=occupied+reserved+sunday+ph). |
| `updateCounter()` | Updated | Calls `updateSummaryStats()` on every build/select/deselect. |

---

## [2026-08-15] Selection summary now scoped to the current week

### Summary

The selection summary previously listed every selected slot across all 14 weeks and venues, regardless of which week the user was viewing. Now `updateSelectionSummary()` only shows selections for the currently viewed week (`weekNav.currentWeek`), so the summary + "X of 4 slots" total match what's visible in the timetable.

Note: the global 4-slot cap (`MAX_SELECTION`) still applies across all weeks/venues via `getGlobalTotal()`.

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| `updateSelectionSummary()` | Updated | Iterates only the current week's selections per venue (`venueData[currentWeek]`) instead of all weeks. The summary grid, count, and total now reflect the selected period. |

---

## [2026-08-13] OOP Refactor: Legend color consistency

### Summary

Fixed legend swatches looking different from cells by:
1. Legend swatches now use container tokens (`--color-success-container`, etc.) matching cell backgrounds
2. Legend bar now has `background: var(--color-surface)` so swatches render on the same surface as cells

### Files Changed

#### `public/css/theme.css`

| Timestamp | Location | Change | Detail |
|---|---|---|---|
| 2026-08-13 | `.legend-bar` | Updated | Added `padding`, `background: var(--color-surface)`, `border`, `border-radius` |

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Timestamp | Location | Change | Detail |
|---|---|---|---|
| 2026-08-13 | Lines 688-692 | Changed | Legend items now use container tokens (e.g. `--color-success-container` instead of `--color-success`) |

---

## [2026-08-13] OOP Refactor: Align shared base with theme.css

### Summary

Removed ~140 lines of duplicate inline CSS that re-declared shared classes (`.toolbar`, `.toolbar-left`, `.toolbar-right`, `.grid-wrapper`, `.grid-scroll`, `.timetable`, `.time-col`, `.hour-header`, `.hour-cell`, `.btn-outline`, `.btn-danger`) with different values. Now relies on `theme.css` for the shared grid/toolbar/table geometry. Promoted `.cell-content` and `.cell-available` + hover/active to `theme.css` (shared with venue-timetable). Kept page-specific overrides: floating top bar, `.app-container` padding-top, `.selector-dropdown`, `.toolbar-center`, `.hint-text`, selection cell model (`.cell-occupied`, `.cell-selected`, `.cell-pending`, `.cell-reserved`), footer/submit area, selection summary, progress, help overlay.

### Visual Changes

- Toolbar: `border-radius` md→lg, `gap` 16→12px, lost `flex-wrap` and `transition`
- Timetable: `table-layout` fixed→auto, `text-align` center→left, time-col 110→120px
- Buttons: `.btn-outline`/`.btn-danger` now use theme.css outlined style (was filled)

### Files Changed

#### `public/css/theme.css`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-13 | After `.cell-empty` | Added | `.cell-content`, `.cell-available`, `.cell-available:hover`, `.cell-available:active` — shared selection cell model |

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-13 | Lines 88-116 | Removed | `.app-container` full block, `.toolbar`, `.toolbar-left` (replaced with 1-line override) |
| 2026-08-13 | Lines 165-169 | Removed | `.toolbar-right` |
| 2026-08-13 | Lines 181-195 | Removed | `.grid-wrapper`, `.grid-scroll` |
| 2026-08-13 | Lines 197-299 | Removed | `.timetable`, `.timetable th/td`, `.time-header-col`, `.time-col`, `.holiday-badge`, `.hour-header`, `.hour-cell` |
| 2026-08-13 | Line 367 | Removed | `.timetable tr:last-child td` |
| 2026-08-13 | Lines 301-323 | Removed | `.cell-content`, `.cell-available` + hover/active (now in theme.css) |
| 2026-08-13 | Lines 437-445 | Removed | `.btn-outline` |
| 2026-08-13 | Lines 470-476 | Removed | `.btn-danger` |
| 2026-08-13 | Line 284 | Removed | Duplicate `.cell-time-label` |

---

## [2026-08-13] Phase 3 UX Enhancement: Legend Tooltips

### Summary

Added hover tooltips to all 5 legend items describing each status.

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-13 | Lines 882-886 | Added | `tip` property to each legend item |

---

## [2026-08-13] Phase 3 UX Enhancement: Holiday Badge

### Summary

Updated inline holiday CSS and JS to use `.holiday-badge` class matching the shared badge design.

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-13 | Lines 258-269 | Replaced | `.holiday-label` CSS → `.holiday-badge` with badge styling |
| 2026-08-13 | Line 1186 | Changed | `class="holiday-label"` → `class="holiday-badge"` |

---

## [2026-08-13] Phase 3 UX Enhancement: Shared Legend Bar

### Summary

Replaced inline legend with shared `ui-legend-bar` partial using `$items` parameter.

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-13 | Lines 876-884 | Replaced | Inline legend → `@include('partials.ui-legend-bar', ['items' => [...]])` |
| 2026-08-13 | Lines 474-500 | Removed | Inline `.legend`, `.legend-item`, `.legend-swatch` CSS (now uses theme.css) |

---

## [2026-08-13] Phase 3 UX Enhancement: Collapsible Guide Block

### Summary

Added an expandable guide block with page-specific workflow instructions.

### Files Changed

#### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-13 | Lines 857-865 | Added | `@include('partials.ui-guide-block')` with 5 workflow tips |

---

## Files Changed

### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php`

| Change | Detail |
|--------|--------|
| Per-venue slot data | `slotData` replaced with `venueSlotData` (4 venues: B103–B106 each with unique availability pattern) |
| Selections per venue | `selectedSlotsByWeek` → `selectedSlotsByVenue` — switching venues saves and restores picks |
| onVenueChange handler | Added; wires buildingSelector to rebuild timetable with new venue's data |
| Summary cards show venue | Added `.card-venue` line in each summary card; info panel label changed to "Venue" |
| Proceed confirmation | Venue name included in each line item |
| clearAll | Extended to clear all venues' selections |
| Time column center | Added `text-align: center` to `.time-col` |

### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php` — Subject dropdown + URL params (2026-08-08)

| Change | Detail |
|--------|--------|
| Subject dropdown | Added `<select id="subjectSelector">` in toolbar-center — shows all courses from `MockData.courses` |
| URL param reading | Added `readUrlParams()` function — reads `code`, `cohort`, `venue`, `date`, `time` from URL |
| Pre-select subject | When `code` param present, pre-selects and disables dropdown |
| Venue capacity filtering | `buildVenueDropdown(filterByCourse)` — filters venues by `capacity >= studentCount` and `allowedSessions` |
| Venue count note | Shows "Showing N venues that fit X students" when course selected |
| Course info display | Shows course name, type, cohort(s), student count when selected |

### `routes/web.php`

| Change | Detail |
|--------|--------|
| New route | `GET /replacement-home-ui` → `replacement-home-UI-design-template` |

## Commits

- `db7ce18` — Conflict slots: show CONFLICT label, redirect to replacement-arrangement page on click
- `628a42e` — Header nav links added, per-venue slot data with selection persistence per venue
- `aeddba2` — Weekly Summary Bar added, hour-cell height increased to 80px, summary bar stats, padding/spacing adjustments

### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php` — Centralised mock data (Task 9)

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-02 | `@section('page-scripts')` | Centralised mock data | `weekData` and `venueSlotData` moved to `public/js/mock-data.js` — page-specific data, NOT standardised to semester. Semester chip now reads `MockData.semester.chipText` dynamically. |
| 2026-08-02 | `.week-nav` wrapper | OOP refactor | Arrows + select wrapped in `.week-nav` div; local `.week-nav` CSS removed (now in `theme.css`). |
| 2026-08-02 | `@section('page-scripts')` | Dynamic week options | Week selector options generated from `MockData.arrangementWeeks` with mobile date format (no year). |
| 2026-08-02 | `@media (max-width: 768px)` | Footer overflow fix | `.footer-area` stacks column on mobile; `.footer-right` gets `flex-wrap: wrap`, `gap: 8px`; buttons get smaller padding/font. Verified working at 375px width. |
| 2026-08-02 | JS (`buildTimetable`) + CSS | Mobile time slot labels | Added `.cell-time-label` span inside each timetable cell showing start/end time (e.g. "10:00\n10:30"); hidden on desktop, visible on mobile at 7px font positioned bottom-right inside cell-content. |
| 2026-08-02 | CSS (`@media 768px`) | Mobile cell sizing | `.hour-cell` and `.cell-content` set to 48×48px, row gap 8dp on mobile. |
| 2026-08-02 | CSS (`@media 768px`) | Hide theme toggle mobile | `.theme-toggle { display: none }` on mobile view. |
| 2026-08-03 05:30 | Lines 1398–1432 | Navigate-away toast | Refactored `goBack()` to show toast before navigating: saves selections, clears them, sets 5s navigation timer, calls `showToast('Selections cleared.', undoCallback)`. Undo cancels timer and restores selections. |

### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php` — UX Enhancement Features (F1-F4, F7)

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-02 | `@section('page-styles')` | F3: Progress bar CSS | Added `.progress-wrapper`, `.progress-bar`, `.progress-fill`, `.progress-text` styles. |
| 2026-08-02 | `@section('page-styles')` | F4: Venue warning CSS | Added `.venue-warning { color: var(--color-error); margin-left: 4px; }`. |
| 2026-08-02 | `@section('page-styles')` | F7: Toast CSS | Added `.toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); ... }`. |
| 2026-08-02 | `@section('page-styles')` | F1: Keyboard focus CSS | Added `.cell-focused { outline: 2px solid var(--color-primary); outline-offset: -2px; }`. |
| 2026-08-02 | `@section('page-styles')` | F1: Help overlay CSS | Added `.help-overlay`, `.help-card` styles. |
| 2026-08-02 | HTML (above timetable) | F3: Progress bar HTML | Added `<div class="progress-wrapper">` with bar + text. |
| 2026-08-02 | HTML (end of page) | F1: Help overlay HTML | Added `<div class="help-overlay">` with shortcut list (hidden by default). |
| 2026-08-02 | `buildingSelector` HTML | F4: Dynamic venue dropdown | Removed hardcoded `<option>` elements; dropdown built from `MockData.venues[]` in JS. |
| 2026-08-02 | `@section('page-scripts')` | F1: Keyboard state | Added `let focusedCell = { day: null, hour: null };`. |
| 2026-08-02 | `@section('page-scripts')` | F2: Undo state | Added `let selectionHistory = [];`. |
| 2026-08-02 | `@section('page-scripts')` | F1: handleKeyDown() | Added keyboard event handler for arrows, Enter/Space, Escape, ?. |
| 2026-08-02 | `@section('page-scripts')` | F1: focusCell/unfocusCell | Added grid navigation functions. |
| 2026-08-02 | `@section('page-scripts')` | F1: showHelp/hideHelp | Added help overlay toggle functions. |
| 2026-08-02 | `@section('page-scripts')` | F2: pushHistory() | Added history entry push function. |
| 2026-08-02 | `@section('page-scripts')` | F2: undoSelection() | Added undo function (pop + reverse action + toast). |
| 2026-08-02 | `@section('page-scripts')` | F3: updateProgress() | Added progress bar update function. |
| 2026-08-02 | `@section('page-scripts')` | F4: buildVenueDropdown() | Added dynamic venue dropdown builder from MockData.venues. |
| 2026-08-02 | `@section('page-scripts')` | F7: checkConflict() | Added conflict check function using MockData.myTimetable. |
| 2026-08-02 | `@section('page-scripts')` | F7: showToast() | Added toast notification function (reused by F2 and F7). |
| 2026-08-02 | `toggleCell()` | F2: History push | Added `pushHistory()` calls on select/deselect. |
| 2026-08-02 | `toggleCell()` | F7: Conflict check | Added `checkConflict()` call on selection; show toast if conflict. |
| 2026-08-02 | `updateCounter()` | F3: Progress update | Added `updateProgress()` call inside existing function. |
| 2026-08-02 | `DOMContentLoaded` | F4: Venue init | Added `buildVenueDropdown()` call to replace hardcoded options. |
| 2026-08-02 | `DOMContentLoaded` | F1: Keyboard listener | Added `document.addEventListener('keydown', handleKeyDown)`. |

### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php` — Approval Status Toast (DRY Cleanup)

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-03 | `@section('page-styles')` | Remove page-local `.toast` CSS | Removed lines 758-772 (duplicate toast styling); now handled by shared `ui-common.js` toast bar. |
| 2026-08-03 | `@section('page-scripts')` | Remove page-local `showToast()` | Removed duplicate function at line 1528; all call sites now use shared `showToast()` from `ui-common.js`. |
| 2026-08-03 | `@section('page-scripts')` | Add `buildSubmissionToastMessage()` | New helper function builds slot details string from `selectedSlotsByVenue` for enhanced submission toast. |
| 2026-08-03 | `proceed()` confirm callback | Enhanced submission toast | Replaced `showToast('Replacement request submitted.', null)` with `showToast(buildSubmissionToastMessage(), null, 5000, 'View →', '/my-request-history-ui')`. Shows venue, day, date, time range + "View →" link. |

### `public/js/ui-common.js` — Toast Link Extension

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-03 | `showToast()` | Add link parameters | Extended signature with optional `linkText` and `linkUrl` params; shows `.toast-link` element when both provided. |

### `resources/views/layouts/ui-template.blade.php` — Toast Link Element

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-03 | `#toastBar` | Add toast-link element | Added `<a class="toast-link" href="#" style="display:none"></a>` between `.toast-message` and `.toast-undo`. |

### `public/css/theme.css` — Toast Link Styles

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-03 | Toast styles section | Add `.toast-link` CSS | Added link styling (color, underline, hover state) for toast link button. |

### `resources/views/ui-design-templates/replacement-arrangement-UIdesign-template.blade.php` — OOP Phase 1 partial extraction

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-04 | — | Refactored: replaced inline page-header/week-nav/grid-table with `@include('partials.…')` (OOP Phase 1) | Page uses `ui-page-header`, `ui-week-nav`, `ui-grid-table` partials. |
| 2026-08-13 | `@section('page-styles')` | macOS-style update (Phase 4) | `.back-btn` shadow standardized to layered `0 2px 8px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.06)`; hover shadow `0 4px 16px rgba(0,0,0,0.15), 0 1px 4px rgba(0,0,0,0.08)`. `.selector-dropdown:focus` shadow uses CSS variable. Modal overlay `rgba(0,0,0,0.5)` → `rgba(0,0,0,0.45)`. |
| 2026-08-13 | `.timetable` CSS | macOS table fix | `border-collapse:collapse` → `separate` + `border-spacing:4px`; removed 1px cell borders; removed `border-color` from transition. |
| 2026-08-14 | `buildTimetable()` | OOP refactor | Hand-built `<table>` replaced with shared `buildTimetableGrid({cellRender})` from ui-common.js. Custom cellRender renders venue-slot selection model (available/occupied/pending/reserved/ph/sun) + time label + toggle click. Post-build `loadCurrentWeek()`/`updateCounter()`/`weekNav._updateArrows()` kept. |

## [2026-10-03] Disabled print icon on the week-nav toolbar

Shared `ui-week-nav` gained an opt-in `'showPrint' => true` arg rendering a printer icon-button
(inline SVG, `.print-btn` in theme.css), right-aligned at the toolbar edge via `margin-left: auto`.
Enabled stub: click fires the shared `toast.show('Printing is coming soon')` bottom-left toast bar;
`title="Coming soon"` native tooltip on hover. No JS beyond the one-liner onclick.

## [2026-10-03] Slot picker moved beside the subject selector

`.toolbar-primary` was a column stack (slot picker under the subject select); it is now a row —
select (`flex: 1 1 240px`, max 320) with the `.slot-dd` picker immediately to its right
(`flex: 1 1 200px`, max 280, gap 12). `.toolbar-center` stops flex-growing (content-sized) and
`.toolbar-filters` takes `flex-basis: 100%` + `flex-end`, so the week nav owns its own right-aligned
row — the single toolbar line could never fit subject + slot + venue + week nav together. Mobile
(≤768px) keeps the stacked full-width look via `flex-basis` overrides. Trigger span ellipsizes.
Verified side-by-side at 1280/1440/1024, stacked at 375; picker panel opens as before; 0 console
errors.

## [2026-10-03] Max-selection tip gains a "click to remove" hint

At `MAX_SELECTION` the summary tip now reads "Tip: Maximum selection reached. Click the selected
block to remove it." (previously the remove hint vanished exactly when it was needed). The action
phrase is wrapped in a new `.tip-action` span — `var(--color-primary)` + bold — in both branches
that show it, and `.sel-summary-tip` drops its `opacity: 0.65` so the accent reads at full strength
while the "Tip:" prefix stays muted via `--color-on-surface-variant`. Verified dark + light themes,
0 console errors.
Follow-up (same day): in dark theme `--color-primary` stays `#004D98` (dark navy — too dim on
`#1B2838`), so `html.dark .sel-summary-tip .tip-action` now uses the dark palette's bright accent
token `--color-on-primary-container` (`#6BA3E0`); light theme keeps `--color-primary`.

## [2026-10-03] Hover preview carries the message; "Select ?" chip removed

The per-cell hover chip (`--hover-label: 'Select ?'`) is gone — `.cell-available::after` is
suppressed (`content: none`) on this page since the theme renders the chip via an empty-content
overlay. `previewBlock()` now injects a `.preview-label` span centered across the 4-slot preview
overlay: "Select these slots?" on `.preview-ok` (yellow) and "Not enough slots" on `.preview-fail`
(red). The label renders as a solid pill (`--color-tertiary`/`--color-on-tertiary` on OK,
`--color-error`/`--color-on-error` on fail, padded + rounded) so it stays crisp over the
translucent preview fill — a darker-fill variant was tried and reverted (fill stays at the shared
40% `color-mix`). Verified dark + light, 0 console errors. Uncommitted at user request.

## [2026-10-03] Selected-block remove hint redesigned

The old "Click Me to Remove Slots" text was dead code — it lived on `.cell-selected .sel-text`
(elements never created, hidden under the block overlay anyway). Now: the selected block shows its
time range at rest (`.ev-time-label`, e.g. "8:00 AM – 10:00 AM"), and on hover/focus theme.css's
`.event-block.event-selection::after` (previously a bare transparent "REMOVE?") becomes a solid red
danger pill — "Remove these slots?" (`--color-error`/`--color-on-error`), with the block border
swapping to error on hover; `bottom: auto` added to undo the generic `.event-block::after` tooltip's
`bottom: 100%` (was squashing the pill to a 6px sliver). Summary card "×" gains a shared
`data-tip="Remove this selection"` tooltip. Verified dark + light, 0 console errors.

## [2026-10-03] Toolbar groups on a single row

`.toolbar-filters` loses its `flex-basis: 100%` own-row rule — subject select, slot picker, venue
dropdown, favourite, week nav, Today and print all share one toolbar line at ≥ ~1150px (container
content box is 1190px). To fit: week labels drop the year via the page's `labelFn` ("Week 1 · 27 Jul ~ 02 Aug" — the year
is constant within a semester; select 285 → 212px) and the full dated label
("Week 1 · 27 Jul 2026 ~ 02 Aug 2026") shows on hover as a `data-tip` — the shared tooltip renders
above — kept current by patching `WeekNavigator._updateSelect` so arrows/Today stay in sync.
Venue trigger caps at 204px (its natural width — full label + arrow visible; longer venue names
ellipsize but a `data-tip` synced via MutationObserver shows the full label above the trigger on
hover), `.toolbar-center` gains `gap: 8px`
(the venue trigger + favourite star had none — reclaimed via group gap 16 → 10 and filters gap
12 → 6 so the row still fits), subject select caps at 235px, and the slot picker gets 260px so its
primary info is fully visible — trigger text also compacted to "W3 · Aug 17 · 10:00 AM–11:30 AM"
(comma/en-dash form, no clipping).
subject select caps at 235px, and the slot picker gets 260px so its primary info is fully visible —
trigger text also compacted to "W3 · Aug 17 · 10:00 AM–11:30 AM" (comma/en-dash form, no clipping).
Below ~1150px the groups still wrap gracefully and ≤768px keeps the stacked layout. Verified
1280 / 1440 / 1024 / 375, 0 console errors.

## [2026-10-03] Blocked-state tooltip on green slots while a selection exists

After a block is selected, the remaining available (green) cells gain
`data-tip="Clear your selection first — click it to remove"` — set in `renderMergedBlock`, removed
in `clearMergedBlock` (both deselect paths route through it). Hovering another green slot now
explains why it can't be picked, rendered above the cell by the shared tooltip system, instead of
silent feedback with only the click-time modal. Deselect restores the normal "Select these slots?"
preview. Verified tooltip above + cleanup, 0 console errors.

## [2026-10-03] Summary tip dedupe + success-colored hint

The "Click an available (green) time slot to begin." sentence appeared twice in the empty state —
once in `.sel-summary-empty` and again in `#summaryTip` below it. Removed the empty-state paragraph
("No time slots selected." remains; the tip line is the single home for the instruction). The
phrase "available (green)" is now wrapped in a `.tip-success` span (`--color-success` + bold;
`--color-on-success-container` in dark via the same html.dark override pattern as `.tip-action`)
so the referenced colour is obvious in both themes. Verified dark + light, 0 console errors.

## [2026-10-03] Subject selector hover tooltip

`#subjectSelector` gains a `data-tip` (shared tooltip, renders above): before a subject is picked it
reads "Select a subject first to trigger the timeslots selector"; after, it mirrors the selected
option's full text ("BMIT6767 — Object-Oriented Programming") — the single-row select ellipsizes
long names, so the tooltip carries the complete info. Synced on init (after applyUrlParams) and on
change. Verified placeholder → picked → hover above, 0 console errors.

## [2026-10-03] Footer button tooltips (Submit Request / Clear ALL)

Both footer buttons are wrapped in `.btn-tip` spans carrying state-aware `data-tip`s, synced in
`updateCounter`: Submit Request — "Select a time slot first to enable submission" when disabled /
"Send your replacement request for approval" when armed; Clear ALL — "Nothing to clear yet — select
a time slot first" / "Clear all your selected slots". Disabled controls swallow mouse events, so
the tips live on the wrapper spans with `.btn-tip .btn:disabled { pointer-events: none }` letting
hover pass through; the shared tooltip renders above. Verified all four states, 0 console errors.

## [2026-10-03] Primary buttons adopt the shared .btn-action hover

`.btn-primary` (Submit Request + modal Confirm) now mirrors replacement-home's `.btn-action` hover:
brightness(1.08) + neutral `0 2px 8px rgba(0,0,0,0.15)` shadow + `scale(0.97)` on active, with
`transform/filter/box-shadow` transitions. Also removes the stale green rgba shadows
(`rgba(151,230,194,…)` / light `rgba(46,194,126,…)`) left from the old green theme on the now-blue
primary. The Today chip (container-styled, opacity hover) is intentionally untouched. Verified
computed hover styles, 0 console errors.

## [2026-10-03] Leave-confirmation navigates immediately

Confirming the "Unsaved Changes" modal (Back button and logo/home paths — goBack/navigateTo) now
leaves at once: the on-screen clearing, "Selections cleared." undo toast and the 5-second
navigate-or-undo countdown in goBack are gone. Selections are in-memory and die with the page, so
the modal itself remains the only guard. Verified modal → immediate navigation on both paths plus
the no-selection instant back, 0 console errors.

## [2026-10-03] Browser-level beforeunload guard

A `beforeunload` handler now warns when leaving with unsaved selections via paths the in-page modal
cannot reach: refresh, tab close, address-bar navigation and the browser's own back/forward arrows
(native dialog — browsers force their own generic wording; we only control whether it appears).
An `allowUnload` flag is set in the goBack/navigateTo confirm callbacks so the confirmed in-page
leave bypasses the guard (no double prompt). Verified: refresh with selection prompts, accepted
reload proceeds, no-selection navigation stays silent, in-page confirm navigates with no native
dialog, 0 console errors.

## [2026-10-03] bfcache restore resets selections + re-arms the unload guard

Chrome's back-forward cache resurrects the frozen page (selections, undo history AND the
allowUnload bypass) on browser back/forward, contradicting the "selections will be lost" promise.
A `pageshow` handler (e.persisted) now re-arms the beforeunload guard, wipes selectedSlotsByVenue
and selectionHistory, and runs deselectBlock + updateCounter — a clean slate on every restore.
Verified via synthetic persisted-pageshow (4 selected → clean slate, stale Ctrl+Z stays inert) and
the re-armed refresh guard firing afterwards; real back-nav returns clean, 0 console errors.

## [2026-10-03] Conflict Schedule context strip

The plain four-line Conflict Schedule text block becomes an icon-led context strip, repositioned
below "How to use this page" and above the toolbar: an error-tinted warning chip ("Conflict
Schedule"), then book/clock/users icon segments for Subject (code emphasised), Time Slot and
Cohorts, with a right-anchored primary-container badge for Total Students (data-tip "Total
students"). Empty states keep the muted "Not selected" + step hints; dead .course-label-center and
.title-* rules removed. Wraps to 2 lines at 1024/768, stacks cleanly at 375; verified dark + light,
0 console errors.

## [2026-10-03] Grid locked until a subject is picked

Clicking an available cell with no subject no longer selects: toggleCell shows the toast "Select a
subject first to trigger the timeslots selector" (same copy as the subject tooltip) and pulses the
subject dropdown (attention-pulse ring) to point the user at the fix. The hover preview becomes a
preview-fail pill reading "Pick a subject first", and free cells read not-allowed via a
no-subject class on the timetable (toggled in renderTitleSummary). Two pre-existing stale-preview
gaps fixed on the way: buildTimetable and applySubjectChange now clearPreview() so an open hover
preview never survives a rebuild. Verified locked hover/click, unlock -> normal selection, re-lock
after clearing the subject, 0 console errors.

## [2026-10-03] Booking intent honoured from venue-timetable handoff

The venue-timetable "Book" handoff (?venue&date&time) previously dropped the date/time entirely —
the user arrived with no reminder of the promised slot. Now: a primary-container intent banner
("Booking B103 · Tue, 08 Sep 2026 · 10:30 — pick a subject to pre-fill the slots.", dismissible)
renders above the Conflict Schedule strip, and picking a subject auto-selects the booked block
(the venue page's Book click already confirmed it) with a toast — falling back to pulsing the
target cell when the block cannot fit. applyUrlParams now applies venue before subject so the
auto-select lands on the booked venue's grid, and the resolver jumps weeks if the booked date
lives outside the restored week. Intent is consumed by any selection or the banner's ×. Verified
round-trip (banner -> pick -> auto-selected Tue 10:30), code-param landing (fully pre-selected),
dismiss path and overflow fallback, 0 console errors.

## [2026-10-03] Sticky booking-intent dismissal

Dismissing the booking-intent banner now sticks across navigation: the x records the booking's key
(venue|date|time) in sessionStorage and re-arrivals at the same booking keep the banner suppressed.
The reminder is suppressed, not the feature — the auto-select on subject pick still fires for a
dismissed booking. A different booking (different slot) shows its banner normally; the flag is
per-tab and clears with the session. Returning without dismissing still shows the banner (the
booking remains pending — the URL is the source of truth). Verified: dismiss -> leave -> return
stays suppressed with auto-select intact, different booking re-shows, 0 console errors.

## [2026-10-03] Manual-selection fallback announced on arrival

When the booked slot cannot be auto-selected (overflow past day end / unavailable), the toast
"Your booked slot needs manual selection — it is highlighted on the grid." now fires on ARRIVAL
(before any subject choice) instead of after picking a subject. evaluateBookingFit() runs at the
end of applyUrlParams — the grid is already on the booked venue, so the fit-check is valid and the
pulse lands on the final grid. The banner copy gains a manual variant ("pick a subject, then
select the highlighted slot manually" -> "select the highlighted slot on the grid." after the
subject pick) and now clears on the real manual selection (selectBlock hook) instead of the
subject pick. Auto-select flow unchanged. Verified arrival toast/banner/pulse, post-subject copy
update without auto-select, manual completion clearing the banner, and the auto path regression,
0 console errors.

## [2026-10-03] Conflict case: error-toned intent banner

When the booked slot cannot be auto-selected (conflict/overflow), the intent banner no longer reads
as a calm instruction ("select the highlighted slot on the grid.") — it becomes an error-toned
notice (.booking-intent-manual: --color-error-container / --color-on-error-container, warning icon)
reading exactly "Your booked slot needs manual selection — it is highlighted on the grid.", paired
with the arrival toast and the pulsed cell. The banner persists (pre- and post-subject pick) until
a real manual selection or the dismiss x. Auto-select flow keeps its primary-container banner.
Verified text/colors, persistence across the subject pick, manual-completion clearing, 0 console
errors.

## [2026-10-03] Manual-selection banner: concrete slot pointer, toast removed

The conflict banner's ambiguous "it is highlighted on the grid." now names the slot outright:
"Your booked slot needs manual selection — find Wed, 09 Sep 2026 · 13:30 on the grid." The
arrival toast for this case is removed entirely — the persistent banner + cell pulse carry the
message (toast was redundant). Auto-select flow unchanged. Verified banner wording, empty toast
bar on manual arrival, auto path regression, 0 console errors.

## [2026-10-03] Conflict banner states the conflict outright

The manual-selection banner now leads with the reason: "Your booked slot (Wed, 09 Sep 2026 ·
13:30) is conflicted — please select an available slot manually." — slot, conflict status and
action in one sentence (was: "needs manual selection — find … on the grid", which never said WHY).
Verified banner wording on conflict arrival, 0 console errors.

## [2026-10-03] Navigation bug-fix batch (Playwright round-trip audit)

Six bugs found by testing venue-timetable <-> replacement-arrangement with browser back,
forward, refresh and the system back button — all fixed and verified:

1. **Subject dropdown contradiction after back/forward** — Chrome's form restoration re-filled
   the dropdown while the page booted with currentCourse null (grid locked under a filled
   selector; re-picking the shown subject fired no change event). reconcileSubjectState() now
   runs on pageshow (+120ms belt & braces): what the dropdown shows is what gets applied.
2. **Refresh resurrected a deselected block** — the booking auto-select re-fired on every load.
   discardSelection() (block click, card x, card click, clear selection, change-confirms) now
   records bookingIntentCancelled (sessionStorage, venue|date|time) and consumeBookingIntent()
   treats a cancelled booking as spent: no re-select, banner cleared, no toast. Per booking —
   other bookings still auto-select.
3. **Booking context lost on system back** — BackNavigator.getBackUrl() now carries code/cohort
   back to venue-timetable, so the "Booking for:" banner survives the round-trip.
4. **Stale "Pre-selected..." toast with a dead Undo** — discardSelection() dismisses the toast
   bar the moment the selection is discarded.
5. **Week bleed between pages** — WeekNavigator takes a storage key; the arrangement uses
   'arrangementWeek', venue-timetable 'venueTimetableWeek' (other pages keep the shared
   'currentWeek'). Browsing the arrangement no longer moves the venue page's week.
6. (Venue page side) unbookable late slots no longer offer Book — see venue changelog.

Verified: forward-restore reconciliation, deselection remembered across refresh (both with and
without &code), banner context through system back, toast dismissal, per-page weeks, no-fit
guard, auto/conflict/sticky-dismissal regressions, refresh-cancel keeping the selection, other
timetable pages unaffected — 0 console errors throughout.

### Follow-up: cancelled bookings no longer show the banner either

Manual testing flagged an inconsistency: after deselect + refresh, the cancelled booking's
banner re-appeared promising "pick a subject to pre-fill the slots" — a promise the cancelled
flag then broke (nothing pre-filled). renderBookingIntent() now treats a cancelled booking like
a spent intent: no banner at all. The two sticky memories stay distinct: the banner's x only
silences the reminder (auto-select still fires), while deselecting the block ends the whole
intent (no banner, no re-select). Re-booking the same slot from the venue page starts fresh
(see venue changelog). Verified: deselect+refresh leaves no banner and no toast; subject re-pick
stays silent; x-dismissed bookings still auto-select; same-slot re-book restores both.

## [2026-10-03] Round-2 navigation fixes (multi-week model + intent snap-back)

Full Playwright sweep of both pages surfaced 9 more issues; fixed per product decisions
(multi-week selection capped at 4 total slots; booking intent snaps the grid back):

1. **Grid built from the STALE week** (root cause, pre-existing): WeekNavigator ran
   _updateSelect AFTER _buildTimetable, and the arrangement's getDays() reads the selector —
   arrow/programmatic week jumps rendered the PREVIOUS week's dates (and holiday placeholders)
   under the new week's label. Selector now syncs BEFORE the build.
2. **Booking intent landed on the browsed week/venue**: the intent now carries its weekIndex;
   at consume time the grid snaps back to the booked venue + week before auto-selecting
   (skipped while a selection is active — nothing is discarded behind the user's back; an
   identical restored selection quietly fulfils the intent).
3. **MAX_SELECTION bypass across weeks**: per-week memory let users stack unlimited blocks.
   selectBlock now enforces the 4-slot TOTAL budget with a clear toast, and returns
   success/failure so the auto-select stays quiet when refused.
4. **Submit summarized only the on-screen week**: proceed() now lists EVERY saved block across
   weeks/venues in the confirmation ("…following N blocks"), and the No-Selection guard uses
   the global total.
5. **Submit/Clear-ALL disabled with a live selection on another week**: updateCounter() now
   drives counter + button states + tooltips from the global total.
6. **Unfittable cell click was a silent no-op**: now toasts "Not enough time left in the day
   for a 120-minute selection." (hover preview already warned).
7. Week round-trip selection loss was this same stale-grid bug in disguise (the restore call
   inside buildTimetable was reading a wrong-week grid); no extra hook needed — an
   onAfterNavigate double-call was removed again.

Verified: snap-back (week + venue), cap + toast, cross-week submit summary, round-trip restore,
submit/clear enablement, unfittable toast, my-timetable unaffected, plus the full regression set
(auto/conflict/sticky-cancelled intent flows, refresh-cancel, Escape closes) — 0 console errors.

## [2026-10-03] Round-3 fixes: summary panel, booking intent lifecycle, Clear-ALL undo, URL hardening

Third Playwright sweep (multi-week seams + never-audited paths) found 7 issues; fixed per
product decisions (panel lists all weeks; intent survives changes; invalid venue param falls back):

1. **Selection summary ignored other weeks**: the panel showed "No time slots selected." while
   Submit was enabled for another week's block (infoTotal contradicted the panel). It now lists
   EVERY saved selection across weeks/venues (sorted week → day), matching the Submit dialog;
   each card's × removes that block via the new removeSavedBlock().
2. **Booking intent died on subject/venue changes**: the change-confirm's discard silently marked
   the booking cancelled (sticky flag) — re-picking gave no banner and no pre-fill. The intent is
   now only spent by explicitly removing THE booked block (clicking it or its summary card, via
   intentMatchesBlock); a persistent bookingIntentMemory re-arms the intent in the change-confirm
   so the next subject application re-selects the booked slot automatically (snap-back included).
3. **Clear ALL's Undo corrupted state across weeks**: undo after navigating re-rendered the old
   block onto the WRONG week and the next navigation baked it into both weeks (8/4 slots). The
   undo now only re-renders when the view hasn't moved since the clear; the modal copy no longer
   claims "cannot be undone".
4. **Phantom venue from URL**: ?venue=ZZZ99 rendered a non-existent venue (submittable!). Invalid
   venue params are now dropped (default venue, no banner, booking intent dropped with it).
   (Bad date/time params already degraded gracefully.)
5. Minor: dead selCount reference left as-is (element doesn't exist in markup).

Verified: cross-week summary + per-card remove, intent-through-changes (subject AND venue,
including the auto re-select), explicit-deselect still cancels, undo guard (same-week restore +
no cross-week corruption), venue fallback, plus the full regression set (arrival auto-select,
conflict banner, sticky ×/cancelled memory, refresh-cancel, submit enablement) — 0 console errors.

## [2026-10-04] Round-4 fixes: undo integrity, keyboard model, duration clamp, submit toast

Fourth Playwright sweep (undo system, keyboard model, URL params, favourites) — 12 issues:

1. **Ctrl+Z migrated selections across weeks/venues**: undo of a deselect re-rendered the block
   onto the CURRENT grid and wrote it to the CURRENT week — deselect on Week 7, navigate, undo →
   the booking block silently became a Week-3 selection. History entries now carry venue+week;
   the undo restores into the ORIGINAL slot and re-renders only when the view still matches.
2. **Grid keys hijacked form controls**: with the subject <select> focused, arrows moved the grid
   focus ring and SPACE placed a grid block (the select could not be operated by keyboard).
   handleKeyDown now yields to select/input/textarea (Escape still blurs).
3. **?duration= URL param unvalidated**: duration=8 produced an 8-hour/16-slot block and a
   16-slot budget. The span now derives from the duration clamped to 0.5–4h (BLOCK_SPAN,
   decoupled from the budget), and the multi-week budget = max(4, span) — a 1-hour class can
   now book two 1-hour blocks; absurd durations can't balloon the cap.
4. **Submission toast never showed** (long-standing): proceed()'s callback declared a local
   `const toast = buildSubmissionToastMessage()` that shadowed the toast manager — every submit
   threw `toast.show is not a function` after clearing state. Renamed; the "✓ Submitted —
   Pending Approval" toast with the View → link now renders.
5. **Help overlay advertised dead shortcuts**: [ / ] (week nav) and Ctrl+1/2/3 (venue switch)
   were documented but unimplemented. Both now work (Ctrl+N picks the Nth venue of the filtered
   list via the new VenueDropdown.getFiltered()).
6. **Ctrl+Z after submit resurrected the submitted selection** (double-submit risk) — submit now
   clears the selection history.
7. **Booking intent lost on venue change**: the venue path used its own confirm (no re-arm), so
   changing venue silently killed the booking. The venue confirm now re-arms the intent AFTER
   applying (the user's venue choice sticks; the banner re-appears: "…will pre-fill when you
   next pick a subject."), and the next subject pick snaps back + re-selects. The subject path
   keeps its immediate re-select. Banner copy updated for the armed state.
8. **Focus ring left the viewport** when arrowing down a tall grid — focusCell now
   scrollIntoView(nearest).
9. **Help overlay ignored backdrop clicks** (modals close on backdrop; help didn't).
10. **Arrangement grid clipped on mobile**: the 7×22 table squeezed into 356px with
    overflow hidden. ≤768px the grid now scrolls horizontally (min-width 820px).
11. Misc: dead selCount reference noted (harmless); segment-toggle CSS has no markup (harmless).

Verified: all of the above plus the regression set (arrival auto-select, conflict banner,
sticky ×, cancelled memory, refresh-cancel, cap, submit enablement, my-timetable) — 0 errors.

## [2026-10-04] Lead-time rule: slots must be ≥ 3 working days from today

New business rule (N13): replacement slots inside the 3-working-day blackout cannot be
selected — approvals need runway. Boundary agreed: a slot ON the 3rd working day IS selectable.

- Shared helper `isSlotTooSoon(weekData, week, day)` in ui-common: past days and days < 3
  working days from the anchor are read-only; working days = Mon–Fri, skipping the page's
  holiday flags (the boundary shifts automatically if a holiday is added ahead).
- **MOCK_NOW anchor (demo stability)**: `MockData.mockNow` (Sun 4 Oct 2026) drives
  DateHelper.getTodayMs() — the Today button, the week-generation `today` flags and this rule
  all derive from it, so the demo behaves identically whenever it is presented (a real clock
  would progressively push every week into the blackout until nothing is selectable — the
  semester data ends 1 Nov). The anchor is commented in mock-data.js.
- Too-soon cells render read-only (`cell-too-soon`, hover "Min. 3 working days ahead") —
  occupied/pending classes still render normally inside past/too-soon weeks.
- Click/keyboard attempts toast "Slots must be at least 3 working days from today."
- Booking-intent banners distinguish the reason: "…is within 3 working days — please pick a
  later slot manually." (vs the conflict copy).
- Ctrl+Z re-select re-validates — a slot that slipped into the window can't be resurrected.

Verified: Today anchor (Week 10, 04 Oct flag), current week fully read-only, Week 11
Mon/Tue blocked + Wed–Sat selectable, past classes still visible, future bookings unaffected,
too-soon banner, keyboard refusal — 0 console errors.

**Follow-up:** the blackout is now announced in the UI — a lead-time notice above the grid
("Bookable from Wednesday, 07 Oct 2026 onward — replacement requests need at least 3 working
days' notice."), date computed from MOCK_NOW + the holiday calendar via the new shared
`leadTimeCutoff()`/`renderLeadTimeNote()`. Also fixed: the cutoff's holiday lookup built
unpadded date keys (`5 Oct 2026`) while generateWeekData emits padded ones (`05 Oct 2026`) —
holidays inside the counting window were silently skipped; the cutoff now shifts correctly
(verified: a Mon holiday moves the boundary Wed→Thu).

**Rework:** the lead-time notice is now a contextual banner in the booking-banner family
(neutral info tone, calendar icon) instead of a floating italic hint line. It renders only
while the viewed week contains blocked days — "This week is within 3 working days of today —
bookable from Wednesday, 07 Oct 2026 onward." on the current week, "This week has already
passed — …" on past weeks, "Some slots this week are too soon — …" on partially blocked ones —
and auto-hides on fully open weeks.

**Tweak:** the lead-time banner's date ("Wednesday, 07 Oct 2026") uses the success/green
token so the opening date reads as the focal point.

**Fix ("Today" accuracy):** the two week-index helpers in `ui-common.js` (`currentWeekIndex`
/ `WeekNavigator._currentWeekIndex`) still derived "today" from the REAL clock, so the Today
button jumped a week past the demo anchor while the grid highlight followed `MockData.mockNow`
— now both read the mock anchor like everything else.

**Feature: hide unbookable whole weeks + "Earliest bookable" replaces "Today"**

The week selector now shows ONLY weeks that hold at least one bookable slot — a week is
bookable when it has a day that is not Sunday / not a holiday / not too-soon (past or inside
the 3-working-day blackout). With the demo anchor that means weeks 1–10 vanish; the page opens
on Wed 7 Oct selectable. The rule is per-week and computed, never hard-coded:

- a mid-semester all-holiday week would hide too (non-prefix rule — proven in harness);
  when the demo anchor moves (e.g. a Friday), the current week legitimately hides and the
  landing becomes the next week with its boundary day selectable (Fri 9 Oct anchor → Week 12,
  Wed 14 Oct onward)
- option values stay absolute week numbers, so saved positions / URL params remain meaningful;
  a saved or selected week that is now hidden snaps forward to the first visible one
- "Today" becomes "Earliest bookable" (calendar-chevrons icon): jumps to the first bookable
  week, scrolls to the grid, and pulses the lead-time boundary day row (success-toned flash);
  its data-tip is computed at init — "Jump to the earliest bookable slot — Wednesday,
  07 Oct 2026 (Week 11)"
- `[/`/]` keyboard and the week arrows clamp to the visible set; at the last bookable week the
  next arrow disables
- end-of-semester guard: if NO week is bookable at all, the action falls back to today's
  (read-only) grid instead of an empty selector
- the Selection Summary panel is unaffected — it lists actual selections (which can only live
  in bookable weeks), not the week list
- shared internals: `weekHasBookableSlot()` / `firstBookableDay()` / `firstBookableDayIn()` /
  `flashEarliestBookableDay()` in ui-common (single source with `isSlotTooSoon`);
  WeekNavigator takes an optional `weekFilter` (hidden weeks are skipped in prev/next and
  resolved on load/select); `populateWeekSelect` accepts `cfg.weekFilter`; the shared
  `ui-today-btn` partial gains label/tip/icon variant params (default back-compat = "Today")

**Tweak:** the "Earliest bookable" button now carries a solid primary-blue pill badge with the
opening date ("Wed 07 Oct", sentence case) — computed at init, never hardcoded; shared
`ui-today-btn` partial and `.today-btn .today-badge` in theme.css.

**Rework (badge placement + naming):** the primary-blue badge moved OFF the button into the
grid — the earliest bookable day's time-col now carries a solid-primary "Book from" chip under
the date (data-driven: generateWeekData marks the day `firstBookable`, the shared grid builder
renders it when the page opts in with cfg.bookableBadge, so it neither hardcodes nor appears on
other pages). The action button loses its inline chip and keeps the clean calendar-arrow
"Earliest bookable" + dated tooltip; its id is renamed todayBtn → earliestBtn (the default
"Today" id is unchanged for the venue/timetable pages).

**Tweak (badge family + wording):** `.bookable-badge` now mirrors the day-badge family exactly
(same geometry as Today/OFF/Public Holiday: block, margin-top 2px, 1px 6px, radius-sm, 10px/700,
uppercase, letter-spacing 0.3px; solid primary like the today-badge pair) and the text is
"BOOKINGS OPEN" — clearer than the ambiguous "Book from".

**Tweak (color semantic):** the "BOOKINGS OPEN" badge is now success-green — the actionable/
bookable color, matching the banner's green opening date and the boundary-day flash — while
solid primary stays on the today-badge (current-day marker; already in the shared grid builder,
renders on the venue and on the arrangement whenever the anchor sits mid-week in a visible week).

**Demo anchor move:** `MockData.mockNow` → Mon 5 Oct 2026 (first day of Week 10) — one line in
mock-data.js, everything derives. Landing week is now Week 11 (05 Oct ~ 11 Oct) with Mon-Wed
read-only and **Thu 08 Oct** bookable; the TODAY badge (primary) and the BOOKINGS OPEN badge
(success) show together in the same grid, and the banner reads "bookable from Thursday,
08 Oct 2026 onward".

**Tweak:** the "Earliest bookable" button now uses the success-container tone (`.today-btn-earliest`
in theme.css) — completing the green bookable thread: button → banner date → BOOKINGS OPEN badge
→ boundary-day flash. The default Today button stays primary-container (venue/timetables).

**Tweak (full week label in the selector):** the week select now shows the full
"Week N · 05 Oct 2026 ~ 11 Oct 2026" (shared default labels — the hand-rolled compact labelFn
and the redundant hover-tooltip patch are gone). Space is made without moving the neighbours:
toolbar gaps 10→8 / venue-star gap 8→6, subject select cap 235→225, slot picker cap 260→240,
venue trigger cap 204→200 (longer names ellipsize; the data-tip carries the full name) — and on
769–1200px the whole week-nav group wraps to its own right-aligned line BEFORE the neighbours
get squeezed (the print button's "rightmost slot" auto-margin is neutralised on the wrapped
line so the group packs together). Mobile keeps the compact "Week N · 05 Oct ~ 11 Oct" and the
stacked layout; verified at 1440 / 1100 / 768 — 0 console errors.

**Tweak (dropdown arrow consistency):** same shared-chevron + week-select-family typographic
alignment as the venue page: the subject select (selector-dropdown) and the slot picker
trigger join the family (13px/600, 36px, radius-md, the shared chevron); venue trigger cap
settles at 216px so "B103 — Tutorial (35 seats)" fits whole. Verified in BOTH themes — the
chevron mirrors --color-on-surface-variant per theme (dark #9EAAB8 / light #5A6978).

### Postscript — sweep-fixes-round-2 (2026-10-06, F-8 + F-9)

1. **F-8 — BLOCK_SPAN now re-derives from the picked conflict slot** (`commitSlotSelection`,
   clamped 0.5–4 h = ≤8 slots): the venue-arrival path (subject + slot picked on this page)
   sizes the booking block from the slot's real duration — a 1.5 h class yields a
   "10:00 AM ~ 11:30 AM · **3 slots**" block/confirm (was a stuck 2-slot default). The URL
   `&duration=` branch keeps initial authority; both use the same clamp family. Note:
   `slot.end` is INCLUSIVE (span = `end − start + 1`) — caught via live verify (first cut
   produced 2 slots).
2. **F-9 — bookable cells now carry the venue grid's a11y contract** (new local
   `setupAvailableCell()` used by both `.cell-available` branches): `role="button"`,
   `tabIndex=0`, `aria-label="Available slot: Thu 11:00"`, **Enter/Space toggle the block**
   (verified live: Enter selects the 3-slot block, second Enter deselects), focus/blur give
   keyboard users the same block preview mouse users get on hover.

### Postscript — holiday-badge-generic-label (2026-10-07, shared ui-common)

Day-header holiday badges now read generically as **PUBLIC HOLIDAY** (markup
text `Public Holiday`; the badge CSS already uppercases it), with the specific
holiday name — e.g. `Deepavali Holiday (In Lieu)`, `Christmas Eve` — shown on
hover via the shared `data-tip` tooltip system. Label-less holiday flags show
no tooltip. One-line change in `HtmlBuilder.dayHeader` (ui-common.js:2155);
applies to every timetable page via the shared builder.


### Postscript — cancel-class-enhancement (2026-10-08, SDD change `cancel-class-enhancement`)

Lecturers can now cancel their own classes — status normal with an end time
in the future (real clock) — directly from any class modal via the shared
CancelClassModal (`partials/ui-cancel-class-modal`) with a mandatory enum
reason (6 values incl. Other + detail; OOP: `ClassCancellation` in
`ui-common.js`). A cancelled block vanishes and its slot frees; the
sessionStorage ledger (`classCancellationLedger`) replays the state across
pages. On this page, submitting/replacing a class consumes its ledger entry,
so the replacement chip/toast stop; an undo toast (12 s) on any landing page
reverses the cancel until undone/arranged.

### Postscript — toast snooze (2026-10-08, SDD-waived micro-fix)

✕-closing the cancellation undo toast now snoozes it for the browser session
(per-entry `toastSnoozed` in the ledger; `ToastManager.close()` in
`ui-common.js`, layout ✕ → `toast.close()`). Submitting the arrangement still
consumes the entry (`consumed:'arranged'`), which stops chip + toast for good.

---

## [2026-10-08] Selection summary strip went stale after deselect / Clear ALL

The Conflict Schedule strip's "N of M slots" counter (`#infoTotal`) is rendered
by `updateSelectionSummary()`, but that function **early-returns in its
empty-state branch** (0 selections) without touching the counter — and
`deselectBlock()` / `clearAll()` only called `updateCounter()`. Result: after
deselecting a block or confirming Clear ALL, the strip kept reading e.g.
"4 of 4 slots" while nothing was selected.

Fix: the empty branch now writes `0 of ${MAX_SELECTION} slots` (and 0m
duration) itself; `deselectBlock()` and `clearAll()` call
`updateSelectionSummary()` alongside `updateCounter()`.

Also removed `checkConflict()` — dead since the toolbar restructure (no call
sites) and wrong regardless (it indexed the 1-based "Week N" label into the
0-based `eventsByWeek`). Found during the Playwright de-staleness pass.

### Postscript — legend: "Unavailable" chip (2026-10-09)

- Legend chip "Classes on Public Holiday / Sunday" renamed to
  **"Unavailable"** — hover tooltip now lists every reason a slot can't be
  booked (occupied by a class, public holiday, Sunday).
- "Reserved by Others" tooltip now points at the pending request:
  "Cannot book — their replacement request is still pending approval".

### Postscript — warning modal keywords + danger confirm buttons (2026-10-09, SDD: warning-modal-keywords)

The confirm modal now speaks the app-wide warning design language: the leave/go-back guard
shows **LOST** (red+bold+caps) with the question on its own line; Clear All shows **ALL** in
red with the undo reassurance on its own line; both change-guards break before "Continue?"
(no red — the selection is re-selectable, red is reserved for the irreversible). The confirm
button is now **danger-red with an action-specific label** ("Yes, Leave Page" / "Yes, Go
Back" / "Yes, Clear All" / "Yes, Change") on the 5 warning guards only — the submit confirm
("Confirm Your Selection") and the informational "No Selection" modal keep the neutral
primary "Confirm", because red means irreversible and neither is. Mechanism:
`showConfirmModal(title, body, cb, opts)` gained `opts.danger` + `opts.confirmLabel`, re-
derived on every open so no state leaks between modals.

**Follow-up (2026-10-10, label-only, user request):** the submit confirmation
("Confirm Your Selection") now shows **"Yes, Submit Request"** instead of the generic
"Confirm" — still the neutral primary (blue) button; only the label changed. No danger
styling: submitting is a go-ahead, not a warning.

**Follow-up (2026-10-10, user request, SDD-waived):** selection summary cards — the ✕
button's hover tooltip now reads "Remove this Selection — Action cannot be UNDONE" (true:
single-card removal has no undo affordance), and the duration suffix reads "(2 Hours)" /
"(1.5 Hours)" instead of "(2H)" / "(1.5H)".

**Follow-up (2026-10-10, user request, SDD-waived):** the confirm modal's SAFE button is no
longer the vague "Close" on warnings — `showConfirmModal` gained `opts.cancelLabel`, and the
guards now read **"Stay"** (leave/back), **"No, Clear Nothing"** (Clear All), and **"No, Keep
My Selection"** (subject/venue/week change guards). Informational modals ("No Selection") and
the submit confirm keep "Close". Red/danger side unchanged.

### DB wiring — real engine grid + OCC submit, Slice B task 2.3 (2026-10-10, SDD: wire-backend-into-refactored-ui)

The page now serves real data via `App\Livewire\ReplacementArrangement` — the
first fully interactive Livewire page (design D2 flow: `updatedVenueId`,
`selectSlot`, `openSubmit`, `submit()`). Legacy mock template untouched for the
D10 fallback.

- **Prefill (FR 2.4→2.5)** — mount resolves the original session from the
  shared `goToReplacement` contract (`?code=&day=&start=&originalVenue=&week=`);
  the venue dropdown defaults to the original venue. A dead/tampered deep link
  lands on the honest "No class selected" state — never an unrelated own
  session, never another lecturer's (FR 2.11).
- **Grid (addendum 2b axis)** — server-rendered 20×6 table of the underlying
  30-minute `time_slots` rows for the selected week × venue (2h = 4 cells);
  half-hour boundaries are real cells, never snapped. Cell states derive the
  §10.0 table-B states with the design-D4 precedence: occupied (status or
  engine busy vectors — via the new additive
  `MatrixIntersectionEngine::busyRanges()` read), Reserved by Others / Pending
  (You) from the grouped pending-request lookup, Your Current Selection (blue),
  Available = only cells inside a duration-fitting engine run. Free fragments
  too short for the class render neutral with an honest tooltip (never fake red).
- **Selection (§3)** — clicking a green anchor selects the contiguous duration
  block from the anchor; near-run-end clicks get a "pick an earlier start"
  toast. Only the anchor half-hour slot is reserved at submit (the documented
  prototype limitation).
- **Submit (FR 2.9, §10.0 rule 9)** — confirm modal with optional remarks;
  D8 `StoreReplacementRequest::rules()` at the component boundary, then
  `SubmitReplacementRequest` (engine pre-check → OCC reserve → D5
  compensation). Success → toast + the slot re-renders yellow "Pending (You)";
  FR 4.10 conflict → error toast + grid re-derivation showing the winner's
  pending as Reserved by Others.
- **FR 4.4/4.6** — no bookable run ⇒ "No available slots" empty state, never a
  crash. Week select starts at the current week.
- **Divergences from the mock (documented):** mock-era lead-time (min 3 working
  days) and availability-summary strip dropped — not in the wired spec; legend
  uses cell swatches (same tokens as the grid).
- Verified: ReplacementArrangementTest (6 wiring tests: prefill, table-B
  states, contiguous selection, submit→request+slot+audit, ownership refusal,
  honest empty); full suite green.

### Postscript — RESTORED to the frozen UI design, byte-for-byte (2026-10-10)

The first wiring pass replaced the page with a plain server-rendered grid —
wrong call. **The page is now the frozen mock template, byte-for-byte** (top
bar + Back, Conflict Schedule strip, subject selector + conflict-slot picker
with favourites, venue dropdown with capacity/type filter, week navigator with
the lead-time rule + "Earliest bookable", the 30-min grid with block-hover
preview, Selection Summary panel, confirm modal, keyboard shortcuts — all as
frozen). Only the data source changed, via `window.PAGE_DATA`:

- `MockData.venueSlots` ← real slot states in the mock's exact
  `[day, hourIdx, status]` triples, **week-keyed** (real states are
  week-specific): 1 occupied / 3 pending-mine / 4 reserved-by-others. The one
  documented line change: cellRender reads
  `(venueSlotData[weekNav.currentWeek] || {})[currentVenue]`.
- `MockData.cohortTimetable.events` ← real conflict/cancelled occurrences
  (PH / Venue Restriction / FR 2.16 exceptions), so the frozen
  extractSlotsForSubject slot picker works unchanged.
- `MockData.courses` / `venues` / `semester` / `holidays` ← real rows;
  `mockNow = null` → the lead-time rule runs on the real clock.
- Two-line semantic patches, both documented inline: the venue dropdown also
  honours the home handoff's `originalVenue` (FR 2.5 default), and the
  capacity/type filter admits real `Lab` rooms.
- **Submit is now real** (`submitBlocks`): the frozen Confirm dialog posts
  each saved block through the D8 rules + `SubmitReplacementRequest` (engine
  pre-check → OCC reserve → D5). All-ok runs the frozen success toast
  verbatim; an FR 4.10 conflict is reported in the frozen modal vocabulary and
  the selection is kept for re-deciding.

Verified live on the demo DB with the home handoff URL (code=AMCS2093 &
originalVenue=B110 & duration=2): subject + original slot auto-picked (W7 ·
Nov 09 · 11:00 AM–1:00 PM @ B110), real strip totals (28 + 22 = 50), real
occupancy (Mon/Tue red, Sunday OFF), BOOKINGS OPEN boundary chip, contiguous
2-hour block selection, confirm modal lists the real block. No submission was
fired against the demo DB (write path covered by ReplacementArrangementTest on
the disposable DB).

### Fix — Livewire v4 JS calling convention (2026-10-11)

The frozen confirm modal's backend call used `Livewire.first().$wire.call(...)`
— on Livewire v4, `Livewire.first()` already returns the `$wire` proxy, so the
extra `.$wire` fell through to the proxy fallback and the server received a
call for a method literally named `$wire` (MethodNotFoundException on every
real submit). Corrected to the aliased API: `Livewire.first().call(...)`.
Proven live on the demo DB with the same convention against `submitBlocks('[]')`
(empty selection → resolves, returns "No selection to submit.", zero writes).

### Fix — the grid now shows WHY a cell can't be booked (D4 rule 1, 2026-10-11)

Live demo testing caught the "free cell → Submission Conflict" trap: three
selections the grid showed as green were refused at submit with "You or the
cohort is no longer free at that time" — because the grid coloured cells by
venue-slot status only, while the engine's FR 4.3–4.7 pre-check also tests
the lecturer's freedom, the cohorts' freedom, and venue eligibility
(type/headcount). All three refusals were honest:

- B103 Sat 3–5 PM / B110 Fri 9–11 AM — AMSE2003 is a **Practical**; both
  venues don't allow P (tutorial / lecture-hall-only)
- B011 Wed 12–1 PM — the cohort is in another module's class 11:00–13:00

The frozen SDD's own cell-state table (D4 rule 1: "occupied = slot occupied
**or** excluded by engine busy vectors") always mandated this — the mock
never needed it because mock data had no real conflicts. Wired through the
bridge:

- `busyByWeek` — the engine's own busy vectors per subject (lecturer + cohort
  classes, minus that week's `class_exceptions`, so a cancelled class frees
  its cells); `''` key = the lecturer's course-independent freedom
- `blockedVenues` — venues ineligible for the resolved session's type +
  headcount (engine Vector 4, reused verbatim — no duplicated semantics)
- the frozen `cellRender` branch chain gains one documented BRIDGE PATCH
  branch rendering those cells with the design's own occupied styling

The engine's `lecturerBusyRanges` / `cohortBusyRanges` / `eligibleVenues` /
`requiredHeadcount` became public (read-only reuse, no behaviour change).
Verified live (lecturer 5425 / AMSE2003 W4): B110 renders 132 occupied /
0 available; the lecturer's own Fri 9–10 shows red; zero console errors.

### Fix — the request now targets the occurrence you started from (2026-10-11)

Live demo testing caught the deepest of the three gaps: `submitBlocks` set
`week_number` = the **slot's** week, so picking a Week-4 slot for the
Week-8 PH occurrence quietly created "replace the Week-4 occurrence" — and
D7 (approval releases the original block via `class_exceptions` on
`week_number`) would have released the wrong week. Per the frozen D1/D7
semantics, `week_number` must be the **original occurrence's week**, with
the new slot free to live in any week (lead-time permitting):

- **Occurrence pinning** — the handoff
  (`?session={id}&week={n}&from=…`) is resolved + ownership-checked
  server-side (`pinnedSession`: FR 2.11 — a foreign or fabricated id
  resolves to null, never someone else's class) and its facts hydrate the
  same urlParams the legacy handoffs used, so the existing auto-pick +
  BLOCK_SPAN + venue-default machinery runs unchanged; the grid opens on
  the pinned occurrence's week.
- **submitBlocks context** — the client sends
  `{sessionId, occurrenceWeek}`; the request's `week_number` = the pinned
  occurrence's week. Legacy entries without a pin keep the slot's week.
- **D1 duplicate** — a second active request for the same occurrence now
  reports the mock's conflict vocabulary ("This occurrence already has an
  active replacement request") instead of relying on the unique index.

### Class Ref row in the shared Class Details modal (2026-10-11)

User decision: quotable references where useful. The shared
`ui-class-detail-modal` gains one "Class Ref #97" row whenever the event
carries the real session id (all timetable pages feed it) — so a user can
report "class #97 has the wrong venue". The request history modal already
showed `Request No. #id` (frozen design); the PL queue shows the
`.approval-id` chip (frozen design).

### Fix — the pin never actually reached the server: context key mismatch (2026-10-11, evening)

Live re-verification caught the deepest bug of the day: the client sends the
pinned occurrence as `{sessionId, week}` but `submitBlocks` read
`$context['occurrenceWeek']` — a silent key mismatch, so **every UI submit
ran with no pin** and fell back to slot-week semantics (the exact wrong-week
symptom the occurrence-identity fix was meant to kill). The server now
accepts `week` (the client's shape) with `occurrenceWeek` still accepted for
direct/explicit callers; the feature test now mirrors the client's exact
shape so this class of regression is caught.

Also fixed in this round (explore-brief bug-hunt absorbs):

- **Week navigation never rebuilt the grid (P0)** — the shared WeekNavigator
  rebuilds via `window.buildTimetable`, which every other timetable page
  exports; this page never did, so week changes updated the label while the
  CELLS stayed on the boot week (stale PH/pending columns; the "free cell →
  conflict popup" trap on every other week). Now exported; the pinned
  week-jump is ordered after `populateWeekSelect` (an early rebuild reads an
  empty weekSelector and crashed the boot).
- **Post-submit morph wiped the page** — any `submitBlocks` call re-rendered
  the component and morphed the DOM, clobbering the JS-built dropdowns and
  emptying the grid (the "failed submit → table renders EMPTY" bug).
  `submitBlocks` is now `#[Renderless]`; results report through the page's
  own modal/toast vocabulary.
- **Success aftermath** — an all-ok submit now navigates to
  `/my-request-history-ui` after a brief beat (the design's aftermath),
  instead of only toasting.
- **Honest block-fit message** — a green anchor whose 2-hour block doesn't
  fit said "That slot is no longer available" (a lie); it now says the block
  doesn't fit and to pick a cell with enough free room below.
- **D2 (user decision)** — holidays are unbookable server-side: a slot on a
  public-holiday day is refused with the mock's conflict vocabulary.

### Fix — slot picker showed the week one behind (2026-10-11, night)

User report: "25 Dec is W13, which shud be W14". The mock's event expander
counts weeks from 0 (weekData index), and the picker printed `slot.week` raw
— so every human-facing "W#" label was the 0-based index (Nov 9 → "W7",
Dec 25 → "W13"). The picker item labels and the trigger text now show the
semester's week NUMBER (+1); all internal uses of `slot.week` (weekData
lookups, confirm-modal labels, submit blocks) stay 0-based indices and are
unaffected.

### Fix — conflict-strip + picker tooltip also showed the week one behind (2026-10-12)

Same class as the picker fix: the selection summary strip ("Week 13 ·
Friday, Dec 25 2026 · 11:00 AM–12:00 PM @ B011") and the picker item's
full-label tooltip printed `slot.week`/`selectedOriginalSlot.week` raw — the
0-based weekData index. Both now show the human week number (+1); internal
index uses unchanged. (Ops repeat: the running `artisan serve` served the
pre-edit view until restarted — the standing restart ritual was needed here
too.)

### Fix — occurrence-grain context: subject type, cohorts, venues now follow the picked slot (2026-10-12)

User report: "AMCS2093 — Operating Systems (L)" always showed (L) and the
venue list never changed, no matter which conflict slot was picked. Root
cause: the page's course context was MODULE-grain — `coursesPayload` grouped
all of a module's sessions (AMCS2093 = L Mon 11–13 + T Thu 2:30 + P Thu 1:30
+ P Fri 11–12) into ONE entry whose type came from `$first` and whose
headcount summed every session's cohorts. The picked slot changed only the
block size.

Now (explore-brief cluster A2+A3+U5b-a, standalone):

- `conflictEventsPayload` events carry `sessionId` — the picker knows which
  occurrence each item is; items show a `(P)/(T)/(L)` type badge (the home
  table's cell-type vocabulary).
- `coursesPayload` keeps one dropdown entry per module (frozen design) and
  adds a per-session map: type, venue, duration, cohorts, headcount.
- `busyByWeek` + `blockedVenues` are keyed per SESSION, not per code — the
  grid's busy cells and eligible-venue list now use the picked occurrence's
  own cohort set (the L's 50-seat cohort set blocks more cells than a T's;
  that is correct, not a regression).
- `commitSlotSelection` re-derives the whole context on a pick: strip type +
  cohorts + headcount, venue filter, grid vectors, the D1 pin
  (`window.pinnedOccurrence`), and — user decision A — the URL
  (`history.replaceState` to `?session={pickedId}&week={occurrenceWeek}`), so
  refresh/back/copy-link stay truthful.
- If the selected venue is not eligible for the new occurrence (T's B107,
  35 seats, for the 50-seat L → every cell rendered occupied), it falls back
  to the occurrence's OWN venue (always eligible for itself); the switch
  bypasses the venue-change confirm because the slot-change confirm already
  consented to the context switch.
- A subject switch also rebuilds the grid (vectors are session-keyed).

Live-verified (entered via `?session=94&week=14`, the T): arrival shows (T) +
28 students + venue B107; picking the Dec 25 P slot → (P) + B011 +
`?session=49&week=14`; picking the Nov 9 L slot → (L) + 50 students + venue
auto-switched to B110 + `?session=97&week=8`; submit filed the request
against session 97 week 8 (the PINNED occurrence, not the entry's). Suite
167/167, pint ✓, phpstan 0.

### Fix — venue-type matrix: P → Labs only, T → Tutorial only (2026-10-12)

User decision (docs/venue-restrictions.md rule 3 + B005, UI side): the venue
dropdown showed Tutorial rooms for P and Labs for T — the old filter was a
loose approximation (`Tutorial || Lab || L&&LectureHall`). One shared
`venueEligible(v, ctx)` helper now drives both the dropdown filter and the
occurrence-switch fallback:

- **P** → Labs only (computer + cisco; B006 stays visible for non-networking
  and IoT subjects — priority, not a ban, per the doc's B006 rule).
- **T** → Tutorial rooms only (Labs and Lecture Halls hidden).
- **L** → Lecture Halls only (unchanged).
- **B005** is hidden whenever the picked occurrence's cohorts include a
  Diploma (D*) programme — the doc's enforced no-Diploma rule.
- On an occurrence switch whose selected venue is ineligible, the fallback
  now picks the FIRST matrix-eligible venue (the occurrence's own room can
  itself violate the rule — e.g. a P seeded in a tutorial room), instead of
  blindly restoring that room.

Also fixed en route: **the handoff pin was being overridden by the mock's
default-slot priority** — `applyDefaultSlotSelection` (favourite → recent →
first) fired after `applyUrlParams`'s pinned-slot pick and fought it (a stale
favourite re-picked the L occurrence on a T handoff, flipping the context AND
the venue — part of the original "(L) always" symptom; traced via a temporary
select() logger: B107 → B110 → B002). The URL-pinned slot now outranks
favourite/recent/first, per the mock's own priority list ("1. URL params").

Live-verified: T entry holds B107 (pinned, no stomp); P pick → first
eligible lab B006 (B005 Diploma-skipped), dropdown Types column shows only
"Lab"; L pick → B110. Suite green, phpstan 0.

### Intent-arrival upgrade postscript (SDD arrange-intent-session-choice, 2026-10-15)

Two behavior upgrades to the booking-intent consumer, both user-decided 2026-10-15:

1. **The "is conflicted" banner retires.** `renderBookingIntent` now renders five honest, cause-specific branches (first-true wins): *in-the-way* (your own selection covers the booked slot), *too-soon* (frozen wording), *held* (a block already holds the slot — bounded-scan occupancy), *span/day-end* (the class runs longer than the time left before the day end), and *type-ineligibility* (`{module}({type}) has no {required-type} sessions that can run in {venue}`). Zero-compatible-no-subject uses the producer's wording verbatim: *"Booking {venue} · … — none of your classes can run in {venue} — {room type} hosts {type} sessions only."*
2. **Fallback prefill for modal-bypass arrivals.** A full-intent URL without `?session=` (hand-typed etc.) now auto-picks the first class of yours the venue legally admits (occurrence grain; type + B005 + duration-fit against the booked hour), hydrates the pinned-occurrence family (`code/day/start/originalVenue/duration`), sizes `BLOCK_SPAN` from the session (span-locked), pins it, binds via the subject path — the `:2712` consume stays the boot's only pick, the toast says *"Pre-selected {module} ({type}) — auto-picked because its sessions fit {venue} — change if needed."* (one-shot). Manual picks are NEVER overridden (the type-ineligibility naming copy appears instead). Bare `?venue=` deep links — no prefill, unchanged. `intentCancelled` bookmarks stay dead on reload.

Supporting: rule data hydrates once (`window.__ruleMap ← PAGE_DATA.ruleMap` — single source, `LectureSessionCatalog`); venues payload carries raw `room_type`; the boot-final `buildTimetable` precedes the fallback (placement amendment — the DOM must exist for the occupancy predicate). No submit/OCC/engine changes.

#### No more spurious "Clear Current Selection?" on session-handoff landing (user report, 2026-10-16)
Venue-timetable session landings (`?session=&week=…`) popped the "Clear Current Selection?" confirm
on arrival: the boot chained the booking-intent auto-select (block placed at the BOOKED cell) and
then the legacy *original-occurrence* slot pick (`?day=&start=&originalVenue=` shape, replayed from
the pinned bridge) — a second `selectSlot` on a live selection, hence the modal.

- The legacy occurrence pick now skips when `urlParams.session` is set (the session handoff's
  intent auto-select is the authoritative placement; `pinnedSession` still binds the pinned
  occurrence for `submitBlocks`).
- Session-path 2e parity: with no block placed and the intent alive, the boot re-consumes on the
  real grid (the same deterministic extra hop the fallback's 2e tail established).
- Anchor without selection: the pinned occurrence's own facts (day/start/venue of the session row,
  span from its duration) render in the picker trigger + the Conflicted chip summary
  (`W{week} · {Mon D} · HH:MM–HH:MM @ {venue}`) — cosmetic only, no `selectSlot`, no confirm; a
  real panel pick replaces it. Submit falls back to `urlParams` for the original + the pinned week.

#### Full-block span reservation — the 2h block locks 4 slots (SDD full-block-reservation, 2026-10-16, apply close-out)
The span hole closes: a 2h selection now locks and reflects the whole block, not just its first half-hour.

- **Picker budgets**: `MAX_SELECTION` stays 4; `BLOCK_SPAN` clamped to 0.5–2h (the URL `duration=3` auto-shrinks
  to 2h — **TC-1.4 DESIGNED change**: "Selected 0 of 4 slots" is now the counter, "of 6" impossible; the 4-slot
  picker cap comes from `slotSpan`'s resize clamp 8 → 4).
- **Conflict copy** (`conflictText` routing; user context-view amendment "B"): span losers name the collision
  cell and, when a live holder exists, the holder's own held range:
  *"Your block runs into an existing booking at 12:30–13:00 (part of a held 2-hour block, 12:30–14:30) — pick
  another slot."* `invalid_span` copy: *"Blocks are 30 minutes to 2 hours — adjust the selection."*
- **My-requests API**: pending rows carry the junction-derived true range (`12:00–14:00` instead of 12:00–12:30);
  approved + cancelled exactly as before (legacy anchor join).
- **Ownership grid statuses**: the arrangement page's mine/other pending statuses now derive from the junction
  (a span's tails are no longer "someone ELSE's" on the owner's grid).

#### Handled occurrences leave the pick-the-conflict-slot dropdown (user report 2026-10-17)
The slot dropdown (`Select a slot to replace`) listed conflicted occurrences ALREADY under an active
request (e.g. W14 Dec 24 2:30 PM – 3:30 PM @ B107 whose AMCS2093 carried the pending request #8) —
re-proposing a handled slot would double-book it. Per the frozen D1 rule ("already being handled"),
occurrences with an active pending/approved request are EXCLUDED from `conflictEventsPayload` — the
dropdown, the fallback prefill's conflict pool and everything reading the payload share the filter
(ReplacementHome parity). Verified via Playwright: slot panel shows 3 items (the D1-hidden one gone).

#### Toolbar: print button removed, fav star commented out — this page only (user request 2026-10-18)
Two toolbar buttons dropped on `/replacement-arrangement` alone (other pages untouched):

- **Print button**: the `partials.ui-week-nav` include now passes `'showPrint' => false` (the partial's
  default — every other page keeps its own flag). The now-dead `.toolbar-filters .print-btn { margin-left: 0; }`
  rule + its "wrapped line" comment went with it from the 769–1200px media query.
- **Fav star**: `#favStar` wrapped in a Blade comment in `.toolbar-center` next to the venue dropdown —
  UI removal only, shared `ui-common.js` fav logic untouched (venue-timetable etc. keep their star).
  The boot listener became `getElementById('favStar')?.addEventListener(...)` (house `?.` guard, same
  pattern as `earliestBtn` on this page); `updateFavStar`/`toggleFavourite` still run but pass `null`,
  which `ui-common.js` already null-guards (`if (starEl)` / `if (!starEl || !code) return`).
- pint ✓, phpstan 0 errors.

#### Guard modals: trigger-named titles + warn-keyword styling (user directive 2026-10-26)
Three of the four clear-guard modals shared the identical title "Clear Current Selection?" (two
cascings) so users couldn't tell WHICH change they were confirming; the user's rule = title NAMES
the trigger (the "Change Venue?" family) and keywords render CAP + bold + color.

- **`selectBlock`'s occupied alert** (a new block clicked while one is selected): title
  "Clear current selection" → **"Change BLOCK?"**; body keyword "block" wrapped in `warn-keyword`.
- **`confirmChangeWithSelection`** (shared by the subject + time-slot guards): the fixed title
  'Clear Current Selection?' → **dynamic `'Change ' + titleCase(actionLabel) + '?'`** — renders
  "Change SUBJECT?" / "Change TIME SLOT?" from the same literals the body already uses; body's
  `<strong>` keyword upgraded to `warn-keyword` (red + CAP, theme tokens only).
- **Venue guard** (`Change Venue?` — the user's good example): title + body keyword wrapped in
  `warn-keyword` for family consistency (shape/labels untouched).
- **`showAlertModal` + `showConfirmModal`**: title set via `innerHTML` instead of `textContent`
  (safe — every other caller passes plain text) so keyword spans render in titles.
- Spec receipts (`tests/clear-guards-cross-week.spec.ts`): the subject assertion re-keyed to
  'Change Subject?' + the slot-family comment updated. Live-verified all four modals as staff 5770
  on `?session=67&week=14`: BLOCK / SUBJECT / TIME SLOT / VENUE all render red-CAP keywords
  (title + body). pint ✓ phpstan 0 errors. NOTE: that spec file's 5 BUG-08 flow tests fail at
  BASELINE too (stashed-run proof) — the pin-truthfulness rework changed the flows; pre-existing,
  not this change.

#### Venue trigger label: seat count left the label, kept in the hover tip (user directive 2026-10-27)
The dropdown trigger read "B111 — Lecture Hall (80 seats)" — the user's law: the visible label
drops the seat count ("B111 — Lecture Hall"); the FULL name + capacity stay on the trigger's
`data-tip` hover.

- **Shared `VenueDropdown._updateTrigger()` (ui-common.js)** now owns BOTH surfaces: the
  seats-free label text + `data-tip = "code — Type (N seats)"` set in the same pass (the
  "Select a venue" empty state clears the tip). Ownership moved into the class because the
  arrangement blade's `syncVenueTip` MutationObserver copied the label's textContent into the
  tip on every change — leaving it would have erased the seats from the tip the moment the
  label dropped them. The observer + its initial call are removed (the class keeps the tip
  current by construction); every consumer of the shared dropdown (venue page included)
  gets the same label/tip pair — no page can drift.
- Spec receipts (`tests/arr-slot-original-venue-sync.spec.ts`): the 11 label assertions
  re-keyed seats-free + one NEW data-tip receipt (B111 tip still carries "(80 seats)") —
  9/9 green. pint ✓ phpstan 0 errors ✓ node --check ✓.

#### Venue trigger label amended: the rooms' REAL short names (user table 2026-10-27)
Follow-up to the seats-free label above. The user supplied the authoritative room list
(B005 Computer Lab 5 · B006 Computer Lab 4 - CISCO Lab · B009 Computer Lab 1 ·
B010 Computer Lab 2 · B011 Computer Lab 3 — full names "Computer Laboratory n" family),
so labs no longer read the generic type word:

- **`MockData.venueRealNames` (mock-data.js §2.5b)** — new single-source map of the five
  real short names. The `VenueDropdown._updateTrigger()` label law is now three-step:
  real name → `room_name` minus its baked trailing code ("Tutorial Room B101" →
  "Tutorial Room", "Lecture Hall B110" → "Lecture Hall") → humanized type fallback.
  Demo DB stays untouched (read-only stance) — the map carries the truth until a seed
  ever runs.
- **`VenuesSeeder`** — a per-room `$names` override: future seeds write the real lab
  names ("Computer Lab 1…5", "Computer Lab 4 - CISCO Lab") instead of "Computer Lab B005".
- Spec receipts (`arr-slot-original-venue-sync.spec.ts`): the 6 `B010 — Lab` label
  assertions re-keyed to `B010 — Computer Lab 2` (B111/B100 assertions unchanged — the
  suffix-strip path yields the same text; the data-tip receipt unchanged). pint ✓
  phpstan 0 errors ✓ node --check both assets ✓ (no spec run — the user verifies manually).
## 2026-10-27 (SDD b005-diploma-allowed) — the B005 no-Diploma law REPEALED
The user's ruling allows Diploma cohorts at B005 — the rule keys, the
engine's deny block, the derived conflict, the venue grid's severity-3
arm and the client's hidden-B005 arm all DIED in one change. The picker
offers B005 for every session whose type row admits it (capacity rides
the engine); the standing AMIT2034(P)_row @ B005 renders clean (the
perpetual-conflict era ends).

## 2026-10-27 (adddendum) — the shared page-data shard (debug-mode 500 fix)
The arrangement page (and 4 sibling replacement pages) emitted the payload
in ONE `<script>window.PAGE_DATA = @json($payload);</script>` — in debug
mode Livewire's root-element detector strips each script element with a
lazy `.*?</script>` regex; the ~1MB arrangement payload exceeded
`pcre.backtrack_limit` → `loadHTML(null)` ValueError → HTTP 500 on every
debug-mode load (the bug PRE-DATES the B005 repeal; the drawer flow's
receipts surfaced it). The NEW shared partial
`partials/page-data-script.blade.php` shards the payload into ≤16KB
scripts cut on escape boundaries and re-joins via JSON.parse; the
`window.PAGE_DATA` contract is unchanged. Livewire mode `PAGE_DATA` keys
= same as before (the receipt: the said 12 keys incl. the ones carried
from the repeal work).

## 2026-10-27 (SDD makeup-busy-vector) — the make-up slots enter the busy vectors
The bug9 investigation proved the timetable marked B010 Fri 13:30–14:30
`available` while the SAME lecturer had an approved BMSE3153 make-up at
B009 that hour (`validateSlot` accepted — a real double-book, not a
render artifact). The engine's three vectors now read the make-up layer:
the LECTURER vector is OWNER-scoped (the rr's class_session lecturer —
the user's ruling: the lecturer check applies to the class's own
lecturer; venue/cohort checks stay independent across lecturers), the
COHORT vector is ownerless (any make-up of a shared cohort blocks it),
both with the double status filter (time_slots pending|occupied × rr
pending|approved — cancelled/released rows never enter; the
[13:30,14:30) half-open span leaves the 13:00/14:30 entries free). The
busy-cell aria carries the honest holder text (`You —
BMSE3153(P) · B009 · 13:30-14:00 · … · Replacement (approved)`).

## 2026-10-27 (round 2) — the PENDING make-ups paint amber, not red
The busy-vector cells distinguish the make-up rows' status: all-pending
matchers render `cell-pending` (the aria `Pending — …`; the fill = the
tertiary-container await pair per the user's law — the same-name-same-
color canon); any approved/class-side matcher keeps `cell-occupied`
(the red). The approved make-ups' aria stays `Occupied by …`.

## 2026-10-27 (SDD tidy-arrangement-cell-tooltips) — the occupied/pending wall-of-text tooltips become a conflict header + one readable block per class
`prompts/pi-tidy-arrangement-cell-tooltips.md` (the user-approved exact
format): the busy-vector cells' tooltip =
```
⚠ Occupied — N classes in the way
⏳ Pending make-up — awaiting approval     (all-pending via the SAFE rank)
<ROOM> · <CODE> (<TYPE>) · <START>–<END>
You — <lecturer> (<staff>)                (the ownership prefix law)
<cohorts>                                  (no label — one line)
```
blocks sorted by room code, joined with a blank line (`\n\n`); the
aria-label stays ONE flat line (`Pending — `/`Occupied by ` + the blocks
joined with ` / `). The shared renderer (`ui-common.js` tip render)
toggles `.data-tip-tooltip--multi { white-space: pre-line }` when the tip
carries `\n` — the compound selector outweighs the base nowrap; every
existing single-line tooltip stays byte-for-byte identical (the receipt:
the venue-dd trigger's tip kept `nowrap` + no `--multi`).

**THE PAYLOAD RE-GRAIN (the root the probe caught):** the old
`implode(' | ', …)` in `busyByWeekPayload`'s `$toRanges` glued every
class sharing one range key into a single wall — 3 parallel lectures
(09:00–11:00 in B006/B016/B102) collapsed into one `b[3]`. The tuples are
now ONE PER BLOCKING ROW (`[$day,$startIdx,$endIdx,$block,$statusKind]`,
one per label) — the header count + the block count + the sort all
became honest. The tuple shape is still 5 slots; the existing tests'
`array_slice(0,3)` trim + assertions stay green (265/265).

The venue-timetable page's tips: grep receipt — NO identical holder-join
pattern (its tooltips are distinct single-line shapes) — no change there.

## 2026-10-27 (round 4) — each tooltip block names its WHY (the three independent checks)
Each block in the occupied/pending tooltip now leads with a why-subtitle —
`👤 Own conflict` (the block's lecturer = the arranger — the
`You — ` marker), `🏛️ Venue conflict` (the block's room = the
currently viewed venue), `👥 Cohorts conflict` (the block's cohorts ∩
the arranged session's cohort set) — multiple can co-exist (the safe
rank untouched: any non-pending matcher still wins the red class). The
parse is client-side (the block's own lines — no payload change); the
aria flat line carries the tags inline (the same one-line law).

## 2026-10-27 (round 5) — the phantom block receipt: classes sharing an exact (day,start,end) pair in DIFFERENT rooms no longer collide into one holder label
The user's live query (the Wed 13:30–16:00 B010 cells, 5425) showed
`B102 · BMCS1113 (T) · 15:00–16:00 · Rahmat (5516) · RSD1(S1)G1` with NO
why-tag — an honest nothing: BMCS1113 is NOT the arranger's class, its
cohorts (RSD1G1) don't touch the arranged session's DSF2G1, and its room
(B102) isn't the viewed venue. The real root: **the payload's holder
labels keyed only by `[week][day:start:end]`** — BMCS1113 (session 73,
B102) shares BMSE2163's exact (Wed, 13:00–15:00) range pair, so its
label rode the SAME range tuple's lookup block list. Fixed by binding
the labels with the ROOM: the engine's four range readers gain the
`room` rider (the class-side joins venues; the make-up readers join the
venues via the slots), `busyCellHolderLabels` + `busyByWeekPayload`'s
`$toRanges` key by `[day:start:end:room]`. The client needed no change
(the tags parse the block's own lines — the B102 phantom never
materialises now). Receipts: the Wed 15:00 cell carries EXACTLY
2 tagged blocks (the 👤 Own BMSE2163-L + the 👥 Cohorts AMCS2093-T);
the 265/265 suite holds (the 3 shape receipts trimmed to the honest
3 keys, never weakened).

## 2026-10-27 (occupied-cell-explanations lane) — the venue-grid occupied cells now carry the holder tips
The once-silent slots (another lecturer's class in the viewed venue —
e.g. B010 Thu 13:30–14:30 = AMCS2093 (P) Lim Jia Zheng; Fri 15:30–16:30 =
AMIS1003 (T) Mohd Nur Rahmat) now build the IDENTICAL tooltip the engine
arm renders: `⚠ Occupied — N class(es) in the way` + the round-3
why-blocks (the 🏛 Venue-conflict tag is tautological for grid holders by
construction — the holder IS in the viewed venue) + the flat aria. `cellData[3]`
now rides LIBRARY INDICES into the deduped `holderTexts` arm — the
payload gate measured 397KB of inline label dilation vs 161KB map
(both > the 90KB threshold), so the frozen dictionary fallback enacted:
PAGE_DATA 740KB → 432KB (103 unique block texts), NO repeat text on the
rows. Pending/reserved statuses ride rank-kind 'pending' for the tip
only; the cell classes stay byte-identical (`statusKind`-for-tip-only).
server rules untouched; landing untouched.

## 2026-10-27 (holiday-occurrence-badge lane) — the strip's holiday occurrence speaks, on hover ONLY
The conflict-schedule occurrence line gained a data-tip when its
week/day is a `holidays` row: `· Christmas Eve holiday — no class`
(W14 Thu), `· Christmas Day holiday — no class` (W14 Fri, cs 40 anchor),
`· Deepavali Holiday (In Lieu) — no class` (W8 Mon, cs 99 anchor) — the
suffix law appends ` holiday` only when the label lacks it; first
(week, dayIndex) match wins. The line's visible textContent is
byte-identical (no icon/copy/styling — the tooltip-only contract);
virtual anchors without `.day` derive the index from the weekData
abbr (the same derivation the line's weekday name uses). Non-holiday
anchors carry NO tip. The server's validateSlot holiday rejection is
unchanged (the backstop).

## 2026-10-28 (selection-wipe-spares-holder-tips lane) — the selection's tip-wipe now strips ONLY its own hints
User-reported: after selecting a free cell in the SAME week, that week's
holder tooltips lost their `data-tip` (the DOM kept `data-tip-pos` +
aria). Root cause: `clearMergedBlock()`'s cleaner selector
`.cell-content[data-tip]` was domain-blind — its own setter only ever
put the "Clear your selection first" hints on `.cell-available` cells.
Fixed to `.cell-content.cell-available[data-tip]` (the cleaner's domain
= the setter's domain); all three wipe callers (deselect, clearVisual,
renderMergedBlock) covered by the one line. Receipts: week 9 after a
selection = 0 orphans (was 58), 58 occupied cells still tipped, the
selection hints still work; the domain invariant on the fresh grid = 0
violations. Week-nav hint lifecycle untouched (the reviewer verified it
pre-existing-correct). Payload record: the grid arm's library ids ride
ONLY statuses 1/3/4 — a future status must never pair holder text with
`cell-available` (the invariant the changelog now names).

## 2026-10-28 (slot-cancel-restores-session-anchor lane) — "No, Keep My Selection" no longer blanks the session-handoff trigger
Root cause: on `?session=` landings the pinned occurrence is never
committed through selectSlot (the legacy pick branch is gated off by
`!urlParams.session`; the boot writes the trigger cosmetically from
`anchorSlotFromPinned()`). The cancel arm's else branch read
`lastSlotIndex === null` as "nothing selected" and blanked
`#slotTriggerText` while the strip + `window.pinnedOccurrence` kept the
pinned anchor — the trigger/strip divergence. Fixed by ONE helper
`writeSlotTriggerFromAnchor()` (the shared `slotTriggerLabel` format)
with two call sites: the boot tail (replacing the inline format builder
— byte-identical output) and the cancel arm (conditional: helper-false →
the placeholder, preserving the original anchor-less semantics).
Receipts (the user's exact flow, 68/14): after cancel the trigger =
`W14 · Dec 24 · 11:00 AM–12:00 PM` = the landing label; the strip +
pinnedOccurrence unchanged; no `.slot-dd-item.selected`. The static
false-arm chain (non-handoff pinnedSession null → the placeholder, byte-
identical) per the review round's audit.

## 2026-10-28 (conflict-schedule-header-status-tip lane) — the strip's status tooltip rides the HEAD, cancelled classes speak
The user-directed supersession of holiday-occurrence-badge's placement:
the status hover tooltip moved from the occurrence line (.cs-val — now
attribute-less) to the Conflict Schedule HEAD (.cs-head). The tooltip
content = the anchor occurrence's ACTUAL status:
- cancelled (class exception) → `⚠️ Class Cancelled — {ReasonLabel}`
  (the ONE label law, additive `cancelledReason` key on the conflict
  events payload) — e.g. `⚠️ Class Cancelled — Annual Leave` (40/W7),
  `— Medical/Sick Leave` (40/W5);
- holiday day → the frozen literal `· {label}[ holiday] — no class`
  (40/W14 `· Christmas Day holiday — no class`);
- neither → NO tip (the content always matches the actual status); a
  handled occurrence (under an active request) also carries no tip — the
  honest-zero law (23/W8 receipt).
The match quad = week(0-based) + sessionId + dayIndex + start — the
status-checked cancelled arm precedes the holiday arm (the payload's own
order). Attribute-only; the visible textContent byte-identical.

## 2026-10-28 (summary-card-click-navigate lane) — the selection summary cards are hop buttons
The user's three-part ruling:
1. **Click to navigate** — clicking `.sel-summary-card` hops onto the
   exact selected slot: `navigateToSavedBlock()` (the auto-pin law's
   `revertingChange` pair) runs `weekNav.selectWeek` + the venue
   `select`/`applyVenueChange` pair when the venue differs — the
   venue-discard modal NEVER fires on navigation; the per-week memory
   restores the block from the store on the rebuild, and
   `pulseTargetCell` marks the anchor cell.
2. **Hover tooltip** — the shared layer: `Click to View This Selected
   Slot on the Timetable.` on the card; the × keeps its own Remove tip
   (the closest-resolve precedence).
3. **The × intact** — the inline `removeSavedBlock` handler untouched;
   the card's click early-returns on `.card-remove` (no navigation).
The card is also keyboard-operable (tabindex/role=button + Enter/Space
with the same guard) and gains `cursor: pointer` + the focus-visible
ring. Receipts: the tip text exact; the ×'s Remove tip wins on hover;
the away-hop (select W6 → navigate W9 → click → land W6 with the block
restored); the × remove without navigation. Note: the one-block budget
law means only ONE card exists at a time — the cross-venue hop rides
the review audit (the same pair the auto-pin uses).

#### Selected-slot summary card tip reworded (user 2026-10-28)
The card's hover tip reads "Click to Go to This Selected Slot on the Timetable."
— the verb 'View' became 'Go to' (the card NAVIGATES the timetable to that slot;
'View' undersold it). Tip text only; card behavior unchanged.

## 2026-10-30 (lane `notif-ghost-retract-strip`) — the conflicted booking intent stops lying: the ghost card dies, the clause splits by state

The user's bug report (staff 5425, the B002/AMSE2003 arrange handoff): the
conflict banner was honest, but it also claimed "Pre-selected AMSE2003 (L) —
its sessions fit B002; pick another free slot — the pre-selection stays."
with NOTHING selected, and the summary card showed the conflicted slot as a
selection while no `event-block event-selection` existed.

**Root:** the `venue-intent-ghost-success-spot` law retracts the ghost's
store entry but never re-rendered the selection strip, and its
attribution arm reused `venue-intent-banner-kind`'s frozen clause — worded
for a SURVIVING pre-selection — in a state where nothing survived.

**The fixes (state/logic, no CSS hiding):**
1. The retract tail now rides `updateCounter()` (it chains
   updateSelectionSummary/Progress/Stats) — the ghost card, the "N of M"
   counter and the submit/clear button states drop with the store entry.
2. The manual banner's attribution clause splits BY STATE: the `in-the-way`
   arrival (a REAL selection exists) keeps the frozen wording byte-identical;
   every other arm ('held' / 'too-soon' / 'span' / 'type' — nothing selected)
   renders the no-claim context line
   `AMSE2003 (L) — its sessions fit B002; pick another free slot for it.`
   — the subject/session context preserved, no false "pre-selected" claim.

**Receipts:** the demo repro URL (banner no-claim + ZERO cards + "0 of 4
slots" + the submit disabled), the family 10/10 (C2b + B002-ghost rows
flipped to the no-claim split + the strip gate; the B002 row's week index
bumped W6→W10 after the demo calendar drifted its slot into the
3-working-day window — occupancy is recurring, the held receipt moves with
it), pint + phpstan 0 + the suite 277/277. The `in-the-way` keep-frozen arm
remains unreached (the receipt is data-blocked — every subject
slot's first half-hour collides with an existing B-Block class; stated as a
known limitation, gated by the single-setter equivalence + the no-claim rows).

## 2026-10-30 (lane `submission-conflict-modal-refresh`) — the Submission Conflict modal speaks the honest concurrent-booking story

The user's UI/UX spec: two staff members' submissions race the same slot —
the first wins, the second reports the conflict. Expected behaviour, but the
modal was vague/misstyled — the user's spec rebuilt it (display-only; the
server's conflictText() + every validation byte-identical):

1. The confirm button is now **Refresh Page** — the action = `location.reload()`
   ONLY (the URL — session/week/from/code/cohort/venue/date/time + any notif
   params — rides along; no auto-resubmit; the Close button stays secondary).
2. Type B (the reason carries `runs into an existing booking` — both the
   occupied and the span_overlap variants) renders the MULTILINE layout: the
   label line (venue · abbr+date · time range) → "The block overlaps with an
   **EXISTING OCCUPIED BOOKING** at {the FIRST at-range in the reason,
   humanised to 12h}" — the holder-range paren NOT surfaced (the review
   pin); the no-range fallback renders the raw reason as one line.
3. Both types carry the **NOTE** (Another staff member may have booked this
   slot before your submission) + the green **REFRESH / PICK** footer.
4. The keyword palette (theme tokens only): red `.warn-keyword`
   (CONFLICT/BOOKED/EXISTING OCCUPIED BOOKING), green `.go-keyword`
   (REFRESH/PICK — new, `--color-success`), blue `.ge-keyword` (NOTE — new,
   `--color-primary`). `.info-keyword` untouched (15+ filter-description
   consumers must not change color).
5. The error face: the additive `#confirmModal .modal.error-modal` scope —
   red title, red header hairline, red-tinted rows container, and the
   **filled-red Refresh Page** CTA (the shared ghost-danger style was too
   weak for the ONE claimed action). The class re-derives per call site +
   resets on close (the btn-danger pattern).

**Receipts:** the :8000 live render (the exact production markup + opts via
the shell DOM — no submission, no DB): the error face on, the title red, the
keyword colors (green rgb(46,125,90) / blue rgb(0,77,152) / red
rgb(198,40,40)), the filled Refresh Page, and the class reset on close.
The first probe's blue button was the probe's own class-fault (btn-danger
added without removing btn-primary — the real shell toggles both); the
faithful re-probe + the screenshot receipt the final look. Family rows 13/13
(include the shell's confirm-guards + the modal rows), the full suite
277/277, pint + phpstan 0. TC70 never runs; NO push; no DB writes.

## 2026-10-30 (amendment, `submission-conflict-refresh`) — the Refresh Page reload no longer pops the browser leave-confirmation

After the concurrent-booking conflict, the failed submission keeps the
selection — the unsaved-changes guard then popped the browser's native
"confirm that you want to leave" dialog on the Refresh Page reload. The
Refresh Page callback now sets the SAME `allowUnload` bypass the
Unsaved-Changes confirm paths already use — scoped to THIS callback only;
the guard re-arms on the fresh page, so every other leave path (browser
back/forward, a manual reload with a selection, close) keeps its
protection, verbatim. Verified on the :8030 testing-DB receipt (the
stale-grid second submission → the conflict modal → the Refresh Page click →
zero dialog events + the context preserved; the control's manual reload
still fires the dialog) and the user's own manual test.

## 2026-11-01 (lane `conflict-subject-switch-autoselect`, SDD-waived by the user) — changing the Conflicted Subjects auto-selects the matching conflict slot again

The user's bug report: opening a conflict schedule pre-selects the matching
`.slot-dd-item.selected` row, but after changing the **Conflicted Subjects**
selection the corresponding conflict slot lost the selection (trigger renamed
the row's facts, the picker rendered nothing selected, the store stayed
unbound).

### Root cause (confirmed)
`renderSlotPicker()`'s tail calls `applyDefaultSlotSelection(slots)` whose
BRANCH-1 early-returns while the arrival handoff params
(`urlParams.code && day && start && originalVenue`) sit in the URL — that
guard was written for the BOOT, where `applyUrlParams`'s own branch performs
the one pick afterwards. A POST-boot subject switch re-runs the picker but has
NO later pick, so nothing selected — while `applySubjectChange`'s auto-pin
(occurrence-week-pin-truthfulness, T18) only wrote the strip trigger + the
pin. The pre-existing comment even recorded it: "the auto-pin pick NEVER
reaches commitSlotSelection (applyDefaultSlotSelection's branch-1
pinned-slot early-return skips it)".

### The fix (one writer, existing machinery)
`applySubjectChange`'s POST-boot tail (where the auto-pin already lived) now
finds the picker row that MATCHES the pin by solver identity
(sessionId + week + day + start + venue — all runtime, never hardcoded) and
commits it through `selectSlot(..., { auto: true })`: the `selected` class,
`selectedOriginalSlot`, `lastSlotIndex`, the trigger + tooltip, the
original-venue sync and the D1 pin all stay ONE code path. No picker row →
the old `syncVenueFamily` fallback. The confirm guard cannot fire: a user
subject switch either early-outs (empty store) or discards first
(confirmChangeWithSelection → discardAllSelections THEN apply); the
same-slot identity guard (SDD-waived 2026-11-01) keeps identical re-picks
modal-free.

### Receipt (read-only over the demo; the fixture lives on :8030)
`tests/arrangement-conflict-autoselect.spec.ts` (:8030, `CRS_MODE=testing`
+ `CRS_ALLOW_SQL=1`; the demo DB :8000 is NEVER touched — it holds ZERO
conflicts since the user's cleanout). Fixture = TWO `class_exceptions` rows
(cs 67 W6 medical, cs 23 W9 annual), inserted + swept id-keyed by the spec
itself (run-idempotent: between-runs DB state 0 rows; run 2 without reseed
= 4/4 again). The OTHER conflicts are SEED-ORGANIC (W8 Mon Deepavali,
W14 Thu/Fri Christmas) — the prompt's AMSE1003 W8 Mon 9–11 B111 scenario is
one of them, exercised dynamically.
4/4 green: (1) the arrival still pre-selects AMSE1003's W8 Mon B111 row;
(2) switching to AMSE2003 auto-selects its W6 Thu 9–11 B100 row (`.selected`
×1, trigger "Week 6 · …", `pinnedOccurrence` = {67,6}, the venue family
synced to B100, NO 'Change Time Slot?' modal — the only modal in the flow is
the pre-existing 'Change Subject?' clear-guard, receipted and accepted);
(3) switching to BMSE3153 picks its own W9 row (no unrelated slot); (4)
switching back re-picks AMSE1003's W8 row (pin {99,8}).

### Gates
pint passed; PHPStan errors 0 (1G flag); full PHPUnit suite pass reported in
the same-evening run (≈280 incl. the notifications filter lane's test).
`node --check` untouched (no JS file changed — the logic lives in the
arrangement blade).

### Deviation notes (honest)
- The hidden picker panel keeps the previous subject's rows when the new
  subject has zero conflicts (`renderSlotPicker([])` returns before
  clearing) — PRE-EXISTING quirk, unrevisited here (the panel is display:none
  so nothing surfaces); the receipt counts visible rows only.
- The POST-boot auto-commit does not rewrite the URL (commitSlotSelection's
  identity-change branch holds — `currentSessionId` was already re-keyed by
  the auto-pin) — same doctrine as the pinned-session arrival; refresh/back
  truth rides `pinnedOccurrence` as before.

## 2026-11-01 (Item 1, SDD-waived by the user) — the slot picker's hidden panel dies with the picker

Follow-up on the conflict-subject-switch-autoselect lane. The user picked the
follow-up: the hidden-stale-panel quirk (kept SEPARATE from the reentry prompt
lane). While the quirk was real, the investigation also showed its narrower
live shape: `buildSubjectDropdown()` only OFFERS conflict-bearing subjects
(free ones are not selectable), so the zero-slot branch of `renderSlotPicker`
is reachable mid-session via re-selecting **"Select a subject"** (the `''`
option) after having had rows.

### Root cause
`renderSlotPicker([])`'s early-return hid `#slotPicker` but SKIPPED
`#slotPanel`'s clear — the previous subject's rows, INCLUDING their
`.selected` class, survived as dead hidden DOM after the exact sequence
(rows present → re-select "Select a subject").

### The fix (smallest)
The empty branch now also runs `panel.innerHTML = ''` before returning —
both JS-state keys stay caller-owned as before (`selectedOriginalSlot` is
already null at both call sites); trigger semantics untouched (the strip's
anchor law keeps writing the trigger — a staleness of the *label* on an
empty subject is pre-existing behaviour, NOT Item 1's scope).

### Receipt
`tests/arrangement-conflict-autoselect.spec.ts` gains the quirk test (5/5,
with the main receipt — two runs, between-run fixture state 0; read-only over
the demo DB, fixtures on :8030): boot arrival → one selected row → re-select
"Select a subject" → (the clear-guard pops because the arrival block is
armed → accepted; pre-existing law) → picker hidden AND `.slot-dd-item` /
`.selected` counts **0 document-wide** (hidden rows included). Gates: pint
passed, PHPStan 0 errors (1G), full PHPUnit suite green-suite run recorded in
the same evening.

## 2026-11-02 (lane `arr-span-follow-subject-switch`, SDD-waived by the user) — the block width follows the picked occurrence after a subject switch

BUG (the user's report): on `/replacement-arrangement?session=99&week=8` the
2 h lecture arrival is correct, but switching the subject to **BMSE2163
(1 h practical, Week 14 Thu 12:00–1:00)** left the hover preview of
"Select these slots" painting **four cells (2 hours)** — and the payload
would have booked 2 h for a 1 h class.

### Root cause (why the prior fix returned)
The Oct-24 fix (commitSlotSelection: the block width follows the picked
slot's duration; `MAX_SELECTION` flexes to the committed span) is intact, but
its F-8 width guard excludes BLOCK-SPAN resizes for `urlSpanLocked && opts.auto`.
The guard was written when `opts.auto` meant ONLY the boot URL-default pick.
The conflict-subject-switch-autoselect fix (2026-11-01) then began routing the
POST-boot subject-switch pick through `selectSlot(..., { auto: true })` too —
under a `?session=` arrival `urlSpanLocked` is TRUE, so every post-boot
switch to a shorter occurrence kept the arrival's span (4) instead of the
picked occurrence's own (2). The trigger label and the picker row were honest
("12:00 PM - 1:00 PM"); the GRID block was stale.

### The fix (root-cause, minimal)
`applySubjectChange`'s post-boot tail now commits its auto pick with
`opts.subjectSwitch: true`, and `commitSlotSelection`'s F-8 width lock skips
NOTHING for that class:
`!(urlSpanLocked && opts.auto && !opts.subjectSwitch)`.
The boot classes (URL default pick, recent/first-option fallbacks) keep
`{ auto: true }` and the original F-8 authority untouched; the manual path is
untouched.

### Receipt
`tests/arrangement-conflict-autoselect.spec.ts` gains the span test (6/6 with
the main receipt + the Item-1 quirk, TWO runs, between-run fixture state 0,
read-only over the demo DB; fixtures on :8030): the arrival paints the hover
preview 4 cells; the switch to BMSE2163 now paints **2** and its row reads
"12:00 PM"; the switch back to AMSE1003 paints **4** again. The witness is
the DOM-painted preview's width math (span state is closure-private —
BLOCK_SPAN/previewRange deliberately not exported; no app debug hooks added).
Gates: pint passed, PHPStan 0 errors (1G), full PHPUnit suite 280/280.

## 2026-11-02 (lane `arrangement-entry-guard`, normal fix lane — no SDD needed) — the page refuses entry for an occurrence that already has an active request

The user's rule, verbatim: the system must PREVENT entry — the occurrence's slot
is checked against the Proposed Classes. **ONLY unproposed + self/own classes.**
"Self/own" was already enforced (a foreign/fabricated `?session=` resolves to
null); the **"unproposed" half was the hole**. Reported flow: arrange 5770's
own occurrence → submit (Pending) → browser **Back** → the arrangement page came
back with the Conflict Schedule panel as if no request existed (also F5 /
re-paste). Display+guard only: no DB schema change, no engine change, no change
to which classes appear in the conflicted list.

### Root cause
`pinnedSessionPayload()` checked ONLY ownership (`lecturer_id = auth()->id()`).
The D1 full-block reservation already defines "already being handled" (a
`ReplacementRequest` with `status IN ('pending','approved')`, keyed by
`class_session_id.':'.week_number`) and filters those occurrences out of the
conflicted GRID — but the **pinned panel bypassed it**. Second layer: a bfcache
restore replays the frozen DOM, so even a server-side guard alone would not
cover the Back button.

### The guard (two layers, ONE status definition)
- **Layer A — server, `mount()`**: the page redirects out before rendering for
  any fresh entry (typed URL / link / deep-link / F5), landing on the `from`
  source (`FROM_LANDING_ROUTES`, a mirror of the client's `BackNavigator`
  routes) or the replacement home, carrying `?blocked=request-pending|approved`.
- **Layer B — bfcache, `pageshow` (`e.persisted`)**: the client calls the new
  `#[Renderless] revalidateEntry(...)` with the **live pin first, the URL pair
  second** (the URL-vs-pin doctrine of lane `conflict-subject-switch-autoselect`:
  a post-boot subject switch moves `window.pinnedOccurrence` while the URL keeps
  the arrival pair — a URL-only key would re-open this bug). The action RETURNS
  the landing URL and the CLIENT navigates with `window.location.href`: a
  bfcache restore is exactly the state where Livewire's JS may still be
  resuming, and a plain location assignment cannot be swallowed by a suspended
  effect queue. Readiness is retried briefly (bfcache resumes Livewire
  asynchronously); a non-blocked restore is a silent no-op, so the bfcache
  comfort survives for normal back/forward.
- **The ONE "active" definition** is now the class constant
  `ACTIVE_REQUEST_STATUSES = ['pending', 'approved']`, shared by the D1 grid
  filter and the guard so the two can never drift. Rejected/withdrawn/cancelled
  requests do NOT block — the **withdrawal loop** works (a cancelled request
  makes the occurrence unproposed again and the same URL loads normally).
- **Arrival toast** (house cross-page mechanic, the `restored=1` family):
  `ui-common.js` reads `?blocked=` and shows the reason with a **My Request
  History** link — no dead end. Wording: pending → "This class already has a
  pending replacement request — track or withdraw it in My Request History.";
  approved → "…already has an approved replacement — view it in My Request
  History."

### Answered open question (week-span)
`replacement_requests.week_number` is ALWAYS the REPLACED occurrence's week —
`SubmitReplacementRequest` writes the pinned `$weekNumber`, never the make-up
slot's week (the pre-existing receipt
`test_submit_targets_the_pinned_occurrence_week_not_the_slot_week` asserts
request week 8 against a week-4 slot). The make-up slots' weeks live only in
`time_slots` / `replacement_request_slots`. **No slot-week matching is
needed** — the D1 key is exact.

### Defence in depth noted (not changed)
my-timetable may still offer an "Arrange" link for a handled occurrence; the
guard catches it at entry. No card/button change was made (non-goal).

### Receipts
- PHPUnit `tests/Feature/ReplacementArrangementTest.php` +7 (20/20 in-file):
  pending blocks (with `from` landing), approved blocks (default landing),
  rejected does NOT block (pin still boots), a foreign occurrence is still
  nulled (ownership no-regression), layer B pin-first, layer B URL fallback,
  layer B silent no-op. Full suite **287/287**.
- Playwright `tests/arrangement-entry-guard.spec.ts` (NEW, :8030, 9/9 × 4 runs,
  fixture-idempotent — 0 requests / 0 pending slots after each run): layer A
  pending + toast + link, layer A approved, layer B synthetic `pageshow
  persisted=true` revalidation, layer B pin-first (URL pair free), withdrawal
  loop (rejected → page loads), and the user's **end-to-end repro** (arrange →
  submit through the confirm modal → Back → redirected with the reason).
  Honest environment note: headless Chromium serves that Back as a FRESH load
  here (measured `pageshow.persisted === false`), so the e2e test proves the
  user-visible end state via layer A; layer B is proven by the synthetic
  persisted-pageshow tests, which exercise the real client → server → navigate
  path.
- Read-only demo smoke (:8000, no request exists): the page still renders
  normally — no false-positive blocking.
- Gates: pint passed · PHPStan 0 errors (1G) · `node --check` on ui-common.js ·
  full PHPUnit 287/287.

### 2026-11-02 addendum — the blocked-entry toast layout (user follow-up, CSS-only)

The entry-guard toast itself worked, but at the old 560px cap the long message
painted UNDER the actions — `.toast-message` and `.toast-link` overlapped.
Three theme.css changes, no content/JS/logic change:

1. `.toast-bar` max-width **560 → 728px (+30%, the user's requested amount)**.
2. `.toast-message` gains `overflow: hidden; text-overflow: ellipsis` — with the
   column's `min-width: 0` the nowrap message can never again spill under the
   link/close at ANY width (the overlap class-killer, not a one-off patch).
3. `@media (max-width: 640px)`: the bar spans the viewport with 16px gutters
   (`left/right: 16px; max-width: none`) and the message WRAPS — full reason
   readable, no horizontal overflow on small screens.

Measured (Playwright, localhost:8030, one login, viewport-switched):
desktop 1280 / laptop 1024 / mobile 375 — zero bounding-box overlaps
(message↔link, message↔close, link↔close), 24px message→link gap, 8px
link→close gap, link visible + clickable, `scrollWidth <= innerWidth` (no
horizontal overflow) everywhere; bar = 728px on desktop, 343px on mobile.
At desktop the sentence's tail ellipsizes gracefully (the pending/approved
reason + the link are always fully visible); on mobile the full text wraps.
Both variants (pending + approved) checked.

### 2026-11-02 + i — the blocked-entry toast width, another +10% (user follow-up, CSS-only)

The layout fix de-overlapped the toast, but the user judged it still cramped:
`.toast-bar` max-width **728 → 800px (+10%; 728 × 1.10 = 800.8, rounded clean)**.
One declaration — text, link, spacing, close button, the ellipsis class-killer
and the ≤640px mobile block all untouched; no JS/logic change
(this check ran against the real `?blocked=request-approved` arrival, not 8030).

Measured (read-only node/playwright, :8000, staff 5770 re-login once — the
saved `.auth` cookie had expired): desktop 1280 → bar 749px (the bar is
shrink-to-fit, so the new headroom means the approved sentence now renders
UNCLIPPED — zero ellipsis — instead of tail-ellipsized at 728), `msgClipped
false`, zero overlaps (message↔link, message↔close), link "My Request History"
visible, no horizontal overflow; mobile 375 → bar 343px (16px gutters, the
message wraps as before) — responsive behaviour preserved byte-for-byte.
Screenshots: /tmp/opencode/toast-desktop.png + toast-mobile.png.

### 2026-11-02 — FR 2.17 added: the 3-working-day rule is now a documented requirement

The lead-time rule shipped on 2026-10-05 (commit `1881f67`) and has been on the
page ever since, but it appeared in **no** requirement document:
`../final/FR&NFR.md` listed 48 FRs with no advance-booking rule (0 hits for
"working day", "advance notice", "lead time"), and the FYP1 report `.docx`
(169,559 chars scanned) had 0 hits for "working day(s)", "lead time",
"booking window" or "too soon".

Closed by adding **FR 2.17** — appended after 2.16, deliberately *not* inserted
as 2.9, so that FR 3.1's "except FR 2.11 and FR 2.12" and every existing FR
number (cited by tests, CodingMAIN and changelogs) stay valid:

> Lecturers shall only be able to propose a replacement slot on a date at least
> three working days (Monday–Friday, excluding public holidays) after the
> current date; the third working day itself shall remain selectable.

The wording matches the code exactly: `leadTimeCutoff()` returns the 3rd
working day and `isSlotTooSoon()` blocks `slot < cutoff`, so the boundary day
itself stays selectable.

**Synced:** `FR&NFR.md` (Table 3.5 lead-in 48 → 49 + the new row) and
`CodingMAIN.md` §7 (sync line, §7.1 traceability row `2.1–2.17`, §7.2 verbatim
row). The FYP1 report `.docx` Table 3.5 is **not** updated yet (user decision —
FYP1 is already submitted; edit only on request).

**Known gap recorded here so it is not forgotten:** the rule is
**client-side only**. `StoreReplacementRequest::rules()` validates
`class_session_id`, `week_number`, `replacement_time_slot_id` and `remarks` —
no date rule — and `SubmitReplacementRequest` never compares the proposed slot
date to today (its only date use is `submitted_at => now()`). A payload
crafted outside the UI could therefore propose a slot inside the window. FR
2.17 is deliberately worded as a *lecturer / UI* rule for that reason; closing
it in the backend would earn a system-level FR (4.17) and needs its own change
plus tests.

### 2026-11-02 — the lead-time banner now states the rule and names the blocked days

The old copy said *why nothing was clickable* nowhere:

> Some slots this week are too soon — bookable from Thursday, 05 Nov 2026 onward.

New copy states the requirement and names the blocked span. The `blocked.length
>= 5` test is now a **qualifier switch**, not a different message:

| State | Copy |
|---|---|
| < 5 blocked | Some slots this week are too soon — **Monday to Wednesday**. A minimum of **3 working days’** advance notice is required. Bookable from **Thursday, 05 Nov 2026** onward. |
| ≥ 5 blocked (not all) | Most of this week is too soon — **Monday to Saturday**. … same body … |
| all 7 blocked | The whole week is too soon. … same body … |
| fully-past week | unchanged: `This week has already passed — bookable from … onward.` |

Two `<strong>` per banner (the rule + the date), both green through the
existing `.lead-time-note strong` declaration — **no CSS change**. The span is
the first→last blocked day of the Mon→Sun week (`days[(idx + 1) % 7]`; the
array is `getDay()`-indexed, hence the shift). A mid-week holiday inside the
span is swallowed by it, which is honest — that day is not bookable either.
`leadTimeCutoff()` / `isSlotTooSoon()` / every booking rule untouched: copy only.

Measured (Playwright, :8000, staff 5770, real DB dates, Week 7 = 02–08 Nov 2026,
page's own `buildTimetable` render — not a hand-called function):
desktop 1280 → 1 line, banner 1232×34; mobile 360 → 4 lines, 336×82;
`<strong>` count = 2, bold = `["3 working days’", "Thursday, 05 Nov 2026"]`;
`scrollWidth == innerWidth` at both widths; 0 console errors. The page lands on
Week 8 (no blocked days → banner correctly hidden); Week 7 shows the copy.
Screenshots: `/tmp/opencode/leadtime-1280.png`, `/tmp/opencode/leadtime-360.png`.

Node harness (no browser) covered the branches the current date cannot reach:
today = Wed 04 Nov → `The whole week is too soon … Bookable from Monday, 09 Nov
2026`; today = Sat 07 Nov → `… Bookable from Wednesday, 11 Nov 2026`; a past
week → the unchanged sentence.

Two honest notes:

1. **"Most of this week" cannot fire on today's data shape.** With a Mon→Sun
   week and a cutoff that is always a working day, the blocked count is only
   0–4 (cutoff Mon–Fri) or 7 (cutoff next Monday) — never 5 or 6. The branch is
   kept as a defensive label, but the midweek banner you actually see is
   "The whole week is too soon".
2. **"This week has already passed" is unreachable live** (unchanged by this
   work): the arrangement page's `WeekNavigator` filter (`weekHasBookableSlot`)
   skips past weeks in both the arrows and the dropdown, so that sentence now
   survives only for the legacy design templates.

## 2026-11-06 — FR 2.17 is now true on the server too

The grid has always refused a too-soon cell (`leadTimeCutoff()` in
`ui-common.js` → `cell-too-soon` → *"Slots must be at least 3 working days from
today."*), but that was the **browser's** word. A direct submit (not through the
grid) could still create a Pending request for a slot a few hours away — and
such a request could never be decided in time.

- **`App\Actions\SubmitReplacementRequest`** now refuses it: the slot's DATE must
  be at least the **3rd working day** after today (weekends + the semester's
  `holidays` rows skipped; the 3rd working day itself stays selectable; today
  never). New failure reason **`slot_too_soon`**, mapped to the grid's own
  sentence — the rule reads one way on the screen and in the database.
- The calendar is `App\Support\WorkingHours::noticeCutoff()` / `isBookableOnDate()`
  — the same class the auto-reject sweep uses, so the grid's "Bookable from …"
  date, this gate and the pending-deadline tooltip cannot drift apart.
- Measured on the demo DB (read-only, Playwright): the page says *"Bookable from
  Thursday, 12 Nov 2026 onward"* (Fri 6 Nov; Mon 9 Nov is Deepavali) and the
  server's cutoff is **2026-11-12** — the same date. All 98 semester days
  cross-checked JS-verdict vs server-verdict: **0 mismatches**.
- Tests: new `tests/Feature/LeadTimeGateTest` (6 cases: cutoff arithmetic, inside
  refused with no row/reservation/audit, today refused, the boundary books, a
  holiday pushes the cutoff, the weekend is skipped from a Friday clock).
- Fixture consequence (documented, not hidden): five fixtures used to submit to
  weeks that are now inside/behind the window. `tests/TestCase::bookablePairs()`
  is the shared helper; the scanning suites (`ReplacementFlowTest`,
  `OccConcurrencyTest`) now scan bookable pairs only, `SpanReservationTest`'s own
  fixture semester starts two weeks back (week 5 ≈ now + 2 weeks), and the two
  fixed-calendar suites (`ReplacementArrangementTest`, `OccurrencePinTest`) pin
  `Carbon::setTestNow('2026-09-14')` — the pipeline is date-free, the rule is not.

### Same day, the sibling hole: D2's holiday rule was page-only too

`ReplacementArrangement::submitBlocks()` has blocked a makeup that LANDS on a
public holiday since the 2026-10-11 D2 decision, but the ACTION
(`SubmitReplacementRequest`) never checked. Now it does: a target week/day that
carries a `holidays` row fails with the existing **`holiday`** reason and the
page's own sentence — *"That day is a public holiday — replacement classes
cannot be booked on it."*

- Sunday needs no arm: the grid has no Sunday rows at all (`day_of_week` 0–5), so
  a Sunday slot cannot even be referenced.
- Replacing the holiday-HIT occurrence is still allowed — the rule blocks the
  landing day, never the reason for the request (own test).
- Note on precedence: the notice gate runs first, so a holiday that sits inside
  the 3-working-day window still answers `slot_too_soon`; the holiday gate is what
  fires for any later date.

Receipts: `SubmitGatesTest` **10/10** (the file renamed from `LeadTimeGateTest`:
6 notice cases + 4 holiday cases — refused with no row/reservation/audit, same
week's other days still book, another week's holiday does not block, the
holiday-hit occurrence still books) · full PHPUnit **386 / 2031** · pint clean ·
PHPStan 0.

### 2026-11-12 — venue picker width, week nav width, mobile venue sheet

- `.venue-dd-panel` is fluid: it keeps four 150px columns when there is room and
  shrinks them together under the `calc(100vw - 24px)` cap. A `ResizeObserver`
  re-clamps the panel when hover reveals extra columns (the old one-shot fit ran
  before the panel grew, which is why narrow desktop/DevTools clipped it).
- Week navigation now fills the card: the arrows sit at the edges and the week
  select takes the remaining width.
- At `<=768px` the four-column dropdown is replaced by one searchable venue
  sheet (`#arrangementMobileVenue`). Selection still goes through
  `VenueDropdown.select()`, so venue guards, chips and the selected state are
  unchanged. Desktop keeps the dropdown.
- Receipts: `tests/venue-dropdown-responsive.spec.ts` 3/3 (wide week nav, 820px
  four-column fit, 390px mobile sheet open/search/select/reopen).

### 2026-11-13 — Selection Summary always present + collapse arrow

The Selection Summary card is now **always on the page**, even before any slot
is picked — in that state it shows its existing empty state
("No time slots selected."). Previously `has-summary` hid the whole card. The
class still drives Submit/Tip enablement, but no longer visibility or layout.

The header also gained a chevron button. It is **expanded by default**; the
arrow only folds the body (cards / totals / Tip / Submit) away, never the
header, and the selection state itself is untouched. `aria-expanded` and the
button's label/tooltip flip with the state.

Receipts: `tests/selection-summary-collapse.spec.ts` 1/1;
`tests/top-zone-round2.spec.ts` 14/14 (including the new empty-state and
row-2-with-no-selection cases).

The arrow now uses the shared `.ra-card-toggle` / `.ra-card-chevron` family —
identical markup, chrome and rotation to the Conflict Schedule and Class
Details toggles, so all three fold the same way at every breakpoint.
