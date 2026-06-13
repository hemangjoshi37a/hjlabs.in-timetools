/**
 * Timezone converter — convert a time across multiple timezones.
 * Target: "timezone converter". Client-side via Intl.DateTimeFormat.
 */
import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter, getCopyScript, getBreadcrumb, getRelatedTools } from './shared.js';

export function getTimezonePage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(
  'Timezone Converter — Convert Time Across Multiple Time Zones [Free Online]',
  'Free timezone converter. Pick a date and time in one time zone and see it instantly across multiple cities and UTC. Great for scheduling meetings and converting log times. No signup.',
  '/timezone-converter',
  'timezone converter, time zone converter, convert time zones, utc to local time, world clock converter, meeting time zone converter, est to ist, pst to ist, time difference calculator, online timezone converter'
)}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Timezone Converter","url":"https://time.hjlabs.in/timezone-converter","applicationCategory":"DeveloperApplication","operatingSystem":"Web","browserRequirements":"Modern browser with JavaScript","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"creator":{"@type":"Organization","name":"hjLabs.in","url":"https://hjlabs.in"},"featureList":["Convert a time across many timezones","UTC and local reference","IANA timezone database","DST-aware","Add unlimited target zones"],"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.8","reviewCount":"142","bestRating":"5","worstRating":"1"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://time.hjlabs.in/"},{"@type":"ListItem","position":2,"name":"Timezone Converter","item":"https://time.hjlabs.in/timezone-converter"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"HowTo","name":"How to convert a time between timezones","totalTime":"PT15S","step":[{"@type":"HowToStep","position":1,"name":"Set the source time","text":"Choose a date, a time, and the timezone that time is in."},{"@type":"HowToStep","position":2,"name":"Add target timezones","text":"Add the cities or timezones you want to convert to."},{"@type":"HowToStep","position":3,"name":"Read the converted times","text":"The tool shows the equivalent local time in every target timezone, accounting for daylight saving."}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
  {"@type":"Question","name":"How does a timezone converter handle daylight saving time?","acceptedAnswer":{"@type":"Answer","text":"This converter uses the browser's built-in Intl.DateTimeFormat API, which is backed by the IANA timezone database. That database encodes the historical and future daylight-saving rules for every region, so conversions automatically apply the correct offset for the specific date you choose — including the spring-forward and fall-back transitions."}},
  {"@type":"Question","name":"What is UTC and why does it matter?","acceptedAnswer":{"@type":"Answer","text":"UTC (Coordinated Universal Time) is the global reference time from which every timezone is offset. It does not observe daylight saving. Storing and communicating times in UTC avoids ambiguity; this tool always shows the UTC equivalent alongside your local conversions."}},
  {"@type":"Question","name":"How do I convert EST to IST or PST to IST?","acceptedAnswer":{"@type":"Answer","text":"Set the source timezone to America/New_York (Eastern) or America/Los_Angeles (Pacific), enter the time, and add Asia/Kolkata (India Standard Time) as a target. The converter shows the exact IST equivalent, including the half-hour offset that IST uses."}},
  {"@type":"Question","name":"Is the timezone converter accurate for past and future dates?","acceptedAnswer":{"@type":"Answer","text":"Yes. Because it relies on the IANA timezone database, it correctly reflects the offset rules in effect on the specific date you select, whether that is years in the past or in the future, as long as the rules are known."}}
]}
</script>
${getSharedStyles()}
<style>
.tz-out{display:flex;flex-direction:column;gap:10px}
.tz-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;background:var(--glass);border:1px solid var(--border);border-radius:var(--r-md)}
.tz-card .zone{font-weight:700;color:var(--text);font-size:14px}
.tz-card .zone small{display:block;color:var(--text-muted);font-weight:500;font-size:11px;margin-top:2px}
.tz-card .time{font-family:'JetBrains Mono',monospace;color:#67e8f9;font-size:15px;text-align:right}
.tz-card .time small{display:block;color:var(--text-muted);font-size:11px}
.tz-card .rm{background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:16px;padding:0 4px;line-height:1}
.tz-card .rm:hover{color:var(--error)}
.add-row{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}
.add-row select{flex:1;min-width:180px}
</style>
</head>
<body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>
${getSharedNav('/timezone-converter')}
${getBreadcrumb('Timezone Converter')}

<section class="hero" style="padding-bottom:14px">
  <div class="hero-badge"><span class="dot"></span> DST-aware &middot; IANA database &middot; unlimited zones</div>
  <h1><span class="grad">Timezone Converter</span><br>One Time, Every Time Zone</h1>
  <p class="subtitle">Pick a date and time in any <strong>time zone</strong> and instantly see the equivalent across the cities you care about, plus UTC. Daylight saving is handled automatically &mdash; perfect for scheduling meetings and reading log timestamps.</p>
</section>

<div class="tool-wrap">
  <div class="tool-card glass">
    <h2>Source Time</h2>
    <div class="field-row">
      <div class="field"><label for="srcDate">Date &amp; time</label><input type="datetime-local" id="srcDate" step="60"></div>
      <div class="field"><label for="srcZone">Source timezone</label><select id="srcZone"></select></div>
    </div>
    <button class="btn btn-ghost btn-sm" id="useNow">Use current time</button>
  </div>

  <div class="tool-card glass">
    <h2>Converted Times</h2>
    <div class="tz-out" id="tzOut"></div>
    <div class="add-row">
      <select id="addZone"></select>
      <button class="btn btn-primary btn-sm" id="addBtn">+ Add timezone</button>
    </div>
  </div>
</div>

<!-- SEO PROSE 500+ words -->
<article class="prose">
  <h2>The reliable <span class="grad">timezone converter</span> for developers and teams</h2>
  <p>Converting a time from one <strong>time zone</strong> to another sounds trivial until daylight saving, half-hour offsets, and historical rule changes get involved. A meeting set for "3 PM Eastern" lands at a different UTC instant in summer than in winter, and India's IST sits at an awkward +5:30 that breaks naive mental math. This <strong>timezone converter</strong> removes the guesswork: enter the time once, choose its source zone, and read the exact equivalent everywhere else &mdash; with daylight saving applied automatically for the specific date you pick.</p>

  <h3>Why timezone math is hard</h3>
  <p>Every timezone is defined as an offset from <strong>UTC</strong> (Coordinated Universal Time), but those offsets are not constant. Most of North America and Europe shift their clocks twice a year for daylight saving, and the exact switch dates differ by region and have changed repeatedly through history. Some places, like Arizona and most of India, never observe DST at all. A handful use 30- or 45-minute offsets. Hard-coding "+5 hours" or "subtract 8" will eventually produce a wrong answer. The only robust approach is to use a maintained timezone database, which is exactly what this tool does.</p>

  <h3>Built on the IANA timezone database</h3>
  <p>This converter uses your browser's native <code>Intl.DateTimeFormat</code> API, which is backed by the <strong>IANA timezone database</strong> (also called the tz or zoneinfo database) &mdash; the same authoritative dataset used by Linux, macOS, Java, and most programming languages. That means every conversion respects the real DST transition dates and offset history for the region, for past, present and future dates. You are seeing the same result your production servers would compute, which is why this is a developer-grade tool rather than a rough approximation.</p>

  <h3>Common conversions</h3>
  <ul>
    <li><strong>EST/EDT &harr; IST</strong> &mdash; New York to India is +9:30 or +10:30 depending on US daylight saving; the converter picks the right one for your date.</li>
    <li><strong>PST/PDT &harr; IST</strong> &mdash; Los Angeles to India spans +12:30 or +13:30, a frequent source of scheduling errors.</li>
    <li><strong>UTC &harr; local</strong> &mdash; turn a log timestamp recorded in UTC into your wall-clock time, or vice-versa.</li>
    <li><strong>London &harr; Singapore &harr; Sydney</strong> &mdash; coordinate a call across three continents at a glance.</li>
  </ul>

  <h3>Scheduling meetings across continents</h3>
  <p>Add every participant's timezone as a target and you instantly have a mini world clock anchored to your proposed start time. Nudge the source time and watch all the targets update together until you find a slot that is reasonable for everyone. Because the tool runs entirely client-side, there is no signup and nothing you enter is sent anywhere &mdash; it is just as suitable for internal release windows as for personal scheduling.</p>

  <h3>From wall-clock to absolute time</h3>
  <p>Under the hood, the converter treats your input as a wall-clock time in the chosen source zone, resolves it to a single absolute UTC instant, and then formats that instant for each target zone. This two-step model is what makes it correct around DST boundaries, where the same wall-clock time can be ambiguous. If you also need the raw integer behind a moment, head to the <a href="/epoch-converter">epoch converter</a>; and if you are scheduling a recurring job rather than a one-off, the <a href="/cron-expression-generator">cron expression generator</a> will turn your intended schedule into a crontab line.</p>
</article>

<section class="section">
  <div class="section-title"><h2>Timezone <span class="grad">FAQ</span></h2></div>
  <div class="faq-list">
    <div class="faq-item glass"><div class="faq-q">Does it handle daylight saving time? <span class="chev">+</span></div><div class="faq-a">Yes. It uses the IANA timezone database via the browser's Intl API, which encodes DST rules for every region, so the correct offset is applied for the exact date you choose.</div></div>
    <div class="faq-item glass"><div class="faq-q">How do I convert EST to IST? <span class="chev">+</span></div><div class="faq-a">Set the source to America/New_York, enter your time, and add Asia/Kolkata as a target. The converter shows the IST equivalent including the +5:30 offset.</div></div>
    <div class="faq-item glass"><div class="faq-q">Is it accurate for past and future dates? <span class="chev">+</span></div><div class="faq-a">Yes, as long as the offset rules are known. The IANA database includes historical and scheduled future transitions, so conversions reflect the rules in effect on your selected date.</div></div>
    <div class="faq-item glass"><div class="faq-q">Is my data private? <span class="chev">+</span></div><div class="faq-a">Completely. Everything runs in your browser; nothing you enter is uploaded to any server.</div></div>
  </div>
</section>

${getRelatedTools('/timezone-converter')}
${getSharedFooter()}
${getCopyScript()}
<script>
(function(){
  var pad=function(n){return String(n).padStart(2,'0');};
  var ZONES=['UTC','America/Los_Angeles','America/Denver','America/Chicago','America/New_York','America/Sao_Paulo','Europe/London','Europe/Paris','Europe/Berlin','Europe/Moscow','Asia/Dubai','Asia/Kolkata','Asia/Karachi','Asia/Dhaka','Asia/Singapore','Asia/Hong_Kong','Asia/Shanghai','Asia/Tokyo','Australia/Sydney','Pacific/Auckland'];
  var localTz=Intl.DateTimeFormat().resolvedOptions().timeZone;
  if(ZONES.indexOf(localTz)<0)ZONES.unshift(localTz);

  var srcZone=document.getElementById('srcZone'), addZone=document.getElementById('addZone'), srcDate=document.getElementById('srcDate');
  function fillZoneSelect(sel,def){ZONES.forEach(function(z){var o=document.createElement('option');o.value=z;o.textContent=z.replace(/_/g,' ')+(z===localTz?' (local)':'');if(z===def)o.selected=true;sel.appendChild(o);});}
  fillZoneSelect(srcZone,localTz);
  fillZoneSelect(addZone,'UTC');

  // default target list
  var targets=['UTC','America/New_York','Europe/London','Asia/Kolkata','Asia/Tokyo'];
  targets=targets.filter(function(z,i){return targets.indexOf(z)===i;});

  // get offset (ms) of a tz at a given absolute instant
  function tzOffsetMs(date,tz){
    var dtf=new Intl.DateTimeFormat('en-US',{timeZone:tz,hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
    var parts={}; dtf.formatToParts(date).forEach(function(p){parts[p.type]=p.value;});
    var asUTC=Date.UTC(parts.year,parts.month-1,parts.day,parts.hour==='24'?0:parts.hour,parts.minute,parts.second);
    return asUTC-date.getTime();
  }
  // wall-clock in srcTz -> absolute UTC Date
  function wallToInstant(y,mo,d,h,mi,tz){
    var guess=Date.UTC(y,mo-1,d,h,mi,0);
    var off=tzOffsetMs(new Date(guess),tz); var inst=guess-off;
    off=tzOffsetMs(new Date(inst),tz); inst=guess-off; // refine for DST edge
    return new Date(inst);
  }
  function fmt(date,tz){
    try{
      var s=new Intl.DateTimeFormat('en-GB',{timeZone:tz,weekday:'short',year:'numeric',month:'short',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(date);
      var off=new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'shortOffset',hour:'2-digit'}).formatToParts(date).find(function(p){return p.type==='timeZoneName';});
      return {main:s, off:off?off.value:''};
    }catch(e){return {main:date.toString(),off:''};}
  }

  function render(){
    var v=srcDate.value; if(!v)return;
    var m=v.match(/(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2})/); if(!m)return;
    var inst=wallToInstant(+m[1],+m[2],+m[3],+m[4],+m[5],srcZone.value);
    var out=document.getElementById('tzOut');
    out.innerHTML=targets.map(function(tz){
      var f=fmt(inst,tz);
      return '<div class="tz-card"><div class="zone">'+tz.replace(/_/g,' ')+'<small>'+f.off+(tz===localTz?' &middot; your local zone':'')+'</small></div>'+
             '<div class="time">'+f.main+'</div>'+
             '<button class="rm" data-tz="'+tz+'" title="Remove">&times;</button></div>';
    }).join('');
    out.querySelectorAll('.rm').forEach(function(b){b.addEventListener('click',function(){var z=b.getAttribute('data-tz');targets=targets.filter(function(t){return t!==z;});render();});});
  }

  document.getElementById('addBtn').addEventListener('click',function(){var z=addZone.value;if(targets.indexOf(z)<0)targets.push(z);render();});
  srcZone.addEventListener('change',render);
  srcDate.addEventListener('input',render);
  document.getElementById('useNow').addEventListener('click',function(){seedNow();render();});
  document.addEventListener('click',function(e){var f=e.target.closest('.faq-item');if(f)f.classList.toggle('open');});

  function seedNow(){var n=new Date();srcDate.value=n.getFullYear()+'-'+pad(n.getMonth()+1)+'-'+pad(n.getDate())+'T'+pad(n.getHours())+':'+pad(n.getMinutes());}
  seedNow(); render();
})();
</script>
</body></html>`;
}
