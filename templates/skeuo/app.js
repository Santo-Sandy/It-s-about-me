(function () {
  const PROJECTS = [
    ['FieldSync Mobile', 'Flutter · Hive · Riverpod', 'Offline-first sync & conflict engine.'],
    ['FleetMatrix Backend', 'Go · PG · Redis · Bun', '+45% dispatch service throughput.'],
    ['StoreLink', 'Angular 21 · .NET Core', '-35% API payload overhead.'],
    ['AgriMart Platform', 'Flutter · Angular · Node · PG', 'B2B/B2C farm commerce portal.'],
    ['FreshHarvest', 'Flutter · Go · PostgreSQL', 'Mobile commerce & Go REST APIs.'],
    ['ID Card Batch Gen', 'Flutter · XLS Parser', 'Batch spreadsheet ID card generator.'],
    ['MedCare Hospital ERP', 'PHP · MySQL · Auth', 'Relational hospital records suite.'],
    ['LetsChat', 'Java · XML · Firebase', '3rd Place State Championship.'],
  ];

  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const toggleLabel = toggleBtn?.querySelector('[data-theme-label]');

  function applyMode(dark) {
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(dark));
    if (toggleLabel) toggleLabel.textContent = dark ? 'ANODIZED' : 'STEEL';
    try { localStorage.setItem('skeuo_theme', dark ? 'dark' : 'light'); } catch (_) {}
  }

  let initialDark = true;
  try {
    const q = new URLSearchParams(location.search).get('theme');
    const saved = localStorage.getItem('skeuo_theme') || localStorage.getItem('portfolio_theme');
    initialDark = q ? q === 'dark' : saved ? saved === 'dark' : true;
  } catch (_) {}
  applyMode(initialDark);
  toggleBtn?.addEventListener('click', () => applyMode(root.getAttribute('data-theme') !== 'dark'));

  const pBox = document.getElementById('skProjects');
  if (pBox) {
    pBox.innerHTML = PROJECTS.map(([n, s, d]) => (
      `<article class="cart"><strong>${n}</strong><small>${s}</small><p>${d}</p></article>`
    )).join('');
  }

  // Circuit Breaker State-Machine Lab
  let state = 'CLOSED'; // CLOSED | OPEN | HALF-OPEN
  let outage = false;
  let threshold = 3;
  let failures = 0;
  let total = 0;
  let errCount = 0;

  const lampClosed = document.getElementById('lampClosed');
  const lampHalf = document.getElementById('lampHalf');
  const lampOpen = document.getElementById('lampOpen');
  const needle = document.getElementById('vuNeedle');
  const rateCap = document.getElementById('cbRateCap');
  const logEl = document.getElementById('cbLog');
  const outageBtn = document.getElementById('cbOutageBtn');
  const outageLbl = document.getElementById('cbOutageLabel');
  const threshIn = document.getElementById('cbThresh');
  const threshVal = document.getElementById('cbThreshVal');

  function syncBreakerUI(msg) {
    lampClosed?.classList.toggle('green', state === 'CLOSED');
    lampHalf?.classList.toggle('amber', state === 'HALF-OPEN');
    lampOpen?.classList.toggle('red', state === 'OPEN');
    const rate = total ? Math.round((errCount / total) * 100) : 0;
    const deg = -70 + (rate / 100) * 140;
    needle?.setAttribute('transform', `rotate(${deg.toFixed(1)} 110 108)`);
    if (rateCap) rateCap.textContent = `ERROR RATE: ${rate}% · FAILURES: ${failures} / ${threshold}`;
    if (logEl && msg) logEl.textContent = msg;
  }

  function fireOne() {
    total += 1;
    if (state === 'OPEN') {
      syncBreakerUI('FAST-FAIL (OPEN) -> served cached fallback in 1 ms without hitting downstream.');
      return;
    }
    if (outage) {
      errCount += 1;
      failures += 1;
      if (state === 'HALF-OPEN') {
        state = 'OPEN';
        syncBreakerUI('HALF-OPEN probe FAILED -> tripped straight back to OPEN.');
      } else if (failures >= threshold) {
        state = 'OPEN';
        syncBreakerUI(`FAILURE ${failures}/${threshold} -> BREAKER TRIPPED OPEN! Protecting upstream pool.`);
      } else {
        syncBreakerUI(`503 from payments-svc (${failures}/${threshold} consecutive errors).`);
      }
      return;
    }
    // Success
    if (state === 'HALF-OPEN') {
      state = 'CLOSED';
      failures = 0;
      syncBreakerUI('HALF-OPEN probe 200 OK -> BREAKER RESET TO CLOSED.');
    } else {
      failures = 0;
      syncBreakerUI('200 OK from payments-svc (healthy path).');
    }
  }

  outageBtn?.addEventListener('click', () => {
    outage = !outage;
    outageBtn.setAttribute('aria-pressed', String(outage));
    if (outageLbl) outageLbl.textContent = outage ? 'DOWNSTREAM: OUTAGE (503)' : 'DOWNSTREAM: HEALTHY';
    syncBreakerUI(outage ? 'Injected 503 outage on payments-svc.' : 'Downstream payments-svc recovered.');
  });
  threshIn?.addEventListener('input', () => {
    threshold = Number(threshIn.value);
    if (threshVal) threshVal.textContent = String(threshold);
    syncBreakerUI(`Failure threshold set to ${threshold}.`);
  });
  document.getElementById('cbFire')?.addEventListener('click', fireOne);
  document.getElementById('cbBurst')?.addEventListener('click', () => { for (let i = 0; i < 4; i += 1) fireOne(); });
  document.getElementById('cbCooldown')?.addEventListener('click', () => {
    if (state !== 'OPEN') { syncBreakerUI('Cooldown applies only when breaker is OPEN.'); return; }
    state = 'HALF-OPEN';
    syncBreakerUI('Cooldown elapsed -> HALF-OPEN (next request acts as single health probe).');
  });
  document.getElementById('cbReset')?.addEventListener('click', () => {
    state = 'CLOSED'; failures = 0; total = 0; errCount = 0;
    syncBreakerUI('BREAKER CLOSED — counters reset.');
  });
  syncBreakerUI();

  // Serial Terminal
  const out = document.getElementById('skTermOut');
  const inp = document.getElementById('skTermInput');
  function log(text) {
    if (!out) return;
    const d = document.createElement('div');
    d.className = 's-line';
    d.textContent = text;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  }
  function exec(raw) {
    const line = String(raw || '').trim();
    if (!line) return;
    log(`rack$ ${line}`);
    const [h, ...rest] = line.split(/\s+/);
    const cmd = h.toLowerCase();
    const arg = rest.join(' ');
    if (cmd === 'clear') { out.innerHTML = ''; return; }
    if (cmd === 'help') { log('help | status | projects | contact | clear | theme <mode|template>'); return; }
    if (cmd === 'status') { log(`BREAKER=${state} | OUTAGE=${outage} | FAILURES=${failures}/${threshold} | REQ=${total}`); return; }
    if (cmd === 'projects') { log(PROJECTS.map((p) => `- ${p[0]} (${p[1]})`).join('\n')); return; }
    if (cmd === 'contact') { log('slantzer3112@gmail.com | +91 98947 89376 | github.com/Santo-Sandy'); return; }
    if (cmd === 'theme') {
      const r = window.PortfolioThemeBridge?.handleThemeCommand(arg);
      log(r ? r.text : 'Bridge unavailable.');
      return;
    }
    log(`ERR: unknown cmd "${cmd}"`);
  }
  inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { exec(inp.value); inp.value = ''; } });
  document.getElementById('skClear')?.addEventListener('click', () => { if (out) out.innerHTML = ''; });
  document.querySelectorAll('[data-s-cmd]').forEach((b) => b.addEventListener('click', () => exec(b.getAttribute('data-s-cmd'))));
})();
