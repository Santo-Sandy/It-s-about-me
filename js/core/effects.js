/**
 * Visual effects: shuriken cursor, splash screen, hero constellation, 3D tilt,
 * magnetic hover, and intersection reveal / counter animations.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});

  function initShurikenCursor(sfx) {
    const shurikenCursor = document.getElementById('shuriken-cursor');
    const sparkLayer = document.getElementById('shuriken-sparks');
    const hasFinePointer = global.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!shurikenCursor || !hasFinePointer) return;

    let mx = global.innerWidth / 2;
    let my = global.innerHeight / 2;
    let tx = mx;
    let ty = my;
    let moveAngle = 0;
    let lastMx = mx;
    let lastMy = my;

    function spawnSparks(x, y) {
      if (!sparkLayer) return;
      for (let i = 0; i < 8; i++) {
        const spark = document.createElement('div');
        spark.className = 'shuriken-spark';
        const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
        const dist = 35 + Math.random() * 25;
        spark.style.left = `${x}px`;
        spark.style.top = `${y}px`;
        spark.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        spark.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
        spark.style.setProperty('--rot', `${120 + Math.random() * 240}deg`);
        spark.style.setProperty('--dur', `${0.45 + Math.random() * 0.35}s`);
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
      setTimeout(() => document.body.classList.remove('cursor-click'), 320);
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

    if (canvas) {
      const ctx = canvas.getContext('2d');
      let W = (canvas.width = global.innerWidth);
      let H = (canvas.height = global.innerHeight);

      const particles = Array.from({ length: 90 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.8 + 0.3,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        o: Math.random() * 0.6 + 0.1,
      }));

      global.addEventListener('resize', () => {
        W = canvas.width = global.innerWidth;
        H = canvas.height = global.innerHeight;
      });

      function drawSplash() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = W;
          if (p.x > W) p.x = 0;
          if (p.y < 0) p.y = H;
          if (p.y > H) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 240, 255, ${p.o})`;
          ctx.fill();
        });
        if (document.getElementById('splash') && !splash.classList.contains('hide')) {
          requestAnimationFrame(drawSplash);
        }
      }
      drawSplash();
    }

    const dismiss = () => {
      setTimeout(() => {
        if (splash && !splash.classList.contains('hide')) {
          splash.classList.add('hide');
          setTimeout(() => splash.remove(), 900);
        }
      }, 2200);
    };

    if (document.readyState === 'complete') {
      dismiss();
    } else {
      global.addEventListener('load', dismiss, { once: true });
    }
  }

  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    const heroSection = document.getElementById('home');
    if (!canvas || !heroSection) return;

    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    let mouseX = -1000;
    let mouseY = -1000;
    const COUNT = 70;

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
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2 + 1,
    }));

    function drawHero() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 150) {
          const force = (150 - dist) / 150;
          p.x -= (dx / dist) * force * 3;
          p.y -= (dy / dist) * force * 3;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 240, 255, 0.6)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const d = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (d < 120) {
            const alpha = (1 - d / 120) * 0.25;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(157, 78, 221, ${alpha})`;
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
    if (!global.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.querySelectorAll('.tilt-card').forEach((card) => {
      if (card.classList.contains('pm-content')) return;
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const maxTilt = parseFloat(card.dataset.tiltMax) || 12;

        const rotateX = ((y - centerY) / centerY) * -maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate3d(${x * 0.2}px, ${y * 0.2}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function initScrollObservers() {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.querySelectorAll('.gauge-fill').forEach((fill) => {
              const pct = fill.style.getPropertyValue('--percent') || '0';
              fill.style.strokeDashoffset = `calc(251.2 - (251.2 * ${pct}) / 100)`;
            });
          }
        });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
      revealObserver.observe(el);
    });

    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = parseInt(entry.target.dataset.count, 10);
            let count = 0;
            const step = Math.max(1, Math.floor(target / 20));
            const timer = setInterval(() => {
              count += step;
              if (count >= target) {
                entry.target.textContent = target;
                clearInterval(timer);
              } else {
                entry.target.textContent = count;
              }
            }, 50);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('.stat-num').forEach((el) => countObserver.observe(el));
  }

  Portfolio.initEffects = function initEffects() {
    initShurikenCursor(Portfolio.sfx);
    initSplashScreen();
    initHeroCanvas();
    initTiltAndMagnetic();
    initScrollObservers();
  };
})(window);
