import { expect, test } from '@playwright/test';
import { abortUnlessTestingTarget } from './helpers/receipt-target-guard';

abortUnlessTestingTarget('tests/login-quote-signature-replay.spec.ts');

const observe = () => {
  const strokes = document.querySelectorAll('.login-quote-signature path');
  (window as unknown as { replays: number }).replays = 0;
  const observer = new MutationObserver(records => {
    (window as unknown as { replays: number }).replays += records.length;
  });
  strokes.forEach(stroke => observer.observe(stroke, { attributes: true, attributeFilter: ['style'] }));
  (window as unknown as { strokeCount: number }).strokeCount = strokes.length;
};

test('the signature rewrites itself once every five seconds', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/login/staff');
  await expect(page.locator('.login-quote-signature')).toBeVisible();
  const started = Date.now();
  await page.evaluate(observe);
  const count = await page.evaluate(() => (window as unknown as { strokeCount: number }).strokeCount);
  expect(count).toBeGreaterThan(4);
  await page.waitForFunction(
    expected => (window as unknown as { replays: number }).replays >= expected,
    count * 2, // each replay rewrites animation + offset on every stroke
    { timeout: 8000, polling: 100 },
  );
  const elapsed = Date.now() - started;
  expect(elapsed).toBeGreaterThan(4000);
  expect(elapsed).toBeLessThan(7000);
  await expect(page.locator('.login-quote-signature')).toBeVisible();
});

test('reduced motion and the hidden phone quote never replay', async ({ browser }) => {
  const reduced = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    for (const context of [reduced, phone]) {
      const page = await context.newPage();
      await page.goto('/login/staff');
      await page.evaluate(observe);
      if (context === phone) await expect(page.locator('.login-quote')).toBeHidden();
      await page.waitForTimeout(6200);
      expect(await page.evaluate(() => (window as unknown as { replays: number }).replays)).toBe(0);
      if (context === reduced) await expect(page.locator('.login-quote-signature')).toBeVisible();
    }
  } finally {
    await Promise.all([reduced.close(), phone.close()]);
  }
});
