(function (global) {
  const FILES = {
    'README.md': `# Santhosh G (Santo)\nRole      : Junior Software Engineer @ Kriyatec (Jun 15, 2026 – Present)\nPrior     : Software Engineering Intern @ Kriyatec (Dec 1, 2025 – May 31, 2026)\nLocation  : Gummidipoondi, Tamil Nadu 601201, India\nEducation : M.Sc. Computer Science (84%, 2024–2026)\n            B.Sc. Computer Science (L. N. Govt College, Univ. of Madras)\nAwards    : 1st Place — Inter-College Code Debugging\n            3rd Place — State-Level Android App Championship (LetsChat)\n\nContact:\n  Email    : slantzer3112@gmail.com\n  Phone    : +91 98947 89376\n  GitHub   : https://github.com/Santo-Sandy\n  LinkedIn : https://www.linkedin.com/in/santhosh-g-584398276`,
    'projects.tbl': `ID      | PROJECT                     | STACK                              | OUTCOME\n--------+-----------------------------+------------------------------------+----------------------------------\nPRJ-01  | FieldSync Mobile App        | Flutter, Dart, Riverpod, Hive      | Offline-first sync & conflict engine\nPRJ-02  | FleetMatrix Service Backend | Go, PostgreSQL, Redis, Bun ORM     | +45% throughput w/ IAM RBAC\nPRJ-03  | StoreLink                   | Angular 21, .NET Core, RxJS        | -35% average API payload\nPRJ-04  | AgriMart E-Commerce         | Flutter, Angular 21, Node/Express  | Unified mobile & web APIs\nPRJ-05  | FreshHarvest Marketplace    | Flutter, Go, PostgreSQL, Dio       | Indexed fast mobile catalog\nPRJ-06  | ID Card Batch Generator     | Flutter, Dart, XLS Import          | Automated batch print layouts\nPRJ-07  | MedCare Hospital ERP        | PHP, MySQL, HTML5, CSS3            | Clinic records & billing suite\nPRJ-08  | LetsChat                    | Java, XML, Firebase                | 3rd Place State Championship`,
    'skills.env': `MOBILE="Flutter,Dart,Riverpod,Provider,GoRouter,Dio,Hive,SQLite,Java,XML"\nFRONTEND="Angular 21,TypeScript,JavaScript ES6+,RxJS,Formly,HTML5,CSS3"\nBACKEND="Go,Node.js,Express.js,.NET Core,REST,API Gateway,IAM RBAC,PHP"\nDATA="PostgreSQL,Redis,Bun ORM,MySQL,MongoDB,Firebase,Firestore"\nOPS="Docker,Linux,Git,CI/CD"`,
    'experience.log': `[2026-06-15 -> PRESENT]   Junior Software Engineer @ Kriyatec\n  - Building offline-first Flutter apps, Go microservices, Angular 21 UIs\n  - Redis caching & PostgreSQL query tuning for production APIs\n\n[2025-12-01 -> 2026-05-31] Software Engineering Intern @ Kriyatec (~6 months)\n  - Shipped core mobile/backend modules, REST handlers, and schema migrations`,
    'profile.json': JSON.stringify({
      name: 'Santhosh G', alias: 'Santo', role: 'Junior Software Engineer',
      company: 'Kriyatec', email: 'slantzer3112@gmail.com',
      github: 'https://github.com/Santo-Sandy',
      focus: ['Offline-First Sync', 'Go Microservices', 'Angular 21', 'PostgreSQL/Redis'],
    }, null, 2),
  };

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let activeFile = 'README.md';
  let cacheWarm = false;

  function openFile(name) {
    if (!FILES[name]) return false;
    activeFile = name;
    document.getElementById('uxFilePath').textContent = `~/${name}`;
    document.getElementById('uxFileSize').textContent = `${FILES[name].length} B · UTF-8`;
    document.getElementById('uxViewer').textContent = FILES[name];
    document.querySelectorAll('.ux-file-btn').forEach((b) => b.classList.toggle('active', b.dataset.file === name));
    return true;
  }

  function initTheme() {
    const btn = document.getElementById('themeToggle');
    function apply(dark) {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      try { localStorage.setItem('unix_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((el) => { el.textContent = dark ? 'CRT' : 'TTY'; });
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#120e07' : '#f3ecda');
      btn?.setAttribute('aria-pressed', String(dark));
    }
    const saved = localStorage.getItem('unix_theme');
    apply(saved ? saved === 'dark' : true);
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }

  function initProbe() {
    const out = document.getElementById('uxProbeOut');
    document.getElementById('uxPingBtn')?.addEventListener('click', () => {
      out.textContent = `GET /api/v1/health -> 200 OK\n{ "status": "up", "db": "postgres ok", "cache": "redis ok", "ms": ${4 + Math.floor(Math.random() * 5)} }`;
    });
    document.getElementById('uxCacheBtn')?.addEventListener('click', () => {
      const ms = cacheWarm ? 3 + Math.floor(Math.random() * 3) : 44 + Math.floor(Math.random() * 18);
      out.textContent = cacheWarm
        ? `REDIS HIT profile:v1 (${ms}ms)\nTTL remaining: 58s`
        : `REDIS MISS -> queried Postgres (${ms}ms)\nSETEX profile:v1 60 {...}`;
      cacheWarm = true;
    });
  }

  function initTerminal() {
    const out = document.getElementById('uxTermOut');
    const input = document.getElementById('uxTermInput');
    const history = []; let idx = -1;

    function log(cls, html) {
      const d = document.createElement('div');
      d.className = `ux-line ${cls}`;
      d.innerHTML = html;
      out.appendChild(d);
      out.scrollTop = out.scrollHeight;
    }

    function run(raw) {
      const trimmed = String(raw || '').trim();
      const lower = trimmed.toLowerCase();
      if (!trimmed) return;
      history.push(trimmed); idx = history.length;
      log('cmd', `santo@unix:~$ ${esc(trimmed)}`);

      if (lower === 'clear') { out.innerHTML = ''; return; }
      if (lower === 'help') {
        log('out', esc(`Commands:\n  ls | cat <file> | grep <term> | ping | curl /api/v1/status\n  whoami | date | clear\n  theme [light|dark|toggle|cyber|dossier|atelier|toon|scraper|unix|blueprint|bento|zine]`));
        return;
      }
      if (lower === 'ls') { log('out', Object.keys(FILES).join('   ')); return; }
      if (lower.startsWith('cat ')) {
        const name = Object.keys(FILES).find((k) => k.toLowerCase() === trimmed.slice(4).trim().toLowerCase());
        if (name) { openFile(name); log('out', `Opened ~/${esc(name)} in viewer above.`); }
        else log('err', `cat: ${esc(trimmed.slice(4))}: No such file`);
        return;
      }
      if (lower.startsWith('grep ')) {
        const q = trimmed.slice(5).trim().toLowerCase();
        const hits = [];
        Object.entries(FILES).forEach(([f, txt]) => {
          txt.split('\n').forEach((line, i) => {
            if (line.toLowerCase().includes(q)) hits.push(`${f}:${i + 1}: ${line}`);
          });
        });
        log(hits.length ? 'out' : 'err', hits.length ? esc(hits.slice(0, 10).join('\n')) : `No matches for "${esc(q)}"`);
        return;
      }
      if (lower === 'ping') { log('out', '64 bytes from santo.api: seq=1 ttl=54 time=6.2 ms (OK)'); return; }
      if (lower.startsWith('curl ')) {
        log('out', esc(JSON.stringify({ endpoint: trimmed.slice(5), status: 200, role: 'Junior Software Engineer', cache: cacheWarm ? 'HIT' : 'WARMING' }, null, 2)));
        return;
      }
      if (lower === 'whoami') { log('out', 'santo (uid=1000, role=Junior Software Engineer, host=kriyatec)'); return; }
      if (lower === 'date') { log('out', esc(new Date().toString())); return; }
      if (lower === 'theme' || lower.startsWith('theme ')) {
        const res = global.PortfolioThemeBridge?.handleThemeCommand?.(lower.slice(5).trim());
        log(res?.ok ? 'out' : 'err', esc(res?.text || 'Theme bridge unavailable.'));
        return;
      }
      log('err', `sh: ${esc(trimmed)}: command not found. Try <code>help</code>.`);
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { run(input.value); input.value = ''; }
      else if (e.key === 'ArrowUp' && idx > 0) { e.preventDefault(); input.value = history[--idx]; }
      else if (e.key === 'ArrowDown') { e.preventDefault(); input.value = idx < history.length - 1 ? history[++idx] : (idx = history.length, ''); }
    });
    document.querySelectorAll('[data-ux-cmd]').forEach((b) => b.addEventListener('click', () => { run(b.dataset.uxCmd); input.focus(); }));
    document.getElementById('uxTermClear')?.addEventListener('click', () => { out.innerHTML = ''; input.focus(); });
  }

  function boot() {
    initTheme();
    const list = document.getElementById('uxFiles');
    if (list) {
      list.innerHTML = Object.keys(FILES).map((k) => `<button type="button" class="ux-file-btn" data-file="${k}">&gt; ${k}</button>`).join('');
      list.querySelectorAll('.ux-file-btn').forEach((b) => b.addEventListener('click', () => openFile(b.dataset.file)));
    }
    openFile('README.md');
    initProbe();
    initTerminal();

    const clock = document.getElementById('uxClock');
    const tick = () => {
      if (clock) clock.textContent = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()) + ' IST';
    };
    tick(); setInterval(tick, 1000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
