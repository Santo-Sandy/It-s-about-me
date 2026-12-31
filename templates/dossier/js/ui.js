/**
 * Interactive UI rendering: Dual-lens switcher, Systems master-detail table,
 * Slide-over Architecture Dossier drawer with clickable topology inspector,
 * Capability Matrix with proof deep-links, Career Ledger, Command Palette
 * (Cmd/Ctrl+K), clipboard copy toasts, IST clock, and accessible contact form.
 */
(function (global) {
  const Dossier = (global.Dossier = global.Dossier || {});
  const data = () => Dossier.data;

  const state = {
    lens: localStorage.getItem('dossier_lens') || 'architect',
    sysFilter: 'all',
    sysSearch: '',
    activeSysId: null,
    activeCapId: 'mobile',
    paletteIdx: 0,
    lastFocused: null,
  };
  let isInitialLensRender = true;

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }
  Dossier.toast = showToast;

  function copyText(text, label) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Copied ${label}: ${text}`),
        () => showToast(`${label}: ${text}`)
      );
    } else {
      showToast(`${label}: ${text}`);
    }
  }

  /* Live IST Clock in Left Rail */
  function initClock() {
    const clockEl = document.getElementById('istClock');
    if (!clockEl) return;
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const tick = () => {
      clockEl.textContent = `${fmt.format(new Date())} IST`;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* Dual-Lens Mode (Recruiter / Architect) */
  function renderLens() {
    const lensData = data().lenses[state.lens] || data().lenses.architect;
    document.querySelectorAll('.lens-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lens === state.lens));
    });

    const refEl = document.getElementById('heroDocRef');
    const titleEl = document.getElementById('heroTitle');
    const copyEl = document.getElementById('heroCopy');
    const proofEl = document.getElementById('proofStrip');
    const pillarsEl = document.getElementById('pillarsGrid');

    if (refEl) refEl.innerHTML = `<strong>${lensData.ref}</strong> · SANTHOSH&nbsp;G`;
    if (titleEl) {
      const idx = lensData.headline.indexOf(lensData.headlineAccent);
      if (idx >= 0) {
        const prefix = lensData.headline.slice(0, idx);
        titleEl.innerHTML = `${prefix}<span class="accent-mark">${lensData.headlineAccent}</span>`;
      } else {
        titleEl.textContent = lensData.headline;
      }
      if (!isInitialLensRender) {
        titleEl.classList.remove('hero-enter', 'lens-fade');
        void titleEl.offsetWidth;
        titleEl.classList.add('lens-fade');
      }
    }
    if (copyEl) {
      copyEl.textContent = lensData.copy;
      if (!isInitialLensRender) {
        copyEl.classList.remove('hero-enter', 'lens-fade');
        void copyEl.offsetWidth;
        copyEl.classList.add('lens-fade');
      }
    }
    isInitialLensRender = false;
    if (proofEl) {
      proofEl.innerHTML = lensData.proof
        .map(
          (p) => `
          <div class="proof-cell">
            <div class="proof-val">${p.val}</div>
            <div class="proof-label">${p.label}</div>
            <div class="proof-note">${p.note}</div>
          </div>`
        )
        .join('');
    }
    if (pillarsEl) {
      pillarsEl.innerHTML = lensData.pillars
        .map(
          (pl) => `
          <article class="pillar-block">
            <span class="pillar-num">${pl.num}</span>
            <h3 class="pillar-title">${pl.title}</h3>
            <p class="pillar-text">${pl.text}</p>
          </article>`
        )
        .join('');
    }
    renderSystemsTable();
  }

  function initLensSwitcher() {
    document.querySelectorAll('.lens-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lens = btn.dataset.lens;
        localStorage.setItem('dossier_lens', state.lens);
        renderLens();
        showToast(`Switched to ${state.lens === 'architect' ? 'Architect' : 'Recruiter'} lens`);
      });
    });
    renderLens();
  }

  /* Selected Systems Index Table */
  function getFilteredSystems() {
    const q = state.sysSearch.trim().toLowerCase();
    return data().systems.filter((sys) => {
      const catOk = state.sysFilter === 'all' || sys.filterKeys.includes(state.sysFilter);
      if (!catOk) return false;
      if (!q) return true;
      return (
        sys.title.toLowerCase().includes(q) ||
        sys.domain.toLowerCase().includes(q) ||
        sys.stack.join(' ').toLowerCase().includes(q) ||
        sys.shortArchitect.toLowerCase().includes(q) ||
        sys.shortRecruiter.toLowerCase().includes(q)
      );
    });
  }

  function renderSystemsTable() {
    const body = document.getElementById('systemsRows');
    if (!body) return;
    const rows = getFilteredSystems();
    if (!rows.length) {
      body.innerHTML = `<div class="systems-empty">No systems match "${state.sysSearch}". Clear the filter or press Escape.</div>`;
      return;
    }

    body.innerHTML = rows
      .map((sys) => {
        const summary = state.lens === 'architect' ? sys.shortArchitect : sys.shortRecruiter;
        const isOpen = state.activeSysId === sys.id;
        return `
          <button type="button" class="sys-row${isOpen ? ' is-open' : ''}" data-sys-id="${sys.id}" aria-label="Inspect ${sys.title} dossier">
            <span class="sys-id">${sys.num}</span>
            <span class="sys-name-wrap">
              <div class="sys-name">${sys.title}</div>
              <div class="sys-summary">${summary}</div>
            </span>
            <span class="sys-domain">${sys.domain}</span>
            <span class="sys-stack">${sys.stack.slice(0, 3).join(' · ')}</span>
            <span class="sys-year">${sys.year}</span>
            <span class="sys-open-label">Inspect →</span>
          </button>`;
      })
      .join('');

    body.querySelectorAll('.sys-row').forEach((row) => {
      row.addEventListener('click', () => openDossier(row.dataset.sysId, row));
    });
  }

  /* Slide-Over Architecture Dossier Drawer */
  function openDossier(id, triggerEl = null) {
    const sys = data().systems.find((s) => s.id === id);
    const backdrop = document.getElementById('dossierBackdrop');
    if (!sys || !backdrop) return;

    state.lastFocused = triggerEl || document.activeElement;
    state.activeSysId = id;
    renderSystemsTable();

    document.getElementById('drawerKicker').textContent = `SYSTEM ${sys.num} // ${sys.domain.toUpperCase()}`;
    document.getElementById('drawerTitle').textContent = sys.title;
    document.getElementById('drawerSubtitle').textContent =
      state.lens === 'architect' ? sys.shortArchitect : sys.shortRecruiter;
    document.getElementById('drawerMeta').innerHTML = `
      <div class="drawer-meta-cell"><span>Role</span><strong>${sys.role}</strong></div>
      <div class="drawer-meta-cell"><span>Year</span><strong>${sys.year}</strong></div>
      <div class="drawer-meta-cell"><span>Outcome</span><strong>${sys.outcome}</strong></div>
    `;
    document.getElementById('drawerContext').textContent = sys.context;
    document.getElementById('drawerProblem').textContent = sys.problem;

    // Interactive Topology Node Inspector
    const nodesWrap = document.getElementById('topoNodes');
    const detailRole = document.getElementById('topoRole');
    const detailRisk = document.getElementById('topoRisk');
    const renderTopo = (activeIdx) => {
      nodesWrap.innerHTML = sys.topology
        .map((node, idx) => {
          const arrow = idx < sys.topology.length - 1 ? `<span class="topo-arrow" aria-hidden="true">→</span>` : '';
          return `<button type="button" class="topo-node" data-topo-idx="${idx}" aria-pressed="${idx === activeIdx}">${node.label}</button>${arrow}`;
        })
        .join('');
      const selected = sys.topology[activeIdx];
      if (detailRole) detailRole.textContent = selected.role;
      if (detailRisk) detailRisk.textContent = selected.risk;
      nodesWrap.querySelectorAll('.topo-node').forEach((n) => {
        n.addEventListener('click', () => renderTopo(parseInt(n.dataset.topoIdx, 10)));
      });
    };
    renderTopo(0);

    document.getElementById('drawerAdrs').innerHTML = sys.decisions
      .map((d) => `<div class="adr-item"><strong>${d.title}</strong><span>${d.detail}</span></div>`)
      .join('');
    document.getElementById('drawerTags').innerHTML = sys.stack.map((t) => `<span class="tag">${t}</span>`).join('');
    document.getElementById('drawerRepo').href = sys.repo;

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (history.replaceState) {
      history.replaceState(null, '', `#system/${id}`);
    }
    document.getElementById('drawerClose')?.focus();
  }

  function closeDossier() {
    const backdrop = document.getElementById('dossierBackdrop');
    if (!backdrop || !backdrop.classList.contains('open')) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    state.activeSysId = null;
    renderSystemsTable();
    if (history.replaceState && location.hash.startsWith('#system/')) {
      history.replaceState(null, '', '#systems');
    }
    state.lastFocused?.focus?.();
  }

  function cycleDossier(delta) {
    if (!state.activeSysId) return;
    const list = data().systems;
    const idx = list.findIndex((s) => s.id === state.activeSysId);
    const next = list[(idx + delta + list.length) % list.length];
    openDossier(next.id, state.lastFocused);
  }

  Dossier.openDossier = openDossier;
  Dossier.closeDossier = closeDossier;

  function initSystems() {
    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.sysFilter = tab.dataset.filter;
        document.querySelectorAll('.filter-tab').forEach((t) => {
          t.setAttribute('aria-pressed', String(t === tab));
        });
        renderSystemsTable();
      });
    });

    const searchInput = document.getElementById('systemsSearch');
    searchInput?.addEventListener('input', (e) => {
      state.sysSearch = e.target.value;
      renderSystemsTable();
    });

    document.getElementById('drawerClose')?.addEventListener('click', closeDossier);
    document.getElementById('drawerPrev')?.addEventListener('click', () => cycleDossier(-1));
    document.getElementById('drawerNext')?.addEventListener('click', () => cycleDossier(1));
    document.getElementById('dossierBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'dossierBackdrop') closeDossier();
    });

    // Deep link support (#system/fieldsync)
    if (location.hash.startsWith('#system/')) {
      const slug = location.hash.replace('#system/', '');
      if (data().systems.some((s) => s.id === slug)) {
        setTimeout(() => openDossier(slug), 120);
      }
    }
  }

  /* Capability Matrix */
  function renderMatrixInspector() {
    const cap = data().capabilities.find((c) => c.id === state.activeCapId) || data().capabilities[0];
    if (!cap) return;

    document.getElementById('capInspectorHead').textContent = `LAYER // ${cap.domain.toUpperCase()} (${cap.tier})`;
    document.getElementById('capInspectorTitle').textContent = cap.domain;
    document.getElementById('capInspectorSummary').textContent = cap.summary;
    document.getElementById('capDepthBars').innerHTML = cap.depths
      .map(
        (d) => `
        <div class="depth-bar-row">
          <div class="depth-bar-top"><span>${d.name}</span><span>${d.level}</span></div>
          <div class="depth-track"><div class="depth-fill" style="--fill-w: ${d.width}"></div></div>
        </div>`
      )
      .join('');

    const linksWrap = document.getElementById('capProofLinks');
    linksWrap.innerHTML = cap.proofIds
      .map((pid) => {
        const sys = data().systems.find((s) => s.id === pid);
        return sys ? `<button type="button" class="proof-link-btn" data-open-sys="${sys.id}">${sys.num} ${sys.title} →</button>` : '';
      })
      .join('');
    linksWrap.querySelectorAll('[data-open-sys]').forEach((b) => {
      b.addEventListener('click', () => openDossier(b.dataset.openSys, b));
    });
  }

  function initMatrix() {
    const wrap = document.getElementById('matrixRows');
    if (!wrap) return;
    wrap.innerHTML = data().capabilities
      .map(
        (cap) => `
        <button type="button" class="matrix-row" data-cap-id="${cap.id}" aria-pressed="${cap.id === state.activeCapId}">
          <span class="matrix-domain">${cap.domain}</span>
          <span class="matrix-techs">${cap.techs.map((t) => `<span class="tag">${t}</span>`).join('')}</span>
          <span class="matrix-tier">${cap.tier}</span>
        </button>`
      )
      .join('');

    wrap.querySelectorAll('.matrix-row').forEach((row) => {
      row.addEventListener('click', () => {
        state.activeCapId = row.dataset.capId;
        wrap.querySelectorAll('.matrix-row').forEach((r) => {
          r.setAttribute('aria-pressed', String(r === row));
        });
        renderMatrixInspector();
      });
    });
    renderMatrixInspector();
  }

  /* Career Ledger & Awards */
  function initLedger() {
    const list = document.getElementById('ledgerList');
    const awards = document.getElementById('awardsStrip');
    if (list) {
      list.innerHTML = data().ledger
        .map(
          (entry) => `
          <article class="ledger-row anim">
            <div>
              <div class="ledger-date">${entry.date}</div>
              <span class="ledger-kind${entry.isEdu ? ' edu' : ''}">${entry.kind}</span>
            </div>
            <div>
              <h3 class="ledger-role">${entry.role}</h3>
              <div class="ledger-org">${entry.org}</div>
              <ul class="ledger-points">${entry.points.map((p) => `<li>${p}</li>`).join('')}</ul>
              <div class="ledger-tags">${entry.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
            </div>
          </article>`
        )
        .join('');
    }
    if (awards) {
      awards.innerHTML = data().awards
        .map(
          (a) => `
          <div class="award-cell anim">
            <div class="award-rank">${a.rank}</div>
            <div class="award-title">${a.title}</div>
          </div>`
        )
        .join('');
    }
  }

  /* Command Palette (Cmd/Ctrl + K) */
  function buildPaletteItems() {
    const navItems = [
      { group: 'Navigate', label: '01 Overview & Thesis', meta: 'Jump · 1', action: () => location.assign('#overview') },
      { group: 'Navigate', label: '02 Selected Systems', meta: 'Jump · 2', action: () => location.assign('#systems') },
      { group: 'Navigate', label: '03 Capability Matrix', meta: 'Jump · 3', action: () => location.assign('#matrix') },
      { group: 'Navigate', label: '04 Career Ledger', meta: 'Jump · 4', action: () => location.assign('#ledger') },
      { group: 'Navigate', label: '05 Engineering Sandbox', meta: 'Jump · 5', action: () => location.assign('#sandbox') },
      { group: 'Navigate', label: '06 Command Terminal', meta: 'Jump · 6', action: () => location.assign('#terminal') },
      { group: 'Navigate', label: '07 Direct Inquiry', meta: 'Jump · 7', action: () => location.assign('#inquiry') },
    ];
    const sysItems = data().systems.map((sys) => ({
      group: 'Architecture Dossiers',
      label: `${sys.num} — ${sys.title}`,
      meta: sys.domain,
      action: () => openDossier(sys.id),
    }));
    const actionItems = [
      {
        group: 'Actions',
        label: 'Toggle Paper / Charcoal Theme',
        meta: 'Appearance',
        action: () => Dossier.toggleTheme?.(),
      },
      {
        group: 'Actions',
        label: `Switch to ${state.lens === 'architect' ? 'Recruiter' : 'Architect'} Lens`,
        meta: 'Perspective',
        action: () => {
          state.lens = state.lens === 'architect' ? 'recruiter' : 'architect';
          localStorage.setItem('dossier_lens', state.lens);
          renderLens();
        },
      },
      {
        group: 'Actions',
        label: 'Copy Email Address',
        meta: data().profile.email,
        action: () => copyText(data().profile.email, 'Email'),
      },
      {
        group: 'Actions',
        label: 'Print / Save Executive Brief (PDF)',
        meta: 'Print',
        action: () => global.print(),
      },
    ];
    return [...actionItems, ...sysItems, ...navItems];
  }

  function initPalette() {
    const backdrop = document.getElementById('paletteBackdrop');
    const input = document.getElementById('paletteInput');
    const listEl = document.getElementById('paletteList');
    if (!backdrop || !input || !listEl) return;

    let currentItems = [];

    function render(query = '') {
      const q = query.trim().toLowerCase();
      currentItems = buildPaletteItems().filter(
        (it) => !q || it.label.toLowerCase().includes(q) || it.meta.toLowerCase().includes(q) || it.group.toLowerCase().includes(q)
      );
      state.paletteIdx = 0;

      if (!currentItems.length) {
        listEl.innerHTML = `<div class="palette-empty">No matching dossier or command.</div>`;
        return;
      }

      let lastGroup = '';
      listEl.innerHTML = currentItems
        .map((it, idx) => {
          const head = it.group !== lastGroup ? `<div class="palette-group-label">${it.group}</div>` : '';
          lastGroup = it.group;
          return `${head}<button type="button" class="palette-item${idx === 0 ? ' selected' : ''}" data-pidx="${idx}"><span>${it.label}</span><span class="palette-item-meta">${it.meta}</span></button>`;
        })
        .join('');

      listEl.querySelectorAll('.palette-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = currentItems[parseInt(btn.dataset.pidx, 10)];
          close();
          picked?.action?.();
        });
      });
    }

    function open() {
      state.lastFocused = document.activeElement;
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
      input.value = '';
      render('');
      setTimeout(() => input.focus(), 20);
    }

    function close() {
      if (!backdrop.classList.contains('open')) return;
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
      state.lastFocused?.focus?.();
    }

    Dossier.openPalette = open;
    Dossier.closePalette = close;

    document.querySelectorAll('[data-open-palette]').forEach((btn) => btn.addEventListener('click', open));
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
    input.addEventListener('input', (e) => render(e.target.value));
    input.addEventListener('keydown', (e) => {
      if (!currentItems.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        state.paletteIdx = (state.paletteIdx + dir + currentItems.length) % currentItems.length;
        listEl.querySelectorAll('.palette-item').forEach((el, idx) => {
          el.classList.toggle('selected', idx === state.paletteIdx);
        });
        listEl.querySelector('.palette-item.selected')?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const picked = currentItems[state.paletteIdx];
        close();
        picked?.action?.();
      }
    });
  }

  /* Accessible Contact Form with Error Summary */
  function initContact() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy, btn.dataset.copyLabel || 'Value'));
    });

    const form = document.getElementById('inquiryForm');
    const summary = document.getElementById('errorSummary');
    const feedback = document.getElementById('formFeedback');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inqName');
      const email = document.getElementById('inqEmail');
      const msg = document.getElementById('inqMsg');
      const role = document.getElementById('inqRole')?.value || 'Engineering Role';

      const errors = [];
      const setErr = (input, errId, text) => {
        const el = document.getElementById(errId);
        if (el) el.textContent = text;
        input?.setAttribute('aria-invalid', text ? 'true' : 'false');
        if (text) errors.push({ input, text });
      };

      setErr(name, 'errName', !name.value.trim() ? 'Enter your name.' : '');
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      setErr(email, 'errEmail', !email.value.trim() ? 'Enter an email address.' : !validEmail ? 'Enter a valid email address.' : '');
      setErr(msg, 'errMsg', msg.value.trim().length < 10 ? 'Share at least a short note (10+ characters).' : '');

      if (errors.length) {
        if (summary) {
          summary.textContent = `Please fix ${errors.length} field${errors.length > 1 ? 's' : ''}: ${errors.map((x) => x.text).join(' ')}`;
          summary.classList.add('show');
          summary.focus();
        }
        if (feedback) feedback.textContent = '';
        return;
      }

      if (summary) summary.classList.remove('show');
      if (feedback) feedback.textContent = `Prepared draft for ${data().profile.email}. Opening email client...`;
      showToast('Launching email client');

      const subject = encodeURIComponent(`[${role}] Inquiry from ${name.value.trim()}`);
      const body = encodeURIComponent(`Name: ${name.value.trim()}\nEmail: ${email.value.trim()}\nScope: ${role}\n\n${msg.value.trim()}`);
      setTimeout(() => {
        global.location.href = `mailto:${data().profile.email}?subject=${subject}&body=${body}`;
        form.reset();
      }, 600);
    });
  }

  /* Theme Switcher */
  function initTheme() {
    let flipTimer = null;

    function apply(dark, animate = false) {
      if (animate) {
        document.documentElement.classList.add('theme-switching');
        document.querySelectorAll('[data-theme-toggle]').forEach((btn) => btn.classList.add('is-flipping'));
        clearTimeout(flipTimer);
        flipTimer = setTimeout(() => {
          document.documentElement.classList.remove('theme-switching');
          document.querySelectorAll('[data-theme-toggle]').forEach((btn) => btn.classList.remove('is-flipping'));
        }, 380);
      }
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      localStorage.setItem('dossier_theme', dark ? 'dark' : 'light');
      const label = dark ? 'Dark' : 'Light';
      document.querySelectorAll('[data-theme-label]').forEach((el) => (el.textContent = label));
      document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(dark));
        btn.setAttribute('aria-label', `Switch to ${dark ? 'Light' : 'Dark'} theme`);
        btn.setAttribute('title', `Switch to ${dark ? 'Light' : 'Dark'} theme`);
      });
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#111011' : '#faf9f7');
    }

    const stored = localStorage.getItem('dossier_theme');
    const prefersDark = global.matchMedia('(prefers-color-scheme: dark)').matches;
    apply(stored ? stored === 'dark' : prefersDark, false);

    Dossier.toggleTheme = () => {
      const nextDark = document.documentElement.getAttribute('data-theme') !== 'dark';
      apply(nextDark, true);
      showToast(`Theme: ${nextDark ? 'Dark (Slate)' : 'Light (Paper)'}`);
    };

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', Dossier.toggleTheme);
    });
  }

  Dossier.initUI = function initUI() {
    initTheme();
    initClock();
    initLensSwitcher();
    initSystems();
    initMatrix();
    initLedger();
    initPalette();
    initContact();
  };
})(window);
