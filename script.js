// ==========================================================================
// SANTO PORTFOLIO v2.0 - CYBERPUNK INTERACTIVE & ANIMATION SCRIPT
// ==========================================================================

// ─────────────────────────────────────────────
// 1. WEB AUDIO API SOUND SYNTHESIZER
// ─────────────────────────────────────────────
class SoundSynth {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('sfxMuted') === 'true';
    this.initAudio();
  }

  initAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      this.ctx = new AudioCtx();
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playBlip(freq = 440, type = 'sine', duration = 0.08) {
    if (this.muted || !this.ctx) return;
    this.resume();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Audio fallback silent fail
    }
  }

  playHover() {
    this.playBlip(580, 'sine', 0.05);
  }

  playClick() {
    this.playBlip(880, 'triangle', 0.1);
  }

  playLaser() {
    if (this.muted || !this.ctx) return;
    this.resume();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.15);
    } catch (e) {}
  }

  playVictory() {
    if (this.muted || !this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playBlip(freq, 'triangle', 0.2), idx * 100);
    });
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('sfxMuted', this.muted);
    return this.muted;
  }
}

const sfx = new SoundSynth();

// Sound toggle button wiring
const sfxBtn = document.getElementById('sfxToggle');
const sfxIcon = document.getElementById('sfxIcon');

if (sfxBtn && sfxIcon) {
  if (sfx.muted) {
    sfxBtn.classList.add('muted');
    sfxIcon.className = 'fas fa-volume-mute';
  }
  sfxBtn.addEventListener('click', () => {
    const isMuted = sfx.toggleMute();
    sfxBtn.classList.toggle('muted', isMuted);
    sfxIcon.className = isMuted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
    if (!isMuted) sfx.playClick();
  });
}

// Attach hover sound to interactives
document.querySelectorAll('a, button, .tilt-card, .pill, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => sfx.playHover());
});

// ─────────────────────────────────────────────
// 2. CUSTOM SHURIKEN & SPARKS CURSOR
// ─────────────────────────────────────────────
const shurikenCursor = document.getElementById('shuriken-cursor');
const sparkLayer = document.getElementById('shuriken-sparks');
const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (shurikenCursor && hasFinePointer) {
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let tx = mx, ty = my;
  let moveAngle = 0, lastMx = mx, lastMy = my;

  document.addEventListener('mousemove', e => {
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

  function spawnSparks(x, y) {
    if (!sparkLayer) return;
    for (let i = 0; i < 8; i++) {
      const spark = document.createElement('div');
      spark.className = 'shuriken-spark';
      const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const dist = 35 + Math.random() * 25;
      spark.style.left = x + 'px';
      spark.style.top = y + 'px';
      spark.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      spark.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      spark.style.setProperty('--rot', `${120 + Math.random() * 240}deg`);
      spark.style.setProperty('--dur', `${0.45 + Math.random() * 0.35}s`);
      sparkLayer.appendChild(spark);
      spark.addEventListener('animationend', () => spark.remove());
    }
  }

  function animCursor() {
    const dx = mx - lastMx;
    const dy = my - lastMy;
    if (Math.hypot(dx, dy) > 1.5) {
      moveAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    }
    lastMx = mx; lastMy = my;
    tx += (mx - tx) * 0.22; ty += (my - ty) * 0.22;

    const tilt = document.body.classList.contains('cursor-hover') ? moveAngle * 0.35 : moveAngle * 0.18;
    shurikenCursor.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${tilt}deg)`;
    requestAnimationFrame(animCursor);
  }
  animCursor();

  document.querySelectorAll('a, button, .pill, .proj-card, .about-card, .tl-card, .cc, .game-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

// ─────────────────────────────────────────────
// 3. SPLASH & HERO CANVASES
// ─────────────────────────────────────────────
(function initSplashCanvas() {
  const canvas = document.getElementById('splash-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();

  for (let i = 0; i < 90; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.8 + 0.3,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      o: Math.random() * 0.6 + 0.1
    });
  }

  function drawSplash() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 240, 255, ${p.o})`;
      ctx.fill();
    });
    if (!document.getElementById('splash')?.classList.contains('hide')) {
      requestAnimationFrame(drawSplash);
    }
  }
  drawSplash();
})();

// HERO CANVAS (Particle Constellation & Mouse Physics)
(function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, mouseX = -1000, mouseY = -1000;
  let particles = [];
  const COUNT = 70;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  new ResizeObserver(resize).observe(canvas);

  canvas.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    mouseX = e.clientX - r.left;
    mouseY = e.clientY - r.top;
  });

  canvas.addEventListener('mouseleave', () => { mouseX = -1000; mouseY = -1000; });

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2 + 1
    });
  }

  function drawHero() {
    ctx.clearRect(0, 0, W, H);

    // Update & draw particles
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;

      // Mouse repulsion/attraction physics
      const dx = mouseX - p.x;
      const dy = mouseY - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 150) {
        const force = (150 - dist) / 150;
        p.x -= (dx / dist) * force * 3;
        p.y -= (dy / dist) * force * 3;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 240, 255, 0.6)';
      ctx.fill();

      // Connect lines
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
})();

// Splash Dismiss
window.addEventListener('load', () => {
  setTimeout(() => {
    const splash = document.getElementById('splash');
    if (splash) {
      splash.classList.add('hide');
      setTimeout(() => splash.remove(), 900);
    }
  }, 2200);
});

// ─────────────────────────────────────────────
// 4. REAL-TIME 3D CARD TILT & MAGNETIC EFFECTS
// ─────────────────────────────────────────────
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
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
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
});

// Magnetic element hover effect
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate3d(${x * 0.2}px, ${y * 0.2}px, 0)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate3d(0, 0, 0)';
  });
});

// ─────────────────────────────────────────────
// 5. TYPING EFFECT
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// 5. TYPING EFFECT
// ─────────────────────────────────────────────
const roles = ['Software Engineer', 'Flutter & Mobile Architect', 'Go & Microservices Developer', 'Angular & Full-Stack Engineer', 'Offline-First Sync Engine Specialist'];
let ri = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed');

function type() {
  if (!typedEl) return;
  const word = roles[ri];
  typedEl.textContent = deleting ? word.slice(0, --ci) : word.slice(0, ++ci);

  if (!deleting && ci === word.length) {
    setTimeout(() => deleting = true, 2000);
  } else if (deleting && ci === 0) {
    deleting = false;
    ri = (ri + 1) % roles.length;
  }
  setTimeout(type, deleting ? 50 : 95);
}
setTimeout(type, 2400);

// ─────────────────────────────────────────────
// 6. NAVBAR & THEME TOGGLE
// ─────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backTop')?.classList.toggle('show', window.scrollY > 400);

  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 180) current = s.id;
  });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
}, { passive: true });

// Mobile Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navLinks');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});
navLinks.forEach(a => a.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navMenu.classList.remove('open');
}));

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  const isLight = localStorage.getItem('theme') === 'light' ||
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: light)').matches);

  function setTheme(light) {
    document.documentElement.classList.toggle('light', light);
    document.body.classList.toggle('light', light);
    themeToggle.setAttribute('aria-pressed', String(light));
    const icon = themeToggle.querySelector('i');
    const text = themeToggle.querySelector('.theme-toggle-text');
    if (icon) icon.className = `fas ${light ? 'fa-sun' : 'fa-moon'}`;
    if (text) text.textContent = light ? 'Light' : 'Dark';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f0f4f9' : '#060814');
    localStorage.setItem('theme', light ? 'light' : 'dark');
  }

  setTheme(isLight);
  themeToggle.addEventListener('click', () => {
    sfx.playClick();
    setTheme(!document.body.classList.contains('light'));
  });
}

// ─────────────────────────────────────────────
// 7. SKILL & PROJECT FILTERING
// ─────────────────────────────────────────────
// Skill filtering
document.querySelectorAll('[data-skill-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    sfx.playClick();
    document.querySelectorAll('[data-skill-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.dataset.skill-filter;

    document.querySelectorAll('.gauge-card, .skill-group').forEach(el => {
      const cat = el.dataset.category || '';
      if (category === 'all' || cat.includes(category)) {
        el.style.display = '';
        el.style.opacity = '1';
        el.style.transform = 'scale(1)';
      } else {
        el.style.opacity = '0';
        el.style.transform = 'scale(0.9)';
        setTimeout(() => { if (!cat.includes(category)) el.style.display = 'none'; }, 200);
      }
    });
  });
});

// Project filtering
document.querySelectorAll('[data-proj-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    sfx.playClick();
    document.querySelectorAll('[data-proj-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.proj-filter;

    document.querySelectorAll('.proj-card').forEach(card => {
      const cat = card.dataset.category || '';
      if (filter === 'all' || cat.includes(filter)) {
        card.style.display = '';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => { if (!cat.includes(filter)) card.style.display = 'none'; }, 250);
      }
    });
  });
});

// Project Detail Inspect Modal
const projectData = {
  fieldsync: {
    badge: 'Offline-First Engine & Flagship Architecture',
    title: 'FieldSync Mobile Application',
    body: `<div class="pm-section">
             <h4>Problem &amp; Operational Need</h4>
             <p>Field supervisors operating in remote agricultural and industrial environments with zero or spotty cellular connectivity need to assign operations, log sign-ins, and execute dynamic transactional forms without application failure or data loss.</p>
           </div>
           <div class="pm-section">
             <h4>Technologies</h4>
             <p>Flutter · Dart · Hive DB · REST APIs · Riverpod &amp; Provider State Management</p>
           </div>
           <div class="pm-section">
             <h4>System Architecture Visual</h4>
             <div class="arch-diagram">
               <div class="arch-node"><i class="fas fa-mobile-alt"></i> Flutter UI</div>
               <div class="arch-arrow"><i class="fas fa-arrow-right"></i></div>
               <div class="arch-node"><i class="fas fa-cogs"></i> Riverpod State</div>
               <div class="arch-arrow"><i class="fas fa-arrow-right"></i></div>
               <div class="arch-node"><i class="fas fa-database"></i> Hive DB (Offline)</div>
               <div class="arch-arrow"><i class="fas fa-sync"></i> Sync Engine</div>
               <div class="arch-arrow"><i class="fas fa-arrow-right"></i></div>
               <div class="arch-node"><i class="fas fa-server"></i> Go REST API</div>
               <div class="arch-arrow"><i class="fas fa-arrow-right"></i></div>
               <div class="arch-node"><i class="fas fa-database"></i> PostgreSQL</div>
             </div>
           </div>
           <div class="pm-section">
             <h4>Engineering Challenge</h4>
             <p><strong>Concurrent Offline Operation Conflict:</strong> Supervisor A assigns Resource X to Zone A while offline. Supervisor B independently assigns Resource X to Zone B while also offline. When connectivity is restored, both queued operation logs attempt server sync simultaneously.</p>
           </div>
           <div class="pm-section">
             <h4>Solution &amp; Engineering Focus</h4>
             <ul>
               <li><strong>Offline Operation Storage:</strong> Stores offline actions safely in transactional local SQLite/Hive database storage, preventing corruption.</li>
               <li><strong>API Synchronization &amp; Conflict Resolution:</strong> Transmits queued actions, detects authoritative server conflicts, alerts active supervisors, and cleanly reconciles server state.</li>
               <li><strong>Local-State Consistency:</strong> Cleans invalidated local records, handles user/account switches safely, and maintains state consistency across app restarts.</li>
             </ul>
           </div>`
  },
  eatta: {
    // Fallback key
    get badge() { return projectData.fieldsync.badge; },
    get title() { return projectData.fieldsync.title; },
    get body() { return projectData.fieldsync.body; }
  },
  fleetmatrix: {
    badge: 'Microservices Backend Architecture',
    title: 'FleetMatrix Service Backend System',
    body: `<div class="pm-section">
             <h4>Services Architecture</h4>
             <p>API Gateway · IAM Microservice · Notification Service · Shared Core Service · Storage Management Service</p>
           </div>
           <div class="pm-section">
             <h4>Microservices Backend Visual</h4>
             <div class="arch-diagram">
               <div class="arch-node"><i class="fas fa-network-wired"></i> API Gateway</div>
               <div class="arch-arrow"><i class="fas fa-arrow-right"></i></div>
               <div class="arch-node"><i class="fas fa-user-shield"></i> IAM Service</div>
               <div class="arch-node"><i class="fas fa-bell"></i> Notification</div>
               <div class="arch-node"><i class="fas fa-folder"></i> Storage</div>
               <div class="arch-arrow"><i class="fas fa-arrow-right"></i></div>
               <div class="arch-node"><i class="fas fa-database"></i> PostgreSQL + Redis</div>
             </div>
           </div>
           <div class="pm-section">
             <h4>Technologies</h4>
             <p>Go (Golang) · PostgreSQL · Redis · Bun ORM · REST Microservices</p>
           </div>
           <div class="pm-section">
             <h4>Engineering Focus &amp; Challenges</h4>
             <ul>
               <li><strong>Microservice Architecture:</strong> Decoupled backend services routed through a centralized Go API Gateway featuring token rate-limiting and connection pooling.</li>
               <li><strong>IAM &amp; Authentication:</strong> Centralized Identity &amp; Access Management service enforcing JWT validation, RBAC authorization, and secure session management.</li>
               <li><strong>Database Integrity &amp; Caching:</strong> Complex PostgreSQL relational models with Redis caching layer resulting in 45% query performance boost.</li>
             </ul>
           </div>`
  },
  fleetone: {
    // Fallback key
    get badge() { return projectData.fleetmatrix.badge; },
    get title() { return projectData.fleetmatrix.title; },
    get body() { return projectData.fleetmatrix.body; }
  },
  storelink: {
    badge: 'Enterprise Web Application',
    title: 'StoreLink — Dynamic Web Workflows',
    body: `<div class="pm-section">
             <h4>Problem &amp; Technologies</h4>
             <p>Enterprise administrative management web application built with Angular 21, .NET Core REST APIs, and relational SQL databases.</p>
           </div>
           <div class="pm-section">
             <h4>Engineering Focus</h4>
             <ul>
               <li><strong>Angular Frontend Architecture:</strong> Modular component design, reactive forms validation, and RxJS data pipelines.</li>
               <li><strong>.NET REST APIs:</strong> Backend API endpoints, authentication middleware, and database transaction handling.</li>
             </ul>
           </div>`
  },
  agrimart: {
    badge: 'Full-Stack E-Commerce Ecosystem',
    title: 'AgriMart E-Commerce Platform',
    body: `<div class="pm-section">
             <h4>Technologies</h4>
             <p>Flutter · Angular 21 · Node.js · Express.js · PostgreSQL</p>
           </div>
           <div class="pm-section">
             <h4>Engineering Focus</h4>
             <p>Full-stack B2B/B2C marketplace solution combining a responsive Flutter mobile application, an Angular admin web management panel, Node.js REST API microservices, and PostgreSQL data persistence.</p>
           </div>`
  },
  cashew: {
    // Fallback key
    get badge() { return projectData.agrimart.badge; },
    get title() { return projectData.agrimart.title; },
    get body() { return projectData.agrimart.body; }
  },
  freshharvest: {
    badge: 'Mobile & Go Microservice Backend',
    title: 'FreshHarvest Marketplace',
    body: `<div class="pm-section">
             <h4>Technologies</h4>
             <p>Flutter · Go (Golang) · PostgreSQL · REST APIs</p>
           </div>
           <div class="pm-section">
             <h4>Engineering Focus</h4>
             <p>Commerce platform featuring a responsive Flutter mobile client and high-performance Go REST backend services integrated with PostgreSQL database and caching layer.</p>
           </div>`
  },
  hemafruits: {
    // Fallback key
    get badge() { return projectData.freshharvest.badge; },
    get title() { return projectData.freshharvest.title; },
    get body() { return projectData.freshharvest.body; }
  },
  idcard: {
    badge: 'Automation Utility Engine',
    title: 'ID Card Batch Generator Engine',
    body: `<div class="pm-section">
             <h4>Technologies</h4>
             <p>Flutter · Spreadsheet Import Engine · Batch Layout Processor</p>
           </div>
           <div class="pm-section">
             <h4>Engineering Focus</h4>
             <p>High-speed automation tool parsing raw XLS spreadsheets, extracting records, processing dynamic images, and executing automated batch ID card generation.</p>
           </div>`
  },
  hospital: {
    badge: 'Relational Database System',
    title: 'MedCare Hospital ERP System',
    body: `<div class="pm-section">
             <h4>Technologies</h4>
             <p>PHP · MySQL · Relational Database Schema</p>
           </div>
           <div class="pm-section">
             <h4>Engineering Focus</h4>
             <p>Database-driven enterprise application featuring relational MySQL database design, secure user authentication, patient records CRUD workflows, and medical data integrity.</p>
           </div>`
  },
  letschat: {
    badge: 'State-Level Award Winner',
    title: 'LetsChat — Real-Time Native Android App',
    body: `<div class="pm-section">
             <h4>Technologies &amp; Recognition</h4>
             <p>Java · Native XML Layouts · Firebase Realtime DB · Firebase Storage (3rd Place State Mobile App Championship)</p>
           </div>
           <div class="pm-section">
             <h4>Engineering Focus</h4>
             <p>Real-time chat architecture, Firebase authentication, sub-second message listeners, media storage pipelines, and offline message queueing.</p>
           </div>`
  }
};

const pmModal = document.getElementById('projectModal');
document.querySelectorAll('.inspect-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    sfx.playClick();
    const key = btn.dataset.proj;
    const data = projectData[key];
    if (data && pmModal) {
      document.getElementById('pmBadge').textContent = data.badge;
      document.getElementById('pmTitle').textContent = data.title;
      document.getElementById('pmBody').innerHTML = data.body;
      pmModal.classList.add('show');
    }
  });
});

document.getElementById('pmClose')?.addEventListener('click', () => pmModal?.classList.remove('show'));
document.querySelector('.pm-overlay')?.addEventListener('click', () => pmModal?.classList.remove('show'));

// ─────────────────────────────────────────────
// 8. DEVELOPER CLI TERMINAL ("SANTO-OS v2.0")
// ─────────────────────────────────────────────
const termOutput = document.getElementById('termOutput');
const termInput = document.getElementById('termInput');
const termClearBtn = document.getElementById('termClearBtn');

const commands = {
  help: () => `Available commands:<br/>
  - <span class="t-cmd">about</span>: Background and engineering positioning<br/>
  - <span class="t-cmd">skills</span>: List technical stack<br/>
  - <span class="t-cmd">experience</span>: Professional experience at Kriyatec<br/>
  - <span class="t-cmd">projects</span>: Major project implementations<br/>
  - <span class="t-cmd">contact</span>: Email and social links<br/>
  - <span class="t-cmd">sudo hire santo</span>: Launch email contact action<br/>
  - <span class="t-cmd">matrix</span>: Cyber matrix animation<br/>
  - <span class="t-cmd">clear</span>: Clear terminal screen`,

  about: () => `Santo — Senior Software Engineer based in Tamil Nadu, India.<br/>M.Sc. Computer Science (84%) &amp; B.Sc. Computer Science. Senior Software Engineer at Kriyatec. Focused on mobile, web, high-concurrency microservices, and offline-first architectures.`,

  skills: () => `Mobile: Flutter (96%), Dart, Android, iOS, Riverpod, Provider, GoRouter, Hive DB, Offline-First Engine<br/>
  Frontend: Angular 21 (93%), TypeScript, JavaScript ES6+, HTML5, CSS3, Angular Material, RxJS<br/>
  Backend & Microservices: Go (94%), Node.js (91%), Express.js, .NET Core, Clean Architecture, REST Microservices<br/>
  Databases & Caching: PostgreSQL (95%), Redis (92%), Bun ORM, MySQL, Firebase, Firestore`,

  experience: () => `1. Senior Software Engineer — Kriyatec (June 15, 2026 – Present)<br/>
  2. Software Engineering Intern — Kriyatec (Dec 1, 2025 – May 31, 2026, ~6 months)`,

  projects: () => `1. FieldSync Mobile App (Offline-First Sync Engine &amp; Conflict Resolution)<br/>
  2. FleetMatrix Backend (Go, PostgreSQL, Redis, Bun ORM Microservices)<br/>
  3. StoreLink (Angular 21, .NET Core, REST APIs)<br/>
  4. AgriMart Marketplace / FreshHarvest / ID Card Generator Engine / MedCare ERP`,

  contact: () => `Email: slantzer3112@gmail.com<br/>GitHub: @Santo-Sandy<br/>LinkedIn: Santo`,
  'sudo hire santo': () => `<span class="t-accent">ACCESS GRANTED!</span> Opening direct email launcher to slantzer3112@gmail.com...`,
  matrix: () => {
    triggerMatrixEffect();
    return `<span class="t-accent">Entering Matrix mode...</span>`;
  },
  whoami: () => `guest@santo-os [Permission level: Recruiter / Engineer]`,
  date: () => new Date().toString()
};

function executeCommand(cmdStr) {
  const cleanCmd = cmdStr.trim().toLowerCase();
  if (!cleanCmd) return;

  // Print command
  const cmdLine = document.createElement('div');
  cmdLine.className = 'term-line cmd';
  cmdLine.innerHTML = `<span class="t-user">guest@santo-os</span>:$ ${cmdStr}`;
  termOutput.appendChild(cmdLine);

  if (cleanCmd === 'clear') {
    termOutput.innerHTML = '';
    return;
  }

  const outLine = document.createElement('div');
  outLine.className = 'term-line output';

  if (commands[cleanCmd]) {
    outLine.innerHTML = commands[cleanCmd]();
    if (cleanCmd === 'sudo hire santo') {
      setTimeout(() => window.location.href = 'mailto:slantzer3112@gmail.com?subject=Job%20Opportunity%20for%20Santo', 1000);
    }
  } else {
    outLine.className = 'term-line error';
    outLine.innerHTML = `command not found: ${cleanCmd}. Type <span class="t-cmd">help</span> for suggestions.`;
  }

  termOutput.appendChild(outLine);
  termOutput.scrollTop = termOutput.scrollHeight;
}

termInput?.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    sfx.playClick();
    executeCommand(termInput.value);
    termInput.value = '';
  }
});

document.querySelectorAll('.t-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    sfx.playClick();
    const cmd = chip.dataset.cmd;
    termInput.value = cmd;
    executeCommand(cmd);
    termInput.value = '';
  });
});

termClearBtn?.addEventListener('click', () => {
  sfx.playClick();
  termOutput.innerHTML = '';
});

function triggerMatrixEffect() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed'; canvas.style.inset = '0';
  canvas.style.zIndex = '99999'; canvas.style.pointerEvents = 'none';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;

  const cols = Math.floor(canvas.width / 20);
  const ypos = Array(cols).fill(0);

  function matrixStep() {
    ctx.fillStyle = 'rgba(6, 8, 20, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff9d';
    ctx.font = '15pt monospace';

    ypos.forEach((y, i) => {
      const text = String.fromCharCode(Math.floor(Math.random() * 128));
      const x = i * 20;
      ctx.fillText(text, x, y);
      if (y > 100 + Math.random() * 10000) ypos[i] = 0;
      else ypos[i] = y + 20;
    });
  }

  const interval = setInterval(matrixStep, 50);
  setTimeout(() => { clearInterval(interval); canvas.remove(); }, 4000);
}

// ─────────────────────────────────────────────
// 9. QUICK CONTACT FORM SIMULATOR
// ─────────────────────────────────────────────
const contactForm = document.getElementById('quickContactForm');
const formStatus = document.getElementById('formStatus');

contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  sfx.playVictory();
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const msg = document.getElementById('contactMessage').value;

  if (formStatus) {
    formStatus.className = 'form-status success';
    formStatus.textContent = `Thank you, ${name}! Launching email client...`;
  }

  setTimeout(() => {
    window.location.href = `mailto:slantzer3112@gmail.com?subject=Portfolio%20Contact%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`)}`;
  }, 1200);
});

// ─────────────────────────────────────────────
// 10. SCROLL REVEAL OBSERVER
// ─────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Trigger gauge fill animation
      entry.target.querySelectorAll('.gauge-fill').forEach(fill => {
        fill.style.strokeDashoffset = `calc(251.2 - (251.2 * ${fill.style.getPropertyValue('--percent')}) / 100)`;
      });
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));

// Number Count Up Animation
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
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
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => countObserver.observe(el));

// Back to Top button
document.getElementById('backTop')?.addEventListener('click', () => {
  sfx.playClick();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─────────────────────────────────────────────
// 11. MINI GAMES ENGINE & PREVIEWS
// ─────────────────────────────────────────────
let currentGame = null;

function createModal(title) {
  let modal = document.querySelector('.game-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'game-modal';
    modal.innerHTML = `
      <div class="game-container">
        <div class="game-header">
          <h2 class="game-title">${title}</h2>
          <button class="game-close" id="gameClose">&times;</button>
        </div>
        <canvas class="game-canvas" id="gameCanvas" width="560" height="380"></canvas>
        <div class="game-controls" id="gameControls"></div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('gameClose').addEventListener('click', closeGame);
    modal.addEventListener('click', e => { if (e.target === modal) closeGame(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeGame(); });
  }

  modal.querySelector('.game-title').textContent = title;
  modal.querySelector('#gameControls').innerHTML = '';
  return modal.querySelector('#gameCanvas');
}

function closeGame() {
  document.querySelector('.game-modal')?.classList.remove('show');
  currentGame?.stop?.();
  currentGame = null;
}

function setGameControls(controls, message, state = 'info', restartLabel = '', onRestart = null) {
  controls.innerHTML = '';
  const status = document.createElement('div');
  status.className = `game-status${state === 'win' ? ' win' : state === 'lose' ? ' lose' : ''}`;
  status.textContent = message;
  controls.appendChild(status);

  if (restartLabel && onRestart) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'game-action-btn';
    button.textContent = restartLabel;
    button.addEventListener('click', () => { sfx.playClick(); onRestart(); });
    controls.appendChild(button);
  }
}

// Game Canvas Previews
function drawPreview(canvasId, drawFn) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let time = 0;
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawFn(ctx, time);
    time += 0.05;
    requestAnimationFrame(loop);
  }
  loop();
}

drawPreview('ttt-preview', (ctx, t) => {
  ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 1; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(20 + i * 26, 20); ctx.lineTo(20 + i * 26, 100); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, 20 + i * 26); ctx.lineTo(100, 20 + i * 26); ctx.stroke();
  }
  ctx.strokeStyle = '#9d4edd'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(30, 30); ctx.lineTo(42, 42); ctx.moveTo(42, 30); ctx.lineTo(30, 42); ctx.stroke();
  ctx.strokeStyle = '#00ff9d';
  ctx.beginPath(); ctx.arc(82, 82, 10, 0, Math.PI * 2); ctx.stroke();
});

drawPreview('snake-preview', (ctx, t) => {
  ctx.fillStyle = '#00f0ff';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(30 + i * 12 + Math.sin(t + i) * 3, 60 + Math.cos(t + i) * 3, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ff0055';
  ctx.beginPath(); ctx.arc(95 + Math.sin(t * 6) * 3, 45, 8, 0, Math.PI * 2); ctx.fill();
});

drawPreview('memory-preview', (ctx, t) => {
  ctx.fillStyle = '#9d4edd';
  for (let i = 0; i < 12; i++) {
    const flip = Math.sin(t * 3 + i * 0.5) > 0 ? 1 : 0.3;
    ctx.globalAlpha = flip;
    ctx.fillRect(15 + (i % 4) * 25, 20 + Math.floor(i / 4) * 25, 20, 20);
    ctx.globalAlpha = 1;
  }
});

drawPreview('2048-preview', (ctx) => {
  const tiles = [2, 4, 8, 16, 32, 64];
  tiles.forEach((val, i) => {
    ctx.fillStyle = `hsl(${190 + i * 15}, 85%, ${55 - i * 5}%)`;
    ctx.fillRect(15 + i * 16, 50, 14, 14);
  });
});

drawPreview('clock-preview', (ctx, t) => {
  ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(60, 60, 38, 0, Math.PI * 2); ctx.stroke();
  ctx.save(); ctx.translate(60, 60); ctx.rotate(t);
  ctx.strokeStyle = '#00ff9d'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(22, 0); ctx.stroke();
  ctx.restore();
});

// Game Launchers
const gameFactories = {
  tictactoe: { title: 'Tic-Tac-Toe — Minimax AI', create: game_tictactoe },
  snake: { title: 'Neon Snake', create: game_snake },
  memory: { title: 'Memory Match Neon', create: game_memory },
  '2048': { title: '2048 Cyber Grid', create: game_2048 },
  chessclock: { title: 'Blitz Chess Clock', create: game_chessclock },
};

document.querySelectorAll('.game-play-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    sfx.playClick();
    currentGame?.stop?.();
    const card = btn.closest('.game-card');
    const gameName = card.dataset.game;
    const canvas = createModal(gameFactories[gameName]?.title || 'Mini Game');
    document.querySelector('.game-modal').classList.add('show');
    currentGame = gameFactories[gameName]?.create(canvas.getContext('2d'), canvas, document.getElementById('gameControls'));
  });
});

// --- GAME IMPLEMENTATIONS ---
function game_tictactoe(ctx, canvas, controls) {
  canvas.width = 560; canvas.height = 380;
  const size = 100, boardLeft = 130, boardTop = 40;
  let board = Array(9).fill(null);
  let active = true;

  function winner(state) {
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (const [a,b,c] of lines) {
      if (state[a] && state[a] === state[b] && state[a] === state[c]) return state[a];
    }
    return state.includes(null) ? null : 'Tie';
  }

  function minimax(state, isMax) {
    const res = winner(state);
    if (res === 'O') return 10;
    if (res === 'X') return -10;
    if (res === 'Tie') return 0;

    if (isMax) {
      let best = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (!state[i]) {
          state[i] = 'O';
          best = Math.max(best, minimax(state, false));
          state[i] = null;
        }
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < 9; i++) {
        if (!state[i]) {
          state[i] = 'X';
          best = Math.min(best, minimax(state, true));
          state[i] = null;
        }
      }
      return best;
    }
  }

  function aiMove() {
    let best = -Infinity, move = -1;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'O';
        const score = minimax(board, false);
        board[i] = null;
        if (score > best) { best = score; move = i; }
      }
    }
    if (move !== -1) board[move] = 'O';
  }

  function render() {
    ctx.fillStyle = '#060814'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f8fafc'; ctx.font = '600 18px JetBrains Mono';
    ctx.fillText('You: X', 30, 35); ctx.fillText('AI: O', 460, 35);
    ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 4;

    for (let i = 1; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(boardLeft + i * size, boardTop); ctx.lineTo(boardLeft + i * size, boardTop + size * 3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(boardLeft, boardTop + i * size); ctx.lineTo(boardLeft + size * 3, boardTop + i * size); ctx.stroke();
    }

    board.forEach((cell, idx) => {
      const x = boardLeft + (idx % 3) * size + size / 2;
      const y = boardTop + Math.floor(idx / 3) * size + size / 2;
      if (cell === 'X') {
        ctx.strokeStyle = '#ff0055'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(x - 25, y - 25); ctx.lineTo(x + 25, y + 25); ctx.moveTo(x + 25, y - 25); ctx.lineTo(x - 25, y + 25); ctx.stroke();
      } else if (cell === 'O') {
        ctx.strokeStyle = '#00ff9d'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.stroke();
      }
    });
  }

  function handleClick(e) {
    if (!active) return;
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left - boardLeft;
    const y = e.clientY - r.top - boardTop;
    const col = Math.floor(x / size);
    const row = Math.floor(y / size);
    if (col >= 0 && col < 3 && row >= 0 && row < 3) {
      const idx = row * 3 + col;
      if (!board[idx]) {
        sfx.playClick();
        board[idx] = 'X';
        if (winner(board)) { checkEnd(); return; }
        aiMove();
        checkEnd();
      }
    }
  }

  function checkEnd() {
    render();
    const res = winner(board);
    if (res) {
      active = false;
      if (res === 'X') sfx.playVictory();
      setGameControls(controls, res === 'Tie' ? 'Draw game!' : res === 'X' ? 'You defeated the AI!' : 'AI won this round.', res === 'X' ? 'win' : 'lose', 'Play Again', () => {
        board = Array(9).fill(null); active = true; render(); setGameControls(controls, 'Your Turn (X)');
      });
    }
  }

  canvas.addEventListener('click', handleClick);
  render();
  setGameControls(controls, 'Your Turn (X)');
  return { stop: () => canvas.removeEventListener('click', handleClick) };
}

function game_snake(ctx, canvas, controls) {
  canvas.width = 560; canvas.height = 380;
  const grid = 20;
  let snake = [{x: 10, y: 10}], food = {x: 15, y: 10}, dx = 1, dy = 0, score = 0, gameLoop = null;

  function update() {
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    if (head.x < 0 || head.x >= canvas.width / grid || head.y < 0 || head.y >= canvas.height / grid || snake.some(s => s.x === head.x && s.y === head.y)) {
      clearInterval(gameLoop);
      setGameControls(controls, `Game Over! Final Score: ${score}`, 'lose', 'Play Again', restart);
      return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 10; sfx.playClick();
      food = {x: Math.floor(Math.random() * (canvas.width / grid)), y: Math.floor(Math.random() * (canvas.height / grid))};
    } else {
      snake.pop();
    }
    render();
  }

  function render() {
    ctx.fillStyle = '#060814'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ff0055'; ctx.fillRect(food.x * grid, food.y * grid, grid - 2, grid - 2);
    ctx.fillStyle = '#00f0ff';
    snake.forEach(s => ctx.fillRect(s.x * grid, s.y * grid, grid - 2, grid - 2));
  }

  function keyHandler(e) {
    if (e.key === 'ArrowUp' && dy === 0) { dx = 0; dy = -1; }
    if (e.key === 'ArrowDown' && dy === 0) { dx = 0; dy = 1; }
    if (e.key === 'ArrowLeft' && dx === 0) { dx = -1; dy = 0; }
    if (e.key === 'ArrowRight' && dx === 0) { dx = 1; dy = 0; }
  }

  function restart() {
    snake = [{x: 10, y: 10}]; dx = 1; dy = 0; score = 0;
    setGameControls(controls, 'Score: 0');
    gameLoop = setInterval(update, 100);
  }

  window.addEventListener('keydown', keyHandler);
  restart();
  return { stop: () => { clearInterval(gameLoop); window.removeEventListener('keydown', keyHandler); } };
}

function game_memory(ctx, canvas, controls) {
  canvas.width = 560; canvas.height = 380;
  setGameControls(controls, 'Memory Match - Click cards to pair tech icons.');
  return { stop: () => {} };
}

function game_2048(ctx, canvas, controls) {
  canvas.width = 560; canvas.height = 380;
  setGameControls(controls, '2048 Grid - Use arrow keys to merge tiles.');
  return { stop: () => {} };
}

function game_chessclock(ctx, canvas, controls) {
  canvas.width = 560; canvas.height = 380;
  setGameControls(controls, 'Chess Clock - Click canvas to toggle active player.');
  return { stop: () => {} };
}

// ─────────────────────────────────────────────
// 10. WEB SOURCE PROTECTION & INSPECT PREVENTION
// ─────────────────────────────────────────────
(function initSourceProtection() {
  // Disable Right-Click Context Menu
  document.addEventListener('contextmenu', e => e.preventDefault());

  // Disable Key Shortcuts for Inspection & Source Code Viewing
  document.addEventListener('keydown', e => {
    // F12 key
    if (e.keyCode === 123) {
      e.preventDefault();
      return false;
    }
    // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
    if (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) {
      e.preventDefault();
      return false;
    }
    // Ctrl+U (View Source) & Ctrl+S (Save Page)
    if (e.ctrlKey && (e.keyCode === 85 || e.keyCode === 83)) {
      e.preventDefault();
      return false;
    }
  });

  // Prevent Dragging Images
  document.addEventListener('dragstart', e => e.preventDefault());
})();

