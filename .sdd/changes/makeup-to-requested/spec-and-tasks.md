# "make-up" → "requested" (user-visible copy only)

**Status:** applied in `CRS-fedora-backend`; viva port pending.

Replace the words **make-up / makeup** wherever a user reads them with **requested**
(and **request** where the sentence already meant "a request"). Internal identifiers,
PHP/JS comments, test names and docs keep their wording: renaming `makeUps`,
`MakeUpBusyVectorTest` or a `_makeUpNote()` method changes nothing a user sees and would
churn 60+ files.

Scope = display strings only, 9 files:

| Surface | Before | After |
|---|---|---|
| `mail/replacement-submitted` | `Make-up slot:` | `Requested slot:` |
| `mail/replacement-decided` | `Make-up slot:` | `Requested slot:` |
| `mail/replacement-decided` | `Your make-up class is now on the timetable at its new slot.` | `Your requested class is now on the timetable at its new slot.` |
| `mail/replacement-decided` | `You may submit a new make-up request for that occurrence.` | `You may submit a new request for that occurrence.` |
| my/cohort/student timetable + home summaries | `Needs make-up` | `Needs request` |
| my/cohort timetable summary foot | `Each conflict needs a make-up class to be arranged.` | `Each conflict needs a requested class to be arranged.` |
| student timetable summary foot | `Your lecturer must arrange a make-up class.` | `Your lecturer must arrange a requested class.` |
| arrangement grid header | `⏳ Pending make-up — awaiting approval` | `⏳ Pending request — awaiting approval` |
| request-approval badges (3) | `This make-up slot is NO LONGER FREE` | `This requested slot is NO LONGER FREE` |
| `ui-common.js` cancel-day note | `1 make-up block` / `N make-up blocks` | `1 requested block` / `N requested blocks` |

Decisions:
- approved-class copy still says "requested class" (the user chose the word); "replacement"
  would be more precise after approval and is a one-line revert each if wanted.
- no database, schema, route or identifier change; no new dependency.
- tests assert none of these strings (checked), so no test edits.

Acceptance: no user-visible "make-up" remains in the 9 files; the copy reads naturally in
the email and in the summary-card legends; PHP/JS unchanged elsewhere.
