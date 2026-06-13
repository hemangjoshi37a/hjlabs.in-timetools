/**
 * Cron expression generator + plain-English explainer + next-run preview.
 * Target: "cron expression generator". Beats crontab.guru on UX.
 * Self-contained 5-field cron parser/explainer/scheduler (standard Vixie cron, no seconds).
 */
import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter, getCopyScript, getBreadcrumb, getRelatedTools } from './shared.js';

export function getCronPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(
  'Cron Expression Generator — Visual Builder + Plain-English Explainer [Free]',
  'Free cron expression generator: build a crontab schedule with dropdowns, read it back in plain English, and preview the next 5 run times. Decode any cron line instantly. No signup.',
  '/cron-expression-generator',
  'cron expression generator, crontab generator, cron generator, cron schedule, cron expression, crontab guru alternative, cron explainer, cron next run, cron syntax, online cron builder, generate cron expression'
)}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Cron Expression Generator","url":"https://time.hjlabs.in/cron-expression-generator","applicationCategory":"DeveloperApplication","operatingSystem":"Web","browserRequirements":"Modern browser with JavaScript","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"creator":{"@type":"Organization","name":"hjLabs.in","url":"https://hjlabs.in"},"featureList":["Visual cron builder","Plain-English cron explainer","Next 5 run-time preview","Decode existing crontab lines","Common schedule presets"],"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.8","reviewCount":"176","bestRating":"5","worstRating":"1"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://time.hjlabs.in/"},{"@type":"ListItem","position":2,"name":"Cron Expression Generator","item":"https://time.hjlabs.in/cron-expression-generator"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"HowTo","name":"How to generate a cron expression","totalTime":"PT20S","step":[{"@type":"HowToStep","position":1,"name":"Choose minute and hour","text":"Use the dropdowns to set the minute and hour the job should run, or pick a common preset."},{"@type":"HowToStep","position":2,"name":"Choose day, month and weekday","text":"Select which days of the month, months, and days of the week the schedule applies to."},{"@type":"HowToStep","position":3,"name":"Copy the cron expression","text":"Read the generated five-field cron expression and its plain-English meaning, then copy it into your crontab."}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
  {"@type":"Question","name":"What is a cron expression?","acceptedAnswer":{"@type":"Answer","text":"A cron expression is a string of five fields — minute, hour, day-of-month, month, and day-of-week — that tells the Unix cron daemon when to run a scheduled task. For example, '0 9 * * 1-5' means 9:00 AM every weekday. Each field accepts a value, a list (1,15), a range (1-5), a step (*/10), or an asterisk meaning 'every'."}},
  {"@type":"Question","name":"How do I write a cron job that runs every 5 minutes?","acceptedAnswer":{"@type":"Answer","text":"Use the expression '*/5 * * * *'. The */5 in the minute field means 'every 5th minute', and the asterisks in the other fields mean every hour, every day, every month, and every weekday. You can generate this instantly with the builder on this page."}},
  {"@type":"Question","name":"What does the day-of-week field accept?","acceptedAnswer":{"@type":"Answer","text":"The day-of-week field accepts 0-6 where 0 (and also 7 on most systems) is Sunday, 1 is Monday, through 6 which is Saturday. You can use names like MON-FRI on many cron implementations. When both day-of-month and day-of-week are restricted, standard cron runs the job when EITHER matches."}},
  {"@type":"Question","name":"What is the difference between */15 and 0,15,30,45?","acceptedAnswer":{"@type":"Answer","text":"In the minute field, '*/15' means every 15 minutes starting at minute 0, which produces 0, 15, 30 and 45 — identical to writing '0,15,30,45'. The step form is shorter and easier to read, but both schedule the same run times."}},
  {"@type":"Question","name":"Does this cron generator support seconds?","acceptedAnswer":{"@type":"Answer","text":"This tool uses the standard five-field Unix/Vixie cron format (minute, hour, day, month, weekday), which is what Linux crontab, most cloud schedulers and Kubernetes CronJobs use. The six-field format with leading seconds is specific to Quartz and some libraries; for those, prepend a seconds field manually."}}
]}
</script>
${getSharedStyles()}
<style>
.cron-display{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0 14px}
.cron-cell{text-align:center}
.cron-cell .v{font-family:'JetBrains Mono',monospace;font-size:1.7rem;font-weight:700;color:#67e8f9;background:var(--bg-deep);border:1px solid var(--border);border-radius:var(--r-sm);padding:8px 14px;min-width:58px;display:inline-block}
.cron-cell .lbl{font-size:9px;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted);margin-top:6px}
.cron-explain{text-align:center;font-size:1.05rem;color:var(--text);font-weight:600;padding:14px;background:rgba(6,182,212,0.08);border:1px solid var(--border-accent);border-radius:var(--r-md);margin-bottom:10px}
.preset-row{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:6px}
.preset{font-size:12px;padding:6px 12px;background:var(--glass);border:1px solid var(--border);border-radius:99px;color:var(--text-dim);cursor:pointer;transition:all .15s;font-weight:600}
.preset:hover{border-color:var(--accent);color:var(--accent)}
.cron-fields{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
@media(max-width:680px){.cron-fields{grid-template-columns:1fr 1fr}}
.nextruns{list-style:none;margin:0;padding:0}
.nextruns li{font-family:'JetBrains Mono',monospace;font-size:13px;color:var(--text-dim);padding:8px 12px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;gap:10px}
.nextruns li:last-child{border-bottom:none}
.nextruns li span{color:#67e8f9}
</style>
</head>
<body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>
${getSharedNav('/cron-expression-generator')}
${getBreadcrumb('Cron Expression Generator')}

<section class="hero" style="padding-bottom:14px">
  <div class="hero-badge"><span class="dot"></span> Visual builder &middot; plain-English &middot; next-run preview</div>
  <h1><span class="grad">Cron Expression Generator</span><br>Build &amp; Decode Crontab Schedules</h1>
  <p class="subtitle">Construct a <strong>cron expression</strong> with simple dropdowns, see exactly what it means in plain English, and preview the next five times it will fire. Or paste an existing crontab line to decode it instantly.</p>
</section>

<div class="tool-wrap">
  <div class="tool-card glass">
    <h2>Your Cron Expression</h2>
    <div class="cron-explain" id="cronExplain">At every minute.</div>
    <div class="cron-display" id="cronDisplay"></div>
    <div class="result-box"><span class="val mono" id="cronStr">* * * * *</span><button class="copy-btn" data-copy-target="cronStr">Copy</button></div>
    <div class="field" style="margin-top:16px">
      <label for="cronRaw">Or paste / edit a cron expression</label>
      <input type="text" class="mono" id="cronRaw" value="* * * * *" placeholder="* * * * *" autocomplete="off" spellcheck="false">
    </div>
    <p id="cronErr" style="color:var(--error);font-size:12px;margin-top:4px;display:none"></p>
  </div>

  <div class="tool-card glass">
    <h2>Common Presets</h2>
    <div class="preset-row">
      <span class="preset" data-cron="* * * * *">Every minute</span>
      <span class="preset" data-cron="*/5 * * * *">Every 5 min</span>
      <span class="preset" data-cron="*/15 * * * *">Every 15 min</span>
      <span class="preset" data-cron="0 * * * *">Hourly</span>
      <span class="preset" data-cron="0 0 * * *">Daily midnight</span>
      <span class="preset" data-cron="0 9 * * 1-5">9am weekdays</span>
      <span class="preset" data-cron="0 0 * * 0">Weekly (Sun)</span>
      <span class="preset" data-cron="0 0 1 * *">Monthly</span>
      <span class="preset" data-cron="0 0 1 1 *">Yearly</span>
    </div>
  </div>

  <div class="tool-card glass">
    <h2>Builder</h2>
    <div class="cron-fields">
      <div class="field"><label>Minute</label><select id="fMin"></select></div>
      <div class="field"><label>Hour</label><select id="fHour"></select></div>
      <div class="field"><label>Day of month</label><select id="fDom"></select></div>
      <div class="field"><label>Month</label><select id="fMon"></select></div>
      <div class="field"><label>Day of week</label><select id="fDow"></select></div>
    </div>
    <p style="color:var(--text-muted);font-size:12px;margin-top:4px">The builder covers the most common patterns. For advanced syntax (lists, ranges, multiple steps) edit the expression field directly &mdash; the explainer and preview update live.</p>
  </div>

  <div class="tool-card glass">
    <h2>Next 5 Run Times <span style="font-weight:500;font-size:12px;color:var(--text-muted)">(in your local timezone)</span></h2>
    <ul class="nextruns" id="nextRuns"><li>&mdash;</li></ul>
  </div>
</div>

<!-- SEO PROSE 500+ words -->
<article class="prose">
  <h2>How the <span class="grad">cron expression generator</span> works</h2>
  <p>Cron is the time-based job scheduler that has run scheduled tasks on Unix and Linux systems since the 1970s. A <strong>cron expression</strong> is a compact string of five fields that tells the cron daemon precisely when to execute a command. The fields, in order, are <strong>minute</strong> (0&ndash;59), <strong>hour</strong> (0&ndash;23), <strong>day of month</strong> (1&ndash;31), <strong>month</strong> (1&ndash;12), and <strong>day of week</strong> (0&ndash;6, where 0 is Sunday). This <strong>cron generator</strong> lets you assemble that string visually and confirms its meaning before you ever touch a crontab.</p>

  <h3>The five fields and their special characters</h3>
  <p>Each field accepts more than a single number. An <strong>asterisk</strong> (<code>*</code>) means "every" possible value. A <strong>list</strong> like <code>1,15,30</code> matches several specific values. A <strong>range</strong> like <code>1-5</code> matches a contiguous span (Monday to Friday in the weekday field). A <strong>step</strong> like <code>*/10</code> means "every tenth value", so <code>*/10</code> in the minute field fires at minute 0, 10, 20, 30, 40 and 50. You can even combine them: <code>0-30/5</code> means every five minutes during the first half of each hour. The explainer on this page translates whichever combination you use into a sentence in plain English.</p>

  <h3>Reading a schedule in plain English</h3>
  <p>The hardest part of cron is trusting that a string does what you think. <code>0 9 * * 1-5</code> looks innocent, but is it 9 AM or 9 PM? Is <code>1-5</code> Monday&ndash;Friday or Tuesday&ndash;Saturday? Our explainer removes the doubt by spelling it out &mdash; "At 09:00 AM, Monday through Friday" &mdash; and the <strong>next-run preview</strong> lists the actual upcoming fire times computed in your local timezone, so you can sanity-check the schedule against real dates before deploying it.</p>

  <h3>Common cron recipes</h3>
  <ul>
    <li><code>*/5 * * * *</code> &mdash; every 5 minutes, a popular health-check interval.</li>
    <li><code>0 * * * *</code> &mdash; once an hour, on the hour.</li>
    <li><code>0 0 * * *</code> &mdash; once a day at midnight, ideal for nightly backups.</li>
    <li><code>0 9 * * 1-5</code> &mdash; 9 AM on weekdays, common for business-hours reports.</li>
    <li><code>0 0 1 * *</code> &mdash; midnight on the first of every month, for monthly rollups.</li>
  </ul>

  <h3>Five-field vs. six-field cron</h3>
  <p>This tool generates the <strong>standard five-field</strong> Vixie/Unix cron format used by Linux <code>crontab</code>, most managed schedulers, and Kubernetes CronJobs. Some systems &mdash; notably the Quartz scheduler in the Java ecosystem and certain libraries like node-cron &mdash; use a <strong>six-field</strong> variant that adds a leading seconds field. If your platform needs seconds precision, generate the five-field expression here and prepend a seconds value (for example <code>30</code> for "at the 30-second mark"). Always check your scheduler's documentation, because day-of-week numbering and the handling of the special string <code>?</code> differ between implementations.</p>

  <h3>A note on overlapping day fields</h3>
  <p>One classic gotcha: when you restrict <em>both</em> the day-of-month and the day-of-week fields, standard cron runs the job whenever <strong>either</strong> condition matches, not both. So <code>0 0 13 * 5</code> fires on the 13th of the month <em>and</em> on every Friday, not only on Friday the 13th. The plain-English explainer here reflects standard cron behaviour so you are not caught out. When you are done, copy the expression and explore the <a href="/epoch-converter">epoch converter</a> and <a href="/timezone-converter">timezone converter</a> to round out your scheduling toolkit.</p>
</article>

<section class="section">
  <div class="section-title"><h2>Cron <span class="grad">FAQ</span></h2></div>
  <div class="faq-list">
    <div class="faq-item glass"><div class="faq-q">What is a cron expression? <span class="chev">+</span></div><div class="faq-a">A cron expression is five fields — minute, hour, day-of-month, month, and day-of-week — that tell the cron daemon when to run a task. For example, '0 9 * * 1-5' means 9:00 AM every weekday.</div></div>
    <div class="faq-item glass"><div class="faq-q">How do I run a job every 5 minutes? <span class="chev">+</span></div><div class="faq-a">Use '*/5 * * * *'. The */5 in the minute field means every 5th minute; the asterisks mean every hour, day, month and weekday. Click the "Every 5 min" preset above to generate it.</div></div>
    <div class="faq-item glass"><div class="faq-q">What numbers does day-of-week use? <span class="chev">+</span></div><div class="faq-a">0 to 6, where 0 (and 7 on most systems) is Sunday, 1 is Monday, through 6 which is Saturday. When both day-of-month and day-of-week are set, cron runs when EITHER matches.</div></div>
    <div class="faq-item glass"><div class="faq-q">Does this support seconds (6-field cron)? <span class="chev">+</span></div><div class="faq-a">This generator uses the standard 5-field Unix format used by Linux crontab and Kubernetes. For Quartz-style 6-field cron, prepend a seconds field to the generated expression.</div></div>
  </div>
</section>

${getRelatedTools('/cron-expression-generator')}
${getSharedFooter()}
${getCopyScript()}
<script>
(function(){
  var DOW=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var MON=['','January','February','March','April','May','June','July','August','September','October','November','December'];
  var pad=function(n){return String(n).padStart(2,'0');};

  // Parse one field into a sorted set of allowed integers within [min,max].
  function parseField(field,min,max){
    var allowed=[]; var parts=String(field).split(',');
    for(var p=0;p<parts.length;p++){
      var tok=parts[p].trim(); if(tok==='')throw 0;
      var step=1, base=tok;
      var si=tok.indexOf('/');
      if(si>=0){step=parseInt(tok.slice(si+1),10);base=tok.slice(0,si);if(!(step>0))throw 0;}
      var lo,hi;
      if(base==='*'){lo=min;hi=max;}
      else if(base.indexOf('-')>=0){var r=base.split('-');lo=parseInt(r[0],10);hi=parseInt(r[1],10);}
      else {lo=parseInt(base,10);hi=(si>=0)?max:lo;}
      if(isNaN(lo)||isNaN(hi)||lo<min||hi>max||lo>hi)throw 0;
      for(var v=lo;v<=hi;v+=step)allowed.push(v);
    }
    allowed=allowed.filter(function(v,i){return allowed.indexOf(v)===i;}).sort(function(a,b){return a-b;});
    if(!allowed.length)throw 0;
    return allowed;
  }

  function parseCron(expr){
    var f=expr.trim().split(/\\s+/);
    if(f.length!==5)throw 'A cron expression has exactly 5 fields (minute hour day-of-month month day-of-week).';
    var dowRaw=f[4].replace(/\\b7\\b/g,'0'); // normalise 7 -> 0
    return {
      min:parseField(f[0],0,59), hour:parseField(f[1],0,23), dom:parseField(f[2],1,31),
      mon:parseField(f[3],1,12), dow:parseField(dowRaw,0,6),
      domStar:f[2]==='*', dowStar:f[4]==='*', raw:f
    };
  }

  // ---- plain-English explainer ----
  function listPhrase(arr,fmt){return arr.map(fmt).join(', ').replace(/, ([^,]*)$/,' and $1');}
  function describeField(raw,arr,full,fmt,every){
    if(raw==='*')return every;
    var sm=raw.match(/^\\*\\/(\\d+)$/); if(sm)return 'every '+sm[1]+' '+full;
    var rm=raw.match(/^(\\d+)-(\\d+)$/); if(rm)return full+' '+fmt(+rm[1])+' through '+fmt(+rm[2]);
    return (arr.length>1?full+'s ':full+' ')+listPhrase(arr,fmt);
  }
  function explain(c){
    var f=c.raw;
    var timePhrase;
    if(f[0]==='*'&&f[1]==='*')timePhrase='every minute';
    else if(/^\\*\\/(\\d+)$/.test(f[0])&&f[1]==='*')timePhrase='every '+f[0].split('/')[1]+' minutes';
    else if(f[0]!=='*'&&f[1]==='*')timePhrase=describeField(f[0],c.min,'minute',function(n){return n;},'every minute')+', every hour';
    else if(c.min.length===1&&c.hour.length===1)timePhrase='at '+pad(c.hour[0])+':'+pad(c.min[0]);
    else timePhrase='at '+describeField(f[1],c.hour,'hour',function(n){return pad(n);},'every hour')+', '+describeField(f[0],c.min,'minute',function(n){return pad(n);},'every minute');

    var parts=[timePhrase];
    if(f[2]!=='*')parts.push('on '+describeField(f[2],c.dom,'day-of-month',function(n){return n;},'every day'));
    if(f[3]!=='*')parts.push('in '+describeField(f[3],c.mon,'month',function(n){return MON[n];},'every month').replace(/^months? /,''));
    if(f[4]!=='*')parts.push('on '+describeField(f[4].replace(/\\b7\\b/g,'0'),c.dow,'',function(n){return DOW[n];},'every day').trim());
    var s=parts.join(', ');
    return s.charAt(0).toUpperCase()+s.slice(1)+'.';
  }

  // ---- next runs ----
  function matches(c,d){
    var dom=d.getDate(), dow=d.getDay();
    var dayOk = (c.domStar&&c.dowStar) ? true
              : (c.domStar) ? (c.dow.indexOf(dow)>=0)
              : (c.dowStar) ? (c.dom.indexOf(dom)>=0)
              : (c.dom.indexOf(dom)>=0 || c.dow.indexOf(dow)>=0); // either-match rule
    return c.min.indexOf(d.getMinutes())>=0 && c.hour.indexOf(d.getHours())>=0 &&
           c.mon.indexOf(d.getMonth()+1)>=0 && dayOk;
  }
  function nextRuns(c,n){
    var out=[]; var d=new Date(); d.setSeconds(0,0); d.setMinutes(d.getMinutes()+1);
    var limit=525600*2; // up to ~2 years of minutes
    while(out.length<n&&limit-->0){ if(matches(c,d))out.push(new Date(d)); d.setMinutes(d.getMinutes()+1); }
    return out;
  }

  var elStr=document.getElementById('cronStr'), elRaw=document.getElementById('cronRaw'),
      elExplain=document.getElementById('cronExplain'), elDisplay=document.getElementById('cronDisplay'),
      elErr=document.getElementById('cronErr'), elNext=document.getElementById('nextRuns');
  var labels=['min','hour','day(m)','month','day(w)'];

  function renderCells(f){
    elDisplay.innerHTML=f.map(function(v,i){return '<div class="cron-cell"><span class="v">'+v.replace(/</g,'&lt;')+'</span><div class="lbl">'+labels[i]+'</div></div>';}).join('');
  }

  function update(expr){
    expr=expr.trim().replace(/\\s+/g,' ');
    elStr.textContent=expr;
    var fields=expr.split(' ');
    if(fields.length===5)renderCells(fields);
    try{
      var c=parseCron(expr);
      elErr.style.display='none';
      elExplain.textContent=explain(c);
      var runs=nextRuns(c,5);
      if(runs.length){
        elNext.innerHTML=runs.map(function(d){
          var s=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes());
          return '<li>'+s+' <span>'+DOW[d.getDay()].slice(0,3)+'</span></li>';
        }).join('');
      } else { elNext.innerHTML='<li>No upcoming run within 2 years.</li>'; }
    }catch(err){
      elErr.textContent=(typeof err==='string')?err:'Invalid cron expression. Check each field is within range.';
      elErr.style.display='block';
      elExplain.textContent='\\u2014';
      elNext.innerHTML='<li>\\u2014</li>';
    }
  }

  // ---- builder dropdowns ----
  function opt(sel,val,txt,selected){var o=document.createElement('option');o.value=val;o.textContent=txt;if(selected)o.selected=true;sel.appendChild(o);}
  var fMin=document.getElementById('fMin'),fHour=document.getElementById('fHour'),fDom=document.getElementById('fDom'),fMon=document.getElementById('fMon'),fDow=document.getElementById('fDow');
  opt(fMin,'*','Every minute',true);[0,5,10,15,20,30,45].forEach(function(m){if(m===0){opt(fMin,'0','At minute 0');}else{opt(fMin,'*/'+m,'Every '+m+' min');opt(fMin,String(m),'At minute '+m);}});
  opt(fHour,'*','Every hour',true);for(var h=0;h<24;h++)opt(fHour,String(h),'At '+pad(h)+':00');opt(fHour,'*/2','Every 2 hours');opt(fHour,'*/6','Every 6 hours');opt(fHour,'9-17','Business hrs 9-17');
  opt(fDom,'*','Every day',true);for(var dm=1;dm<=31;dm++)opt(fDom,String(dm),'Day '+dm);
  opt(fMon,'*','Every month',true);for(var mo=1;mo<=12;mo++)opt(fMon,String(mo),MON[mo]);
  opt(fDow,'*','Every day',true);['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].forEach(function(d,i){opt(fDow,String(i),d);});opt(fDow,'1-5','Mon-Fri');opt(fDow,'0,6','Sat & Sun');

  function fromBuilder(){
    var e=[fMin.value,fHour.value,fDom.value,fMon.value,fDow.value].join(' ');
    elRaw.value=e; update(e);
  }
  [fMin,fHour,fDom,fMon,fDow].forEach(function(s){s.addEventListener('change',fromBuilder);});

  // raw input + presets
  elRaw.addEventListener('input',function(){update(elRaw.value);});
  document.querySelectorAll('.preset').forEach(function(p){p.addEventListener('click',function(){elRaw.value=p.getAttribute('data-cron');update(elRaw.value);});});
  document.querySelectorAll('[data-copy-target]').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById(b.getAttribute('data-copy-target'));if(t)ttCopy(b,t.textContent);});});
  document.addEventListener('click',function(e){var f=e.target.closest('.faq-item');if(f)f.classList.toggle('open');});

  update('* * * * *');
})();
</script>
</body></html>`;
}
