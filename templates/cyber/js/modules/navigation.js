/**
 * Navbar scroll/active tracking, floating section rail, circular Back-to-Top
 * progress ring & launch animation, mobile drawer, animated theme toggle,
 * and hero typing role animation.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});

  function initTypingEffect(roles) {
    const typedEl = document.getElementById('typed');
    if (!typedEl || !roles?.length) return;

    let started = false;
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const word = roles[roleIndex];
      if (!deleting) {
        charIndex += 1;
        typedEl.textContent = word.slice(0, charIndex);
        if (charIndex >= word.length) {
          deleting = true;
          setTimeout(tick, 1900);
          return;
        }
        setTimeout(tick, 88);
      } else {
        charIndex -= 1;
        typedEl.textContent = word.slice(0, Math.max(0, charIndex));
        if (charIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 280);
          return;
        }
        setTimeout(tick, 44);
      }
    }

    function start() {
      if (started) return;
      started = true;
      setTimeout(tick, 260);
    }

    if (document.body.classList.contains('is-ready')) {
      start();
    } else {
      document.addEventListener('portfolio:ready', start, { once: true });
      setTimeout(start, 2000);
    }
  }

  function initNavbarAndScroll(sfx) {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const rail = document.getElementById('sectionRail');
    const railLinks = document.querySelectorAll('.section-rail a');
    const sections = document.querySelectorAll('section[id]');
    const backTop = document.getElementById('backTop');
    const btRingFill = document.getElementById('btRingFill');
    const btPct = document.getElementById('btPct');
    const RING_CIRC = 2 * Math.PI * 25; // 157.08

    let ticking = false;

    function updateScrollUI() {
      ticking = false;
      const sy = global.scrollY || global.pageYOffset || 0;
      const vh = global.innerHeight || 1;
      const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
      const pct = Math.min(1, Math.max(0, sy / maxScroll));
      const pctInt = Math.round(pct * 100);

      navbar?.classList.toggle('scrolled', sy > 50);
      backTop?.classList.toggle('show', sy > 280);
      rail?.classList.toggle('show', sy > 260);

      if (btRingFill) {
        btRingFill.style.strokeDashoffset = (RING_CIRC * (1 - pct)).toFixed(2);
      }
      if (btPct) {
        btPct.textContent = `${pctInt}%`;
      }
      if (backTop) {
        backTop.setAttribute('aria-label', `Back to top (${pctInt}% scrolled)`);
      }

      // Active section detection (with bottom-of-page fallback so #contact lights up)
      let current = sections[0]?.id || '';
      const nearBottom = sy + vh >= document.documentElement.scrollHeight - 40;
      if (nearBottom && sections.length) {
        current = sections[sections.length - 1].id;
      } else {
        sections.forEach((sec) => {
          if (sy >= sec.offsetTop - 200) {
            current = sec.id;
          }
        });
      }

      navLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
      });
      railLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
      });
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollUI);
      }
    }

    global.addEventListener('scroll', onScroll, { passive: true });
    global.addEventListener('resize', onScroll, { passive: true });
    updateScrollUI();

    backTop?.addEventListener('click', () => {
      sfx.playClick();
      backTop.classList.remove('launching');
      void backTop.offsetWidth;
      backTop.classList.add('launching');
      setTimeout(() => backTop.classList.remove('launching'), 620);

      const reduce = global.matchMedia('(prefers-reduced-motion: reduce)').matches;
      global.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });

    // Mobile Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navLinks');

    function setMenuOpen(open) {
      hamburger?.classList.toggle('open', open);
      navMenu?.classList.toggle('open', open);
      hamburger?.setAttribute('aria-expanded', String(open));
    }

    hamburger?.addEventListener('click', () => {
      setMenuOpen(!navMenu?.classList.contains('open'));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu?.classList.contains('open')) {
        setMenuOpen(false);
      }
    });
  }

  function initThemeToggle(sfx) {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const stored = localStorage.getItem('theme');
    const prefersLight = global.matchMedia('(prefers-color-scheme: light)').matches;
    const initialLight = stored ? stored === 'light' : prefersLight;
    let animTimer = null;

    function applyTheme(light, animate = false) {
      if (animate) {
        document.documentElement.classList.add('theme-animating');
        themeToggle.classList.add('is-flipping');
        clearTimeout(animTimer);
        animTimer = setTimeout(() => {
          document.documentElement.classList.remove('theme-animating');
          themeToggle.classList.remove('is-flipping');
        }, 420);
      }

      document.documentElement.classList.toggle('light', light);
      document.body.classList.toggle('light', light);
      themeToggle.setAttribute('aria-pressed', String(light));
      const icon = themeToggle.querySelector('i');
      const text = themeToggle.querySelector('.theme-toggle-text');
      if (icon) icon.className = `fas ${light ? 'fa-sun' : 'fa-moon'}`;
      if (text) text.textContent = light ? 'Light' : 'Dark';
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', light ? '#f6f8fc' : '#070b14');
      localStorage.setItem('theme', light ? 'light' : 'dark');
    }

    applyTheme(initialLight, false);
    themeToggle.addEventListener('click', () => {
      sfx.playClick();
      applyTheme(!document.documentElement.classList.contains('light'), true);
    });
  }

  Portfolio.initNavigation = function initNavigation() {
    initNavbarAndScroll(Portfolio.sfx);
    initThemeToggle(Portfolio.sfx);
    initTypingEffect(Portfolio.data?.typingRoles);
  };
})(window);
