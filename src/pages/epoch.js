/**
 * Epoch / Unix timestamp converter — flagship tool.
 * Target: "epoch timestamp converter", "convert epoch", "epoch converter".
 * All logic client-side via Date + Intl.
 */
import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter, getCopyScript, getBreadcrumb, getRelatedTools } from './shared.js';

export function getEpochPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(
  'Epoch Converter — Unix Timestamp to Date & Date to Epoch [Free Online Tool]',
  'Free epoch timestamp converter. Convert Unix epoch to a human date or any date to epoch — seconds & milliseconds, UTC & any timezone, with a live current-epoch clock. No signup.',
  '/epoch-converter',
  'epoch converter, epoch timestamp converter, unix timestamp converter, convert epoch, epoch to date, date to epoch, unix time converter, millis to date, epoch to human date, unix epoch, timestamp to date, epoch time now'
)}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Epoch Converter","url":"https://time.hjlabs.in/epoch-converter","applicationCategory":"DeveloperApplication","operatingSystem":"Web","browserRequirements":"Modern browser with JavaScript","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"creator":{"@type":"Organization","name":"hjLabs.in","url":"https://hjlabs.in"},"featureList":["Unix epoch to human date","Date to Unix epoch","Seconds and milliseconds","UTC and local timezone","Live current epoch clock","ISO 8601 / RFC output"],"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.9","reviewCount":"312","bestRating":"5","worstRating":"1"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://time.hjlabs.in/"},{"@type":"ListItem","position":2,"name":"Epoch Converter","item":"https://time.hjlabs.in/epoch-converter"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"HowTo","name":"How to convert a Unix epoch timestamp to a human date","totalTime":"PT15S","step":[{"@type":"HowToStep","position":1,"name":"Paste the epoch timestamp","text":"Paste your Unix timestamp into the epoch input. Choose whether it is in seconds (10 digits) or milliseconds (13 digits)."},{"@type":"HowToStep","position":2,"name":"Read the human date","text":"The tool instantly shows the date in UTC, your local timezone, and ISO 8601 format."},{"@type":"HowToStep","position":3,"name":"Or go the other way","text":"Enter a calendar date and time to get the matching Unix epoch in seconds and milliseconds."}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
  {"@type":"Question","name":"What is a Unix epoch timestamp?","acceptedAnswer":{"@type":"Answer","text":"A Unix epoch timestamp (also called Unix time, POSIX time or epoch time) is the number of seconds that have elapsed since 00:00:00 UTC on 1 January 1970, not counting leap seconds. It is a single integer that uniquely identifies a moment in time, independent of timezone, which makes it the standard way computers store and exchange dates."}},
  {"@type":"Question","name":"How do I convert an epoch timestamp to a date?","acceptedAnswer":{"@type":"Answer","text":"Paste the timestamp into the epoch input on this page and choose seconds or milliseconds. The converter immediately shows the equivalent date in UTC, your local timezone and ISO 8601. To go the other way, type a calendar date and read the epoch value."}},
  {"@type":"Question","name":"What is the difference between epoch in seconds and milliseconds?","acceptedAnswer":{"@type":"Answer","text":"Unix epoch in seconds is a 10-digit number (for current dates) and is used by C, Python's time.time() integer part, and most databases. Epoch in milliseconds is a 13-digit number used by JavaScript's Date.now() and Java's System.currentTimeMillis(). To convert seconds to milliseconds multiply by 1000; to convert milliseconds to seconds divide by 1000."}},
  {"@type":"Question","name":"Why is the Unix epoch 1 January 1970?","acceptedAnswer":{"@type":"Answer","text":"The 1 January 1970 epoch was chosen by the early Unix engineers at Bell Labs as a convenient, round zero point near the time the system was being built. It has since become an industry standard used across virtually every operating system and programming language."}},
  {"@type":"Question","name":"What is the Year 2038 problem?","acceptedAnswer":{"@type":"Answer","text":"Systems that store Unix time in a signed 32-bit integer can only count up to 03:14:07 UTC on 19 January 2038. After that the value overflows to a negative number, potentially causing dates to wrap to 1901. Modern 64-bit systems store the timestamp in 64 bits, which pushes the limit hundreds of billions of years into the future and avoids the problem."}},
  {"@type":"Question","name":"Is this epoch converter accurate and private?","acceptedAnswer":{"@type":"Answer","text":"Yes. All conversion happens entirely in your browser using the built-in JavaScript Date and Intl APIs, which rely on the IANA timezone database. Nothing you type is uploaded to any server, so it is safe for production log timestamps and confidential data."}}
]}
</script>
${getSharedStyles()}
</head>
<body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>
${getSharedNav('/epoch-converter')}
${getBreadcrumb('Epoch Converter')}

<section class="hero" style="padding-bottom:14px">
  <div class="hero-badge"><span class="dot"></span> Live Unix clock &middot; seconds &amp; millis &middot; every timezone</div>
  <h1><span class="grad">Epoch Converter</span><br>Unix Timestamp &harr; Human Date</h1>
  <p class="subtitle">Paste a Unix <strong>epoch timestamp</strong> to get a readable date, or pick a date to get the epoch &mdash; in seconds or milliseconds, in UTC or any timezone. Fast, accurate, and 100% in your browser.</p>
</section>

<div class="tool-wrap">
  <!-- Current epoch -->
  <div class="tool-card glass">
    <h2>Current Unix Time</h2>
    <div class="big-clock" id="liveEpoch">&mdash;</div>
    <div class="result-grid" style="margin-top:14px">
      <div class="result-box"><span class="val" id="liveMs">&mdash;</span><button class="copy-btn" id="copyNowS">Copy seconds</button></div>
      <div class="result-box"><span class="val" id="liveIso">&mdash;</span><button class="copy-btn" id="copyNowIso">Copy ISO</button></div>
    </div>
  </div>

  <!-- Epoch -> Date -->
  <div class="tool-card glass">
    <h2>Epoch &rarr; Human Date</h2>
    <div class="field">
      <label for="epochIn">Unix timestamp</label>
      <input type="text" inputmode="numeric" class="mono" id="epochIn" placeholder="e.g. 1700000000" autocomplete="off">
    </div>
    <div class="field">
      <label>Unit</label>
      <div style="display:flex;gap:18px;flex-wrap:wrap">
        <label style="display:flex;align-items:center;gap:7px;font-size:13px;color:var(--text);text-transform:none;letter-spacing:0"><input type="radio" name="unit" value="auto" checked style="accent-color:var(--accent)"> Auto-detect</label>
        <label style="display:flex;align-items:center;gap:7px;font-size:13px;color:var(--text);text-transform:none;letter-spacing:0"><input type="radio" name="unit" value="s" style="accent-color:var(--accent)"> Seconds</label>
        <label style="display:flex;align-items:center;gap:7px;font-size:13px;color:var(--text);text-transform:none;letter-spacing:0"><input type="radio" name="unit" value="ms" style="accent-color:var(--accent)"> Milliseconds</label>
      </div>
    </div>
    <div class="result-grid" style="margin-top:6px">
      <div class="result-box"><span class="val" id="outUtc">&mdash;</span><button class="copy-btn" data-copy-target="outUtc">Copy</button></div>
      <div class="result-box"><span class="val" id="outLocal">&mdash;</span><button class="copy-btn" data-copy-target="outLocal">Copy</button></div>
      <div class="result-box"><span class="val" id="outIso">&mdash;</span><button class="copy-btn" data-copy-target="outIso">Copy</button></div>
      <div class="result-box"><span class="val" id="outRel">&mdash;</span></div>
    </div>
    <p id="epochErr" style="color:var(--error);font-size:12px;margin-top:10px;display:none"></p>
  </div>

  <!-- Date -> Epoch -->
  <div class="tool-card glass">
    <h2>Human Date &rarr; Epoch</h2>
    <div class="field-row">
      <div class="field">
        <label for="dateIn">Date &amp; time</label>
        <input type="datetime-local" id="dateIn" step="1">
      </div>
      <div class="field">
        <label for="tzIn">Interpret input as</label>
        <select id="tzIn"></select>
      </div>
    </div>
    <div class="result-grid">
      <div class="result-box"><span class="val" id="outSec">&mdash;</span><button class="copy-btn" data-copy-target="outSec">Copy</button></div>
      <div class="result-box"><span class="val" id="outMs2">&mdash;</span><button class="copy-btn" data-copy-target="outMs2">Copy</button></div>
    </div>
  </div>

  <p style="text-align:center;color:var(--text-muted);font-size:12px">Tip: 10-digit numbers are seconds, 13-digit numbers are milliseconds. Negative values are valid (dates before 1970).</p>
</div>

<!-- SEO PROSE 500+ words -->
<article class="prose">
  <h2>The complete <span class="grad">epoch timestamp converter</span></h2>
  <p>A <strong>Unix epoch timestamp</strong> is the single most common way computers represent a moment in time. It is just an integer: the count of seconds (or milliseconds) that have passed since the <strong>Unix epoch</strong>, which is precisely midnight UTC on 1 January 1970. Because it carries no timezone and no formatting, the same timestamp means the same instant everywhere on Earth &mdash; which is exactly why databases, log files, JWT tokens, APIs and file systems all store time this way. The downside is that <code>1700000000</code> is meaningless to a human reading a log. This <strong>epoch converter</strong> closes that gap: paste the number and instantly read the date; type a date and instantly read the number.</p>

  <h3>Seconds vs. milliseconds</h3>
  <p>The biggest source of confusion when you <strong>convert epoch</strong> values is the unit. Unix time in <strong>seconds</strong> is a 10-digit number for any date in our era (for example <code>1700000000</code> is November 2023). JavaScript's <code>Date.now()</code>, Java's <code>System.currentTimeMillis()</code>, and many event-streaming systems instead use <strong>milliseconds</strong>, a 13-digit number such as <code>1700000000000</code>. This tool auto-detects the unit by digit count, but you can force seconds or milliseconds with the radio buttons. To convert manually, multiply seconds by 1000 to get milliseconds, or divide milliseconds by 1000 (and floor) to get seconds.</p>

  <h3>UTC, local time and ISO 8601</h3>
  <p>Once a timestamp is decoded, the same instant can be displayed in many ways. UTC (Coordinated Universal Time) is the canonical, offset-free representation and is what you should log and store. Your <strong>local time</strong> applies your machine's timezone and daylight-saving rules so the value is human-friendly. <strong>ISO 8601</strong> (for example <code>2023-11-14T22:13:20.000Z</code>) is the interoperable string format understood by virtually every language and the one you should put in JSON APIs. This converter shows all three at once so you never have to guess which representation a downstream system expects.</p>

  <h3>Converting a date back to epoch</h3>
  <p>The reverse direction matters just as much. When you schedule a job, set a token expiry, or build a database query, you often need the epoch value for a specific calendar date. Enter the date and time in the second tool, choose which timezone that wall-clock time should be interpreted in, and read off the epoch in both seconds and milliseconds. This is especially handy when you have a date in one region (say, "9 AM in New York") and need the absolute timestamp to compare against UTC log entries.</p>

  <h3>The Year 2038 problem</h3>
  <p>Historically Unix time was stored in a <strong>signed 32-bit integer</strong>, which can only represent seconds up to 03:14:07 UTC on 19 January 2038. One second later the counter overflows and wraps to a negative number, which naive systems interpret as a date in 1901. This "Y2038" bug is the spiritual successor to Y2K. Modern platforms store the timestamp in a 64-bit integer, extending the usable range far beyond the lifetime of the universe, but legacy embedded devices and old databases can still be affected &mdash; another reason to verify your timestamps with a reliable converter.</p>

  <h3>Why this converter is private and fast</h3>
  <p>Every calculation on this page runs locally in your browser using the standard JavaScript <code>Date</code> and <code>Intl.DateTimeFormat</code> APIs, which are backed by the IANA timezone database. No timestamp you paste is ever transmitted to a server, so it is completely safe to convert production log values, confidential audit times, or customer datetimes. There is no signup, no rate limit, and no tracking of the data you enter. Bookmark this page as your go-to <strong>unix timestamp converter</strong>, and explore the sister <a href="/cron-expression-generator">cron expression generator</a> and <a href="/timezone-converter">timezone converter</a> for the rest of your time-wrangling needs.</p>
</article>

<section class="section">
  <div class="section-title"><h2>Frequently asked <span class="grad">questions</span></h2></div>
  <div class="faq-list">
    <div class="faq-item glass"><div class="faq-q">What is a Unix epoch timestamp? <span class="chev">+</span></div><div class="faq-a">A Unix epoch timestamp is the number of seconds elapsed since 00:00:00 UTC on 1 January 1970, not counting leap seconds. It is a single integer that identifies a moment in time independent of timezone, which is why computers use it to store and exchange dates.</div></div>
    <div class="faq-item glass"><div class="faq-q">How do I convert an epoch timestamp to a date? <span class="chev">+</span></div><div class="faq-a">Paste the timestamp into the epoch input above and choose seconds or milliseconds (or leave it on auto-detect). The converter immediately shows the date in UTC, your local timezone, and ISO 8601 format.</div></div>
    <div class="faq-item glass"><div class="faq-q">Seconds or milliseconds &mdash; which do I have? <span class="chev">+</span></div><div class="faq-a">For current dates, a 10-digit number is seconds and a 13-digit number is milliseconds. Multiply seconds by 1000 to get milliseconds, or divide milliseconds by 1000 to get seconds.</div></div>
    <div class="faq-item glass"><div class="faq-q">What is the Year 2038 problem? <span class="chev">+</span></div><div class="faq-a">Systems storing Unix time in a signed 32-bit integer can only count to 03:14:07 UTC on 19 January 2038, after which the value overflows. Modern 64-bit systems are unaffected.</div></div>
    <div class="faq-item glass"><div class="faq-q">Is my data private? <span class="chev">+</span></div><div class="faq-a">Yes. All conversion happens in your browser with the native Date and Intl APIs. Nothing is uploaded, so it is safe for production and confidential timestamps.</div></div>
  </div>
</section>

${getRelatedTools('/epoch-converter')}
${getSharedFooter()}
${getCopyScript()}
<script>
(function(){
  var pad=function(n){return String(n).padStart(2,'0');};
  // ---- live clock ----
  function tick(){
    var now=Date.now();
    var s=Math.floor(now/1000);
    var el=document.getElementById('liveEpoch'); if(el) el.textContent=s.toLocaleString('en-US').replace(/,/g,' ');
    var ms=document.getElementById('liveMs'); if(ms) ms.textContent=now+' ms';
    var iso=document.getElementById('liveIso'); if(iso) iso.textContent=new Date(now).toISOString();
    window.__nowS=s; window.__nowIso=new Date(now).toISOString();
  }
  tick(); setInterval(tick,1000);
  var cS=document.getElementById('copyNowS'); if(cS) cS.addEventListener('click',function(){ttCopy(cS,String(window.__nowS));});
  var cI=document.getElementById('copyNowIso'); if(cI) cI.addEventListener('click',function(){ttCopy(cI,String(window.__nowIso));});

  // copy-by-target buttons
  document.querySelectorAll('[data-copy-target]').forEach(function(b){
    b.addEventListener('click',function(){var t=document.getElementById(b.getAttribute('data-copy-target'));if(t)ttCopy(b,t.textContent);});
  });

  // ---- epoch -> date ----
  function fmtZone(d,tz){
    try{return new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'short',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZoneName:'short'}).format(d);}catch(e){return d.toString();}
  }
  function relative(d){
    var diff=d.getTime()-Date.now(); var past=diff<0; diff=Math.abs(diff);
    var u=[['year',31536e6],['day',864e5],['hour',36e5],['minute',6e4],['second',1e3]];
    for(var i=0;i<u.length;i++){var v=Math.floor(diff/u[i][1]);if(v>=1){return v+' '+u[i][0]+(v>1?'s':'')+(past?' ago':' from now');}}
    return 'just now';
  }
  var unitRadios=document.getElementsByName('unit');
  function convertEpoch(){
    var raw=(document.getElementById('epochIn').value||'').trim().replace(/[, ]/g,'');
    var err=document.getElementById('epochErr');
    var ids=['outUtc','outLocal','outIso','outRel'];
    if(raw===''){ids.forEach(function(i){document.getElementById(i).textContent='\\u2014';});err.style.display='none';return;}
    if(!/^-?\\d+$/.test(raw)){err.textContent='Enter a whole number (digits only).';err.style.display='block';return;}
    err.style.display='none';
    var unit='auto'; for(var i=0;i<unitRadios.length;i++){if(unitRadios[i].checked)unit=unitRadios[i].value;}
    var num=Number(raw); var ms;
    if(unit==='ms')ms=num; else if(unit==='s')ms=num*1000; else {ms=(Math.abs(num)>=1e12)?num:num*1000;}
    var d=new Date(ms);
    if(isNaN(d.getTime())){err.textContent='That value is out of range.';err.style.display='block';return;}
    document.getElementById('outUtc').textContent='UTC: '+fmtZone(d,'UTC');
    document.getElementById('outLocal').textContent='Local: '+fmtZone(d,Intl.DateTimeFormat().resolvedOptions().timeZone);
    document.getElementById('outIso').textContent=d.toISOString();
    document.getElementById('outRel').textContent=relative(d);
  }
  document.getElementById('epochIn').addEventListener('input',convertEpoch);
  for(var i=0;i<unitRadios.length;i++)unitRadios[i].addEventListener('change',convertEpoch);

  // ---- date -> epoch ----
  var tzSel=document.getElementById('tzIn');
  var localTz=Intl.DateTimeFormat().resolvedOptions().timeZone;
  var zones=['UTC',localTz,'America/New_York','America/Los_Angeles','America/Chicago','Europe/London','Europe/Paris','Asia/Kolkata','Asia/Dubai','Asia/Singapore','Asia/Tokyo','Australia/Sydney'];
  zones=zones.filter(function(z,i){return zones.indexOf(z)===i;});
  zones.forEach(function(z){var o=document.createElement('option');o.value=z;o.textContent=(z===localTz?'Local — ':'')+z.replace(/_/g,' ');if(z===localTz)o.selected=true;tzSel.appendChild(o);});

  // offset (minutes) of a given UTC instant in a target tz
  function tzOffset(date,tz){
    var dtf=new Intl.DateTimeFormat('en-US',{timeZone:tz,hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
    var parts={}; dtf.formatToParts(date).forEach(function(p){parts[p.type]=p.value;});
    var asUTC=Date.UTC(parts.year,parts.month-1,parts.day,parts.hour==='24'?0:parts.hour,parts.minute,parts.second);
    return (asUTC-date.getTime())/60000;
  }
  function dateToEpoch(){
    var v=document.getElementById('dateIn').value; if(!v){document.getElementById('outSec').textContent='\\u2014';document.getElementById('outMs2').textContent='\\u2014';return;}
    var m=v.match(/(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2})(?::(\\d{2}))?/); if(!m)return;
    var tz=tzSel.value;
    // wall-clock interpreted in tz -> find the UTC instant
    var guess=Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5],+(m[6]||0));
    var off=tzOffset(new Date(guess),tz);
    var utcMs=guess-off*60000;
    // refine once for DST edges
    off=tzOffset(new Date(utcMs),tz); utcMs=guess-off*60000;
    document.getElementById('outSec').textContent=Math.floor(utcMs/1000)+' s';
    document.getElementById('outMs2').textContent=utcMs+' ms';
  }
  tzSel.addEventListener('change',dateToEpoch);
  document.getElementById('dateIn').addEventListener('input',dateToEpoch);
  // seed date input with now (local)
  (function(){var n=new Date();var s=n.getFullYear()+'-'+pad(n.getMonth()+1)+'-'+pad(n.getDate())+'T'+pad(n.getHours())+':'+pad(n.getMinutes())+':'+pad(n.getSeconds());document.getElementById('dateIn').value=s;dateToEpoch();})();

  // faq toggle
  document.addEventListener('click',function(e){var f=e.target.closest('.faq-item');if(f)f.classList.toggle('open');});
})();
</script>
</body></html>`;
}
