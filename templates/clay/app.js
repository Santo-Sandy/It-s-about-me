(function () {
  const PROJECTS = [
    { name: 'FieldSync Mobile', stack: 'Flutter · Hive · Riverpod', desc: 'Offline-first mobile field workflow app with delta sync and conflict resolution.', gain: 'Zero dropped field writes' },
    { name: 'FleetMatrix Backend', stack: 'Go · PostgreSQL · Redis', desc: 'Service dispatch API with indexed queries, Redis caching, and clean boundaries.', gain: '+45% throughput' },
    { name: 'StoreLink', stack: 'Angular 21 · .NET Core', desc: 'Enterprise admin portal trimmed via reactive forms and lean REST DTOs.', gain: '-35% payload size' },
    { name: 'AgriMart Platform', stack: 'Flutter · Angular · Node · PG', desc: 'Direct B2B/B2C farm commerce platform with transactional inventory locking.', gain: 'Unified mobile + web' },
    { name: 'FreshHarvest', stack: 'Flutter · Go · PostgreSQL', desc: 'Commerce client and low-latency Go REST services with SQL caching.', gain: 'Real-time inventory' },
    { name: 'ID Card Batch Gen', stack: 'Flutter · XLS Parser', desc: 'Batch automation tool parsing spreadsheets into print-ready ID card layouts.', gain: 'Batch automated' },
    { name: 'MedCare Hospital ERP', stack: 'PHP · MySQL · Auth', desc: 'Normalized relational healthcare system for patients and hospital records.', gain: 'FK data integrity' },
    { name: 'LetsChat', stack: 'Java · XML · Firebase', desc: 'Championship-winning native Android real-time messenger with offline queue.', gain: '3rd Place State Award' },
  ];

  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const toggleLabel = toggleBtn?.querySelector('[data-theme-label]');

  function applyMode(dark) {
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(dark));
    if (toggleLabel) toggleLabel.textContent = dark ? 'Plum' : 'Peach';
    try { localStorage.setItem('clay_theme', dark ? 'dark' : 'light'); } catch (_) {}
  }

  let initialDark = false;
  try {
    const q = new URLSearchParams(location.search).get('theme');
    const saved = localStorage.getItem('clay_theme') || localStorage.getItem('portfolio_theme');
    initialDark = q ? q === 'dark' : saved === 'dark';
  } catch (_) {}
  applyMode(initialDark);
  toggleBtn?.addEventListener('click', () => applyMode(root.getAttribute('data-theme') !== 'dark'));

  // Render projects
  const projBox = document.getElementById('clayProjects');
  if (projBox) {
    projBox.innerHTML = PROJECTS.map((p) => (
      `<article class="proj-clay"><span class="tag">${p.stack}</span><h3>${p.name}</h3><p>${p.desc}</p><span class="gain">${p.gain}</span></article>`
    )).join('');
  }

  // SQL EXPLAIN ANALYZE Lab
  const rowsSel = document.getElementById('sqlRows');
  const idxSel = document.getElementById('sqlIndex');
  const predSel = document.getElementById('sqlLimit');
  const planOut = document.getElementById('sqlPlanOut');
  const barsOut = document.getElementById('sqlBars');
  const noteOut = document.getElementById('sqlNote');
  const speedBadge = document.getElementById('sqlSpeedBadge');

  function fmt(n) {
    return n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : String(n);
  }

  function computePlan(rows, idx, pred) {
    const scale = rows / 10000;
    const baseMs = Number((4.8 * scale * (pred === 'count' ? 1.15 : 1)).toFixed(1));
    const basePages = Math.round(rows * 0.032);
    if (idx === 'none') {
      return {
        node: 'Seq Scan on jobs',
        ms: baseMs,
        baseMs,
        pages: basePages,
        cost: `0.00..${(basePages * 1.45).toFixed(0)}`,
        note: `Scans all ${fmt(rows)} rows (${fmt(basePages)} shared buffer pages) and sorts in memory.`,
      };
    }
    if (idx === 'single') {
      const ms = Number((Math.max(1.4, baseMs * 0.28)).toFixed(1));
      const pages = Math.max(42, Math.round(basePages * 0.19));
      return {
        node: 'Bitmap Heap Scan via idx_jobs_status',
        ms,
        baseMs,
        pages,
        cost: `18.4..${(pages * 2.1).toFixed(0)}`,
        note: 'Filters status first, still visits many tenant heap pages and re-sorts created_at.',
      };
    }
    const ms = Number((Math.max(0.3, 0.32 + Math.log10(rows) * 0.16)).toFixed(2));
    const pages = pred === 'count' ? Math.max(5, Math.round(Math.log10(rows) * 4)) : Math.max(8, Math.round(Math.log10(rows) * 6));
    return {
      node: pred === 'count' ? 'Index Only Scan using idx_jobs_tenant_status_created' : 'Index Scan using idx_jobs_tenant_status_created',
      ms,
      baseMs,
      pages,
      cost: `0.42..${(pages * 1.6).toFixed(1)}`,
      note: 'Composite key satisfies equality (tenant_id, status) and pre-sorted DESC range with heap-free reads.',
    };
  }

  function renderSql() {
    if (!rowsSel || !idxSel || !predSel) return;
    const rows = Number(rowsSel.value);
    const idx = idxSel.value;
    const pred = predSel.value;
    const cur = computePlan(rows, idx, pred);
    const speedup = (cur.baseMs / cur.ms).toFixed(cur.baseMs / cur.ms >= 10 ? 0 : 1);
    const query =
      pred === 'count'
        ? "SELECT COUNT(*) FROM jobs\nWHERE tenant_id = 42 AND status = 'open';"
        : pred === 'range'
        ? "SELECT id, title, created_at FROM jobs\nWHERE tenant_id = 42 AND status = 'open'\n  AND created_at >= NOW() - INTERVAL '7 days'\nORDER BY created_at DESC LIMIT 50;"
        : "SELECT id, title, created_at FROM jobs\nWHERE tenant_id = 42 AND status = 'open'\nORDER BY created_at DESC LIMIT 50;";
    const planText =
      `${query}\n\nEXPLAIN (ANALYZE, BUFFERS)\n-> ${cur.node}\n` +
      `   cost=${cur.cost}  rows=${pred === 'count' ? 1 : 50}\n` +
      `   Buffers: shared hit=${cur.pages}\n` +
      `   Execution Time: ${cur.ms} ms (vs ${cur.baseMs} ms seq scan)`;

    if (planOut) planOut.textContent = planText;
    if (speedBadge) speedBadge.textContent = `${speedup}× faster`;
    if (noteOut) noteOut.textContent = cur.note;
    if (barsOut) {
      const seqPct = 100;
      const curPct = Math.max(3, Math.round((cur.ms / cur.baseMs) * 100));
      const pgPct = Math.max(3, Math.round((cur.pages / Math.round(rows * 0.032)) * 100));
      barsOut.innerHTML =
        `<div class="bar-row"><div class="bar-top"><span>Seq Scan Baseline</span><span>${cur.baseMs} ms</span></div><div class="bar-track"><div class="bar-fill" style="width:${seqPct}%"></div></div></div>` +
        `<div class="bar-row"><div class="bar-top"><span>Selected Strategy</span><span>${cur.ms} ms</span></div><div class="bar-track"><div class="bar-fill ${idx === 'composite' ? 'fast' : ''}" style="width:${curPct}%"></div></div></div>` +
        `<div class="bar-row"><div class="bar-top"><span>Buffer Pages Read</span><span>${cur.pages} pages</span></div><div class="bar-track"><div class="bar-fill ${idx === 'composite' ? 'fast' : ''}" style="width:${pgPct}%"></div></div></div>`;
    }
  }

  [rowsSel, idxSel, predSel].forEach((el) => el?.addEventListener('change', renderSql));
  renderSql();

  // Interactive Terminal
  const termOut = document.getElementById('clayTermOut');
  const termIn = document.getElementById('clayTermInput');

  function appendLine(text, cls = '') {
    if (!termOut) return;
    const div = document.createElement('div');
    div.className = `term-line ${cls}`;
    div.textContent = text;
    termOut.appendChild(div);
    termOut.scrollTop = termOut.scrollHeight;
  }

  function runCmd(raw) {
    const line = String(raw || '').trim();
    if (!line) return;
    appendLine(`clay$ ${line}`, 'cmd');
    const [head, ...rest] = line.split(/\s+/);
    const cmd = head.toLowerCase();
    const arg = rest.join(' ');
    if (cmd === 'clear') { termOut.innerHTML = ''; return; }
    if (cmd === 'help') {
      appendLine('Commands: help | sql | projects | contact | about | clear | theme <mode|template>');
      return;
    }
    if (cmd === 'about') {
      appendLine('Santhosh G (Santo) — Junior Software Engineer @ Kriyatec. Go, PostgreSQL, Redis, Flutter, Angular.');
      return;
    }
    if (cmd === 'contact') {
      appendLine('slantzer3112@gmail.com | +91 98947 89376 | github.com/Santo-Sandy');
      return;
    }
    if (cmd === 'projects') {
      appendLine(PROJECTS.map((p) => `• ${p.name} (${p.gain})`).join('\n'));
      return;
    }
    if (cmd === 'sql') {
      const c = computePlan(Number(rowsSel.value), idxSel.value, predSel.value);
      appendLine(`${c.node} -> ${c.ms} ms, ${c.pages} shared hits (baseline ${c.baseMs} ms).`);
      return;
    }
    if (cmd === 'theme') {
      const res = window.PortfolioThemeBridge?.handleThemeCommand(arg);
      appendLine(res ? res.text : 'Theme bridge unavailable.');
      return;
    }
    appendLine(`Unknown command "${cmd}". Type help.`);
  }

  termIn?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      runCmd(termIn.value);
      termIn.value = '';
    }
  });
  document.getElementById('clayClear')?.addEventListener('click', () => { if (termOut) termOut.innerHTML = ''; });
  document.querySelectorAll('[data-clay-cmd]').forEach((b) => {
    b.addEventListener('click', () => runCmd(b.getAttribute('data-clay-cmd')));
  });
})();
