(function () {
  const PROJECTS = [
    ['FieldSync Mobile', 'Flutter · Hive · Riverpod', 'Offline delta sync & conflict recovery.'],
    ['FleetMatrix Backend', 'Go · PG · Redis · Bun', '+45% dispatch service throughput.'],
    ['StoreLink', 'Angular 21 · .NET Core', '-35% API payload overhead.'],
    ['AgriMart Platform', 'Flutter · Angular · Node · PG', 'B2B/B2C farm commerce & inventory lock.'],
    ['FreshHarvest', 'Flutter · Go · PostgreSQL', 'Mobile commerce & Go REST APIs.'],
    ['ID Card Batch Gen', 'Flutter · XLS Parser', 'Batch spreadsheet ID card layout generator.'],
    ['MedCare Hospital ERP', 'PHP · MySQL · Auth', 'Relational patient & hospital records ERP.'],
    ['LetsChat', 'Java · XML · Firebase', '3rd Place State Android Championship.'],
  ];

  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const toggleLabel = toggleBtn?.querySelector('[data-theme-label]');

  function applyMode(dark) {
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(dark));
    if (toggleLabel) toggleLabel.textContent = dark ? 'Graphite' : 'Alabaster';
    try { localStorage.setItem('neo_theme', dark ? 'dark' : 'light'); } catch (_) {}
  }

  let initialDark = false;
  try {
    const q = new URLSearchParams(location.search).get('theme');
    const saved = localStorage.getItem('neo_theme') || localStorage.getItem('portfolio_theme');
    initialDark = q ? q === 'dark' : saved === 'dark';
  } catch (_) {}
  applyMode(initialDark);
  toggleBtn?.addEventListener('click', () => applyMode(root.getAttribute('data-theme') !== 'dark'));

  const pGrid = document.getElementById('neuProjects');
  if (pGrid) {
    pGrid.innerHTML = PROJECTS.map(([n, s, d]) => (
      `<article class="neu-proj"><strong>${n}</strong><small>${s}</small><p>${d}</p></article>`
    )).join('');
  }

  // Message Queue / Backoff / DLQ Worker Simulator
  let seq = 1;
  const state = { ready: [], retry: [], acked: [], dlq: [] };
  const logEl = document.getElementById('qLog');
  const led = document.getElementById('qLed');
  const stateText = document.getElementById('qStateText');

  function setStatus(cls, text, msg) {
    if (led) led.className = `led ${cls}`;
    if (stateText) stateText.textContent = text;
    if (logEl && msg) logEl.textContent = msg;
  }

  function renderQueue() {
    const bind = (idCount, idList, arr, fmt) => {
      const c = document.getElementById(idCount);
      const l = document.getElementById(idList);
      if (c) c.textContent = String(arr.length);
      if (l) l.innerHTML = arr.slice(-4).map((j) => `<div class="job-pill">${fmt(j)}</div>`).join('');
    };
    bind('qReadyCount', 'qReadyList', state.ready, (j) => `#${j.id} ${j.kind}`);
    bind('qRetryCount', 'qRetryList', state.retry, (j) => `#${j.id} try ${j.attempts} (${2 ** j.attempts}s)`);
    bind('qAckCount', 'qAckList', state.acked, (j) => `#${j.id} OK`);
    bind('qDlqCount', 'qDlqList', state.dlq, (j) => `#${j.id} DEAD`);
  }

  function enqueue(kind, failsLeft) {
    state.ready.push({ id: seq++, kind, failsLeft, attempts: 0 });
    setStatus('ok', 'ENQUEUED', `Job #${seq - 1} (${kind}) pushed to READY lane.`);
    renderQueue();
  }

  function stepWorker() {
    if (!state.ready.length && state.retry.length) {
      state.ready.push(state.retry.shift());
    }
    const job = state.ready.shift();
    if (!job) {
      setStatus('warn', 'IDLE', 'No pending jobs in READY or RETRY lanes.');
      return;
    }
    job.attempts += 1;
    if (job.failsLeft > 0) {
      job.failsLeft -= 1;
      if (job.attempts >= 3) {
        state.dlq.push(job);
        setStatus('err', 'DLQ ALERT', `Job #${job.id} (${job.kind}) exhausted 3 retries -> moved to DEAD-LETTER.`);
      } else {
        state.retry.push(job);
        setStatus('warn', 'BACKOFF', `Job #${job.id} failed attempt ${job.attempts} -> scheduled retry in ${2 ** job.attempts}s.`);
      }
    } else {
      state.acked.push(job);
      setStatus('ok', 'ACKED', `Job #${job.id} (${job.kind}) processed & acknowledged on attempt ${job.attempts}.`);
    }
    renderQueue();
  }

  document.getElementById('qAddOk')?.addEventListener('click', () => enqueue('sync', 0));
  document.getElementById('qAddFlaky')?.addEventListener('click', () => enqueue('webhook', 2));
  document.getElementById('qAddPoison')?.addEventListener('click', () => enqueue('poison', 99));
  document.getElementById('qStep')?.addEventListener('click', stepWorker);
  document.getElementById('qReplay')?.addEventListener('click', () => {
    if (!state.dlq.length) { setStatus('warn', 'EMPTY', 'Dead-letter queue is empty.'); return; }
    const count = state.dlq.length;
    state.dlq.forEach((j) => { j.attempts = 0; j.failsLeft = 0; state.ready.push(j); });
    state.dlq = [];
    setStatus('ok', 'REPLAYED', `Fixed & replayed ${count} DLQ job(s) back to READY.`);
    renderQueue();
  });
  // Seed one job so the panel feels alive on load
  enqueue('sync', 0);

  // Terminal
  const out = document.getElementById('neuTermOut');
  const inp = document.getElementById('neuTermInput');
  function log(text, cls = '') {
    if (!out) return;
    const d = document.createElement('div');
    d.className = `n-line ${cls}`;
    d.textContent = text;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  }
  function exec(raw) {
    const line = String(raw || '').trim();
    if (!line) return;
    log(`neu> ${line}`, 'cmd');
    const [h, ...rest] = line.split(/\s+/);
    const cmd = h.toLowerCase();
    const arg = rest.join(' ');
    if (cmd === 'clear') { out.innerHTML = ''; return; }
    if (cmd === 'help') { log('help | queue | projects | contact | clear | theme <mode|template>'); return; }
    if (cmd === 'queue') {
      log(`READY=${state.ready.length} | RETRY=${state.retry.length} | ACKED=${state.acked.length} | DLQ=${state.dlq.length}`);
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
  document.getElementById('neuClear')?.addEventListener('click', () => { if (out) out.innerHTML = ''; });
  document.querySelectorAll('[data-n-cmd]').forEach((b) => b.addEventListener('click', () => exec(b.getAttribute('data-n-cmd'))));
})();
