import { expect, test } from '@playwright/test';
import { abortUnlessTestingTarget } from './helpers/receipt-target-guard';

abortUnlessTestingTarget('tests/timetable-ownership-fill.spec.ts');

const routes = ['cohort-timetable', 'venue-timetable-ui?venue=B111'];
for (const route of routes) {
  for (const theme of ['light', 'dark'] as const) {
    test(`${route}: ownership fill across status families (${theme})`, async ({ browser }, info) => {
      const context = await browser.newContext({
        viewport: { width: 390, height: 900 }, hasTouch: true, isMobile: true,
        storageState: '.auth/staff-5425.json',
      });
      try {
        await context.addInitScript(value => localStorage.setItem('theme', value), theme);
        const page = await context.newPage();
        await page.goto(`${process.env.CRS_BASE}/${route}`, { waitUntil: 'networkidle' });
        await expect(page.locator('html')).toHaveClass(theme);
        await page.locator('#ttSummaryButton').tap();
        const legend = page.locator('#ttSheetBody .legend-ownership-fill');
        await expect(legend).toContainText('Stronger fill = your classes');
        await expect(legend).toContainText('Softer fill = other lecturers’ classes');
        await expect(legend).toBeVisible();
        await page.locator('[data-tt-sheet-close]').tap();

        // Browser-only status cases. Use the actual shared card renderer and page-specific callbacks.
        const report = await page.evaluate(() => {
          const w = window as unknown as {
            MockData: { currentUser: { name: string } };
            TimetableResponsive: { _card: (event: object, day: object, events: object[]) => HTMLElement };
          };
          const grid = document.getElementById('ttWindowGrid')!;
          const canvas = document.createElement('canvas');
          canvas.width = canvas.height = 1;
          const ctx = canvas.getContext('2d')!;
          const color = (value: string, backdrop?: string) => {
            ctx.clearRect(0, 0, 1, 1);
            if (backdrop) { ctx.fillStyle = backdrop; ctx.fillRect(0, 0, 1, 1); }
            ctx.fillStyle = value;
            ctx.fillRect(0, 0, 1, 1);
            return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
          };
          const luminance = (rgb: number[]) => rgb.map(v => v / 255)
            .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
            .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
          const ratio = (a: number[], b: number[]) => {
            const la = luminance(a), lb = luminance(b);
            return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
          };
          const sample = (status: string, mine: boolean, holiday: boolean) => {
            const event = { status, mine, lecturer: mine ? w.MockData.currentUser.name : 'Other Lecturer',
              name: 'Preview', code: 'BMCS1234', type: 'L', venue: 'B111', start: 2, end: 3 };
            const card = w.TimetableResponsive._card(event, { holiday }, [event]);
            // Keep cases in the screen grid; they live in this browser only.
            grid.append(card);
            const css = getComputedStyle(card);
            const surface = getComputedStyle(document.documentElement).getPropertyValue('--color-surface');
            const fill = color(css.backgroundColor, surface);
            const labels = Array.from(card.querySelectorAll('.tt-time, .tt-venue, .tt-course, .tt-note, .tt-status'))
              .filter(el => el.textContent?.trim());
            const textRatios = [card, ...labels].map(el => ratio(color(getComputedStyle(el).color), fill));
            const result = { classes: card.className, fill, background: css.backgroundColor,
              border: [css.borderTopWidth, css.borderTopColor], text: Math.min(...textRatios) };
            card.remove();
            return result;
          };
          return ['normal', 'pending', 'replacement', 'conflict', 'cancelled', 'public holiday'].map(status => {
            const own = sample(status === 'public holiday' ? 'normal' : status, true, status === 'public holiday');
            const others = sample(status === 'public holiday' ? 'normal' : status, false, status === 'public holiday');
            return { status, own, others, difference: ratio(own.fill, others.fill) };
          });
        });
        await info.attach('browser-only-status-matrix', { body: JSON.stringify(report), contentType: 'application/json' });
        for (const { status, own, others, difference } of report) {
          expect(own.border, status).toEqual(others.border);
          expect(Number.parseFloat(own.border[0]), status).toBeLessThanOrEqual(1);
          expect(difference, status).toBeGreaterThan(1.4);
          expect(own.text, status).toBeGreaterThanOrEqual(4.5);
        }
        expect(report[4].own.background).toBe(report[3].own.background);
        expect(report[5].own.background).toBe(report[3].own.background);
      } finally {
        await context.close();
      }
    });
  }
}
