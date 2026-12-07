import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { middleware, SITE_DOWN } from '@/middleware';

const hit = (path, init) => middleware(new NextRequest(`https://airlinesgroupbookings.com${path}`, init));
const passed = (res) => res.headers.get('x-middleware-next') === '1';

describe.runIf(SITE_DOWN)('site down', () => {
  it.each(['/', '/about/', '/blog/anything/', '/sitemap.xml', '/llms.txt', '/images/x.jpg', '/no-such-page/'])(
    'shows the maintenance page on %s',
    async (path) => {
      const res = hit(path);
      expect(res.status).toBe(503);
      expect(res.headers.get('retry-after')).toBe('604800');
      expect(await res.text()).toContain('<div class="code">404</div>');
    }
  );

  it('does not accept form submissions', () => {
    expect(hit('/api/quote/', { method: 'POST' }).status).toBe(503);
  });

  it('keeps robots.txt readable', () => {
    expect(passed(hit('/robots.txt'))).toBe(true);
  });
});

describe.runIf(!SITE_DOWN)('site up', () => {
  it('lets every request through', () => {
    for (const path of ['/', '/about/', '/api/quote/']) expect(passed(hit(path)), path).toBe(true);
  });
});
