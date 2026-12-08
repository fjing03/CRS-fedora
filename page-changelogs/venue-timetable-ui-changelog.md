## 2026-12-08 — Include approved replacements in same-day cancellation

The **Cancel Class?** modal lets you select your other approved replacements on the shown date from either a normal class or a replacement block, including classes in other venues. The **Replacement** badge sits below the cohort label. Pending requests remain separate withdrawals.

## 2026-11-26 — Hide the course exceptions table and introduction

In **How to use this page → Venue rules**, the **Course exceptions** heading, introductory sentence and table are commented out. The empty-state messages and booking rules are unchanged.

## 2026-11-26 — Show class ownership with fill on paper

On the Venue Timetable printout, a darker fill marks your classes and a lighter fill marks other lecturers’ classes. All class blocks use the same 1px border. The ownership hint stays on the whole-semester sheet.

## 2026-11-26 — Show session types on paper

The printout shows the session type with the course code in the left corner, for example `AMCS6767(T)`. The course label takes priority over the surname when the corner row is tight. Week and semester print options are unchanged.

## 2026-11-26 — Port the viva session picker and venue guide wording

**Select a Session** uses the 12-hour clock in the options, selected value and tooltip. The options and selected value also show the actual class duration, e.g. `9:00 AM ~ 11:00 AM (2 hrs)`. The **Venue rules** tab uses **Course exceptions** and **Course**. Slot fit, booking and venue rules are unchanged.

## 2026-11-26 — holiday backgrounds stay out of occupied slots

On desktop, holiday classes no longer sit on top of a second red tint. On phones and tablets, PH markers appear only in empty half-hours, not through class cards. Holiday class styling, Sunday markers and booking rules are unchanged.

## 2026-11-26 — stronger fills identify your classes

Your classes use a stronger shade of the same status colour on desktop and responsive grids. Other lecturers’ classes keep the softer fill, and both use the same thin border. The on-screen legend shows the two fills. Booking and print are unchanged.

## 2026-11-19 — make the colour key easier to find and read

The phone and tablet button now says **Legend & summary**. The legend explains whether to tap or hover over an item, with clearer contrast in both themes. Longer explanations wrap to fit narrow screens. The desktop legend remains inline, and the print key is unchanged.

## 2026-11-19 — room information opens on tap or click

The info icon beside capacity opens the selected room’s note. Tap or click again to close it. The icon has a 48px minimum target on touch, and rooms without a note don’t show an info icon.

## 2026-11-19 — Earliest bookable keeps the room in view

Phone and tablet keep the room code and Week summary next to the sticky date controls. Earliest bookable still jumps to the same slot, scrolling only if necessary to bring it below those controls. The desktop grid and booking rules are unchanged.

## 2026-11-19 — Select a Session fits on phones

Subject and Session labels stack on narrow phones. The full session date and time can wrap, keeping the chevron and dropdown choices inside the dialog. Wider views keep their two-column form. Booking behavior is unchanged.

## 2026-11-19 — Summary Card numbers are clearer in both themes

Status numbers use more readable foregrounds from the existing colour families. Card fills, borders, labels and counts are unchanged.

## 2026-11-19 — Summary Cards name what they count

The Summary Cards now say “Counts for the displayed week.” On touch they say to tap a card; mouse users see hover or click. The **Bookable Slots** card explains why free slots that are too soon to book, Sundays and public holidays do not count. The Available legend and slot counts are unchanged.

## 2026-11-19 — Week summary works on touch

Removed the unused header Summary icon. **Week summary** is the only opener; tapping a card turns it over, and its info button opens the explanation above the sheet. Closing the explanation leaves the sheet open. Desktop cards, counts and print stay unchanged. Verified at 390px with Chromium touch emulation in both themes.

## 2026-11-18 — read the selected room’s rules in the guide

**How to use this page → Venue rules** lists the selected room’s default session types, any programme restriction, and module exceptions by session type. Programme Leaders see the full exception list; other lecturers see matching module and session types they teach this semester. The tab is available on phones and does not check time availability or change any booking rules.

## 2026-11-18 — guide Shortcuts tab

On desktop, **Shortcuts** lists the week keys and how to show actions for a focused Available slot without making a booking.

## 2026-11-18 — two-tab Venue Timetable guide

**Getting started** follows the room-first path from **Venue** and **Earliest bookable** to **Select a Session** and Replacement Arrangement. **Full reference** explains slot states, room fit and printing. Opening the guide does not affect the selected week or the booking flow.

## 2026-11-18 — a cancelled class reads `✕ Cancelled`, not `(Cancelled)`

User, 2026-11-18, with a screenshot of My Timetable: *"make all timetable pages 'Cancelled'"*,
following the shape My Timetable already had. Cohort and Venue were the two surfaces still
printing the plain `(Cancelled)` note in the block; they now print the same
`<span class="ev-note tt-block-status">` + drawn glyph + `Cancelled` word as the staff and
student timetables.

- The word comes from ONE place — `timetableStatusWord(e, { isHoliday, note })` in
  `public/js/ui-common.js`, exported as `window.timetableStatusWord`. The shared builder
  (`makeEventBlock()`) and this page's own hand-rolled block (`cellRender` in
  `venue-timetable.blade.php`) both call it, so the room screen cannot drift from the grid
  engine. `buildReplacementNote()` still owns the note.
- The three shipped stand-down rules are carried over unchanged: only a cancelled or
  conflicted event has a word; a public-holiday block prints none (the day is the label); and
  a cancelled block whose note already says `(Proposed ⏳)` stands down.
- The word REPLACES a note that duplicates it (one status, one line), and leaves
  `(Pending since …)`, `(Proposed ⏳)` and `(Replaced for …)` alone.
- No layout, colour, cell, free/too-soon/no-fit, tooltip, legend or booking change. The block
  keeps its own colour (`.ev-note` inherits `color`; `.tt-block-status` carries no skin), and
  the `.tt-responsive` root already supplies the word's size rules on this page.

Receipt: `tests/timetable-callers-pin.spec.ts` T15a — the synthetic capture was re-taken on
2026-11-18 (the old one pinned "a caller without the `responsive` flag never prints the word",
a promise this change retires on purpose): body 17 334 → 17 950 bytes, 2 status words, 0
remaining `(Cancelled)`. `tests/venue-status-parity.spec.ts` was moved onto the new wording
(`… 2:00 PM Cancelled`, no brackets; the SVG adds no text), and its "is the fixture still
cancelled?" guards now look for the word. The two LIVE pins in the callers-pin file are red for
an unrelated reason — the committed a11y work `1d7017b` added an `sr-only` holiday label to the
day header; stripping that one span makes both captures byte-identical again, so nothing here
moved them.

## 2026-11-18 — the phone detail footer is one row again

At ≤520 the details pop-up footer used to stack a full-width Close bar above a lone
centred pill — three blocks rather than a footer. The wrappers now dissolve and the
footer is a single row: Close (or Cancel/Reject) sits at the left, the action at the
right, and a primary that cannot share the row takes a full-width line underneath.
Every footer target is at least 44px tall, 48 on touch — the 40px Cancel Class?
exception is gone. Above 520 nothing changes: same one row, same compact 34px buttons,
same order and focus order.

## 2026-11-18 — summary cards stop printing zero pending suffixes

A zero pending part now renders as the confirmed number alone: `10`, not `10+0`.
Positive tails, including fractional hours such as `+0.5`, retain their existing
markup and formatting. This applies to the desktop cards and those same nodes in
the phone Week summary sheet. Counts, formulas, colours and sheet relocation are
unchanged; no tooltip/toast positioning changes.

Implementation: shared `computeSummary()` and Venue's separate server-totals
writer each append `.sum-pending` only for a positive pending component.
Receipt: four focused read-only browser cases went red then green; combined
responsive/focused run **70 passed** (including three auth setups).
All four timetable consumers checked at 1440/390 touch in both themes (16 captures,
zero zero-valued tails). Synthetic positive/transition tests use browser-only
values, never database fixtures. Writing lifecycle receipts' display expectations
were updated but were not executed on protected manual data.

## 2026-11-18 — readable dark tabs and a touch-sized quiet exit

Shared `theme.css` now uses `--color-on-primary-container` for active-tab text in
dark mode only; the blue underline and light-mode text stay unchanged. Quiet
detail-footer exits (`btn-outline:not(.is-primary)` and `btn-close-modal`) honour
48×48 under `any-pointer: coarse`, including wide touch windows. Each family's
existing width, footer order and outline skin stay put; mouse geometry is untouched.
Primary/destructive actions and their behaviour are not changed.
The Select-a-Session Cancel inherits the same quiet-exit height; Arrange is unchanged.\n
Compact SDD `modal-visual-rules`: one independent review, PASS. Browser measurements
cover 390 touch and 1440 touch/mouse in both themes; representative before/after
values and source-cascade checks are in its combined artifact. No Playwright suite
rerun for this CSS-only change; no database content writes.

## 2026-11-17 — the venue page goes responsive (cohort-venue-responsive-port, PHASE 2)

The approved compact lane's venue half: below 1280 the room week is the prototype's transposed
TIMELINE — one day below 768, two days 768–1023, three days 1024–1279 — and ≥1280 stays today's
full-week desktop grid on BOTH pointers (this page deliberately has no wide-touch band).
Everything narrower is the shared `TimetableResponsive` module (opt-in `bands.phoneMode:
'window'`, `emptyWeekPanel: false`), so the phone band renders the SAME `_buildWindow` grid as
the tablet bands — one day wide, no copied renderer, no page fork.

What changed on the page:

- **Toolbar bands** — the room row and the week/day controls are separate rows below 1280: the
  room row scrolls away, the week row and the seven-day strip stay pinned under the nav (the
  chrome's sticky block). At ≥1280 the wrapper reassembles the ONE desktop bar with
  `display: contents` — same five columns (venue · week · Today · Earliest · print pinned right),
  same card skin, unchanged pixels. **Print hides below 768 only** (the shared ≤1279 rule hides
  it for the personal pages; a page-scoped rule re-shows it at 768–1279). The semester chip
  speaks the short form (`202605 Semester`) on the phone and the dated range from 768 up.
- **Free cells live** — the responsive green cells are the SAME state machine as the desktop
  paint loop: `roomCellState` / `isServedTail` / `roomBeforeNextEvent` / `cellBlockedByLive` /
  `isSlotTooSoon` (extended with an optional week index; every existing caller unchanged). The
  Available card still counts from the desktop loop only, so cells and card cannot disagree.
  **18:30–19:00** stays a green cell but carries `aria-disabled="true"`, says **Not Enough
  Slots** (plural, the prototype's words) on hover AND focus, and blocks activation — no toast,
  no modal, no session picker. **19:00** is the non-interactive boundary row (exactly 22
  half-hour slots before it). The mid-day no-room law is untouched (green, cursor + hover words
  only); the retired red `.cell-no-fit` stays retired.
- **Booking handoff unchanged** — a free cell opens the live `availableTooltip` ("Arrange a
  replacement in …"), its Arrange opens the shipped **Select a Session** modal, and the
  arrangement handoff URL is unchanged. The prototype's mock preview and its session-sheet
  restyle are NOT ported (the approved proposal's explicit exception).
- **Class blocks** — the module's shared card builder renders the day's blocks with the page's
  own ownership/status ladder (two-axis colours, YOU/lecturer tips, the privacy-gated notes) and
  they open the existing Slot Details modal. Cancelled history keeps its card, and where it
  covers a genuinely free cell the shared base-lane reserves a side lane beside it (the page's
  free-cell hook receives `ctx.base` and paints its offer inside that lane with the desktop
  base-row's time label) — history and offer both visible, both reachable.
- **Earliest bookable is room-aware** — the shared `firstBookableDay()` is the LEAD-TIME cutoff
  only and can name a day whose room is fully held. The page now computes ONE genuinely-free
  slot lookup (`venueEarliestBookable()`, the same live closures, minimum 60-minute continuous
  span) and feeds it to the strip's green dot, the window header's **Bookings open** badge and
  the Earliest button, so dot, badge and jump can never disagree. The desktop "Bookings open"
  chip rides the same re-marked flag; the desktop pulse goes to the TARGET day's own rows (the
  lead-time helper could have pulsed a different, room-full day). No backend rule changes.
- **Whole-day pulses** — Earliest (green) and Today (blue) pulse the whole day column in the
  responsive bands, the shipped `.bookable-flash` classes over the theme keyframes; the
  jumped day becomes the window's first column and its first free slot takes focus/scroll.
- **Summary below 1280** — the legend + the five cards live in the Week summary sheet (the
  chrome's own relocation); ≥1280 they stay in page. The count row speaks the class count of
  the visible window (`cfg.countLine`), with the booking suggestion only where a green cell
  genuinely exists — never on a Sunday, holiday or too-soon window. The selected date / window
  range is NEVER repeated above the grid at ANY responsive width: the heading is hidden below
  1280 (contract-finish correction 2026-11-17 — it was phone-only at first, which let the
  tablet windows repeat the range; the strip and the grid headers name the days). The strip's
  chips name a data-tip ONLY where it is useful (contract finish 2026-11-17): Today, the
  room-aware Earliest bookable day, and a holiday's own name — joined when one chip is
  several; an ordinary day carries NO tooltip, and the accessible labels are unchanged
  (`cfg.dayTip`, shared opt-in).
- **Venue picker** — the searchable sheet now opens on a TOUCH-capable device at ANY width
  (`any-pointer: coarse` / `hover: none`), not only ≤768px, matching the prototype's
  capability law; a mouse keeps the anchored four-column cascade, and leaving touch mode
  closes the sheet. On a coarse pointer the trigger grows to the **48px** floor at every width
  (wide tablets included) while a mouse desktop keeps its 36px trigger, and the picker sheet's
  close / search / group headers / venue rows take the same floor (native `<option>` values
  stay exempt). Hover skins stop listening to the pointer on touch (`hover: none`
  neutralisers, page-scoped); resting states keep their colours.

Read-only evidence (staff 5425, `:8030`, manual testing DB, zero writes): bands at
320–1600 incl. the 767/768/1023/1024/1279/1280 boundaries, mouse AND touch contexts, zero
horizontal overflow everywhere; 22 slots + the 19:00 marker; the 18:30 tail green,
`aria-disabled`, labelled, activation blocked; free cell → tooltip → Select a Session →
cancel closes with the URL unchanged; class card → existing `#classModal`; week summary sheet
open/Escape with legend + 5 cards; the earliest dot, header badge and jump land on the same
day; touch picker opens the sheet at 390/1024/1366 with every control ≥48px and the mouse
cascade at 1440; trigger measured 271×48 / 340×48 / 192×48 touch vs 192×36 mouse. The desktop
suite and the paper builder are untouched (`buildPrintSheet` byte-identical); the pre-existing
dead `.cell-no-fit` CSS is untouched (kept only because older cached views reference it).
Honest gaps: the cancelled-history base-lane case has no fixture week in the current DB (the
mechanism is code-verified, not exercised live); Chromium touch emulation is not physical-
device evidence; no print PDF was captured here (the paper surfaces are untouched).

**Contract finish (2026-11-17, parent verification followup — same approved lane):**

- **Heading hide widened to every responsive width** — the `.tt-day-heading` (selected date /
  window range) is now hidden below **1280** on this page, not only on the phone band; the
  strip and the grid headers already name the days (prototype contract lines 20–28). Count +
  Summary row retained; pure CSS, page-scoped.
- **Strip chip tooltips are special-only** (`cfg.dayTip`, shared opt-in seam): Today, the
  room-aware Earliest bookable day and a holiday's own name — joined when one chip is
  several; an ordinary day carries NO data-tip and the accessible labels are unchanged.
- **Week bridge fixed at boot** — one line: after `weekNav.load()` recalls the saved week,
  `window.currentWeek = currentWeek` now runs BEFORE `buildTimetable()`, so the shared
  responsive renderer reads the SAME week the selector recalls (parent-confirmed V9 bug: a
  URL room switch recalled week 6 in the selector while the stale bridge made the renderer
  draw week 8's dates; V9 re-run passes 4.8s — selector 6 AND bridge 6). The selection
  callbacks already kept both in sync; only the bootstrap path missed the line.

## 2026-11-17 — the responsive event blocks get their colours back (user report)

The user's screenshots showed Venue's non-desktop **normal / pending / replacement** event
blocks colourless (grey) while the SAME events on the desktop grid were green / amber / blue
— Venue only; Cohort, My/Student and ≥1280 desktop were confirmed correct.

**Root cause:** the six ownership colour rules in `theme.css` (`event-mine` / `event-others` /
`-pending` / `-replacement`, §10.0's two-axis language) matched `.timetable` — the desktop
table — only. Venue's responsive window cards (`#ttWindowGrid .tt-card`, the SAME class /
status / ownership vocabulary from the page's `cfg.statusClassFn`) fell through to the generic
`.event-block` grey. Conflict / cancelled / holiday styling already worked (their rules are
global).

**Fix (six selector groups, declarations byte-identical):** each existing
`.timetable .event-*` rule is GROUPED with the Venue window-band selector
`.tt-responsive[data-tt-page="venue"][data-tt-mode="window"] .tt-card.event-*` — the same
token declarations, no duplicated palette, no new hex values. All six variants (normal
mine/others, pending mine/others, replacement mine/others). Desktop selectors, declarations,
ownership borders (3px mine / 0.5px hairline others') and the default status hooks are
unchanged; the rule covers all three Venue window bands automatically (the phone band carries
the same `data-tt-mode="window"`), and ≥1280 Venue stays the desktop grid it already was.

**Regression (red → green, `tests/cohort-venue-responsive.spec.ts` V12):** a focused
computed-colour case that builds the responsive card by the REAL shared render path
(`TimetableResponsive._card` with the page's own cfg, from a browser-local clone of a REAL
served event, attached into the real grid) and compares it per variant against a desktop
reference node with the SAME class under the real `.timetable` — background, text colour,
border colour AND border width, exact parity per variant, both themes, at 390/768/1024/1279.
Where the served DB carries only `normal` events, the pending/replacement variants are
explicitly labelled browser-local synthetic-class variants (the shipped classes the desktop
rules already own) — no backend fixtures. RED log (pre-fix selectors restored for the run):
`bg=rgb(107, 107, 107) vs rgba(46, 125, 90, 0.35)` per the user's own repro; GREEN log:
2 passed, and the user's own repro (`node /tmp/crs-venue-colour-repro.mjs`) went exit 1 →
exit 0 with every entry `match: true`.

## 2026-11-17 — pills that agree with each other

Three small corrections to the shared badge rules, all found by auditing the consumers of the
new pill shape:

- the **small** status pill keeps its small look (it now states its own 18px floor instead of
  silently growing to the default pill's height);
- the **venue capacity chip** stopped adding one pixel of padding of its own, so it stands level
  with the description chip beside it and with every status pill (measured 22px each);
- a comment that quoted the old padding was corrected, so the next reader is not sent to a
  number that no longer exists.

## 2026-11-17 — the printed page matches the prototype

Three things were still reading as "the screen's table on paper". They now match
`ui-prototype/timetabel print/Timetable Print — Prototype.pdf`:

- **The hour band** is tinted (`--p-surface-variant`) instead of white, 24px tall, 8px bold,
  centred, with the start time over a lighter, smaller end time — the prototype's numbers,
  not the old 8.5px on white.
- **The day column** is a 78px strip (it was 68) on the same tint, centred, 700 weight, with
  the date at 8px under the day. A public holiday prints its mark in the key's red at note
  size, as a sentence rather than a screen pill. The strip also stopped printing *displaced*:
  it was still the screen's sticky column, which pushed the whole table off the page edge.
- **The key moved to the bottom** of the sheet, under the table, where a reader checks a
  colour after reading the grid. Same three chips and the same ownership line, now with the
  prototype's 11px swatches.

Nothing about the screen changed, and the paper still prints one A4 landscape page.

## 2026-11-17 — the printer sits at the right edge

The print button was floating in the middle of the bar, about 380px short of the right edge. The row's
grid still had a spare column on the right, left over from the moment the Normal Class switch lived
beside the printer. The switch moved into the Print dialog, the column stayed empty, and the button
stopped where that empty column began.

The spare column is gone and the button sits in the last one, pinned right: 17px from the edge, which
is the bar's own padding, so it is flush on this page and matches My Timetable and Cohort Timetable at
every width.

## 2026-11-17 — the print switch says what it prints

Hovering (or tabbing to) **Show normal class only** in the Print dialog now says what the paper will
contain, in each state:

- **Off** — *Prints: Normal · Replacement · Conflict / Public Holiday* / *Cancelled and pending classes are never printed*
- **On** — *Prints Normal classes only*
- **All Weeks** — *All Weeks always prints Normal classes only* (it is disabled there, and the tip says why)

It is the same hover tip the rest of the site uses, and it changes the moment the switch or the week
changes instead of showing the state you just left.

## 2026-11-16 — the printer asks before it prints

The printer button now opens a small **Print** dialog instead of printing straight away. Two
settings live there, because they belong to printing and nothing else:

- **Week** — `All Weeks (Whole Semester)`, or any single week (each option carries its dates).
  `All Weeks` prints the whole semester's timetable; a week prints just that week, even if the
  page is showing a different one — the screen does not move.
- **Show normal class only** — one week's normal classes without replacements. On `All Weeks`
  the switch is **disabled and switched on**, because that is what All Weeks prints: the
  semester's normal timetable.

The switch used to sit beside the printer in the week row; it moved into the dialog, so the row
goes back to arrows, week, Today and Print. It is drawn with the same toggle the replacement
pages use in their filter bar — same 36 × 20 track, colours, focus ring and label — rather than
a control of its own, and `Cancel`, `Esc` or a click outside closes the dialog without printing.

## 2026-11-16 — the printer button prints a real sheet (and the time joiner changes)

The button in the week row has shown *"Printing is coming soon"* since the mock era. It now opens the
browser's own print dialog and prints a **paper** for the room.

On paper only class blocks are marked — free, "not enough slot", too soon, held and public-holiday
cells print as bare paper, because a printed room sheet answers "what classes are on this week", not
"what can I book". Each block carries the **course** in the top-left corner, the lecturer's surname in
the top-right and the **cohorts** in the middle, one per line. The header names the room as
`B005 — Computer Lab B005`, and the key is three chips over the ownership line.

**One screen change:** a block's time now reads `12:00 PM ~ 2:00 PM` instead of `12:00 PM - 2:00 PM`.
It was the only block on any page that did not already speak the house joiner.

The **Normal Class** switch prints the semester's normal timetable; the room page has no semester
union, so it prints this week's normal classes under that label.

## 2026-11-14 (late) — the cards move behind one Summary button on a phone

At ≤768px this page's summary cards leave the flow and open from a bare bar-chart icon beside the help
"?". The sheet is the shared one (`partials/ui-summary-bar`), titled **Summary**, docked at the bottom
with the dim, a scroll lock of its own, and closes on ×, dim tap or Esc — focus returns to the button.
The cards are MOVED, not copied, so the ids, wording, colours and numbers (including the ⓘ explanation
dialog, which opens above the sheet) are exactly what they were. At ≥769px nothing changed. The button
hides itself when the page hides the cards (an empty filtered view). One shared JS module
(`SummarySheet`) and one CSS block drive it, so all seven card pages behave the same.

## 2026-11-14 — the Arrange tooltip now stays on screen

The small box that asks "Arrange a replacement in … ?" could be pushed off the
right of the window, cutting its text off, and it never moved again once the window
changed size — the worst case being DevTools shrinking the page.

- **It cannot leave the window any more.** The box has a real width ceiling
  (340px, and never wider than the window minus a margin), so long text wraps
  instead of running off. Once shown, it is measured and pulled back inside, keeping
  an 8px margin on every side.
- **It opens above the cell when there is no room below**, instead of hanging off
  the bottom edge.
- **It answers a resize.** Narrowing the window re-places it instead of leaving it
  stranded; if the grid scrolls the cell out of sight, the box stays readable
  inside the window. It still closes on scroll, as before.
- **Every way of opening it behaves the same** — a click or the `B` key.
- Opening Select a Session now closes the tooltip first, so it cannot float over
  the dimmed page.

Measured read-only at 1440 / 1024 / 768 / 390 / 360: the box stays inside the
window in every case with an 8px margin (24px at 390), including a live resize while
open and the bottom-edge flip (520px-tall window: box 340–435 above the cell).
A new test, `U2a-T18`, pins the behaviour — written, but not yet run: it refuses to run outside the
`:8030` testing lane and that lane cannot log in right now (the testing database has no users).

## 2026-11-14 — 6–7 PM is now bookable for real

The evening half-hours were painted earlier today, but clicking them still failed: the room had
no booking slot after 5:30 PM, so the pop-up answered "Slot Too Short — runs into an existing
event below" (with no event anywhere). The evening is now part of the real bookable day.

- **6:00–6:30 PM** — a genuine slot. A 1-hour class books there normally.
- **6:30–7:00 PM** — a genuine slot, but only 30 minutes remain before the grid ends, so it shows
  the green **"Not Enough Slot"** label. The old red **"Too Late to Book"** state is retired
  (user ruling, 2026-11-14): one plain language for "your class cannot fit here" instead of a red
  cell at the end of every day.
- Nothing else on the grid changes; 5:00, 5:30 and 6:00 PM stay plain green.

Every room, week and day gained the two rows (38,640 → 42,504 slot rows, additive only, snapshot
taken first — see [the data log](../docs/demo-db-data-changes.md)), and the seeder now reproduces
them. Verified on B009, Thu 19 Nov: 6:00 PM plain green, 6:30 PM "Not Enough Slot", no red cell
anywhere, and the Available card still equals the green cells (72 = 72).

Tests updated to the new rule: the cell audit no longer expects any `cell-no-fit`, and the
day-end case asserts the green label instead. PHPStan 0 errors, Pint clean.

## 2026-11-14 — the evening half-hours are painted again

The grid still ends at 7pm, but the last two half-hours of every day were blank:
a room's booking rows stop at 5:30pm, so 6:00–7:00 had no cell to draw. They are
back, with the states the user asked for:

- **5:30–6:00** — plain green. The "Not Enough Slot" label it carried until today
  is gone (the unoffered evening tail is no longer counted as a blocker).
- **6:00–6:30** — plain green.
- **6:30–7:00** — green with the "Not Enough Slot" hover, never the red "Too Late
  to Book" (that red is for a real slot that cannot fit before 7pm).
- All of them count towards **Available**, so the card still equals the number of
  green cells on screen (measured: 130 = 130).

Checked read-only on the demo page for every day of a full week: 17:00, 17:30 and
18:00 plain green, 18:30 "Not Enough Slot", and no red cell anywhere in the tail.

Two limits stated plainly. A room that stops offering slots earlier in the day is
**not** painted green to the evening — only a day whose last row is in the grid's
final hour gets the tail, so a half-day room stays truthful. And a booking made in
those evening cells is still refused, because the room has no real slot after
6pm; creating real evening slots is a separate data change.

Tests: `VenueTimetableTest` + `ModalConsistencyTest` **34/34**, 137 assertions;
the `venue-book` cell audit now derives the bounded room rule on its own and keeps
its grounding checks; PHPStan 0 errors, Pint clean. No database, route or content
change; colours and tokens untouched.

## 2026-11-14 — summary card back spacing and structured explanation

The flip cards shipped on 2026-11-13 (see that entry) were too tight to read: the back text sat 7px from the top and left 48px of dead space below, with lines 1.8px apart. The 44px info button in the bottom-right corner was the cause. It now sits **top-right**, the block is vertically centred, bullets carry a 4px gap and the described text uses `line-height: 1.45`. Every line reserves 38px so it can never run under the button; 39px was the last value that did not re-wrap a bullet.

Below 390px the summary bar drops to **one column**. A 178px card with a 110px text column cannot hold three lines, so the rule was required rather than cosmetic. At 390px and above the layout is unchanged.

The explanation popup is no longer one dense paragraph. It now opens as an optional **formula strip**, then one line per term with the meaning muted underneath, then an optional footnote. The strip states the *relationship* between terms and never a live number, because every front value is written at runtime by the page's own summary code — a printed number would be wrong on any other week. Total Classes deliberately does **not** claim `= total`: conflict blocks are counted in that card's number but appear in none of its parts, so the sum would be false on any week with a red block.

Four bullets were shortened so each card stays at three lines on a phone, with the full wording kept in the popup: `Replacement confirmed` → `Confirmed` (My Replacements, Request Approval), `Lecturer must re-arrange` → `Arrange again` and `Approved or rejected` → `Approved/rejected` (Request Approval).

Verified on all six flip-card pages with a real browser: **48 page-and-width combinations** (320, 360, 375, 390, 414, 768, 1024, 1360px), every card at **3 lines or fewer**, text never under the button, above/below space matched within 0px, and one column at 320/360/375 stepping to two at 390. All **30 explanation popups** open with a formula or at least two term lines, checked again in dark theme. No page errors. `ThemeCssIntegrityTest` 3/3, `php -l` clean on every touched view, views cached.

No value, calculation, filter, `valueId` or card colour changed. No database, route or dependency change.

## 2026-11-14 — cancel the actual approved replacement

The shared Cancel Class flow now identifies an opened approved replacement by its request and actual scheduled day, rather than cancelling its original occurrence again. Single and mixed selections share the atomic release path. Success lists and counts come from saved server receipts; a stale selected class refuses the whole decision.

The cancelled request keeps its audit and original class history. Its active blue landing disappears, and My Replacements returns to Need to Arrange. No new status or second cancelled landing block is added. Existing manual records are not repaired automatically. Scoped checks and limitations are recorded in [the verification report](../.sdd/changes/approved-replacement-cancellation/verify-report.md).

## 2026-11-14 — hide only the own-approved cancelled original

A cancelled original now disappears only when its own replacement is Approved. Pending, rejected, withdrawn/cancelled, auto-rejected and no-request cases keep it. Another occurrence's approval cannot hide it. The server filters the exact source pair before summaries and layout; stored history and the approved landing's true span remain unchanged.

Checks: **122/122 backend tests, 2,659 assertions**, on a verified isolated PostgreSQL instance; **18/18** read-only planner/layout cases plus **3/3** auth setups. Actual approved request **19** checked on all four timetable pages at desktop/phone widths in both themes. Manual business records unchanged. Writing lifecycle expectations updated and collection-checked, not executed on the user's data. [Full receipts](cancelled-slot-reuse-changelog.md). Whole-feature Verify remains separate.

## 2026-11-14 — half-hour overlap alignment

Fixed the shared lane planner so a pending 1:00 PM ~ 2:00 PM block and a cancelled 1:30 PM ~ 2:30 PM block stack on separate rows, aligned to their real times. Touching times still share a row. No booking rule, colour, label or database change. The same helper serves personal, cohort, student and venue timetables.

Checks: **18/18** read-only planner/layout browser cases; the new independent oracle covers **1,764 range/status combinations in both input orders**. Existing responsive/theme/print checks pass. Actual staff 5770 request 19 was also checked without staging data, on desktop and phone in both themes. Details: [cancelled-slot reuse](cancelled-slot-reuse-changelog.md). Whole-feature Verify remains separate.

## 2026-11-13 — venue selector: darker trigger, viewport fit, mobile sheet

> 2026-11-13, in progress: see [cancelled-slot reuse](cancelled-slot-reuse-changelog.md) for shared stacking, real room-cell availability, passing checks and remaining delivery gates. No demo cleanup or final Verify yet.

User brief (three points, with the replacement-arrangement page as the
reference): the venue dropdown must not read as white; the open panel must not
run under a docked DevTools pane / off a narrow window; and below phone width
the wide cascade should become a pop-up picker.

1. **Trigger fill.** `.semester-bar--venue .venue-dd-trigger` now uses
   `var(--color-surface-variant)` (the same darker fill the arrangement page
   already used), so the control separates from the white toolbar and grid.
   Text, chevron, height and focus ring are unchanged.
2. **Viewport fit.** The four columns were fixed at 200px each (~800px), so
   merely opening the panel overflowed an 820px window by 23px and the Rooms
   column was unreachable. Now: the panel is `width: max-content` capped by
   `calc(100vw - 24px)`, the columns flex 150px and shrink together, and a
   page-local `fitVenuePanel()` slides `left` to keep the box 12px inside the
   viewport. A `ResizeObserver` re-clamps because columns appear on HOVER, not
   only on click (the earlier one-shot fit ran before the panel grew — the
   root cause of the DevTools clipping). Measured at 820px: panel 602px wide,
   x=41, right=643, all four columns 150px, no horizontal scroll.
3. **Mobile sheet.** At `<=768px` the cascade is replaced by
   `#venueTimetablePicker`, a searchable bottom sheet matching the
   arrangement page: Block/Floor group headings, code + room name + seats per
   row, 44px rows, Close button, backdrop/Escape close. Taps are intercepted in
   the capture phase so the desktop panel never opens behind it. Selection
   still calls `venueDropdown.select()`, so last-visit memory and the
   `?venue=` full render are untouched.

Receipts: `tests/venue-selector-responsive.spec.ts` **9/9** (trigger token
match, 820px four-column fit, mobile sheet open/search/close, category headers,
search-in-collapsed-groups, mobile pick navigation).

### 2026-11-13 — mobile picker category headers are collapsible bars

Venue page first (the user's instruction: prove it here before porting to
replacement-arrangement). Mobile sheet only — desktop cascade untouched.

- `.venue-picker-group` is now a `<button>` bar instead of a plain caption:
  `var(--color-surface-variant)` fill (darker than the sheet body and the rows),
  700 weight, 10/12px padding, sticky at the top of its group while scrolling.
- Each bar carries a right-side chevron: down when expanded, rotated -90°
  (right-pointing) when collapsed, 0.15s transition.
- Default: **first category expanded, the rest collapsed**. Clicking the bar or
  its arrow toggles that category only; others keep their state.
- Items live in a `#venuePickerGroup<N>` container bound by
  `aria-controls`/`aria-expanded`, so state is announced, not just visual.
- Search still filters the full list and opens any group that has a match — a
  hit is never hidden behind a collapsed header.
- Selection is unchanged: rows still call `venueDropdown.select()`.

Note during apply: the chevron had to be built with
`document.createElementNS(...)`; `createElement('svg')` produces an HTML
unknown element whose `<path>` never paints (stroke computed as `none`). Desktop cascade tests for the shared component are

## 2026-11-13 — summary cards, guide modal, semester chrome, week select

User brief: reuse the approved `ui-prototype/my-timetable-mobile-preview.html`
design instead of a second direction. SDD lane `my-timetable-ui-cleanup`.

- Summary cards are now the 96px flip cards from the preview: left-aligned back
  face, up to three short bullets, and a 44px info button that opens the full
  explanation in a 420px modal. Hover flips on pointer devices, tap on touch,
  Enter/Space from the keyboard; closing the explanation restores the card and
  focus. The value ids and every calculation are untouched.
- The header guide icon opens a shared `How to use this page` modal containing
  the page description and all guide items. The inline guide bar is no longer
  rendered on this page; ×, Close, overlay and Escape close the modal.
- `#semesterProgress` (label, track, fill) and `.week-subtitle`/`#weekSubtitle`
  are removed. `updateProgress()` / `updateWeekSubtitle()` stay null-safe, so
  the existing calls are inert.
- `.week-select` now uses `var(--color-surface-variant)` at rest and
  `var(--color-surface)` on hover; text, chevron, height and focus ring are
  unchanged.

---

## 2026-11-11 — every summary card now explains its formula

User ruling (2026-11-11): every summary card must **say how its number is made**, in plain words.
All seven live pages (and the shared fallback map in `partials/ui-summary-bar.blade.php`) now carry
formula-first descriptions. Only the cards that show a `+N` mention it.

| Card | New description |
|---|---|
| Total Classes | Normal + replacement + pending classes this week. Cancelled classes are not counted. The small `+N` is the pending part. |
| Teaching Hours / Class Hours | Hours of your normal + replacement + pending classes this week (each slot = 30 minutes). Cancelled classes are not counted. The small `+N` is the pending part. |
| Replacements | Classes a replacement lecturer teaches for you this week. |
| Pending | Your classes still waiting for a replacement to be approved this week. |
| Conflicts | Classes that cannot run as scheduled — a clash, a cancellation, or a public holiday. |
| Cohort · My Teaching Classes | Classes you teach this week: normal + replacement + pending, each class counted on its own (Subject A (T) and Subject A (L) are two). The small `+N` is the pending part. |
| Venue · Available | Free slots you can book this week. Sundays and public holidays are not counted. |
| Venue · Occupied | Slots taken by other classes this week: normal + replacement + pending. The small `+N` is the part held by pending requests. |
| Replacements · Classes to Arrange | Your classes that still need a replacement arranged and have no request waiting. |
| Request Approval · Total Requests | Requests that match the filters you have set. |
| Class Replacements · Hours Awaiting Arrangement | Hours of those classes. Classes already arranged are not counted. |

Wording style: one short line, the formula first, the `+N` explained only where the card prints one.

Checked in the browser on every page: the text never overflows its card (0px on all 33 cards), values
unchanged by the wording (`9+1` / `12+1` on My Timetable W8), 0 console errors.

*Not applied to `/replacement-arrangement`: its summary bar is currently commented out in the blade (the
2026-11-11 legend commit), so no cards are displayed there — the copy is ready to drop in when it returns.*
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

## 2026-11-10 (later) — Cancel this Class?: the "Other" reason block

User brief `prompts/cancel-class-reason-block.md`, item 5. Items 1–4 (two-column grid, heading asterisk,
footer `CANNOT UNDONE`, gating) are untouched.

**"Other" keeps its place as the eighth radio inside the grid** — it was not pulled out, and it has no
inline field. Choosing it reveals a **labelled block below the whole grid** (never a cell beside the
radio):

| part | value |
|---|---|
| label | `Other reason` + the app's red required asterisk (`--color-error`), 11 px / 700 / .8 px tracking / uppercase / muted — the same shape as `.detail-group-title` |
| textarea | the existing full-width `.modal-textarea`, `rows="3"`, `Describe the reason for "Other"…`, vertical resize, `required` |
| position | below `#cancelReasonList`, full width, 10 px above |

Behaviour:

- the **wrapper** `#cancelOtherWrap` owns the visibility — the textarea is never shown or hidden on its
  own, so the block and its label always move together;
- choosing "Other" opens it, another reason closes it, and coming **back** keeps the typed text;
- a fresh open starts blank and closed;
- blank "Other" → Yes stays disabled, filled → Yes enabled and the warning strip appears (the gate in
  `ClassCancellation.validate()` is unchanged).

Measured (before the browser pass was waived): the block sits 10 px below the grid's bottom edge, the
textarea is exactly as wide as the grid, the label renders uppercase at 11 px / 700, and the asterisk is
`rgb(198, 40, 40)`.

## 2026-11-10 (later) — Cancel this Class?: the blank-"Other" sentence is gone

Follow-up the same day (user): the line `Please describe the reason for "Other".` is **removed** —
the labelled block above it already says `Other reason *` in red, and Yes stays disabled, so the sentence
said the same thing twice.

`ClassCancellation.validate()` still REFUSES a blank "Other" detail; it is now silent (empty hint),
exactly like the missing-reason arm. The `#cancelReasonHint` paragraph itself **stays**, because it
carries the real refusals: `This class is outside the 2-working-day cancellation window.`,
`This class can no longer be cancelled.`, `This class is no longer in the timetable.`,
`Server error — the class is unchanged.`, and the server's own refusal text.

Its reserved `min-height: 14px` is gone too, so the paragraph now takes space only when there is
something real to say.

## 2026-11-10 (later) — the week nav cluster sits in the middle of the toolbar

User request: on the Venue Timetable page, put the **week nav + Today + Earliest bookable** in the
middle of the toolbar.

They sat immediately after the venue box, 118 px left of the bar's centre line (measured at 1600 px:
venue box 41–374, cluster 382–981 → centre 682; bar centre 800). The venue box now keeps the left edge,
the print button the right edge, and the cluster lands on the bar's own centre.

How: the bar becomes a **grid** with five columns `minmax(0,1fr) auto auto auto minmax(0,1fr)` — the two
flexible side columns are equal, which is what actually centres the three middle items (a plain
`space-between` would only have centred them if the venue box and the print button were the same width).
No markup inside the bar changed apart from the hook class `semester-bar--venue`.

| measured | before | after |
|---|---|---|
| cluster centre vs bar centre @1600 | −118 px | **0 px** |
| @1440 / 1280 / 1024 / 920 / 900 | −… | **0 px** |
| venue box left edge | 17 px | 17 px (unchanged) |
| print button right edge | 17 px | 17 px (unchanged) |

Below 900 px the bar keeps today's wrapping flex row (there is no room to centre a ~600 px cluster on a
phone): at 899/768/390 px the page falls back to the previous layout, no horizontal overflow at any width,
zero console errors.

The rule lives in the page's own `<style>` block and is scoped to `.semester-bar--venue`, so every other
page's `.semester-bar` is untouched.

## 2026-11-10 (later) — the room description is an info-icon chip, not a line

User request: move the room description (`Tutorial Room. For PRACTICAL and TUTORIAL.` and friends) off
the plain grey line under the venue dropdown and onto an **info-icon chip**, matching the reference the
user supplied — the arrangement page's `#arrVenueDescription`.

| | Before | Now |
|---|---|---|
| element | `<div class="venue-description">` — 12 px grey text line | `<span class="badge badge-past">` + info glyph |
| the words | printed on the page | in the hover tip (`data-tip`) |
| aria | none | `Room description: …` |
| placement | its own line under the dropdown | in a `.venue-side-chips` group right of the dropdown, 4 px from the capacity chip |

The two chips now share the arrangement page's group, so both pages paint from the same CSS.

Numbers measured on `/venue-timetable-ui?venue=B010` **against** `/replacement-arrangement?…&venue=B111`:

| surface | chip box | glyph | background | padding / radius |
|---|---|---|---|---|
| venue page, 1600 px | 32 × 20 | 12 px, 3 paths | `rgb(36, 52, 71)` | `4px 10px` / `999px` |
| arrangement page, 1600 px (reference) | 32 × 20 | 12 px, 3 paths | `rgb(36, 52, 71)` | `4px 10px` / `999px` |
| venue page, 390 px | 40 × 40 | same | same | the app's phone touch-target rule |
| arrangement page, 390 px | 40 × 40 | same | same | same |

Both chips sit on the capacity chip's row at both widths, `gap: 4px`, no horizontal overflow.
Hover on the venue page shows `Computer Lab. For PRACTICAL.`; the aria label reads
`Room description: Computer Lab. For PRACTICAL.`; the plain `.venue-description` element is gone from
the DOM. Zero console errors.

`venueInfo.description` (the DB payload) still feeds it — nothing is hardcoded, and each chip stays
hidden until its value arrives (no empty stubs).

## 2026-11-10 (later) — Cancel this Class?: the Cancellation Reason block

User brief `prompts/cancel-class-reason-block.md`. Only the **Cancellation Reason** area of the
Cancel this Class? modal changed; the class facts, the eight reasons and their values, the "Other"
textarea and its required detail, the gating, the refusal hint and the success screen are untouched.

| # | Before | Now |
|---|---|---|
| 1 | `You MUST Select a Cancellation Reason` under the rule | **gone** — the rule runs straight into the reasons, and nothing replaced the line |
| 2 | eight reasons, one per row | **two per row** (4 rows); **one per row** under 520 px |
| 3 | `Cancellation Reason` heading, no marker | `Cancellation Reason` + a red `*` (`--color-error`), after the text, visual only |
| 4 | `This action cannot be UNDONE.` in the modal body, centred 14 px | **`CANNOT UNDONE`** in the FOOTER, right-aligned 11 px warning colour, directly above Yes, and **visible only while Yes is armed** |

Mechanics:

- `ui-irreversible-line.blade.php` gained an **opt-in** `compact` arm. Cancel Class passes
  `['compact' => true]` and gets `#cancelClassUndoWarn`; Cancel Replacement Request, Approve Request
  and Reject Request pass nothing and keep `This action cannot be UNDONE.` **byte-identical**
  (measured: 14 px, centred, `compactCount` 0 on `/my-replacements` and `/request-approval-ui`).
- `CancelClassModal._refreshGate()` owns the warning: shown exactly when
  `ClassCancellation.validate()` says the reason is valid, so a cleared reason or a blank "Other"
  hides it again (the inline hint still names the blank-"Other" reason).
- `_swapState()` hides the whole `.cancel-confirm-wrap`, so the warning can never appear in the
  success state (measured: wrap `display:none`, warning `offsetParent === null`).
- `.cancel-reason-required` CSS deleted; `.cancel-reasons`, `.cancel-reason-option` and
  `.cancel-required-mark` added (the radio labels lost their inline styles).
- `tests/cancel-class.spec.ts`: the removed line's assertion became an absence check, plus the
  asterisk, the warning's show/hide, and the 2-column → 1-column receipt.

Measured on all three pages (`/my-timetable-ui`, `/cohort-timetable`, `/venue-timetable-ui`):
no old line, 8 reasons in 4 rows × 2 columns, asterisk `rgb(198, 40, 40)`, warning hidden while Yes
is disabled → visible above Yes once a reason is picked, hidden again on a blank "Other", visible when
it is filled; 1 column and no horizontal overflow at 390 px; zero console errors.

## 2026-11-10 — Modal consistency (#1–#4)

**Follow-up (same day, user ruling B4):** ONE separator in a modal subtitle — the **em dash**.
Replacement Details was the odd one out (`AMSE1003 · Software Engineering (Lecture)`); all four now
read `CODE — Name (Type)`. Measured: Class Details `AMSE1003 — Software Engineering (Lecture)`,
Slot Details `MPU-3232 — Entrepreneurship (Lecture)`, Request Details `AMSE2003 — Software Testing
and Quality Assurance (Tutorial)`, Replacement Details `AMSE1003 — Software Engineering (Lecture)`.

**Follow-up (same day, user ruling B1):** every modal's **Close** is now the outline button —
transparent background, `--color-outline` hairline, `--color-on-surface` text, i.e. it matches
Replacement Details' Close exactly. Class Details / Slot Details used a filled chip before, so the
same word wore two skins. `.btn-close-modal` keeps its name (it is the close hook the markup and the
specs select) — only its skin changed.

**Follow-up (same day, user ruling B3):** the footer action is named **Arrange Replacement**
everywhere — the three timetable pages said "Replace Now" for the same journey. Same blue primary
button, same icon, same 34 px. Measured on My Timetable / Cohort / Venue: `Close h34 · Arrange
Replacement h34`, no footer overflow, and on a 390 px phone `Close h44 · Arrange Replacement h48`
(the app's own touch-target rule).

**Follow-up (same day, user ruling A):** the **Subject** row left Class Information — the modal
subtitle above the tabs already prints `CODE — Name (Type)`, so the pop-up said it twice. Class
Information is now **Session ID · Lecturer · Cohort · Total Students** on all four timetable pages,
and the subtitle is built from ONE `subjectText` value. Measured on My Timetable, Cohort Timetable,
Venue Timetable and Student My Timetable: same subtitle, no Subject row, zero console errors.

**Follow-up (same day, user ruling B):** Slot Details stopped printing the room twice — the
**Room Name** and **Capacity** rows left Class Information, and the Schedule's **Venue** row now
carries them: **`B002 — Tutorial Room (35 seats)`** (code leads, the name loses the copy of the code
it already carries, seats optional). The same one wording applies everywhere a Venue row appears, so
My Timetable / Cohort / Student Class Details now read `B111 — Lecture Hall` instead of
`Lecture Hall B111`. Measured on room B002: five Class Information rows, `B002 — Tutorial Room
(35 seats)`, zero console errors.

**Follow-up (same day, size only):** every **modal-footer button is now exactly 34 px** — the
size the Close buttons already used (the footers carried 31 / 32 / 34 / 37 px before). The rule is
scoped to `.modal-footer`, so tables, cards and toolbars keep their own sizes; no button was re-ordered,
re-coloured or re-worded. Measured: 34 px on Class / Cancel Class / Request / Approve / Replacement /
Slot modals, no clipped labels, zero console errors.

The details modals now share one shell and one set of rows across the system (user brief
"UI/UX Update — Modal Consistency"; the same change landed on Class Details / Slot Details /
Request Details / Replacement Details).

- **Width** — every details modal is **616 px**, the same as the Replacement Details modal
  (`theme.css` `.modal.modal--detail` was 480).
- **Timeline rail removed** — `.modal-timeline`, its "ask SV" note and the dot styles are gone,
  with `DetailModal.timeline()` and the pending-rail config that fed it.
- **Subtitle carries the class type** — `AMSE1003 — Software Engineering (Lecture)`.
- **Replace Now is a primary button** — blue (`--color-primary`), with a swap icon before the
  label (my-timetable, cohort-timetable, venue-timetable).
- **Class Information** — leads with **Session ID** (`#99`, the `class_sessions` id; `sessionId`
  still wins over the grid's row key), then **one Subject row**
  (`AMSE1003 — Software Engineering (Lecture)`), Lecturer, Cohort, Total Students. The separate
  Subject Name / Class Type / Class Ref rows and the "Subject Code" label are gone.
- **Schedule** — **Venue** (code + name), **Week**, **Day & Date** (`Mon, 9 Nov 2026`),
  **Time & Duration** (`9:00 AM ~ 11:00 AM (2 hours)`). The separate Day / Date / Start / End
  rows are gone. The class modals now receive the viewed week, so the Week row is real data.
- **One wording for the facts** — `ModalFacts.dayDate / timeDuration / venue` in `ui-common.js`;
  `venueLine()` and `request-approval`'s `venueText()` delegate to it, so a room name that already
  carries its code is never printed twice (`Tutorial Room B002`, not `B002 — Tutorial Room B002`).
- **No "NaN minutes"** — `durationWords()` and `rangeHours()` refuse a non-number instead of
  printing it.

Verified with Playwright on the demo data (`:8010`), 22/22 checks: widths 616 on all four pages,
subtitle with the type, zero timeline elements, Replace Now blue + icon, the new row order and
formats on both schedules of Request Details and Replacement Details, no NaN, no duplicated venue
code, zero console errors. Pinned by `tests/Feature/ModalConsistencyTest.php` (9/9).

## 2026-11-10 — Code cleanup: the venue favourite star is gone

The shared venue dropdown no longer paints a star beside a room. The leftover star on this
page (e.g. B103) came from `VenueDropdown._createRoomItem()`'s `isFav` branch in
`public/js/ui-common.js`; the whole favourites feature is permanently removed (see the
Replacement Arrangement changelog for the full list: `getFavourites`, `toggleFavourite`,
`refreshFavourites`, `updateFavStar`, the storage keys and the Favourites group arm).
**Recent venues keep their 🕐 icon and their own storage keys** — untouched.

Verified on `:8010` with `localStorage.venueFavourites = ["B103"]` seeded: the room row has
`icons: 0` and no star glyph; the panel reports `stars: 0`; zero console errors.

## 2026-11-07 (date/time batch 3, `docs/date-time-format-audit-2026-11-07.md`) — session rows and the semester chip lose padded/hyphenated dates

The "Select a Session" rows read `(L) W8, Mon, 9 Nov 2026 . …` (was `Mon, Nov 9`), and the semester
chip reads `202605 · 21 Sep 2026 ~ 27 Dec 2026` (was `21-Sep-2026 ~ 27-Dec-2026`). Both come from
shared server formatters (`LectureSessionCatalog` label, `semesterJs` chipText), so the venue page
and the other timetable pages agree. No eligibility or booking logic changed.

## 2026-11-07 (date/time batch 1, `docs/date-time-format-audit-2026-11-07.md`) — the arrange question speaks 12-hour and full day names

The hover question and the booking modal subtitle were the only prose on the page still printing
24-hour time: `Arrange a replacement in B103 on Thu, 05 Nov 2026 at 14:30?` and
`Booking B103 · Thu, 05 Nov 2026 · 14:30`. They now read `… on Thursday, 05 Nov 2026 at 2:30 PM?`
and `… · 2:30 PM` — full day word in the sentence, `Thu` kept in the compact subtitle (audit §0
ruling 3). The padded date (`05`) belongs to batch 3 and is deliberately unchanged here. Booking
logic, the grid and the intent flow are untouched.

## 2026-11-05 (UI/UX, user brief `Venue Timetable Slot Validation.md`) — hover asks one question, the class answers the rest

The pop-up used to decide a class it had not been given. Clicking a free 13:00 cell (next class at
14:00) printed **"None of your classes can run in B002 at this cell — 13:00 plus the class length
runs into an existing event below"** *before* anything was picked, because the subject the
dropdown happened to be showing is a 2-hour lecture. The shortest class that lecturer can move
there is one hour and does fit. The message was true about the selected subject and false about
the slot, and the page could not tell the two apart because it had not been told which class the
user meant.

### 1. Hover asks one question: "is there a clear hour?"
`MIN_BOOK_SLOTS = 2` (60 minutes) replaces the pool-derived `minClassSlots`. A free cell is
`cell-no-fit` when the class would run past day end and `cell-no-room` ("Not Enough Slot") when
the next class starts inside that hour. No class is assumed at hover. The server-side
`minClassSlots` plumbing (`minBookableSlots()`, `BOOK_SPAN_FALLBACK`, the payload key) is gone
with it; `bookableCandidates()` stays as the one pool definition behind the dropdown.

### 2. The pop-up lists, it does not judge
Every session of the selected subject is listed (one row per flagged occurrence, unchanged
labels and `data-tip`), each row now carrying `data-slots` (its real length in half-hours) and
`data-fit`. The first **fitting** row is pre-selected when one exists, else the first row. No
notice, no hidden pickers, no disabled Arrange.

### 3. The Arrange button is the gate
`confirmIntentSession()` checks the picked row's own duration: past day end → day-end warning;
overlap with a class below → span warning; otherwise the existing handoff runs unchanged.

### 4. The warning is an in-page modal, not a sentence inside the picker
New `#slotWarningOverlay` (warning face, `Slot Too Short`): head, the reason with the real start
time, the real duration and the class that blocks it, the amber `NOT ENOUGH FREE TIME BELOW`
guide, and `— pick a Free Cell.` One clear close (**Pick another slot**) plus the header ×; both
return to the grid. The day-end case keeps its own honest title (*This class does not fit before
the day end (18:30)*) because "none of your classes can run" would be untrue there.

**Measured** (fresh `class_replacement_testing` seed, lecturer 5770, venue B002, last week,
Monday; 14:00–15:00 held by MPU-3232; pool = AMCS2093 (L) 2 h and (T) 1 h):

| Case | Result |
| --- | --- |
| hover 13:30 | `cell-no-room`, "Not Enough Slot" (case 1) |
| 2-hour class at 12:00 | books — `/replacement-arrangement?…&time=12%3A00&code=AMCS2093…` (case 2) |
| 2-hour class at 12:30 | warning: *12:30 plus the selected class duration (2 hours) runs into an existing event below — the class starting at 14:00.* (case 3) |
| 2-hour class at 13:00 | warning, then **Pick another slot** returns to the grid, URL untouched (case 4) |
| 1-hour class at 13:00 | books (case 5) |
| open / switch subject | no notice, no warning, Arrange enabled, both durations still listed (case 6) |

`tests/venue-book.spec.ts` → **19 passed** on a fresh `:8030` seed (6 new). Venue neighbours
(timetable 61, intent-modal, cross-week handoff, cohort Replace Now, db, status parity,
note privacy) all green; full PHPUnit suite green.

**Known behaviour, said out loud:** the hover used to be *stricter* when every class in the pool
was long (a 2-hour-only pool blocked cells with 90 free minutes). It is now uniform: the hour is
the floor, and the real length is decided where it is known.

## 2026-11-05 (UI/UX, user brief `UIUX Update — Venue Timetable Bookable Cells.md`) — real class lengths, honest cells, and the Earliest-bookable action

Four changes, all on this page. Nothing about the 08:00–18:30 grid, the `Too Late` / `to Book`
badge, the lead-time `cell-too-soon` state, or any occupied/pending/reserved/PH cell changed.

### 1. The "gap" sentence no longer invents a rule
The notice under a booking attempt used to print **"Please book with at least a 2-hour gap"**.
There is no gap rule anywhere in the engine (blocks are rejected only when they **overlap**) —
the number was simply the length of the shortest class that did not fit. The number is gone; the
warning stays:

> **None of your classes can run in B103 at this cell**
> 13:00 plus the class length runs into an existing event below.
> **NOT ENOUGH FREE TIME BELOW** — pick a **Free Cell**.

`minSpan` was removed with it (it existed only to feed that number).

### 2. Late cells are judged by the classes the venue can actually host
`VenueTimetable` now serves **`minClassSlots`** — the smallest `durationSlots` among the sessions
its arrange dropdown would offer here (week-agnostic, the same `$eligible` pool, so the two can
never disagree). New private helpers: `bookableCandidates()` (the one pool definition) and
`minBookableSlots()`. The grid reads it and the old fixed `BOOK_SPAN = 4` becomes a **fallback**
only (an empty pool behaves exactly as before).

| Shortest class | 17:00 | 17:30 | 18:00 | 18:30 |
| --- | --- | --- | --- | --- |
| 1 hour (2 slots) | bookable | bookable | bookable | **red** |
| 1.5 hours (3) | bookable | bookable | **red** | **red** |
| 2 hours (4) | bookable | **red** | **red** | **red** (the old look) |

So "every late cell is bookable" is **not** the promise: a cell is bookable only if something can
actually fit. A 6:00 PM cell stays red unless a 30-minute class exists — that is the intended rule,
not a bug.

### 3. A free cell with no room before the next class says so — before the click
New state **`.cell-no-room`**: when the next event on that day starts fewer than `minClassSlots`
away, the cell gets `cursor: not-allowed` and the hover words **"Not Enough Slot"**. It keeps its
**normal green background** (user ruling: the cursor and the words only — no red), and it is
mutually exclusive with `.cell-no-fit` (the day-end run, which is always the shorter one).
Clicking it shows the reason in the usual bottom-left message — *"Not enough room below this
class — pick a Free Cell."* — and does **not** open the arrange pop-up. The keyboard `b` path
respects it too; `tabIndex`, `role="button"` and the `aria-label` stay, so the cell remains
reachable.

### 4. "Earliest bookable" button + the "Bookings open" chip
`ui-week-nav` gained an optional `$showEarliestBtn` (default **false**, so every other page is
byte-identical and the arrangement page's single-button toolbar is unchanged — asserted). This
page passes true, giving the order `‹ [week] ›` · **Today** · **Earliest bookable** · Print.

Deliberately **not** `weekNav.jumpToEarliestBookable()`: that resolves its destination with
`firstVisibleWeek()`, and this page passes **no** week filter (it browses every week), so it would
have jumped to week 0. The click composes the same shared pieces instead —
`firstBookableDay()` → `selectWeek()` → `flashEarliestBookableDay()` — with the **computed**,
dated tooltip the arrangement page uses. `bookableBadge: true` turns on the same
`Bookings open` chip the arrangement grid renders (the semester's earliest bookable day, only on
that week).

**Measured** (demo data, lecturer 5425, venue B103, read-only):
- `minClassSlots = 2` (1-hour classes); the only late start is **hour 21** in every week that has
  free cells — exactly `22 − minClassSlots`;
- **78** free cells audited against the rule in both directions in one week: **0 mismatches**;
- week 9's blocked cells: Mon 08:30, Thu 13:00, Fri 09:30, Fri 13:30 — each with **1** slot of
  room before the next class (min 2), cursor `not-allowed`, label `Not Enough Slot`, background
  unchanged (`rgba(46,125,90,0.35)` — the normal green, not the error red), click → the message
  and no pop-up;
- earliest button: from the last week it landed on **Week 8**, one day row pulsed, and the
  `BOOKINGS OPEN` chip was present on that week only (tip: *"Jump to the earliest bookable slot —
  Tuesday, 11 Nov 2026 (Week 8)"*);
- the arrangement page still renders **one** action button (`#earliestBtn`, no `#todayBtn`).

**Tests:** `tests/venue-book.spec.ts` — `firstFreeCell()` now skips `.cell-no-room`,
U2a-T6 asserts the class-driven minutes instead of a fixed `120`, and four tests were added
(T7 blocked cell, T8 the two states audited cell-by-cell, T9 the button + chip, T10 the
arrangement toolbar regression). `tests/helpers/intent-modal-helper.ts::pickSpanFreeCell()` also
skips blocked cells. PHPUnit: two new cases in `VenueTimetableTest` (the payload equals the
dropdown's shortest class; an empty pool falls back to 4).

**Known behaviours, said out loud:** the chip marks the semester's earliest **bookable day**, not
"the first free cell in this venue" — on a venue whose that day is fully booked the chip still
shows (the arrangement page's existing meaning). And `minBookableSlots()` runs once per render.

## 2026-11-05 (UI/UX, user brief) — the hover tooltip's own-class segment reads `YOU`, not `ME`

**Change:** this page builds its own blocks, and its `data-tip2` composition now reads
`e.mine ? 'YOU' : lecturer` instead of `'ME'`. The `e.mine` flag is the server's ownership
truth — the same one the block border uses — so nothing about ownership changed; only the
word did:

```
before:  Data Structures · ME · DSF1(S1)G1 · NORMAL
after:   Data Structures · YOU · DSF1(S1)G1 · NORMAL
```

Cohorts still join in written order (`RSD2(S1)G2 + RSD2(S1)G1`), the status word stays CAPS,
and a session with no cohort data still collapses the segment instead of printing `—`.
No other event type, tooltip content or behaviour changed.

**Measured** (demo data, lecturer 5425, venue **B010**, read-only probe): three own blocks
reported `YOU · DSF1(S1)G1 · NORMAL`, `YOU · RSD2(S1)G2 + RSD2(S1)G1 · NORMAL` and
`YOU · DSF2(S1)G1 · NORMAL`; others' blocks still printed `Daniel Royd Michael · …`; **zero**
blocks carried a `ME · …` tip.

## 2026-11-05 — the Cancel Class? tooltip names the earliest eligible date (holiday-aware)

Same shared `CancelClass.renderButton` as My Timetable: `You Can Cancel Classes Scheduled From Tue, 3 Nov 2026
Onwards.` / `Rule: The Earliest Class You Can CANCEL Is 2 Working Days Ago.`, with the date read from the S5 cutoff
and weekends + public holidays excluded from the walk-back. Full detail + live receipt: `my-timetable-changelog.md`
(same date).

## 2026-11-05 — Cancel this Class? (shared modal restyle)

The shared `partials/ui-cancel-class-modal` follows the user's UI/UX pass: `Cancel this Class?` title, 40%-wider
shell (588 px), the grey Class Information box (Course / Week / full day + date / time + duration / venue
`CODE — Name` / cohorts `+` / students `A + B = total`), a rule + the static `You MUST Select a Cancellation
Reason` instruction, `No, Keep Class`, and the window tooltip on the button. Full detail + live receipt:
`my-timetable-changelog.md` (same date). Nothing page-specific.

## 2026-11-05 — Cancel Class is FINAL (shared modal)

The Cancel Class confirm dialog (this page includes `partials/ui-cancel-class-modal`) now states
**This action cannot be `UNDONE`.** — `UNDONE` capitals, bold, warning colour — and the post-cancel toast no longer
offers an Undo. Same change as My Timetable; nothing page-specific.

## 2026-11-04 — the page description speaks the same visual language as My Replacements

Minor UI update (user, all pages): the `.page-desc` line now bolds and uppercases its key terms with
the existing `.info-keyword` class — the convention the merged My Replacements page introduced. The
words are unchanged; only the emphasis markup is new (`description` → `descriptionHtml`), so the
rendered sentence reads identically.

## 2026-11-03 (user ruling) — nine more subjects may book labs (the Select-a-Session pool)

`LectureSessionCatalog::ruleMap()` gained BMIT2013, AMCS1013, AMCS1043,
AMIS1003, AMSE1003, BMCS3033, BMIS2003, BMIT1173 and BMIT1723 in both roster
arrays — every subject whose seeded L/T already sits in a lab. The venue page's
Select-a-Session producer pool reads the same map (`sessionAllowedForVenue`), so
those lectures/tutorials now see lab rooms; a subject outside the timetable's
lab-L/T population still does not. Full rationale + receipt list:
`page-changelogs/replacement-arrangement-changelog.md` (2026-11-03) and
`docs/venue-restrictions.md` R3. No DB change.

## 2026-11-02 (shared timeline) — visible demo reminder above the class-detail rail

The shared `DetailModal.timeline()` now prints one line of plain text directly
above the rail: **"the timeline function got error -- ask SV does this
useful/helpful for Them"** — a demo aid, not product copy. The rail itself is
partially hardcoded and parked in
`prompts/extra tasks/task-02-replacement-history-timeline.md`. Styled by
`.modal-timeline-note` (muted token, italic); delete with the rail rebuild.

## 2026-11-02 (user ruling A+A) — the popup's request facts are owner-only too

The `.ev-note` labels were fixed first; the same leak lived one click deeper.
Opening someone else's **amber (pending) block** still showed, in the shared
`openClassModal()`:

```
Requested At   02 Nov 2026, 07:00 PM
Requested By   Surayaini Binti Basri
```

…plus a vertical timeline whose first step (`Submitted 02 Nov 2026, 07:00 PM`)
repeated the same stamp. The **"View Full Request"** footer link had always been
requester-only — the two rows and the timeline were not.

**Ruling (user, A+A):** hide **both** rows from anyone but the record's owner, and
the owner keeps them. Implemented with one predicate in `public/js/ui-common.js`
`openClassModal()`:

```js
isRecordOwner = event.mine === true
    || event.lecturer === MockData.currentUser.name      // the class's own lecturer
    || event.requestedBy === MockData.currentUser.name   // the requester (parity with the footer link)
```

- owner → `Requested At` / `Requested By` rows **and** the Submitted timeline step;
- anyone else → no rows and **no timeline** (not a half-timeline with a blanked first step);
- **unchanged for everyone**: the class facts (subject, lecturer, cohort, students, room,
  capacity), the `Status: Pending` badge and the amber block itself — the status was
  already public through the colour.

Shared modal ⇒ the rule lands on **every** page that opens a pending block
(venue, cohort, student); my-timetable only ever shows own classes, so nothing
visibly changes there.

**Receipts** (`tests/venue-note-privacy.spec.ts`, read-only, demo DB never written):
as **5770** the amber popup has no `Requested At`/`Requested By` row and no
`Submitted` step, while the Lecturer row and `Status: Pending` remain; as **5425**
both rows read `02 Nov 2026, 07:00 PM` / `Surayaini Binti Basri` and the timeline
is present. Spec file 6/6 green, `venue-status-parity` 7 passed + 3 fixture skips.

## 2026-11-02 (user bug report) — the request notes are owner-only

**The leak.** Signed in as **staff 5770** (not the class owner), the venue page
still printed the request facts on someone else's block:
`(Pending since 02 Nov 2026)` on the amber make-up block and `(Proposed ⏳)` on
the conflict occurrence of **AMSE2003(P)** (class #40, lecturer Surayaini).

**Cause.** The 2026-11-02 `venue-status-parity` fix routed this page's block
notes through the shared `buildReplacementNote()` **without** the
`checkOwnership` option — chosen then to keep `(Replaced for …)` visible to
everyone, as the old hand-rolled arm did. That also un-hid the *request* notes,
which is new information another lecturer must not read off the room screen.

**Fix (one call site).** `buildReplacementNote(e, { checkOwnership })` with the
page's own ownership law:

```js
checkOwnership: ev => ev.mine === true || ev.lecturer === MockData.currentUser?.name
```

`mine` is the server truth this page already uses for borders and `Replace Now`
(the class's lecturer, and — on an amber block — the request's proposer), with
the cohort page's name fallback. Consequence, for consistency with
`/cohort-timetable` and `/my-timetable-ui`: **every** `.ev-note` on another
lecturer's block is now hidden, including `(Replaced for …)` and `(Cancelled)` —
the note is a fact about the class's own record, not room signage. The block
colour, the popup and the summary cards are unchanged for everyone.

**Receipt** (`tests/venue-note-privacy.spec.ts`, new, read-only, demo DB never
written — two logged-in contexts): as **5425** the amber block carries
`(Pending since 02 Nov 2026)` and the W14 block `(Proposed ⏳)`; as **5770** both
blocks render identically with `.ev-note` count **0** on each, zero page errors.

## 2026-11-02 (SDD `venue-status-parity` — the user's bug report) — the venue page finally reads the shared conflict-fact contract

**The report** (`prompts/BUG Investigation — Venue Timetable & Cohort Timetable.md`):
on the same week the venue page disagreed with `/my-timetable-ui` and
`/cohort-timetable` about a cancelled class, hid the date a request was
submitted, **deleted** a class that carried a proposal, and quoted a wrong
`Class Ref`. Root cause, in one sentence: the venue page hand-rolls its own
payload and its own block HTML, so it never read the shared
`LectureSessionCatalog` contract the other two pages read.

**The law (design §2): share the LAWS, not the builder.** The venue grid is a
slot grid, so it keeps its own builder — but every status/verdict now comes from
`factContext()` + `occurrenceFact()` (the same datum the timeline pages use), and
every block note comes from the shared `buildReplacementNote()`.

| Fixed | Before | After |
|---|---|---|
| **#1** pending note | `AMSE2003(P) B010 2:00 PM - 3:00 PM` | `… (Pending since 02 Nov 2026)` — byte-identical to the other two pages |
| **#2** cancelled class | `event-mine` (blue, "NORMAL", popup `Status: Normal`) | `event-conflict` (red) + `(Cancelled)`, tip `CANCELLED`, popup `Status: Cancelled` |
| **#3** the proposal's class | **absent** in its conflict week (W14 Thu) | `event-conflict` + `(Proposed ⏳)`, and it counts in `Occupied` again |
| **#5** `Class Ref` | `#34413` (a slot id) / absent on derived blocks | `#40` — the class id, same as my-timetable |
| **#6** request link | none | the shared `View Full Request` action |
| **#7** Cancel on a cancelled class | offered | hidden (the action is spent) |
| **#8** cancelled-on-a-holiday | vanished | renders `(Cancelled)` |
| **#9** `Total Slots` | `118` (silently dropped the held slots) | `118+2` — the user's `+` ruling, tail always shown (`+0` included) |
| **#11** cancelled hours | counted | **still counted** (the user's **A**) — only the look changed |
| **#12** `Replace Now` | `status === 'conflict'` heuristic (missed the holiday half) | the served `occurrenceFact` (the same rule as my-timetable) |

**The #3 root cause, precisely.** The W14-Thu holiday import zeroed that day's
rows, so the only way to materialise the occurrence is the derived-holiday pass —
and that pass `continue`d whenever `$handledPairs` contained the pair, where
`$handledPairs` = stamps ∪ (pending ∪ approved). A **pending** proposal therefore
deleted the block. The suppression law is now the timeline's law ④: only an
**exception + approved** pair (genuinely released) stays dark; a pending pair
renders `conflict` + `proposed`, a stamped pair renders `cancelled`.

**`Available` deliberately stays plain (`56`)** — it is already the POST-hold
bookable count (a held slot is never a green cell), so a `-` tail would subtract
the same slots twice (the user's ruling).

**Additive payload keys** (nothing renamed): `sessionId` (now on reserved blocks
too), `requestId`, `proposed`, `occurrenceFact`, `cancelledReason`.

**Receipts.** PHPUnit `VenueTimetableTest` **19/19** — three new locks: cancelled
renders + the hour still counts, the pending-proposal-holiday block survives with
`proposed`/`occurrenceFact = null`, and the reserved block carries the class
identity + request id. Full suite **295/295**. New read-only Playwright
`tests/venue-status-parity.spec.ts` **8/8 × 2** on the demo DB (never written — its
39 notifications are the user's own manual testing). Gates: pint · PHPStan 0.

## 2026-11-02 (user ask 2026-10-31) — the venue cards split Confirmed + Pending (`X+Y`)

**What changed (display only).** The **pending component here is "slots held by
PENDING make-up requests"** — the amber `cell-pending` family the grid already
renders:
- **Occupied** → `X+Y`: `X` = confirmed occupied rows (scheduled classes +
  approved replacements + the derived holiday-conflict blocks), `Y` = the
  week's pending-held rows.
- **My Teaching Classes / My Teaching Hours** → `X+Y`: `X` = your confirmed
  classes in this venue, `Y` = **your** pending make-ups landing here (one class
  per request + its live junction span × 0.5 h).
- **Total Slots** and **Available** stay **plain** — the split inside Occupied
  already tells the pending story.

**Server side (`app/Livewire/VenueTimetable.php`).** `$totalsByWeek` rows gain
**additive** keys: `pending`, `myPendingClasses`, `myPendingHours`. The existing
keys keep their exact values:
- the groupBy pass now ACCEPTS the `pending` bucket (it used to hit the
  not-initialised-key guard and silently drop those rows) but **returns before
  touching `total`/`available`** — Total Slots therefore keeps its pre-lane
  value (documented law: a pending hold is neither confirmed teaching nor
  bookable, so the only place it shows is Occupied's `+Y`).
- `myPending*` accrue in the reserved-slot second pass, in the `elseif` arm of
  the existing approved-mine branch (`! $isApproved && proposer = me`). A pending
  booking is **not** teaching, so it never enters `myClasses`/`myHours`.
- Nothing is re-derived from scratch: the occupied count still comes from the
  same single tally.

**Format law.** `X+Y` always, even when `Y = 0` (`48+0`). Same CSS class as the
cohort page (`.summary-value .sum-pending`, tertiary = the pending family per
§10.0) — one rule, both pages, no copy.

**Back-face descriptions** re-worded for Occupied + the two My cards; Total
Slots / Available unchanged verbatim.

**Receipts.** PHPUnit `VenueTimetableTest` **16/16** — the new
`test_totals_carry_the_confirmed_pending_split_keys` crafts a 4-row pending
reservation and asserts `pending` = the pending rows, `myPendingClasses` = 1,
`myPendingHours` = 2, and `total` = the non-pending rows (the frozen law).
Live: B006 reads Occupied `48+0`, My cards `0+0`, Total `120` / Available `46`
plain, tails at `rgb(219, 168, 0)`. Specs pinning the old exact strings were
relaxed to `X(+Y)?` patterns (`tests/venue-db.spec.ts`,
`tests/venue-timetable.spec.ts` TC38b).

**Not changed.** Which events are counted, the A&B "summary reflects the blocks
the grid shows" law, the approved-mine teaching accrual, and every existing
`totalsByWeek` key.

## 2026-11-02 (user minor-update, SDD-waived w/ user approval) — the always-visible venue-availability advisory in the Select-a-Session modal

**The ask (user, with the suggested copy):** the modal that follows the Book
button on `/venue-timetable-ui` (its subtitle = "Booking B010 · Tue, 10 Nov
2026 · 08:00" shape) must carry a clearly visible warning: the page checks
the **SELECTED VENUE only** — it does NOT check the user's own timetable or
the COHORT TIMETABLE, so a green (available) cell may still clash; verify
your timetable first.

**Mechanics:** `partials/ui-intent-session-modal.blade.php` gains a static
`.intent-advisory` group BETWEEN the conditional `#intentNotice` and the
Class-information pickers (no JS touched, zero logic change — the advisory
is plain markup). Theme.css: ONE new container class (`.intent-advisory`:
yellow border-left bar + warn-triangle icon, `--color-warning` yellow bold
CAPS head, `--color-error` bold risk line) and the shared `.notice-muted`
typography extended to the block's lines (`.advisory-line` selector added
to the existing rule — no duplicated declarations).

**Token/color map (rule 1 + rule 2 honoured):** yellow head + border =
`--color-warning` (the notice-guide's own token); red risk line =
`--color-error`; blue key terms SELECTED VENUE / COHORT TIMETABLE /
VERIFY YOUR TIMETABLE = the shared `.ge-keyword` (caps bold, primary);
AVAILABLE = the shared `.go-keyword` green caps (matches the grid's
available-green legend). No hex anywhere.

**Receptive colour pairs:** svg = the existing inline alert-triangle
(colour-flipped to warning). Uppercase comes from the keyword classes'
text-transform — the written copy stays sentence-case in source.

**Receipts (read-only playwright + screenshot, tmp spec deleted after):**
4/4 green — the advisory visible with all four required phrases; computed
head colour = rgb(212, 136, 15) (the warning token); the modal's Cancel
closes cleanly, nothing submitted, the demo DB stays blank (0 requests).
`composer run lint:check` ✓ `vendor/bin/phpstan analyse --memory-limit=1G`
✓ (0 errors). Screenshot: /tmp/opencode/intent-advisory.png.

---

## 2026-10-27 (user law, SDD class-cancel-2-working-day-window) — the Cancel window: 2 working days before today + ALL future
**Where this page is concerned:** venue-timetable — the classModal Cancel family (same wiring).

**The law (user, verbatim example):** today Mon 26 Oct → cancellable = the
22nd (previous Thursday), 23rd (previous Friday), the 26th (today), and
>= the 27th. The OLD S5 gate ("END datetime strictly in the future") is
SUPERSEDED by a DATE-grain window: cancellable iff the class DATE >=
(today − 2 working days) — the whole today stays cancellable even after
its end time; a today 9 AM class reads ALLOWED at 3 PM.

**Mechanics (public/js/ui-common.js — the shared CancelClass machinery
all three table pages serve):** `_cutoffDate()` = the getTodayMs-anchored
walk-back skipping Sat+Sun exactly twice (holidays NOT counted — the
documented assumption; the S4 holiday guard still blocks cancelling ON a
holiday independently); `isCancellable`'s S5 = the midnight strip
(`clsDateMs >= cut`); the S9/S6 shortfall hint re-keyed TWO-WAY ("This
class is outside the 2-working-day cancellation window." iff genuinely
pre-cutoff, else the generic fallback — an already-cancelled twin keeps
an honest word); the modal copy untouched.

**Spec receipts (tests/cancel-class.spec.ts):** S5 stays green VERBATIM
(the Sep-21 fixture is outside ANY window either law sets); S6 retires
with the honest skip (the end-crossing scenario is legal-by-design under
the window law); S17's skip comment re-keyed (the Oct-21 replacement
occurrence sits pre-cutoff); S4 unchanged. The user tests the new law
MANUALLY (their explicit directive — no new spec, no battery run).

## 2026-10-25 (user directive too-late-red-cells) — no-fit cells now READ as not-bookable: red at REST + a RED hover pill

**The law (user, 2026-10-25 via OpenCode's handoff):** venue cells marked
`.cell-available.cell-no-fit` ("Too late to book" — no-fit beyond the
booking lead time) were painted GREEN exactly like genuinely bookable
cells (only the hover wording differed) — users mistook them for slots
they could still book. Both surfaces now read error red:

1. **resting background** = `var(--color-error-container)` (the
   `.cell-occupied` red precedent);
2. **hover label pill** = `var(--color-error)` / `var(--color-on-error)`
   (the theme.css `.cell-available::after` pill shape mirrored with the
   error token pair);
3. the bookable `hover: brightness(1.2)` filter is NEUTERED on these
   (`filter: none`) — a not-allowed affordance must not glow.

**Where:** `venue-timetable.blade.php`'s page CSS block ONLY (the override
lives under the existing `.cell-available.cell-no-fit` label rule; tokens
only, no hardcoded hex). Untouched by law: the two-line label
'`Too Late\A to Book`' + `white-space: pre-line` + `cursor: not-allowed`
(already present), booking/click behaviour, the frozen 5-chip legend, and
`.cell-too-soon` (a different state with its own meaning).

**Receipts:** live probe (B006, W10): a no-fit cell renders
`rgba(198, 40, 40, 0.35)` at rest (`--color-error-container`), pill
`rgb(198, 40, 40)` / `rgb(255, 255, 255)`, content "Too Late\A to Book",
cursor not-allowed; a genuinely free cell stays green
`rgba(46, 125, 90, 0.35)` with the blue `--color-primary` pill; the
no-fit/pill dye only lives in the venue blade. specs (venue-book +
venue-db + venue-timetable + pages-parity, `--grep-invert "TC70"`)
72/72 green after one first-run summary-card flake (rerun green — not
this change: the T6 label-TEXT law is untouched); pint; phpstan-1G 0.

## 2026-10-25 (the user's two-line label directive) — "Too Late / to Book" breaks over two lines

The no-fit hover pill on the venue page went from the single line `Too
late to book` to the user's verbatim two-liner **`Too Late` / `to Book`**.
Mechanism (page blade only, no shared file): `--hover-label: 'Too Late\A
to Book'` plus `white-space: pre-line` on `.cell-available.cell-no-fit`
in the venue blade's page CSS — the shared `.cell-available::after` pill
inherits the white-space and honours the `\A` newline. Everything else
untouched: `cursor: not-allowed`, the 5-chip legend, the `Arrange ?`
label on free cells, booking/toast behaviour.

Receipt: temp visual probe (B110, last week) — the pill renders exactly
two centred lines inside the cell (screenshot eyeballed, then removed
with the probe); `venue-book` **9/9** green after T6 was re-pinned to the
new law — T6 normalises Chromium's CSS-serialised computed newline
(lowercase `\a`; `\A` and a literal newline are handled too) and asserts
`['Too Late', 'to Book']`; `venue-db` **5/5** green the same day (its
summary-cards walk was re-pinned to Available = 84, the probe-verified
value on a fully-future NORMAL week — the old 72 was holiday week W8's
number; ownership cards now assert 8/14 on normal weeks and 5/9 on W8);
pint + phpstan clean.

## 2026-10-25 (the user's hover-voice directive, parts C + D) — ME + CAPS join the cohorts

The event-block hover voice is now **`name · lecturer|ME · cohorts ·
STATUS`** — the user's written example: `Software Engineering · ME ·
DSF1(S1)G1 · NORMAL`. Own classes read **ME** (`e.mine`, server truth —
the same flag the block border uses), others' keep the staff name, cohorts
follow in the written order lecturer → cohorts, and the status word
renders CAPS via `.toUpperCase()` (part D). The cohort segment still
COLLAPSES for sessions without cohort data — never a '—' filler. This
builds on the cohorts segment added earlier the same day. Mirror kept in
sync: the venue design template's own cellRender writer (`isMine` hoisted
above the tip2 line, `cohTxt` falling back to `e.cohort` for mock events).
Receipt: live probe on B110 — own Operating Systems `ME · DFT2(S1)G1 +
DSF2(S1)G1 · NORMAL`, others' `Ellis Chieng · DFT2(S1)G1 + DSF2(S1)G1 ·
NORMAL`; `venue-intent-modal` 10/10 + `venue-db:156` (B005 hairline)
green solo; pint + phpstan clean. (The venue legend/summary specs are red
at BASELINE too — pre-existing, stash-run proof, see the cohort entry.)

## 2026-10-24 (SDD cohort-venue-replace-now — follow-up, user ask 2026-10-25) — the Replace Now styles PROMOTED to theme.css (the user's reuse ask)

**The ask (verbatim):** "why didnt it reuse the UI design Replace Now
button of page my timetable? id=btnReplaceNow, class=btn-replace-now".

**The honest receipt:** the lane DID reuse the class + id, but copied the
MARKUP from the venue page — which never carried the CSS (its button had
never rendered, so nobody needed styles there). The ONLY definition of
`.btn-replace-now` lived in my-timetable's page-local <style> block, so
the cohort + venue buttons rendered UNSTYLED (probe: padding 0 / radius 0
/ gray Arial 13px vs my-timetable's red pill) — the lane's own visibility
test couldn't see the difference.

**The fix (the promote-on-3rd-duplication rule, CodingMAIN §10.7):** the
verbatim my-timetable rule set moved to `public/css/theme.css` (the
canonical token source); my-timetable's local duplicate dropped. ONE
source, THREE buttons — the computed-styles parity receipt: bg
rgba(198, 40, 40, 0.35) (the --color-error-container family), 10px 20px,
radius 10px, 14px/500 on ALL THREE pages.

**Gates:** the two modal specs 11/11 combined; phpunit 258/258.

## 2026-10-24 (SDD cohort-venue-replace-now, user law) — the venue Replace Now actually MOUNTS + hands off the human week

**Three receipts in one pass (the user law: "Cohort page & Venue page
shud've Replace Now button too. for OWN Original Conflicted Class"):**

1. **THE BIG ONE — the button HAS NEVER RENDERED on this page.** The
   frozen class-modal-affordances T3 put `@include('partials.ui-class-
   detail-modal')` BEFORE the `@section('modal-footer')` — the shared
   partial's section-check ran with no section registered yet and rendered
   its fallback (Close only). Its own test never caught it: the assert
   `!r || display==='none'` accepts an ABSENT button. The include moved
   AFTER the section (the my-timetable/cohort order = the precedent).
2. **The handoff week off-by-one fixed: `currentWeek` → `currentWeek + 1`.**
   currentWeek = the 0-BASED index (currentWeekIndex()); the arrangement's
   `pinnedSessionPayload` validates the 1-BASED human week — the raw index
   meant a W2 row handed off `?week=1` (the WRONG pair) and a Week-1 row
   was a SILENT NO-OP (the `!week` guard ate index 0). The page's other
   flows already passed +1 — the button was the lone outlier.
3. **The derived-conflict rows carry `sessionId` now** (the holiday-
   conflict pass `VenueTimetable.php` ~:461 family): the event object had
   no sessionId → `goToReplacementFor`'s `!sessionId` guard swallowed the
   click on the very rows the user needs it for (verified: 5770's AMCS2093
   (P) B010 W14 Christmas-Eve row). Additive payload row, same contract
   as :249.

**The gate block unchanged** (own + the conflict status — the venue
payload bakes holidays INTO the status so no day-flag read is needed
here).

**Receipts:** `tests/cohort-venue-replace-now.spec.ts` venue row (B010 ·
W14 · own AMCS2093 (P) → visible → handoff `?week=14&from=venue-
timetable`) 6/6 ×2; class-modal-affordances 6/6 (its venue row still
asserts the healthy own cell keeps the button hidden — now it checks a
REAL button). Gates: pint · phpstan-1G 0 · phpunit 258/258.

## 2026-10-24 (SDD class-modal-affordances) — the venue modal carries BOTH restored affordances

**Two affordances land on the venue page's classModal:**
1. **The Cancel Class? button** (the same restore as the other two
   pages): the wiring at openModal + the twin-store bridge + the
   cancel-modal partial include + the footer section.
2. **The Replace Now button** (the user's option-2 add): for OWN
   occurrences with the conflict fact in the VIEWED week (the venue grid
   = week-scoped, the FACT-week-only law by construction), gate =
   (e.mine OR the bridged name compare) AND e.status === 'conflict',
   driving goToReplacementFor(event.sessionId, currentWeek,
   'venue-timetable'). The payload's events carry a NEW additive
   `sessionId` field (the grid's id = the SLOT id — the handoff needs
   the class_session id). Hidden for others' classes + healthy weeks.

**The currentUser bridge:** the venue blade lacked the
MockData.currentUser hydration (the ownership guard reads it) — the
ONE-LINE hydrate added.

Receipts: the browser rows (own -> cancel present + Replace Now hidden
on healthy own cells; others -> neither). The conflicted-ownership
browser row = the honest skip receipt (the deck's own-conflict rows =
the B005 family only — covered by the DB specs + the ghost machinery).

## 2026-10-24 (SDD venue-restrictions-enforcement) — the Select-a-Session pool rides the enforced module matrix

**The law (user decisions 2026-10-24, encoded as data in
`LectureSessionCatalog::ruleMap()`):** networking subjects
(AMIT2033/BMIT2154/BMIT3084/AMIT2034) gain **additive lab access for L/T**
(ordinary R1 rooms stay) + the B006 L/T widening; **R6's FOCS-only gate**
(DFT/DSF/RSD allowed, RAF/RBU never) and **R2's no-Diploma rule compose on
top for EVERY session type** — the widening never reaches past them. No
migration (Q6 — both `allowed_session_types` columns byte-identical;
the gate keys on the ROOM CODE; `ruleMap()` = the sole authority at all
three layers).

**The receipt:** `sessionAllowedForVenue()` upgraded in PLACE (no
signature change) — `VenueTimetable::intentSessionOptions` serves the
pool with the new matrix via the same call site. Receipts:
EnforcementProducerPoolTest (the conflicted networking L enters a lab
pool / non-networking L stays absent / the B005 pool stays empty for D*
cohorts); EnforcementEngineValidateSlotTest (the OCC-time rows + the
byte-compat null-session row + the fail-closed degrade fixture);
SessionAllowedForVenueMatrixTest (the spec's 14-row truth table +
capacity-ignored). Demo-deck note: the browser-level modal row is
BLOCKED (no conflicted networking-L occurrence exists on the demo deck —
never invented).

The silence law: NO copy/flag/legend changes anywhere (the user's
"silently allow"; the b005-diploma-conflict family stays byte-identical).

## 2026-10-24 (the user's keyword-voice UI directive) — the not-enough-room notice tail

The `pick a cell with enough free room beneath it.` tail (the cell-gap
notice's guide line) is shortened to **"Not enough room below — pick a Free
Cell."** and joins the keyword-voice family: `Free Cell` = CAP + bold + token
green (`--color-on-success-container`), inline span inside the existing
`noticeHtml()` guideTail slot (already `innerHTML` — no mechanism change on
this page). Same meaning = same look as the arrangement's twin toasts
(same date). No test locks this string. Receipts below.


## 2026-10-23 (the user's wording corrections + the chip staleness fix)

The user's live report + corrections:
- **The staleness fix (root of his "B005/B006 = Computer Lab" sighting):**
  the arrangement's chip fill ran ONCE at boot — a venue switch left the
  chips stale (my probes re-freshed every load and saw correct values, so
  they masked it — the boot-only pass held until a dd switch. A hook named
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
    For LECTURE." (the user's CAP / no-s convention applied).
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


# Changelog — Venue Timetable UI

## 2026-10-23 (SDD week-memory-until-logout, user law 2026-10-20) — the venue's week memory becomes session-scoped (no new wiring)

The venue's `weekNav.load()` (:766, wired since the 2026-10-09 venue SDD)
becomes stamp-scoped by the shared mechanism alone — the ctor gains ONLY
the options `(…, { sessionScoped: true, loginStamp: @json(session('login_week_stamp')) })`,
its storage key `venueTimetableWeek` stays, and the memory lives at
`weekmem-venueTimetableWeek@<login_week_stamp>` in **sessionStorage**
(the old localStorage slot is retired from this page's reads). Contract:
a fresh visit in-session stands on the client's `currentWeekIndex()`
(the U2a today family — unchanged default), prev/next/select/today
saves this page's own version, a revisit resumes it, and every fresh
login's new stamp makes the previous session's key inert. ui-regression
TC-2.x venue row updated per design D5: the assert now reads the session
key family (`weekmem-venueTimetableWeek@…` in sessionStorage — the write
must exist; unauthenticated arrivals keep the documented 2026-10-08
guest-bounce class). Receipts: M4 (fresh visit = today; revisit resumes
its own version, +1 after the nav) ✓ — `week-memory-until-logout.spec.ts`
8/8; pint ✓ · phpstan-1G 0 ✓ · phpunit 230/230 ✓.

## 2026-10-20 (SDD venue-cross-week-handoff — user report + user-approved) — the cross-week handoff threads the occurrence week

The intent-session dd's picked row carries its OWN occurrence week
(`data-week`, e.g. `8`) — `confirmIntentSession` now passes it and
`bookVenueWithSession` writes the URL `&week=` from the ROW's week
(fallback `currentWeek + 1` keeps `week:''` rows byte-for-byte; the
pre-select path — `chooseSession(first)` marks `.active` — threads too).
`&week=` now means what `pinnedSessionPayload` always assumed: the
pinned occurrence's week; `&date`/`&time` stay the slot's landing facts.
User repro (B111, W7 view, Tue 03 Nov 13:00, pick `(L) W8, Mon, Nov 9 .
11:00 ~ 13:00`): the URL `&week=8` (was `7` — the phantom pair `{97,7}`)
and the strip reads `Week 8 · Mon, Nov 09 2026 · 11:00 AM–1:00 PM @ B110`.
Same-week picks compose today's exact URL (byte parity; A6's shape-regex
and U2a-T3 stay green). Honest residual: a cross-week pick of a
NON-earliest occurrence still gets its arrival pin re-written by the
T18 auto-pin to the module's earliest conflict until
`session-arrival-pin-guard` lands (the parallel change; the two stack).
No server edit — `pinnedSessionPayload` already reads `week` verbatim.
## 2026-10-20 (T23, user-diagnosed + user-approved) — the PH rows' grid overflow dead

The cellRender's holiday branch swallowed the span−1 continuation cells
(event null → the `!(info && info.occupied)` guard now lets them fall
through to `display:none`) — holiday rows total `hours.length` again and
the realigned blocks sit on their true time columns. The guard covers all
three ownership cases in one conjunct (mine / others' / the derived family,
which all leak identically). Verified live: every row paints 23 = the
header at B110/W8 + B009/W14; the empties keep the PH cells.
## 2026-10-20 (SDD occurrence-week-pin-truthfulness T20–T22) — the PH days at every venue render the real conflict rows

The venue page's PH-gobble branch hides every non-mine event at a holiday
family (the cell-render's offday pass); the REAL truth: the holiday-adjacent
imported rows (W14-Wed-B009 families) + the recurrence-derived rows for the
skipped weeks (W8-Mon, W14-Thu). The payload's DERIVED pass builds conflict
rows from the recurring sessions (venue-keyed + day-keyed; the stamps + the
live requests own the handled pairs; the imported row wins the de-dupe),
and the cell-render's PH branch renders them — OWN = the loud 3px red,
OTHERS = the red hairline; Sundays stay frozen. The summary's basis stays
slot-counted (the fair family). The demo-DB sanity: no writes; the rows
were already imported by the seed (W14-WED B009's 6-row family) — the DERIVED
rows only surface when the import skipped the week.
## 2026-10-20 (SDD lh-l-only-revert) — the dd's hosts sentence splits

The `hosts Lecture (L) sessions only.` phrase re-lands for the halls
(the T row narrows back); the tutorials keep `hosts Tutorial (L/T)
sessions.`; labs unchanged. `venueTypeWording` now answers per key.
## 2026-10-20 (SDD last-visit-dd-memory) — the venue dd's last visit auto-lands

Arrivals WITHOUT an explicit `?venue=` land the remembered venue (the
dd's real `onSelect` artifacts; the URL stays the SSOT — an explicit
`?venue=` always wins). The `servedVenues` const hoists beside the guard
(one const, two consumers). NEVER keyed on the mock identity: the page
seeds the REAL staff id (the mock `'5770'` leak closed).
## 2026-10-20 (user report #13 redo) — the pending popup's Requested At/By rows REAL

The venue page's Slot Details modal showed `Requested At —` / `Requested By —`
for pending replacements: its reserved-pass events never carried the keys.
The payload now carries `requestedAt` (MYT — the mapper's `stampDisplay`)
+ `requestedBy` (the proposer's name, eager-loaded). The my-timetable +
cohort-timetable pending rows also switched the UTC raw stamp to the same
MYT form (the timeline trait's `requestedAt` line) — the SAME `20 Oct 2026,
12:48 PM` shape across pages/mapper rows.
## 2026-10-19 (SDD occurrence-week-pin-truthfulness, F5) — the venue page's Original rows carry the real payload keys

The reserved-pass events gain `originalVenue` / `originalVenueName` /
`originalStartTime` / `originalEndTime` (the classDetails modal's Original
rows already key these names; this page's popup now serves them from the
REAL payload instead of the landing-clock fallback). Both statuses by
construction; the `classSession.venue` eager-load lands with them.
## 2026-10-19 (SDD lt-venue-capacity-rule) — the producer pool widens with the map

The Select-a-Session pool widens automatically (its rule reads the L/T dual
row): an L class in a tutorial room is now bookable INTO that venue (the
AMSE2003 @ B100 case; receipt-tested in `LtVenueCapacityRuleTest`). The
zero-fit notice's wording folds into the shared `venueTypeWording()` helper
(promoted to ui-common.js) with the 'only' suffix kept for P rooms.
## 2026-10-19 (user directive) — the dd's Favourites & Recent groups commented out

The shared `VenueDropdown`'s type column skips the `★ Favourites` and
`Recent` expandable rows (both dropdown consumers — this page and
replacement-arrangement — render only Types). Commented, not deleted: the
storage helpers + `_buildUnitColumn` stay for an easy restore.
## 2026-10-19 (user report) — summary cards read the grid's truth

**Available** counted the DB-state free rows even when the week sits inside
the min-3-working-days window (B002 W5 rendered too-soon cells but the card
said 118). The card now equals the rendered `cell-available` count — a
single counting point at the cellRender's free branch, so the number can
never disagree with the cells on screen (too-soon, offday and PH cells
excluded; the今天 line ⛔ unchanged).

**My Teaching Classes / Hours** skipped the viewer's own APPROVED
replacement (its slots are reserved rows — the old occupied-only counter
never saw them; real B002 W5 said 0/0 while a replacement block rendered).
The server now keys the My-Teaching counting on the time_slots passing AND
the viewer's own approved requests' live-junction span (class + span × 0.5 h).
## 2026-10-19 (user request) — the blue replacement block + the (Replaced for …) note

The venue page's own event builder: the approved request's block picks the
new `.event-mine-replacement`/`.event-others-replacement` classes (blue,
ownership borders 3px/0.5px) and renders `(Replaced for <original date>)`.
Its payload remarks re-keyed to the ORIGINAL class's own date (the same
semester-start + request week + session day formula the timeline trait
consumes) — the note read 24-Dec-2026 instead of the landing-week date.
## [2026-10-10] Event-blocks rewrite: two-axis language, 4-item legend, PH own-class red (SDD venue-event-blocks-db)

After merging `upstream/fjing` (`f8b35a2`, 12 commits — the frozen venue design), the DB-backed Livewire page (`App\Livewire\VenueTimetable` + `venue-timetable.blade.php`) was rewritten from status cells (`.vt-cell-*`) to the cohort-style **event blocks**. READ-only v1 unchanged: no Book button, no cancel modal (write path = Slice B).

### Page changes
- **Two-axis block language (§10.0)**: colour = status, border = ownership (3px thick = viewer's own classes, 0.5px hairline = others'). The page now drives the shared grid engine in `cellRender` mode (upstream mock pattern) — free slots stay honest green, occupied continuation slots collapse, blocks carry `event-mine` / `event-others` / pending & conflict pairs.
- **Legend 7 → 4 items** (frozen design): Available / Normal (`event-normal`) / Pending (`event-pending`) / Conflict / Public Holiday (`event-conflict`) + the ownership hint line ("thick border (3px) = your classes · thin border (0.5px) = others'"). Guide-block slot-colour bullet rewritten to the same language.
- **PH-day own-class exception**: the viewer's OWN classes on public-holiday days render loud red (`event-conflict` — "your class won't run"); everyone else's stay empty `PH` cells. Sundays always empty. Reachable against real data (W8 Mon, W14 Wed/Thu).
- **Tooltip contract**: `data-tip2` = `lecturer · status` (`eventStatusLabel`, holiday-aware); theme.css `::after` composes the rendered tooltip `name · lecturer · status`.
- **Summary semantics fix**: Available now **excludes Sunday and public-holiday slots** (they can't be booked — the old totals counted holiday rows as Available while the legend tip said otherwise). Cards kept: Total (120) / Available / My Teaching Classes / My Teaching Hours / **Occupied** (`#sumOccupied` — deliberate deviation from upstream's "Unavailable"; read-only page counts what's booked). **Deviation note**: My-Teaching counts the viewer's own PH-day blocks (they render as red blocks), unlike upstream's offday-skip — grid-faithful by design.
- **Venue dropdown**: B006 (CiscoLab) now reachable under **Lab** (3 categories — merged `_typeOf` folds CiscoLab into Lab); room options carry full-name `data-tip`s.
- Booking stays out: the Slice-B hint line remains; no fabricated pending/conflict data (conflict stays derived — B005 AMIT2034).

### Verification
- phpunit 130/130 · phpstan 0 · lint clean · venue-db 5/5 (4-item legend, block classes, PH cells, B005 conflict both sides, dropdown cascade) · timetable-wiring · nav-identity · records-intact (101 sessions / 38640 slots unchanged across the merge).

---

## [2026-10-09] B005 diploma-cohort conflict — derived flag, owner-gated (SDD b005-diploma-conflict)

First enforcement of `VENUE-RESTRICTIONS.md`: the audit's single violation (AMIT2034 P, Wed 11:00–13:00, B005, combined DFT+DSF diploma lecture) now renders as a **schedule conflict needing replacement**. Derived at render time — no DB mutation, the 3-state slot machine (FR 4.11) is untouched.

- **Conflict derivation** (`venueRestrictionConflict()`): venue `B005` AND any cohort's programme starts with `D` → event `status: 'conflict'` on every page.
- **Owner-gated rendering**: the owner's block is loud striped red (`event-conflict` — "needs YOUR action"); other viewers see quiet red (`event-public-holiday`), matching the legend's Your/Others Conflict split. The shared modal shows "Scheduling conflict — needs attention". No replace button — the write path is Slice B.
- Venue eager-load gained `classSession.venue` (N+1 avoidance); conflict outranks slot-pending/normal per the twin-merge severity map.
- Verified: phpunit 129/129 (845 assertions; +6 conflict tests) · phpstan 0 · lint clean · venue-db 4/4 (live Daniel-5652 owner view) · timetable-wiring 5/5 · nav-identity 3/3.

---

## [2026-10-09] Post-merge design parity: 7-item legend + ownership cards (SDD merge-upstream-ui-2026-10)

After merging `upstream/fjing` (`e7f8036`, 21 commits — the 2026-10-09 UI batch), the DB-backed Livewire page (`App\Livewire\VenueTimetable`) was adapted to the post-merge venue design. READ-only v1 unchanged: no Book button, no cancel modal (write path = Slice B).

### Page changes
- **Legend 4 → 7 items** (upstream parity): Available / Your Classes / Others' Classes / Others' Pending / Your Pending / Your Conflict (`event-conflict` swatch) / Others' Conflict. Swatch colours match the real grid cells (`.vt-cell-*`); Available tip stays honest ("Free slot…", no "click to book").
- **Summary cards**: Pending card (always 0 in v1 data) replaced by **My Teaching Classes** (`#sumMyClasses` — viewer's session rows, each class counts separately) and **My Teaching Hours** (`#sumMyHours` — viewer's occupied slots × 0.5 h, trailing `.0` stripped). Total / Available / Occupied kept.
- **Twin-merge (defensive)**: same venue+day+start events collapse into one block by severity (conflict > pending > replacement > normal), cohorts joined, students summed — impossible in v1 data (partial unique index); unit-tested via reflection.
- **`statusClassFn` gains the `conflict → event-conflict` contract** (unreachable in v1 — no fake data).

### Verification
- phpunit 123/123 (829 assertions; +ownership-cards and twin-merge tests) · phpstan 0 · lint clean · venue-db 3/3 (live `4288` ownership check: B006 W1 → 8 classes / 14 h) · timetable-wiring 5/5 · nav-identity 3/3.
- Upstream auth-free mock specs are N/A on fedora's auth-first real-data routes (see SDD review-log erratum).

---

## [2026-08-31] Sync upstream/fjing UI refactor (merge fd8c403)

Merged `upstream/fjing` (267 commits `cfc1bb1..f44cc5c`) into `fedora-backend`; brings the full upstream SDD implementation (4becd3f) of this page to this PC. **New page on fedora-backend** — route `/venue-timetable-ui` smoke-tested 200. Playwright e2e spec arrived too; `@playwright/test` added as devDependency — browsers not yet installed on this PC (`npx playwright install` pending, deferred to Phase 2 wiring).

### Files Changed
- `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php` — **theirs**
- `tests/venue-timetable.spec.ts` — **theirs** (575-line Playwright spec)
- Shared: `theme.css`, `ui-common.js`, `mock-data.js`, `layouts/ui-template`, `partials/ui-nav-bar` — **theirs**

---

## [2026-08-15] Detail modal: status description as its own row

Added a **Status Description** row ("Replacement request awaiting approval" / "Class booked for this venue") separate from the Status badge.

#### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| `openModal()` | Updated | Split `Status` and `Status Description` rows. |

---

## [2026-08-15] Detail modal refinements: gray × close, split rows, status badge

### Summary

- **Close button** — normal gray `×`; removed header `modal-status-badge`.
- **Split rows** — Subject Code/Name, Start/End Time split; status as badge row with brief description.

### Files Changed

#### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| Modal shell | Updated | Removed header `modal-status-badge`. |
| `openModal()` | Updated | Split rows, badge status + description. |

---

## [2026-08-15] Detail modal redesign + fix (was never opening)

### Summary

- **Fix**: the Booked-Class detail modal opened with `.classList.add('open')` but only `.modal-overlay.show` is styled — the modal never displayed. Now uses `DetailModal` (`.show`).
- **Redesign**: converts the static `modal-field` rows to the shared `DetailModal` "Detail Sheet" (identity header, single flat group, definition rows without per-row borders). Same data (Course/Name/Lecturer/Venue/Cohort/Time/Status/Remarks).

### Files Changed

#### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| Modal shell | Updated | Body emptied (JS-generated now). |
| `openModal()` | Rewritten | Uses `DetailModal.render`; fixed `.open` → `.show`. |
| `closeModal()` | Updated | Uses `DetailModal.close()`. |

---

## [2026-08-15] Page-specific summary card descriptions

### Summary

Added page-specific `description` text to each summary card (Total Slots / Available / Pending / Unavailable) instead of relying on the shared generic descriptions in `ui-summary-bar`.

### Files Changed

#### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| Summary bar cards | Updated | Each card now passes a page-specific `description` (e.g. Unavailable = "booked class, Sunday, or public holiday"). |

---

## [2026-08-15] Summary: Sunday + Public Holiday folded into "Unavailable"

### Summary

The venue summary previously had an "Occupied" card while Sunday (`.cell-sun`) and Public Holiday (`.cell-ph`) cells were not counted at all — so `Total` did not cover the whole grid and the labels were misleading. `Occupied` + `Sunday` + `Public Holiday` are all "cannot book this slot", so they're now grouped under a single **Unavailable** card.

New cards: **Total Slots**, **Available**, **Pending**, **Unavailable** (= Occupied + Sunday + Public Holiday). `Total = Available + Pending + Unavailable` now exactly equals the grid cells. Legend updated to Available / Pending / Unavailable with a tooltip explaining the grouped reasons.

### Files Changed

#### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| Summary bar cards | Updated | Replaced "Occupied" card with "Unavailable"; `valueId` `sumOccupied` → `sumUnavailable`. |
| Legend bar items | Updated | "Occupied" → "Unavailable" with tip `Cannot book — slot is booked, Sunday, or public holiday`. |
| `updateSummaries()` | Updated | `unavailable = occupied + sunday + ph`; `total = available + pending + unavailable`. |

---

## [2026-08-15] Summary stats now match the rendered grid (accurate counts)

### Summary

The summary cards were inaccurate in two ways:
1. **Occupied/Pending** counted event objects, not hour slots — a 3-hour booking showed as "1" instead of the 3 cells it occupies on the grid.
2. **Available** only counted Monday–Friday (`di < 5`), while the grid also renders Saturday as a working day, so `Total`/`Available` under-counted.

Now `updateSummaries()` counts exactly the cells the grid renders (`.cell-occupied`, `.cell-pending`, `.cell-available`), so the cards always match the timetable — including overlapping bookings from multiple cohorts that share an hour slot. Falls back to 0 when no venue is selected.

### Files Changed

#### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Location | Change | Detail |
|---|---|---|
| `updateSummaries()` | Rewritten | Counts rendered `.cell-content` cells (`occupied`/`pending`/`available`) directly from the `.timetable` DOM instead of re-deriving from `events`; this handles overlapping bookings and all working days (incl. Saturday). |

---

## [2026-08-13] Legend bar background fix

### Summary

Legend bar now has `background: var(--color-surface)` so swatches render on the same surface as timetable cells, ensuring color consistency.

### Files Changed

#### `public/css/theme.css`

| Timestamp | Location | Change | Detail |
|---|---|---|---|
| 2026-08-13 | `.legend-bar` | Updated | Added `padding`, `background: var(--color-surface)`, `border`, `border-radius` |

---

## [2026-08-13] OOP Refactor: Align cell-available with shared theme.css

### Summary

Removed duplicate `.cell-available` + hover CSS (now in `theme.css`). Simplified `.cell-content.cell-occupied` to remove redundant positioning (inherited from `.cell-content` in theme.css). Updated JS to wrap available cells in `.cell-content` class for consistency with replacement-arrangement.

### Files Changed

#### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-13 | Lines 470-482 | Removed | `.cell-available` + hover (now in theme.css via `.cell-content` + `.cell-available`) |
| 2026-08-13 | Lines 485-495 | Simplified | `.cell-content.cell-occupied` — removed `position: absolute; top/left/right/bottom: 0;` (inherited from `.cell-content`) |
| 2026-08-13 | Line 1208 | Changed | `div.className = 'cell-available'` → `'cell-content cell-available'` |

---

## [2026-08-13] Phase 3 UX Enhancement: Legend Tooltips

### Summary

Added hover tooltips to all legend items describing each status.

### Files Changed

#### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-13 | Lines 634-639 | Added | `tip` property to each legend item |

---

## [2026-08-13] Phase 3 UX Enhancement: Shared Legend Bar

### Summary

Replaced inline legend with shared `ui-legend-bar` partial using `$items` parameter.

### Files Changed

#### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-13 | Lines 632-649 | Replaced | Inline legend → `@include('partials.ui-legend-bar', ['items' => [...]])` |
| 2026-08-13 | Line 634 | Changed | Legend swatch: `var(--color-primary)` → `var(--color-success)` |
| 2026-08-13 | Line 476 | Changed | `.cell-available` background: `var(--color-primary-container)` → `var(--color-success-container)` |

---

## [2026-08-13] Phase 3 UX Enhancement: Collapsible Guide Block

### Summary

Added an expandable guide block with page-specific workflow instructions.

### Files Changed

#### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-13 | Lines 546-555 | Added | `@include('partials.ui-guide-block')` with 5 workflow tips |

---

## Files Changed

### `resources/views/ui-design-templates/venue-timetable-UI-design-template.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-09 | — | Created page | New Blade template with venue dropdown, week picker, timetable grid, legend bar, summary cards, modal |
| 2026-08-09 | `@section('page-styles')` | Page-specific CSS | Venue dropdown, filter bar, segment toggle, venue type filter, booking banner, tab toggle, history panel, hint text, error banner, toast, print button, available tooltip, booked modal, keyboard hints, no-match banner, responsive styles |
| 2026-08-09 | `@section('content')` | HTML structure | Page header with print button, booking banner, error banner, no-match banner, venue + week picker, tab toggle, filter bar (time range + venue type), history panel, grid wrapper, hint text, legend bar, summary bar, empty state, mobile card list, detail modal, available tooltip, toast |
| 2026-08-09 | `@section('page-scripts')` | Render logic | State variables, week data builder, URL params reader, init function, venue dropdown builder (with recent/favourites), venue change handler, week nav, tab toggle, filter logic, venue events getter, timetable grid builder, mobile card builder, summary updater, modal (booked class), available tooltip, keyboard navigation, favourites localStorage, recent venues localStorage, state persistence, toast notification |

### `routes/web.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-09 | After `request-approval-ui` route | New route | Added `Route::get('/venue-timetable-ui', ...)` returning view `ui-design-templates.venue-timetable-UI-design-template` |

### `resources/views/partials/ui-nav-bar.blade.php`

| Timestamp | Location | Change | Detail |
|-----------|----------|--------|--------|
| 2026-08-09 | `$items` array | Nav item | Added "Venue Timetable" as 6th nav item with key `venue-timetable` and href `/venue-timetable-ui` |

### Design Updates (SDD enhancements)

| Timestamp | Change | Detail |
|-----------|--------|--------|
| 2026-08-08 | URL params support | Read `code` and `cohort` from URL when coming from My Timetable flow |
| 2026-08-08 | Booking banner | Show "Booking for: BMIT5555 — RSD3G2" when `code`+`cohort` present |
| 2026-08-08 | Code/cohort passthrough | Pass `code`+`cohort` through when "Book Now" is clicked |
| 2026-08-08 | Advanced features | Added: venue favourites, booking history, time/venue type filters, quick book shortcut, recent venues |
| 2026-08-09 | Skeleton loading | `withSkeleton()` on venue change, standard pattern |
| 2026-08-09 | Empty states | Hint text for no classes, no-match banner for filter |
| 2026-08-09 | Error handling | Error banner for MockData failure, toast for slot taken |
| 2026-08-09 | Print button | Disabled printer icon in header with "Coming soon" tooltip |
| 2026-08-09 | Booking history | Tab toggle for Current Week / Past 4 Weeks with history panel |
| 2026-08-09 | Quick book (B3) | Keyboard shortcut B on focused available cell |
| 2026-08-09 | Keyboard nav | Arrow keys, Enter, Escape navigation on grid |
| 2026-08-09 | Mobile view | Card layout for booked/available slots on ≤768px |
| 2026-08-09 | Tablet view | Reduced grid density on 769px–1024px |
| 2026-08-09 | UI Polish (A1) | Print icon moved to rightmost of semester-bar |
| 2026-08-09 | UI Polish (A2) | Timetable design matched to replacement-arrangement |
| 2026-08-09 | UI Polish (A3) | Favourite star changed to separate button (36px) with better touch target |
| 2026-08-09 | UI Polish (A4) | Morning/Afternoon labels now show time ranges (8AM–12PM / 1PM–6PM) |
| 2026-08-09 | UI Polish (A5) | Added booking hint banner: "Click any green slot to book this venue" |
| 2026-08-09 | Bug Fix (B1) | Venue type filter now actually filters venues in dropdown |
| 2026-08-09 | Bug Fix (B2) | Morning/Afternoon filter now hides all cells outside range (including holiday/Sunday) |
| 2026-08-09 | Bug Fix (B3) | Holiday/Sunday cells now show lock icon + "Holiday"/"OFF" label |
| 2026-08-09 | Bug Fix (B4) | Today button now works (initTodayBtn() called in DOMContentLoaded) |
| 2026-08-09 | Bug Fix (B5) | Tooltip only shows for cells matching current time filter |
| 2026-08-09 | Bug Fix (B6) | Mock data made more distinct with events in B014, B015, B016 |
| 2026-08-09 | UX (C1) | Past 4 Weeks changed from tabs to collapsible details element |
| 2026-08-13 | `@section('page-styles')` | macOS-style update (Phase 4) | Removed ~48 lines of duplicate modal CSS (`.modal`, `.modal-header`, `.modal-title`, `.modal-status-badge`, `.modal-close`, `.modal-body`, `.modal-field`, `.field-label`, `.field-value`, `.modal-footer`, `.btn-close-modal`, `#eventModal.modal-overlay`) — all now served by `theme.css`. Standardized border-radius: `fav-btn`, `segment-toggle`, `venue-type-btn`, `print-btn`, `booking-hint`, `no-match-banner button` 6px→8px; `history-status`, `venue-event-status`, `btn-book`, `error-banner button` 4px→6px. Standardized shadows: `venue-type-dropdown`, `toast-notification`, `available-tooltip` → layered `0 4px 16px rgba(0,0,0,0.12), 0 1px 4px rgba(0,0,0,0.06)`. Fixed hardcoded `#fff` → `var(--color-on-primary)` in `segment-toggle button.active`, `btn-book`, `no-match-banner button`. Added `:focus-visible` rings to `fav-btn`, `segment-toggle button`, `venue-type-btn`, `print-btn`, `btn-book`, `error-banner button`, `no-match-banner button`. |
| 2026-08-13 | `public/css/theme.css` (shared) | macOS table fix | `.timetable`: `border-collapse:collapse` → `separate` + `border-spacing:4px`; removed 1px cell borders; hover uses `var(--color-surface-variant)`; removed zebra striping. `.badge` border-radius 6px→8px. |
| 2026-08-13 | `public/css/theme.css` (shared) | CSS tooltip + legend refactor | Added `[data-tip]` CSS tooltip system (above element, inverse-surface bg, arrow, opacity transition). Legend bar: `flex-direction: column`, hint moved to top-left above swatches. Legend swatches use container tokens matching cell backgrounds. Legend bar has `background: var(--color-surface)` for consistent rendering. |
| 2026-08-14 | `buildTimetable()` | OOP refactor | Hand-built `<table>` replaced with shared `buildTimetableGrid({cellRender})` from ui-common.js. cellRender handles holiday/Sunday (cell-ph/cell-sun), event/occupied (cell-pending/cell-occupied), available cells + booking tooltip + mobile available cards. |
| 2026-08-14 | `prevWeek/nextWeek/selectWeek`, today btn | WeekNavigator delegation | Local nav logic replaced with `weekNav.prevWeek()/nextWeek()/selectWeek()` + `currentWeek` re-sync. Today button now uses `weekNav.initTodayBtn()` (class jumpToToday) + persist listener. |

## [2026-10-03] Disabled print icon on the week-nav toolbar

Shared `ui-week-nav` gained an opt-in `'showPrint' => true` arg rendering a printer icon-button
(inline SVG, `.print-btn` in theme.css), right-aligned at the toolbar edge via `margin-left: auto`.
Enabled stub: click fires the shared `toast.show('Printing is coming soon')` bottom-left toast bar;
`title="Coming soon"` native tooltip on hover. No JS beyond the one-liner onclick.

Venue Timetable renders its own identical hand-placed button (`.print-btn`, inline
`margin-left:auto`, same toast onclick) instead of the partial arg — the page's `showPrint` stays
off so exactly one button renders per page.

Venue Timetable renders its own identical hand-placed button (`.print-btn`, inline
`margin-left:auto`) instead of the partial arg — the page's `showPrint` stays off so exactly one
button renders per page.

## [2026-10-03] Book offered only when the slot can fit a booking

The venue page advertised "Book" on cells too late in the day for the arrangement page's
4-slot booking span (e.g. 18:00) — users landed straight into the conflict state. Cells where
start + BOOK_SPAN (= 4 half-hour slots, matching the arrangement's default MAX_SELECTION) would
run past day end now carry .cell-no-fit: hover label "Not bookable" + not-allowed cursor, and
clicking shows an explanatory toast ("A booking needs 120 minutes — not enough time left in the
day.") instead of the Book tooltip. Fitting cells behave exactly as before. Also: the page's
week position moved to its own localStorage key ('venueTimetableWeek'), so browsing the
replacement-arrangement grid no longer jumps this page's week. 0 console errors.

### Follow-up: a fresh Book click resets that booking's sticky memories

If a slot's auto-select was previously discarded (bookingIntentCancelled) or its reminder
dismissed (bookingIntentDismissed), re-booking the SAME slot from the venue page now clears
those keys before navigating — a fresh Book click is a fresh intent, so the banner shows and
the auto-select fires again. Other bookings' memories are untouched.

## [2026-10-03] Round-2 fixes: Class Details on desktop + tooltip staleness + keyboard

1. **Class Details modal was unreachable on desktop**: occupied/pending cells had no click
   listener (openModal was wired only to the mobile cards). Desktop cells now open the modal
   (cursor pointer, focusable, aria-label), keyboard focus tracked.
2. **Book tooltip went stale across week/venue switches**: the tooltip survived grid rebuilds
   still offering the old date/venue. buildTimetable now dismisses it on every rebuild.
3. **Keyboard B shortcut needed arrow-key navigation first**: clicking or focusing a cell now
   sets the tracked cell, so B works after click/Tab too.

Verified: occupied/pending modals on desktop, tooltip dismissal on week + venue change,
B-after-click, plus the venue-side regression set — 0 console errors.

## [2026-10-03] Round-3 fixes: mobile card list finally visible + keyboard reaches booked cells

1. **Mobile card list was built but never shown**: buildTimetable hid #mobileCardList and nothing
   re-showed it — 100+ cards (booked classes AND bookable slots) were dead markup at phone widths
   while the 7×22 desktop grid squeezed into 356px with no scroll. The list now reveals after
   every rebuild when cards exist (media-query aware), #timetable hides on ≤768px via
   body[data-page] scoped CSS, and a resize listener keeps both honest without a rebuild.
2. **Keyboard dead-end on booked cells**: occupied/pending cells are focusable (round 2) but
   arrows/Enter did nothing on them. Arrow navigation now walks ALL focusable cells; Enter on a
   booked cell opens its Class Details modal (Enter on available cells still opens the Book
   tooltip; B stays available-only).

Verified: card list on mobile (B103 booked cards + B002 bookable cards), week change re-render,
desktop unaffected, Enter/arrow/B keyboard paths, resize both directions — 0 console errors.

## [2026-10-04] Round-4 fixes: stale keyboard cell + venue guard

1. **B shortcut used a detached cell**: focusedCell survived grid rebuilds — B after a week/venue
   switch opened the Book tooltip from the old cell. buildTimetable now clears it (mirroring the
   tooltip dismissal).
2. **Unknown venue codes could clobber the selection**: onVenueChange assigned
   `currentVenue = MockData.venues.find(...)` BEFORE its guard — a stale favourite code left
   currentVenue undefined (trigger stale, page half-broken). VenueDropdown.select() now validates
   against the master list (ignores unknown codes), and onVenueChange resolves into a temp before
   committing. (Not user-reachable in the mock — the panel only lists real venues — hardening.)
3. Shared: week-filter keyboard fallback ([ / ]) no longer crashes on pages without #weekFilter.

Verified star sync across venue switches, favourites cap tooltip, B-after-rebuild, and the
regression set — 0 console errors.

## [2026-10-04] Lead-time rule: venue booking blocked < 3 working days out

Same rule as the arrangement page (shared `isSlotTooSoon`, MOCK_NOW anchor — see that page's
changelog entry): otherwise-free cells inside the 3-working-day window (and past days) render
read-only (`cell-too-soon`, hover "Min. 3 working days ahead") — **no Book tooltip, no
keyboard, no mobile bookable card**. Booked/pending classes still render normally, including in
past weeks (read-only browsing of history stays intact).

The summary bar counts too-soon cells as Unavailable (Unavailable = booked + Sunday + holiday +
too soon) so Total stays consistent; the legend tooltip documents the new reason.

Verified: Week 11 Mon/Tue blocked + Wed–Sat bookable, booked classes visible inside blocked
days, past weeks read-only with classes shown, summary arithmetic, no tooltip on too-soon
cells, mobile card list reduced to informational cards — 0 console errors.

**Follow-up:** the lead-time rule is announced in the UI — a notice under the venue header
("Bookable from Wednesday, 07 Oct 2026 onward — replacement requests need at least 3 working
days' notice."), date computed from MOCK_NOW + holidays via the shared
`leadTimeCutoff()`/`renderLeadTimeNote()` helpers.

**Rework:** the lead-time notice moved above the grid and became a contextual banner (booking-
banner family, neutral info tone) — shown while the viewed week has blocked days, hidden on
fully open weeks, copy adapts (passed week / current week / partially blocked).

**Tweak:** the lead-time banner's date ("Wednesday, 07 Oct 2026") uses the success/green
token so the opening date reads as the focal point.

**Fix ("Today" consistency):** the venue template's local `getTodayMs()` shadow (pre-refactor
leftover) was deleted — it silently overrode the shared mock-anchored helper, making this page
read the REAL clock while the arrangement read `MockData.mockNow`. Both pages now use the one
shared anchor.

**Note (no visible change):** the shared `ui-today-btn` partial and `WeekNavigator` gained an
"earliest bookable" variant used by the replacement-arrangement page (where unbookable weeks
are hidden and "Today" would point off the visible range). The venue page keeps its full week
list and "Today" — it's the browsing/history page, so no change applies here.

**Note (no visible change):** the "Book from" grid chip is opt-in (cfg.bookableBadge) — only
the replacement-arrangement page renders it; this page keeps its full week list + "Today"
button (id todayBtn, unchanged).

**Note (no visible change):** the BOOKINGS OPEN badge (success-green) remains opt-in on the
replacement-arrangement page; this page keeps its today-badge (primary) and full week list.

**Note (shared anchor move):** `MockData.mockNow` → Mon 5 Oct 2026 — the venue's current week
is now Week 10 (05 Oct ~ 11 Oct) with the TODAY badge on the Mon column; the lead-time
blackout boundary becomes Thu 08 Oct on both pages.

**Tweak (label parity):** the venue's week select drops its custom labelFn and uses the shared
default — "Week 10 · 28 Sep 2026 ~ 04 Oct 2026" (· separator, both years) — now identical in
format to the arrangement's selector. Nothing else changes.

**Tweak (summary cards commented out):** the four summary cards (Total Slots / Available /
Pending / Unavailable) are Blade-commented on this page — the grid already shows the same
state colour-coded and the legend explains it, so the counts added little value to the booking
journey. The shared `ui-summary-bar` partial is untouched (8 other pages use it); the include
is restored by uncommenting, and `updateSummaries()` is null-guarded + keeps its counting so
the page runs without the cards.

**Tweak (dropdown arrow consistency):** the venue dropdown trigger now uses the SAME design as
the week-select family — the label and the chevron are split (label span + shared 10×6
stroke-1.5 chevron SVG, currentColor/token-toned), so the filled "▾" text glyph is gone;
typography aligned to the week select (13px/600, height 36px, radius-md — was 14px/500,
radius-sm). The old stale-green arrow hex (#3d5a48, an orphan of a previous palette) is
replaced across ALL selects by per-theme strokes mirroring the tokens
(dark/on-surface-variant #9EAAB8, light #5A6978; semester-bar selects mirror
on-primary-container #6BA3E0 / #003366) since SVG data-URIs cannot use var().

### Postscript — sweep-fixes-round-1 (2026-10-06, F-4)

**Status badges no longer leak raw lowercase enums.** New shared `StatusText.label()`
promoted to ui-common (3 sites on this page = the duplication threshold): history card
(:660), event card (:846), modal Status row (:914) now print
"Normal" / "Replacement" / "Pending" (Title case §10.0 vocabulary) while the
`badge-*` CSS keys stay raw-enum — zero visual/color change, text only.

### Postscript — sweep-fixes-round-2 (2026-10-06, F-6 + token fix)

1. **F-6 — mobile slot list grouped by day**: the builder emits an italic `.m-slot-day`
   header ("Thu · 08 Oct 2026") before each day's run of cards (event cards AND bookable
   cards), so the 60+ button wall becomes day-sectioned. Headers re-emit with every
   builder pass (verified Week 11 → 5 headers, Week 12 → 6 fresh, no duplicates/stale),
   card flow unchanged (click → Book tooltip → arrangement).
2. **Token fix (static scan T9):** `color: #fff` ×2 (booking banner, `.venue-available-card`)
   → `var(--color-on-primary)` — the live pass on this page in the sweep skipped the token
   scan; the static grep across all 9 templates caught them. Zero visual change (on-primary
   = white on primary in both themes).

### Postscript — venue-event-blocks (2026-10-07, SDD change `venue-event-blocks`)

**Booked/pending classes now render as cohort-style merged event blocks** (this page was the
last timetable surface still drawing one flat red square per half-hour). Only the
occupied-state branches of this page's `cellRender` changed — booking branches
(available / too-soon / Sunday / holiday) are untouched:

1. **Event blocks** — head half-hour emits `div.event-block span-{N}` (span = half-hours,
   `td.colSpan` when span > 1; continuation half-hours hidden). Mine/others ± pending
   classes via `e.lecturer === MockData.currentUser.name` (same pairing as Cohort);
   `ev-code`/`ev-venue`/`ev-time` content, `.event-block::after` tooltip
   (`name · lecturer`), click/Enter → the existing Booked-Class detail modal. Mobile
   booked-card emission unchanged (runs from the rewritten head branch).
2. **Keyboard parity** — the venue keydown roving now accepts `.event-block[tabindex="0"]`
   alongside `.cell-content[tabindex="0"]`; Enter on a block opens the modal; `B` shortcut
   stays available-cells-only.
3. **Legend 4 items** — Available / Your Classes / Others' Classes / Pending (was 3 items).
   Accepted trade-off (documented in the proposal): Available cells and Others' Classes
   blocks share `--color-success-container`; the legend tips + the reworded booking hint
   disambiguate.
4. **Booking hint copy** — "Click any green **empty** slot to book this venue" (the old line
   became literally false once green event blocks render).
5. **Summary cards restored** (were commented out) — Total Slots / Available / Pending /
   Unavailable, counted span-weighted from the week's deduped event heads
   (`<di>:<start>` last-write-wins = grid slotMap semantics, non-offday guard) so the
   cards always match what the grid renders. Default view (B002, current week):
   154 / 66 / 0 / 88.
6. **Tests** — `tests/venue-timetable.spec.ts`: TC32/TC40 generic subject-code regex;
   TC35 new legend labels; TC36/TC58 4 cards; TC37 new ids; TC41 venue-row locator
   disambiguated (`hasText: /\(\d+ seats\)/` — `:has-text("Venue")` also matched the
   Status Description row); TC39/TC42–44 went live unchanged. Suite: 36 → 45 passing; the
   16 remaining failures are pre-existing macos-ui-refactor staleness (native
   `#venueSelect`, venue-type filter, print button) — out of scope here, tracked for a
   follow-up change.

No shared files touched (`theme.css`, `ui-common.js`, `mock-data.js`, partials). Block
builder duplicated a 2nd time (cohort = 1st) — promote-to-shared deferred to a 3rd
occurrence per house rule.

### Postscript — holiday-badge-generic-label (2026-10-07, shared ui-common)

Day-header holiday badges now read generically as **PUBLIC HOLIDAY** (markup
text `Public Holiday`; the badge CSS already uppercases it), with the specific
holiday name — e.g. `Deepavali Holiday (In Lieu)`, `Christmas Eve` — shown on
hover via the shared `data-tip` tooltip system. Label-less holiday flags show
no tooltip. One-line change in `HtmlBuilder.dayHeader` (ui-common.js:2155);
applies to every timetable page via the shared builder.


---

## [2026-10-07] Class Details modal grouped into tabs

Venue class-detail modal now splits into 2 tabs: **Session** (code, name,
lecturer, cohort, start/end) / **Venue & Status** (venue, status badge,
description, remarks). Blade: `venue-timetable-UI-design-template.blade.php`.

### Postscript — cancel-class-enhancement (2026-10-08, SDD change `cancel-class-enhancement`)

Lecturers can now cancel their own classes — status normal with an end time
in the future (real clock) — directly from the venue grid's class modal via
the shared CancelClassModal (`partials/ui-cancel-class-modal`) with a
mandatory enum reason (6 values incl. Other + detail; OOP: `ClassCancellation`
in `ui-common.js`). A cancelled block vanishes and its slot frees; the
sessionStorage ledger (`classCancellationLedger`) replays the state across
pages, with an undo toast (12 s) on any landing page until undone/arranged.

### Postscript — toast snooze (2026-10-08, SDD-waived micro-fix)

✕-closing the cancellation undo toast now snoozes it for the browser session
(per-entry `toastSnoozed` in the ledger; `ToastManager.close()` in
`ui-common.js`, layout ✕ → `toast.close()`). Cancelled state + freed slot
replay unchanged; a new cancellation toasts again.

---

## [2026-10-08] Conflict blocks render red + twin merge + 6-item legend (bug audit + venue-legend-parity)

Four fixes, applied together because they interlock:

- **Combined-lecture twins were last-win.** Grid `slotMap` overwrote per event,
  so for a same-slot twin pair (e.g. B110 week 3 AMCS2093: DFT2 conflict first,
  DSF2 normal second) the normal twin won and the slot rendered green.
  `getVenueEvents()` now merges duplicates: one block, cohort joined
  ("DFT2(S1) + DSF2(S1)"), status combined by severity
  (conflict > pending > replacement > normal). This also stops the modal showing
  the cohort slug (`dsf2s1`) — the display name is kept.
- **Conflict branch in `cellRender`.** `status === 'conflict'` now gets
  `.event-conflict` (red, owner-agnostic, §10.0 parity with cohort) instead of
  falling into the mine/others greens. Live: B006 week 0 BMIT3084 red;
  B110 week 3 AMCS2093 red.
- **Legend grew 4 → 6 items** per the frozen `venue-legend-parity` design §1:
  Available, Your Classes, Others' Classes, Others' Pending (grey
  `--color-surface-variant`), Your Pending, Conflict / Public Holiday. Spec
  TC34/TC35 updated to the 6-item exact-text assertions.
- **Modal**: Status Description for conflicts now reads "Scheduling conflict —
  needs attention" (was "Class booked for this venue"); a Total Students row was
  added, resolved from the course registry per merged cohort (B110 AMCS2093 →
  50, B006 BMIT3084 → 14) since `cohortTimetable.events` carry no per-event
  count.

Known collision intentionally left: Available and Others' Classes share the
same green (user decision, 2026-10-07; frozen design keeps it).

### Postscript — snooze rule extended (2026-10-08, U3 decision)

The undo toast now shows for **5 s** (was 12 s) and **auto-dismissing after the
full display also snoozes** it — surviving the whole toast counts as "seen",
same as clicking ✕. Only navigating away mid-display (timer killed) leaves the
entry unsnoozed, so the toast legitimately re-shows on the next load.
`ToastManager.show` gained an `onAutoDismiss` hook alongside `onManualDismiss`;
`UNDO_TOAST_MS` 12000 → 5000. Live-verified all three paths, 0 console errors.

### Postscript — undo feedback + grid rebuild (2026-10-08, U1/U2)

Clicking the undo toast's **Undo** now works as it looks: `ToastManager`
dismisses the undo bar **before** running the callback (U1 — the callback's
"Class restored." toast was previously wiped ~0 ms after appearing), and the
callback rebuilds whichever grid is on screen after `ClassCancellation.undo()`
(U2 — every timetable page's `buildTimetable()` / replacement-home's
`buildTable()`; the class reappears without a manual reload). Confirmation
toast shows last, over the rebuilt grid. Live-verified on my-timetable,
student page, and replacement-home; 0 console errors.

### Postscript — resize listener de-duped (2026-10-08, exempted from Batch-7 rejection)

`buildTimetable()` re-registered an anonymous `resize` listener on every
venue/week change, so N rebuilds stacked N copies (each resize ran N redraws
of the mobile-card-list toggle). The handler is now stored on
`window.__venueResizeHandler` and the previous one is removed before the new
one is added — exactly one live listener regardless of rebuild count.
Instrumented live check: 3 adds / 3 removes across rebuilds, mobile card list
still toggles correctly at 375 px / 1440 px; 0 console errors. (The rest of
Batch 7 — column/Sunday/span cosmetics — remains REJECTED.)

### Postscript — venue-legend-parity shipped (2026-10-08)

Legend bar rebuilt to the cohort page's exact five class-status items,
preceded by the venue-only **Available** item (6 total, in order):
Available · Your Classes · Others' Classes · Others' Pending · Your
Pending · Conflict / Public Holiday. Item 6's tip carries the venue
nuance (public-holiday slots show as empty 'PH' cells — not red).

To keep the new legend truthful, the venue `cellRender` gained the
missing conflict branch: `e.status === 'conflict'` now renders
`event-conflict` (red, owner-agnostic — parity with the cohort builder)
before the mine/others fallback. Previously a conflicted class (e.g.
B110 Monday `AMCS2093`, "Lecturer on leave") silently rendered as an
ordinary green block on this page while rendering red everywhere else.

Branch order is unchanged (sunday/holiday cells still win — a booked
class on an offday still shows the offday cell), booking affordances
untouched, `.event-conflict` was already global in theme.css (no new
CSS). Live-verified: 6-item legend desktop + mobile, B110 Week 4
AMCS2093 red / AMIS1012 green, 130 available cells intact. This
supersedes venue-event-blocks' 4-item legend expectations (TC34/TC35
rewritten to 6 items during the spec de-stale). Implementation landed
in `b47221e` (parallel session); artifacts in
`.sdd/changes/venue-legend-parity/`.

### Postscript — My Teaching summary cards, Pending removed (2026-10-08)

**Pending** card removed (held slots still count toward Total Slots);
added **My Teaching Classes** + **My Teaching Hours** — same semantics
and labels as the cohort page, scoped to this venue. Final bar:
Total Slots · Available · My Teaching Classes · My Teaching Hours ·
Unavailable (red card last, mirroring cohort). Counting is
grid-equivalent: offday events excluded (they render as PH cells),
merged-cohort twins deduped. Verified B110 → **1 class / 2 hours**
(AMCS2093(L)). Spec TC36 4→5 cards, TC37 ids, TC58 mobile count,
new TC38b (B110 weekly pattern).

### Postscript — conflict blocks made unmistakable (2026-10-08)

`.event-conflict` (global, theme.css) upgraded from a plain red tint to
a **2px solid `--color-error` border + diagonal caution stripes**
(`repeating-linear-gradient` over the container tint, token-only via
`color-mix` — adapts to dark theme). Same meaning, same red per §10.0;
just impossible to mistake for an ordinary block at grid glance.
Applies to every page rendering conflicted classes (cohort, venue,
my timetable, student). No legend or test changes needed; verified live
on cohort (dft2s1 W4 AMCS2093) and venue (B110 W4), suite 124 passed.

### Postscript — loud conflict red is now owner-gated (2026-10-08)

The loud red treatment (stripes + border, `event-conflict`) is reserved for
**the logged-in lecturer's own** conflicted / public-holiday classes.
Other lecturers' conflicted classes and PH-day classes fall back to a
**quiet red tint** (`event-public-holiday`, no stripes/border) — the class
still reads as "won't run / needs attention (someone else's)", just without
hijacking your attention. Legend split into two entries: **Your
Conflict / Holiday** (swatch reuses the real loud `event-conflict` class so
the legend shows the exact styling) and **Others' Conflict / Holiday**
(plain tint). Slot-status hint text updated to match. My Timetable keeps
its existing behaviour (all events shown are the viewer's own, so
semantics are unchanged); student page intentionally untouched (owner-blind
red there). Verified live: cohort dft1s1 W1 Muada's `MPU-2302(T)` quiet,
dft2s1 W4 own `AMCS2093(L)` loud; venue B110 W4 loud + B101 W1 quiet.
TC34/35 → 7 legend items; new TC35b (owner-gating on venue); TC45–48
tooltip tests now scroll-settle before clicking (auto-scroll race with the
by-design scroll-hide, exposed by the taller 7-item legend); suite green.

### Postscript — diagonal hatching removed; loud red = 3px border only (2026-10-09)

The 45° caution stripes on `.event-conflict` proved too busy — reverted to
a plain `--color-error-container` tint, with the border thickened
2px → **3px** so own/personal conflicted + public-holiday classes still
read unmistakably (owner-gating unchanged: loud border = yours, quiet
plain tint = others' on cohort/venue; personal pages all loud). Legend
swatches follow automatically. Verified live on all four pages.

### Postscript — own public-holiday classes now render on the venue grid (2026-10-09)

Holiday days used to flatten the whole day into empty 'PH' cells. Now the
logged-in lecturer's OWN classes on a public-holiday day still render — as
loud red `event-conflict` blocks (3px border, parity with my-timetable:
"your class won't run"), with full modal interaction. Other lecturers'
holiday classes and Sundays stay empty `cell-ph`/`cell-sun` cells.
Summary cards unchanged (offday events still excluded from My Teaching /
counts — visible-but-not-counted is intentional). Legend 'Your Conflict'
tip updated. Verified: B011 W14 own `AMCS2093(P)` Fri loud (Thu Christmas
Eve cells empty), B110 W8 own `AMCS2093(L)` Mon loud, B006 W8 all-others
day fully suppressed (22 PH cells).

### Postscript — venue dropdown: B006 under Lab + full-name tooltips (2026-10-09)

- **CiscoLab (B006) now groups under the Lab category** in the cascading
  VenueDropdown (Type → Block → Floor → Room) — Type column shows 3
  categories; B006 sits with B005/B009/B010/B011 under Block B → Ground
  Floor. Registry `type: 'CiscoLab'` untouched (dropdown-only
  normalization, `_typeOf()`); the room tooltip still reveals its true
  "Cisco Lab" identity.
- **Every dropdown option now carries a hover tooltip** (shared data-tip
  utility — fixed, shown above the item, viewport-clamped): room options
  show the full name (`B006 · Cisco Lab · Ground Floor, Block B`); parent
  options (Favourites/Recent/type/block/floor rows) show descriptive
  counts (`Lab — 5 venues`, `Block B — 5 venues`, …).
- TC23 → 3 categories; new TC23b (Lab cascade includes B006, tips present,
  hover reveals true name above the item).

### Postscript — hairline block borders + status tooltips (2026-10-09)

- **Venue page only:** regular event blocks get a `0.5px` hairline border
  (`--color-outline-strong`) for definition — scoped via the blade's
  `page-styles` (`#timetable .event-block:not(.event-conflict)`); the
  viewer's own conflict / public-holiday blocks are excluded and keep their
  loud 3px border. (Renders as a 1px hairline at 1× DPR.)
- **Block tooltips now end with the run-status:** the venue cellRender tip
  is `"Subject · Lecturer · Status"` — the status label comes from the new
  shared `eventStatusLabel()` helper in ui-common (Normal / Pending /
  Replacement / Conflict / Cancelled, with a public-holiday day outranking
  the event's own status as "Public Holiday").

### Postscript — §10.0 two-axis block language + legend trim (2026-10-09)

- **Colour = status, border = ownership.** Blocks now share one fill per
  status (Normal = success green, Pending = tertiary, Conflict/Holiday =
  error red); ownership moved entirely to border weight — **3px = your
  classes, 0.5px hairline = others'**. The quiet-vs-loud red split is gone:
  everyone's conflicts are the same error red, only the border differs.
- Replacement keeps its blue **only on the personal pages**; on this page it
  folds into Normal (tooltip still says "Replacement").
- Legend trimmed to status chips only (swatches reuse the real block
  classes), plus an ownership hint — *"thick border = your classes ·
  hairline = others'"* — replacing the Your/Others swatch pairs.

### Postscript — tooltip parity + card keywords (2026-10-09, SDD: warning-modal-keywords)

The print button's native `title=` tooltip moved to the shared `data-tip` bubble system
(same text), and the venue modal's close ✕ now shows a "Close" tooltip like every other
modal. The five summary-card flip-backs carry the new keyword language — one bold-uppercase
keyword per description (`FREE TIME SLOTS`, `YOU TEACH`, …), with the "Cannot book" card's
keyword in red (`CANNOT BOOK`) since it's an attention card.

### Postscript — toolbar row parity (2026-10-10, SDD: venue-toolbar-row-parity)

- **Venue + week selectors back on ONE toolbar row** (frozen fjing layout,
  `f8b35a2` template): the two separate `.semester-bar` rows left by the
  2026-10-09 DB wiring (`adc95bb`) are merged — venue dropdown (with capacity
  span) first, then week nav (arrows · week select · Today · print stub),
  matching the cohort-timetable pattern. No SDD had authorized the split; it
  was collateral restructure from the first DB wiring that later parity passes
  (colour/legend/cards only) never re-checked.
- **Print button restored** via the shared `ui-week-nav` `showPrint` stub
  ("Coming soon" tooltip + toast on click) — silently dropped in the same
  DB-wiring commit.
- **Fav-star ☆ stays dropped** (documented divergence): mock localStorage
  feature with no DB-page justification; the capacity span stands where
  fjing's fav-btn sits.
- Week subtitle stays under the merged bar (shared `ui-common.js` element;
  carries the week date range our select options don't show — unlike fjing,
  which has no subtitle).

### Slice B postscript — read path unchanged, write path landed alongside (2026-10-10)

Slice B shipped the booking write path (arrangement + submit through OCC).
This page stays read-only by design (design row: "select venue/week"); no
booking affordance was added here — start replacements from My Timetable or
Replacement Arrangement home. No code change in this file for Slice B.

## 2026-10-13 — Pending replacement blocks now render (SDD venue-pending-and-type-labels, U2b/U3)

Reserved replacement slots (time_slots with `class_session_id NULL`, status `pending`)
now emit events: class facts from the request's ORIGINAL session (the class being
replaced occupies the new room), `status 'pending'`, `mine` = proposer. The blade
renderer/legend were already pending-aware — this was a PHP data-source fix only;
zero UI/CSS changes. Live-verified as 5770: req #1's slot (B110 · label-Week 4 · Thu
12:00) renders an amber block, 3px border (mine), tooltip "Lim Jia Zheng · Pending".
NOTE: the venue weekSelect is 0-based (option value 3 = label "Week 4") — probe by
option LABEL, not value. Others' reservations render hairline amber (feature-tested;
no live foreign fixture exists).

### U2a postscript — arrange affordance port (SDD venue-page-book-affordance, 2026-10-15)

The frozen template's booking affordance was ported onto the live page: free cells are
bookable, structure byte-faithful to `venue-timetable-UI-design-template.blade.php`
(scope: `.sdd/changes/venue-page-book-affordance/proposal.md`, frozen ×4 rounds; design
round-confirmed ×2 independent rounds; tasks round-confirmed). Zero PHP changes.

#### User-decision copy changes (verbatim, decision date 2026-10-13 — wording deviations recorded as user decisions)
| Where | Frozen template text | Shipped text (user-approved) |
|---|---|---|
| Legend tip (Available entry) | *Free slot — click to book this venue (Sunday, holiday and lead-time slots can't be booked)* | *Free slot — click to arrange a replacement in this venue (Sunday, holiday slots and slots less than 3 working days away can't be booked)* |
| Free-cell hover label | `Book ?` | `Arrange ?` |
| Tooltip sentence | *Book {code} on {day}, {date} at {time}?* | *Arrange a replacement in {code} on {day}, {date} at {time}?* |
| Tooltip button | `Book` | `Arrange` |
| No-fit hover label | `Not bookable` | `Too late to book` |
| Hint line | *Slot booking arrives with the replacement workflow (Slice B).* | *Click any green empty slot to arrange a replacement in this venue.* |

#### Declared behavior change (Reviewer round-1 🔴 fix, D1)
- **The page now opens on the REAL current week.** `MockData.mockNow = null` joins the
  four in-repo precedents — the too-soon branch (`isSlotTooSoon`, 3-working-day window)
  and week-open/Today now run on the real clock, not the mock demo anchor (Oct 5).
  Week arrows/dropdown unchanged.
- **Frozen box-shadow literal exception** (`.available-tooltip`,
  `0 4px 16px rgba(0,0,0,0.12), 0 1px 4px rgba(0,0,0,0.06)`): kept byte-faithful per the
  99.9%-UI rule; arrangement-page precedent (`:64/:68`).
- **Dead CSS removed**: the page-inline `.cell-empty` tint rules (:16–22) — no `.cell-empty`
  is ever painted here again (free cells are `.cell-content.cell-available`; too-soon
  cells `.cell-too-soon` with the shared "Min. 3 working days ahead" label from theme.css).

#### Test reconciliation (design D5; facts recorded in the SDD review-log)
- **Login scaffolding** (one login per run): `tests/auth.setup.ts` (setup project) →
  `.auth/staff-5770.json`; `playwright.config.ts` gains the `setup` project +
  chromium `dependencies`/`testIgnore`; per-file opt-in only — `venue-timetable.spec.ts`
  never logs in per test (Fortify 5/min limiter). `.auth/` gitignored.
- **Authenticated baseline** (pre-change blade, TC70 excluded): 65 tests → 47 passed /
  18 failed; **TC49/TC51 attribution settled**: `#bookingBanner`/`#errorBanner` are genuinely
  absent from the live blade (not auth-redirect).
  (prose-precision note: baseline arithmetic counted the file at 66 tests.)
- **Dispositions (all with decision notes in the spec):**
  TC46 reworded to the Arrange sentence + button; **TC49–TC51 retired** (banners don't
  exist; the real handoff banner lives on the arrangement page, covered by
  `venue-book.spec.ts` U2a-T3); **TC70 retired WITHOUT EVER EXECUTING** — mock-era fixture
  whose selector-repair would drive the real destructive `CancelClass` write against the
  demo DB; **TC12/TC13/TC61 retired** (`#favStar` — documented divergence, never modify
  the page to satisfy a test); **TC39–TC44 re-pointed** `#eventModal`→`#classModal`
  (TC41's "CODE — Type (N seats)" → live plain venue-code row); **TC35b retired**
  (mock fixture; live owner-gated conflict coverage stays in venue-db.spec.ts);
  **TC60 re-pointed to URL-as-state** (venue switching is a `?venue=` full render);
  **TC37 re-pointed** `#sumUnavailable`→`#sumOccupied` (documented deviation);
  **TC10/TC25 re-pointed** to the trigger label (closure-scoped dropdown);
  **TC69 retired** (duplicate of TC11); TC03/TC04 text re-points (live header/chip copy).
- **Result**: venue-timetable.spec.ts 56/56 green; venue-book.spec.ts (new, 6 tests:
  hover overlay, exact tooltip sentence, end-to-end handoff with `#bookingIntent`
  banner, too-soon read-only, B/Escape/scroll keys, no-fit toast) 6/6; venue-db
  incl. re-pointed holiday assertion green; true full-suite gate result recorded in the
  SDD review-log (pending user decision on the never-gated dormant layer).

#### Honest DB note (2026-10-15)
`replacement_requests` in the demo DB (`class_replacement_fresh`) is currently empty —
the handover-era pending fixtures (reqs #1–#3 incl. slot 27309 B110 W4 Thu 12:00) are
not present; slot 27309 is `available` v1. Nothing was modified by this change.

### Session-choice modal postscript (SDD arrange-intent-session-choice, 2026-10-15)

The tooltip's **Arrange** button now opens the **"Select a Session"** modal (new partial `partials/ui-intent-session-modal.blade.php` — purely shared shell: `.modal-overlay`/`.modal`/`.modal-footer` + bottom-sheet ≤768px from theme.css) instead of navigating directly:

- **Subject + session dropdowns list ONLY vids/classes that may legally run in the venue** (raw rule data from `App\Services\LectureSessionCatalog::ruleMap()` — P→lab∪cisco_lab, T→tutorial, L→lecture_hall; B005 hides sessions whose cohorts are `D*`; capacity intentionally NOT re-filtered here — the engine still rejects honestly at submit). Preselected: first subject in dropdown order with the first fitting session (Occurrence grain — mixed-type modules bind their compatible occurrence, not the module's first).
- **Session labels byte-frozen (user decision 2026-10-15):** `{module} {name} ({type}) · W{n}, {day abbr}, {DD Mon YYYY} · {HH:MM}–{HH:MM}` — the date/week facts come from the server (one source).
- **`[Cancel]`/Escape = nothing happens** (focus restored to the cell). **`[Arrange]`** → the 8-param handoff `/replacement-arrangement?venue&date&time&from=venue-timetable&code&session&cohort&week` — the frozen template's original `code/cohort` contract finally genuinely filled; `session`+`week` ride the consumer's native pinned-occurrence contract (server-resolved, ownership-checked).
- **Timing:** the day-end fit is checked per-session client-side (`hour + durationSlots ≤ hours.length`) — durations >2h can now be offered; sessions that don't fit before the day end are simply not offered. If NOTHING fits: the modal shows (a) *"None of your classes can run in {venue} — {room type} hosts {type} sessions only."* and, when durations are the only miss, (b) *"…and none of them fit before the day end ({last slot})."* — user-frozen copies (2026-10-15).

Supporting: `VenueTimetable` gains the wire-callable `intentSessionOptions(week1)` (owner-pinned) + the shared `App\Services\LectureSessionCatalog` (rule map + enriched courses payload — the OOP promotion; `coursesPayload` delegates, shape preserved + additive `order` array). Consumer-side honest-copy + fallback documented in the arrangement page's changelog.

#### Zero-fit "Jump to Week" hint (user-reported gap, fixed 2026-10-16)
The conflicted-only policy means most weeks show *"None of your classes can run in…"* — with
no pointer to where the conflicts ARE. The modal's wire model now carries `conflictWeeks`
(all weeks whose conflicted occurrences' types this venue admits — `LectureSessionCatalog::conflictMapFor`),
and both zero branches append *"Your conflicted classes are in Week X and Week Y."* with one-click
**Jump to Week X** buttons (closes the modal, jumps the week; the user then clicks any free-span cell
and the modal offers that week's conflicted sessions). Root-cause fix included: the hint's type-derivation
must use the lecturer's session collection (at a healthy week the week-mapped payload's session map is
empty by design) — the initial `array_intersect`-over-keyed-map bug reported `ok:false` for the valid W8.

#### Week-agnostic candidate pool (USER DIRECTIVE 2026-10-16, ~17:30)
User corrected the conflicted-only semantics: "**a week 14 conflict class can be arranged at week 6**"
— a conflicted class may be arranged at ANY week past the lead time; the conflict week is where the
need LIVES, not the only week the arrangement may target. The old message "None of your classes can
run in B011 … Your conflicted classes are in Week 14" at W6/B011 was a restriction bug, not a rule.

- **Producer pool now week-agnostic** (`VenueTimetable::intentSessionOptions` via new
  `LectureSessionCatalog::conflictedFor()`): candidates = every lecturer session with ≥1 conflicted
  occurrence anywhere in the semester whose type this venue admits (venue-entry + B005 rules) —
  regardless of the viewed week. W6/B011 now offers AMCS2093 (P); W5/B110 offers AMCS2093 (L).
- **Session label** carries the class's own recurring slot — `CODE (Type) Day · HH:MM–HH:MM` — no
  occurrence week/date (that belonged to the incidence-view; the arrangement week is the clicked cell).
  `dayAbbr` is now emitted in facts-only mode (occurrence-independent).
- **"Jump to Week N" buttons unchanged** — pure navigational hints to where conflicts live.
- **Zero-fit message** now only fires when NO conflicted session type is eligible for the venue at
  all (semester-wide) — e.g. the L-only lecturer on a lab.
- **Consumer fallback parity**: `ReplacementArrangement::intentConflictsPayload()` is semester-wide
  (service-defined), so a hand-typed W6 intent picks the W14-conflicted class the same way.
- **SDD note**: this is a user-directed semantics amendment to the frozen 99.9%-UI contract, recorded
  here with date; tests A1/A2 label regexes re-pointed to the recurring-slot format.

#### Occurrence-grain session rows + hover details tooltip (USER REQUEST 2026-10-16, ~18:30)
The session picker becomes an **occurrence-grain custom dropdown**: each option is one FLAGGED
occurrence and shows exactly `({type}) W{week}, {Day}, {Mon D} . {HH:MM} ~ {HH:MM}` (e.g.
`(P) W14, Thu, Dec 24 . 13:30 ~ 14:30`). Native `<option>` elements cannot host hover tooltips,
so the picker follows the shared venue-dd trigger/panel pattern: a trigger button + floating
panel (`.session-dd` family added to theme.css — token-only geometry/typography mirroring
.venue-dd), rows highlight on hover and on selection, outside-click closes, [Arrange] books the
picked session at the clicked cell (the 8-param handoff contract is unchanged).

Every row carries the **shared data-tip** (ui-common `initDataTipTooltips` — the same system as
the legend/table headers/modal close button), showing the full details: module code + name ·
student count + cohort · the class's usual venue/day/time · the conflict reason.

- Service: `conflictedFor()` now returns per-session occurrence facts (week, dayAbbr, `d M Y`
  date, `M j` label, reason) via the cached weekContext Mondays; the component decorates entries
  with `conflictOccurrences`; the week stays selectable (see the same-day week-agnostic amendment).
- Tests: A1/A2 re-pointed to the label format + a data-tip presence/content assertion.

#### Honest zero-reason split — span vs day end (user report 2026-10-16)
Landing on a free cell whose span runs into an existing event below (e.g. B002 Monday 13:30 with
the recurring 14:00–15:00 class beneath it) used to blame the day end ("they do not fit before the
day end (18:30)") even though the actual blocker was the occupied 14:00–15:00 cells. The
`refreshSessions` filter now counts the two failure kinds separately:
- span-blocked → *"None of your classes can run in {venue} at this cell — {HH:MM} plus the class
  length runs into an existing event below. Pick a cell with enough free room beneath it."*
- truly past-the-day-end → the original day-end sentence.
The conflict-week hint sentence stays on both branches.

#### Conflict-week hint + jump buttons REMOVED (USER REQUEST 2026-10-16, ~19:30)
User review: "why do we need this tho?" — the *"Your conflicted classes are in Week 8 and Week 14."*
sentence and the **Jump to Week N** buttons are gone. Rationale (user): the pool is week-agnostic —
the hints implied a restriction that does not exist. The notice sentences are now closed:
- venue-incompatible → *"None of your classes can run in {venue} — {room type} hosts {types} sessions only."*
- span-blocked → *"None of your classes can run in {venue} at this cell — {HH:MM} plus the class
  length runs into an existing event below. Please book with at least a {n}-hour gap between this
  block and the next event — pick a cell with enough free room beneath it."* ({n} = the smallest
  candidate class length, in hours)
- past-the-day-end → the original day-end sentence.
Server-side: `VenueTimetable::intentSessionOptions` no longer emits `conflictWeeks` (consumer removed);
`conflictedFor()` still drives the week-agnostic candidate pool.

#### Rich notice typography (user-approved 2026-10-16)
Approved treatment applied to ALL THREE modal notices for consistency:
- **Bold CAPS error-red head** (`var(--color-error)`, `text-transform: uppercase`)
- **Muted reason line** (`var(--color-on-surface-variant)`, 13px)
- **Bold CAPS amber guidance** (`var(--color-warning)`) + muted remedy (span-blocked case only)
- Line-height 1.5 / 1.55, 4–8px gaps; token-only `.intent-notice .notice-*` block in theme.css.
Sentences split:
1. span-blocked: `NONE OF YOUR CLASSES CAN RUN IN {V} AT THIS CELL` / `{HH:MM} plus the class length
   runs into an existing event below.` / `PLEASE BOOK WITH AT LEAST A {n}-HOUR GAP` / `Between this
   block and the next event — pick a cell with enough free room beneath it.`
2. day-end: `THEY DO NOT FIT BEFORE THE DAY END ({18:30})` / `None of your classes can run in {V} —
   pick an earlier cell.`
3. venue-incompatible: `NONE OF YOUR CLASSES CAN RUN IN {V}` / `{room type} hosts {types} sessions only.`

#### Full-block span reservation (SDD apply close-out part 2, 2026-10-16)
- Pending reservations render **one amber span block** (`span-N`) on the venue page — one event per REQUEST
  keyed through `replacement_request_slots` (anchor id, `end = start + span − 1`, clamp 21); the previous
  "one half-hour slot per request" shape is retired (the orphan-defence reads stay untouched).
- Legacy rows unaffected: no backfill; existing anchor-only requests keep rendering as their anchor slot.

## 2026-10-19 (user request) — legend REPLACEMENT + the approved block's dark render

The venue legend gains the **Replacement** chip (blue, same swatch/scene as
My Timetable's frozen legend; the "replacement sessions fold in here"
parenthesis is retired) — the approved block's dark render draws the paired
entry. The earlier postscript's failed artifact is gone (commit noted).
## 2026-10-27 (SDD class-cancel-db-persist) — Cancel Class writes the REAL database
Shared machinery — no page-local changes beyond the component gaining the
`use CancelsClasses;` line. Same law as my-timetable (server-truth cancel,
enum-typed radios, await-first undo). Demo-DB CHECK widen pasted by the
user per `docs/demo-db-data-changes.md`.

## 2026-10-27 (SDD cancelled-blocks-stay-visible) — receipt only: NO code change
The venue page is the SLOT world (its blocks come from `time_slots`, not
the exception'd week) — a cancelled class keeps occupying its venue slot
there, which MATCHES the new law's ③/④ tail (the slot holds until the
approved replacement releases it — the existing approve-path release).
The shared cellRender filter edit is INERT on this page (its payloads
never carry cancelled events).

## 2026-10-27 · Slot Details "Total Students" joins the A+B=total law (BMSE3153-class-info)
The venue page's Slot Details modal was the last class modal still showing a bare
multi-cohort count ("Total Students 27"). Now:
- **Payload** (`VenueTimetable.php`): all three slot builds (base slots, pending
  request rows, the conflict-family events) carry `studentCounts` — POSITIONAL with
  `cohorts`, real `cohorts.student_count` (mirrors the timeline trait's shape from
  `910b97c`). The twin-merge (`reduceTwins`) keeps counts positional as cohorts union
  — a newly added cohort brings its own count along.
- **Modal** (`openModal`): the Total Students row renders the shared
  `totalStudentsLabel(event)` (ui-common.js) — `A + B = total` for multi-cohort,
  plain count for single-cohort, `—` when absent. Single-cohort rooms (e.g. BMSE3153's
  own cohort view) keep the plain count.
- Same shared helper as my-timetable/cohort-timetable modals — one law, promoted to
  ui-common.js (the venue modal was the 3rd copy).
## 2026-10-27 (SDD mock-statics-die) — the picker labels read the DATABASE, not a JS mirror
**G1(b):** the venue payloads (the `venuesJs` map + the `venue` local) carry
the server-stamped `short_name` (`shortVenueName` on the shared trait — the
code-suffix trim + the `Computer Laboratory → Computer Lab` law). The
`MockData.venueRealNames` JS mirror is DELETED — renaming a venue in the DB
now flows to the picker after a reload, no JS map to update.
**The byte-stable label/tooltip law:** the label = the short (`B005 —
Computer Lab 5`); the tooltip = the full name when it differs (`B005 —
Computer Laboratory 5 (28 seats)`), the label verbatim for the code-
suffixed rooms (`B002 — Tutorial Room (35 seats)` — never duplicated).
B006's short gains the colon (the DB-derived truth).
## 2026-10-27 (SDD b005-diploma-allowed) — B005 clean + the description amended
The venue page's severity-3 arm (the b005 conflict) died with the
repeal — the B005 grid rides severity 2/0 only. The B005 description
loses the `DEGREE students only.` claim (one convergent string across
DB/seeder/mock).
