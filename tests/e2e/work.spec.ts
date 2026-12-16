import { expect, test } from '@playwright/test';
import { cases } from '../../lib/content/cases';
import { stampsFor } from '../../lib/stamps';

const HOME = ['argus', 'prism', 'sommelier', 'sarathi', 'picasso', 'gravity-os', 'kubera', 'hestia'];
const ORDER = [...HOME, ...['rorschach', 'crescendo', 'metronome', 'echo', 'herald', 'janus', 'daedalus', 'atlas']];

test('the work index lists every pile in order', async ({ page }) => {
  await page.goto('/work/');
  await expect(page.locator('h1')).toHaveCount(1);
  const hrefs = await page.$$eval('[data-pile] a', (links) => links.map((a) => a.getAttribute('href')));
  expect(hrefs).toEqual(ORDER.map((slug) => `/work/${slug}/`));
});

for (const entry of cases) {
  test.describe(`/work/${entry.slug}/`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/work/${entry.slug}/`);
    });

    test('has one title and the factual attribution', async ({ page }) => {
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('[data-attribution]')).toHaveText(/^Built (for|against|independently|to an outside brief)/);
    });

    test('prints at least three of its own real stamps', async ({ page }) => {
      const printed = page.locator('[data-stamps] [data-stamp-id]');
      expect(await printed.count()).toBeGreaterThanOrEqual(3);
      const ids = await printed.evaluateAll((els) => els.map((el) => el.getAttribute('data-stamp-id')));
      const own = stampsFor(entry.slug).map((s) => s.id);
      for (const id of ids) expect(own).toContain(id);
    });

    test('says what it proves about us', async ({ page }) => {
      await expect(page.getByRole('heading', { name: 'What this proves about us' })).toBeVisible();
    });

    test('fits a phone', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.reload();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    });
  });
}

test('Argus links to its live deployment', async ({ page }) => {
  await page.goto('/work/argus/');
  await expect(page.getByRole('link', { name: 'Open the live deployment' })).toHaveAttribute(
    'href',
    'https://vendor-trust-engine-production-f7e3491e.up.railway.app',
  );
});

test('the home piles link to the work pages', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.$$eval('#piles [data-pile] a', (links) => links.map((a) => a.getAttribute('href')));
  expect(hrefs).toEqual(HOME.map((slug) => `/work/${slug}/`));
});

test('every pile on the work index carries its own drawing', async ({ page }) => {
  await page.goto('/work/');
  const arts = await page.$$eval('[data-pile] [data-art]', (els) => els.map((el) => el.getAttribute('data-art')));
  expect(arts).toEqual(ORDER);
  // Each drawing is its own, not a shared placeholder.
  const marks = await page.$$eval('[data-pile] [data-art]', (els) => els.map((el) => el.innerHTML));
  expect(new Set(marks).size).toBe(ORDER.length);
});
