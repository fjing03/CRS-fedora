/**
 * MPU-3232 hand-check receipt — Objective 5's fourth measurable check.
 *
 * Chapter 1 (§1.1.5) promises: "The engine output on the MPU-3232 stack must be
 * matched against the hand-checked valid slots." This spec is that comparison.
 *
 * WHAT IS BEING CHECKED
 *   Class        MPU-3232 Entrepreneurship, Lecture, session id 1
 *   Occurrence   Monday 14:00–15:00, week 12 (Mon 7 Dec 2026), venue B002
 *   Lecturer     Tan Sharon (staff 4363)
 *   Stack        RSD2(S1)G2 (5) + RSD2(S1)G3 (9) + RSD3(S1)G3 (9) = 23 students
 *   Swap         B002 is a 35-seat tutorial room, so the capacity filter passes
 *                by 12 seats and the room stays eligible for a Lecture (R1).
 *
 * HOW THE EXPECTED LIST WAS DERIVED (done BEFORE looking at the screen)
 *   Source: dataset/import/programmes-schedules-202505.csv (cohort blocks) and
 *   dataset/import/lecturers-schedules-202505.csv (the lecturer block), i.e. the
 *   same rows the seeder loaded — not the engine's answer.
 *   Week 12 carries no public holiday and no recorded class exception, so the
 *   weekly pattern applies unchanged.
 *
 *   A cell is expected AVAILABLE when, in that 30-minute cell:
 *     · B002 is not occupied by a class,
 *     · Tan Sharon is not teaching,
 *     · none of the three stacked cohorts has a class,
 *     · the day is not Sunday (the grid's read-only column).
 *
 *   Blocked spans per day (half-hour grid, index 0 = 08:00 … 21 = 18:30):
 *     Mon 09:00–13:00  BMIT1173 09–11 · BMSE3153 09–11 · BMIT2203 11–13
 *         + 14:00–15:00 MPU-3232 itself (venue and lecturer both busy)
 *     Tue 09:00–11:00  BMCS2063
 *         12:00–16:00  BMCS2063 12–14 · BMSE3153 13–14 · BMIT3273 14–16 ·
 *                      BMIT2013 14–16
 *     Wed 09:00–16:00  BMIT3173 09–11 · BMIT2013 09–11 · BMIT2203 11–12 ·
 *                      BMIT2073 11–13 · BMSE2163 13–15 · BMIT2073 14–16
 *     Thu 09:00–16:00  BMIS2113 09–11 · BMIT2203 09:30–10:30 · MPU-3133 11–12 ·
 *                      BMSE2163 12–13 · BMIT1173 12–14 · BMIS2113 13–14 ·
 *                      BMIT3173 14–16
 *     Fri 10:00–13:00  MPU-3232 Tutorial 10–11 · BMCS2053 11–13
 *         14:00–16:30  BMCS2053 14–15 · BMIT3273 14:30–16:30
 *     Sat nothing
 *
 * READ-ONLY. This spec never submits, approves, rejects or touches SQL. It
 * navigates and reads the DOM, and it asserts that no request whose URL names a
 * write action was issued during the run.
 *
 * TARGET. It runs against whichever database the given BASE serves, because it
 * needs MPU-3232 to exist. On this machine that is :8000 (class_replacement_fresh);
 * the :8030 testing lane is empty and cannot host this check.
 *   CRS_BASE=http://127.0.0.1:8000 npx playwright test tests/mpu3232-handcheck.spec.ts
 */

import { test, expect, type Page } from '@playwright/test';

const BASE = process.env.CRS_BASE ?? 'http://127.0.0.1:8000';
const STAFF_ID = process.env.CRS_STAFF_ID ?? '4363';
const PASSWORD = process.env.CRS_STAFF_PASSWORD ?? 'Tarumt@2026';

/** The half-hour grid, index → clock label (ui-common.js `hours`). */
const HOURS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00', '18:30',
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** Week 12 of semester 202605 — the 0-based index the week selector uses. */
const WEEK_INDEX = 11;
const WEEK_LABEL = 'Week 12';

/** The hand-derived answer: available cell indices per day index (0 = Monday). */
const EXPECTED_AVAILABLE: Record<number, number[]> = {
  0: [0, 1, 10, 11, 14, 15, 16, 17, 18, 19, 20, 21],
  1: [0, 1, 6, 7, 16, 17, 18, 19, 20, 21],
  2: [0, 1, 16, 17, 18, 19, 20, 21],
  3: [0, 1, 16, 17, 18, 19, 20, 21],
  4: [0, 1, 2, 3, 10, 11, 17, 18, 19, 20, 21],
  5: Array.from({ length: 22 }, (_, h) => h),
  6: [],
};

/** Cells the derivation says must NOT be bookable, with the reason. */
const EXPECTED_BLOCKED: Array<[number, number, string]> = [
  [0, 12, 'Mon 14:00 — the MPU-3232 class being replaced still holds B002'],
  [0, 13, 'Mon 14:30 — ditto'],
  [0, 2, 'Mon 09:00 — cohort core module BMIT1173'],
  [1, 2, 'Tue 09:00 — cohort core module BMCS2063'],
  [1, 14, 'Tue 15:00 — cohort core module BMIT3273 / BMIT2013'],
  [2, 13, 'Wed 14:30 — cohort core module BMIT2073 14:00–16:00'],
  [3, 3, 'Thu 09:30 — cohort core module BMIT2203 09:30–10:30'],
  [3, 12, 'Thu 14:00 — cohort core module BMIT3173 14:00–16:00'],
  [4, 4, 'Fri 10:00 — the MPU-3232 Tutorial (same stack) is running'],
  [4, 16, 'Fri 16:00 — cohort core module BMIT3273 14:30–16:30'],
];

type GridSnapshot = {
  week: number | null;
  weekText: string | null;
  venue: string | null;
  marks: Record<number, Record<number, string>>;
};

/** Reads the painted grid: day → hour → one-letter mark. */
async function readGrid(page: Page): Promise<GridSnapshot> {
  return page.evaluate(() => {
    const table = document.getElementById('timetable');
    if (!table) throw new Error('#timetable not found — is this the arrangement page?');

    const markOf = (cls: string): string => {
      if (cls.includes('cell-available')) return 'A';
      if (cls.includes('cell-selected')) return 'S';
      if (cls.includes('cell-pending')) return 'P';
      if (cls.includes('cell-reserved')) return 'R';
      if (cls.includes('cell-occupied')) return 'X';
      if (cls.includes('cell-sun')) return 'u';
      if (cls.includes('too-soon')) return 't';
      return '?';
    };

    const marks: Record<number, Record<number, string>> = {};
    for (const el of table.querySelectorAll('.cell-content')) {
      const td = el.closest('td') as HTMLTableCellElement | null;
      if (!td || td.dataset.day === undefined || td.dataset.hour === undefined) continue;
      const day = Number(td.dataset.day);
      const hour = Number(td.dataset.hour);
      (marks[day] ??= {})[hour] = markOf(el.className);
    }

    const selector = document.getElementById('weekSelector') as HTMLSelectElement | null;
    const trigger = document.querySelector('#buildingSelectorDropdown .venue-dd-label');

    return {
      week: typeof (window as any).weekNav?.currentWeek === 'number'
        ? (window as any).weekNav.currentWeek
        : null,
      weekText: selector?.selectedOptions?.[0]?.textContent?.trim() ?? null,
      venue: trigger?.textContent?.trim() ?? null,
      marks,
    };
  });
}

/** Cell indices that read AVAILABLE on a day. */
function availableHours(snapshot: GridSnapshot, day: number): number[] {
  const row = snapshot.marks[day] ?? {};
  return Object.keys(row)
    .map(Number)
    .filter((h) => row[h] === 'A')
    .sort((a, b) => a - b);
}

function clock(h: number): string {
  return `${HOURS[h]}–${HOURS[h + 1] ?? '19:00'}`;
}

/**
 * One login per run: Fortify throttles staff logins at 5 a minute, so the whole
 * receipt is a single test rather than one test per assertion.
 */
async function login(page: Page): Promise<void> {
  await page.goto(`${BASE}/login/staff`, { waitUntil: 'networkidle' });
  await page.fill('#login_id', STAFF_ID);
  await page.fill('#password', PASSWORD);
  await page.click('#loginBtn');
  await page.waitForURL(/my-timetable|dashboard/, { timeout: 20_000 });
}

/** Selects a week through the real control and waits for the grid to settle. */
async function selectWeek(page: Page, index: number): Promise<number> {
  const elapsed = await page.evaluate(async (target) => {
    const selector = document.getElementById('weekSelector') as HTMLSelectElement;
    const table = document.getElementById('timetable') as HTMLTableElement;

    const paintedCells = (): string => {
      let out = '';
      for (const el of table.querySelectorAll('.cell-content')) {
        const td = el.closest('td') as HTMLTableCellElement | null;
        if (!td) continue;
        out += td.dataset.day + ':' + td.dataset.hour + ':' + el.className.length + '|';
      }
      return out;
    };

    const before = paintedCells();
    const started = performance.now();
    selector.value = String(target);
    selector.dispatchEvent(new Event('change', { bubbles: true }));

    for (let i = 0; i < 600; i++) {
      await new Promise((r) => setTimeout(r, 10));
      const nav = (window as any).weekNav;
      if (nav && nav.currentWeek === target && paintedCells() !== before) {
        return performance.now() - started;
      }
    }
    return -1;
  }, index);

  expect(elapsed, 'the grid must report a repaint for the selected week').toBeGreaterThanOrEqual(0);
  return elapsed;
}

test.describe('MPU-3232 hand-check (Objective 5, read-only)', () => {
  test('the week-12 grid matches the hand-derived slots, and recalculation stays under 500 ms', async ({ page }) => {
    const writeRequests: string[] = [];
    page.on('request', (request) => {
      if (/submit|approve|reject/i.test(request.url()) || /submit|approve|reject/i.test(request.postData() ?? '')) {
        writeRequests.push(request.url());
      }
    });

    await login(page);
    await page.goto(
      `${BASE}/replacement-arrangement?session=1&week=12&from=my-timetable`,
      { waitUntil: 'networkidle' },
    );
    await page.waitForSelector('#timetable .cell-content', { timeout: 20_000 });

    // Identity: this is the MPU-3232 stack, not some other class.
    const details = await page.evaluate(
      () => (document.querySelector('#classDetailsCard') as HTMLElement | null)?.innerText.replace(/\s+/g, ' ').trim() ?? '',
    );
    expect(details).toContain('RSD2 (S1) G2');
    expect(details).toContain('RSD2 (S1) G3');
    expect(details).toContain('RSD3 (S1) G3');
    expect(details).toContain('5 + 9 + 9 = 23');

    // The arrival pin opens the week before the target; select week 12 explicitly.
    await selectWeek(page, WEEK_INDEX);

    const snapshot = await readGrid(page);

    // Provenance: what the run actually verified.
    console.log(`[mpu3232] week=${snapshot.weekText} venue=${snapshot.venue}`);

    expect(snapshot.week, 'the grid must be painting week 12 (index 11)').toBe(WEEK_INDEX);
    expect(snapshot.weekText).toContain(WEEK_LABEL);

    // The comparison itself — every day, every cell.
    for (const day of [0, 1, 2, 3, 4, 5]) {
      expect(
        availableHours(snapshot, day),
        `${DAYS[day]} ${snapshot.weekText}: available cells must equal the hand-derived list`,
      ).toEqual(EXPECTED_AVAILABLE[day]);
    }

    // Sunday is the grid's read-only column, never bookable.
    const sunday = snapshot.marks[6] ?? {};
    expect(Object.keys(sunday).length).toBe(22);
    expect(Object.values(sunday).every((mark) => mark === 'u'), 'Sunday must read as the read-only column').toBe(true);

    // Name the blocks that make the answer non-obvious, so a failure says why.
    for (const [day, hour, reason] of EXPECTED_BLOCKED) {
      const mark = snapshot.marks[day]?.[hour];
      expect(
        mark,
        `${DAYS[day]} ${clock(hour)} (cell ${hour}) must be blocked — ${reason}`,
      ).not.toBe('A');
    }

    // Total: 71 of the 132 Monday–Saturday cells, 61 blocked by clashes.
    const total = [0, 1, 2, 3, 4, 5].reduce((sum, day) => sum + availableHours(snapshot, day).length, 0);
    expect(total, 'the stack has 71 valid half-hour cells in week 12').toBe(71);

    // Read-only proof: no submit/approve/reject request left the browser.
    expect(writeRequests, 'this receipt must not perform any write action').toEqual([]);

    // ── NFR 1.1: input → grid display, measured on the same page ──
    const weekMs = await selectWeek(page, WEEK_INDEX - 1);   // 12 → 11
    const weekMsAgain = await selectWeek(page, WEEK_INDEX);   // 11 → 12 (back)
    console.log(`[mpu3232] week change → grid repaint: ${Math.round(weekMs)} ms, ${Math.round(weekMsAgain)} ms`);

    // Venue change (FR 2.6 → NFR 1.1): B002 → B103, timed to the repaint.
    // The dropdown is a four-level cascade — type, block, floor, room — and each
    // level expands on mouseenter, so the real events are dispatched in order.
    const venueMs = await page.evaluate(async () => {
      const host = document.getElementById('buildingSelectorDropdown') as HTMLElement | null;
      const table = document.getElementById('timetable');
      if (!host || !table) return -1;

      const label = host.querySelector('.venue-dd-label');
      const trigger = host.querySelector('.venue-dd-trigger') as HTMLElement | null;
      if (!label || !trigger) return -1;

      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      const expand = (selector: string): boolean => {
        const row = host.querySelector(selector) as HTMLElement | null;
        if (!row) return false;
        row.dispatchEvent(new MouseEvent('mouseenter'));
        return true;
      };

      trigger.click();
      await wait(200);

      if (!expand('.venue-col-item-parent[data-type="Tutorial"]')) return -3;
      await wait(250);
      if (!expand('.venue-col-item-parent[data-block="B"]')) return -4;
      await wait(250);
      if (!expand('.venue-col-item-parent[data-floor="Floor 1"]')) return -5;
      await wait(250);

      const option = host.querySelector('.venue-col-item-room[data-code="B103"]') as HTMLElement | null;
      if (!option) return -2;

      const beforeLabel = label.textContent?.trim() ?? '';
      const beforeCells = table.querySelectorAll('.cell-content').length;
      const started = performance.now();
      option.click();

      for (let i = 0; i < 600; i++) {
        await wait(10);
        const nowLabel = label.textContent?.trim() ?? '';
        if (nowLabel !== beforeLabel && table.querySelectorAll('.cell-content').length === beforeCells) {
          return performance.now() - started;
        }
      }
      return -1;
    });

    // -1 = no repaint in time, -2 = B103 not offered, -3..-5 = a cascade level was missing.
    expect(venueMs, `venue change could not be measured (code ${venueMs})`).toBeGreaterThan(0);

    console.log(`[mpu3232] venue change B002 → B103: ${Math.round(venueMs)} ms`);

    expect(weekMs, 'NFR 1.1 — week change to grid display').toBeLessThan(500);
    expect(weekMsAgain, 'NFR 1.1 — week change to grid display (repeat)').toBeLessThan(500);
    expect(venueMs, 'NFR 1.1 — venue change to grid display (FR 2.6)').toBeLessThan(500);
  });
});
