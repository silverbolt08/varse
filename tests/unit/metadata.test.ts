import { describe, expect, it } from 'vitest';
import robots from '../../app/robots';
import sitemap from '../../app/sitemap';
import { baseMetadata, site } from '../../lib/site';

const EXPECTED = [
  'https://varse.tech/',
  'https://varse.tech/work/',
  'https://varse.tech/work/prism/',
  'https://varse.tech/work/argus/',
  'https://varse.tech/work/sommelier/',
  'https://varse.tech/work/sarathi/',
  'https://varse.tech/work/picasso/',
  'https://varse.tech/work/gravity-os/',
  'https://varse.tech/work/kubera/',
  'https://varse.tech/work/hestia/',
  'https://varse.tech/work/rorschach/',
  'https://varse.tech/work/crescendo/',
  'https://varse.tech/work/metronome/',
  'https://varse.tech/work/echo/',
  'https://varse.tech/work/herald/',
  'https://varse.tech/work/janus/',
  'https://varse.tech/work/daedalus/',
  'https://varse.tech/work/atlas/',
];

describe('site metadata', () => {
  it('is absolute against the real domain', () => {
    expect(site.url).toBe('https://varse.tech');
    expect(String(baseMetadata.metadataBase)).toBe('https://varse.tech/');
    expect(baseMetadata.openGraph?.url).toBe('https://varse.tech');
  });

  it('declares a canonical URL', () => {
    expect(baseMetadata.alternates?.canonical).toBe('/');
  });
});

describe('the sitemap', () => {
  const entries = sitemap();

  it('lists every public route, with trailing slashes for Pages', () => {
    expect(entries.map((entry) => entry.url).sort()).toEqual([...EXPECTED].sort());
  });

  it('never exposes an internal approval route', () => {
    expect(entries.map((entry) => entry.url).join(' ')).not.toMatch(/brand/i);
  });

  it('gives the home page the highest priority', () => {
    const home = entries.find((entry) => entry.url === 'https://varse.tech/');
    expect(home!.priority).toBe(1);
  });
});

describe('robots', () => {
  const rules = robots();

  it('permits crawling and points at the sitemap', () => {
    expect(rules.rules).toEqual({ userAgent: '*', allow: '/' });
    expect(rules.sitemap).toBe('https://varse.tech/sitemap.xml');
  });
});
