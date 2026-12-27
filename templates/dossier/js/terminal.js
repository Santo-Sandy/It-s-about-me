/**
 * Architectural Command Terminal for the Engineering Dossier template.
 * Supports portfolio queries and live color-mode / template switching via
 * PortfolioThemeBridge (`theme light|dark|toggle|cyber|dossier|atelier|toon|scraper`).
 */
(function (global) {
  const Dossier = (global.Dossier = global.Dossier || {});

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  Dossier.initTerminal = function initTerminal() {
    const out = document.getElementById('dossierTermOut');
    const input = document.getElementById('dossierTermInput');
    const clearBtn = document.getElementById('dossierTermClear');
    if (!out || !input) return;

    const history = [];
    let histIdx = -1;

    const commands = {
      help: () =>
        `COMMAND INDEX\n` +
        `  about       Role, credentials, and engineering focus\n` +
        `  skills      Core stack grouped by layer\n` +
        `  experience  Career ledger entries at Kriyatec\n` +
        `  projects    Featured systems & architecture index\n` +
        `  contact     Direct email, phone, GitHub & LinkedIn\n` +
        `  theme       Mode & template switch (light|dark|toggle|cyber|dossier|atelier|toon|scraper|unix|blueprint|bento|zine)\n` +
        `  whoami      Active session identifier\n` +
        `  date        Local system timestamp\n` +
        `  clear       Reset console buffer`,

      about: () =>
        `Santhosh G (Santo) — Junior Software Engineer at Kriyatec\n` +
        `Location : Gummidipoondi, Tamil Nadu, India\n` +
        `Degree   : M.Sc. Computer Science (84%, 2024–2026) | B.Sc. CS (2024)\n` +
        `Focus    : Offline-first Flutter apps, Go microservices, Angular 21, PostgreSQL, Redis`,

      skills: () =>
        `MOBILE   : Flutter, Dart, Riverpod, Provider, GoRouter, Dio, Hive/SQLite\n` +
        `FRONTEND : Angular 21, TypeScript, RxJS, Formly, HTML5, CSS3\n` +
        `BACKEND  : Go (Golang), Node.js, Express.js, .NET Core, REST APIs, IAM RBAC\n` +
        `DATA/OPS : PostgreSQL, Redis, Bun ORM, MySQL, Firebase, Docker, Linux, Git`,

      experience: () =>
        `[01] Junior Software Engineer — Kriyatec (Jun 15, 2026 – Present)\n` +
        `[02] Software Engineering Intern — Kriyatec (Dec 01, 2025 – May 31, 2026)`,

      projects: () =>
        `01  FieldSync Mobile App      (Offline-first sync & conflict resolution)\n` +
        `02  FleetMatrix Backend       (Go microservices, +45% throughput)\n` +
        `03  StoreLink                 (Angular 21 & .NET Core, -35% payload)\n` +
        `04  AgriMart / FreshHarvest   (Multi-tier commerce platforms)\n` +
        `05  ID Card Generator / MedCare ERP / LetsChat (3rd Place State Championship)`,

      contact: () =>
        `Email    : slantzer3112@gmail.com\n` +
        `Phone    : +91 98947 89376\n` +
        `GitHub   : https://github.com/Santo-Sandy\n` +
        `LinkedIn : https://www.linkedin.com/in/santhosh-g-584398276`,

      whoami: () => `viewer@dossier-folio [mode: read-only | role: recruiter/engineer]`,
      date: () => new Date().toString(),
    };

    const completions = [
      ...Object.keys(commands),
      'theme light',
      'theme dark',
      'theme toggle',
      'theme cyber',
      'theme dossier',
      'theme atelier',
      'theme toon',
      'theme scraper',
      'theme unix',
      'theme blueprint',
      'theme bento',
      'theme zine',
    ];

    function appendLine(cls, html) {
      const div = document.createElement('div');
      div.className = `dt-line ${cls}`;
      div.innerHTML = html;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
    }

    function run(raw) {
      const clean = String(raw || '').trim().toLowerCase();
      if (!clean) return;
      history.push(raw.trim());
      histIdx = history.length;

      appendLine('dt-cmd', `<span class="dt-prompt">dossier &gt;</span> ${esc(raw.trim())}`);

      if (clean === 'clear') {
        out.innerHTML = '';
        appendLine('dt-sys', 'Console cleared. Enter <code>help</code> or <code>theme</code>.');
        return;
      }

      if (clean === 'theme' || clean.startsWith('theme ')) {
        const arg = clean.slice(5).trim();
        const bridge = global.PortfolioThemeBridge;
        if (bridge?.handleThemeCommand) {
          const res = bridge.handleThemeCommand(arg);
          appendLine(res.ok ? 'dt-out' : 'dt-err', esc(res.text).replace(/\n/g, '<br/>'));
        } else {
          appendLine('dt-err', 'Theme bridge unavailable.');
        }
        return;
      }

      if (commands[clean]) {
        appendLine('dt-out', esc(commands[clean]()).replace(/\n/g, '<br/>'));
      } else {
        appendLine('dt-err', `Unknown command: "${esc(clean)}". Type <code>help</code> for options.`);
      }
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        run(input.value);
        input.value = '';
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (histIdx > 0) {
          histIdx -= 1;
          input.value = history[histIdx];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (histIdx < history.length - 1) {
          histIdx += 1;
          input.value = history[histIdx];
        } else {
          histIdx = history.length;
          input.value = '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const val = input.value.trim().toLowerCase();
        if (!val) return;
        const match = completions.find((c) => c.startsWith(val));
        if (match) input.value = match;
      }
    });

    document.querySelectorAll('[data-dossier-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        run(btn.dataset.dossierCmd);
        input.focus();
      });
    });

    clearBtn?.addEventListener('click', () => {
      run('clear');
      input.focus();
    });
  };
})(window);
