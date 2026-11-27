# Viva presentation day — real staff email demo (7 Dec 2026, noon)

**Goal:** during the FYP presentation on **Mon 7 Dec 2026 ~12:00**, show a real email
landing in a DCIT staff inbox from the auto-reject rule, plus the in-app notice.

**Facts this plan rests on**

- viva repo `../CRS-demo`, DB `class_replacement_viva`, app on `http://127.0.0.1:8001`.
- viva semester `202605` = **2 Nov 2026 → 7 Feb 2027**, so 7 Dec = **week 6, Monday**, day 0.
- viva `.env`: `MAIL_MAILER=smtp` (real Gmail `foojing03@gmail.com`), `QUEUE_CONNECTION=database`.
- **No scheduler and no queue worker run on this machine.** The sweep only fires when typed;
  queued mail only leaves when a worker runs.
- 13 of 14 staff addresses are `@tarc.edu.my.invalid`; only `5770 limjz@tarc.edu.my` is real.
  All 155 student addresses are real `@student.tarc.edu.my` (unchanged by this plan).
- Auto-reject fires when the proposed start is ≤ 180 working minutes away **or already past**
  (`WorkingHours::gapMinutes()` returns 0 for a past target), so a stale pending row is always due.

**Held-back addresses (user instructions, final):** `3825 Teng Nga Sing` (`tengns@`)
stays `.invalid` and `4127 Patricia G Kissol` now carries the demo mailbox
`poongfj@gmail.com` — neither is unmasked on the day.

**5770 is stubbed until the presentation.** `5770 limjz@tarc.edu.my` was set to
`limjz@tarc.edu.my.invalid` on 2026-11-27 so no real mail can leak while testing;
**un-stubbing it is the first line of the day-of unmask block (§4)**.

## Timeline

| When | What |
|---|---|
| now → **Wed 2 Dec** | last moment to create 5770's pending request (3-working-day booking gate) |
| now → 6 Dec | reject #34 and #36 **while the stubs are still in place**; rehearse on `class_replacement_testing` |
| 6 Dec | snapshot, stage the unmask script, verify the pending row |
| **7 Dec ~11:30** | snapshot already done → unmask the **8** DCIT rows → clear caches → start worker |
| **7 Dec 12:00** | `requests:auto-reject` → in-app notice + real email to 5770 |
| 7 Dec after | revert those 8 rows, stop worker, log |

## 1. Create 5770's pending request (do by Wed 2 Dec)

Earliest bookable date from Fri 27 Nov is **Wed 2 Dec 2026** (cutoff = 3rd working day:
30 Nov, 1 Dec, 2 Dec). Same-day slots are never bookable.

1. Log in as staff **5770** on `:8001`.
2. Cancel his **Tue 1 Dec** BMIT2013 lecture (week 5). Cancel has no notice gate.
3. Submit a replacement for that cancelled occurrence landing **Wed 2 Dec**, on a free
   2-hour block (4 contiguous 30-min cells, lecture-capable room — it is an `L`).
4. Verify: `replacement_requests` row in 5770's name, `status = 'pending'`, proposed start
   Wed 2 Dec. It will stay pending until the presentation.

**Do not run `requests:auto-reject` on viva before 7 Dec.** It would spend this row early.

## 2. Clear the two stale demo rows (while stubs are on)

#34 and #36 are pending, proposed 30 Nov 15:00 and 5 Dec 09:00, both owned by 5425.
Reject them through the PL queue **before unmasking**, so Surayaini receives no real email.

Verify after: `SELECT status, count(*) FROM replacement_requests GROUP BY status;`
→ exactly **one** pending row, the 5770 one.

## 3. Snapshot (7 Dec, before any write)

```
pg_dump -Fc -h 127.0.0.1 -p 5432 -U philler class_replacement_viva \
  > /home/philler/Desktop/tarumt/backups/class_replacement_viva-pre-email-demo-20261207.dump
pg_restore --list <the dump> | head   # must open
sha256sum <the dump>
```

## 4. Unmask the 8 DCIT rows + un-stub 5770 (one transaction)

Print the target first and refuse on any mismatch (db name, port, socket, data dir).
Each `UPDATE` is guarded on its current `.invalid` value, so a re-run is a no-op.

```sql
BEGIN;
UPDATE users SET email = replace(email, '.invalid', ''), updated_at = now()
 WHERE email IN (
   'chienge@tarc.edu.my.invalid',
   'leeyeefong@tarc.edu.my.invalid',
   'christopherl@tarc.edu.my.invalid',
   'limjz@tarc.edu.my.invalid',
   'surayaini@tarc.edu.my.invalid',
   'norshikin@tarc.edu.my.invalid',
   'mohdnurrahmat@tarc.edu.my.invalid',
   'jeftheredward@tarc.edu.my.invalid',
   'danielroyd@tarc.edu.my.invalid'
 );
-- expect UPDATE 9
COMMIT;
```

Not touched: `3825 tengns@` (held back), `4127 patriciagk@` (superseded — now
`poongfj@gmail.com`, the demo mailbox), `5770 limjz@` (already real),
DACB 4363/5254, DSSH 3799, all 155 students.

```
cd ../CRS-demo && php artisan optimize:clear && php artisan config:clear
```

## 5. Worker + sweep

```
cd ../CRS-demo
php artisan queue:work --tries=1        # leave running for the demo window
php artisan requests:auto-reject --dry-run   # expect: 1 due
php artisan requests:auto-reject             # expect: 1 rejected
```

Then show: 5770's bell (in-app notice, decision maker `System`) and the Gmail inbox
(`limjz@tarc.edu.my`, subject `[CRS#<id>] Your replacement request was rejected — <module>`).

## 6. Revert (immediately after, same transaction shape)

```sql
BEGIN;
UPDATE users SET email = email || '.invalid', updated_at = now()
 WHERE email IN (
   'chienge@tarc.edu.my', 'leeyeefong@tarc.edu.my', 'christopherl@tarc.edu.my',
   'limjz@tarc.edu.my', 'surayaini@tarc.edu.my', 'norshikin@tarc.edu.my',
   'mohdnurrahmat@tarc.edu.my', 'jeftheredward@tarc.edu.my', 'danielroyd@tarc.edu.my'
 );
-- expect UPDATE 9
COMMIT;
```

Verify: `SELECT count(*) FROM users WHERE email LIKE '%.invalid';` → **13** again.
Then `php artisan config:clear` and stop the worker.

Restore-from-dump is the fallback only: the dump predates step 4, so restoring also
discards the demo's own writes (the 5770 booking, the #34/#36 rejections).

## 7. Pre-flight the week before

- [ ] viva checkout has the notices commit (`e2f7c00`) — without it the sweep sends nothing.
- [ ] viva checkout has `f91a255` if cancellation mail is also shown.
- [ ] `php artisan requests:auto-reject --dry-run` on viva reports what is due.
- [ ] **viva now sweeps itself** (crontab line pinned to `class_replacement_viva`, added 2026-11-27):
  any pending request is rejected within 5 minutes of becoming due, and the proposer is emailed.
  A demo row must therefore be seeded to become due **during** the slot, not before.
- [ ] Gmail app password still valid (`MAIL_PASSWORD` in `../CRS-demo/.env`).
- [ ] Rehearsal of the same sweep done on `class_replacement_testing`, not viva.

## 8. Risks on the day

- Unmasking early (before the presentation morning) means any stray demo click emails real staff.
- 5770's request is single-use: if it is approved or rejected earlier, there is no second chance.
- The pending row reserves its Wed 2 Dec cells until 7 Dec; week-5 grids show them as occupied.
- `chienge@`, `tengns@` and `patriciagk@` are stated by the user to be real addresses; `chienge@`
  and `christopherl@` are included, `tengns@` is held back, and `4127` was moved to
  `poongfj@gmail.com` on 2026-11-27.
- Counts to confirm on the day: **9** rows un-stubbed (8 DCIT + 5770), **4** staff left
  `.invalid` (`tengns`, DACB 4363/5254, DSSH 3799), and the non-stub staff are those 9
  plus `4127 poongfj@gmail.com`.
- Send volume: 1 email to the proposer, plus whatever else the demo triggers
  (a submit alerts both PLs — real addresses after unmasking).
