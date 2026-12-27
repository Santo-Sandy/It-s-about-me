(function (global) {
  const FILES = {
    'projects.tbl': `ID     | SYSTEM                 | STACK\n-------+------------------------+-------------------------------\nPRJ-01 | FieldSync Mobile       | Flutter, Riverpod, Hive/SQLite\nPRJ-02 | FleetMatrix Backend    | Go, Redis, Postgres (+45%)\nPRJ-03 | StoreLink              | Angular 21, .NET Core (-35%)\nPRJ-04 | AgriMart E-Commerce    | Flutter, Angular, Node/Express\nPRJ-05 | FreshHarvest           | Flutter, Go, Postgres\nPRJ-06 | ID Card Batch Gen      | Flutter, XLS Import\nPRJ-07 | MedCare Hospital ERP   | PHP, MySQL\nPRJ-08 | LetsChat               | Java, Firebase (3rd State)`,
    'skills.env': `BACKEND="Go,Node.js,Express.js,.NET Core,REST,IAM RBAC,Redis,PostgreSQL,Bun ORM"\nMOBILE="Flutter,Dart,Riverpod,Hive,SQLite,Offline-First Sync,Java/XML"\nFRONTEND="Angular 21,TypeScript,RxJS,Formly,HTML5,CSS3"\nOPS="Docker,Linux,Git,API Gateway,Idempotency,DLQ Workers"`,
    'career.log': `[2026-06-15..NOW]  Junior Software Engineer @ Kriyatec\n[2025-12-01..05-31] Software Engineering Intern @ Kriyatec\n[2024..2026]       M.Sc. Computer Science (84%)\n[2021..2024]       B.Sc. Computer Science (Univ. of Madras)`,
    'contact.vcf': `FN:Santhosh G (Santo)\nEMAIL:slantzer3112@gmail.com\nTEL:+91 98947 89376\nGITHUB:https://github.com/Santo-Sandy`,
  };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function openFile(name) {
    if (!FILES[name]) return;
    document.getElementById('uxFilePath').textContent = name;
    document.getElementById('uxViewer').textContent = FILES[name];
    document.querySelectorAll('.ux-file-btn').forEach((b) => b.classList.toggle('active', b.dataset.file === name));
  }

  function initTheme() {
    const btn = document.getElementById('themeToggle');
    function apply(dark) {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#040d08' : '#e7f0ea');
      try { localStorage.setItem('unix_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((e) => { e.textContent = dark ? 'PHOSPHOR' : 'PAPER'; });
      btn?.setAttribute('aria-pressed', String(dark));
    }
    apply((localStorage.getItem('unix_theme') || 'dark') === 'dark');
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }

  function initWebhookLab() {
    const logBox = document.getElementById('uxWebhookLog');
    const stat = document.getElementById('uxStat');
    let lastKey = 'idk_9001', seq = 9001, proc = 0, dup = 0, dlq = [];
    const seen = new Set();
    const sync = () => {
      document.getElementById('mProc').textContent = String(proc);
      document.getElementById('mDup').textContent = String(dup);
      document.getElementById('mDlq').textContent = String(dlq.length);
    };
    const push = (txt, cls = '') => {
      const d = document.createElement('div'); d.className = `lg ${cls}`; d.textContent = txt;
      logBox.prepend(d); while (logBox.children.length > 10) logBox.lastChild.remove();
    };
    document.getElementById('uxSendNew')?.addEventListener('click', () => {
      lastKey = `idk_${++seq}`; seen.add(lastKey); proc += 1; stat.textContent = '201 PROCESSED';
      push(`[201] key=${lastKey} locked in Redis SET NX -> DB transaction committed.`); sync();
    });
    document.getElementById('uxSendDup')?.addEventListener('click', () => {
      if (!seen.has(lastKey)) seen.add(lastKey);
      dup += 1; stat.textContent = '200 DEDUPED';
      push(`[200] REPLAY key=${lastKey} detected -> skipped duplicate side-effect!`, 'dup'); sync();
    });
    document.getElementById('uxSendFail')?.addEventListener('click', () => {
      const k = `bad_${++seq}`; dlq.push(k); stat.textContent = 'DLQ ENQUEUED';
      push(`[500->DLQ] key=${k} failed 3 retries -> parked in dead-letter queue.`, 'err'); sync();
    });
    document.getElementById('uxDrainDlq')?.addEventListener('click', () => {
      if (!dlq.length) { push('> DLQ empty — nothing to replay.'); return; }
      const n = dlq.length; proc += n; dlq = []; stat.textContent = `RECOVERED ${n}`;
      push(`[OK] Drained ${n} dead-letter job(s) after schema patch.`); sync();
    });
  }

  function initShell() {
    const out = document.getElementById('uxTermOut');
    const input = document.getElementById('uxTermInput');
    const log = (cls, html) => { const d = document.createElement('div'); d.className = `ux-line ${cls}`; d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; };
    const run = (raw) => {
      const cmd = String(raw || '').trim(), lo = cmd.toLowerCase();
      if (!cmd) return;
      log('cmd', `santo@tty0$ ${esc(cmd)}`);
      if (lo === 'clear') { out.innerHTML = ''; return; }
      if (lo === 'help') { log('', 'Commands: ls | cat <file> | grep <term> | backend | theme <mode|name> | clear'); return; }
      if (lo === 'ls') { log('', Object.keys(FILES).join('  ')); return; }
      if (lo === 'backend') { log('', 'Backend Proof: Idempotent webhooks (Redis SET NX), DLQ workers, Go microservices (+45%), PostgreSQL indexing, IAM RBAC.'); return; }
      if (lo.startsWith('cat ')) {
        const f = Object.keys(FILES).find((k) => k.toLowerCase() === lo.slice(4).trim());
        if (f) { openFile(f); log('', `Loaded ${esc(f)} into pane 03.`); } else log('err', 'File not found.');
        return;
      }
      if (lo.startsWith('grep ')) {
        const q = lo.slice(5).trim();
        const m = [];
        Object.entries(FILES).forEach(([k, v]) => v.split('\n').forEach((l) => { if (l.toLowerCase().includes(q)) m.push(`${k}: ${l}`); }));
        log(m.length ? '' : 'err', esc(m.slice(0, 8).join('\n') || 'No match'));
        return;
      }
      if (lo === 'theme' || lo.startsWith('theme ')) {
        const r = global.PortfolioThemeBridge?.handleThemeCommand?.(lo.slice(5).trim());
        log(r?.ok ? '' : 'err', esc(r?.text || 'Theme bridge unavailable.'));
        return;
      }
      log('err', `unknown: ${esc(cmd)} (try help)`);
    };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { run(input.value); input.value = ''; } });
    document.querySelectorAll('[data-ux-cmd]').forEach((b) => b.addEventListener('click', () => { run(b.dataset.uxCmd); input.focus(); }));
    document.getElementById('uxTermClear')?.addEventListener('click', () => { out.innerHTML = ''; });
  }

  function boot() {
    initTheme(); initWebhookLab(); initShell();
    const list = document.getElementById('uxFiles');
    list.innerHTML = Object.keys(FILES).map((k) => `<button type="button" class="ux-file-btn" data-file="${k}">${k}</button>`).join('');
    list.querySelectorAll('.ux-file-btn').forEach((b) => b.addEventListener('click', () => openFile(b.dataset.file)));
    openFile('projects.tbl');
    const tick = () => {
      document.getElementById('uxClock').textContent = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()) + ' IST';
      [[1,28,68],[2,12,34],[3,42,76],[4,15,48]].forEach(([i,lo,hi]) => {
        const v = lo + Math.floor(Math.random()*(hi-lo));
        document.getElementById(`hb${i}`).style.width = `${v}%`;
        document.getElementById(`hv${i}`).textContent = `${v}%`;
      });
    };
    tick(); setInterval(tick, 1800);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);
