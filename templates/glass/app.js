(function () {
  const PROJECTS = [
    ['FieldSync Mobile', 'Flutter · Hive · Riverpod', 'Offline-first sync & conflict resolution'],
    ['FleetMatrix Backend', 'Go · PG · Redis · Bun', '+45% throughput via SQL + Redis'],
    ['StoreLink', 'Angular 21 · .NET Core', '-35% API payload size'],
    ['AgriMart Platform', 'Flutter · Angular · Node · PG', 'B2B/B2C farm marketplace'],
    ['FreshHarvest', 'Flutter · Go · PostgreSQL', 'Real-time commerce & Go REST'],
    ['ID Card Batch Gen', 'Flutter · XLS Parser', 'Batch spreadsheet badge generator'],
    ['MedCare Hospital ERP', 'PHP · MySQL · Auth', 'Relational clinic & patient suite'],
    ['LetsChat', 'Java · XML · Firebase', '3rd Place State Championship'],
  ];

  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const toggleLabel = toggleBtn?.querySelector('[data-theme-label]');

  function applyMode(dark) {
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(dark));
    if (toggleLabel) toggleLabel.textContent = dark ? 'Aurora' : 'Pearl';
    try { localStorage.setItem('glass_theme', dark ? 'dark' : 'light'); } catch (_) {}
  }

  let initialDark = true;
  try {
    const q = new URLSearchParams(location.search).get('theme');
    const saved = localStorage.getItem('glass_theme') || localStorage.getItem('portfolio_theme');
    initialDark = q ? q === 'dark' : saved ? saved === 'dark' : true;
  } catch (_) {}
  applyMode(initialDark);
  toggleBtn?.addEventListener('click', () => applyMode(root.getAttribute('data-theme') !== 'dark'));

  // Clock
  const clockEl = document.getElementById('glassClock');
  function tickClock() {
    if (!clockEl) return;
    const t = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    clockEl.textContent = `${t} IST`;
  }
  tickClock();
  setInterval(tickClock, 30000);

  // Projects
  const projBox = document.getElementById('glassProjects');
  if (projBox) {
    projBox.innerHTML = PROJECTS.map(([n, s, d]) => (
      `<article class="g-proj"><strong>${n}</strong><small>${s}</small><span>${d}</span></article>`
    )).join('');
  }

  // Draggable overlapping windows (desktop only)
  const wins = Array.from(document.querySelectorAll('.g-win'));
  const dockBtns = Array.from(document.querySelectorAll('[data-focus]'));
  let topZ = 35;

  function focusWin(win) {
    if (!win) return;
    topZ += 1;
    wins.forEach((w) => w.classList.remove('is-front'));
    win.classList.add('is-front');
    win.style.zIndex = String(topZ);
    const id = win.getAttribute('data-win');
    dockBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-focus') === id));
  }

  wins.forEach((win) => {
    win.addEventListener('pointerdown', () => focusWin(win));
    const bar = win.querySelector('[data-drag]');
    if (!bar) return;
    bar.addEventListener('pointerdown', (e) => {
      if (window.innerWidth <= 1020 || e.target.closest('button')) return;
      const startX = e.clientX;
      const startY = e.clientY;
      const rect = win.getBoundingClientRect();
      const desktop = document.getElementById('desktop').getBoundingClientRect();
      const origLeft = rect.left - desktop.left;
      const origTop = rect.top - desktop.top;
      bar.setPointerCapture(e.pointerId);

      function move(ev) {
        const nextL = Math.max(8, Math.min(window.innerWidth - rect.width - 8, origLeft + ev.clientX - startX));
        const nextT = Math.max(48, Math.min(Math.max(48, window.innerHeight - 140), origTop + ev.clientY - startY));
        win.style.left = `${nextL}px`;
        win.style.top = `${nextT}px`;
      }
      function up() {
        bar.removeEventListener('pointermove', move);
        bar.removeEventListener('pointerup', up);
      }
      bar.addEventListener('pointermove', move);
      bar.addEventListener('pointerup', up);
    });
  });

  dockBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const target = document.querySelector(`.g-win[data-win="${b.getAttribute('data-focus')}"]`);
      focusWin(target);
      if (window.innerWidth <= 1020) target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ACID Transaction Isolation Lab
  const LEVELS = {
    ru:  { name: 'READ UNCOMMITTED (ANSI)', dirty: false, nonrep: false, phantom: false, skew: false },
    rc:  { name: 'READ COMMITTED (PG default)', dirty: true, nonrep: false, phantom: false, skew: false },
    rr:  { name: 'REPEATABLE READ (Snapshot)', dirty: true, nonrep: true, phantom: true, skew: false },
    ser: { name: 'SERIALIZABLE (SSI)', dirty: true, nonrep: true, phantom: true, skew: true },
  };
  const TRACES = {
    dirty: (lvl) =>
      lvl === 'ru'
        ? 'Tx A: UPDATE wallets SET bal=500 WHERE id=7;\nTx B: SELECT bal -> 500 (DIRTY READ!)\nTx A: ROLLBACK;\nResult: Tx B acted on phantom money that never committed.'
        : 'Tx A: UPDATE wallets SET bal=500 WHERE id=7;\nTx B: SELECT bal -> 1000 (reads last committed MVCC tuple)\nTx A: ROLLBACK;\nResult: Prevented — dirty reads never occur in PostgreSQL.',
    nonrep: (lvl) =>
      lvl === 'ru' || lvl === 'rc'
        ? 'Tx B: SELECT bal -> 1000\nTx A: UPDATE wallets SET bal=600; COMMIT;\nTx B: SELECT bal -> 600 (NON-REPEATABLE READ!)\nResult: Same query returned two values inside one transaction.'
        : 'Tx B: BEGIN; SELECT bal -> 1000 (snapshot pinned)\nTx A: UPDATE wallets SET bal=600; COMMIT;\nTx B: SELECT bal -> 1000\nResult: Prevented — snapshot isolation preserves consistent reads.',
    phantom: (lvl) =>
      lvl === 'ru' || lvl === 'rc'
        ? 'Tx B: SELECT COUNT(*) WHERE status=\'open\' -> 4\nTx A: INSERT open row; COMMIT;\nTx B: SELECT COUNT(*) WHERE status=\'open\' -> 5 (PHANTOM!)\nResult: Row count shifted mid-transaction.'
        : 'Tx B: SELECT COUNT(*) -> 4 (MVCC snapshot)\nTx A: INSERT open row; COMMIT;\nTx B: SELECT COUNT(*) -> 4\nResult: Prevented by PostgreSQL snapshot isolation.',
    skew: (lvl) =>
      lvl === 'ser'
        ? 'Tx A: count(on_call)=2 -> sets Dr.1 off\nTx B: count(on_call)=2 -> sets Dr.2 off\nTx B: COMMIT -> ERROR 40001: could not serialize access\nResult: Prevented! SSI detects rw-antidependency cycle; app retries cleanly.'
        : 'Tx A: count(on_call)=2 -> sets Dr.1 off; COMMIT\nTx B: count(on_call)=2 -> sets Dr.2 off; COMMIT\nResult: WRITE SKEW — 0 doctors left on call! Requires SERIALIZABLE or SELECT ... FOR UPDATE.',
  };

  const levelEl = document.getElementById('acidLevel');
  const caseEl = document.getElementById('acidCase');
  const matEl = document.getElementById('acidMatrix');
  const traceEl = document.getElementById('acidTrace');

  function renderAcid() {
    if (!levelEl || !caseEl) return;
    const lv = LEVELS[levelEl.value];
    const items = [
      ['Dirty Read', lv.dirty],
      ['Non-Repeat', lv.nonrep],
      ['Phantom', lv.phantom],
      ['Write Skew', lv.skew],
    ];
    if (matEl) {
      matEl.innerHTML = items.map(([k, safe]) => (
        `<div class="acid-cell ${safe ? 'safe' : 'risk'}"><b>${k}</b><span>${safe ? 'PREVENTED' : 'POSSIBLE'}</span></div>`
      )).join('');
    }
    if (traceEl) {
      traceEl.textContent = `[${lv.name}]\n${TRACES[caseEl.value](levelEl.value)}`;
    }
  }
  levelEl?.addEventListener('change', renderAcid);
  caseEl?.addEventListener('change', renderAcid);
  document.getElementById('acidRun')?.addEventListener('click', renderAcid);
  renderAcid();

  // Terminal
  const out = document.getElementById('glassTermOut');
  const inp = document.getElementById('glassTermInput');
  function log(text, cls = '') {
    if (!out) return;
    const d = document.createElement('div');
    d.className = `g-line ${cls}`;
    d.textContent = text;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  }
  function exec(raw) {
    const line = String(raw || '').trim();
    if (!line) return;
    log(`glass$ ${line}`, 'cmd');
    const [h, ...rest] = line.split(/\s+/);
    const cmd = h.toLowerCase();
    const arg = rest.join(' ');
    if (cmd === 'clear') { out.innerHTML = ''; return; }
    if (cmd === 'help') { log('help | acid | builds | contact | clear | theme <mode|template>'); return; }
    if (cmd === 'builds') { log(PROJECTS.map((p) => `• ${p[0]} — ${p[2]}`).join('\n')); return; }
    if (cmd === 'contact') { log('slantzer3112@gmail.com | +91 98947 89376 | github.com/Santo-Sandy'); return; }
    if (cmd === 'acid') { renderAcid(); log(traceEl.textContent); return; }
    if (cmd === 'theme') {
      const r = window.PortfolioThemeBridge?.handleThemeCommand(arg);
      log(r ? r.text : 'Bridge unavailable.');
      return;
    }
    log(`Unknown command "${cmd}". Try help.`);
  }
  inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { exec(inp.value); inp.value = ''; } });
  document.getElementById('glassClear')?.addEventListener('click', () => { if (out) out.innerHTML = ''; });
  document.querySelectorAll('[data-g-cmd]').forEach((b) => b.addEventListener('click', () => exec(b.getAttribute('data-g-cmd'))));
})();
