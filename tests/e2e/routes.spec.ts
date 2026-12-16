import { createReadStream, existsSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { join, normalize } from 'node:path';
import { expect, test } from '@playwright/test';

/**
 * Review Focus 5. GitHub Pages serves directory indexes and nothing else: a
 * nested route only resolves if the export wrote `<route>/index.html`. The dev
 * server resolves these routes whether or not the export does, so this test
 * serves the built `out/` directory with Pages' own semantics instead.
 */
const OUT = join(process.cwd(), 'out');
let server: Server;
let origin: string;

test.beforeAll(async () => {
  expect(
    existsSync(OUT),
    'out/ is missing — run `npx next build` before the route tests',
  ).toBe(true);

  server = createServer((req, res) => {
    // Decide "is this a directory request" from the raw URL: normalize() drops
    // the trailing slash on Windows, which would make every directory look like
    // a file and read the directory itself.
    const raw = decodeURIComponent((req.url ?? '/').split('?')[0]);
    const relative = normalize(raw).replace(/^[\\/]+/, '');
    const file = raw.endsWith('/') ? join(OUT, relative, 'index.html') : join(OUT, relative);

    if (!file.startsWith(OUT) || !existsSync(file)) {
      // Pages serves the site's own 404.html for any path it cannot resolve.
      res.writeHead(404, { 'content-type': 'text/html' });
      createReadStream(join(OUT, '404.html')).pipe(res);
      return;
    }
    res.writeHead(200, {
      'content-type': file.endsWith('.html') ? 'text/html' : 'application/octet-stream',
    });
    createReadStream(file).pipe(res);
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  origin = `http://127.0.0.1:${typeof address === 'object' && address ? address.port : 0}`;
});

test.afterAll(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

const ROUTES = [
  '/',
  '/work/',
  '/work/prism/',
  '/work/argus/',
  '/work/sommelier/',
  '/work/sarathi/',
  '/work/picasso/',
  '/work/gravity-os/',
  '/work/kubera/',
  '/work/hestia/',
  '/work/rorschach/',
  '/work/crescendo/',
  '/work/metronome/',
  '/work/echo/',
  '/work/herald/',
  '/work/janus/',
  '/work/daedalus/',
  '/work/atlas/',
];

for (const route of ROUTES) {
  test(`${route} resolves to a document on a Pages-style host`, async ({ page }) => {
    const response = await page.goto(`${origin}${route}`);
    expect(response!.status(), `${route} should not 404`).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
  });
}

test('an unknown route serves the 404 page', async ({ page }) => {
  const response = await page.goto(`${origin}/no-such-page/`);
  expect(response!.status()).toBe(404);
  await expect(page.locator('body')).toContainText('This page fell behind the desk.');
});

test('the export carries the files Pages needs', async () => {
  expect(existsSync(join(OUT, '.nojekyll')), '.nojekyll missing').toBe(true);
  expect(existsSync(join(OUT, 'CNAME')), 'CNAME missing').toBe(true);
  expect(existsSync(join(OUT, 'sitemap.xml'))).toBe(true);
  expect(existsSync(join(OUT, 'robots.txt'))).toBe(true);
});
