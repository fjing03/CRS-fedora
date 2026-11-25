# Class cancellation email (FR 1.9)

**Status:** Implemented and verified. Independent review: PASS, no blockers (`/tmp/crs-cancel-mail.cAeB2U/review.txt`). Eligible recipients are deduplicated per user and per occurrence (original session + week; approved request ID). The queued mailable carries only scalar snapshots, never the unsaved landing model.

## Decision and scope

Staff cancellation of either an original timetable class or an approved replacement informs the affected cohort students by queued email, in addition to unchanged in-app notices. One email per student account per successful action, containing only the cancelled occurrences linked to that student's cohort. A shared class reaches every attached cohort; no staff copies. A pending request withdrawal alone is not a scheduled class cancellation. Use only the committed batch's cancellation targets, not pending withdrawals or linked request history.

## Design and acceptance

- Use `CancelClassBatch` after the outermost commit, collecting originals from freshly validated sessions and approved replacements from the existing landing projection. No emails for a refused or rolled-back action. Existing in-app fan-out remains per class. Post-commit mail failures are reported without changing the successful cancellation result or interrupting other recipients if a single enqueue fails.
- Group by student account, skip blank/invalid addresses, queue a separate plaintext mailable per student (no shared To/CC). Snapshot the module code/type, date, full time range and room; distinguish original vs approved replacement. Replacement details come from the actual landing, not its source. No private cancellation reason, free-text detail, or other recipients in the body.
- Explicitly select the existing `log` mailer for cancellation mail, regardless of the default mailer. No SMTP, environment/config or other mail workflow changes. No live queue worker or DB writes to verify.

## Tasks

- [x] Independent read-only review. Documented deduplication, scalar snapshots and the SMTP exception.
- [x] Added batch email fan-out, mailable and template; updated the queue runbook.
- [x] Verified on socket-only PostgreSQL at port 55445: 42 cancellation tests passed (914 assertions). Checked single original, cross-week approved landing, mixed batch, named `log` transport with SMTP as default, invalid address exclusion, privacy, refusal, rollback and pending-only withdrawal. Pint and PHPStan passed. The two existing request-submission email test failures reproduced before and after this change. No real emails were sent; existing databases and their queues were untouched. Isolated cluster stopped.
