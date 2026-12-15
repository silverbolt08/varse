import { expect, test } from '@playwright/test';

test('renders the photocopy ground in Switzer', async ({ page }) => {
  await page.goto('/');

  const { backgroundColor, color, fontFamily } = await page.evaluate(() => {
    const s = getComputedStyle(document.body);
    return { backgroundColor: s.backgroundColor, color: s.color, fontFamily: s.fontFamily };
  });

  expect(backgroundColor).toBe('rgb(237, 238, 234)');
  expect(color).toBe('rgb(0, 0, 0)');
  expect(fontFamily).toContain('Switzer');
});
