(function () {
  const D = window.SANTO_DATA || {};
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const DOMAIN_ICONS = [
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 18h.01"/></svg>',
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/></svg>',
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M7 14l2 2 4-4"/></svg>',
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 6v6c0 5.5 3.4 9.7 8 11 4.6-1.3 8-5.5 8-11V6l-8-4z"/><path d="m9 12 2 2 4-4"/></svg>',
  ];

  const DOMAIN_COLORS = ['#1d4ed8', '#0284c7', '#0f766e', '#334155', '#4f46e5'];

  const RIBBON_ITEMS = [
    'Flutter', 'Dart', 'Go 1.24', 'Fiber v2', 'pgx/v5', 'Spring Boot 3.3', 'Java 21',
    'Angular 21', 'Angular SSR', 'PostgreSQL', 'Redis', 'MongoDB 7', 'MinIO S3',
    'Riverpod', 'BLoC', 'RxJS', 'Docker Compose', 'Firebase Rules',
  ];

  const CASE_BRIEFS = {
    '01': {
      flow: ['Flutter UI', 'Hive / SQLite Queue', 'REST Sync API'],
      problem: 'Field teams work in intermittent or zero-connectivity zones where failed requests cannot silently drop operational records.',
      approach: [
        'Persists mutations durably in local Hive/SQLite transactional queues before UI confirmation.',
        'Replays queued operations on reconnect with version checks to detect divergent edits deterministically.',
        'Scopes local session storage per authenticated user to avoid leakage across shared devices.',
      ],
    },
    '02': {
      flow: ['API Gateway', 'Redis Cache', 'PostgreSQL'],
      problem: 'Growing multi-tenant request volume required centralized auth enforcement, faster list queries, and clean service boundaries.',
      approach: [
        'Built decoupled Go services behind a rate-limited gateway with JWT RBAC and Redis token/read-through caching.',
        'Tuned composite B-Tree index column ordering and pooled connections via pgx/v5 and Bun ORM.',
        'Added strict request limits, panic recovery, and graceful shutdown patterns validated in access_hub.',
      ],
    },
    '03': {
      flow: ['Angular 21', 'Spring Boot 3.3', 'MinIO S3 + Mongo'],
      problem: 'An Android distribution platform needed high-concurrency I/O handling, device session security, and stateless binary uploads.',
      approach: [
        'Paired Java 21 virtual threads with MongoDB 7, Redis 7.2, and presigned MinIO/S3 APK upload URLs.',
        'Implemented JwtAuthenticationFilter, rotated RefreshTokens, UserSession tracking, and AuditLog records.',
        'Integrated MalwareScanService gates, OpenAPI contracts, and idempotent Stripe webhook processing.',
      ],
    },
    '04': {
      flow: ['Angular SSR', 'RxJS Streams', 'REST Contracts'],
      problem: 'Enterprise admin screens suffered from heavy initial payloads and redundant API calls during rapid filter interactions.',
      approach: [
        'Leveraged Angular 21 standalone architecture with @angular/ssr + Express for rapid first paint.',
        'Applied RxJS debounceTime, distinctUntilChanged, and switchMap pipelines to cancel stale searches.',
        'Trimmed response DTOs to reduce API payload overhead by 35% alongside Material/CDK and Chart.js views.',
      ],
    },
    '05': {
      flow: ['Flutter Client', 'Go 1.24 Fiber', 'MongoDB + FCM'],
      problem: 'Quick-commerce perishable delivery requires flexible weight variants, slot scheduling, OTP handoffs, and fast push alerts.',
      approach: [
        'Separated Go 1.24 Fiber v2 backend (hema-fruits-go) from companion Flutter client (hema-fruits-flutter).',
        'Modeled auth, catalog, cart/coupons, payments, subscriptions, uploads, and FCM alerts in modular handlers.',
        'Shipped pincode delivery checks, 2-hour delivery slots, and 24-hour perishable return workflows.',
      ],
    },
    '06': {
      flow: ['Dual-Persona UI', 'Node / Express', 'PostgreSQL'],
      problem: 'Buyers and merchants sharing one marketplace needed distinct dashboards, account switching, and clean requirement validation.',
      approach: [
        'Delivered SSO login, instant persona switching, buyer RCN requirement forms, and merchant response boards.',
        'Combined Flutter mobile clients, Angular 21 web workflows, and Express/PostgreSQL transactional APIs.',
        'Added subscription plan tiers and typed validators/services to keep order state predictable.',
      ],
    },
    '07': {
      flow: ['Excel Parser', 'Riverpod Models', 'QR + PDF Export'],
      problem: 'Batch school/office ID production relied on slow, error-prone manual layouts across hundreds of records.',
      approach: [
        'Separated excel_parser.dart, typed domain models, flip_card previews, qr_flutter codes, and export layers.',
        'Isolated memory-heavy image_export.dart and productionpdf.dart rendering from interactive widget trees.',
        'Managed cross-step pipeline state cleanly with Riverpod for repeatable batch generation.',
      ],
    },
    '08': {
      flow: ['Java / XML UI', 'Firebase Auth', 'Realtime DB'],
      problem: 'Real-time mobile messaging required snappy message sync, media attachments, and resilience during brief drops.',
      approach: [
        'Built native Android Java/XML messaging backed by Firebase Auth, Realtime Database, and Storage.',
        'Used targeted listener diffs and built-in offline write queueing to maintain smooth scroll performance.',
        'Earned 3rd Place at the State-Level Android App Championship.',
      ],
    },
  };

  function projectBucket(p) {
    const d = String(p.domain || '').toLowerCase();
    const r = String(p.role || '').toLowerCase();
    const t = String(p.title || '').toLowerCase();
    const st = (p.stack || []).join(' ').toLowerCase();
    if (d.includes('web') || (st.includes('angular') && !st.includes('spring') && !st.includes('flutter'))) return 'Web';
    if (r.includes('backend engineer') && !r.includes('mobile')) return 'Backend';
    if (r.includes('full-stack') || (r.includes('mobile') && r.includes('backend'))) return 'Full-Stack';
    if (st.includes('flutter') || r.includes('android') || t.includes('mobile')) return 'Mobile';
    return 'Full-Stack';
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('execToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function moveGlider(glider, activeEl) {
    if (!glider || !activeEl) return;
    const parent = glider.parentElement;
    if (!parent) return;
    const x = activeEl.offsetLeft - 3;
    glider.style.width = `${activeEl.offsetWidth}px`;
    glider.style.transform = `translate3d(${x}px, 0, 0)`;
  }

  function bindSpotlights(scope = document) {
    if (prefersReduced) return;
    scope.querySelectorAll('.spot-card').forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = '1';
      let raf = 0;
      card.addEventListener('pointermove', (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
          raf = 0;
        });
      });
    });
  }

  function observeReveals(scope = document) {
    const els = Array.from(scope.querySelectorAll('.reveal-head, .reveal-item, .domain-meter')).filter(
      (el) => !el.classList.contains('in-view')
    );
    if (!els.length) return;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in-view');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  function runCounters() {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count || 0);
      if (prefersReduced || target <= 0) {
        el.textContent = String(target);
        return;
      }
      const dur = 850;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function initTheme() {
    const btn = document.getElementById('themeToggle');
    const meta = document.querySelector('meta[name="theme-color"]');
    function apply(dark) {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      meta?.setAttribute('content', dark ? '#080d16' : '#f6f8fc');
      try { localStorage.setItem('executive_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((el) => {
        el.textContent = dark ? 'Dark' : 'Light';
      });
      btn?.setAttribute('aria-pressed', String(dark));
      btn?.setAttribute('aria-label', `Switch to ${dark ? 'Light' : 'Dark'} theme`);
    }
    apply(document.documentElement.getAttribute('data-theme') === 'dark');
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }

  function renderRibbon() {
    const track = document.getElementById('ribbonTrack');
    if (!track) return;
    const pills = RIBBON_ITEMS.map((t) => `<span class="ribbon-pill">${esc(t)}</span>`).join('');
    track.innerHTML = pills + pills;
  }

  let applyRepoFilterExternal = () => {};

  function renderSkills() {
    const mount = document.getElementById('execSkills');
    const meter = document.getElementById('domainMeter');
    const skills = D.skills || [];
    if (!mount) return;
    const totalTools = skills.reduce((sum, s) => sum + s.items.length, 0);

    if (meter) {
      meter.innerHTML =
        `<div class="meter-bar">` +
        skills.map((sk, i) => `<div class="meter-seg" style="width:${(sk.items.length / totalTools) * 100}%;background:${DOMAIN_COLORS[i % DOMAIN_COLORS.length]};"></div>`).join('') +
        `</div>` +
        `<div class="meter-legend">` +
        skills.map((sk, i) => `<span class="meter-leg-item"><i style="background:${DOMAIN_COLORS[i % DOMAIN_COLORS.length]}"></i>${esc(sk.domain)} (${sk.items.length})</span>`).join('') +
        `</div>`;
    }

    mount.innerHTML = skills
      .map(
        (sk, idx) =>
          `<article class="skill-card spot-card reveal-item" style="--rd:${idx * 55}ms;">` +
          `  <div class="skill-card-head">` +
          `    <div class="skill-title-wrap"><span class="skill-ico" aria-hidden="true">${DOMAIN_ICONS[idx % DOMAIN_ICONS.length]}</span><h3>${esc(sk.domain)}</h3></div>` +
          `    <span class="skill-count">${sk.items.length} tools</span>` +
          `  </div>` +
          `  <p>${esc(sk.note)}</p>` +
          `  <div class="tag-row">${sk.items.map((it) => `<button type="button" class="tag" data-skill-q="${esc(it)}" title="Filter repositories by ${esc(it)}">${esc(it)}</button>`).join('')}</div>` +
          `</article>`
      )
      .join('');

    mount.querySelectorAll('[data-skill-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = btn.dataset.skillQ.split('(')[0].trim();
        const term = raw.replace(/\s+\d+(\.\d+)?$/i, '').split('/')[0].trim();
        applyRepoFilterExternal(term);
        document.getElementById('know-repos')?.scrollIntoView({ behavior: 'smooth' });
        showToast(`Filtered repositories for "${term}"`);
      });
    });

    const cntEl = document.getElementById('cntSkills');
    if (cntEl) cntEl.dataset.count = String(skills.length);
    document.getElementById('skillsMeta').textContent = `${skills.length} Domains · ${totalTools} Tools`;
    bindSpotlights(mount);
    observeReveals(mount);
  }

  /* Case-Study Slide-Over Drawer */
  let lastTrigger = null;
  function openCaseDrawer(pr, triggerBtn) {
    const scrim = document.getElementById('caseDrawer');
    const body = document.getElementById('drawerBody');
    if (!scrim || !body) return;
    lastTrigger = triggerBtn || null;
    const brief = CASE_BRIEFS[pr.num] || { flow: pr.stack.slice(0, 3), problem: pr.summary, approach: [pr.summary] };

    document.getElementById('drawerKicker').textContent = `#${pr.num} · ${pr.domain} · ${pr.year}`;
    document.getElementById('drawerTitle').textContent = pr.title;
    document.getElementById('drawerRole').textContent = pr.role;

    const flowHtml = brief.flow
      .map((n, i) => `${i > 0 ? '<span class="topo-arrow" aria-hidden="true">→</span>' : ''}<span class="topo-node">${esc(n)}</span>`)
      .join('');

    body.innerHTML =
      `<div class="dr-block"><h4>Architecture Flow</h4><div class="dr-flow">${flowHtml}</div></div>` +
      `<div class="dr-block"><h4>Problem Context</h4><p>${esc(brief.problem)}</p></div>` +
      `<div class="dr-block"><h4>Engineering Approach</h4><ul class="dr-list">${brief.approach.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul></div>` +
      `<div class="dr-block"><h4>Stack</h4><div class="tag-row">${pr.stack.map((st) => `<span class="tag">${esc(st)}</span>`).join('')}</div></div>` +
      `<div class="dr-block"><h4>Outcome</h4><div class="dr-outcome">${esc(pr.outcome)}</div></div>` +
      `<a class="dr-cta" href="${esc(pr.repo)}" target="_blank" rel="noopener noreferrer">${pr.repo.includes('github.com/Santo-Sandy/') ? 'Inspect Repository on GitHub ↗' : 'View GitHub Profile ↗'}</a>`;

    scrim.hidden = false;
    document.body.classList.add('drawer-open');
    requestAnimationFrame(() => scrim.classList.add('is-open'));
    setTimeout(() => document.getElementById('drawerClose')?.focus(), 80);
  }

  function closeCaseDrawer() {
    const scrim = document.getElementById('caseDrawer');
    if (!scrim || scrim.hidden) return;
    scrim.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    setTimeout(() => {
      scrim.hidden = true;
      lastTrigger?.focus();
    }, 300);
  }

  function initDrawerEvents() {
    document.getElementById('drawerClose')?.addEventListener('click', closeCaseDrawer);
    document.querySelector('[data-close-drawer]')?.addEventListener('click', closeCaseDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeCaseDrawer();
    });
  }

  function renderProjects() {
    const projects = (D.projects || []).map((p) => ({ ...p, bucket: projectBucket(p) }));
    const mount = document.getElementById('execProjects');
    const filterBar = document.getElementById('projFilters');
    const glider = document.getElementById('projGlider');
    if (!mount || !filterBar) return;

    const cats = ['All', 'Mobile', 'Backend', 'Full-Stack', 'Web'].filter(
      (c) => c === 'All' || projects.some((p) => p.bucket === c)
    );
    let active = 'All';

    function draw() {
      const shown = active === 'All' ? projects : projects.filter((p) => p.bucket === active);
      mount.innerHTML = shown
        .map((pr, idx) => {
          const flow = (CASE_BRIEFS[pr.num]?.flow || pr.stack.slice(0, 3))
            .map((n, i) => `${i > 0 ? '<span class="topo-arrow" aria-hidden="true">→</span>' : ''}<span class="topo-node">${esc(n)}</span>`)
            .join('');
          return (
            `<article class="proj-card spot-card reveal-item" style="--rd:${idx * 45}ms;">` +
            `  <div class="proj-visual">` +
            `    <span class="proj-wm" aria-hidden="true">${esc(pr.num)}</span>` +
            `    <div class="proj-top"><span>#${esc(pr.num)} · ${esc(pr.domain)}</span><span>${esc(pr.year)}</span></div>` +
            `    <div class="topo-flow" aria-label="Architecture flow">${flow}</div>` +
            `  </div>` +
            `  <div class="proj-body">` +
            `    <h3>${esc(pr.title)}</h3>` +
            `    <div class="proj-role">${esc(pr.role)}</div>` +
            `    <p>${esc(pr.summary)}</p>` +
            `    <div class="tag-row">${pr.stack.map((st) => `<span class="tag">${esc(st)}</span>`).join('')}</div>` +
            `    <span class="proj-outcome-chip">${esc(pr.outcome)}</span>` +
            `    <div class="proj-foot">` +
            `      <button type="button" class="brief-btn" data-brief="${esc(pr.num)}">Case Brief →</button>` +
            `      <a class="proj-link" href="${esc(pr.repo)}" target="_blank" rel="noopener noreferrer">${pr.repo.includes('github.com/Santo-Sandy/') ? 'Source Repo ↗' : 'GitHub ↗'}</a>` +
            `    </div>` +
            `  </div>` +
            `</article>`
          );
        })
        .join('');

      mount.querySelectorAll('[data-brief]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = projects.find((x) => x.num === btn.dataset.brief);
          if (found) openCaseDrawer(found, btn);
        });
      });

      bindSpotlights(mount);
      requestAnimationFrame(() => observeReveals(mount));
    }

    const buttonsHtml = cats
      .map((c) => {
        const n = c === 'All' ? projects.length : projects.filter((p) => p.bucket === c).length;
        return `<button type="button" role="tab" class="filter-btn" data-cat="${esc(c)}" aria-selected="${c === 'All'}">${esc(c)} (${n})</button>`;
      })
      .join('');
    filterBar.insertAdjacentHTML('beforeend', buttonsHtml);

    const fButtons = Array.from(filterBar.querySelectorAll('.filter-btn'));
    fButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.dataset.cat;
        fButtons.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.cat === active)));
        moveGlider(glider, btn);
        draw();
      });
    });

    const cntEl = document.getElementById('cntProjects');
    if (cntEl) cntEl.dataset.count = String(projects.length);
    draw();
    requestAnimationFrame(() => moveGlider(glider, fButtons[0]));
    window.addEventListener('resize', () => {
      const cur = fButtons.find((b) => b.dataset.cat === active) || fButtons[0];
      moveGlider(glider, cur);
    });
  }

  function renderKnowledge() {
    const repos = D.githubRepos || [];
    const arch = D.architectureDeepDives || [];
    const qa = D.interviewQA || [];

    const repoMount = document.getElementById('execRepos');
    const emptyMsg = document.getElementById('repoEmpty');
    const search = document.getElementById('repoSearch');
    const clearBtn = document.getElementById('repoClear');
    const countLabel = document.getElementById('repoCountLabel');
    const chipWrap = document.getElementById('repoStackChips');

    const QUICK = ['All', 'Go', 'Flutter', 'Java', 'Angular', 'Firebase', 'PHP'];
    let activeChip = 'All';

    function drawRepos(q) {
      if (!repoMount) return;
      const needle = String(q ?? '').trim().toLowerCase();
      if (clearBtn) clearBtn.hidden = !needle;
      const list = needle
        ? repos.filter((r) => `${r.name} ${r.lang} ${r.category} ${r.detail}`.toLowerCase().includes(needle))
        : repos;

      repoMount.innerHTML = list
        .map(
          (r, idx) =>
            `<article class="repo-card spot-card reveal-item in-view" style="--rd:${Math.min(idx * 25, 220)}ms;">` +
            `  <div class="repo-top">` +
            `    <a class="repo-name" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)} ↗</a>` +
            `    <span class="repo-lang">${esc(r.lang)}</span>` +
            `  </div>` +
            `  <p>${esc(r.detail)}</p>` +
            `  <div class="repo-foot"><span class="repo-cat">${esc(r.category)}</span><a class="repo-ext" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Open repo →</a></div>` +
            `</article>`
        )
        .join('');

      if (emptyMsg) emptyMsg.hidden = list.length > 0;
      if (countLabel) countLabel.textContent = `Showing ${list.length} of ${repos.length}`;
      bindSpotlights(repoMount);
    }

    if (chipWrap) {
      chipWrap.innerHTML = QUICK.map(
        (c) => `<button type="button" class="q-chip${c === 'All' ? ' active' : ''}" data-qchip="${esc(c)}">${esc(c)}</button>`
      ).join('');
      const chips = Array.from(chipWrap.querySelectorAll('.q-chip'));
      const syncChips = (val) => {
        chips.forEach((b) => b.classList.toggle('active', b.dataset.qchip.toLowerCase() === (val || 'all').toLowerCase()));
      };
      chips.forEach((b) => {
        b.addEventListener('click', () => {
          activeChip = b.dataset.qchip;
          const q = activeChip === 'All' ? '' : activeChip;
          if (search) search.value = q;
          syncChips(activeChip);
          drawRepos(q);
        });
      });

      applyRepoFilterExternal = (term) => {
        setKnowledgeTab('all');
        if (search) search.value = term;
        syncChips(term);
        drawRepos(term);
      };

      search?.addEventListener('input', () => {
        syncChips(search.value.trim() || 'All');
        drawRepos(search.value);
      });
      clearBtn?.addEventListener('click', () => {
        if (search) search.value = '';
        syncChips('All');
        drawRepos('');
        search?.focus();
      });
    }

    drawRepos('');

    const archMount = document.getElementById('execArch');
    if (archMount) {
      archMount.innerHTML = arch
        .map(
          (a, idx) =>
            `<article class="arch-card spot-card reveal-item" style="--rd:${idx * 50}ms;">` +
            `  <div class="arch-top"><span class="arch-code">ARCH-0${idx + 1}</span></div>` +
            `  <h4>${esc(a.title.replace(/^\d+\s*·\s*/, ''))}</h4>` +
            `  <div class="arch-src">${esc(a.repo)} — ${esc(a.summary)}</div>` +
            `  <ul>${a.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>` +
            `</article>`
        )
        .join('');
      bindSpotlights(archMount);
      observeReveals(archMount);
    }

    const qaMount = document.getElementById('execQa');
    const qaToggleAll = document.getElementById('qaToggleAll');
    if (qaMount) {
      qaMount.innerHTML = qa
        .map(
          (item, idx) =>
            `<div class="qa-item reveal-item" data-open="${idx === 0 ? 'true' : 'false'}" style="--rd:${idx * 35}ms;">` +
            `  <button type="button" class="qa-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">` +
            `    <span class="qa-num">0${idx + 1}</span>` +
            `    <span class="qa-q-text">${esc(item.q)}</span>` +
            `    <span class="qa-plus" aria-hidden="true"></span>` +
            `  </button>` +
            `  <div class="qa-panel"><div class="qa-panel-inner"><p>${esc(item.a)}</p></div></div>` +
            `</div>`
        )
        .join('');

      const items = Array.from(qaMount.querySelectorAll('.qa-item'));
      const syncToggleLabel = () => {
        if (!qaToggleAll) return;
        const allOpen = items.every((el) => el.dataset.open === 'true');
        qaToggleAll.textContent = allOpen ? 'Collapse All' : 'Expand All';
      };

      items.forEach((it) => {
        const trig = it.querySelector('.qa-trigger');
        trig?.addEventListener('click', () => {
          const open = it.dataset.open === 'true';
          it.dataset.open = String(!open);
          trig.setAttribute('aria-expanded', String(!open));
          syncToggleLabel();
        });
      });

      qaToggleAll?.addEventListener('click', () => {
        const shouldOpen = !items.every((el) => el.dataset.open === 'true');
        items.forEach((it) => {
          it.dataset.open = String(shouldOpen);
          it.querySelector('.qa-trigger')?.setAttribute('aria-expanded', String(shouldOpen));
        });
        syncToggleLabel();
      });

      syncToggleLabel();
      observeReveals(qaMount);
    }

    // Knowledge tabs with sliding glider
    const kTabs = Array.from(document.querySelectorAll('[data-ktab]'));
    const kGlider = document.getElementById('knowGlider');
    const kPanels = Array.from(document.querySelectorAll('[data-kpanel]'));

    function setKnowledgeTab(key) {
      kTabs.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.ktab === key)));
      const target = kTabs.find((b) => b.dataset.ktab === key) || kTabs[0];
      moveGlider(kGlider, target);
      kPanels.forEach((panel) => {
        panel.hidden = key !== 'all' && panel.dataset.kpanel !== key;
      });
    }

    kTabs.forEach((b) => b.addEventListener('click', () => setKnowledgeTab(b.dataset.ktab)));
    requestAnimationFrame(() => moveGlider(kGlider, kTabs[0]));
    window.addEventListener('resize', () => {
      const cur = kTabs.find((b) => b.getAttribute('aria-selected') === 'true') || kTabs[0];
      moveGlider(kGlider, cur);
    });

    document.getElementById('cntRepos').textContent = String(repos.length);
    document.getElementById('cntArch').textContent = String(arch.length);
    document.getElementById('cntQa').textContent = String(qa.length);
    const hrRepos = document.getElementById('cntHeroRepos');
    const hrArch = document.getElementById('cntHeroArch');
    if (hrRepos) hrRepos.dataset.count = String(repos.length);
    if (hrArch) hrArch.dataset.count = String(arch.length);
  }

  function initScrollUi() {
    const nav = document.getElementById('execNav');
    const readBar = document.getElementById('readBar');
    const toTop = document.getElementById('toTopBtn');
    const ringFill = document.getElementById('ringFill');
    const navGlider = document.getElementById('navGlider');
    const navLinks = Array.from(document.querySelectorAll('#navLinks a'));
    const sections = ['skills', 'projects', 'knowledge']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const CIRC = 106.8;

    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const frac = Math.min(1, y / max);
      if (readBar) readBar.style.width = `${frac * 100}%`;
      if (ringFill) ringFill.style.strokeDashoffset = String(CIRC * (1 - frac));
      if (nav) nav.classList.toggle('scrolled', y > 24);
      if (toTop) toTop.hidden = y < 340;

      let activeId = 'skills';
      for (const sec of sections) {
        if (y + 180 >= sec.offsetTop) activeId = sec.id;
      }
      navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === activeId));
      const curLink = navLinks.find((a) => a.dataset.nav === activeId);
      moveGlider(navGlider, curLink);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    requestAnimationFrame(onScroll);
  }

  function boot() {
    initTheme();
    renderRibbon();
    renderSkills();
    renderProjects();
    renderKnowledge();
    initDrawerEvents();
    initScrollUi();
    observeReveals(document);
    runCounters();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
