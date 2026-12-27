(function (global) {
  const PROJS = [
    ['Mobile', 'FieldSync', 'Offline-first Flutter sync engine'],
    ['Backend', 'FleetMatrix', 'Go microservices +45% throughput'],
    ['Full-Stack', 'StoreLink', 'Angular 21 & .NET Core (-35% payload)'],
    ['Commerce', 'AgriMart', 'Flutter + Angular + Node/Express'],
    ['Market', 'FreshHarvest', 'Flutter + Go + indexed Postgres'],
    ['Tooling', 'ID Card Gen', 'Batch XLS-to-print automation'],
    ['ERP', 'MedCare', 'PHP & MySQL hospital suite'],
    ['Award', 'LetsChat', '3rd Place State Android Championship'],
  ];
  function initTheme() {
    const btn = document.getElementById('themeToggle');
    const apply = (dark) => {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#09090b' : '#f1f1f4');
      try { localStorage.setItem('bento_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((e) => { e.textContent = dark ? 'OBSIDIAN' : 'TITANIUM'; });
      btn?.setAttribute('aria-pressed', String(dark));
    };
    apply((localStorage.getItem('bento_theme') || 'dark') === 'dark');
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }
  function initLB() {
    const nodes = [
      { id: 1, name: 'go-node-1', hits: 0, conn: 1, up: true },
      { id: 2, name: 'go-node-2', hits: 0, conn: 3, up: true },
      { id: 3, name: 'go-node-3', hits: 0, conn: 0, up: true },
    ];
    let rr = 0;
    const render = () => {
      const total = Math.max(1, nodes.reduce((s, n) => s + n.hits, 0));
      document.getElementById('lbNodes').innerHTML = nodes.map((n) => `
        <div class="lb-card ${n.up ? '' : 'down'}">
          <b>${n.name} ${n.up ? '● UP' : '○ DOWN'}</b>
          <div class="lb-bar"><div style="width:${Math.round((n.hits/total)*100)}%"></div></div>
          <small>Hits: ${n.hits} · Conns: ${n.conn}</small>
        </div>`).join('');
    };
    const send = () => {
      const alive = nodes.filter((n) => n.up);
      if (!alive.length) return;
      const algo = document.getElementById('lbAlgo').value;
      document.getElementById('lbAlgoBadge').textContent = algo === 'rr' ? 'ROUND-ROBIN' : 'LEAST-CONN';
      let pick;
      if (algo === 'rr') { pick = alive[rr % alive.length]; rr += 1; }
      else { pick = alive.reduce((a, b) => (b.conn < a.conn ? b : a)); }
      pick.hits += 1; pick.conn += 1; render();
      setTimeout(() => { pick.conn = Math.max(0, pick.conn - 1); render(); }, 900);
    };
    document.getElementById('lbFire')?.addEventListener('click', send);
    document.getElementById('lbBurst')?.addEventListener('click', () => { for (let i = 0; i < 6; i++) send(); });
    document.getElementById('lbDown')?.addEventListener('click', () => { nodes[1].up = !nodes[1].up; render(); });
    render();
    return send;
  }
  function boot() {
    initTheme();
    document.getElementById('bnProjects').innerHTML = PROJS.map(([d, t, s]) => `<div class="p-card"><small>${d}</small><b>${t}</b><span>${s}</span></div>`).join('');
    const send = initLB();
    const out = document.getElementById('bnTermOut');
    const inp = document.getElementById('bnTermInput');
    const log = (m) => { const d = document.createElement('div'); d.textContent = m; out.appendChild(d); out.scrollTop = out.scrollHeight; };
    inp?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const v = inp.value.trim(), lo = v.toLowerCase(); inp.value = '';
      if (!v) return;
      log(`ti$ ${v}`);
      if (lo === 'clear') { out.innerHTML = ''; return; }
      if (lo === 'help') { log('help | lb | contact | theme <mode|name> | clear'); return; }
      if (lo === 'lb') { send(); log('Dispatched request through load balancer.'); return; }
      if (lo === 'contact') { log('slantzer3112@gmail.com | +91 98947 89376'); return; }
      if (lo === 'theme' || lo.startsWith('theme ')) { log(global.PortfolioThemeBridge?.handleThemeCommand?.(lo.slice(5).trim())?.text || ''); return; }
      log(`unknown: ${v}`);
    });
    document.getElementById('bnClear')?.addEventListener('click', () => { out.innerHTML = ''; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);
