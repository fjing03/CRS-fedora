/**
 * Shared readers for the Replacement Arrangement grid.
 *
 * Two receipts use these (the MPU-3232 and MPU-3133 hand-checks, and the
 * no-free-slot note), so the DOM vocabulary lives in one place: the half-hour
 * axis, the day indices, the mark letters, and the week control.
 *
 * Read-only by construction — every helper navigates or reads the DOM.
 */

import type { Page } from '@playwright/test';

export const BASE = process.env.CRS_BASE ?? 'http://127.0.0.1:8000';

/** The half-hour grid, index → clock label (ui-common.js `hours`). */
export const HOURS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00', '18:30',
];

/** Day columns: data-day 0 = Monday … 6 = Sunday. */
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export type GridSnapshot = {
  week: number | null;
  weekText: string | null;
  venue: string | null;
  marks: Record<number, Record<number, string>>;
};

/** Cell index → readable span, e.g. 12 → "14:00–14:30". */
export function clock(hour: number): string {
  return `${HOURS[hour]}–${HOURS[hour + 1] ?? '19:00'}`;
}

/** Reads the painted grid: day → hour → one-letter mark. */
export async function readGrid(page: Page): Promise<GridSnapshot> {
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
      (marks[Number(td.dataset.day)] ??= {})[Number(td.dataset.hour)] = markOf(el.className);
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
export function availableHours(snapshot: GridSnapshot, day: number): number[] {
  const row = snapshot.marks[day] ?? {};
  return Object.keys(row)
    .map(Number)
    .filter((hour) => row[hour] === 'A')
    .sort((a, b) => a - b);
}

/** Selects a week through the real control; returns ms to the grid repaint. */
export async function selectWeek(page: Page, index: number): Promise<number> {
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

  if (elapsed < 0) throw new Error(`the grid never repainted for week index ${index}`);
  return elapsed;
}

/** Logs in through the staff form (use only when no saved state exists). */
export async function login(page: Page, staffId: string, password = 'Tarumt@2026'): Promise<void> {
  await page.goto(`${BASE}/login/staff`, { waitUntil: 'networkidle' });
  await page.fill('#login_id', staffId);
  await page.fill('#password', password);
  await page.click('#loginBtn');
  await page.waitForURL(/my-timetable|dashboard/, { timeout: 20_000 });
}
