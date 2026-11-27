/**
 * MPU-3133 hand-check receipt — the cross-faculty case from Objective 1.
 *
 * The MPU-3232 receipt pins the cross-YEAR stack. This one pins the other headline
 * case Chapter 1 names (§1.3.4): one module shared across two faculties, where the
 * combined group is exactly the capacity of its room.
 *
 * WHAT IS BEING CHECKED
 *   Class        MPU-3133 Falsafah dan Isu Semasa, Tutorial, session id 57
 *   Occurrence   Thursday 11:00–12:00, week 12 (Thu 10 Dec 2026), venue B015
 *   Lecturer     Muada Bin Ojih (staff 3799)
 *   Stack        RBU1(S1)G1 (10) + RAF2(S3)G4 (6) + RAF2(S3)G2 (5)
 *                + RSD2(S1)G2 (5) + RSD2(S1)G3 (9) = 35 students
 *   Swap         B015 is a 35-seat tutorial room: 35 students in 35 seats, the
 *                tightest capacity case in the prototype. One seat less and the
 *                room would fail the filter, so this also exercises the boundary.
 *
 * HOW THE EXPECTED LIST WAS DERIVED (before the screen was read)
 *   Source: dataset/import/programmes-schedules-202505.csv (the five cohorts'
 *   blocks), dataset/import/lecturers-schedules-202505.csv (Muada's own blocks)
 *   and the venue timetable for B015. Week 12 carries no public holiday and no
 *   recorded class exception, so the weekly pattern applies unchanged.
 *
 *   Blocked spans per day (half-hour grid, 0 = 08:00 … 21 = 18:30):
 *     Mon 09:00–13:00  BMIT1173 09–11 · BMIT2203 11–13 · MPU-3103 11–12
 *         13:30–15:30  BMMS1743 · 14:00–15:00 MPU-3232
 *         10:00–12:00  the lecturer's own MPU-2302 and MPU-3103
 *     Tue 09:00–11:00  BMCS2063
 *         12:00–16:00  BMCS2063 12–14 · BMMS1743 13:30–15:00 · BMIT2013 14–16
 *     Wed 09:00–12:00  BMIT2013 09–11 · BBBE1033 10–12 · MPU-3302 / BMIT2203 11–12
 *                and B015 itself is taken 09:00–16:00 (AMSE2013, BMIT2073,
 *                BMSE2163), so the venue closes the whole teaching day
 *         13:00–16:30  BMSE2163 13–16 · BMIT1723 13:30–16:30
 *     Thu 09:00–10:30  BBBE1033 09–10:30 · BMIT2203 09:30–10:30
 *         11:00–14:00  MPU-3133 itself · BMIT1173 12–14 · BMSE2163 12–13
 *         13:30–14:30  the lecturer's own MPU-2212
 *     Fri 10:00–13:00  MPU-3232 Tutorial 10–11 · BMCS2053 11–13
 *         14:00–16:00  BMCS2053 14–15 (B103) and 15–16 (B009)
 *     Sat nothing
 *
 * READ-ONLY. No submit, approve or reject is ever issued; the run asserts that.
 *
 *   CRS_BASE=http://127.0.0.1:8000 npx playwright test tests/mpu3133-handcheck.spec.ts
 */

import { test, expect } from '@playwright/test';
import { BASE, DAYS, clock, readGrid, availableHours, selectWeek, login } from './helpers/arrangement-grid';

/** Week 12 of semester 202605 — the 0-based index the week selector uses. */
const WEEK_INDEX = 11;
const WEEK_LABEL = 'Week 12';

/** The hand-derived answer: available cell indices per day index (0 = Monday). */
const EXPECTED_AVAILABLE: Record<number, number[]> = {
  0: [0, 1, 10, 15, 16, 17, 18, 19, 20, 21],
  1: [0, 1, 6, 7, 16, 17, 18, 19, 20, 21],
  2: [0, 1, 17, 18, 19, 20, 21],
  3: [0, 1, 5, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  4: [0, 1, 2, 3, 10, 11, 16, 17, 18, 19, 20, 21],
  5: Array.from({ length: 22 }, (_, h) => h),
  6: [],
};

/** Cells the derivation says must NOT be bookable, with the reason. */
const EXPECTED_BLOCKED: Array<[number, number, string]> = [
  [0, 4, 'Mon 10:00 — the lecturer teaches MPU-2302'],
  [1, 2, 'Tue 09:00 — cohort core module BMCS2063'],
  [2, 2, 'Wed 09:00 — B015 is taken by AMSE2013 09:00–11:00'],
  [2, 10, 'Wed 13:00 — B015 is taken by BMSE2163 13:00–15:00'],
  [3, 6, 'Thu 11:00 — the MPU-3133 class being replaced still holds B015'],
  [3, 11, 'Thu 13:30 — the lecturer teaches MPU-2212'],
  [4, 4, 'Fri 10:00 — the MPU-3232 Tutorial (same cohorts) is running'],
  [4, 14, 'Fri 15:00 — cohort core module BMCS2053'],
];

test.describe('MPU-3133 hand-check (Objective 1 cross-faculty, read-only)', () => {
  test('the week-12 grid matches the hand-derived slots for the five-cohort stack', async ({ page }) => {
    test.setTimeout(60_000);

    const writeRequests: string[] = [];
    page.on('request', (request) => {
      if (/submit|approve|reject/i.test(request.url()) || /submit|approve|reject/i.test(request.postData() ?? '')) {
        writeRequests.push(request.url());
      }
    });

    // Muada (3799) owns this class, so this receipt logs in as him. The setup
    // project has no saved state for staff 3799, and Fortify throttles logins.
    await login(page, process.env.CRS_STAFF_ID ?? '3799');
    await page.goto(
      `${BASE}/replacement-arrangement?session=57&week=12&from=my-timetable`,
      { waitUntil: 'networkidle' },
    );
    await page.waitForSelector('#timetable .cell-content', { timeout: 20_000 });

    // Identity: five cohorts across two faculties, 35 students in a 35-seat room.
    const details = await page.evaluate(
      () => (document.querySelector('#classDetailsCard') as HTMLElement | null)?.innerText.replace(/\s+/g, ' ').trim() ?? '',
    );
    expect(details).toContain('RBU1 (S1) G1');
    expect(details).toContain('RAF2 (S3) G4');
    expect(details).toContain('RAF2 (S3) G2');
    expect(details).toContain('RSD2 (S1) G2');
    expect(details).toContain('RSD2 (S1) G3');
    expect(details).toContain('10 + 6 + 5 + 5 + 9 = 35');

    // The arrival pin opens the week before the target; select week 12 explicitly.
    await selectWeek(page, WEEK_INDEX);

    const snapshot = await readGrid(page);
    console.log(`[mpu3133] week=${snapshot.weekText} venue=${snapshot.venue}`);

    expect(snapshot.week, 'the grid must be painting week 12 (index 11)').toBe(WEEK_INDEX);
    expect(snapshot.weekText).toContain(WEEK_LABEL);
    expect(snapshot.venue, 'the class is arranged in its own 35-seat room').toContain('B015');

    for (const day of [0, 1, 2, 3, 4, 5]) {
      expect(
        availableHours(snapshot, day),
        `${DAYS[day]} ${snapshot.weekText}: available cells must equal the hand-derived list`,
      ).toEqual(EXPECTED_AVAILABLE[day]);
    }

    const sunday = snapshot.marks[6] ?? {};
    expect(Object.keys(sunday).length).toBe(22);
    expect(Object.values(sunday).every((mark) => mark === 'u'), 'Sunday must read as the read-only column').toBe(true);

    for (const [day, hour, reason] of EXPECTED_BLOCKED) {
      expect(
        snapshot.marks[day]?.[hour],
        `${DAYS[day]} ${clock(hour)} (cell ${hour}) must be blocked — ${reason}`,
      ).not.toBe('A');
    }

    const total = [0, 1, 2, 3, 4, 5].reduce((sum, day) => sum + availableHours(snapshot, day).length, 0);
    expect(total, 'the five-cohort stack has 73 valid half-hour cells in week 12').toBe(73);

    expect(writeRequests, 'this receipt must not perform any write action').toEqual([]);
  });
});
