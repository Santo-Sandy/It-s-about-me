(function (global) {
  const STORIES = [
    ['MOBILE · 01', 'FieldSync Sync Engine', 'Offline-first Flutter queue using Hive/SQLite with deterministic conflict merge.'],
    ['BACKEND · 02', 'FleetMatrix Microservices', 'Go services with IAM RBAC, Redis cache & Postgres (+45% throughput).'],
    ['FULL-STACK · 03', 'StoreLink Operations', 'Angular 21 console & .NET Core DTOs cutting average payload by -35%.'],
    ['COMMERCE · 04', 'AgriMart Platform', 'Flutter + Angular 21 + Node.js/Express unified order & stock pipeline.'],
    ['MARKET · 05', 'FreshHarvest Mobile', 'Fast indexed PostgreSQL catalog served via Go to Dio client.'],
    ['TOOLING · 06', 'ID Card Batch Generator', 'Automated XLS spreadsheet parsing into print-ready batch layouts.'],
    ['ERP · 07', 'MedCare Hospital Suite', 'PHP & MySQL intake, appointments, and clinic billing workflows.'],
    ['AWARD · 08', 'LetsChat Android', 'Java/Firebase messaging app — 3rd Place State Championship winner.'],
  ];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function initTheme() {
    const btn = document.getElementById('themeToggle');
    function apply(dark) {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      try { localStorage.setItem('zine_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((el) => { el.textContent = dark ? 'Ink Dark' : 'Newsprint'; });
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#141312' : '#f5f0e4');
      btn?.setAttribute('aria-pressed', String(dark));
    }
    const saved = localStorage.getItem('zine_theme');
    apply(saved ? saved === 'dark' : false);
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }

  function initLab() {
    const out = document.getElementById('znLabOut');
    const CASES = {
      sync: 'BULLETIN [CONFLICT]: Two offline tablets edited Record X. Last-Write-Wins reconciles on timestamp; Priority Lock preserves Lead edit; Manual Queue halts overwrite.',
      rbac: 'BULLETIN [IAM 403]: Viewer JWT requested DELETE /v1/iam/roles. Missing scope "iam:admin" -> middleware aborted before touching Postgres.',
      cache: 'BULLETIN [CACHE]: Redis HIT returned in ~6ms vs PostgreSQL MISS in ~58ms. Write mutations trigger explicit key invalidation.',
      retry: 'BULLETIN [RETRY]: Transient 503 response retried with exponential backoff (200ms -> 400ms -> 800ms) and surfaced clean rollback UI if exhausted.',
    };
    document.querySelectorAll('[data-zn-case]').forEach((b) => b.addEventListener('click', () => {
      out.textContent = CASES[b.dataset.znCase] || CASES.sync;
    }));
  }

  function initTerminal() {
    const out = document.getElementById('znTermOut');
    const input = document.getElementById('znTermInput');
    function log(cls, html) {
      const d = document.createElement('div'); d.className = `zt-line ${cls}`; d.innerHTML = html;
      out.appendChild(d); out.scrollTop = out.scrollHeight;
    }
    function run(raw) {
      const cmd = String(raw || '').trim().toLowerCase();
      if (!cmd) return;
      log('cmd', `press> ${esc(cmd)}`);
      if (cmd === 'clear') { out.innerHTML = ''; return; }
      if (cmd === 'help') { log('out', 'Commands: headlines | contact | theme [light|dark|toggle|cyber|dossier|atelier|toon|scraper|unix|blueprint|bento|zine] | clear'); return; }
      if (cmd === 'headlines') { log('out', esc(STORIES.map(([k, t]) => `${k} — ${t}`).join('\n'))); return; }
      if (cmd === 'contact') { log('out', 'Santhosh G · slantzer3112@gmail.com · +91 98947 89376 · github.com/Santo-Sandy'); return; }
      if (cmd === 'theme' || cmd.startsWith('theme ')) {
        const res = global.PortfolioThemeBridge?.handleThemeCommand?.(cmd.slice(5).trim());
        log(res?.ok ? 'out' : 'muted', esc(res?.text || 'Theme bridge unavailable.'));
        return;
      }
      log('muted', `Unknown command "${esc(cmd)}". Type <code>help</code>.`);
    }
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { run(input.value); input.value = ''; } });
    document.querySelectorAll('[data-zn-cmd]').forEach((b) => b.addEventListener('click', () => { run(b.dataset.znCmd); input.focus(); }));
    document.getElementById('znTermClear')?.addEventListener('click', () => { out.innerHTML = ''; input.focus(); });
  }

  function boot() {
    initTheme();
    document.getElementById('znProjects').innerHTML = STORIES.map(
      ([k, t, d]) => `<article class="zn-story"><small>${k}</small><h3>${t}</h3><p>${d}</p></article>`
    ).join('');
    initLab();
    initTerminal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
