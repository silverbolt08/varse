import { expect, test } from '@playwright/test';
import { home } from '../../lib/copy/home';

test('the pile renders behind the hero', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('[data-stage="ready"] canvas')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('h1')).toHaveText(home.hero.headline);
  expect(errors).toEqual([]);
});

test('without WebGL the copy still stands on the photocopy ground', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
      return (original as (...a: unknown[]) => unknown).call(this, type, ...rest);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto('/');
  await expect(page.locator('[data-stage="unavailable"]')).toBeAttached({ timeout: 15_000 });
  await expect(page.locator('h1')).toBeVisible();
  expect(errors).toEqual([]);
});
