import { expect, test, type Page } from '@playwright/test';
import { BASE } from './helpers/arrangement-grid';

test.use({ storageState: '.auth/staff-4363.json' });

const occupiedDate = '3 Dec 2026';
const occupiedKey = 'B002|3 Dec 2026|10:30';

async function arrive(page: Page, date = occupiedDate) {
  const params = new URLSearchParams({
    session: '1', week: '12', from: 'venue-timetable', venue: 'B002', date, time: '10:30',
  });
  await page.goto(`${BASE}/replacement-arrangement?${params}`);
  await expect(page.locator('#tableBody td').first()).toBeAttached();
}

function warning(page: Page) {
  return page.getByRole('alertdialog', { name: 'Slot no longer available' });
}

async function expectNoSelection(page: Page) {
  await expect(page.locator('#tableBody .cell-selected, [data-mobile-row="span"], .sel-summary-card')).toHaveCount(0);
}

test.beforeEach(async ({ page }) => {
  // Freeze only the browser clock. Existing occupied cells in the testing DB are read, not modified.
  await page.clock.setFixedTime(new Date('2026-11-27T05:00:00Z'));
});

test('occupied arrival shows one warning, blocks week shortcuts, and Close keeps the same grid after reload', async ({ page }) => {
  await arrive(page);
  const modal = warning(page);
  await expect(modal).toBeVisible();
  await expect(modal).toContainText('The slot at B002 · Thu, 3 Dec 2026 · 10:30 AM is already occupied. Pick another available slot.');
  await expect(page.locator('#bookingIntent')).toBeEmpty();
  await expectNoSelection(page);

  const close = modal.getByRole('button', { name: 'Close', exact: true });
  await expect(modal.getByRole('button')).toHaveCount(1);
  await expect(close).toBeFocused();
  const week = page.locator('#weekSelector');
  const originalWeek = await week.inputValue();
  const originalUrl = page.url();
  await page.keyboard.press(']');
  await expect(week).toHaveValue(originalWeek);
  await close.click();
  await expect(modal).toBeHidden();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('bookingIntentDismissed'))).toBe(occupiedKey);
  await expect(page).toHaveURL(originalUrl);
  await expect(week).toHaveValue(originalWeek);

  await page.reload();
  await expect(page.locator('#tableBody td').first()).toBeAttached();
  await expect(modal).toBeHidden();
  await expect(page.locator('#bookingIntent')).toBeEmpty();
  await expect(week).toHaveValue(originalWeek);
  await expectNoSelection(page);
});

test('Escape dismisses the occupied warning; the too-soon reminder stays inline', async ({ page }) => {
  await arrive(page);
  await expect(warning(page)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(warning(page)).toBeHidden();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('bookingIntentDismissed'))).toBe(occupiedKey);

  await arrive(page, '27 Nov 2026');
  await expect(page.locator('#bookingIntent .booking-intent-manual')).toContainText('within 3 working days');
  await expect(warning(page)).toBeHidden();
});

test.describe('touch phone', () => {
  test.use({ isMobile: true, hasTouch: true, viewport: { width: 320, height: 568 } });

  test('docks the warning, with one touch-sized Close at bottom left', async ({ page }) => {
    await arrive(page);
    const modal = warning(page);
    await expect(modal).toBeVisible();
    const close = modal.getByRole('button', { name: 'Close', exact: true });
    await expect(modal.getByRole('button')).toHaveCount(1);
    await expect.poll(() => modal.evaluate((el) => Math.round(el.getBoundingClientRect().bottom))).toBe(568);
    const [dialogBox, buttonBox] = await Promise.all([modal.boundingBox(), close.boundingBox()]);
    expect(buttonBox!.x - dialogBox!.x).toBeLessThan(32);
    expect(buttonBox!.height).toBeGreaterThanOrEqual(48);
    await close.tap();
    await expect(modal).toBeHidden();
    await expect(page.locator('#arrangementMobile')).toBeVisible();
    await expectNoSelection(page);
  });
});
