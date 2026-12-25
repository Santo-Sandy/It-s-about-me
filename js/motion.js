/**
 * Motion, navigation rail tracking, mobile drawer, back-to-top scroll control,
 * bi-directional scroll reveals, and global keyboard shortcuts (1-6, Cmd/Ctrl+K, Esc).
 */
(function (global) {
  const Dossier = (global.Dossier = global.Dossier || {});
  const prefersReduced = () => global.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initScrollAndNav() {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.rail-nav a'));
    const posEl = document.getElementById('railPos');
    const backTop = document.getElementById('backTop');
    const backTopPct = document.getElementById('backTopPct');
    const rail = document.getElementById('dossierRail');
    const scrim = document.getElementById('drawerScrim');
    const menuBtn = document.getElementById('mobileMenuBtn');

    function setMobileOpen(open) {
      rail?.classList.toggle('open', open);
      scrim?.classList.toggle('open', open);
      menuBtn?.setAttribute('aria-expanded', String(open));
    }

    menuBtn?.addEventListener('click', () => setMobileOpen(!rail?.classList.contains('open')));
    scrim?.addEventListener('click', () => setMobileOpen(false));
    navLinks.forEach((a) => a.addEventListener('click', () => setMobileOpen(false)));

    let ticking = false;
    function update() {
      ticking = false;
      const sy = global.scrollY || global.pageYOffset || 0;
      const vh = global.innerHeight || 1;
      const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
      const pct = Math.min(1, Math.max(0, sy / maxScroll));

      root.style.setProperty('--scroll-progress', pct.toFixed(4));
      if (backTopPct) backTopPct.textContent = `${Math.round(pct * 100)}%`;
      backTop?.classList.toggle('show', sy > 260);

      let activeIdx = 0;
      const nearBottom = sy + vh >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        activeIdx = Math.max(0, sections.length - 1);
      } else {
        sections.forEach((sec, idx) => {
          if (sy >= sec.offsetTop - 160) activeIdx = idx;
        });
      }

      const activeId = sections[activeIdx]?.id;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`));
      if (posEl) posEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(sections.length).padStart(2, '0')}`;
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

    backTop?.addEventListener('click', () => {
      global.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = e.target.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        Dossier.openPalette?.();
        return;
      }

      if (e.key === 'Escape') {
        Dossier.closePalette?.();
        Dossier.closeDossier?.();
        setMobileOpen(false);
        return;
      }

      // Cycle open dossier drawer with Left/Right arrows
      const drawerOpen = document.getElementById('dossierBackdrop')?.classList.contains('open');
      if (drawerOpen && !typing) {
        if (e.key === 'ArrowRight') document.getElementById('drawerNext')?.click();
        if (e.key === 'ArrowLeft') document.getElementById('drawerPrev')?.click();
        return;
      }

      // Jump 1–6 sections when not typing in inputs
      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const num = parseInt(e.key, 10);
        if (num >= 1 && num <= sections.length) {
          sections[num - 1].scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' });
        }
      }
    });
  }

  function initReveals() {
    const els = Array.from(document.querySelectorAll('.anim, .sec-eyebrow'));
    if (prefersReduced() || !('IntersectionObserver' in global)) {
      els.forEach((el) => el.classList.add('in-view', 'settled'));
      return;
    }

    let lastY = global.scrollY || 0;
    let dir = 'down';
    global.addEventListener(
      'scroll',
      () => {
        const cur = global.scrollY || 0;
        if (Math.abs(cur - lastY) > 2) {
          dir = cur >= lastY ? 'down' : 'up';
          lastY = cur;
        }
      },
      { passive: true }
    );

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.remove('from-top');
            el.classList.add('in-view');
            setTimeout(() => el.classList.add('settled'), 520);
          } else {
            el.classList.remove('in-view', 'settled');
            el.classList.toggle('from-top', dir === 'up' || entry.boundingClientRect.top < 0);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -3% 0px' }
    );

    els.forEach((el, idx) => {
      if (el.classList.contains('anim') && !el.style.getPropertyValue('--delay')) {
        el.style.setProperty('--delay', `${(idx % 4) * 55}ms`);
      }
      obs.observe(el);
    });
  }

  Dossier.initMotion = function initMotion() {
    initScrollAndNav();
    initReveals();
  };
})(window);
