# Auto-reject notices (FR 2.13 / Objective §1.1.4)

A system rejection must notify the proposer, just like a PL rejection. Reuse the existing rejection notification and `ReplacementDecided` mail, identifying the decision maker as `System`. Snapshot the proposed span before releasing slots, using the request mapper. Only dispatch after the successful outer commit, with the configured mailer. A mail queue error must not suppress the in-app notice or stop the sweep; report delivery errors. Keep the deadline, slot release, audit and null approver unchanged. No schema, scheduler, live DB, mail configuration or viva deployment changes.

Acceptance: one in-app notice and one queued email to the proposer with the reason and full proposed span; repeat sweeps, dry runs, and rollbacks create neither. Verify with isolated PostgreSQL and mail fakes.

- [x] Independent review: content PASS (`/tmp/crs-auto-notices.5EjLPw/review.txt`). The reported process blocker assumes the generic multi-artifact flow; this repo's user-approved compact lane explicitly allows this single artifact and review round (`AGENTS.md`, SDD cost rule).
- [x] Implement and verify the notices. Guard missing proposers like the PL path. Use the default mailer, and report dispatch errors with Laravel `report()` without interrupting the sweep. In the notification centre, identify the sender as `System`, not the proposer; preserve the actual null approver.

Verification: 13 auto-reject tests and 2 focused notification bridge tests passed on verified isolated PostgreSQL. Seven additional bridge assertions on fixture schedules failed and reproduced on an unmodified `HEAD` snapshot (`/tmp/crs-auto-notices.5EjLPw/baseline.txt`). Pint and PHPStan passed. No live email was sent; no live database, scheduler, or viva checkout was changed.
