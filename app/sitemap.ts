import type { MetadataRoute } from 'next';
import { cases } from '../lib/content/cases';
import { site } from '../lib/site';

/** Trailing slashes throughout: GitHub Pages serves directory indexes only. */
// Required by output: 'export' — these routes are generated at build time.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: `${site.url}/`, lastModified: now, priority: 1 },
    { url: `${site.url}/work/`, lastModified: now, priority: 0.8 },
    ...[...cases]
      .sort((a, b) => a.order - b.order)
      .map((entry) => ({
        url: `${site.url}/work/${entry.slug}/`,
        lastModified: now,
        priority: 0.6,
      })),
  ];
}
