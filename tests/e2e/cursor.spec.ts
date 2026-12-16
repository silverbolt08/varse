import { expect, test } from '@playwright/test';

// Over a link the cursor opens into a blue ring. On a blue button that ring
// vanished, so it carries a photocopy edge that shows on any ground.
test('the link cursor stays visible over a blue button', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('varse:entrance', '1'));
  await page.goto('/');
  const button = page.getByRole('link', { name: 'Bring us your pile' }).first();
  await button.hover();
  await page.mouse.move(...(await centre(button)));
  await expect(page.locator('[data-cursor-el]')).toHaveAttribute('data-over', 'link');
  await page.waitForTimeout(400);
  const ring = await page.locator('.cursor-dot').evaluate((el) => {
    const s = getComputedStyle(el);
    return { border: s.borderTopColor, halo: s.boxShadow };
  });
  const ground = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(ground).toBe('rgb(29, 43, 216)');
  // Something in the ring has to differ from the button it sits on.
  expect(ring.halo).toContain('rgb(237, 238, 234)');
});

async function centre(locator: import('@playwright/test').Locator): Promise<[number, number]> {
  const box = (await locator.boundingBox())!;
  return [box.x + box.width / 2, box.y + box.height / 2];
}
