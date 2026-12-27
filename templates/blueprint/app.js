(function (global) {
  const STEPS = [
    ['order', '01 Order Svc', 'Create pending'],
    ['pay', '02 Payment Svc', 'Authorize charge'],
    ['inv', '03 Inventory Svc', 'Reserve stock'],
    ['dsp', '04 Dispatch Svc', 'Assign courier'],
  ];
  const SPECS = [
    ['A-1', 'FieldSync Mobile', 'Flutter · Riverpod · Hive'],
    ['A-2', 'FleetMatrix Backend', 'Go · Redis · Postgres'],
    ['A-3', 'StoreLink', 'Angular 21 · .NET Core'],
    ['A-4', 'AgriMart Commerce', 'Flutter · Node · Postgres'],
    ['A-5', 'FreshHarvest', 'Flutter · Go · Dio'],
    ['A-6', 'ID Card Batch Gen', 'Flutter · XLS Import'],
    ['A-7', 'MedCare Hospital ERP', 'PHP · MySQL'],
    ['A-8', 'LetsChat', 'Java · Firebase (3rd State)'],
  ];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function initTheme() {
    const btn = document.getElementById('themeToggle');
    const apply = (dark) => {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0a2b4c' : '#e8f1fa');
      try { localStorage.setItem('blueprint_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((e) => { e.textContent = dark ? 'CYANOTYPE' : 'DRAFT WHITE'; });
      btn?.setAttribute('aria-pressed', String(dark));
    };
    apply((localStorage.getItem('blueprint_theme') || 'dark') === 'dark');
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }

  function initSaga() {
    const wrap = document.getElementById('bpSagaNodes');
    const log = document.getElementById('bpSagaLog');
    const draw = (states = {}) => {
      wrap.innerHTML = STEPS.map(([id, title, sub]) => {
        const st = states[id] || '';
        const lbl = st === 'ok' ? 'COMMITTED' : st === 'fail' ? 'FAILED' : st === 'comp' ? 'ROLLED BACK' : sub;
        return `<div class="sg-node ${st}"><b>${title}</b><small>${lbl}</small></div>`;
      }).join('');
    };
    const run = () => {
      const fail = document.querySelector('input[name="sagaFail"]:checked')?.value || 'none';
      if (fail === 'none') {
        draw({ order: 'ok', pay: 'ok', inv: 'ok', dsp: 'ok' });
        log.textContent = 'SAGA COMMIT:\n[OK] order.created -> [OK] payment.authorized -> [OK] inventory.reserved -> [OK] dispatch.scheduled.';
      } else if (fail === 'inv') {
        draw({ order: 'comp', pay: 'comp', inv: 'fail' });
        log.textContent = 'SAGA COMPENSATE:\n[OK] order.created -> [OK] payment.authorized -> [ERR] inventory.out_of_stock\n  ↺ compensate payment.refund() -> compensate order.cancel()';
      } else {
        draw({ order: 'comp', pay: 'comp', inv: 'comp', dsp: 'fail' });
        log.textContent = 'SAGA COMPENSATE:\n[OK] order -> [OK] payment -> [OK] inventory -> [ERR] courier_unavailable\n  ↺ compensate inventory.release() -> payment.refund() -> order.cancel()';
      }
    };
    draw();
    document.getElementById('bpRunSaga')?.addEventListener('click', run);
    return run;
  }

  function boot() {
    initTheme();
    document.getElementById('bpList').innerHTML = SPECS.map(([c, t, s]) => `<div class="bp-item"><b>${c} ${t}</b><span>${s}</span></div>`).join('');
    const runSaga = initSaga();
    const out = document.getElementById('bpTermOut');
    const inp = document.getElementById('bpTermInput');
    const print = (m) => { const d = document.createElement('div'); d.className = 'bt'; d.textContent = m; out.appendChild(d); out.scrollTop = out.scrollHeight; };
    inp?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const v = inp.value.trim(), lo = v.toLowerCase(); inp.value = '';
      if (!v) return;
      print(`dwg> ${v}`);
      if (lo === 'clear') { out.innerHTML = ''; return; }
      if (lo === 'help') { print('help | saga | specs | theme <mode|name> | clear'); return; }
      if (lo === 'saga') { runSaga(); print('Executed distributed saga trace on Sheet 02.'); return; }
      if (lo === 'specs') { print(SPECS.map((x) => x.join(' · ')).join('\n')); return; }
      if (lo === 'theme' || lo.startsWith('theme ')) {
        const r = global.PortfolioThemeBridge?.handleThemeCommand?.(lo.slice(5).trim());
        print(r?.text || 'Theme bridge unavailable.'); return;
      }
      print(`unknown: ${v}`);
    });
    document.getElementById('bpClear')?.addEventListener('click', () => { out.innerHTML = ''; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);
