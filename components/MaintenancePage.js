import { site } from '@/data/site';

// The page shown on every URL while the site is down (see middleware.js).
// It is plain HTML with inline CSS, so it needs no other file from the site.
export function maintenancePage() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="8qkMY136L68fFsYxENUziw27qeC4XCM6REL_WMZ_fk8">
<title>404 | ${site.name}</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    padding: 24px; text-align: center; color: #fff;
    background: radial-gradient(circle at 50% 0%, #2e2b52, #0c0b1d 65%);
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }
  main { max-width: 560px; }
  .brand { font-size: 15px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #5ee0c8; }
  .code {
    margin: 12px 0; font-size: clamp(96px, 28vw, 180px); font-weight: 800; line-height: 1;
    background: linear-gradient(90deg, #ff6b4a, #ffb547);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  h1 { font-size: clamp(24px, 5vw, 34px); line-height: 1.2; }
  p { margin-top: 16px; font-size: 16px; line-height: 1.7; color: #c9c7dc; }
  a { color: #ffb547; font-weight: 600; word-break: break-word; }
</style>
</head>
<body>
<main>
  <div class="brand">${site.name}</div>
  <div class="code">404</div>
  <h1>Our website is temporarily unavailable</h1>
  <p>We are making some updates and expect to be back in about a week. Thank you for your patience.</p>
  <p>Need help with a group booking? Email us at <a href="mailto:${site.email}">${site.email}</a></p>
</main>
</body>
</html>`;
}
