/**
 * Atelier Folio application logic: theme toggle pill, chapter spreads & filter,
 * archive index, slide-up case-study sheet, craft accordion, journey spine,
 * scroll-progress & bi-directional reveals, copy pills, and contact form.
 */
(function (global) {
  const Folio = (global.Folio = global.Folio || {});
  const prefersReduced = () => global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const RING_CIRC = 2 * Math.PI * 24;

  let activeFilter = 'all';
  let lastTrigger = null;
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function copyValue(val, label) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(val).then(
        () => showToast(`Copied ${label}: ${val}`),
        () => showToast(`${label}: ${val}`)
      );
    } else {
      showToast(`${label}: ${val}`);
    }
  }

  /* Theme Toggle Pill (Light Ivory <-> Dark Espresso) */
  function initTheme() {
    let flipTimer = null;
    function apply(dark, animate = false) {
      if (animate) {
        document.documentElement.classList.add('theme-animating');
        document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.classList.add('flip'));
        clearTimeout(flipTimer);
        flipTimer = setTimeout(() => {
          document.documentElement.classList.remove('theme-animating');
          document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.classList.remove('flip'));
        }, 360);
      }
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      localStorage.setItem('atelier_theme', dark ? 'dark' : 'light');
      document.querySelectorAll('[data-theme-label]').forEach((el) => {
        el.textContent = dark ? 'Dark' : 'Light';
      });
      document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(dark));
        btn.setAttribute('aria-label', `Switch to ${dark ? 'Light' : 'Dark'} theme`);
      });
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#141210' : '#f6f2ea');
    }

    const saved = localStorage.getItem('atelier_theme');
    const prefersDark = global.matchMedia('(prefers-color-scheme: dark)').matches;
    apply(saved ? saved === 'dark' : prefersDark, false);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextDark = document.documentElement.getAttribute('data-theme') !== 'dark';
        apply(nextDark, true);
        showToast(`Theme: ${nextDark ? 'Espresso Dark' : 'Ivory Light'}`);
      });
    });
  }

  /* Case-Study Slide-Up Sheet */
  function openSheet(project, triggerEl = null) {
    const backdrop = document.getElementById('sheetBackdrop');
    if (!project || !backdrop) return;
    lastTrigger = triggerEl || document.activeElement;

    document.getElementById('sheetKicker').textContent = `${project.domain} · ${project.year}`;
    document.getElementById('sheetTitle').textContent = project.title;
    document.getElementById('sheetSub').textContent = project.desc;
    document.getElementById('sheetContext').textContent = project.context;
    document.getElementById('sheetChallenge').textContent = project.challenge;
    document.getElementById('sheetSolution').textContent = project.solution;
    document.getElementById('sheetOutcome').textContent = project.outcome;
    document.getElementById('sheetRepo').href = project.repo;

    const flowEl = document.getElementById('sheetFlow');
    if (flowEl) {
      flowEl.innerHTML = (project.flow || [])
        .map((n, i) => {
          const arrow = i < project.flow.length - 1 ? `<span class="sheet-flow-arrow" aria-hidden="true">→</span>` : '';
          return `<span class="sheet-flow-node">${n}</span>${arrow}`;
        })
        .join('');
    }
    const tagsEl = document.getElementById('sheetTags');
    if (tagsEl) {
      tagsEl.innerHTML = (project.stack || []).map((t) => `<span class="tag-chip">${t}</span>`).join('');
    }

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('sheetClose')?.focus();
  }

  function closeSheet() {
    const backdrop = document.getElementById('sheetBackdrop');
    if (!backdrop?.classList.contains('open')) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastTrigger?.focus?.();
  }

  /* Featured Magazine Spreads & Archive */
  function renderWorks() {
    const spreadsWrap = document.getElementById('spreadsList');
    const archiveWrap = document.getElementById('archiveGrid');
    const allProjects = [...Folio.data.featured, ...Folio.data.archive];

    const matches = (item) => activeFilter === 'all' || item.category.split(/\s+/).includes(activeFilter);
    const featFiltered = Folio.data.featured.filter(matches);
    const archFiltered = Folio.data.archive.filter(matches);

    if (spreadsWrap) {
      if (!featFiltered.length) {
        spreadsWrap.innerHTML = `<p style="color:var(--ink-muted);font-style:italic;">No flagship spreads in this category — browse matching entries in the Archive below.</p>`;
      } else {
        spreadsWrap.innerHTML = featFiltered
          .map(
            (p, idx) => `
            <article class="spread${idx % 2 === 1 ? ' reverse' : ''} reveal in">
              <div class="spread-plate ${p.plateClass}">
                ${Folio.renderMotif(p.motif)}
                <div class="plate-top"><span>${p.issue}</span><span>${p.year}</span></div>
                <div class="plate-caption">${p.plateCaption}</div>
              </div>
              <div class="spread-copy">
                <div class="spread-meta"><span>${p.domain}</span></div>
                <h3 class="spread-title">${p.title}</h3>
                <p class="spread-desc">${p.desc}</p>
                <div class="spread-outcome">${p.outcome}</div>
                <div class="spread-tags">${p.stack.map((t) => `<span class="tag-chip">${t}</span>`).join('')}</div>
                <div class="spread-actions">
                  <button type="button" class="pill-btn" data-open-case="${p.id}">Read case study →</button>
                  <a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>
                </div>
              </div>
            </article>`
          )
          .join('');
      }
      spreadsWrap.querySelectorAll('[data-open-case]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const proj = allProjects.find((x) => x.id === btn.dataset.openCase);
          openSheet(proj, btn);
        });
      });
    }

    if (archiveWrap) {
      archiveWrap.innerHTML = archFiltered
        .map(
          (p) => `
          <button type="button" class="archive-item reveal in" data-open-case="${p.id}">
            <div class="arch-top"><span>${p.domain}</span><span>${p.year}</span></div>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <span class="arch-foot">Open notes →</span>
          </button>`
        )
        .join('');
      archiveWrap.querySelectorAll('[data-open-case]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const proj = allProjects.find((x) => x.id === btn.dataset.openCase);
          openSheet(proj, btn);
        });
      });
    }
  }

  function initWorks() {
    document.querySelectorAll('.wf-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll('.wf-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderWorks();
      });
    });
    renderWorks();

    document.getElementById('sheetClose')?.addEventListener('click', closeSheet);
    document.getElementById('sheetBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'sheetBackdrop') closeSheet();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSheet();
    });
  }

  /* Craft Chapter Accordion */
  function initCraft() {
    const wrap = document.getElementById('craftAccordion');
    if (!wrap) return;
    wrap.innerHTML = Folio.data.craft
      .map(
        (c, idx) => `
        <div class="craft-item">
          <button type="button" class="craft-trigger" aria-expanded="${idx === 0}" aria-controls="cp-${idx}" id="ct-${idx}">
            <span class="craft-trigger-left">
              <span class="craft-num">${c.num}</span>
              <span class="craft-name">${c.name}</span>
            </span>
            <span class="craft-plus" aria-hidden="true">+</span>
          </button>
          <div class="craft-panel" id="cp-${idx}" role="region" aria-labelledby="ct-${idx}" data-open="${idx === 0}">
            <div class="craft-panel-inner">
              <div class="craft-panel-pad">
                <p>${c.desc}</p>
                <div class="craft-chips">${c.chips.map((t) => `<span class="tag-chip">${t}</span>`).join('')}</div>
              </div>
            </div>
          </div>
        </div>`
      )
      .join('');

    wrap.querySelectorAll('.craft-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        const willOpen = btn.getAttribute('aria-expanded') !== 'true';
        wrap.querySelectorAll('.craft-trigger').forEach((other) => {
          other.setAttribute('aria-expanded', 'false');
          document.getElementById(other.getAttribute('aria-controls'))?.setAttribute('data-open', 'false');
        });
        if (willOpen) {
          btn.setAttribute('aria-expanded', 'true');
          panel?.setAttribute('data-open', 'true');
        }
      });
    });
  }

  /* Biographical Journey Spine */
  function initJourney() {
    const list = document.getElementById('journeyEntries');
    if (!list) return;
    list.innerHTML = Folio.data.journey
      .map(
        (j) => `
        <article class="j-entry reveal">
          <span class="j-dot" aria-hidden="true"></span>
          <div>
            <div class="j-year">${j.year}</div>
            <div class="j-kind">${j.kind}</div>
          </div>
          <div>
            <h3 class="j-role">${j.role}</h3>
            <div class="j-org">${j.org}</div>
            <ul class="j-points">${j.points.map((p) => `<li>${p}</li>`).join('')}</ul>
          </div>
        </article>`
      )
      .join('');
  }

  /* Scroll Progress, Journey Spine Fill, Active Nav & Back-to-Top Ring */
  function initScrollAndNav() {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.chapter-nav a, .mobile-nav a'));
    const toTop = document.getElementById('toTop');
    const ringFill = document.getElementById('toTopRing');
    const spine = document.getElementById('journeySpine');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');

    mobileBtn?.addEventListener('click', () => {
      const open = !mobileNav?.classList.contains('open');
      mobileNav?.classList.toggle('open', open);
      mobileBtn.setAttribute('aria-expanded', String(open));
      mobileBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    mobileNav?.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
        mobileBtn?.setAttribute('aria-label', 'Open menu');
      })
    );

    let ticking = false;
    function update() {
      ticking = false;
      const sy = global.scrollY || 0;
      const vh = global.innerHeight || 1;
      const max = Math.max(document.documentElement.scrollHeight - vh, 1);
      const pct = Math.min(1, Math.max(0, sy / max));

      root.style.setProperty('--scroll-progress', pct.toFixed(4));
      if (ringFill) ringFill.style.strokeDashoffset = (RING_CIRC * (1 - pct)).toFixed(2);
      toTop?.classList.toggle('show', sy > 320);

      if (spine && !prefersReduced()) {
        const r = spine.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, (vh * 0.72 - r.top) / Math.max(r.height, 1)));
        root.style.setProperty('--spine-progress', prog.toFixed(4));
      } else if (spine) {
        root.style.setProperty('--spine-progress', '1');
      }

      let current = sections[0]?.id || '';
      if (sy + vh >= document.documentElement.scrollHeight - 40 && sections.length) {
        current = sections[sections.length - 1].id;
      } else {
        sections.forEach((sec) => {
          if (sy >= sec.offsetTop - 180) current = sec.id;
        });
      }
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    global.addEventListener('scroll', onScroll, { passive: true });
    global.addEventListener('resize', onScroll, { passive: true });
    update();

    toTop?.addEventListener('click', () => {
      global.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
    });

    // Bi-directional calm scroll reveals
    const targets = document.querySelectorAll('.reveal');
    if (prefersReduced() || !('IntersectionObserver' in global)) {
      targets.forEach((el) => el.classList.add('in'));
      return;
    }
    let lastY = global.scrollY || 0;
    let dir = 'down';
    global.addEventListener('scroll', () => {
      const c = global.scrollY || 0;
      if (Math.abs(c - lastY) > 2) {
        dir = c >= lastY ? 'down' : 'up';
        lastY = c;
      }
    }, { passive: true });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove('from-top');
            e.target.classList.add('in');
          } else {
            e.target.classList.remove('in');
            e.target.classList.toggle('from-top', dir === 'up' || e.boundingClientRect.top < 0);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );
    targets.forEach((el) => obs.observe(el));
  }

  /* Copy pills & Contact form */
  function initContact() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => copyValue(btn.dataset.copy, btn.dataset.copyLabel || 'Info'));
    });

    const form = document.getElementById('noteForm');
    const status = document.getElementById('noteStatus');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('nName').value.trim();
      const email = document.getElementById('nEmail').value.trim();
      const msg = document.getElementById('nMsg').value.trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !validEmail || msg.length < 8) {
        if (status) {
          status.className = 'note-status err';
          status.textContent = 'Please provide your name, a valid email, and a brief note.';
        }
        return;
      }
      if (status) {
        status.className = 'note-status';
        status.textContent = `Thanks, ${name} — opening your email client...`;
      }
      showToast('Opening email draft');
      const subject = encodeURIComponent(`Portfolio Note from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
      setTimeout(() => {
        global.location.href = `mailto:slantzer3112@gmail.com?subject=${subject}&body=${body}`;
        form.reset();
      }, 650);
    });
  }

  function boot() {
    initTheme();
    initWorks();
    initCraft();
    Folio.initStoryboard?.();
    initJourney();
    Folio.initTerminal?.();
    initContact();
    initScrollAndNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
