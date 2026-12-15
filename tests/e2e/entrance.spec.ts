import { expect, test } from '@playwright/test';

test('the first visit shows the entrance, and it leaves on its own', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-entrance]')).toBeVisible();
  await expect(page.locator('[data-entrance]')).toHaveCount(0, { timeout: 7000 });
});

test('one wheel skips the entrance', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-entrance][data-armed]')).toBeVisible();
  await page.mouse.move(400, 400);
  await page.mouse.wheel(0, 120);
  await expect(page.locator('[data-entrance]')).toHaveCount(0, { timeout: 1200 });
});

test('a reload in the same session skips it', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-entrance]')).toHaveCount(0, { timeout: 7000 });
  await page.reload();
  await page.waitForTimeout(400);
  await expect(page.locator('[data-entrance]')).toHaveCount(0);
});

test('the copy is in the page behind the entrance', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('We take the pile off your desk.');
});
