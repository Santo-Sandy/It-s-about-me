(function (global) {
  const CARDS = [
    ['01', 'FIELDSYNC', 'Offline-first Flutter queue + conflict resolver'],
    ['02', 'FLEETMATRIX', 'Go microservices + Redis (+45% throughput)'],
    ['03', 'STORELINK', 'Angular 21 & .NET Core (-35% payload)'],
    ['04', 'AGRIMART', 'Flutter + Angular + Node/Express API'],
    ['05', 'FRESHHARVEST', 'Fast Go + PostgreSQL mobile market'],
    ['06', 'ID CARD GEN', 'XLS import → print-ready batch engine'],
    ['07', 'MEDCARE ERP', 'PHP & MySQL hospital billing suite'],
    ['08', 'LETSCHAT', '3rd Place State Android Championship'],
  ];
  function initTheme() {
    const btn = document.getElementById('themeToggle');
    const apply = (dark) => {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#161513' : '#f4efe4');
      try { localStorage.setItem('zine_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((e) => { e.textContent = dark ? 'CHARCOAL' : 'NEWSPRINT'; });
      btn?.setAttribute('aria-pressed', String(dark));
    };
    apply((localStorage.getItem('zine_theme') || 'light') === 'dark');
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }
  function initReplicaLab() {
    let prim = 1, rep = 1;
    const el = document.getElementById('pzState');
    const draw = (msg) => { el.textContent = `PRIMARY: v${prim} | REPLICA: v${rep} | ${msg}`; };
    document.getElementById('pzWrite')?.addEventListener('click', () => { prim += 1; draw('STALE REPLICA (lagging behind primary!)'); });
    document.getElementById('pzReadRep')?.addEventListener('click', () => { draw(rep < prim ? `STALE READ returned v${rep} (expected v${prim})` : `FRESH READ v${rep}`); });
    document.getElementById('pzReadPin')?.addEventListener('click', () => { draw(`PINNED TO PRIMARY -> fresh read v${prim}!`); });
    document.getElementById('pzCatchUp')?.addEventListener('click', () => { rep = prim; draw('REPLICA CAUGHT UP — IN SYNC!'); });
  }
  function boot() {
    initTheme(); initReplicaLab();
    const cardsBox = document.getElementById('pzCards');
    if (cardsBox) {
      cardsBox.innerHTML = CARDS.map(([n, t, d]) => `<div class="pz-card"><small>#${n}</small><h3>${t}</h3><p>${d}</p></div>`).join('');
    }
    const out = document.getElementById('znTermOut');
    const inp = document.getElementById('znTermInput');
    const log = (m) => { const d = document.createElement('div'); d.textContent = m; out.appendChild(d); out.scrollTop = out.scrollHeight; };
    inp?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const v = inp.value.trim(), lo = v.toLowerCase(); inp.value = '';
      if (!v) return;
      log(`zine> ${v}`);
      if (lo === 'clear') { out.innerHTML = ''; return; }
      if (lo === 'help') { log('help | projects | theme <mode|name> | clear'); return; }
      if (lo === 'projects') { log(CARDS.map((x) => `#${x[0]} ${x[1]}`).join(' | ')); return; }
      if (lo === 'theme' || lo.startsWith('theme ')) { log(global.PortfolioThemeBridge?.handleThemeCommand?.(lo.slice(5).trim())?.text || ''); return; }
      log(`nope: ${v}`);
    });
    document.getElementById('znClear')?.addEventListener('click', () => { out.innerHTML = ''; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);
