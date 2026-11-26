import { expect, test } from '@playwright/test';
import { abortUnlessTestingTarget } from './helpers/receipt-target-guard';

abortUnlessTestingTarget('tests/venue-holiday-occupied-slots.spec.ts');

for (const [width, theme] of [[1440, 'light'], [1440, 'dark'], [390, 'light'], [390, 'dark'], [820, 'light'], [820, 'dark']] as const) {
  test(`Venue B010 keeps holiday markers out of classes at ${width}px (${theme})`, async ({ browser }, info) => {
    const touch = width < 1280;
    const context = await browser.newContext({
      viewport: { width, height: 900 }, hasTouch: touch, isMobile: touch,
      storageState: '.auth/staff-5425.json',
    });
    try {
      await context.addInitScript(value => localStorage.setItem('theme', value), theme);
      const page = await context.newPage();
      await page.goto(`${process.env.CRS_BASE}/venue-timetable-ui?venue=B010`, { waitUntil: 'networkidle' });
      await expect(page.locator('html')).toHaveClass(theme);
      const picker = page.locator('.week-select');
      const holidayWeek = picker.locator('option').filter({ hasText: 'Week 8 · 21 Dec' });
      await picker.selectOption((await holidayWeek.getAttribute('value'))!);
      const grid = page.locator(touch ? '#ttWindowGrid' : '#tableBody');
      const days = page.locator('#ttDayStrip button');
      if (touch) await days.nth(3).tap();

      const other = grid.locator('.event-public-holiday').filter({ hasText: 'AMCS2093' });
      const mine = grid.locator('.event-conflict').filter({ hasText: 'BMSE2163' });
      await expect(other).toBeVisible();
      await expect(mine).toBeVisible();
      expect(await mine.evaluate(el => getComputedStyle(el).backgroundColor)).not.toBe(
        await other.evaluate(el => getComputedStyle(el).backgroundColor),
      );

      if (touch) {
        const report = await grid.evaluate(root => {
          const cells = Array.from(root.querySelectorAll('.tt-gcell'));
          const cards = Array.from(root.querySelectorAll<HTMLElement>('.tt-card'))
            .filter(card => /AMCS2093|BMSE2163/.test(card.textContent || ''));
          return cards.map(card => {
            const col = card.style.gridColumnStart;
            const begin = Number(card.style.gridRowStart);
            const span = Number(card.style.gridRowEnd.replace('span ', ''));
            const column = cells.filter(cell => getComputedStyle(cell).gridColumnStart === col);
            const covered = column.filter(cell => {
              const row = Number(getComputedStyle(cell).gridRowStart);
              return row >= begin && row < begin + span;
            });
            const gap = column.find(cell => Number(getComputedStyle(cell).gridRowStart) === begin - 1);
            return { covered: covered.length, tiles: covered.filter(cell => cell.querySelector('.v-off')).length,
              precedingMarker: gap?.querySelector('.v-off-label')?.textContent };
          });
        });
        expect(report).toHaveLength(2);
        for (const sample of report) expect(sample).toEqual({ covered: 2, tiles: 0, precedingMarker: 'PH' });
      } else {
        for (const card of [other, mine]) {
          const parent = await card.evaluate(el => ({ bg: getComputedStyle(el.parentElement!).backgroundColor,
            span: (el.parentElement as HTMLTableCellElement).colSpan }));
          expect(parent).toEqual({ bg: 'rgba(0, 0, 0, 0)', span: 2 });
        }
        const empty = grid.locator('td.offday-slot:has(> .cell-ph)').first();
        await expect(empty).toBeVisible();
        expect(await empty.evaluate(el => getComputedStyle(el).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
      }
      await other.scrollIntoViewIfNeeded();
      await page.screenshot({ path: info.outputPath('B010-holiday.png') });

      if (touch) await days.nth(6).tap();
      if (touch) await expect(grid.locator('.v-off-label').filter({ hasText: /^OFF$/ }).first()).toBeAttached();
      else await expect(grid.locator('td.offday-slot > .cell-sun').first()).toBeAttached();
      if (touch) await days.first().tap();
      await expect(grid.locator('.cell-available').first()).toBeAttached();
    } finally {
      await context.close();
    }
  });
}
