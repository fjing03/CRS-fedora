import { expect, test, type Page } from '@playwright/test';
import { openFiltersPanel, withFilters } from './helpers/filters-panel-helper';

const pages = [
  { name: 'Class Replacements', path: '/student-class-replacements', auth: 'student-24RSD0009',
    key: 'replacement-history-view', statusKey: 'status', hideKey: 'excludeCompleted', hideId: 'hideCompleted',
    defaultStatus: 'all', completed: 'completed', data: 'replacementHistory', rowStatus: 'status', body: 'upcomingBody' },
  { name: 'My Replacements', path: '/my-replacements', auth: 'staff-5770',
    key: 'mrh-filters', statusKey: 'status', hideKey: 'excludeCompleted', hideId: 'hideCompleted',
    defaultStatus: 'all', completed: 'completed', data: 'conflictedClasses', rowStatus: 'requestStatus', body: 'tableBody' },
  { name: 'Request Approval', path: '/request-approval-ui', auth: 'staff-5425',
    key: 'request-approval-filters', statusKey: 'statusFilter', hideKey: 'hideCompleted', hideId: 'hideCompletedToggle',
    defaultStatus: 'Pending', completed: 'Completed', data: 'requests', rowStatus: 'status', body: 'tableBody' },
];

for (const view of pages) {
  test.describe(view.name, () => {
    test.use({ storageState: `.auth/${view.auth}.json` });

    test('Completed and Hide Completed cannot both be active', async ({ page }) => {
      // Each page gets a Completed row cloned from its own payload, in this
      // browser only. Applying it before boot covers reloads as well.
      await page.addInitScript(({ data, rowStatus, completed }) => {
        Object.defineProperty(window, 'PAGE_DATA', {
          configurable: true,
          set(payload: Record<string, Array<Record<string, unknown>>>) {
            const rows = payload[data];
            if (!rows?.length) throw new Error(`No base row for ${data}`);
            const source = rows.find((row) => row.req || row.replacementDate) ?? rows[0];
            const id = data === 'replacementHistory' ? '991:7' : 900991;
            Object.defineProperty(window, 'PAGE_DATA', { configurable: true, writable: true, value: {
              ...payload, [data]: [...rows, { ...source, id, [rowStatus]: completed,
                statusLabel: 'Completed', requestStatusLabel: 'Completed' }],
            } });
          },
        });
      }, view);
      await page.goto(view.path);
      await expect(page.locator('#resultCount')).toHaveText(/\d+ of \d+/);
      const status = page.locator('#statusFilter');
      const hide = page.locator(`#${view.hideId}`);
      const row = page.locator(`#${view.body} tr[data-id="${view.data === 'replacementHistory' ? '991:7' : 900991}"]`);
      const hiddenChip = page.locator('#filterChips .filter-chip').filter({ hasText: 'Completed hidden' });
      const statusChip = page.getByRole('button', { name: 'Remove status filter' });

      await expect(status).toHaveValue(view.defaultStatus);
      await expect(hide).toBeChecked();
      await expect(row).toHaveCount(0);
      await withFilters(page, async () => { await status.selectOption(view.completed); });
      await expect(hide).not.toBeChecked();
      await expect(row).toHaveCount(1);
      await expect(statusChip).toBeVisible();
      await expect(hiddenChip).toHaveCount(0);

      // Clear only the status; Hide Completed stays off and that change survives.
      await statusChip.click();
      await expect(status).toHaveValue('all');
      await expect(hide).not.toBeChecked();
      await expect(statusChip).toHaveCount(0);
      const saved = () => page.evaluate((key) => JSON.parse(localStorage.getItem(key) || '{}'), view.key);
      expect(await saved()).toMatchObject({ [view.statusKey]: 'all', [view.hideKey]: false });

      // Older saved views could contain both settings. Explicit Completed wins.
      await page.evaluate(({ key, statusKey, hideKey, completed }) => {
        const state = JSON.parse(localStorage.getItem(key) || '{}');
        localStorage.setItem(key, JSON.stringify({ ...state, [statusKey]: completed, [hideKey]: true }));
      }, view);
      await page.reload();
      await expect(status).toHaveValue(view.completed);
      await expect(hide).not.toBeChecked();
      await expect(row).toHaveCount(1);
      await expect(hiddenChip).toHaveCount(0);

      await withFilters(page, async () => { await page.locator('#completedToggle .toggle-track').click(); });
      await expect(status).toHaveValue('all');
      await expect(hide).toBeChecked();
      await expect(row).toHaveCount(0);
      await expect(statusChip).toHaveCount(0);
      await expect(hiddenChip).toBeVisible();
      expect(await saved()).toMatchObject({ [view.statusKey]: 'all', [view.hideKey]: true });
    });
  });
}

async function studentCases(page: Page) {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'PAGE_DATA', {
      configurable: true,
      set(payload: { replacementHistory: Array<Record<string, unknown>> }) {
        const base = payload.replacementHistory[0];
        const orig = base.orig as Record<string, unknown>;
        const row = (id: number, status: string, label: string, originalWeek: number, requestedWeek?: number) => ({
          ...base, id: `${id}:${originalWeek}`, requestId: requestedWeek ? id : null, week: originalWeek - 1, status,
          statusShort: label, statusLabel: label, statusTip: label,
          orig: { ...orig, week: originalWeek },
          req: requestedWeek ? { ...orig, week: requestedWeek } : null,
        });
        Object.defineProperty(window, 'PAGE_DATA', { configurable: true, writable: true, value: {
          ...payload, replacementHistory: [
            row(991, 'pending', 'Pending', 7, 8), row(992, 'pending', 'Pending', 7, 9),
            row(993, 'pending', 'Pending', 8, 8), row(994, 'approved', 'Approved', 7, 8),
            row(995, 'none', 'Awaiting Arrangement', 7), row(996, 'completed', 'Completed', 7, 8),
          ],
        } });
      },
    });
  });
}

test.describe('Student filters on desktop and touch', () => {
  test.use({ storageState: '.auth/student-24RSD0009.json' });

  for (const touch of [false, true]) {
    test.describe(touch ? 'touch' : 'desktop', () => {
      test.use(touch ? { isMobile: true, hasTouch: true, viewport: { width: 320, height: 568 } } : {});

      test('status composes with both weeks and a notice can reveal an excluded class', async ({ page }) => {
        await studentCases(page);
        await page.goto(pages[0].path);
        const status = page.getByLabel('Request Status', { exact: true });
        const original = page.locator('#weekFilter');
        const requested = page.locator('#weekFilterRequested');
        const result = page.locator('#resultCount');
        const rows = page.locator(touch ? '#upcomingList [data-id]' : '#upcomingBody tr[data-id]');
        const ids = () => rows.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-id')).sort());
        const chip = page.getByRole('button', { name: 'Remove status filter' });

        await openFiltersPanel(page);
        await expect(status.locator('option')).toHaveText(['All Statuses', 'Awaiting Arrangement', 'Pending', 'Approved', 'Completed']);
        if (touch) {
          expect((await status.boundingBox())!.height).toBeGreaterThanOrEqual(48);
          expect(await page.locator('#filtersPanelTitle').evaluate((title) => {
            const { x, y, width, height } = title.getBoundingClientRect();
            return document.elementFromPoint(x + width / 2, y + height / 2) === title;
          }), 'the opener does not cover the sheet title on a short phone').toBe(true);
        }
        await withFilters(page, async () => {
          await status.selectOption('pending');
          await original.selectOption('7');
          await requested.selectOption('8');
        });
        await expect(result).toHaveText('1 of 6 match your filters');
        expect(await ids()).toEqual(['991:7']);
        await expect(page.locator('#sumPending')).toHaveText('1');
        await expect(page.locator('#sumApproved')).toHaveText('0');
        await expect(chip.locator('..')).toContainText('Status: Pending');

        await page.reload();
        await expect(status).toHaveValue('pending');
        await expect(result).toHaveText('1 of 6 match your filters');
        await chip.click();
        await expect(status).toHaveValue('all');
        await expect(original).toHaveValue('7');
        await expect(requested).toHaveValue('8');
        expect(await ids()).toEqual(['991:7', '994:7']);

        await withFilters(page, async () => { await status.selectOption('pending'); });
        await page.goto(`${pages[0].path}?notif-hl=r994`);
        await expect(status).toHaveValue('all');
        await expect(original).toHaveValue('7');
        await expect(requested).toHaveValue('8');
        await expect(page.locator('#hideCompleted')).toBeChecked();
        expect(await ids()).toEqual(['991:7', '994:7']);

        await withFilters(page, async () => { await status.selectOption('completed'); });
        await expect(result).toHaveText('1 of 6 match your filters');
        expect(await ids()).toEqual(['996:7']);
        await page.getByRole('button', { name: 'Clear all' }).click();
        await expect(status).toHaveValue('all');
        await expect(original).toHaveValue('all');
        await expect(requested).toHaveValue('all');
        await expect(page.locator('#hideCompleted')).not.toBeChecked();
        await expect(result).toHaveText('6 of 6 match your filters');

        await withFilters(page, async () => {
          await status.selectOption('none');
          if (touch) {
            const fits = await status.evaluate((select: HTMLSelectElement) => {
              const style = getComputedStyle(select);
              const ctx = document.createElement('canvas').getContext('2d')!;
              ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
              const available = select.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
              return ctx.measureText(select.selectedOptions[0].text).width <= available;
            });
            expect(fits, 'Awaiting Arrangement fits on the narrowest phone').toBe(true);
          }
        });
        expect(await ids()).toEqual(['995:7']);
        await expect(page.locator('#sumNone')).toHaveText('1');
        await withFilters(page, async () => { await status.selectOption('approved'); });
        expect(await ids()).toEqual(['994:7']);
        await expect(page.locator('#sumApproved')).toHaveText('1');

        await page.evaluate(() => localStorage.setItem('replacement-history-view', JSON.stringify({ status: 'rejected' })));
        await page.reload();
        await expect(status).toHaveValue('all');
        await expect(result).toHaveText('5 of 6 match your filters');
      });
    });
  }
});
