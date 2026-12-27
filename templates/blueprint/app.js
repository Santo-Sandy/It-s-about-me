(function (global) {
  const NODES = [
    { id: 'client', name: '01 Client', sub: 'Flutter / Angular', detail: 'Frontend sends Bearer JWT, debounces search queries (350ms), queues offline mutations in Hive/SQLite.' },
    { id: 'gw', name: '02 Gateway', sub: 'Rate Limit', detail: 'Token-bucket rate limiter checks burst quota in Redis; returns HTTP 429 with Retry-After header when exhausted.' },
    { id: 'auth', name: '03 IAM Guard', sub: 'JWT / RBAC', detail: 'Verifies token signature, exp claim, tenant isolation header (X-Tenant-ID), and endpoint scope.' },
    { id: 'go', name: '04 Go API', sub: 'Microservices', detail: 'Stateless Go handler executes DTO validation, business logic, and Bun ORM query projection.' },
    { id: 'data', name: '05 Data Layer', sub: 'Redis / Postgres', detail: 'Checks Redis TTL key first (4–8ms HIT). On MISS, queries indexed PostgreSQL replica (45–70ms) and warms cache.' },
  ];
  const SPECS = [
    ['A-1', 'FieldSync Mobile', 'Flutter · Riverpod · Hive', 'Offline-first sync queue with deterministic conflict resolution.'],
    ['A-2', 'FleetMatrix Backend', 'Go · Redis · PostgreSQL', 'Microservices + IAM RBAC (+45% throughput gain).'],
    ['A-3', 'StoreLink', 'Angular 21 · .NET Core', 'Projected DTOs (-35% average API payload size).'],
    ['A-4', 'AgriMart E-Commerce', 'Flutter · Angular · Node', 'Unified order/inventory REST APIs across web and mobile.'],
    ['A-5', 'FreshHarvest', 'Flutter · Go · PostgreSQL', 'Indexed low-latency produce catalog via Dio.'],
    ['A-6', 'ID Card Batch Gen', 'Flutter · XLS Import', 'Batch print layout automation from spreadsheet rows.'],
    ['A-7', 'MedCare Hospital ERP', 'PHP · MySQL', 'Patient intake, appointments, and clinic billing console.'],
    ['A-8', 'LetsChat', 'Java · XML · Firebase', '3rd Place State-Level Android App Championship.'],
  ];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function initTheme() {
    const btn = document.getElementById('themeToggle');
    function apply(dark) {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      try { localStorage.setItem('blueprint_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((el) => { el.textContent = dark ? 'Graphite' : 'Vellum'; });
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#151413' : '#f4efe6');
      btn?.setAttribute('aria-pressed', String(dark));
    }
    const saved = localStorage.getItem('blueprint_theme');
    apply(saved ? saved === 'dark' : false);
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }

  function initFlow() {
    const wrap = document.getElementById('bpNodes');
    const detail = document.getElementById('bpNodeDetail');
    const cacheEl = document.getElementById('bpCacheWarm');
    const authEl = document.getElementById('bpAuthOk');
    let selected = 'client';

    function render(traceText) {
      wrap.innerHTML = NODES.map((n) => {
        const cls = ['flow-node', n.id === selected ? 'active' : '', (n.id === 'auth' && !authEl.checked) ? 'blocked' : ''].join(' ');
        return `<button type="button" class="${cls}" data-node="${n.id}"><strong>${n.name}</strong><small>${n.sub}</small></button>`;
      }).join('');
      wrap.querySelectorAll('[data-node]').forEach((b) => b.addEventListener('click', () => { selected = b.dataset.node; render(); }));
      const node = NODES.find((x) => x.id === selected);
      detail.textContent = traceText || `${node.name} (${node.sub})\n${node.detail}`;
    }

    function runTrace() {
      if (!authEl.checked) {
        selected = 'auth';
        render('TRACE ABORTED @ 03 IAM Guard -> HTTP 401 Unauthorized (invalid/expired JWT). Downstream Go & DB protected.');
        return;
      }
      const warm = cacheEl.checked;
      selected = 'data';
      render(warm
        ? 'TRACE OK -> 01 Client -> 02 Gateway (200) -> 03 IAM (PASS) -> 04 Go -> 05 Redis HIT (total ~11ms).'
        : 'TRACE OK -> 01 Client -> 02 Gateway (200) -> 03 IAM (PASS) -> 04 Go -> 05 Postgres IDX + SETEX (total ~64ms).');
    }

    document.getElementById('bpRunTrace')?.addEventListener('click', runTrace);
    [cacheEl, authEl].forEach((e) => e?.addEventListener('change', () => render()));
    render();
    return runTrace;
  }

  function initSpecs() {
    document.getElementById('bpSpecs').innerHTML = SPECS.map(
      ([code, title, stack, desc]) =>
        `<article class="spec-card"><div class="spec-card-top"><span>SPEC ${code}</span><span>VERIFIED</span></div><h3>${title}</h3><p>${desc}</p><div class="spec-meta">${stack}</div></article>`
    ).join('');
  }

  function initTerminal(runTrace) {
    const out = document.getElementById('bpTermOut');
    const input = document.getElementById('bpTermInput');
    function log(cls, html) {
      const d = document.createElement('div'); d.className = `bp-tline ${cls}`; d.innerHTML = html;
      out.appendChild(d); out.scrollTop = out.scrollHeight;
    }
    function run(raw) {
      const cmd = String(raw || '').trim().toLowerCase();
      if (!cmd) return;
      log('cmd', `cad> ${esc(cmd)}`);
      if (cmd === 'clear') { out.innerHTML = ''; return; }
      if (cmd === 'help') { log('out', 'Commands: specs | trace | contact | theme [light|dark|toggle|cyber|dossier|atelier|toon|scraper|unix|blueprint|bento|zine] | clear'); return; }
      if (cmd === 'specs') { log('out', esc(SPECS.map(([c, t, s]) => `${c}  ${t}  [${s}]`).join('\n'))); return; }
      if (cmd === 'trace') { runTrace(); log('out', 'Executed request trace on Sheet A-02.'); return; }
      if (cmd === 'contact') { log('out', 'Santhosh G · slantzer3112@gmail.com · +91 98947 89376 · github.com/Santo-Sandy'); return; }
      if (cmd === 'theme' || cmd.startsWith('theme ')) {
        const res = global.PortfolioThemeBridge?.handleThemeCommand?.(cmd.slice(5).trim());
        log(res?.ok ? 'out' : 'muted', esc(res?.text || 'Theme bridge unavailable.'));
        return;
      }
      log('muted', `Unknown command "${esc(cmd)}". Type <code>help</code>.`);
    }
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { run(input.value); input.value = ''; } });
    document.querySelectorAll('[data-bp-cmd]').forEach((b) => b.addEventListener('click', () => { run(b.dataset.bpCmd); input.focus(); }));
    document.getElementById('bpTermClear')?.addEventListener('click', () => { out.innerHTML = ''; input.focus(); });
  }

  function boot() { initTheme(); initSpecs(); const runTrace = initFlow(); initTerminal(runTrace); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
