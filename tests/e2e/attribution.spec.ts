import { expect, test } from '@playwright/test';
import { cases } from '../../lib/content/cases';

const ROUTES = ['/work/', ...cases.map((entry) => `/work/${entry.slug}/`)];

test.use({ javaScriptEnabled: false });

for (const route of ROUTES) {
  test.describe(route, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(route);
    });

    test('carries no client logo', async ({ page }) => {
      const suspect = await page.$$eval('img', (imgs) =>
        imgs
          .map((img) => `${img.getAttribute('src') ?? ''} ${img.getAttribute('alt') ?? ''}`)
          .filter((text) => /logo|badge|certified|client/i.test(text)),
      );
      expect(suspect).toEqual([]);
    });

    test('never implies endorsement', async ({ page }) => {
      const body = await page.locator('body').innerText();
      expect(body).not.toMatch(/\bour client\b|\bclients\b|trusted by|in partnership with/i);
    });

    test('states attribution in the factual built-for form', async ({ page }) => {
      await expect(page.locator('h1')).toBeVisible();
      const body = await page.locator('body').innerText();
      expect(body).toMatch(/Built (for|against|independently|to an outside brief)\b/);
    });
  });
}
