/**
 * Navbar scroll/active tracking, mobile drawer, theme toggle, back-to-top,
 * and hero typing role animation.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});

  function initTypingEffect(roles) {
    const typedEl = document.getElementById('typed');
    if (!typedEl || !roles?.length) return;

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
          setTimeout(tick, 2000);
          return;
        }
        setTimeout(tick, 95);
      } else {
        charIndex -= 1;
        typedEl.textContent = word.slice(0, Math.max(0, charIndex));
        if (charIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 50);
      }
    }

    setTimeout(tick, 2400);
  }

  function initNavbarAndScroll(sfx) {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');
    const backTop = document.getElementById('backTop');

    function onScroll() {
      navbar?.classList.toggle('scrolled', global.scrollY > 60);
      backTop?.classList.toggle('show', global.scrollY > 400);

      let current = '';
      sections.forEach((sec) => {
        if (global.scrollY >= sec.offsetTop - 180) {
          current = sec.id;
        }
      });
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
      });
    }

    global.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backTop?.addEventListener('click', () => {
      sfx.playClick();
      global.scrollTo({ top: 0, behavior: 'smooth' });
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

    function applyTheme(light) {
      document.documentElement.classList.toggle('light', light);
      document.body.classList.toggle('light', light);
      themeToggle.setAttribute('aria-pressed', String(light));
      const icon = themeToggle.querySelector('i');
      const text = themeToggle.querySelector('.theme-toggle-text');
      if (icon) icon.className = `fas ${light ? 'fa-sun' : 'fa-moon'}`;
      if (text) text.textContent = light ? 'Light' : 'Dark';
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', light ? '#f0f4f9' : '#060814');
      localStorage.setItem('theme', light ? 'light' : 'dark');
    }

    applyTheme(initialLight);
    themeToggle.addEventListener('click', () => {
      sfx.playClick();
      applyTheme(!document.body.classList.contains('light'));
    });
  }

  Portfolio.initNavigation = function initNavigation() {
    initNavbarAndScroll(Portfolio.sfx);
    initThemeToggle(Portfolio.sfx);
    initTypingEffect(Portfolio.data?.typingRoles);
  };
})(window);
