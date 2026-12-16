import { expect, test, type Page } from '@playwright/test';

/**
 * One page frame for the whole site: whatever the window's width, every
 * section starts where the logo starts, and nothing drifts to the window's edge.
 */

const WIDTHS = [1280, 1920, 2560];

async function left(page: Page, selector: string): Promise<number> {
  return page.locator(selector).first().evaluate((el) => Math.round(el.getBoundingClientRect().left));
}

for (const width of WIDTHS) {
  test(`home sections line up with the logo at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    const logo = await left(page, 'header a[aria-label="Varse, home"]');
    for (const selector of ['#hero h1', '#split div:has(> h2)', '#changes h2', '#piles h2', '#process h2', 'footer > div > div']) {
      expect(Math.abs((await left(page, selector)) - logo), selector).toBeLessThanOrEqual(2);
    }
  });

  test(`the decision record stays beside its text at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    const failures = await page.locator('#old-way ul').evaluate((el) => el.getBoundingClientRect().right);
    const record = await page.locator('#old-way [data-record]').evaluate((el) => el.getBoundingClientRect());
    const navRight = await page.locator('header nav').evaluate((el) => {
      const r = el.getBoundingClientRect();
      return r.right - parseFloat(getComputedStyle(el).paddingRight);
    });
    expect(record.right).toBeLessThanOrEqual(navRight + 8);
    expect(record.left - failures).toBeLessThanOrEqual(220);
  });

  test(`the work index and the lost page line up with the logo at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of ['/work/', '/no-such-page/']) {
      await page.goto(path);
      const logo = await left(page, 'header a[aria-label="Varse, home"]');
      expect(Math.abs((await left(page, 'main h1')) - logo), path).toBeLessThanOrEqual(2);
    }
  });
}

for (const width of [1440, 1920, 2560]) {
  test(`the work index piles fill the frame at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/work/');
    const navRight = await page.locator('header nav').evaluate((el) => {
      const r = el.getBoundingClientRect();
      return r.right - parseFloat(getComputedStyle(el).paddingRight);
    });
    const last = await page.locator('[data-pile] a > div').last().evaluate((el) => el.getBoundingClientRect().right);
    expect(navRight - last).toBeLessThanOrEqual(12);
  });
}

for (const size of [{ width: 375, height: 812 }, { width: 768, height: 1024 }]) {
  test(`the old way's copy sits on its own sheet at ${size.width}px`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto('/');
    const bg = await page.locator('#old-way h2').evaluate((el) => getComputedStyle(el.parentElement!).backgroundColor);
    expect(bg).toBe('rgb(237, 238, 234)');
  });
}
