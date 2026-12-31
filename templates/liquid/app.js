(function () {
  const PROJECTS = [
    ['FieldSync Mobile', 'Flutter · Hive · Riverpod', 'Offline-first sync & conflict resolution.'],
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
    if (toggleLabel) toggleLabel.textContent = dark ? 'Abyss' : 'Pearl';
    try { localStorage.setItem('liquid_theme', dark ? 'dark' : 'light'); } catch (_) {}
  }

  let initialDark = true;
  try {
    const q = new URLSearchParams(location.search).get('theme');
    const saved = localStorage.getItem('liquid_theme') || localStorage.getItem('portfolio_theme');
    initialDark = q ? q === 'dark' : saved ? saved === 'dark' : true;
  } catch (_) {}
  applyMode(initialDark);
  toggleBtn?.addEventListener('click', () => applyMode(root.getAttribute('data-theme') !== 'dark'));

  const gBox = document.getElementById('liqProjects');
  if (gBox) {
    gBox.innerHTML = PROJECTS.map(([n, s, d]) => (
      `<article class="acrylic liq-card"><small>${s}</small><h3>${n}</h3><p>${d}</p></article>`
    )).join('');
  }

  // PostgreSQL Connection Pool & Little's Law Simulator
  const sPool = document.getElementById('sPool');
  const sRps = document.getElementById('sRps');
  const sQuery = document.getElementById('sQuery');
  const health = document.getElementById('poolHealth');
  const slotsEl = document.getElementById('poolSlots');
  const adviceEl = document.getElementById('poolAdvice');

  function calcPool() {
    const maxC = Number(sPool?.value || 20);
    const rps = Number(sRps?.value || 240);
    const qMs = Number(sQuery?.value || 45);
    const req = (rps * qMs) / 1000; // Little's Law: L = λ * W
    const util = req / maxC;
    const utilPct = Math.min(999, Math.round(util * 100));
    const queue = util > 1 ? Math.round((util - 1) * maxC * 2.5) : util > 0.8 ? Math.ceil((util - 0.75) * 12) : 0;
    const p95 = util >= 1
      ? Math.round(qMs * (2.5 + (util - 1) * 8))
      : Math.round(qMs * (1 + Math.pow(util, 3) * 1.4));

    document.getElementById('vPool').textContent = String(maxC);
    document.getElementById('vRps').textContent = String(rps);
    document.getElementById('vQuery').textContent = String(qMs);
    document.getElementById('mReq').textContent = req.toFixed(1);
    document.getElementById('mUtil').textContent = `${utilPct}%`;
    document.getElementById('mQueue').textContent = String(queue);
    document.getElementById('mP95').textContent = `${p95} ms`;

    const activeCount = Math.min(maxC, Math.ceil(req));
    if (slotsEl) {
      slotsEl.innerHTML = Array.from({ length: maxC }, (_, i) => {
        const cls = i < activeCount ? (util > 0.85 ? 'slot hot' : 'slot active') : 'slot';
        return `<span class="${cls}"></span>`;
      }).join('');
    }

    if (util >= 1) {
      health.textContent = 'SATURATED (503 RISK)';
      health.className = 'health-pill err';
      adviceEl.textContent = `Traffic demands ${req.toFixed(1)} concurrent conns, exceeding max_conns=${maxC}. Add PgBouncer transaction pooling, optimize slow queries, or read-replica offload.`;
    } else if (util >= 0.75) {
      health.textContent = 'HEADROOM LOW';
      health.className = 'health-pill warn';
      adviceEl.textContent = `Pool at ${utilPct}% utilization. Burst spikes will queue callers — consider caching hot reads in Redis and tightening query latency below ${Math.max(15, qMs - 15)} ms.`;
    } else {
      health.textContent = 'HEALTHY';
      health.className = 'health-pill';
      adviceEl.textContent = `Comfortable headroom (${utilPct}%). Connection pool handles ${rps} RPS at ${qMs} ms average query time without queuing.`;
    }
    return { maxC, rps, qMs, req, utilPct, p95 };
  }

  [sPool, sRps, sQuery].forEach((el) => el?.addEventListener('input', calcPool));
  calcPool();

  // Shell
  const out = document.getElementById('liqTermOut');
  const inp = document.getElementById('liqTermInput');
  function log(text, cls = '') {
    if (!out) return;
    const d = document.createElement('div');
    d.className = `l-line ${cls}`;
    d.textContent = text;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  }
  function exec(raw) {
    const line = String(raw || '').trim();
    if (!line) return;
    log(`liq> ${line}`, 'cmd');
    const [h, ...rest] = line.split(/\s+/);
    const cmd = h.toLowerCase();
    const arg = rest.join(' ');
    if (cmd === 'clear') { out.innerHTML = ''; return; }
    if (cmd === 'help') { log('help | pool | projects | contact | clear | theme <mode|template>'); return; }
    if (cmd === 'pool') {
      const p = calcPool();
      log(`max_conns=${p.maxC}, rps=${p.rps}, avg=${p.qMs}ms -> req=${p.req.toFixed(1)}, util=${p.utilPct}%, p95=${p.p95}ms`);
      return;
    }
    if (cmd === 'projects') { log(PROJECTS.map((p) => `• ${p[0]} (${p[1]})`).join('\n')); return; }
    if (cmd === 'contact') { log('slantzer3112@gmail.com | +91 98947 89376 | github.com/Santo-Sandy'); return; }
    if (cmd === 'theme') {
      const r = window.PortfolioThemeBridge?.handleThemeCommand(arg);
      log(r ? r.text : 'Bridge unavailable.');
      return;
    }
    log(`Unknown command "${cmd}".`);
  }
  inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { exec(inp.value); inp.value = ''; } });
  document.getElementById('liqClear')?.addEventListener('click', () => { if (out) out.innerHTML = ''; });
  document.querySelectorAll('[data-l-cmd]').forEach((b) => b.addEventListener('click', () => exec(b.getAttribute('data-l-cmd'))));
})();
