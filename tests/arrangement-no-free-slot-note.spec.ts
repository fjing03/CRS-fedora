/**
 * The "no free cell" note — Objective 1's third measurable check, in words.
 *
 * Chapter 1 §1.1.1 promises: "a clear message must be shown when no common slot
 * is found". Until 2026-11-27 the arrangement grid answered that state with
 * silence: a week with nothing selectable was simply an all-red grid, and the
 * reader had to infer "nothing here" from the absence of green.
 *
 * The page now carries #raEmptyNote, shown when the grid has cells and none of
 * them is selectable, and hidden again as soon as a free cell appears.
 *
 * HOW THE STATE IS REACHED. No seeded week for this class has zero free cells
 * (six teaching days, Saturday always open), so the trigger is exercised the way
 * this repo already exercises empty states in timetable-responsive.spec.ts item
 * 11: a client-only change in the open page, disclosed here. It touches the DOM
 * classes only — no database write, no fixture, no submit. What is pinned is the
 * note's wiring: hidden while a free cell exists, visible when none does, and
 * hidden again once one returns.
 *
 *   CRS_BASE=http://127.0.0.1:8000 npx playwright test tests/arrangement-no-free-slot-note.spec.ts
 */

import { test, expect } from '@playwright/test';
import { BASE, selectWeek } from './helpers/arrangement-grid';

const NOTE = '#raEmptyNote';
const COPY = 'No common free slot this week. Try another week, or another venue.';
const WEEK_INDEX = 11;

test.describe('Replacement Arrangement: the no-free-cell note', () => {
  // .auth/staff-4363.json comes from the setup project, so this receipt spends
  // no login of its own (Fortify allows five a minute).
  test.use({ storageState: '.auth/staff-4363.json' });

  test('it is hidden while a free cell exists, appears when none does, and clears again', async ({ page }) => {
    await page.goto(
      `${BASE}/replacement-arrangement?session=1&week=12&from=my-timetable`,
      { waitUntil: 'networkidle' },
    );
    await page.waitForSelector('#timetable .cell-content', { timeout: 20_000 });
    await selectWeek(page, WEEK_INDEX);

    const note = page.locator(NOTE);
    await expect(note, 'a week with free cells must not show the note').toBeHidden();

    // No free cell: the grid still has cells, every one of them is taken.
    await page.evaluate(() => {
      for (const cell of document.querySelectorAll('#tableBody .cell-content.cell-available')) {
        cell.className = cell.className.replace('cell-available', 'cell-occupied');
      }
    });

    await expect(note, 'an all-blocked week must name the state').toBeVisible();
    await expect(note).toHaveText(COPY);

    // A free cell returns: the note goes away again.
    await page.evaluate(() => {
      for (const cell of document.querySelectorAll('#tableBody .cell-content.cell-occupied')) {
        cell.className = cell.className.replace('cell-occupied', 'cell-available');
      }
    });

    await expect(note, 'the note must clear once a slot is free again').toBeHidden();

    // Nothing was submitted while the note was shown.
    expect(await page.locator('#tableBody .cell-selected').count()).toBe(0);
  });
});
