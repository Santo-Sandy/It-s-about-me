(function (global) {
  const PROJECTS = [
    ['FieldSync Mobile', 'Mobile', 'Flutter · Hive · Conflict resolution', 'https://github.com/Santo-Sandy'],
    ['FleetMatrix Backend', 'Backend', 'Go · Redis · PostgreSQL (+45%)', 'https://github.com/Santo-Sandy'],
    ['StoreLink', 'Full-Stack', 'Angular 21 · .NET Core (-35% payload)', 'https://github.com/Santo-Sandy'],
    ['AgriMart Commerce', 'Full-Stack', 'Flutter · Angular · Node/Express', 'https://github.com/Santo-Sandy'],
    ['FreshHarvest', 'Mobile + Go', 'Flutter · Go · Indexed Postgres', 'https://github.com/Santo-Sandy'],
    ['ID Card Batch Gen', 'Tooling', 'Flutter · XLS batch layouts', 'https://github.com/Santo-Sandy'],
    ['MedCare Hospital ERP', 'Web ERP', 'PHP · MySQL · Billing suite', 'https://github.com/Santo-Sandy'],
    ['LetsChat', 'Android', 'Java · Firebase · 3rd State Award', 'https://github.com/Santo-Sandy/LetsChat'],
  ];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function initTheme() {
    const btn = document.getElementById('themeToggle');
    function apply(dark) {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      try { localStorage.setItem('bento_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((el) => { el.textContent = dark ? 'Obsidian' : 'Stone'; });
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#121212' : '#f4f2ee');
      btn?.setAttribute('aria-pressed', String(dark));
    }
    const saved = localStorage.getItem('bento_theme');
    apply(saved ? saved === 'dark' : false);
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }

  function renderProjects(q = '') {
    const clean = q.trim().toLowerCase();
    const list = PROJECTS.filter(([t, d, s]) => !clean || `${t} ${d} ${s}`.toLowerCase().includes(clean));
    document.getElementById('bnProjects').innerHTML = list.map(
      ([t, d, s, u]) => `<a class="bn-proj" href="${u}" target="_blank" rel="noopener noreferrer"><small>${d}</small><strong>${t}</strong><span>${s}</span></a>`
    ).join('');
    document.getElementById('bnCount').textContent = `${list.length} / ${PROJECTS.length}`;
  }

  function initLabs() {
    const badge = document.getElementById('bnLabBadge');
    const bar = document.getElementById('bnBar');
    const text = document.getElementById('bnLabText');
    document.getElementById('bnApiWarm')?.addEventListener('click', () => {
      badge.textContent = '200 HIT · 6ms'; bar.style.width = '12%';
      text.textContent = 'Redis cache HIT served profile payload in 6ms (no DB round-trip).';
    });
    document.getElementById('bnApiCold')?.addEventListener('click', () => {
      badge.textContent = '200 DB · 58ms'; bar.style.width = '76%';
      text.textContent = 'Cache MISS hit indexed PostgreSQL replica in 58ms, then warmed Redis (TTL 60s).';
    });
    document.getElementById('bnRateTest')?.addEventListener('click', () => {
      badge.textContent = 'HTTP 429'; bar.style.width = '100%';
      text.textContent = 'Burst limit exceeded token bucket — returned HTTP 429 with Retry-After: 1s.';
    });

    let debounceTimer = null;
    document.getElementById('bnFilter')?.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        renderProjects(e.target.value);
        badge.textContent = 'DEBOUNCED';
        bar.style.width = '24%';
        text.textContent = `Filtered grid after 220ms debounce for "${e.target.value.trim() || '*'}".`;
      }, 220);
    });
  }

  function initTerminal() {
    const out = document.getElementById('bnTermOut');
    const input = document.getElementById('bnTermInput');
    function log(cls, html) {
      const d = document.createElement('div'); d.className = `bt-line ${cls}`; d.innerHTML = html;
      out.appendChild(d); out.scrollTop = out.scrollHeight;
    }
    function run(raw) {
      const cmd = String(raw || '').trim().toLowerCase();
      if (!cmd) return;
      log('cmd', `bento$ ${esc(cmd)}`);
      if (cmd === 'clear') { out.innerHTML = ''; return; }
      if (cmd === 'help') { log('out', 'Commands: stack | experience | contact | theme [light|dark|toggle|cyber|dossier|atelier|toon|scraper|unix|blueprint|bento|zine] | clear'); return; }
      if (cmd === 'stack') { log('out', 'Flutter, Dart, Go, Angular 21, TypeScript, Node.js, .NET Core, PostgreSQL, Redis, Bun ORM, Docker'); return; }
      if (cmd === 'experience') { log('out', 'Junior Software Engineer @ Kriyatec (Jun 2026–Present) | Intern @ Kriyatec (Dec 2025–May 2026)'); return; }
      if (cmd === 'contact') { log('out', 'slantzer3112@gmail.com | +91 98947 89376 | github.com/Santo-Sandy'); return; }
      if (cmd === 'theme' || cmd.startsWith('theme ')) {
        const res = global.PortfolioThemeBridge?.handleThemeCommand?.(cmd.slice(5).trim());
        log(res?.ok ? 'out' : 'muted', esc(res?.text || 'Theme bridge unavailable.'));
        return;
      }
      log('muted', `Unknown command "${esc(cmd)}". Try <code>help</code>.`);
    }
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { run(input.value); input.value = ''; } });
    document.querySelectorAll('[data-bn-cmd]').forEach((b) => b.addEventListener('click', () => { run(b.dataset.bnCmd); input.focus(); }));
    document.getElementById('bnTermClear')?.addEventListener('click', () => { out.innerHTML = ''; input.focus(); });
  }

  function boot() {
    initTheme(); renderProjects(''); initLabs(); initTerminal();
    const tick = () => {
      const el = document.getElementById('bnClock');
      if (el) el.textContent = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()) + ' IST';
    };
    tick(); setInterval(tick, 30000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
