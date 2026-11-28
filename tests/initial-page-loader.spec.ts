import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

// Run with --no-deps: the fixture intercepts every request and needs no CRS server or login.
const origin = 'http://loader-fixture.test';
const views = 'resources/views/';
const readView = (name: string) => readFileSync(`${views}${name}.blade.php`, 'utf8');
const body = readView('partials/ui-page-loader').replace("{{ __('Loading…') }}", 'Loading…');
const styles = readView('partials/ui-page-loader-styles').replace(/^.*\n/, ''); // Blade comment
const theme = readFileSync('public/css/theme.css', 'utf8');
const loaderSelector = '.ui-page-loader';

function gate() {
    let release!: () => void;
    const pending = new Promise<void>(resolve => { release = resolve; });
    return { pending, release };
}

async function fixture(page: Page, { scheme = '', slow = false, photo = false } = {}) {
    const boot = gate();
    const image = gate();
    await page.route('**/*', async route => {
        const { pathname, origin: requestOrigin } = new URL(route.request().url());
        if (requestOrigin !== origin) {
            await route.abort();
        } else if (pathname === '/') {
            await route.fulfill({ contentType: 'text/html', body: `<!doctype html>
                <html class="${scheme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
                ${scheme ? `<style>${theme}</style>` : ''}${styles}</head><body>
                ${body}
                <button onclick="this.textContent = 'Week changed'">Change week</button>
                ${slow ? '<script defer src="/boot.js"></script>' : ''}
                ${photo ? '<img src="/photo.svg" alt="">' : ''}
                </body></html>` });
        } else if (pathname === '/boot.js') {
            await boot.pending;
            await route.fulfill({ contentType: 'text/javascript', body: '' });
        } else if (pathname === '/photo.svg') {
            await image.pending;
            await route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg"/>' });
        } else {
            await route.abort();
        }
    });
    await page.goto(origin, { waitUntil: 'commit' });
    return { boot, image };
}

test('all active full-document shells wire the same loader before page content', () => {
    const direct = ['layouts/ui-template', 'layouts/login-template', 'welcome', 'dashboard', 'errors/403'];
    const sharedHead = ['layouts/app/sidebar', 'layouts/auth/simple'];
    for (const shell of [...direct, ...sharedHead]) {
        const template = readView(shell);
        expect(template, shell).toMatch(/<body[^\n]*>\s*@include\('partials\.ui-page-loader'\)/);
        expect(template.split('</head>')[0], shell).toContain(sharedHead.includes(shell)
            ? "@include('partials.head')"
            : "@include('partials.ui-page-loader-styles')");
    }
    expect(readView('partials/head')).toContain("@include('partials.ui-page-loader-styles')");
});

test('slow desktop startup shows the spinner, then releases the page before images load', async ({ page }) => {
    const { boot, image } = await fixture(page, { scheme: 'dark', slow: true, photo: true });
    try {
        const loader = page.locator(loaderSelector);
        const ring = loader.locator(`${loaderSelector}__ring`);
        await expect(loader).toHaveText('Loading…');
        await expect(loader).toBeVisible();
        await expect(loader).toHaveCSS('background-color', 'rgb(13, 27, 42)');
        await expect(ring).toHaveCSS('animation-name', 'ui-page-loader-spin');
        await expect(ring).toHaveCSS('width', '88px');
        const box = await ring.boundingBox();
        expect(box!.x + box!.width / 2).toBeCloseTo(640, 0);
        expect(await loader.evaluate(el => document.elementFromPoint(5, 5) === el)).toBe(true);

        boot.release();
        await page.waitForLoadState('domcontentloaded');
        await expect(loader).toHaveCount(0);
        expect(await page.locator('img').evaluate(el => !el.complete)).toBe(true);
        await page.getByRole('button', { name: 'Change week' }).click();
        await expect(page.getByRole('button', { name: 'Week changed' })).toBeVisible();
        await expect(loader).toHaveCount(0);
    } finally {
        boot.release();
        image.release();
    }
});

test('fast loads and scripts inserted by soft navigation never show a full-page loader', async ({ page }) => {
    await fixture(page);
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator(loaderSelector)).toHaveCount(0);
    await page.evaluate(html => {
        const template = document.createElement('template');
        template.innerHTML = html;
        const freshScript = document.createElement('script');
        freshScript.textContent = template.content.querySelector('script')!.textContent;
        document.body.append(template.content.querySelector('.ui-page-loader')!, freshScript);
    }, body);
    await expect(page.locator(loaderSelector)).toHaveCount(0);
});

test.describe('phone', () => {
    test.use({ viewport: { width: 390, height: 720 }, isMobile: true, hasTouch: true });

    test('reduced motion keeps the label and ring; print hides them and reload starts over', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
        const { boot } = await fixture(page, { slow: true });
        const loader = page.locator(loaderSelector);
        try {
            await expect(loader).toBeVisible();
            await expect(loader).toHaveCSS('background-color', 'rgb(255, 255, 255)');
            const ring = loader.locator(`${loaderSelector}__ring`);
            await expect(ring).toHaveCSS('width', '64px');
            await expect(ring).toHaveCSS('animation-name', 'none');
            await page.emulateMedia({ media: 'print' });
            await expect(loader).toBeHidden();
            await page.emulateMedia({ media: 'screen' });
            await expect(loader).toBeVisible();
            await page.keyboard.press('Tab');
            await expect(page.getByRole('button', { name: 'Change week' })).toBeFocused();
            await expect(loader).toHaveCount(0);
            await page.reload({ waitUntil: 'commit' });
            await expect(loader).toBeVisible();
            // pagehide is the cleanup hook for a cached history restore.
            await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
            await expect(loader).toHaveCount(0);
        } finally {
            boot.release();
        }
    });
});

test('stalled startup fails open after the escape timer even without DOMContentLoaded', async ({ page }) => {
    await page.clock.install();
    const { boot } = await fixture(page, { slow: true, scheme: 'light' });
    try {
        const loader = page.locator(loaderSelector);
        await expect(loader).toBeVisible();
        await expect(loader).toHaveCSS('background-color', 'rgb(240, 243, 247)');
        await page.clock.fastForward(10000);
        await expect(loader).toHaveCount(0);
        expect(await page.evaluate(() => document.readyState)).not.toBe('complete');
    } finally {
        boot.release();
    }
});

test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('the hidden-by-default loader cannot cover the page', async ({ page }) => {
        await fixture(page);
        await expect(page.locator(loaderSelector)).toBeHidden();
        await expect(page.getByRole('button', { name: 'Change week' })).toBeVisible();
    });
});
