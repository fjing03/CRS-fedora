## 2026-12-08 — Cancel same-day classes from either block

Open **Cancel Class?** on a normal class or an approved replacement to select other classes you teach on that date. An approved replacement shows its actual time and venue, with a **Replacement** badge below the cohort. It counts as a class even if its original occurrence was in another week. Nothing extra is ticked by default. Pending requests still count separately as withdrawals.

## 2026-11-26 — Thin borders on paper

Printed class blocks now use a 1px border. Class fills, session labels, and the on-screen timetable are unchanged.

## 2026-11-26 — Show session types on paper

The printout shows the session type with the course code in the right corner, for example `AMCS6767(T)`. Cohorts still lead in the centre. Week and semester print options are unchanged.

## 2026-11-26 — thin event borders on screen

All event blocks use a 0.5px border on desktop and mobile, including Replacement blocks. Status colours and print are unchanged. The owner approved skipping formal review for this CSS-only change.

## 2026-11-19 — Summary Card numbers are clearer in both themes

Status numbers use more readable foregrounds from the existing colour families. Card fills, borders, labels and counts are unchanged.

## 2026-11-19 — Summary Cards name what they count

The Summary Cards now say “Counts for the displayed week.” On touch they say to tap a card; mouse users see hover or click.

## 2026-11-18 — updated How to use this page guide

The guide now follows the staff flow from finding a class to opening **Class Details** and starting an eligible replacement. **Full reference** explains statuses, cancellation, the week summary and printing. **Shortcuts** lists the existing week keys on wider screens.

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

Compact SDD `modal-visual-rules`: one independent review, PASS. Browser measurements
cover 390 touch and 1440 touch/mouse in both themes; representative before/after
values and source-cascade checks are in its combined artifact. No Playwright suite
rerun for this CSS-only change; no database content writes.

## 2026-11-17 — the grid says when the week continues

Same cue as the arrangement page, from the shared grid partial (`partials/ui-grid-table`): a
chevron pill and an edge fade at the side the week runs off, shown only while something is
actually hidden there. At 1440 this page's grid also hides 586px to the right.

`aria-hidden`, never a target, hidden in print. Receipt: `tests/grid-scroll-cue.spec.ts` 4/4.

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

## 2026-11-16 — the printer button prints a real sheet

The button in the week row has shown *"Printing is coming soon"* since the mock era. It now opens the
browser's own print dialog and prints a **paper** — not a printout of the screen.

The paper is its own surface: a header (title, `Weekly class schedule`, your name and staff ID, the
semester chip and a two-part week line) with a three-chip key — **Normal · Replacement · Conflict /
Public Holiday** — and below it a day-by-hour table built for A4 landscape at 8 mm. Nothing pending
and nothing cancelled prints (the screen keeps both); a public-holiday row paints its blocks red; a
Sunday with nothing on it does not print; the hours read 12-hour, start over end. This page leads with
the **cohorts** in the middle of each block and puts the **course** in the top-right corner, because a
lecturer reading their own week already knows the course.

A new **Normal Class** switch beside the printer prints the semester's normal timetable instead:
`Week 1 ~ 14 (Whole Semester)`, no dates, no holiday marks, no key. It changes the paper only — the
week you are looking at on screen does not move.

Off screen nothing moved: same grid, same blocks, same cards, same legend.

## 2026-11-14 (late) — the cards move behind one Summary button on a phone

At ≤768px this page's summary cards leave the flow and open from a bare bar-chart icon beside the help
"?". The sheet is the shared one (`partials/ui-summary-bar`), titled **Summary**, docked at the bottom
with the dim, a scroll lock of its own, and closes on ×, dim tap or Esc — focus returns to the button.
The cards are MOVED, not copied, so the ids, wording, colours and numbers (including the ⓘ explanation
dialog, which opens above the sheet) are exactly what they were. At ≥769px nothing changed. The button
hides itself when the page hides the cards (an empty filtered view). One shared JS module
(`SummarySheet`) and one CSS block drive it, so all seven card pages behave the same.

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

## 2026-11-13 — summary cards, guide modal, semester chrome, week select

> 2026-11-13, in progress: see [cancelled-slot reuse](cancelled-slot-reuse-changelog.md) for shared stacking, real room-cell availability, passing checks and remaining delivery gates. No demo cleanup or final Verify yet.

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

## 2026-11-11 — Cancel this Class? can cancel the whole day

User ask (2026-11-11): one checkbox in the *Cancel this Class?* modal to cancel **every class the
lecturer teaches that day**, so a day of leave is one decision instead of four.

The block sits between the grey Class Information box and the Cancellation Reason section:

```
☐ Also cancel my other 3 classes on the same day                    ⌄
   ☑ 9:00 AM ~ 10:00 AM   AMSE1003(T)  B009     DSF1 (S1) G1
   ☑ 1:00 PM ~ 3:00 PM    BMSE2163(L)  B015     2 cohorts
                                                1 request waiting
   ☑ 3:00 PM ~ 4:00 PM    BMSE2163(T)  B015     2 cohorts
   1 make-up block that day belongs to another week — cancel it from its own class.
```

- It opens **unticked and folded**; the sentence still names how many there are, and the numbers start
  tracking ticks once something is ticked.
- The head tick is select-all (with the indeterminate half-tick); every row is its own checkbox; the red
  button reads **Yes, Cancel N Classes** and the warning line is untouched.
- A cohort with several groups prints `2 cohorts`, and the hover spells each one out
  (`RSD2 (S1) G2 — Bachelor in IT (Hons) … — Year 2, Semester 1, Group 2`); a single cohort carries its
  full name on the hover too.
- The day is cancelled in **one transaction**: every occurrence gets its exception, one audit row each,
  and a pending or approved request on any of them is **closed with it** (status `cancelled`, slots
  released, junction rows deleted). A class already moved by an approved replacement is not in the set.
- The success screen lists exactly what went — `✓ 4 classes cancelled`, the day, the reason, how many
  requests were withdrawn (red pill) — and offers **one Close**. The grid is then refreshed from the
  server rather than patched by hand.

**The make-up note.** The grid also paints a class's pending make-up block in the week the make-up
falls in. That block belongs to another week's class, so it is named in a quiet line and never tickable —
ticking it would cancel a class from a different week (user bug report, 2026-11-11, verified on the
demo data: `AMSE2003(T) · week 14 · 8:00 AM ~ 9:00 AM · B100`, while the day's three real classes stayed
tickable).

One cancel path: the single-class *Cancel Class?* flow now goes through the same action with a one-item
set, so it too closes the request its class holds.

Receipts: `ReleaseRequestSlotsTest`, `CancelClassBatchTest`, `MyDayClassesTest`,
`tests/cancel-whole-day.spec.ts`; full suite 557/558 (the one red is the pre-existing
`ReplacementHistoriesTest`). 0 console errors; nothing clips at 1440 px or 390 px.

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
## 2026-11-11 — the two timetable cards split finished + pending

User ruling (2026-11-11): **Total Classes = Normal + Replacement + Pending** and **Teaching Hours** = their
hours (cancelled classes excluded) — and both cards must say it the way the **Cohort** and **Venue** pages
already do: the finished part big, the pending part as a small `+N`, so the two parts always add up.

Both pages now pass the shared builder's existing `{ splitPending: true }` opt-in (`computeSummary`,
ui-common.js). No new maths, no new writer — the same one the Cohort page uses.

Measured on the demo data (Staff 5425, Week 8: 8 normal / 1 replacement / 1 pending / 2 cancelled):

| Card | Before | After |
|---|---|---|
| Total Classes | `10` | **`9`**`+1` — 9 finished + 1 waiting = 10 |
| Teaching Hours | `13` | **`12`**`+1` — 12 finished hours + 1 waiting hour = 13 |

Week 7 reads `11+0` / `14+0` and Week 9 `10+0` / `13+0` — the `+0` tail always renders, exactly like the
Cohort page (`8+0`, `11.5+0`), so the shape never jumps between weeks. Replacements, Pending and Conflicts
keep their plain numbers (a `+N` on the Pending card would be nonsense).

The student page (`student-my-timetable`) carries the same split: 24DFT0001, Week 8 → `11+0` classes /
`16+0` hours. 0 console errors on both pages.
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

## 2026-11-09 (user brief) — the hover tooltip clears the hour header, and a holiday badge stays red on a Today holiday

**Two one-rule style fixes in the shared stylesheet** (`public/css/theme.css`), so every grid page
moves together: My Timetable, Student My Timetable, Cohort Timetable, Venue Timetable, and the day
columns of Replacement Arrangement. No markup, no builder, no booking logic touched.

**1. Tooltip behind the hour header.** Hovering a class block drew its info tip *underneath* the
08:00/09:00 header row. Cause: the tip is `.event-block::after` (z-index 50) but the block is a child
of `td.hour-cell`, and a block's own z-index never escapes its table cell — measured: raising the
block to z-index 500 changed nothing, while raising the **cell** fixed it on all four lecture pages.
The cell is now raised only while its own block is hovered:
`.timetable td.hour-cell:has(.event-block:hover) { z-index: 20 }` — above the sticky header (10) and
the sticky day column (15). The tip's text, position, colours and timing are unchanged. (Replacement
Arrangement is unaffected: it has no `.event-block`; its cell tips use the shared `data-tip`.)

**2. Holiday badge blue on a Today holiday.** On Mon 9 Nov 2026 (Week 8, Deepavali in lieu) the
PUBLIC HOLIDAY badge printed blue. Not a cascade accident from `.today-badge`: a dedicated rule
`.time-col.today.offday .holiday-badge` (added 2026-08-13 by `f5fe0de`, "align to venue-timetable
design") replaced the holiday colour with `--color-primary-container`. Now the badge keeps the
holiday red everywhere, and that blue variant survives only as the column-hover chip
(`.time-col.offday:hover .holiday-badge`, inverse surface) — because an offday column turns solid
red on hover, where a red badge would disappear. **This was the user's choice (option B, 2026-11-09).**

Verified: all four lecture pages show the tip above the header (pixel-sampled band + screenshots);
Mon 9 Nov shows red PUBLIC HOLIDAY + blue TODAY at rest, dark chip while the column is hovered; Week
14's Christmas Thu/Fri holidays stay plain red; ordinary days carry no badge; mobile 390 px card
unchanged (red chip on the blue today card); zero console errors on five pages.

Receipts: `tests/Feature/TimetableBadgeAndTooltipCssTest.php` — 3/3 source invariants (no non-hover
rule may repaint the badge blue; the hover chip exists; the raised cell out-ranks both sticky
layers, compared as numbers, not literals). **Red-check:** restoring the two old rules fails all 3.
`pint` passed, `phpstan` 0, `view:cache` OK, targeted PHPUnit 30/30.

## 2026-11-07 (date/time batch 3, `docs/date-time-format-audit-2026-11-07.md`) — day headers and week ranges lose the leading zero

Day headers read `Thu 5 Nov 2026` (was `Thu 05 Nov 2026`) and the week dropdown / mobile week chip
read `5 Nov 2026 ~ 11 Nov 2026` (was `05 Nov 2026 ~ 11 Nov 2026`). Same shared builder
(`generateWeekData`, `DateHelper.fmt/fmtShort`), so every grid page moves together; the lead-time
note's cutoff date follows. The holiday skip compares the same unpadded shape, so a holiday on a
single-digit day still blocks the slot.

## 2026-11-07 (date/time batch 2, `docs/date-time-format-audit-2026-11-07.md`) — event blocks and the cancel summary join with `~`

The shared grid event block — used by My Timetable, Student, Cohort, Venue and Arrangement —
printed `2:00 PM - 3:00 PM`; it now prints `2:00 PM ~ 3:00 PM`. The Cancel Class success summary
(shared `ClassCancellation`) follows the same change. One builder, so every grid page moves
together; no guard, state or layout changed.

## 2026-11-05 — the Cancel Class? tooltip now names the date, and holidays count as non-working

The user's follow-up brief on the button's hover text (shared `CancelClass.renderButton` — My Timetable, Cohort and
Venue all get it). Two lines, still the shared multi-line `data-tip` design:

> You Can Cancel Classes Scheduled From **Tue, 3 Nov 2026** Onwards.
> Rule: The Earliest Class You Can CANCEL Is 2 Working Days Ago.

- The date is computed at render time by `CancelClass._earliestEligibleLabel()`, which reads the SAME
  `ClassCancellation._cutoffDate()` the S5 guard compares against — one computation, two consumers, so the tooltip
  can never advertise a window the button does not honour.
- `_cutoffDate()` now walks back over **weekends AND the semester's public holidays**, exactly as the brief asks.
  Holiday dates come from `MockData.holidays` (`week` + `dayIndex`) anchored on `MockData.semester.startDate`
  (`_holidayDateKeys()`) — never a hardcoded calendar; a missing payload degrades to the weekend-only rule.
- **Behaviour change, flagged:** eligibility itself follows the same rule. A public holiday inside the two-day
  window pushes the cutoff earlier, so a class on the date that used to squeak in is now refused. The 2026-10-27 law
  had holidays excluded from the count by documented assumption; this brief overrides that. Every other guard
  (ownership, status, Sunday/holiday day, isCancellable's own checks) is unchanged.
- The tooltip design, the button label and the click behaviour are untouched.

**Measured** live on the demo data (today = Thu 5 Nov 2026): the tooltip renders
`You Can Cancel Classes Scheduled From Tue, 3 Nov 2026 Onwards.` / `Rule: The Earliest Class You Can CANCEL Is
2 Working Days Ago.` as two lines (379 × 38 px) above the button. Walk-back probes: today Tue 10 Nov → **Thu 5 Nov**
(skips the Deepavali-in-lieu Monday; the weekend-only walk would say Fri 6 Nov), today Mon 28 Dec → **Tue 22 Dec**
(skips Christmas Eve + Christmas Day), today Wed 4 Nov → Mon 2 Nov, today Thu 5 Nov → Tue 3 Nov.

## 2026-11-05 — "Cancel this Class?" earns its own facts box, a required-reason line and a stated window

The user's 2026-11-05 UI/UX pass on the shared Cancel Class modal (this page includes
`partials/ui-cancel-class-modal`; Cohort and Venue include the same partial, so they get it too):

| Item | Now |
|---|---|
| Title | `Cancel this Class?` (was `Cancel Class`) |
| Width | **+40%** — `.modal--cancel` = **588 px** (420 × 1.4). Declared before the responsive `.modal` media queries, so tablet/phone caps still win |
| Facts | one grey box — the **same** `dl.cancel-details` element the Confirm Cancellation modal uses on `/my-replacements` |
| Section title | `Class Information` (was `This Class`) |
| Rows | Course, **Week**, Day & Date (full weekday), Time (**~** + duration), Venue (`CODE — Name`), Cohort(s) (`+`), Students (`A + B = total`) |
| After the box | a full-width rule, then the static instruction `You MUST Select a Cancellation Reason` |
| Removed | the dynamic `Please select a cancellation reason.` hint (the instruction replaces it; the hint now only carries genuine refusals, e.g. the blank-"Other" message) |
| Bottom-left | `No, Keep Class` (was `Keep Class`) |
| Button tooltip | states the real window — 2 **working** days back, today included, future classes included |

Everything is read from the page payload — the day's own date string, the server's positional `studentCounts` for the
breakdown, and a new `venueName` on the timetable event so the Venue row can print `B010 — Computer Lab B010`.
`CancelClassModal.studentsFor()` (the old twin-sum helper) died with the old preview; the shared
`totalStudentsLabel()` law supplies the breakdown now.

**Receipt (live `:8000`, as 5425, 2026-11-05):** `BMIT2013 (P) — Web-Based Integrated Systems` · `Week 7` ·
`Wednesday · 04 Nov 2026` · `9:00 AM ~ 11:00 AM (2 hours)` · `B010 — Computer Lab B010` ·
`RSD2 (S1) G2 + RSD2 (S1) G3` · `5 + 9 = 14`; modal measured **588 px** at a 1440-wide viewport (560 on the tablet
cap); tooltip renders in three readable lines above the button; the hint line is empty with no reason picked.

**Two findings recorded, not fixed:** `--color-outline-variant` is used by 9 rules in `theme.css` but is **never
defined**, so every hairline that reaches for it renders nothing — the new divider uses the canonical
`--color-outline` instead. And the label reads **Course** (the documented house copy law, and what the merged
My Replacements page prints) rather than the prompt table's "Subject"; it is a one-word change if the user prefers
the old word.

## 2026-11-05 — a refused cancellation now explains itself

Found while rewriting the S6 receipt: when the Cancel Class confirm was **refused**, the modal's message line came out
**blank** — the button re-armed, the dialog stayed open, and nothing said why.

The cause was order, not wording. `_refreshGate()` re-arms the Yes button *and* rewrites the hint from
`ClassCancellation.validate()` — which is an empty string whenever the chosen reason is perfectly valid. The refusal
copy was written **before** that call, so the gate erased it a line later. The message never had a chance.

Both refusal branches now gate first and write the message second, on a **freshly queried** element (the Livewire
round-trip can re-render the modal, so the pre-await node may be detached):

| Refusal | Message now shown |
|---|---|
| the class was cancelled elsewhere (another tab, another user) | `This class is already cancelled.` (the server's own copy) |
| the class left the 2-working-day window, or stopped being cancellable | the guard's own sentence |

Measured in the two-tab receipt (S6): the second tab cancels the class, the first tab's confirm is refused, and the
line reads `This class is already cancelled.` — with no success state, no stored entry, and the block still on that
tab's grid. The validation hints (S7/S8) are untouched: those come from the gate itself and still read correctly.

## 2026-11-05 — the dead undo path is gone (cleanup)

With the Undo affordance retired, everything that only existed to serve it was deleted rather than left lying
around:

- `ClassCancellation.undoViaServer()` (the server round-trip), `ClassCancellation.undo()` (the client reversal),
  the `priorStatus` field it restored, `UNDO_TOAST_MS`, and the dead `?restored=1` arrival toast (its only producer
  was that cross-page redirect).
- `CancelsClasses::cancelClassUndo()` — the Livewire method — and its `class_cancel_undone` audit action. No caller
  was left, and nothing else referenced them. The trait's now-unused `AuditLog` / `DB` imports went too.
- `showUndoToast()` → **`showCancelToast()`**, so the name stops promising an undo it no longer offers. The snooze
  rule (5 s, ✕ or full display counts as seen) is unchanged.
- The generic toast `undoCallback` API stays: other features still use it (notification hide, clearing a selection).

**Kept on purpose:** `exceptionId` on the ledger entry — the server-verified handle that stops a real cancellation
from being dropped as "stale" on reload. That never belonged to the undo.

Nothing user-visible changed; the toast text is identical. `node --check` and PHPStan stay clean.

## 2026-11-05 — Cancel Class is FINAL (the Undo is gone)

User decision (option B): cancelling a class can no longer be reversed. The confirm dialog now says so, and the
toast no longer offers an Undo.

- The confirm state carries one line above the buttons: **This action cannot be `UNDONE`.** — `UNDONE` in
  capitals, bold, **warning** colour (`--color-warning` via the existing `.warn-action` token class; no new class,
  no new colour). Measured in the real modal: keyword colour `rgb(212, 136, 15)`, weight `700`; line 14 px on the
  normal surface colour.
- `ClassCancellation.showUndoToast()` now shows the message with **no callback** — the toast is a confirmation you
  dismiss. Measured: the toast bar's Undo affordance computes `display: none`; the message text is unchanged.
- `ClassCancellation.undoViaServer()` and `Livewire::cancelClassUndo()` are marked **retired** (no caller left);
  they are kept this pass so nothing else can break, and are safe to delete together later.
- The "Just cancelled" chip's Undo on My Replacements was already switched off, so the surfaces now agree.

**Why:** an undone cancellation left its "Scheduled class cancelled" notification behind with no class to point at
(see the notifications-panel entry). Making the action final removes that whole class of stale notices going
forward; the read-time check cleans up the ones already delivered.

## 2026-11-04 — the TODAY button's flash is blue, like the button

User: the Today jump's highlight should be the button's own blue. It painted the shared green
(`--color-success`) like every other jump.

A second keyframe, `bookable-pulse-primary`, uses `--color-primary` with **exactly** the same shape as the
green one — 0.50 s × 3, a 4 px ring at 63 % — so only the colour changes, never the rhythm or the strength.
It is scoped to the today column (`td.today-cell.bookable-flash`, which outranks `td.bookable-flash`), so
Notifications, Earliest bookable and `Go to My Timetable` stay green.

Measured after a real Today jump from another week: animation `bookable-pulse-primary 0.5s x3`, **3**
pulses, peak ring alpha 0.629, 22 today cells flashing, ring resolved to `color(srgb 0 0.301961 0.596078 /
0.63)` — i.e. `#004D98` at 63 %. The jump flash still reports `bookable-pulse` (green), so the two families
stay distinct. No page errors.

## 2026-11-04 — the pulse: 3 flashes, faster, 40% brighter

User: the highlight should flash **three** times (seven was the first ask, then "3 times is enough"),
brighter and quicker. `bookable-pulse` (the shared flash — Today, Earliest bookable, Notifications, and
the new `Go to My Timetable` jump) changes from **one 1.15 s pulse to three 0.50 s pulses**, and the ring
goes from 3 px at 45 % opacity to **4 px at 63 %** — 40 % brighter, by the same measure.

`flashRowPulse()` held the class for 1.3 s, which was sized for one pulse; it now keeps it for the whole
run (3 × 500 ms + slack) or the last flashes would never play.

**One animation for all four callers**, deliberately: the flash is a single language, so a jump feels the
same wherever it starts.

Measured by sampling the element every 16 ms after a real jump: peak ring opacity **0.629** (was 0.45),
peak ring **4.0 px** (was 3.0), **3** pulses counted, animation string
`bookable-pulse 0.5s x3 ease=ease-in-out`, the highlight present for ~1.6 s.

## 2026-11-04 — the page accepts `?repl-hl=` (a replacement's own arrival)

Replacement blocks now carry `data-rid` — the replacement request's id, stamped server-side on the
approved landing event. That is what the new arrival arm targets, because `data-sid` (the class) is shared
with the class's natural blocks and could flash the wrong cell.

`?repl-hl=<requestId>&repl-w=<week>` switches to the week through the page's own `selectWeek`, scrolls the
block into view and flashes it once with the shared `.bookable-flash` pulse. The params are stripped before
matching, so a refresh repeats nothing. **No fallback selector:** a miss flashes nothing.

Measured: `repl-hl=26&repl-w=7` flashed 26 only; `repl-hl=27&repl-w=8` flashed 27 only;
`repl-hl=26&repl-w=8` (wrong week) and `repl-hl=999` flashed nothing, with no console errors.

## 2026-11-04 — the page description speaks the same visual language as My Replacements

Minor UI update (user, all pages): the `.page-desc` line now bolds and uppercases its key terms with
the existing `.info-keyword` class — the convention the merged My Replacements page introduced. The
words are unchanged; only the emphasis markup is new (`description` → `descriptionHtml`), so the
rendered sentence reads identically.

## 2026-11-02 (shared modal) — visible demo reminder above the timeline rail

The class-detail popup's rail (the shared `DetailModal.timeline()`) now prints
one line of plain text directly above it: **"the timeline function got error --
ask SV does this useful/helpful for Them"**. A demo aid, not product copy. The
rail itself is the partially hardcoded one ("In progress" / "Next" are literals,
and it disappears once the request is decided) — parked in
`prompts/extra tasks/task-02-replacement-history-timeline.md`. Styled by
`.modal-timeline-note` (muted token, italic). Delete with the rail rebuild.

## 2026-11-02 (SDD `venue-status-parity` — bugs #5 + #10, shared modal) — the popup quotes the CLASS, and a cancelled class stops sounding healthy

Two one-line fixes in the shared `openClassModal()`; this page's behaviour is
otherwise **untouched** (it is the reference, not the target — its summary cards
stay plain and the new Playwright receipt asserts exactly that).

1. **`Class Ref` prefers the class identity (#5).** The row was
   `'#' + event.id`, and on the venue page `id` is the grid's ROW key (a
   `time_slot` id) — so the same class quoted `#40` here and `#34413` there. The
   row now reads `event.sessionId` when the payload carries one. On this page
   nothing changes (`id` already IS the class id — the receipt re-asserts
   `#23` for BMSE3153).
2. **`Status Description` gained the cancelled arm (#10).** A cancelled class
   used to read "Scheduled class with no issues" on every page (the ternary had
   no `cancelled` branch). It now reads "Class cancelled — a replacement is
   needed", matching the badge and the block note.

## 2026-10-27 (user law, SDD class-cancel-2-working-day-window) — the Cancel window: 2 working days before today + ALL future
**Where this page is concerned:** my-timetable — the Cancel Class birthplace (the modal + button the law widens).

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

## 2026-10-27 (SDD class-cancel-db-persist) — Cancel Class writes the REAL database
**The forward path:** the confirm await now posts through ONE shared Livewire
trait (`App\Concerns\CancelsClasses` — the submitBlocks renderless-array
precedent; no HTTP route): the Yes pending-disables first, the S1–S5/S7-S8
pre-flight runs single-homed (`ClassCancellation.preflight`), then
`window.Livewire.first().call('cancelClass', sessionId, week+1, reason, otherDetail)`
writes the `class_exceptions` row (audited `class_cancelled`; an `Other`
detail rides the audit) and the SERVER response is the truth — ok → the
existing visuals byte-continue (success state, block vanish, ledger +
`exceptionId` stamped for the undo); fail → the honest hint, NO flip.
**The reason radios:** the frozen vocabulary (7 leaves + Other) — the radio
VALUES are the DB enums now (`medical_leave`…; the FROZEN label list), the
labels stay the user's plain text; the Yes gate re-keyed on `'other'`.
**The undo path:** the 5s toast Undo posts `cancelClassUndo` FIRST (one
shared `ClassCancellation.undoViaServer`) — deletes the DB row + audits
`class_cancel_undone` — and ONLY THEN rebuilds/deep-links (the browser
navigating mid-await would kill the undo). A failed undo keeps the cancel
standing with the honest hint.
**Sequels:** the real-DB receipt needs the demo-DB CHECK widen pasted by the
user (`docs/demo-db-data-changes.md`, 2026-10-27 entry). No new spec — the
user tests manually; `tests/cancel-class.spec.ts` locators re-keyed to the
enum values declaratively.

## 2026-10-27 (user law, SDD cancelled-blocks-stay-visible) — the cancelled block STAYS red until the PL approves
**The law (user, verbatim):** "A cancelled class must remain visible on the
timetable as a conflict requiring replacement until the PL approves the
proposed replacement. Cancellation alone must not cause the original
timetable block to disappear."

**Server (`ResolvesTimetableTimeline::buildEventsByWeek`):** the exception'd
pair now renders a `status:'cancelled'` event in its OWN slot (cancelled/
`cancelledReason` label via the ONE `App\Support\ReasonLabel` law, the
`(Proposed ⏳)` hint when a pending proposal covers it, the D-P4 fact ride so
the popup's Replace-Now handoff stays available). The read-time
discriminator: the original slot vanishes ONLY when an APPROVED replacement
request covers the pair (the approved landing block renders at the slot's
own week per the existing D-P10 workflow — 0 extra queries, no check-value
regime, no migration). A REJECTED request auto-reverts the plain
cancelled red.

**Client (ui-common.js):** the two day-event filters stopped discarding
cancelled events; the class family's FIRST arm maps `status:'cancelled'`
to the EXISTING `event-conflict` (no new CSS — the §10.0 law); the
`(Cancelled)` note is the third sibling in `buildReplacementNote` (the
TIP = `{cohort · CANCELLED}` via the existing composition — the user's
post-freeze decision: NO reason string in the tip/note; the label lives
on the home badge). `computeSummary`'s conflicts tally now INCLUDES
cancelled blocks; `myTeachingStats` keeps them OUT of Total Classes /
Teaching Hours (the honest-numbers law — a class that doesn't run isn't
taught) — the blade filters are gone (the full arrays reach the summary).

**Gates:** phpunit 262 green (4 new `CancelledBlockStaysVisibleTest`
receipts + the upserted `TimetableWiringTest` red-block test — the
cancelled-only week now renders the block, NOT the empty state); pint ✅;
phpstan ✅; NO new Playwright spec (the user tests manually).
## 2026-10-27 (user law, BMSE3153-class-info) — the multi-cohort breakdown in the Class Details
**The law:** no bare `27` for a multi-cohort class — the Class Details show
the per-cohort counts (`14 + 13 = 27`), calculated from the real data.
**Payload:** `ResolvesTimetableTimeline::baseEvent` adds the positional
`studentCounts` array (parallel to the `cohorts` list — the mock-data
convention, counts from `cohorts.student_count`).
**Modal (openClassModal extraFields):** a multi-cohort class renders
`Total Students = 14 + 13 = 27`; single-cohort keeps the plain count.
**Receipts (Playwright):** BMSE3153(P) #23 → Cohort `RSD3(S1)G2 + RSD3(S1)G3`
+ `14 + 13 = 27`; single-cohort BMIT2154(L) #7 → `RSD2(S1)G1` / `16`
(unchanged). No hardcoded values.

## 2026-10-27 · breakdown logic promoted to the shared totalStudentsLabel
Follows 910b97c: the inline `A + B = total` construction in the Class Details modal
now calls `window.totalStudentsLabel(event)` (ui-common.js) — the venue page's slot
modal became the 3rd copy, so per promote-on-3rd the helper moved to ui-common.js
and this page's copy was retired. Behavior unchanged (multi-cohort `A + B = total`,
single-cohort plain count, `—` absent).
## 2026-10-27 (SDD mock-statics-die) — receipt note
The `MockData.cohorts` registry + the `arrangementWeeks` scaffold (0
live consumers, the payload-driven walk supersedes) are deleted from
mock-data.js. This page's data was already fully DB-wired. The cohort
shrink (cohorts at 7–10 students) rides the payload — the Total Students
rows reflow automatically (`8 + 7 = 15` on BMSE3153(P)).
## 2026-10-27 (SDD b005-diploma-allowed) — receipt note
The b005-derived `conflict` status arm in the timeline payload dies:
every session renders normal unless a real exception/holiday hits it.
The standing AMIT2034(P) B005 block (a red fixture of this page for the
whole of the 10-27 session) renders clean.
## 2026-10-27 (SDD makeup-busy-vector) — receipt note
The arrangement availability now honours the approved/pending make-up
slots in the lecturer/cohort busy vectors (the bug9 double-book fix);
this page's own rendering was already correct (the `event-replacement`
block receipts rr #1) and is untouched.

## 2026-11-15 — below 1280 the timetable is the approved mobile preview
SDD lane `my-timetable-responsive-prompt` (T1–T19). Above 1280 nothing changed: same full
week, same legend and cards, geometry within a pixel of before.

- **Phone (≤767)**: one day at a time as cards — time range and venue large, course code and
  type under it, one grey note line, the status word in the block's own colour (only
  Cancelled / Conflict; a holiday card is the conflict red, as the grid already painted). The
  word **replaces** the old `(Cancelled)` note rather than sitting beside it, so the line reads
  `✕ Cancelled` once, with a date note in front when there is one. A
  seven-chip day strip sits under the week row, which pins beneath the top bar. Overlapping
  classes get a 5px left strip and an `Overlaps …` line on **every** card of the clash, and
  the same words in their `aria-label`.
- **Tablet (768–1279)**: two days at 768–1023, three at 1024–1279, from the selected day and
  clamped at Mon/Sun. It is a **transposed** grid the page builds from the same payload, not
  the old table with rows hidden — that table has days as rows and 22 half-hour columns, so
  hiding rows would have produced unreadable ~32px columns.
- **Week summary** (`#ttSummaryButton`, below 1280 only): opens a sheet holding the legend,
  the five cards and a built semester-range line. `SummarySheet` is switched off on this page
  — its `sync()` relocates `#summarySection` at ≤768 regardless of the header button, so two
  relocators would have fought over one node. The header's ⓘ for it is gone; Esc closes one
  layer, Tab stays inside, focus returns to the button.
- **Desktop**: the blocks now print `✕ Cancelled` / `⚠ Conflict` under the time, in the
  block's own colour, and carry one `data-tip` instead of the `data-name` + `data-tip2` pair
  (same sentence as before, byte for byte). The details pop-up's Status row reads
  **`Class Cancelled`** on this page only, so it is not read as the *request* being cancelled.
- **Phone week label** no longer clips: `Week 8 · 9 Nov ~ 15 Nov` at 320–430 (the row wraps
  under 390 so the label is never cut), and the print button is hidden below 768 exactly as
  the approved preview hides it.
- `buildTimetableGrid()` gained two changes, both behind a `responsive` flag: Cohort, Venue
  and Replacement Arrangement render byte-identically, pinned against a captured baseline.

Checks: 21 responsive receipts (320/360/390/430/768/1024/1280/1440, both themes, keyboard,
`hasTouch`, print emulation), the three-caller pin, and zero page errors. Two defects found by
the receipts were fixed the same day: the sheet painted only its range line (the mode rules
matched the relocated nodes too) and Enter/Space on a card opened nothing (the shared key
seam reads `__eventData`, which the built cards did not carry).

### Correction, same day — the day chip shows the date, not the class count
The chip's second line read the number of classes (`Mon 2`). The approved preview puts the **day of
the month** there (`Mon` over `16`) and keeps the abbreviation small, so the chip answers "which day
is this?"; the class count moves into the chip's accessible name, where a screen reader still gets it.

### Correction, same day — nothing on the strip is dimmed
Days after today were drawn at 62% opacity, which read as "disabled" rather than "later in the week".
Every chip now reads at full strength; only the selected outline, today's dot and a holiday's red mark
one.

### Correction, same day — a public holiday is a panel, not a red card
A holiday day no longer draws its classes as red cards. It draws one panel with a calendar icon,
`Public Holiday · Deepavali Holiday (In Lieu)`, the date, and the next-class hint inside it
(`Next class → Tue 10 Nov · 2–4 PM`, with the venue). An empty day gets the same panel reading
`No classes on Sunday`. Cards now only appear on a day that has classes.

### Prototype comparison, same day — four details followed, one kept
Following the approved prototype: the day heading now names the date (`Monday, 16 Nov 2026`); the
Week summary sheet's header carries `Week 9 · 202605 Semester · 21 Sep 2026 ~ 27 Dec 2026` as a
subtitle (and the range line that used to repeat it inside the body is gone); the semester chip is the
short `202605 Semester` on a phone; the page title is 20px on a phone instead of 18px. The Week
summary **button** keeps its words — that one was kept as it is on request.

### Prototype comparison, same day — the Week summary panel is taller
It now opens tall, covering about 85% of the screen as the approved prototype does (measured
390×701 against the prototype's 390×698), so the legend and all five cards are visible with far less
scrolling. Closing it is unchanged: ×, Esc, or a tap on the dimmed page behind.

### Prototype comparison, same day — the day chip's spoken name
A screen reader now hears `Monday, 9 Nov 2026, 1 class, Today, Deepavali Holiday (In Lieu)`: the date
and the class count kept from the shipped wording, plus `Today` and the holiday's own name from the
prototype. The word "selected" is gone because the chip is already marked as the pressed one.

### Prototype comparison, same day — "today" is marked even when you look at another day
The strip now keeps its current-day mark on today while you browse a different day; the pressed state
still says which day you picked, so the two never say the same thing twice. Screen readers only.

### Prototype comparison, same day — drawn symbols beside "Cancelled" / "Conflict"
The cross and the warning triangle are now small drawn icons instead of typed characters, so they look
the same on every phone instead of shifting with the device's fonts. Both the class card and the
desktop block carry them, in the block's own colour.

### Prototype comparison, same day — the desktop block's status word is smaller
9px instead of 11px, as the prototype has it, so the word sits inside a narrow block without crowding
the code, venue and time. The phone card's word keeps its own size.

### Prototype comparison, same day — the tooltip names a lecturer only when it isn't you
Your own classes keep the short tooltip; a class taught by someone else (a replacement) now names who
teaches it, between the cohorts and the status.

### Two bugs fixed, same day — TODAY's date, and a holiday's classes
- **TODAY** now lands on today's **day**, not just today's week. The button moved the week while the
  strip kept the weekday you were reading, so "Thursday 26 Nov → TODAY" showed Thursday 19 Nov on a
  phone or iPad. The whole week is on screen at desktop, which is why it only showed up on smaller
  screens.
- **A public holiday** now shows its notice **and** the day's class cards beneath it. The first cut
  replaced the cards with the notice, so a holiday appeared to have no classes below 768px while the
  desktop grid still drew them.

### A pending proposal replaces the "Cancelled" word
- A cancelled block or card that already says **(Proposed ⏳)** no longer also says **✕ Cancelled** —
  one answer instead of two, and the proposal is the live one. A plain cancelled class keeps its word,
  and a conflicted class with a proposal keeps both the ⚠ and the hint.

### Round 2 against the prototype — nine fixes
- The week dropdown copies the prototype on each size: bigger, normal text from tablet width up, and
  every phone label now fits instead of ending in `…`.
- The tablet heading names both days **and** their dates (`Mon, 23 Nov 2026 ~ Tue, 24 Nov 2026`).
- An empty day is no longer a box, and it says which date it is: **No classes on Sunday, 22 Nov 2026**.
- A week with no classes at all shows one panel — **No classes this week** — with the next class
  underneath, instead of an empty grid.
- The Week summary panel is only as tall as what it holds, and it has a **Close** button at the bottom.
- The help dialog follows the prototype: title on the left, page name underneath, labelled sections.

### Lane closed
- The `my-timetable-responsive-prompt` lane (this page's responsive rebuild, both bug fixes, the
  Proposed/Cancelled ruling and the nine round-2 rulings) was **archived 2026-11-16** to
  `.sdd/archive/2026-11-16-my-timetable-responsive-prompt/`. No behaviour change.
