import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import robots, { NAMED_CRAWLERS } from '@/app/robots';
import sitemap from '@/app/sitemap';
import { airlines } from '@/data/airlines';
import { destinations } from '@/data/destinations';
import { site } from '@/data/site';

describe('robots.txt', () => {
  const { rules, sitemap: sitemapUrl } = robots();

  it('lets all crawlers, named or not, read the site, but not /api/', () => {
    expect(rules.map((r) => r.userAgent)).toEqual(['*', NAMED_CRAWLERS]);
    for (const r of rules) expect(r).toMatchObject({ allow: '/', disallow: '/api/' });
  });

  it('points to the sitemap', () => {
    expect(sitemapUrl).toBe(`${site.url}/sitemap.xml`);
  });
});

describe('sitemap.xml', () => {
  it('gives dates only to blog URLs, and they are valid', async () => {
    for (const e of await sitemap()) {
      if (e.url.startsWith(`${site.url}/blog/`)) expect(Number.isNaN(e.lastModified.getTime()), e.url).toBe(false);
      else expect(e.lastModified, e.url).toBeUndefined();
    }
  });
});

describe('llms.txt', () => {
  // A hand-written file, so these checks catch it drifting from the site.
  const text = fs.readFileSync(path.join(process.cwd(), 'public', 'llms.txt'), 'utf8');

  it('starts with the site name and a summary', () => {
    expect(text.startsWith(`# ${site.name}

> `)).toBe(true);
  });

  it('links only to pages in the sitemap, plus the sitemap and robots.txt', async () => {
    const links = [...text.matchAll(/\]\((https?:[^)\s]+)\)/g)].map((m) => m[1]);
    const known = [...(await sitemap()).map((e) => e.url), `${site.url}/sitemap.xml`, `${site.url}/robots.txt`];
    expect(links.length).toBeGreaterThan(0);
    expect(links.filter((l) => !known.includes(l))).toEqual([]);
  });

  it('names every airline and destination the site shows', () => {
    for (const { name } of [...airlines, ...destinations]) expect(text).toContain(`- ${name}`);
  });

  it('does not publish the phone number or street address removed from the site', () => {
    expect(text).not.toMatch(/888[-. ]?\d{3}[-. ]?\d{4}|Cobble Brook|Rancho Cordova/);
  });
});
