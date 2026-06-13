/**
 * hjLabs.in TimeTools — Main Worker Entry Point
 *
 * Free client-side developer time tools.
 *
 *   /                            -> Homepage hub (SEO)
 *   /epoch-converter             -> Unix epoch <-> human date converter (flagship)
 *   /cron-expression-generator   -> Visual cron builder + explainer + next-run preview
 *   /timezone-converter          -> Multi-zone timezone converter
 *   /sitemap.xml                 -> Sitemap (indexable)
 *   /robots.txt                  -> Robots
 *   /llms.txt                    -> LLM discovery file
 *
 * All time logic is 100% client-side (Date + Intl APIs). No server processing,
 * no rate limiting on page routes (required for Googlebot / SEO).
 */

import { getHomePage } from './pages/home.js';
import { getEpochPage } from './pages/epoch.js';
import { getCronPage } from './pages/cron.js';
import { getTimezonePage } from './pages/timezone.js';
import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter } from './pages/shared.js';

const SITE = 'https://time.hjlabs.in';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, '') || '/';

    // Only GET/HEAD — no write endpoints exist.
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Allow': 'GET, HEAD', ...SECURITY_HEADERS },
      });
    }

    switch (path) {
      case '/':
        return html(getHomePage());
      case '/epoch-converter':
        return html(getEpochPage());
      case '/cron-expression-generator':
        return html(getCronPage());
      case '/timezone-converter':
        return html(getTimezonePage());

      case '/sitemap.xml':
        return new Response(getSitemap(), {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
            ...SECURITY_HEADERS,
          },
        });

      case '/hjlabs2026sept09abc4567def8901234567890fedcba.txt':
        return new Response('hjlabs2026sept09abc4567def8901234567890fedcba', {
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=31536000, immutable' },
        });
      case '/robots.txt':
        return new Response(
          `User-agent: *\nAllow: /\n\nUser-agent: Googlebot\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
          {
            headers: {
              'Content-Type': 'text/plain; charset=utf-8',
              'Cache-Control': 'public, max-age=3600',
              ...SECURITY_HEADERS,
            },
          }
        );

      case '/llms.txt':
        return new Response(getLlmsTxt(), {
          headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=86400', ...SECURITY_HEADERS },
        });

      default:
        return html(get404Page(), 404);
    }
  },
};

function html(body, status = 200) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'public, max-age=3600',
      ...SECURITY_HEADERS,
    },
  });
}

function getSitemap() {
  const lastmod = new Date().toISOString().split('T')[0];
  const pages = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    { loc: '/epoch-converter', priority: '0.9', changefreq: 'weekly' },
    { loc: '/cron-expression-generator', priority: '0.9', changefreq: 'weekly' },
    { loc: '/timezone-converter', priority: '0.9', changefreq: 'weekly' },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${SITE}${p.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
}

function getLlmsTxt() {
  return `# time.hjlabs.in - Developer Time Tools (Epoch, Cron, Timezone)

> Free in-browser developer tools for working with time: a Unix epoch timestamp converter (seconds & milliseconds, UTC & any timezone, live clock), a visual cron expression generator with a plain-English explainer and next-run preview, and a multi-zone timezone converter. All processing is client-side (JavaScript Date + Intl APIs) - nothing is uploaded.

Built for backend developers, sysadmins, DevOps engineers and makers. No signup, no limits, no tracking of entered data.

## Primary tools
- [Epoch Converter](https://time.hjlabs.in/epoch-converter): Convert a Unix epoch timestamp to a human date and back, in seconds or milliseconds, across timezones, with a live current-epoch clock.
- [Cron Expression Generator](https://time.hjlabs.in/cron-expression-generator): Build a 5-field cron expression with dropdowns, read it in plain English, and preview the next 5 run times. Decodes pasted crontab lines.
- [Timezone Converter](https://time.hjlabs.in/timezone-converter): Convert a date/time from one timezone to many others plus UTC, with daylight-saving handled automatically.

## Key pages
- [Homepage](https://time.hjlabs.in/): Hub linking all three tools.

## Sister tools
- [Favicon and OG Image Generator](https://og.hjlabs.in)
- [JSON Formatter and 14 dev tools](https://fmt.hjlabs.in)
- [AI Image Enhancer](https://enhance.hjlabs.in)
- [DPDPA Privacy Policy Generator](https://compliance.hjlabs.in)
- [Image to C++ Converter for Arduino](https://pixel.hjlabs.in)
`;
}

function get404Page() {
  return `<!DOCTYPE html><html lang="en"><head>
${getSharedHead('Page Not Found - TimeTools', 'The page you are looking for does not exist.', '/404')}
${getSharedStyles()}
</head><body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>
${getSharedNav()}
<main style="max-width:700px;margin:100px auto;text-align:center;padding:40px 20px;position:relative;z-index:1">
  <h1 style="font-size:5rem;font-weight:900;background:linear-gradient(135deg,#22d3ee 0%,#60a5fa 50%,#38bdf8 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:12px">404</h1>
  <p style="color:var(--text-dim);margin:20px 0;font-size:15px">The page you are looking for does not exist.</p>
  <div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap">
    <a href="/" class="btn btn-primary">Back to Home</a>
    <a href="/epoch-converter" class="btn btn-ghost">Epoch Converter</a>
  </div>
</main>
${getSharedFooter()}
</body></html>`;
}
