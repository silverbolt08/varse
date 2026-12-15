import { expect, test } from '@playwright/test';
import { stamps } from '../../lib/stamps';

test('the split reads out a real stamp as the stream is stamped', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    const el = document.getElementById('split')!;
    window.scrollTo(0, el.offsetTop + el.offsetHeight * 0.5);
  });
  const readout = page.locator('[data-stamp-readout]');
  await expect(readout).toHaveAttribute('data-stamp-id', /.+/);
  await page.waitForTimeout(400);

  // Read the id and the text in one go: the readout moves on as the scroll settles.
  const { id, text } = await readout.evaluate((el) => ({
    id: el.getAttribute('data-stamp-id'),
    text: el.textContent ?? '',
  }));
  const stamp = stamps.find((s) => s.id === id);
  expect(stamp, `unknown stamp ${id}`).toBeDefined();
  expect(text).toContain(stamp!.verdict);
  expect(text).toContain(stamp!.reason);
  expect(text).toContain(stamp!.source.path);
});

test('clicking a stream sheet stamps it, and the readout keeps that stamp', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('varse:entrance', '1'));
  await page.goto('/');
  await expect(page.locator('[data-stage="ready"]')).toBeAttached();
  await page.evaluate(() => {
    const el = document.getElementById('split')!;
    window.scrollTo(0, el.offsetTop + el.offsetHeight * 0.12);
    (window as unknown as { stamped: string[] }).stamped = [];
    window.addEventListener('varse:stamp', (e) =>
      (window as unknown as { stamped: string[] }).stamped.push((e as CustomEvent<string>).detail),
    );
  });
  await page.waitForTimeout(600);

  const size = page.viewportSize()!;
  // The stream runs down the right of the split; try the middle and just above it.
  for (const fy of [0.5, 0.35, 0.65]) {
    await page.mouse.click(Math.round(size.width * 0.735), Math.round(size.height * fy));
  }
  const stamped = await page.evaluate(() => (window as unknown as { stamped: string[] }).stamped);
  expect(stamped.length).toBeGreaterThan(0);

  await page.waitForTimeout(400);
  await expect(page.locator('[data-stamp-readout]')).toHaveAttribute('data-stamp-id', stamped[stamped.length - 1]);
});
