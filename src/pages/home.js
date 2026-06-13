/**
 * Homepage hub — links all 3 time tools. Cyan/blue glassmorphism.
 */
import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter } from './shared.js';

export function getHomePage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(
  'TimeTools — Epoch Converter, Cron Generator & Timezone Converter [Free, No Signup]',
  'Free developer time tools: Unix epoch timestamp converter, visual cron expression generator with plain-English explainer, and a multi-zone timezone converter. 100% in-browser, no signup.',
  '/'
)}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebSite","name":"TimeTools","alternateName":["time.hjlabs.in","TimeTools by hjLabs"],"url":"https://time.hjlabs.in/","description":"Free in-browser developer time tools: Unix epoch timestamp converter, cron expression generator, and timezone converter.","publisher":{"@type":"Organization","name":"hjLabs.in","url":"https://hjlabs.in"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Organization","name":"hjLabs.in","url":"https://hjlabs.in","logo":"https://og.hjlabs.in/api/favicon-preview?type=gradient&letter=h&color1=%2306b6d4&color2=%233b82f6&size=512","sameAs":["https://github.com/hemangjoshi37a","https://www.linkedin.com/in/hemang-joshi-046746aa","https://www.youtube.com/@HemangJoshi","https://twitter.com/hemangjoshi37a"]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"ItemList","itemListElement":[{"@type":"ListItem","position":1,"name":"Epoch / Unix Timestamp Converter","url":"https://time.hjlabs.in/epoch-converter"},{"@type":"ListItem","position":2,"name":"Cron Expression Generator","url":"https://time.hjlabs.in/cron-expression-generator"},{"@type":"ListItem","position":3,"name":"Timezone Converter","url":"https://time.hjlabs.in/timezone-converter"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://time.hjlabs.in/"}]}
</script>
${getSharedStyles()}
</head>
<body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>
${getSharedNav('/')}

<section class="hero">
  <div class="hero-badge"><span class="dot"></span> 100% in-browser &mdash; your data never leaves your device</div>
  <h1><span class="grad">TimeTools</span> &mdash; Epoch, Cron &amp;<br>Timezone Tools for Developers</h1>
  <p class="subtitle">A fast, free, ad-light hub of <strong>time and scheduling tools</strong>: a precise <strong>Unix epoch timestamp converter</strong>, a visual <strong>cron expression generator</strong> that explains your schedule in plain English, and a clean <strong>timezone converter</strong>. No signup, no upload &mdash; everything runs locally in your browser.</p>
  <div class="hero-stats">
    <div class="hero-stat">&#9889; <strong>Instant</strong> results</div>
    <div class="hero-stat">&#128274; <strong>100% client-side</strong></div>
    <div class="hero-stat">&#127758; <strong>All timezones</strong></div>
    <div class="hero-stat">&#128176; <strong>Free</strong> forever</div>
  </div>
  <div class="hero-cta">
    <a href="/epoch-converter" class="btn btn-primary btn-lg">Open Epoch Converter &rarr;</a>
    <a href="/cron-expression-generator" class="btn btn-ghost btn-lg">Cron Generator</a>
  </div>
</section>

<section class="section">
  <div class="section-title">
    <h2>The <span class="grad">Toolkit</span></h2>
    <p>Three focused tools that every backend developer, sysadmin and DevOps engineer reaches for. Each is a single-purpose page, built for speed.</p>
  </div>
  <div class="tools-grid">
    <a href="/epoch-converter" class="tool-link-card glass">
      <span class="ic">&#9201;</span>
      <h3>Epoch &amp; Unix Timestamp Converter</h3>
      <p>Convert a Unix epoch timestamp to a human-readable date, or any date to epoch &mdash; in seconds or milliseconds, in UTC or any timezone. Includes a live current-epoch clock.</p>
    </a>
    <a href="/cron-expression-generator" class="tool-link-card glass">
      <span class="ic">&#128197;</span>
      <h3>Cron Expression Generator</h3>
      <p>Build a cron expression with dropdowns, read it back in plain English, and preview the next 5 run times. Paste an existing crontab line to decode it instantly.</p>
    </a>
    <a href="/timezone-converter" class="tool-link-card glass">
      <span class="ic">&#127758;</span>
      <h3>Timezone Converter</h3>
      <p>Pick a date and time in one timezone and see it instantly across multiple cities and UTC. Perfect for scheduling meetings and converting log timestamps.</p>
    </a>
  </div>
</section>

<section class="section">
  <div class="glass" style="padding:30px 28px;border-radius:var(--r-lg);max-width:880px;margin:0 auto">
    <h2 style="font-size:1.5rem;font-weight:900;margin-bottom:14px">Why developers use <span class="grad" style="background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent">time.hjlabs.in</span></h2>
    <p style="color:var(--text-dim);font-size:15px;line-height:1.8;margin-bottom:12px">Working with time is one of the most error-prone parts of software engineering. Unix timestamps look like opaque integers, cron syntax is famously cryptic, and timezone math (especially around daylight saving) trips up even senior engineers. <strong style="color:var(--text)">TimeTools</strong> exists to make these everyday conversions instant and trustworthy.</p>
    <p style="color:var(--text-dim);font-size:15px;line-height:1.8;margin-bottom:12px">Every tool here runs entirely in your browser using the native JavaScript <code>Date</code> and <code>Intl</code> APIs &mdash; the same battle-tested timezone database your operating system uses. Nothing is sent to a server, so you can safely paste production log timestamps, internal cron schedules, or customer datetimes without privacy concerns. There is no signup wall, no daily limit, and no watermark.</p>
    <p style="color:var(--text-dim);font-size:15px;line-height:1.8;margin:0">Bookmark the <a href="/epoch-converter">epoch converter</a> for quick timestamp lookups, the <a href="/cron-expression-generator">cron generator</a> when you are wiring up a scheduled job, and the <a href="/timezone-converter">timezone converter</a> for cross-team scheduling. All three are linked from the navigation bar above so you are always one click away.</p>
  </div>
</section>

${getSharedFooter()}
<script>document.addEventListener('click',function(e){var f=e.target.closest('.faq-item');if(f)f.classList.toggle('open');});</script>
</body></html>`;
}
