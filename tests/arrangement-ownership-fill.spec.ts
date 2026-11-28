import { expect, test, type Locator, type Page } from '@playwright/test';
import { BASE, selectWeek } from './helpers/arrangement-grid';

test.use({ storageState: '.auth/staff-4363.json' });

const day = 0;
const week = 12;
const cases = [
  { hour: 3, label: 'Your Pending', own: true },
  { hour: 4, label: 'Other Pending', own: false },
  { hour: 5, label: 'Your Conflict', own: true },
  { hour: 6, label: 'Student Conflict', own: false },
  { hour: 7, label: 'Your Class + Student Conflict', own: true },
];

type BusyRow = [number, number, number, string, string | null, boolean, string[]];

async function openGrid(page: Page, theme: string) {
  await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
  await page.goto(`${BASE}/replacement-arrangement?session=1&week=12&from=my-timetable`);
  await expect(page.locator('#tableBody .cell-content').first()).toBeAttached();
  await selectWeek(page, week);

  // Browser-only busy/room vectors. The actual grid resolver paints them and
  // the phone adapter reads the resulting cells. Nothing is submitted.
  await page.evaluate(({ day, week }) => {
    const app = window as unknown as {
      buildTimetable(): void;
      MockData: {
        courses: { sessions: Record<string, { cohorts: string[] }> }[];
        busyByWeek: Record<string, Record<number, BusyRow[]>>;
        venueSlots: Record<number, Record<string, number[][]>>;
      };
    };
    const { busyByWeek, venueSlots, courses } = app.MockData;
    const cohort = courses.find((course) => course.sessions['1'])!.sessions['1'].cohorts[0];
    busyByWeek['1'][week] = [
      ...busyByWeek['1'][week].filter((row) => row[0] !== day || row[2] <= 3 || row[1] >= 8),
      [day, 3, 4, '', 'pending', true, ['own']],
      [day, 4, 5, '', 'pending', false, ['cohort']],
      [day, 5, 6, '', null, true, ['own']],
      [day, 6, 7, `Test room · Test class\nTest lecturer\n${cohort}`, null, false, ['cohort']],
      [day, 7, 8, '', null, true, ['own', 'cohort']],
    ];
    venueSlots[week] = Object.fromEntries(Object.entries(venueSlots[week]).map(([venue, slots]) =>
      [venue, slots.filter(([d, h]) => d !== day || h < 3 || h >= 8)]));
    app.buildTimetable();
  }, { day, week });
}

async function paint(locator: Locator) {
  return locator.evaluate((el) => {
    const style = getComputedStyle(el);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext('2d')!;
    const luminance = () => {
      const rgb = Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3));
      const [r, g, b] = rgb.map((value) => {
        const c = value / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const layers = [];
    for (let node: Element | null = el; node; node = node.parentElement) {
      layers.unshift(getComputedStyle(node).backgroundColor);
    }
    for (const background of layers) {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, 1, 1);
    }
    const fillLight = luminance();
    ctx.fillStyle = style.color;
    ctx.fillRect(0, 0, 1, 1);
    const textLight = luminance();
    return {
      fill: style.backgroundColor,
      light: fillLight,
      contrast: (Math.max(fillLight, textLight) + 0.05) / (Math.min(fillLight, textLight) + 0.05),
      border: style.borderTopWidth,
    };
  });
}

function expectOwnerFills(samples: Awaited<ReturnType<typeof paint>>[]) {
  for (const [own, other] of [[samples[0], samples[1]], [samples[2], samples[3]]]) {
    expect(own.border).toBe(other.border);
    expect((Math.max(own.light, other.light) + 0.05) / (Math.min(own.light, other.light) + 0.05))
      .toBeGreaterThan(1.4);
  }
  expect(samples[4].fill, 'a conflict also involving your cohorts still reads as yours').toBe(samples[2].fill);
}

const legendLabels = [
  'Available', 'Your Current Selection', 'Your Conflict', 'Your Pending Request',
  'Student or Venue Conflict', 'Other Staff Pending',
];
const ownedTips = [
  'You already have a class at this time. You can’t book this slot.',
  'One of your replacement requests is waiting for approval in this slot. You can’t book it.',
];

async function expectLegendFills(items: Locator, swatchSelector: string, samples: Awaited<ReturnType<typeof paint>>[]) {
  for (const [item, sample] of [[2, 2], [3, 0], [4, 3], [5, 1]]) {
    const { fill, border } = await paint(items.nth(item).locator(swatchSelector));
    expect(fill).toBe(samples[sample].fill);
    expect(border).toBe('0px');
  }
}

for (const theme of ['light', 'dark']) {
  test(`owned grid cells keep their stronger fill and exact hover labels in ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openGrid(page, theme);
    const cells = cases.map(({ hour }) =>
      page.locator(`#tableBody td[data-day="${day}"][data-hour="${hour}"] .cell-content`));
    const rest = await Promise.all(cells.map(paint));
    expectOwnerFills(rest);
    expect(rest.every(({ border }) => border === '0px')).toBe(true);
    await expect(cells[3]).toHaveAttribute('data-tip', /Student Conflict/);

    const legend = page.locator('.legend-bar .legend-item');
    await expect(legend).toHaveText(legendLabels);
    await expectLegendFills(legend, '.legend-swatch', rest);
    const legendTops = () => legend.evaluateAll((items) => items.map((item) => item.getBoundingClientRect().top));
    expect(new Set(await legendTops()).size).toBe(1);
    for (const [index, tip] of ownedTips.entries()) {
      await legend.nth(index + 2).hover();
      await expect(page.locator('.data-tip-tooltip')).toHaveText(tip);
      await expect(page.locator('.data-tip-tooltip')).toBeVisible();
    }
    await expect(legend.nth(5)).toHaveAttribute('data-tip', /students’ timetable.*holding the selected venue/);

    for (const [i, { label, own }] of cases.entries()) {
      await cells[i].hover();
      const overlay = cells[i].locator('.cell-state-label');
      await expect(overlay).toBeVisible();
      await expect(overlay).toHaveText(label, { useInnerText: true });
      if (own) {
        const hovered = await paint(overlay);
        expect(hovered.fill).toBe(rest[i].fill);
        expect(hovered.contrast).toBeGreaterThanOrEqual(4.5);
      }
    }
    await page.setViewportSize({ width: 800, height: 900 });
    expect(new Set(await legendTops()).size).toBeGreaterThan(1);
    expect(await page.locator('.legend-items').evaluate((list) => list.scrollWidth <= list.clientWidth)).toBe(true);
  });

  test.describe(`touch day view in ${theme}`, () => {
    test.use({ viewport: { width: 320, height: 568 }, hasTouch: true, isMobile: true });

    test('owns the same fills and shows the reason without hover', async ({ page }) => {
      await openGrid(page, theme);
      await page.locator(`[data-arrangement-mobile-days] button[data-day-index="${day}"]`).tap();
      const rows = cases.map(({ hour }) =>
        page.locator(`#arrangementMobile [data-mobile-row="hour"][data-mobile-hour="${hour}"]`));
      for (const [i, { label }] of cases.entries()) {
        await expect(rows[i].locator('.arrangement-mobile-row-state')).toHaveText(label);
      }
      const rest = await Promise.all(rows.map(paint));
      expectOwnerFills(rest);
      for (const [i, { own }] of cases.entries()) {
        if (own) expect(rest[i].contrast).toBeGreaterThanOrEqual(4.5);
      }

      const opener = page.locator('[data-arrangement-mobile-legend]');
      const sheet = page.locator('#arrangementMobileInfo');
      const list = sheet.locator('.arrangement-mobile-info-legend');
      const items = list.locator('li');
      await opener.tap();
      await expect(items.locator('strong')).toHaveText(legendLabels);
      await expectLegendFills(items, '.arrangement-mobile-info-swatch', rest);
      await expect(items.nth(2).locator('p')).toHaveText(ownedTips[0]);
      await expect(items.nth(3).locator('p')).toHaveText(ownedTips[1]);
      const lastDescription = items.last().locator('p');
      await lastDescription.scrollIntoViewIfNeeded();
      await expect(lastDescription).toBeInViewport();
      await expect(lastDescription).toContainText('holding the selected venue');
      expect(await list.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
      await sheet.getByRole('button', { name: 'Close timetable information' }).tap();
      await opener.tap();
      await expect(items.locator('strong')).toHaveText(legendLabels);
    });
  });
}
