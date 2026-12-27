/**
 * Santo! Cartoon Comic Portfolio controller:
 * Theme pill toggle, filterable comic issues + modal, sticker skills wall,
 * origin strip, TOON-SHELL terminal with live theme & template switching,
 * postcard form, copy chips, and scroll animations.
 */
(function (global) {
  const ISSUES = [
    {
      id: 'fieldsync', num: 'ISSUE #01', domain: 'Mobile', cat: 'mobile', color: 'c-tangerine',
      title: 'FieldSync Mobile Application',
      desc: 'Offline-first Flutter field app built to capture inspections, media, and forms even with zero cellular signal.',
      problem: 'Field crews worked across patchy coverage areas where standard HTTP apps dropped forms or duplicated records.',
      build: 'Engineered a local-first queue with Hive/SQLite storage, deterministic conflict resolution, retry backoff, and Riverpod state sync.',
      outcome: 'Zero dropped field records with seamless automatic background sync once connectivity returns.',
      stack: ['Flutter', 'Dart', 'Riverpod', 'Hive/SQLite', 'REST APIs'],
      repo: 'https://github.com/Santo-Sandy',
    },
    {
      id: 'fleetmatrix', num: 'ISSUE #02', domain: 'Backend', cat: 'backend', color: 'c-marigold',
      title: 'FleetMatrix Service Backend',
      desc: 'High-throughput Go microservices platform with API Gateway, IAM RBAC, Redis caching, and PostgreSQL.',
      problem: 'Growing fleet telemetry and role checks put heavy load on a single service boundary.',
      build: 'Split core domains into Go services behind an API Gateway with JWT/RBAC middleware, Bun ORM queries, and Redis hot-path caching.',
      outcome: 'Boosted backend request throughput by +45% with predictable response latency.',
      stack: ['Go', 'PostgreSQL', 'Redis', 'Bun ORM', 'IAM RBAC'],
      repo: 'https://github.com/Santo-Sandy',
    },
    {
      id: 'storelink', num: 'ISSUE #03', domain: 'Full-Stack', cat: 'web backend', color: 'c-berry',
      title: 'StoreLink Platform',
      desc: 'Enterprise Angular 21 dashboard paired with .NET Core APIs for streamlined store operations.',
      problem: 'Over-fetched list responses slowed down catalog browsing and admin tables across stores.',
      build: 'Refactored .NET Core DTO projections and paired them with reactive RxJS / Formly views in Angular 21.',
      outcome: 'Cut average API payload size by -35% and noticeably improved admin page snappiness.',
      stack: ['Angular 21', 'TypeScript', '.NET Core', 'RxJS', 'Formly'],
      repo: 'https://github.com/Santo-Sandy',
    },
    {
      id: 'agrimart', num: 'ISSUE #04', domain: 'Full-Stack', cat: 'mobile web backend', color: 'c-plum',
      title: 'AgriMart E-Commerce',
      desc: 'End-to-end agricultural commerce suite spanning Flutter mobile, Angular 21 web, and Node.js/Express APIs.',
      problem: 'Producers and buyers lacked one clean pipeline from listing stock to tracking orders.',
      build: 'Unified order, inventory, and checkout APIs on Node.js, Express.js, and PostgreSQL powering both mobile and web clients.',
      outcome: 'Consistent real-time catalog and order flow across mobile shoppers and web admins.',
      stack: ['Flutter', 'Angular 21', 'Node.js', 'Express.js', 'PostgreSQL'],
      repo: 'https://github.com/Santo-Sandy',
    },
    {
      id: 'freshharvest', num: 'ISSUE #05', domain: 'Mobile + Go', cat: 'mobile backend', color: 'c-tangerine',
      title: 'FreshHarvest Marketplace',
      desc: 'Fast farm-to-door marketplace pairing a Flutter storefront with a lean Go & PostgreSQL backend.',
      problem: 'Slow catalog filtering made fresh-produce ordering clunky on mid-range mobile devices.',
      build: 'Indexed PostgreSQL product queries inside lightweight Go handlers consumed via Dio in Flutter.',
      outcome: 'Snappy category browsing and reliable order placement on constrained mobile networks.',
      stack: ['Flutter', 'Go', 'PostgreSQL', 'Dio'],
      repo: 'https://github.com/Santo-Sandy',
    },
    {
      id: 'idcard', num: 'ISSUE #06', domain: 'Desktop / Mobile', cat: 'mobile', color: 'c-marigold',
      title: 'ID Card Batch Generator',
      desc: 'Flutter automation tool importing Excel spreadsheets to compose print-ready batch ID card layouts.',
      problem: 'Manually laying out hundreds of individual staff/student ID cards took hours and introduced typos.',
      build: 'Built XLS parsing, dynamic template mapping, and batch print layout rendering directly in Flutter.',
      outcome: 'Turned hours of repetitive design work into a repeatable minute-long batch export.',
      stack: ['Flutter', 'Dart', 'XLS Import', 'Batch Layout'],
      repo: 'https://github.com/Santo-Sandy',
    },
    {
      id: 'medcare', num: 'ISSUE #07', domain: 'Web ERP', cat: 'web backend', color: 'c-berry',
      title: 'MedCare Hospital ERP',
      desc: 'Clinic management suite covering patient intake, appointments, billing records, and reporting.',
      problem: 'Paper-heavy clinic tracking caused missed scheduling handoffs and slow record lookup.',
      build: 'Structured normalized MySQL schemas with clean PHP CRUD workflows and role-scoped screens.',
      outcome: 'Centralized patient, appointment, and billing operations in one easy web console.',
      stack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
      repo: 'https://github.com/Santo-Sandy',
    },
    {
      id: 'letschat', num: 'ISSUE #08', domain: 'Android Award', cat: 'mobile', color: 'c-plum',
      title: 'LetsChat Messaging App',
      desc: 'Real-time Android chat application that earned 3rd Place at the State-Level Android App Championship.',
      problem: 'Delivering low-latency chat messages with simple onboarding on student hardware.',
      build: 'Built native Android Java/XML UI backed by Firebase Auth and real-time Firestore/Database sync.',
      outcome: 'Awarded 3rd Place out of state-wide championship entries.',
      stack: ['Java', 'XML', 'Android', 'Firebase'],
      repo: 'https://github.com/Santo-Sandy/LetsChat',
    },
  ];

  const SKILL_GROUPS = [
    { name: 'Mobile Craft', items: ['Flutter', 'Dart', 'Riverpod', 'Provider', 'GoRouter', 'Dio', 'Hive / SQLite', 'Offline-First', 'Java / XML'] },
    { name: 'Web & UI', items: ['Angular 21', 'TypeScript', 'JavaScript ES6+', 'RxJS', 'Formly', 'HTML5', 'CSS3', 'Responsive Design'] },
    { name: 'Backend & APIs', items: ['Go (Golang)', 'Node.js', 'Express.js', '.NET Core', 'REST APIs', 'API Gateway', 'IAM RBAC', 'PHP'] },
    { name: 'Data & Tooling', items: ['PostgreSQL', 'Redis', 'Bun ORM', 'MySQL', 'MongoDB', 'Firebase', 'Firestore', 'Docker', 'Linux', 'Git'] },
  ];

  const ORIGIN = [
    { sfx: 'POW!', year: '2021 – 2024', title: 'B.Sc. CS & Competitions', desc: 'University of Madras alumnus. Won 1st Place in Inter-College Code Debugging and 3rd Place in State-Level Android App Championship (LetsChat).' },
    { sfx: 'BAM!', year: '2024 – 2026', title: 'M.Sc. Computer Science', desc: 'Completed Master of Science in Computer Science with 84%, deepening systems design, databases, and mobile engineering craft.' },
    { sfx: 'ZAP!', year: 'Dec 2025 – May 2026', title: 'Intern @ Kriyatec', desc: '6-month Software Engineering Internship contributing production Flutter modules, Go endpoints, and database optimizations.' },
    { sfx: 'SHIP!', year: 'Jun 2026 – Present', title: 'Junior Software Engineer', desc: 'Full-time Junior Software Engineer at Kriyatec building offline-first mobile sync, Go microservices, and Angular 21 apps.' },
  ];

  const esc = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById('toonToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
  }

  function initTheme() {
    const btns = document.querySelectorAll('[data-theme-toggle]');
    function apply(dark) {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      try { localStorage.setItem('toon_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((el) => {
        el.textContent = dark ? 'Night' : 'Paper';
      });
      btns.forEach((b) => {
        b.setAttribute('aria-pressed', String(dark));
        b.setAttribute('aria-label', `Switch to ${dark ? 'Light' : 'Dark'} theme`);
      });
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1b1620' : '#fff8e7');
    }

    const saved = localStorage.getItem('toon_theme');
    const prefersDark = global.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    apply(saved ? saved === 'dark' : prefersDark);

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextDark = document.documentElement.getAttribute('data-theme') !== 'dark';
        apply(nextDark);
        toast(nextDark ? 'Midnight Comic mode!' : 'Sunday Paper mode!');
      });
    });
  }

  function initIssues() {
    const grid = document.getElementById('issuesGrid');
    const backdrop = document.getElementById('issueBackdrop');
    const closeBtn = document.getElementById('modalClose');
    let lastTrigger = null;

    function openModal(item, trigger) {
      if (!item || !backdrop) return;
      lastTrigger = trigger || document.activeElement;
      document.getElementById('modalKicker').textContent = `${item.num} · ${item.domain.toUpperCase()}`;
      document.getElementById('modalTitle').textContent = item.title;
      document.getElementById('modalLead').textContent = item.desc;
      document.getElementById('modalProblem').textContent = item.problem;
      document.getElementById('modalBuild').textContent = item.build;
      document.getElementById('modalOutcome').textContent = item.outcome;
      document.getElementById('modalRepo').href = item.repo;
      document.getElementById('modalTags').innerHTML = item.stack.map((t) => `<span class="i-tag">${esc(t)}</span>`).join('');
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    }

    function closeModal() {
      if (!backdrop?.classList.contains('open')) return;
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lastTrigger?.focus?.();
    }

    function render(filter = 'all') {
      if (!grid) return;
      const list = filter === 'all' ? ISSUES : ISSUES.filter((x) => x.cat.split(/\s+/).includes(filter));
      grid.innerHTML = list
        .map(
          (item) => `
          <article class="issue-card reveal in">
            <div class="issue-banner ${item.color}">
              <span>${item.num}</span>
              <span>${esc(item.domain.toUpperCase())}</span>
            </div>
            <div class="issue-body">
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.desc)}</p>
              <div class="issue-tags">${item.stack.map((t) => `<span class="i-tag">${esc(t)}</span>`).join('')}</div>
              <div class="issue-foot">
                <button type="button" class="issue-open" data-issue-id="${item.id}">Read Issue →</button>
                <a href="${item.repo}" target="_blank" rel="noopener noreferrer" class="issue-link">GitHub ↗</a>
              </div>
            </div>
          </article>`
        )
        .join('');

      grid.querySelectorAll('[data-issue-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = ISSUES.find((x) => x.id === btn.dataset.issueId);
          openModal(picked, btn);
        });
      });
    }

    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
        render(pill.dataset.filter);
      });
    });

    closeBtn?.addEventListener('click', closeModal);
    backdrop?.addEventListener('click', (e) => {
      if (e.target.id === 'issueBackdrop') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    render('all');
  }

  function initStickersAndOrigin() {
    const sg = document.getElementById('stickerGroups');
    if (sg) {
      sg.innerHTML = SKILL_GROUPS.map(
        (g) => `
        <div class="sticker-box reveal">
          <h3>${esc(g.name)}</h3>
          <div class="sticker-cloud">
            ${g.items.map((it) => `<span class="skill-sticker">${esc(it)}</span>`).join('')}
          </div>
        </div>`
      ).join('');
    }
    const os = document.getElementById('originStrip');
    if (os) {
      os.innerHTML = ORIGIN.map(
        (p) => `
        <article class="origin-panel reveal">
          <span class="sfx-badge">${esc(p.sfx)}</span>
          <span class="origin-year">${esc(p.year)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc)}</p>
        </article>`
      ).join('');
    }
  }

  function initTerminal() {
    const out = document.getElementById('toonTermOut');
    const input = document.getElementById('toonTermInput');
    const clearBtn = document.getElementById('toonTermClear');
    if (!out || !input) return;

    const history = [];
    let idx = -1;

    const commands = {
      help: () =>
        `TOON-SHELL COMMANDS\n` +
        `  about       Meet Santhosh G (Santo)\n` +
        `  skills      Full sticker toolbox\n` +
        `  experience  Kriyatec origin log\n` +
        `  projects    8 comic project issues\n` +
        `  contact     Postcard details\n` +
        `  pow         Comic burst quote\n` +
        `  theme       Switch mode (light|dark|toggle) or template (cyber|dossier|atelier|toon|scraper|unix|blueprint|bento|zine)\n` +
        `  whoami      Current reader\n` +
        `  date        Current time\n` +
        `  clear       Clear screen`,
      about: () =>
        `Santhosh G (Santo) — Junior Software Engineer @ Kriyatec\nM.Sc. CS (84%) & B.Sc. CS · Gummidipoondi, Tamil Nadu, India.\nBuilding sturdy Flutter apps, Go microservices, Angular 21 UIs & PostgreSQL backends.`,
      skills: () => SKILL_GROUPS.map((g) => `${g.name}: ${g.items.join(', ')}`).join('\n'),
      experience: () =>
        `1. Junior Software Engineer — Kriyatec (Jun 15, 2026 – Present)\n2. Software Engineering Intern — Kriyatec (Dec 1, 2025 – May 31, 2026)`,
      projects: () => ISSUES.map((i) => `${i.num}  ${i.title} (${i.domain})`).join('\n'),
      contact: () => `Email: slantzer3112@gmail.com\nPhone: +91 98947 89376\nGitHub: github.com/Santo-Sandy`,
      pow: () => `POW! SHIP! ZERO CRASHES! "Make it clear, make it resilient, then make it fun."`,
      whoami: () => `reader@toon-shell [Edition: Sunday Paper / Midnight Comic]`,
      date: () => new Date().toString(),
    };

    const completions = [
      ...Object.keys(commands),
      'theme light', 'theme dark', 'theme toggle',
      'theme cyber', 'theme dossier', 'theme atelier', 'theme toon', 'theme scraper',
      'theme unix', 'theme blueprint', 'theme bento', 'theme zine',
    ];

    function addLine(cls, html) {
      const div = document.createElement('div');
      div.className = `tt-line ${cls}`;
      div.innerHTML = html;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
    }

    function run(raw) {
      const clean = String(raw || '').trim().toLowerCase();
      if (!clean) return;
      history.push(raw.trim());
      idx = history.length;

      addLine('tt-cmd', `toon! &gt; ${esc(raw.trim())}`);
      if (clean === 'clear') {
        out.innerHTML = '';
        addLine('tt-sys', 'Screen wiped clean! Type <code>help</code> or <code>theme</code>.');
        return;
      }
      if (clean === 'theme' || clean.startsWith('theme ')) {
        const arg = clean.slice(5).trim();
        const bridge = global.PortfolioThemeBridge;
        if (bridge?.handleThemeCommand) {
          const res = bridge.handleThemeCommand(arg);
          addLine(res.ok ? 'tt-out' : 'tt-err', esc(res.text).replace(/\n/g, '<br/>'));
        } else {
          addLine('tt-err', 'Theme bridge unavailable.');
        }
        return;
      }
      if (commands[clean]) {
        addLine('tt-out', esc(commands[clean]()).replace(/\n/g, '<br/>'));
      } else {
        addLine('tt-err', `WHOOPS! Unknown command "${esc(clean)}". Try <code>help</code>.`);
      }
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

    document.querySelectorAll('[data-toon-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        run(btn.dataset.toonCmd);
        input.focus();
      });
    });
    clearBtn?.addEventListener('click', () => {
      run('clear');
      input.focus();
    });
  }

  function initPostcardAndScroll() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.copy;
        navigator.clipboard?.writeText(val).catch(() => {});
        toast(`Copied ${btn.dataset.label}: ${val}`);
      });
    });

    const form = document.getElementById('toonForm');
    const status = document.getElementById('tfStatus');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('tfName').value.trim();
      const email = document.getElementById('tfEmail').value.trim();
      const msg = document.getElementById('tfMsg').value.trim();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || msg.length < 6) {
        if (status) {
          status.className = 'tf-status err';
          status.textContent = 'Fill in your name, a valid email, and a short message!';
        }
        return;
      }
      if (status) {
        status.className = 'tf-status';
        status.textContent = `Sending postcard from ${name}...`;
      }
      toast('Opening email draft!');
      const subj = encodeURIComponent(`Comic Portfolio Note from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
      setTimeout(() => {
        global.location.href = `mailto:slantzer3112@gmail.com?subject=${subj}&body=${body}`;
        form.reset();
      }, 600);
    });

    const burger = document.getElementById('toonBurger');
    const mNav = document.getElementById('toonMobileNav');
    burger?.addEventListener('click', () => {
      const open = mNav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    mNav?.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        mNav.classList.remove('open');
        burger?.setAttribute('aria-expanded', 'false');
        burger?.setAttribute('aria-label', 'Open menu');
      })
    );

    const bar = document.getElementById('comicProgress');
    const topBtn = document.getElementById('toonTop');
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.toon-nav a'));

    function onScroll() {
      const sy = global.scrollY || 0;
      const max = Math.max(document.documentElement.scrollHeight - global.innerHeight, 1);
      if (bar) bar.style.width = `${Math.min(100, (sy / max) * 100)}%`;
      topBtn?.classList.toggle('show', sy > 300);

      let active = sections[0]?.id;
      sections.forEach((sec) => {
        if (sy >= sec.offsetTop - 160) active = sec.id;
      });
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${active}`));
    }
    global.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    topBtn?.addEventListener('click', () => global.scrollTo({ top: 0, behavior: 'smooth' }));

    const els = Array.from(document.querySelectorAll('.reveal'));
    if ('IntersectionObserver' in global) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) en.target.classList.add('in');
          });
        },
        { threshold: 0.12 }
      );
      els.forEach((el) => obs.observe(el));
    } else {
      els.forEach((el) => el.classList.add('in'));
    }
  }

  function boot() {
    initTheme();
    initStickersAndOrigin();
    initIssues();
    initTerminal();
    initPostcardAndScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);

(function () {
  function initToonLab() {
    const log = document.getElementById('toonLabLog');
    const badge = document.getElementById('toonLabBadge');
    if (!log || !badge) return;
    const MAP = {
      ok:      ['200 OK', 'UI shows spinner (12ms) → Gateway validates JWT → Redis cache hit → State updated with 8 records!'],
      auth:    ['401 AUTH', 'Gateway intercepts missing Bearer header → returns 401 → Frontend redirects to refresh-token flow!'],
      limit:   ['429 LIMIT', 'Redis token bucket empty → Gateway rejects with Retry-After: 1s → UI backs off cleanly without crashing!'],
      offline: ['QUEUED', 'Network drop detected → Mutation saved to local Hive/SQLite → Replayed with conflict check on reconnect!'],
    };
    document.querySelectorAll('[data-toon-req]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [code, msg] = MAP[btn.dataset.toonReq] || MAP.ok;
        badge.textContent = code;
        log.textContent = msg;
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initToonLab);
  else initToonLab();
})();
