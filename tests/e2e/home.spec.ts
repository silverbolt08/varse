import { expect, test } from '@playwright/test';
import { contact } from '../../lib/contact';
import { home } from '../../lib/copy/home';

const SECTIONS = ['hero', 'old-way', 'split', 'changes', 'piles', 'process', 'close'];

test('the hero leads with the approved line', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(home.hero.headline);
});

test('the sections run in the order the story needs', async ({ page }) => {
  await page.goto('/');
  const ids = await page.$$eval('main section[data-scene]', (els) => els.map((el) => el.id));
  expect(ids).toEqual(SECTIONS);
});

test('the call to action jumps to the close', async ({ page }) => {
  await page.goto('/');
  const cta = page.getByRole('link', { name: home.hero.cta });
  await expect(cta).toHaveAttribute('href', '#close');
});

test('the close carries the email and copies it', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  const close = page.locator('#close');
  await expect(close).toContainText(contact.email);
  const button = close.getByRole('button', { name: 'Copy email' });
  await button.click();
  await expect(close.getByRole('button', { name: 'Copied' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(contact.email);
});

test('nothing overflows on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(375);
});

test('the old way shows a decision record with the reason left blank', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const record = page.locator('#old-way [data-record]');
  await expect(record).toBeVisible();
  await expect(record).toContainText(home.oldWay.record.reason);
});

test('each change on the desk has its own doodle', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('#changes article [data-doodle]')).toHaveCount(home.changes.length);
});

test('each pile carries its own artwork', async ({ page }) => {
  await page.goto('/');
  const arts = await page.$$eval('#piles [data-pile] [data-art]', (els) => els.map((el) => el.getAttribute('data-art')));
  expect(arts).toEqual(home.piles.items.map((item) => item.slug));
});
