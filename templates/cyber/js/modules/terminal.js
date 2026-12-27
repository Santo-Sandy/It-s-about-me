/**
 * SANTO-OS v2.0 interactive CLI terminal with command history, tab completion,
 * HTML escaping, and Matrix rain effect.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});

  function escapeHTML(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function triggerMatrixEffect() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.zIndex = '99999';
    canvas.style.pointerEvents = 'none';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = global.innerWidth;
    canvas.height = global.innerHeight;

    const cols = Math.floor(canvas.width / 20);
    const ypos = Array(cols).fill(0);

    const interval = setInterval(() => {
      ctx.fillStyle = 'rgba(14, 13, 12, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const isLight = document.documentElement.classList.contains('light');
      ctx.fillStyle = isLight ? '#7c511d' : '#d4a359';
      ctx.font = '15pt monospace';

      ypos.forEach((y, i) => {
        const ch = String.fromCharCode(33 + Math.floor(Math.random() * 94));
        ctx.fillText(ch, i * 20, y);
        ypos[i] = y > 100 + Math.random() * 10000 ? 0 : y + 20;
      });
    }, 50);

    setTimeout(() => {
      clearInterval(interval);
      canvas.remove();
    }, 3600);
  }

  Portfolio.initTerminal = function initTerminal() {
    const termOutput = document.getElementById('termOutput');
    const termInput = document.getElementById('termInput');
    const termClearBtn = document.getElementById('termClearBtn');
    if (!termOutput || !termInput) return;

    const sfx = Portfolio.sfx;
    const history = [];
    let historyIdx = -1;

    const commands = {
      help: () => `Available commands:<br/>
        - <span class="t-cmd">about</span>: Background and engineering positioning<br/>
        - <span class="t-cmd">skills</span>: List technical stack<br/>
        - <span class="t-cmd">experience</span>: Professional experience at Kriyatec<br/>
        - <span class="t-cmd">projects</span>: Major project implementations<br/>
        - <span class="t-cmd">contact</span>: Email and social links<br/>
        - <span class="t-cmd">theme</span>: Show or change theme (<span class="t-cmd">theme light</span>, <span class="t-cmd">dark</span>, <span class="t-cmd">toggle</span>, <span class="t-cmd">cyber</span>, <span class="t-cmd">dossier</span>, <span class="t-cmd">atelier</span>, <span class="t-cmd">toon</span>, <span class="t-cmd">scraper</span>)<br/>
        - <span class="t-cmd">whoami</span> / <span class="t-cmd">date</span>: Session info<br/>
        - <span class="t-cmd">sudo hire santo</span>: Launch email contact action<br/>
        - <span class="t-cmd">matrix</span>: Champagne gold glyph cascade<br/>
        - <span class="t-cmd">clear</span>: Clear terminal screen`,

      about: () =>
        `Santo — Junior Software Engineer based in Tamil Nadu, India.<br/>M.Sc. Computer Science (84%) &amp; B.Sc. Computer Science. Junior Software Engineer at Kriyatec. Focused on mobile, web, high-concurrency microservices, and offline-first architectures.`,

      skills: () => `Mobile: Flutter (96%), Dart, Android, iOS, Riverpod, Provider, GoRouter, Hive DB, Offline-First Engine<br/>
        Frontend: Angular 21 (93%), TypeScript, JavaScript ES6+, HTML5, CSS3, Angular Material, RxJS<br/>
        Backend &amp; Microservices: Go (94%), Node.js (91%), Express.js, .NET Core, Clean Architecture, REST Microservices<br/>
        Databases &amp; Caching: PostgreSQL (95%), Redis (92%), Bun ORM, MySQL, Firebase, Firestore`,

      experience: () => `1. Junior Software Engineer — Kriyatec (June 15, 2026 – Present)<br/>
        2. Software Engineering Intern — Kriyatec (Dec 1, 2025 – May 31, 2026, ~6 months)`,

      projects: () => `1. FieldSync Mobile App (Offline-First Sync Engine &amp; Conflict Resolution)<br/>
        2. FleetMatrix Backend (Go, PostgreSQL, Redis, Bun ORM Microservices)<br/>
        3. StoreLink (Angular 21, .NET Core, REST APIs)<br/>
        4. AgriMart Marketplace / FreshHarvest / ID Card Generator Engine / MedCare ERP / LetsChat`,

      contact: () => `Email: slantzer3112@gmail.com<br/>GitHub: @Santo-Sandy<br/>LinkedIn: Santo`,

      'sudo hire santo': () =>
        `<span class="t-accent">ACCESS GRANTED!</span> Opening direct email launcher to slantzer3112@gmail.com...`,

      matrix: () => {
        triggerMatrixEffect();
        return `<span class="t-accent">Launching gold glyph cascade...</span>`;
      },

      whoami: () => `guest@santo-os [Permission level: Recruiter / Engineer]`,
      date: () => new Date().toString(),
    };

    const allCmdNames = [
      ...Object.keys(commands),
      'theme',
      'theme light',
      'theme dark',
      'theme toggle',
      'theme cyber',
      'theme dossier',
      'theme atelier',
      'theme toon',
      'theme scraper',
      'clear',
    ];

    function executeCommand(rawCmd) {
      const cleanCmd = rawCmd.trim().toLowerCase();
      if (!cleanCmd) return;

      history.push(rawCmd.trim());
      historyIdx = history.length;

      const cmdLine = document.createElement('div');
      cmdLine.className = 'term-line cmd';
      cmdLine.innerHTML = `<span class="t-user">guest@santo-os</span>:$ ${escapeHTML(rawCmd)}`;
      termOutput.appendChild(cmdLine);

      if (cleanCmd === 'clear') {
        termOutput.innerHTML = '';
        return;
      }

      const outLine = document.createElement('div');
      if (cleanCmd === 'theme' || cleanCmd.startsWith('theme ')) {
        const arg = cleanCmd.slice(5).trim();
        const bridge = global.PortfolioThemeBridge;
        if (bridge && typeof bridge.handleThemeCommand === 'function') {
          const res = bridge.handleThemeCommand(arg);
          outLine.className = `term-line ${res.ok ? 'output' : 'error'}`;
          outLine.innerHTML = escapeHTML(res.text).replace(/\n/g, '<br/>');
        } else {
          outLine.className = 'term-line error';
          outLine.textContent = 'Theme controller unavailable.';
        }
      } else if (commands[cleanCmd]) {
        outLine.className = 'term-line output';
        outLine.innerHTML = commands[cleanCmd]();
        if (cleanCmd === 'sudo hire santo') {
          setTimeout(() => {
            global.location.href = 'mailto:slantzer3112@gmail.com?subject=Job%20Opportunity%20for%20Santo';
          }, 1000);
        }
      } else {
        outLine.className = 'term-line error';
        outLine.innerHTML = `command not found: ${escapeHTML(cleanCmd)}. Type <span class="t-cmd">help</span> for suggestions.`;
      }

      termOutput.appendChild(outLine);
      termOutput.scrollTop = termOutput.scrollHeight;
    }

    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        sfx.playClick();
        executeCommand(termInput.value);
        termInput.value = '';
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIdx > 0) {
          historyIdx -= 1;
          termInput.value = history[historyIdx];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIdx < history.length - 1) {
          historyIdx += 1;
          termInput.value = history[historyIdx];
        } else {
          historyIdx = history.length;
          termInput.value = '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const val = termInput.value.trim().toLowerCase();
        if (!val) return;
        const match = allCmdNames.find((c) => c.startsWith(val));
        if (match) termInput.value = match;
      }
    });

    document.querySelectorAll('.t-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        sfx.playClick();
        const cmd = chip.dataset.cmd || '';
        executeCommand(cmd);
        termInput.value = '';
        termInput.focus();
      });
    });

    termClearBtn?.addEventListener('click', () => {
      sfx.playClick();
      termOutput.innerHTML = '';
    });
  };
})(window);
