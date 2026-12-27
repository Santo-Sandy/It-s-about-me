/**
 * Editorial Console Terminal for the Atelier Folio template.
 * Styled in warm Ivory / Espresso tones with live theme & template switching.
 */
(function (global) {
  const Folio = (global.Folio = global.Folio || {});

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  Folio.initTerminal = function initTerminal() {
    const out = document.getElementById('atelierTermOut');
    const input = document.getElementById('atelierTermInput');
    const clearBtn = document.getElementById('atelierTermClear');
    if (!out || !input) return;

    const history = [];
    let histIdx = -1;

    const commands = {
      help: () =>
        `Available notes & commands:\n` +
        `  about       Brief biography & focus\n` +
        `  skills      Tools & craft index\n` +
        `  experience  Roles at Kriyatec\n` +
        `  projects    Selected works monograph\n` +
        `  contact     Correspondence details\n` +
        `  theme       Switch mode (light|dark|toggle) or template (cyber|dossier|atelier|toon|scraper)\n` +
        `  whoami      Current reader session\n` +
        `  date        Current timestamp\n` +
        `  clear       Clear console`,

      about: () =>
        `Santhosh G (Santo) — Junior Software Engineer at Kriyatec, based in Tamil Nadu, India.\n` +
        `M.Sc. Computer Science (84%) & B.Sc. Computer Science.\n` +
        `Crafting calm, dependable offline-first Flutter apps, Go microservices, and Angular 21 interfaces.`,

      skills: () =>
        `Mobile   · Flutter, Dart, Riverpod, Provider, GoRouter, Hive/SQLite\n` +
        `Frontend · Angular 21, TypeScript, RxJS, Formly\n` +
        `Backend  · Go, Node.js, Express.js, .NET Core, REST APIs\n` +
        `Data     · PostgreSQL, Redis, Bun ORM, MySQL, Firebase, Docker`,

      experience: () =>
        `2026–Present · Junior Software Engineer, Kriyatec (Jun 15, 2026 – Present)\n` +
        `2025–2026    · Software Engineering Intern, Kriyatec (Dec 1, 2025 – May 31, 2026)`,

      projects: () =>
        `I.   FieldSync Mobile — Offline-first sync engine & conflict resolution\n` +
        `II.  FleetMatrix Backend — Go microservices, API Gateway, Redis (+45% throughput)\n` +
        `III. StoreLink — Angular 21 & .NET Core (-35% payload)\n` +
        `IV.  AgriMart, FreshHarvest, ID Card Generator, MedCare ERP, LetsChat`,

      contact: () =>
        `Email    · slantzer3112@gmail.com\n` +
        `Phone    · +91 98947 89376\n` +
        `GitHub   · github.com/Santo-Sandy\n` +
        `LinkedIn · linkedin.com/in/santhosh-g-584398276`,

      whoami: () => `guest@atelier-folio (Monograph Edition)`,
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
    ];

    function addLine(cls, html) {
      const el = document.createElement('div');
      el.className = `at-line ${cls}`;
      el.innerHTML = html;
      out.appendChild(el);
      out.scrollTop = out.scrollHeight;
    }

    function run(raw) {
      const clean = String(raw || '').trim().toLowerCase();
      if (!clean) return;
      history.push(raw.trim());
      histIdx = history.length;

      addLine('at-cmd', `<span class="at-prompt">atelier ~ $</span> ${esc(raw.trim())}`);

      if (clean === 'clear') {
        out.innerHTML = '';
        addLine('at-sys', 'Console refreshed. Type <code>help</code> or <code>theme</code> to explore.');
        return;
      }

      if (clean === 'theme' || clean.startsWith('theme ')) {
        const arg = clean.slice(5).trim();
        const bridge = global.PortfolioThemeBridge;
        if (bridge?.handleThemeCommand) {
          const res = bridge.handleThemeCommand(arg);
          addLine(res.ok ? 'at-out' : 'at-err', esc(res.text).replace(/\n/g, '<br/>'));
        } else {
          addLine('at-err', 'Theme controller unavailable.');
        }
        return;
      }

      if (commands[clean]) {
        addLine('at-out', esc(commands[clean]()).replace(/\n/g, '<br/>'));
      } else {
        addLine('at-err', `Note not found: "${esc(clean)}". Try <code>help</code>.`);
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

    document.querySelectorAll('[data-atelier-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        run(btn.dataset.atelierCmd);
        input.focus();
      });
    });

    clearBtn?.addEventListener('click', () => {
      run('clear');
      input.focus();
    });
  };
})(window);
