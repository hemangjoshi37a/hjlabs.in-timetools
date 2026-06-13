/**
 * Shared components: head, styles, nav, footer — Enterprise Glassmorphism UI
 * Cyan/Blue developer-tools theme for time.hjlabs.in
 */

const SITE = 'https://time.hjlabs.in';

export function getSharedHead(title, description, canonical = '', keywords = '') {
  const kw = keywords || 'epoch converter, unix timestamp converter, cron expression generator, timezone converter, epoch to date, convert epoch, unix time, cron generator, crontab generator, time converter';
  const ogImg = 'https://og.hjlabs.in/api/og?title=TimeTools&subtitle=Epoch+Cron+Timezone+Tools&color1=%2306b6d4&color2=%233b82f6';
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="keywords" content="${kw}">
<meta name="author" content="hjLabs.in">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${SITE}${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${SITE}${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="TimeTools by hjLabs.in">
<meta property="og:image" content="${ogImg}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${ogImg}">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%2306b6d4'/><text x='50' y='70' font-size='58' text-anchor='middle' font-family='Arial' font-weight='900' fill='%23042f2e'>&#9201;</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`;
}

export function getSharedStyles() {
  return `<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}

:root{
  --bg:#05080d;
  --bg-deep:#060b12;
  --surface:rgba(12,20,32,0.6);
  --surface-hover:rgba(16,28,44,0.7);
  --glass:rgba(255,255,255,0.03);
  --glass-hover:rgba(255,255,255,0.05);
  --border:rgba(255,255,255,0.08);
  --border-strong:rgba(255,255,255,0.15);
  --border-accent:rgba(6,182,212,0.4);
  --text:#ecfeff;
  --text-dim:#94a3b8;
  --text-muted:#64748b;
  --accent:#06b6d4;
  --accent-2:#3b82f6;
  --accent-3:#0ea5e9;
  --accent-glow:rgba(6,182,212,0.2);
  --success:#10b981;
  --warning:#f59e0b;
  --error:#ef4444;
  --grad:linear-gradient(135deg,#06b6d4 0%,#3b82f6 50%,#0ea5e9 100%);
  --grad-text:linear-gradient(135deg,#22d3ee 0%,#60a5fa 50%,#38bdf8 100%);
  --r-sm:8px;
  --r-md:14px;
  --r-lg:20px;
  --shadow-card:0 8px 32px rgba(0,0,0,0.4);
  --shadow-glow:0 4px 24px rgba(6,182,212,0.3);
  --code-bg:rgba(5,11,18,0.7);
}

html{scroll-behavior:smooth}
body{
  font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;
  background:var(--bg);
  color:var(--text);
  line-height:1.5;
  -webkit-font-smoothing:antialiased;
  min-height:100vh;
  position:relative;
  overflow-x:hidden;
}
a{color:var(--accent);text-decoration:none;transition:color .2s}
a:hover{color:#22d3ee}

/* Background effects */
.bg-grid{position:fixed;inset:0;background-image:linear-gradient(rgba(6,182,212,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.05) 1px,transparent 1px);background-size:60px 60px;mask-image:radial-gradient(ellipse at center,black 30%,transparent 80%);-webkit-mask-image:radial-gradient(ellipse at center,black 30%,transparent 80%);pointer-events:none;z-index:0}
.orb{position:fixed;border-radius:50%;filter:blur(100px);pointer-events:none;z-index:0}
.orb.o1{width:500px;height:500px;background:radial-gradient(#06b6d4,transparent 70%);top:-150px;right:-100px;opacity:0.22;animation:float1 20s ease-in-out infinite}
.orb.o2{width:400px;height:400px;background:radial-gradient(#3b82f6,transparent 70%);bottom:-100px;left:-100px;opacity:0.2;animation:float2 25s ease-in-out infinite}
.orb.o3{width:350px;height:350px;background:radial-gradient(#0ea5e9,transparent 70%);top:40%;left:30%;opacity:0.15;animation:float3 18s ease-in-out infinite}
@keyframes float1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-80px,80px) scale(1.1)}}
@keyframes float2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,-60px) scale(0.9)}}
@keyframes float3{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(-40px,-60px) scale(1.15)}66%{transform:translate(50px,30px) scale(0.95)}}

/* Glass */
.glass{
  background:var(--surface);
  backdrop-filter:blur(24px) saturate(180%);
  -webkit-backdrop-filter:blur(24px) saturate(180%);
  border:1px solid var(--border);
  border-radius:var(--r-lg);
  box-shadow:var(--shadow-card);
  position:relative;
  overflow:hidden;
}
.glass::before{content:'';position:absolute;inset:0;border-radius:var(--r-lg);padding:1px;background:linear-gradient(135deg,rgba(255,255,255,0.1),transparent 40%);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}

/* Navigation */
nav.topnav{position:sticky;top:0;z-index:100;background:rgba(5,8,13,0.75);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);border-bottom:1px solid var(--border);padding:0 24px;height:64px;display:flex;align-items:center;justify-content:space-between}
.brand{font-weight:800;font-size:1.05rem;display:flex;align-items:center;gap:10px;color:var(--text)}
.brand .logo-box{width:32px;height:32px;border-radius:8px;background:var(--grad);display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:900;color:#042f2e;box-shadow:0 4px 16px rgba(6,182,212,0.4)}
.brand span{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav-links{display:flex;gap:6px;align-items:center}
.nav-links a{padding:8px 14px;border-radius:10px;color:var(--text-dim);font-size:0.88rem;font-weight:500;transition:all .15s}
.nav-links a:hover{color:var(--text);background:var(--glass)}
.nav-links a.active{color:var(--text);background:var(--glass)}
.nav-cta{padding:8px 18px!important;background:var(--grad)!important;color:#042f2e!important;font-weight:800;border-radius:10px;box-shadow:0 4px 16px rgba(6,182,212,0.3)}

/* Hero */
.hero{text-align:center;padding:60px 24px 30px;position:relative;z-index:1;max-width:960px;margin:0 auto}
.hero-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:99px;background:var(--glass);border:1px solid var(--border-strong);font-size:0.78rem;font-weight:600;color:var(--text-dim);margin-bottom:22px}
.hero-badge .dot{width:6px;height:6px;background:var(--success);border-radius:50%;box-shadow:0 0 10px var(--success);animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
.hero h1{font-size:clamp(2rem,5vw,3.6rem);font-weight:900;line-height:1.1;letter-spacing:-0.035em;margin-bottom:16px}
.hero h1 .grad{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero p.subtitle{font-size:clamp(0.98rem,1.5vw,1.15rem);color:var(--text-dim);max-width:680px;margin:0 auto 26px;line-height:1.6}
.hero-stats{display:inline-flex;gap:24px;padding:14px 28px;background:var(--glass);backdrop-filter:blur(20px);border:1px solid var(--border-strong);border-radius:99px;font-size:0.85rem;flex-wrap:wrap;justify-content:center}
.hero-stat{display:flex;align-items:center;gap:6px;color:var(--text-dim)}
.hero-stat strong{color:var(--text);font-weight:700}
.hero-cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:26px}

/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 22px;border-radius:var(--r-sm);font-weight:700;font-size:14px;border:none;cursor:pointer;transition:all .2s;font-family:inherit;text-decoration:none}
.btn-primary{background:var(--grad);color:#042f2e;box-shadow:0 4px 20px rgba(6,182,212,0.35)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 6px 28px rgba(6,182,212,0.55);text-decoration:none}
.btn-primary:disabled{opacity:0.5;cursor:not-allowed;transform:none!important;box-shadow:none!important}
.btn-ghost{background:var(--glass);color:var(--text);border:1px solid var(--border)}
.btn-ghost:hover{border-color:var(--border-strong);background:var(--glass-hover);text-decoration:none}
.btn-sm{padding:7px 14px;font-size:12px}
.btn-lg{padding:14px 28px;font-size:15px}
.btn-full{width:100%}

/* Code blocks */
code{background:var(--code-bg);padding:2px 6px;border-radius:4px;font-size:0.85em;font-family:'JetBrains Mono','SF Mono',Consolas,monospace;color:#67e8f9;border:1px solid var(--border)}
pre{background:var(--code-bg);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;overflow-x:auto;font-size:0.82rem;line-height:1.6;font-family:'JetBrains Mono','SF Mono',Consolas,monospace}
pre code{background:none;padding:0;color:#a5f3fc;border:none;font-size:inherit}
.tok-k{color:#93c5fd}
.tok-t{color:#67e8f9}
.tok-s{color:#86efac}
.tok-c{color:#64748b;font-style:italic}
.tok-n{color:#7dd3fc}
.tok-f{color:#bae6fd}

/* Breadcrumb */
nav.crumb{max-width:980px;margin:0 auto;padding:16px 24px 0;position:relative;z-index:2;font-size:12.5px;color:var(--text-muted)}
nav.crumb ol{list-style:none;display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:0;padding:0}
nav.crumb li{display:flex;align-items:center;gap:7px}
nav.crumb a{color:var(--text-dim);font-weight:600}
nav.crumb a:hover{color:var(--accent)}
nav.crumb .sep{color:var(--text-muted);opacity:0.6}
nav.crumb [aria-current="page"]{color:var(--text);font-weight:700}

/* Related tools */
.related{max-width:1100px;margin:10px auto 0;padding:30px 24px 10px;position:relative;z-index:1}
.related h2{font-size:clamp(1.3rem,2.4vw,1.7rem);font-weight:900;letter-spacing:-0.02em;margin-bottom:6px;text-align:center}
.related h2 .grad{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.related .sub{text-align:center;color:var(--text-dim);font-size:13.5px;margin-bottom:24px}
.related-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.related-card{padding:18px 20px;transition:all .22s;display:flex;align-items:flex-start;gap:13px}
.related-card:hover{transform:translateY(-3px);border-color:var(--border-accent);text-decoration:none}
.related-card .ic{font-size:22px;line-height:1;flex-shrink:0;margin-top:1px}
.related-card .rt-body{min-width:0}
.related-card h3{font-size:0.96rem;font-weight:800;color:var(--text);margin-bottom:3px}
.related-card p{font-size:12px;color:var(--text-dim);line-height:1.55}
.related-card .ext{font-size:10px;color:var(--text-muted);font-weight:700;text-transform:uppercase;letter-spacing:0.5px}

/* SEO Footer */
footer.seo{padding:50px 24px 30px;margin-top:40px;border-top:1px solid var(--border);position:relative;z-index:1;max-width:1000px;margin-left:auto;margin-right:auto}
footer.seo h2{font-size:1.25rem;font-weight:800;margin-bottom:10px;background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent;display:inline-block}
footer.seo p{color:var(--text-dim);font-size:13px;line-height:1.8;margin-bottom:10px}
footer.seo strong{color:var(--text)}
.seo-keywords{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
.seo-keywords span{font-size:11px;padding:4px 10px;background:var(--glass);border:1px solid var(--border);border-radius:14px;color:var(--text-muted)}
.seo-footer-links{display:flex;gap:16px;justify-content:center;padding-top:20px;margin-top:20px;border-top:1px solid var(--border);flex-wrap:wrap}
.seo-footer-links a{color:var(--text-muted);font-size:12px}
.seo-footer-links a:hover{color:var(--accent)}
.seo-copy{text-align:center;color:var(--text-muted);font-size:11px;margin-top:14px}

/* Tool layout */
.tool-wrap{max-width:980px;margin:0 auto;padding:10px 24px 40px;position:relative;z-index:1}
.tool-card{padding:26px 28px;margin-bottom:22px}
.tool-card h2{font-size:1.15rem;font-weight:800;margin-bottom:16px;letter-spacing:-0.02em}
.field{margin-bottom:14px}
.field label{display:block;font-size:11px;color:var(--text-dim);font-weight:700;margin-bottom:6px;letter-spacing:0.5px;text-transform:uppercase}
.field input[type="text"],.field input[type="number"],.field input[type="datetime-local"],.field select,.field textarea{
  width:100%;padding:11px 13px;background:var(--glass);border:1px solid var(--border);border-radius:var(--r-sm);
  color:var(--text);font-size:14px;font-family:inherit;transition:border-color .15s,background .15s;outline:none;
}
.field input:focus,.field select:focus,.field textarea:focus{border-color:var(--accent);background:var(--glass-hover)}
.field select{cursor:pointer;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'><path d='M6 9l6 6 6-6'/></svg>");background-repeat:no-repeat;background-position:right 10px center;padding-right:32px}
.field select option{background:#0c1420;color:var(--text)}
.field input.mono,.field textarea.mono{font-family:'JetBrains Mono',monospace}
.field-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:560px){.field-row{grid-template-columns:1fr}}
.result-box{background:var(--bg-deep);border:1px solid var(--border);border-radius:var(--r-md);padding:16px 18px;font-family:'JetBrains Mono',monospace;font-size:14px;color:#67e8f9;word-break:break-all;display:flex;align-items:center;justify-content:space-between;gap:12px}
.result-box .val{flex:1}
.result-grid{display:grid;gap:10px}
.copy-btn{background:var(--glass);border:1px solid var(--border);color:var(--text-dim);font-size:11px;font-weight:700;padding:6px 12px;border-radius:6px;cursor:pointer;transition:all .15s;flex-shrink:0}
.copy-btn:hover{border-color:var(--accent);color:var(--accent)}
.big-clock{font-family:'JetBrains Mono',monospace;font-size:clamp(1.6rem,5vw,2.6rem);font-weight:700;background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-align:center;letter-spacing:-0.01em}

/* Content / SEO prose */
.prose{max-width:820px;margin:0 auto;padding:10px 24px 30px;position:relative;z-index:1}
.prose h2{font-size:clamp(1.4rem,2.6vw,1.9rem);font-weight:900;letter-spacing:-0.02em;margin:34px 0 14px}
.prose h2 .grad{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.prose h3{font-size:1.15rem;font-weight:800;margin:24px 0 10px;color:var(--text)}
.prose p{color:var(--text-dim);font-size:15px;line-height:1.8;margin-bottom:14px}
.prose ul,.prose ol{color:var(--text-dim);font-size:15px;line-height:1.8;margin:0 0 14px 22px}
.prose li{margin-bottom:7px}
.prose strong{color:var(--text)}
.prose table{width:100%;border-collapse:collapse;font-size:0.92rem;margin:16px 0}
.prose th{text-align:left;padding:10px 12px;color:var(--text);font-weight:800;border-bottom:1px solid var(--border-strong)}
.prose td{padding:9px 12px;border-bottom:1px solid var(--border);color:var(--text-dim)}
.prose td code{color:#67e8f9}

/* Section / cards */
.section{padding:50px 24px;position:relative;z-index:1;max-width:1100px;margin:0 auto}
.section-title{text-align:center;margin-bottom:32px}
.section-title h2{font-size:clamp(1.6rem,3vw,2.2rem);font-weight:900;letter-spacing:-0.02em;margin-bottom:10px}
.section-title h2 .grad{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.section-title p{color:var(--text-dim);font-size:14px;max-width:600px;margin:0 auto}
.tools-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px}
.tool-link-card{padding:24px;transition:all .25s;display:block}
.tool-link-card:hover{transform:translateY(-3px);border-color:var(--border-accent);text-decoration:none}
.tool-link-card .ic{font-size:30px;margin-bottom:12px;display:block}
.tool-link-card h3{font-size:1.1rem;font-weight:800;margin-bottom:8px;color:var(--text)}
.tool-link-card p{font-size:13px;color:var(--text-dim);line-height:1.6}

/* FAQ */
.faq-list{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
.faq-item{padding:18px 22px;cursor:pointer}
.faq-q{display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:0.95rem;gap:14px}
.faq-q .chev{color:var(--accent);transition:transform .2s;flex-shrink:0}
.faq-item.open .chev{transform:rotate(45deg)}
.faq-a{display:none;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);color:var(--text-dim);font-size:13px;line-height:1.7}
.faq-item.open .faq-a{display:block}

/* Utility */
.container{max-width:1200px;margin:0 auto;padding:0 24px;position:relative;z-index:1}
.text-center{text-align:center}
.mt-40{margin-top:40px}
.mb-40{margin-bottom:40px}

@media(max-width:640px){
  nav.topnav{padding:0 16px}
  .nav-links a:not(.nav-cta){display:none}
  .hero{padding:40px 16px 20px}
  .container{padding:0 16px}
}
</style>`;
}

export function getSharedNav(activePath = '/') {
  const links = [
    { href: '/', label: 'Home' },
    { href: '/epoch-converter', label: 'Epoch Converter' },
    { href: '/cron-expression-generator', label: 'Cron Generator' },
    { href: '/timezone-converter', label: 'Timezone Converter' }
  ];
  return `<nav class="topnav">
  <a href="/" class="brand">
    <div class="logo-box">&#9201;</div>
    <span>time.hjlabs.in</span>
  </a>
  <div class="nav-links">
    ${links.map(l => `<a href="${l.href}" class="${l.href === activePath ? 'active' : ''}">${l.label}</a>`).join('')}
    <a href="/epoch-converter" class="nav-cta">Convert Time &rarr;</a>
  </div>
</nav>`;
}

/** Visible breadcrumb (Home / {tool}). Pairs with BreadcrumbList JSON-LD on each page. */
export function getBreadcrumb(toolName) {
  return `<nav class="crumb" aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li><span class="sep">&rsaquo;</span> <span aria-current="page">${toolName}</span></li>
  </ol>
</nav>`;
}

/**
 * "Related tools" section shown before the footer on each tool page.
 * Links the sibling time tools (excluding current) + 2 cross-domain siblings.
 */
export function getRelatedTools(currentPath = '') {
  const tools = [
    { href: '/epoch-converter', ic: '&#9201;', title: 'Epoch Converter', desc: 'Unix timestamp &harr; date, seconds or millis, any timezone.' },
    { href: '/cron-expression-generator', ic: '&#128197;', title: 'Cron Generator', desc: 'Build &amp; decode crontab schedules with plain-English preview.' },
    { href: '/timezone-converter', ic: '&#127758;', title: 'Timezone Converter', desc: 'Convert one time across many zones, DST handled automatically.' },
  ].filter(t => t.href !== currentPath);

  const siblings = [
    { href: 'https://calc.hjlabs.in', ic: '&#129518;', title: 'Developer Calculators', desc: 'Hex, base, percentage &amp; unit calculators for engineers.' },
    { href: 'https://devtools.hjlabs.in', ic: '&#9881;&#65039;', title: 'Config Generators', desc: 'Generate config files &amp; boilerplate for your stack.' },
  ];

  const card = (t, ext) => `<a href="${t.href}" class="related-card glass"${ext ? ' rel="noopener"' : ''}>
    <span class="ic">${t.ic}</span>
    <span class="rt-body">${ext ? '<span class="ext">hjLabs &middot; new tab</span>' : ''}<h3>${t.title}</h3><p>${t.desc}</p></span>
  </a>`;

  return `<section class="related">
  <h2>Related <span class="grad">developer tools</span></h2>
  <p class="sub">More free, in-browser utilities from the hjLabs toolkit.</p>
  <div class="related-grid">
    ${tools.map(t => card(t, false)).join('\n    ')}
    ${siblings.map(t => card(t, true)).join('\n    ')}
  </div>
</section>`;
}

export function getSharedFooter() {
  return `<footer class="seo">
  <div class="text-center">
    <h2>TimeTools &mdash; Epoch, Cron &amp; Timezone Developer Tools</h2>
    <p>Free online <strong>time and scheduling tools</strong> for developers: a <strong>Unix epoch timestamp converter</strong>, a visual <strong>cron expression generator</strong> with a human-readable explainer, and a multi-zone <strong>timezone converter</strong>. 100% client-side &mdash; everything runs in your browser, nothing is uploaded.</p>
    <div class="seo-keywords">
      <span>epoch converter</span>
      <span>unix timestamp converter</span>
      <span>convert epoch</span>
      <span>epoch to date</span>
      <span>epoch timestamp converter</span>
      <span>cron expression generator</span>
      <span>crontab generator</span>
      <span>cron schedule explainer</span>
      <span>timezone converter</span>
      <span>time zone converter</span>
      <span>utc to local time</span>
      <span>millis to date</span>
      <span>unix time now</span>
      <span>cron next run</span>
      <span>online time converter</span>
    </div>
  </div>
  <div class="seo-footer-links">
    <a href="https://hjlabs.in">hjLabs Home</a>
    <a href="https://og.hjlabs.in">OG &amp; Favicon Generator</a>
    <a href="https://fmt.hjlabs.in">JSON &amp; Dev Tools</a>
    <a href="https://enhance.hjlabs.in">AI Image Enhancer</a>
    <a href="https://compliance.hjlabs.in">DPDPA Compliance</a>
    <a href="https://pixel.hjlabs.in">Image to C++</a>
    <a href="https://calc.hjlabs.in">Developer Calculators</a>
    <a href="https://time.hjlabs.in" aria-current="page" style="color:var(--accent)">Time &amp; Cron Tools</a>
    <a href="https://seo.hjlabs.in">SEO Tools</a>
    <a href="https://schema.hjlabs.in">Schema Generator</a>
    <a href="https://devtools.hjlabs.in">Config Generators</a>
    <a href="https://aitools.hjlabs.in">AI Web Tools</a>
    <a href="https://hjlabs.in/AIML/" target="_blank" rel="noopener" title="AI/ML consulting services">AI/ML Services</a>
    <a href="https://github.com/hemangjoshi37a" target="_blank" rel="noopener" title="GitHub"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle;margin-right:4px"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>GitHub</a>
  </div>
  <p class="seo-copy">&copy; ${new Date().getFullYear()} hjLabs.in &mdash; Free developer time tools. Built for engineers, sysadmins &amp; makers.</p>
</footer>`;
}

/** Tiny copy-to-clipboard helper script shared by tool pages. */
export function getCopyScript() {
  return `<script>
function ttCopy(btn,text){try{navigator.clipboard.writeText(text);var o=btn.textContent;btn.textContent='Copied!';setTimeout(function(){btn.textContent=o;},1200);}catch(e){}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-copy]');if(b){ttCopy(b,b.getAttribute('data-copy')||(b.previousElementSibling&&b.previousElementSibling.textContent)||'');}});
</script>`;
}
