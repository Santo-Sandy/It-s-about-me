/**
 * Visual effects: shuriken cursor, splash screen, theme-aware hero constellation,
 * 3D tilt & pointer sheen, magnetic hover, bi-directional scroll/bottom-to-top
 * reveals, staggered cascades, scroll-linked parallax, timeline progress line,
 * and smooth RAF counters.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});
  const prefersReducedMotion = () =>
    global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isLightTheme = () => document.documentElement.classList.contains('light');

  function initShurikenCursor(sfx) {
    const shurikenCursor = document.getElementById('shuriken-cursor');
    const sparkLayer = document.getElementById('shuriken-sparks');
    const hasFinePointer = global.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!shurikenCursor || !hasFinePointer || prefersReducedMotion()) return;

    let mx = global.innerWidth / 2;
    let my = global.innerHeight / 2;
    let tx = mx;
    let ty = my;
    let moveAngle = 0;
    let lastMx = mx;
    let lastMy = my;

    function spawnSparks(x, y) {
      if (!sparkLayer) return;
      const accent = isLightTheme() ? '#0369a1' : '#22d3ee';
      const alt = isLightTheme() ? '#6d28d9' : '#a78bfa';
      for (let i = 0; i < 8; i++) {
        const spark = document.createElement('div');
        spark.className = 'shuriken-spark';
        const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
        const dist = 32 + Math.random() * 26;
        spark.style.left = `${x}px`;
        spark.style.top = `${y}px`;
        spark.style.background = i % 2 === 0 ? accent : alt;
        spark.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        spark.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
        spark.style.setProperty('--rot', `${120 + Math.random() * 240}deg`);
        spark.style.setProperty('--dur', `${0.42 + Math.random() * 0.32}s`);
        sparkLayer.appendChild(spark);
        spark.addEventListener('animationend', () => spark.remove());
      }
    }

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      shurikenCursor.classList.add('visible');
    });

    document.addEventListener('mouseleave', () => shurikenCursor.classList.remove('visible'));

    document.addEventListener('mousedown', () => {
      document.body.classList.add('cursor-click');
      spawnSparks(mx, my);
      sfx.playLaser();
      setTimeout(() => document.body.classList.remove('cursor-click'), 280);
    });

    function animCursor() {
      const dx = mx - lastMx;
      const dy = my - lastMy;
      if (Math.hypot(dx, dy) > 1.5) {
        moveAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      }
      lastMx = mx;
      lastMy = my;
      tx += (mx - tx) * 0.22;
      ty += (my - ty) * 0.22;

      const tilt = document.body.classList.contains('cursor-hover') ? moveAngle * 0.35 : moveAngle * 0.18;
      shurikenCursor.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${tilt}deg)`;
      requestAnimationFrame(animCursor);
    }
    animCursor();

    document.querySelectorAll('a, button, .pill, .proj-card, .about-card, .tl-card, .cc, .game-card').forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  function initSplashScreen() {
    const splash = document.getElementById('splash');
    const canvas = document.getElementById('splash-canvas');
    let dismissed = false;

    const markReady = () => {
      if (!document.body.classList.contains('is-ready')) {
        document.body.classList.add('is-ready');
        document.dispatchEvent(new CustomEvent('portfolio:ready'));
      }
    };

    const skipSplash = global.location.search.includes('nosplash=1');
    if (!splash || prefersReducedMotion() || skipSplash) {
      splash?.remove();
      markReady();
      return;
    }

    if (canvas) {
      const ctx = canvas.getContext('2d');
      let W = (canvas.width = global.innerWidth);
      let H = (canvas.height = global.innerHeight);

      const particles = Array.from({ length: 75 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.9 + 0.4,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        o: Math.random() * 0.5 + 0.15,
      }));

      global.addEventListener('resize', () => {
        W = canvas.width = global.innerWidth;
        H = canvas.height = global.innerHeight;
      });

      function drawSplash() {
        if (dismissed) return;
        ctx.clearRect(0, 0, W, H);
        const dotRgb = isLightTheme() ? '3, 105, 161' : '34, 211, 238';
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = W;
          if (p.x > W) p.x = 0;
          if (p.y < 0) p.y = H;
          if (p.y > H) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${dotRgb}, ${p.o})`;
          ctx.fill();
        });
        requestAnimationFrame(drawSplash);
      }
      drawSplash();
    }

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      splash.classList.add('hide');
      // Start hero entrance choreography smoothly as splash fades
      setTimeout(markReady, 120);
      setTimeout(() => splash.remove(), 750);
    };

    // Crisp ~1.3s splash with safety fallback so slow CDNs never stall the page
    const minTimer = setTimeout(dismiss, 1300);
    const hardFallback = setTimeout(dismiss, 2400);
    if (document.readyState === 'complete') {
      clearTimeout(hardFallback);
    } else {
      global.addEventListener(
        'load',
        () => {
          clearTimeout(hardFallback);
          setTimeout(() => {
            clearTimeout(minTimer);
            dismiss();
          }, 950);
        },
        { once: true }
      );
    }
  }

  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    const heroSection = document.getElementById('home');
    if (!canvas || !heroSection || prefersReducedMotion()) return;

    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    let mouseX = -1000;
    let mouseY = -1000;
    let inViewport = true;
    const COUNT = 64;

    function resize() {
      W = canvas.width = heroSection.clientWidth;
      H = canvas.height = heroSection.clientHeight;
    }
    resize();
    if (global.ResizeObserver) {
      new ResizeObserver(resize).observe(heroSection);
    } else {
      global.addEventListener('resize', resize);
    }

    // Pause animation loop while hero is scrolled out of view for silky scrolling
    if ('IntersectionObserver' in global) {
      new IntersectionObserver(
        (entries) => {
          inViewport = entries[0]?.isIntersecting ?? true;
          if (inViewport) requestAnimationFrame(drawHero);
        },
        { threshold: 0 }
      ).observe(heroSection);
    }

    heroSection.addEventListener('mousemove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouseX = e.clientX - r.left;
      mouseY = e.clientY - r.top;
    });
    heroSection.addEventListener('mouseleave', () => {
      mouseX = -1000;
      mouseY = -1000;
    });

    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * (W || global.innerWidth),
      y: Math.random() * (H || global.innerHeight),
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      radius: Math.random() * 1.9 + 0.9,
    }));

    function drawHero() {
      if (!inViewport) return;
      ctx.clearRect(0, 0, W, H);
      const light = isLightTheme();
      const nodeColor = light ? 'rgba(3, 105, 161, 0.42)' : 'rgba(34, 211, 238, 0.55)';
      const lineRgb = light ? '109, 40, 217' : '167, 139, 250';
      const lineMaxAlpha = light ? 0.14 : 0.24;

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 145) {
          const force = (145 - dist) / 145;
          p.x -= (dx / dist) * force * 2.6;
          p.y -= (dy / dist) * force * 2.6;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const d = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (d < 120) {
            const alpha = (1 - d / 120) * lineMaxAlpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(drawHero);
    }
    drawHero();
  }

  function initTiltAndMagnetic() {
    if (!global.matchMedia('(hover: hover) and (pointer: fine)').matches || prefersReducedMotion()) return;

    const sheenSelectors = '.about-card, .gauge-card, .tl-card, .proj-card, .game-card, .contact-form, .cc';
    document.querySelectorAll(sheenSelectors).forEach((el) => el.classList.add('has-sheen'));

    document.querySelectorAll('.tilt-card').forEach((card) => {
      if (card.classList.contains('pm-content')) return;
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const maxTilt = parseFloat(card.dataset.tiltMax) || 10;

        card.style.setProperty('--spot-x', `${x}px`);
        card.style.setProperty('--spot-y', `${y}px`);

        const rotateX = ((y - centerY) / centerY) * -maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;
        card.style.transition = 'transform 0.14s ease-out, border-color 0.3s ease, box-shadow 0.35s ease, background-color 0.3s ease';
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.018, 1.018, 1.018)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.35s ease, background-color 0.3s ease';
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate3d(${(x * 0.18).toFixed(1)}px, ${(y * 0.18).toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /**
   * Assigns staggered CSS delays to grouped cards, pills, and highlights so
   * every section cascades naturally without editing dozens of HTML attributes.
   */
  function assignStaggerDelays() {
    const groups = [
      { container: '.about-cards', items: '.about-card', step: 50, max: 220, varName: '--reveal-delay', addClass: 'reveal-scale' },
      { container: '.gauges-grid', items: '.gauge-card', step: 45, max: 225, varName: '--reveal-delay' },
      { container: '.skill-cloud-col', items: '.skill-group', step: 45, max: 225, varName: '--reveal-delay' },
      { container: '.timeline', items: '.tl-item', step: 55, max: 220, varName: '--reveal-delay' },
      { container: '.projects-grid', items: '.proj-card', step: 45, max: 225, varName: '--reveal-delay' },
      { container: '.games-grid', items: '.game-card', step: 45, max: 225, varName: '--reveal-delay' },
      { container: '.contact-cards', items: '.cc', step: 45, max: 200, varName: '--reveal-delay', addClass: 'reveal-right' },
      { container: '.filter-bar', items: '.filter-btn', step: 35, max: 190, varName: '--btn-delay' },
      { container: '.about-highlights', items: '.ah-item', step: 60, max: 200, varName: '--ah-delay' },
    ];

    groups.forEach(({ container, items, step, max, varName, addClass }) => {
      document.querySelectorAll(container).forEach((wrap) => {
        wrap.querySelectorAll(items).forEach((el, idx) => {
          const delay = Math.min(idx * step, max);
          el.style.setProperty(varName, `${delay}ms`);
          if (addClass && !el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right') && !el.classList.contains('reveal-scale')) {
            el.classList.add(addClass);
          }
        });
      });
    });

    document.querySelectorAll('.skill-group').forEach((group) => {
      group.querySelectorAll('.pill').forEach((pill, idx) => {
        pill.style.setProperty('--pill-delay', `${Math.min(idx * 32, 320)}ms`);
      });
    });
  }

  /**
   * Continuous scroll-linked effects driven via requestAnimationFrame:
   * - Top progress bar (--scroll-progress)
   * - Hero content parallax lift, gentle scale & fade
   * - Avatar subtle counter-depth shift
   * - Scroll-drawn Experience timeline progress line & active dot illumination
   * - Subtle section background orb drift
   */
  function initScrollLinkedMotion() {
    const root = document.documentElement;
    const hero = document.getElementById('home');
    const scrollInd = document.querySelector('.scroll-indicator');
    const timeline = document.getElementById('timelineTrack');
    const tlItems = timeline ? Array.from(timeline.querySelectorAll('.tl-item')) : [];
    const sections = Array.from(document.querySelectorAll('.section'));

    if (prefersReducedMotion()) {
      root.style.setProperty('--tl-progress', '1');
      tlItems.forEach((item) => item.classList.add('is-active'));
      return;
    }

    let ticking = false;

    function update() {
      ticking = false;
      const sy = global.scrollY || global.pageYOffset || 0;
      const vh = global.innerHeight || 1;
      const docH = Math.max(document.documentElement.scrollHeight - vh, 1);
      const scrollPct = Math.min(1, Math.max(0, sy / docH));
      root.style.setProperty('--scroll-progress', scrollPct.toFixed(4));

      // Hero parallax & fade out smoothly as user scrolls down
      if (hero) {
        const heroH = Math.max(hero.offsetHeight, 1);
        const progress = Math.min(1, Math.max(0, sy / (heroH * 0.9)));
        root.style.setProperty('--hero-shift', `${(progress * 68).toFixed(1)}px`);
        root.style.setProperty('--avatar-shift', `${(progress * -44).toFixed(1)}px`);
        root.style.setProperty('--hero-scale', (1 - progress * 0.045).toFixed(4));
        root.style.setProperty('--hero-fade', (1 - progress * 0.85).toFixed(3));
        if (scrollInd) {
          scrollInd.style.opacity = String(Math.max(0, 1 - progress * 2.8).toFixed(3));
        }
      }

      // Scroll-drawn Experience timeline progress line
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const triggerY = vh * 0.68;
        const tlProgress = Math.min(1, Math.max(0, (triggerY - rect.top) / Math.max(rect.height, 1)));
        root.style.setProperty('--tl-progress', tlProgress.toFixed(4));

        tlItems.forEach((item) => {
          const itemRect = item.getBoundingClientRect();
          item.classList.toggle('is-active', itemRect.top < triggerY + 24);
        });
      }

      // Subtle section background orb vertical parallax
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.bottom > -200 && rect.top < vh + 200) {
          const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
          sec.style.setProperty('--section-orb-y', `${(centerOffset * 48).toFixed(1)}px`);
        }
      });
    }

    function requestTick() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    global.addEventListener('scroll', requestTick, { passive: true });
    global.addEventListener('resize', requestTick, { passive: true });
    update();
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    if (!Number.isFinite(target)) return;
    if (prefersReducedMotion()) {
      el.textContent = String(target);
      return;
    }
    const duration = 1150;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      // easeOutExpo curve
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initScrollObservers() {
    assignStaggerDelays();

    const targets = document.querySelectorAll(
      '.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-fade, .sec-header, footer'
    );

    if (prefersReducedMotion() || !('IntersectionObserver' in global)) {
      targets.forEach((el) => el.classList.add('visible', 'settled'));
      document.querySelectorAll('.stat-num').forEach((el) => {
        el.textContent = el.dataset.count || '0';
      });
      return;
    }

    let lastScrollY = global.scrollY || 0;
    let scrollDir = 'down';
    global.addEventListener(
      'scroll',
      () => {
        const current = global.scrollY || 0;
        if (Math.abs(current - lastScrollY) > 2) {
          scrollDir = current >= lastScrollY ? 'down' : 'up';
          lastScrollY = current;
        }
      },
      { passive: true }
    );

    const settledTimers = new WeakMap();

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.remove('from-top');
            el.classList.add('visible');

            // Animate skill gauges smoothly whenever they enter view
            el.querySelectorAll('.gauge-fill').forEach((fill) => {
              const pct = fill.style.getPropertyValue('--percent') || '0';
              fill.style.strokeDashoffset = `calc(251.2 - (251.2 * ${pct}) / 100)`;
            });

            // Remove stagger delay once settled so hover effects stay instant
            const prevTimer = settledTimers.get(el);
            if (prevTimer) clearTimeout(prevTimer);
            const timer = setTimeout(() => el.classList.add('settled'), 650);
            settledTimers.set(el, timer);
          } else {
            // Bi-directional scroll animation: reset only when fully exited
            // so scrolling back up (bottom-to-top) smoothly animates elements back in!
            const prevTimer = settledTimers.get(el);
            if (prevTimer) clearTimeout(prevTimer);
            el.classList.remove('visible', 'settled');

            if (scrollDir === 'up' || entry.boundingClientRect.top < 0) {
              el.classList.add('from-top');
            } else {
              el.classList.remove('from-top');
            }

            el.querySelectorAll('.gauge-fill').forEach((fill) => {
              fill.style.strokeDashoffset = '251.2';
            });
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -4% 0px',
      }
    );

    targets.forEach((el) => revealObserver.observe(el));

    // Smooth hero stat counters
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );

    document.querySelectorAll('.stat-num').forEach((el) => countObserver.observe(el));

    // Trigger counters again cleanly when hero finishes splash reveal
    document.addEventListener(
      'portfolio:ready',
      () => {
        document.querySelectorAll('.stat-num').forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < global.innerHeight && rect.bottom > 0) {
            animateCounter(el);
            countObserver.unobserve(el);
          }
        });
      },
      { once: true }
    );
  }

  Portfolio.initEffects = function initEffects() {
    initShurikenCursor(Portfolio.sfx);
    initSplashScreen();
    initHeroCanvas();
    initTiltAndMagnetic();
    initScrollObservers();
    initScrollLinkedMotion();
  };
})(window);
