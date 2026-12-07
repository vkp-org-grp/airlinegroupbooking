import { NextResponse } from 'next/server';
import { maintenancePage } from '@/components/MaintenancePage';

// Site down switch.
//   true  = every URL shows the maintenance page
//   false = the site works normally
// Change it, then build and deploy again.
export const SITE_DOWN = true;

export function middleware(request) {
  // robots.txt stays readable so search engines can keep checking the site.
  if (!SITE_DOWN || request.nextUrl.pathname.startsWith('/robots.txt')) {
    return NextResponse.next();
  }

  // The page says "404", but the status sent is 503 (temporarily unavailable).
  // A real 404 tells search engines the pages are gone and can remove them
  // from search results.
  return new NextResponse(maintenancePage(), {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Retry-After': String(7 * 24 * 60 * 60),
      'Cache-Control': 'no-store',
    },
  });
}
