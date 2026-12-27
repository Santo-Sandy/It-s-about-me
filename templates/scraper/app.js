/**
 * Structured Easy-Scraper Portfolio controller:
 * Renders semantic HTML tables, generates live JSON / Markdown / CSV payloads,
 * supports filtering, copy/download exports, theme toggle, and Scraper CLI terminal.
 */
(function (global) {
  const DATA = {
    schema: 'https://schema.org/Person',
    profile: {
      name: 'Santhosh G',
      alias: 'Santo',
      role: 'Junior Software Engineer',
      company: 'Kriyatec',
      current_period: 'Jun 15, 2026 – Present',
      prior_role: 'Software Engineering Intern',
      prior_period: 'Dec 1, 2025 – May 31, 2026',
      location: 'Gummidipoondi, Tamil Nadu 601201, India',
      email: 'slantzer3112@gmail.com',
      phone: '+91 98947 89376',
      github: 'https://github.com/Santo-Sandy',
      linkedin: 'https://www.linkedin.com/in/santhosh-g-584398276',
    },
    education_and_awards: [
      { type: 'Education', record: 'M.Sc. Computer Science', org: 'University of Madras affiliated college', result: '2024 – 2026 · 84%' },
      { type: 'Education', record: 'B.Sc. Computer Science', org: 'L. N. Government College, Univ. of Madras', result: 'Completed Jun 2024' },
      { type: 'Award', record: '1st Place — Code Debugging Competition', org: 'Inter-College Technical Event', result: 'Winner' },
      { type: 'Award', record: '3rd Place — Android App Championship', org: 'State-Level Championship (LetsChat)', result: '3rd Place' },
    ],
    projects: [
      { id: 'PRJ-01', title: 'FieldSync Mobile Application', domain: 'Mobile', stack: ['Flutter', 'Dart', 'Riverpod', 'Hive/SQLite'], outcome: 'Offline-first sync engine with conflict resolution', repo: 'https://github.com/Santo-Sandy' },
      { id: 'PRJ-02', title: 'FleetMatrix Service Backend', domain: 'Backend', stack: ['Go', 'PostgreSQL', 'Redis', 'Bun ORM', 'IAM RBAC'], outcome: '+45% request throughput via Go microservices & caching', repo: 'https://github.com/Santo-Sandy' },
      { id: 'PRJ-03', title: 'StoreLink', domain: 'Full-Stack', stack: ['Angular 21', 'TypeScript', '.NET Core', 'RxJS'], outcome: '-35% average API payload size', repo: 'https://github.com/Santo-Sandy' },
      { id: 'PRJ-04', title: 'AgriMart E-Commerce Platform', domain: 'Full-Stack', stack: ['Flutter', 'Angular 21', 'Node.js', 'Express.js', 'PostgreSQL'], outcome: 'Unified mobile & web commerce APIs', repo: 'https://github.com/Santo-Sandy' },
      { id: 'PRJ-05', title: 'FreshHarvest Marketplace', domain: 'Mobile + Go', stack: ['Flutter', 'Go', 'PostgreSQL', 'Dio'], outcome: 'Low-latency produce catalog on mobile', repo: 'https://github.com/Santo-Sandy' },
      { id: 'PRJ-06', title: 'ID Card Batch Generator', domain: 'Mobile/Tool', stack: ['Flutter', 'Dart', 'XLS Import'], outcome: 'Automated batch print layout generation', repo: 'https://github.com/Santo-Sandy' },
      { id: 'PRJ-07', title: 'MedCare Hospital ERP', domain: 'Web ERP', stack: ['PHP', 'MySQL', 'HTML5', 'CSS3'], outcome: 'Centralized patient, appointment & billing workflows', repo: 'https://github.com/Santo-Sandy' },
      { id: 'PRJ-08', title: 'LetsChat', domain: 'Android', stack: ['Java', 'XML', 'Firebase'], outcome: '3rd Place State-Level Android App Championship', repo: 'https://github.com/Santo-Sandy/LetsChat' },
    ],
    skills: {
      mobile: ['Flutter', 'Dart', 'Riverpod', 'Provider', 'GoRouter', 'Dio', 'Hive/SQLite', 'Offline-First', 'Java/XML'],
      frontend: ['Angular 21', 'TypeScript', 'JavaScript ES6+', 'RxJS', 'Formly', 'HTML5', 'CSS3'],
      backend: ['Go (Golang)', 'Node.js', 'Express.js', '.NET Core', 'REST APIs', 'API Gateway', 'IAM RBAC', 'PHP'],
      data_and_ops: ['PostgreSQL', 'Redis', 'Bun ORM', 'MySQL', 'MongoDB', 'Firebase', 'Firestore', 'Docker', 'Linux', 'Git'],
    },
  };

  let activeFormat = 'html';
  let toastTimer = null;

  const esc = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function toast(msg) {
    const el = document.getElementById('scToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function toJSON() {
    return JSON.stringify(DATA, null, 2);
  }

  function toMarkdown() {
    const p = DATA.profile;
    const lines = [
      `# ${p.name} (${p.alias})`,
      `**${p.role}** at **${p.company}** (${p.current_period})  `,
      `Prior: ${p.prior_role} at ${p.company} (${p.prior_period})`,
      ``,
      `## Contact`,
      `- Email: ${p.email}`,
      `- Phone: ${p.phone}`,
      `- Location: ${p.location}`,
      `- GitHub: ${p.github}`,
      `- LinkedIn: ${p.linkedin}`,
      ``,
      `## Education & Awards`,
      `| Type | Record | Institution / Event | Period / Result |`,
      `| --- | --- | --- | --- |`,
      ...DATA.education_and_awards.map((e) => `| ${e.type} | ${e.record} | ${e.org} | ${e.result} |`),
      ``,
      `## Projects`,
      `| ID | Project | Domain | Stack | Outcome |`,
      `| --- | --- | --- | --- | --- |`,
      ...DATA.projects.map((pr) => `| ${pr.id} | ${pr.title} | ${pr.domain} | ${pr.stack.join(', ')} | ${pr.outcome} |`),
      ``,
      `## Skills`,
      `- **Mobile:** ${DATA.skills.mobile.join(', ')}`,
      `- **Frontend:** ${DATA.skills.frontend.join(', ')}`,
      `- **Backend:** ${DATA.skills.backend.join(', ')}`,
      `- **Data & Ops:** ${DATA.skills.data_and_ops.join(', ')}`,
    ];
    return lines.join('\n');
  }

  function csvCell(v) {
    const str = String(v).replace(/"/g, '""');
    return `"${str}"`;
  }

  function toCSV() {
    const header = ['id', 'title', 'domain', 'stack', 'outcome', 'repo'].join(',');
    const rows = DATA.projects.map((p) =>
      [p.id, p.title, p.domain, p.stack.join('; '), p.outcome, p.repo].map(csvCell).join(',')
    );
    return [header, ...rows].join('\n');
  }

  function payloadFor(fmt) {
    if (fmt === 'md') return { text: toMarkdown(), mime: 'text/markdown', ext: 'md', title: 'Markdown Export' };
    if (fmt === 'csv') return { text: toCSV(), mime: 'text/csv', ext: 'csv', title: 'CSV Projects Export' };
    return { text: toJSON(), mime: 'application/json', ext: 'json', title: 'JSON Payload' };
  }

  function downloadExport(fmt) {
    const targetFmt = fmt === 'html' ? 'json' : fmt;
    const p = payloadFor(targetFmt);
    const blob = new Blob([p.text], { type: `${p.mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `santhosh-portfolio.${p.ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast(`Downloaded santhosh-portfolio.${p.ext}`);
  }

  function setFormat(fmt) {
    if (!['html', 'json', 'md', 'csv'].includes(fmt)) return;
    activeFormat = fmt;
    document.querySelectorAll('.fmt-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.format === fmt));
    });
    const htmlView = document.getElementById('htmlView');
    const rawView = document.getElementById('rawView');
    const dlBtn = document.getElementById('downloadBtn');

    if (fmt === 'html') {
      htmlView?.classList.add('active');
      rawView?.classList.remove('active');
      if (dlBtn) dlBtn.textContent = 'Download .json';
    } else {
      const p = payloadFor(fmt);
      htmlView?.classList.remove('active');
      rawView?.classList.add('active');
      document.getElementById('rawHeading').textContent = p.title;
      document.getElementById('rawMime').textContent = p.mime;
      document.getElementById('rawOutput').textContent = p.text;
      if (dlBtn) dlBtn.textContent = `Download .${p.ext}`;
    }
  }

  function renderTables(query = '') {
    const eduBody = document.getElementById('eduTableBody');
    if (eduBody && !eduBody.children.length) {
      eduBody.innerHTML = DATA.education_and_awards
        .map(
          (e) =>
            `<tr><td class="mono-cell">${esc(e.type)}</td><td><strong>${esc(e.record)}</strong></td><td>${esc(e.org)}</td><td class="mono-cell">${esc(e.result)}</td></tr>`
        )
        .join('');
    }

    const q = query.trim().toLowerCase();
    const filtered = DATA.projects.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.stack.join(' ').toLowerCase().includes(q) ||
        p.outcome.toLowerCase().includes(q)
    );
    const projBody = document.getElementById('projectsTableBody');
    if (projBody) {
      projBody.innerHTML = filtered
        .map(
          (p) =>
            `<tr data-project-id="${p.id}">
              <td class="mono-cell">${esc(p.id)}</td>
              <td><strong><a href="${p.repo}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a></strong></td>
              <td class="mono-cell">${esc(p.domain)}</td>
              <td>${esc(p.stack.join(', '))}</td>
              <td>${esc(p.outcome)}</td>
            </tr>`
        )
        .join('');
    }
    const cnt = document.getElementById('projectCount');
    if (cnt) cnt.textContent = `${filtered.length} / ${DATA.projects.length} rows`;

    const sg = document.getElementById('skillsGrid');
    if (sg && !sg.children.length) {
      const labels = { mobile: 'Mobile', frontend: 'Frontend', backend: 'Backend', data_and_ops: 'Data & Ops' };
      sg.innerHTML = Object.entries(DATA.skills)
        .map(
          ([k, vals]) => `
          <div class="skill-col" data-skill-group="${k}">
            <h3>${labels[k]}</h3>
            <div class="skill-list">${vals.map((v) => `<span class="skill-pill">${esc(v)}</span>`).join('')}</div>
          </div>`
        )
        .join('');
    }
  }

  function initTheme() {
    const btns = document.querySelectorAll('[data-theme-toggle]');
    function apply(dark) {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      try { localStorage.setItem('scraper_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((el) => {
        el.textContent = dark ? 'Dark' : 'Light';
      });
      btns.forEach((b) => {
        b.setAttribute('aria-pressed', String(dark));
        b.setAttribute('aria-label', `Switch to ${dark ? 'Light' : 'Dark'} theme`);
      });
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#121110' : '#f7f4ef');
    }

    const saved = localStorage.getItem('scraper_theme');
    const prefersDark = global.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    apply(saved ? saved === 'dark' : prefersDark);

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextDark = document.documentElement.getAttribute('data-theme') !== 'dark';
        apply(nextDark);
        toast(nextDark ? 'Warm Carbon Dark mode' : 'Newsprint Light mode');
      });
    });
  }

  function initTerminal() {
    const out = document.getElementById('scTermOut');
    const input = document.getElementById('scTermInput');
    const clearBtn = document.getElementById('scTermClear');
    if (!out || !input) return;

    const history = [];
    let idx = -1;

    const completions = [
      'help', 'scrape profile', 'scrape projects', 'scrape skills', 'scrape experience', 'scrape awards',
      'format html', 'format json', 'format md', 'format csv',
      'download json', 'download md', 'download csv',
      'theme', 'theme light', 'theme dark', 'theme toggle',
      'theme cyber', 'theme dossier', 'theme atelier', 'theme toon', 'theme scraper',
      'theme unix', 'theme blueprint', 'theme bento', 'theme zine',
      'whoami', 'date', 'clear',
    ];

    function addLine(cls, html) {
      const div = document.createElement('div');
      div.className = `st-line ${cls}`;
      div.innerHTML = html;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
    }

    function run(raw) {
      const clean = String(raw || '').trim().toLowerCase();
      if (!clean) return;
      history.push(raw.trim());
      idx = history.length;

      addLine('st-cmd', `scraper$ ${esc(raw.trim())}`);

      if (clean === 'clear') {
        out.innerHTML = '';
        addLine('st-sys', 'Buffer cleared. Type <code>help</code> or <code>scrape projects</code>.');
        return;
      }
      if (clean === 'help') {
        addLine(
          'st-out',
          esc(
            `SCRAPER FEED COMMANDS\n` +
            `  scrape profile | projects | skills | experience | awards\n` +
            `  format html | json | md | csv     (switch live view)\n` +
            `  download json | md | csv          (export file)\n` +
            `  theme light | dark | toggle       (switch color mode)\n` +
            `  theme cyber | dossier | atelier | toon | scraper | unix | blueprint | bento | zine\n` +
            `  whoami / date / clear`
          ).replace(/\n/g, '<br/>')
        );
        return;
      }
      if (clean === 'whoami') {
        addLine('st-out', 'parser@santhosh.index [schema: Person | formats: HTML, JSON, MD, CSV]');
        return;
      }
      if (clean === 'date') {
        addLine('st-out', esc(new Date().toString()));
        return;
      }
      if (clean === 'theme' || clean.startsWith('theme ')) {
        const arg = clean.slice(5).trim();
        const bridge = global.PortfolioThemeBridge;
        if (bridge?.handleThemeCommand) {
          const res = bridge.handleThemeCommand(arg);
          addLine(res.ok ? 'st-out' : 'st-err', esc(res.text).replace(/\n/g, '<br/>'));
        } else {
          addLine('st-err', 'Theme bridge unavailable.');
        }
        return;
      }
      if (clean.startsWith('format ')) {
        const fmt = clean.slice(7).trim();
        if (['html', 'json', 'md', 'csv'].includes(fmt)) {
          setFormat(fmt);
          addLine('st-out', `Switched live output view to ${fmt.toUpperCase()}.`);
        } else {
          addLine('st-err', `Unknown format "${esc(fmt)}". Use: html, json, md, csv.`);
        }
        return;
      }
      if (clean.startsWith('download ')) {
        const fmt = clean.slice(9).trim();
        if (['json', 'md', 'csv'].includes(fmt)) {
          downloadExport(fmt);
          addLine('st-out', `Generated download: santhosh-portfolio.${fmt}`);
        } else {
          addLine('st-err', `Unknown export "${esc(fmt)}". Use: json, md, csv.`);
        }
        return;
      }
      if (clean === 'scrape profile') {
        addLine('st-out', esc(JSON.stringify(DATA.profile, null, 2)).replace(/\n/g, '<br/>'));
        return;
      }
      if (clean === 'scrape projects') {
        addLine('st-out', esc(DATA.projects.map((p) => `${p.id} | ${p.title} | ${p.domain} | ${p.outcome}`).join('\n')).replace(/\n/g, '<br/>'));
        return;
      }
      if (clean === 'scrape skills') {
        addLine('st-out', esc(Object.entries(DATA.skills).map(([k, v]) => `${k}: ${v.join(', ')}`).join('\n')).replace(/\n/g, '<br/>'));
        return;
      }
      if (clean === 'scrape experience') {
        const p = DATA.profile;
        addLine('st-out', esc(`1. ${p.role} @ ${p.company} (${p.current_period})\n2. ${p.prior_role} @ ${p.company} (${p.prior_period})`).replace(/\n/g, '<br/>'));
        return;
      }
      if (clean === 'scrape awards') {
        addLine('st-out', esc(DATA.education_and_awards.map((e) => `[${e.type}] ${e.record} — ${e.org} (${e.result})`).join('\n')).replace(/\n/g, '<br/>'));
        return;
      }

      addLine('st-err', `Unrecognized command "${esc(clean)}". Type <code>help</code> for options.`);
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        run(input.value);
        input.value = '';
      } else if (e.key === 'ArrowUp' && idx > 0) {
        e.preventDefault();
        idx -= 1;
        input.value = history[idx];
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (idx < history.length - 1) {
          idx += 1;
          input.value = history[idx];
        } else {
          idx = history.length;
          input.value = '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const v = input.value.trim().toLowerCase();
        const m = completions.find((c) => c.startsWith(v));
        if (m) input.value = m;
      }
    });

    document.querySelectorAll('[data-sc-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        run(btn.dataset.scCmd);
        input.focus();
      });
    });
    clearBtn?.addEventListener('click', () => {
      run('clear');
      input.focus();
    });
  }

  function boot() {
    initTheme();
    renderTables('');
    initTerminal();

    document.querySelectorAll('.fmt-tab').forEach((btn) => {
      btn.addEventListener('click', () => setFormat(btn.dataset.format));
    });
    document.getElementById('copyBtn')?.addEventListener('click', () => {
      const targetFmt = activeFormat === 'html' ? 'json' : activeFormat;
      const p = payloadFor(targetFmt);
      navigator.clipboard?.writeText(p.text).then(
        () => toast(`Copied ${targetFmt.toUpperCase()} payload`),
        () => toast(`Ready to export ${targetFmt.toUpperCase()}`)
      );
    });
    document.getElementById('downloadBtn')?.addEventListener('click', () => downloadExport(activeFormat));
    document.getElementById('projectSearch')?.addEventListener('input', (e) => renderTables(e.target.value));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);

(function () {
  function initMockApi() {
    const out = document.getElementById('scApiOut');
    const status = document.getElementById('scApiStatus');
    if (!out || !status) return;
    const RESPONSES = {
      '/api/v1/profile': ['HTTP 200 · 6ms (Redis HIT)', { name: 'Santhosh G', role: 'Junior Software Engineer', company: 'Kriyatec', location: 'Tamil Nadu, IN' }],
      '/api/v1/projects?domain=Backend': ['HTTP 200 · 14ms (Postgres IDX)', { count: 1, items: [{ id: 'PRJ-02', title: 'FleetMatrix Service Backend', gain: '+45% throughput' }] }],
      '/api/v1/skills/go': ['HTTP 200 · 5ms (Redis HIT)', { skill: 'Go (Golang)', areas: ['Microservices', 'API Gateway', 'IAM RBAC', 'Bun ORM'] }],
      '/api/v1/invalid': ['HTTP 404 · 3ms', { error: 'ROUTE_NOT_FOUND', message: 'Endpoint does not exist in v1 router', hint: 'Try /api/v1/profile' }],
    };
    document.querySelectorAll('[data-sc-api]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ep = btn.dataset.scApi;
        const [st, body] = RESPONSES[ep] || RESPONSES['/api/v1/invalid'];
        status.textContent = st;
        out.textContent = JSON.stringify({ endpoint: ep, timestamp: new Date().toISOString(), data: body }, null, 2);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMockApi);
  else initMockApi();
})();
