import { test, expect, type Page } from '@playwright/test';

/**
 * replacement-home-default-order.spec.ts — the My Replacements LADDER receipts
 * (2026-11-26, user ruling). Read-only: it re-labels CLONES of the payload's own
 * rows in the browser, so no fixture is written to any database.
 *
 * What it proves: the opening order is Pending → Rejected → Need to Arrange →
 * Approved → Completed; inside Pending/Approved the soonest REQUESTED slot leads;
 * inside Rejected/Need to Arrange the soonest ORIGINAL slot leads; any other
 * header is a flat sort; the Status header restores the ladder; and the server's
 * emitted order is the same ladder the client draws.
 */

test.use({ storageState: '.auth/staff-5770.json' });

const HOME = '/my-replacements';

const domOrder = (page: Page) => page.$$eval('#tableBody tr:not(.skeleton-row)', (rows) =>
  rows.map((r) => (r as HTMLElement).dataset.id ?? ''));

/** Replace the payload with labelled CLONES of one real row — same shape, chosen
 *  statuses and dates — then let the page's own buildTable() draw them. */
async function stageFixture(page: Page) {
  await page.evaluate(() => {
    /* eslint-disable @typescript-eslint/no-explicit-any */
    const win = window as any;
    const payload = win.PAGE_DATA.conflictedClasses as any[];
    /* two bases, so a clone carries every derived field the cells print: a row that
       already has a requested slot supplies the time/venue strings, a row without one
       supplies the "no arrangement" shape */
    const noRequest = payload.find((r) => !r.replacementDate) ?? payload[0];
    const withRequest = payload.find((r) => !!r.replacementDate) ?? payload[0];
    const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const labels: Record<string, string> = {
      pending: 'Pending', rejected: 'Rejected', approved: 'Approved',
      completed: 'Completed', none: 'Need to Arrange',
    };
    const rows = [
      { id: 901, status: 'none', date: '2026-11-30', req: null },
      { id: 902, status: 'approved', date: '2026-12-04', req: '2026-12-08' },
      { id: 903, status: 'pending', date: '2026-11-23', req: '2026-12-04' },
      { id: 904, status: 'rejected', date: '2026-12-02', req: '2026-11-27' },
      { id: 905, status: 'pending', date: '2026-11-16', req: '2026-12-01' },
      { id: 906, status: 'completed', date: '2026-11-09', req: '2026-11-17' },
    ].map((r) => {
      const status = r.status === 'none' ? null : r.status;
      const label = labels[r.status];
      const base = r.req ? withRequest : noRequest;
      return {
        ...base,
        id: r.id,
        requestId: status ? r.id + 1000 : null,
        requestStatus: status,
        requestStatusLabel: label,
        requestStatusShort: label,
        requestStatusTip: label,
        requestStatusDesc: label,
        date: r.date,
        replacementDate: r.req,
        replacementDay: r.req ? DAY[new Date(r.req + 'T00:00:00').getDay()] : null,
        replacementWeek: null,
      };
    });
    win.MockData.conflictedClasses = rows;
    win.buildTable();
  });
  await page.waitForTimeout(150);
}

/** The Exclude-Completed box is a styled toggle whose real input is visually
 *  hidden, so it is set the way the page reads it, then the table is rebuilt. */
async function showCompleted(page: Page) {
  await page.evaluate(() => {
    (document.getElementById('hideCompleted') as HTMLInputElement).checked = false;
    (window as unknown as { buildTable: () => void }).buildTable();
  });
  await page.waitForTimeout(150);
}

const ids = (order: string[]) => order.map((id) => Number(id));

test('the opening order is the ladder, and Status owns the arrow', async ({ page }) => {
  await page.goto(`${HOME}?fresh=${Date.now()}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);

  /* real payload first: the server emits in the ladder order, and the first row a
     reader sees IS the first payload row (the qv receipt's correlation) */
  const parity = await page.evaluate(() => {
    const rows = (window as unknown as { PAGE_DATA: { conflictedClasses: Array<{ id: number; requestStatus: string | null }> } })
      .PAGE_DATA.conflictedClasses.filter((r) => r.requestStatus !== 'completed');
    return rows.map((r) => String(r.id));
  });
  expect(await domOrder(page), 'the drawn order is the emitted order').toEqual(parity);

  await expect(page.locator('#tableHead th.col-status'), 'the arrow starts on Request Status').toHaveAttribute('aria-sort', 'ascending');
  await expect(page.locator('#tableHead th.col-original')).toHaveAttribute('aria-sort', 'none');

  /* then the controlled fixture: two pending rows make the secondary rule visible */
  await stageFixture(page);
  await showCompleted(page);

  expect(
    ids(await domOrder(page)),
    'Pending (soonest REQUESTED slot first) → Rejected (soonest ORIGINAL slot) → '
    + 'Need to Arrange → Approved (soonest REQUESTED slot) → Completed',
  ).toEqual([905, 903, 904, 901, 902, 906]);
});

test('a column click is a flat sort, and Status brings the ladder back', async ({ page }) => {
  await page.goto(`${HOME}?fresh=${Date.now()}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await stageFixture(page);
  await showCompleted(page);

  await page.locator('#tableHead th.col-original').click();
  await page.waitForTimeout(150);

  expect(
    ids(await domOrder(page)),
    'Original Slot sorts every status together — no ladder grouping',
  ).toEqual([906, 905, 903, 901, 904, 902]);
  await expect(page.locator('#tableHead th.col-original')).toHaveAttribute('aria-sort', 'ascending');
  await expect(page.locator('#tableHead th.col-status')).toHaveAttribute('aria-sort', 'none');

  await page.locator('#tableHead th.col-status').click();
  await page.waitForTimeout(150);

  expect(ids(await domOrder(page)), 'clicking Status restores the ladder').toEqual([905, 903, 904, 901, 902, 906]);
  await expect(page.locator('#tableHead th.col-status')).toHaveAttribute('aria-sort', 'ascending');
});

test('the Status filter lists the ladder order', async ({ page }) => {
  await page.goto(`${HOME}?fresh=${Date.now()}`, { waitUntil: 'networkidle' });

  const values = await page.$$eval('#statusFilter option', (els) =>
    els.map((e) => (e as HTMLOptionElement).value));
  expect(values, 'one order on the whole page: rows, arrow and filter agree').toEqual([
    'all', 'pending', 'rejected', 'none', 'approved', 'completed',
  ]);
});
