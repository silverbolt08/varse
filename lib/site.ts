import type { Metadata } from 'next';

export const site = {
  url: 'https://varse.tech',
  name: 'Varse',
  description:
    'Varse builds AI systems for the work your people do by reading. The model reads, fixed rules decide, and every decision comes with its reason.',
} as const;

/** Shared by the root layout. Kept out of layout.tsx so it is testable without next/font. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
  twitter: { card: 'summary_large_image', title: site.name, description: site.description },
};
