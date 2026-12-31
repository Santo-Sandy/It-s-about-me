/**
 * Unified 14-Template Switcher + Separate HR / Interview Audience Controller.
 * Keeps visual theme options hidden behind the compact Themes launcher while
 * exposing a dedicated HR | Interview toggle directly beside it.
 */
(function (global) {
  const TEMPLATES = {
    cyber:     { label: 'Cyber',     src: 'templates/cyber/index.html',     title: 'Santo | Software Engineer Portfolio (Cyber)' },
    dossier:   { label: 'Dossier',   src: 'templates/dossier/index.html',   title: 'Santhosh G — Engineering Dossier (Oxblood)' },
    atelier:   { label: 'Atelier',   src: 'templates/atelier/index.html',   title: 'Santhosh G — Portfolio Monograph (Atelier)' },
    toon:      { label: 'Toon',      src: 'templates/toon/index.html',      title: 'Santo! — Cartoon Comic Portfolio (Toon)' },
    scraper:   { label: 'Scraper',   src: 'templates/scraper/index.html',   title: 'Santhosh G — Structured Scraper Portfolio Feed' },
    unix:      { label: 'Unix',      src: 'templates/unix/index.html',      title: 'santo@tmux — Slate Tiling Terminal OS' },
    blueprint: { label: 'Blueprint', src: 'templates/blueprint/index.html', title: 'Santhosh G — Architectural CAD Blueprint' },
    bento:     { label: 'Bento',     src: 'templates/bento/index.html',     title: 'Santhosh G — Titanium Bento Grid' },
    zine:      { label: 'Zine',      src: 'templates/zine/index.html',      title: 'Santhosh G — Risograph Print Zine' },
    clay:      { label: 'Clay',      src: 'templates/clay/index.html',      title: 'Santhosh G — Claymorphism Portfolio' },
    glass:     { label: 'Glass',     src: 'templates/glass/index.html',     title: 'Santhosh G — Aurora Glassmorphism OS' },
    neo:       { label: 'Neu',       src: 'templates/neo/index.html',       title: 'Santhosh G — Tactile Neumorphism Console' },
    skeuo:     { label: 'Skeuo',     src: 'templates/skeuo/index.html',     title: 'Santhosh G — Skeuomorphic Studio Rack' },
    liquid:    { label: 'Liquid',    src: 'templates/liquid/index.html',    title: 'Santhosh G — Liquid Acrylic Portfolio' },
  };
  const ORDER = Object.keys(TEMPLATES);
  const VALID_MODES = ['hr', 'interview'];

  const root = document.documentElement;
  const frame = document.getElementById('templateFrame');
  const trigger = document.getElementById('dockTrigger');
  const activeBadge = document.getElementById('launcherActive');
  const popover = document.getElementById('themePopover');
  const closeBtn = document.getElementById('dockClose');
  const themeBtn = document.getElementById('dockThemeToggle');
  const themeLabel = document.getElementById('dockThemeLabel');
  const tplButtons = Array.from(document.querySelectorAll('[data-tpl]'));
  const audButtons = Array.from(document.querySelectorAll('[data-audience-btn]'));

  let currentTpl = 'cyber';
  let currentDark = true;
  let currentMode = 'hr';
  let flipTimer = null;
  let switchTimer = null;

  function setOpen(open) {
    if (!popover || !trigger) return;
    popover.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  }

  function syncThemeStorage(dark) {
    const mode = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('portfolio_theme', mode);
      localStorage.setItem('theme', mode);
      ['dossier', 'atelier', 'toon', 'scraper', 'unix', 'blueprint', 'bento', 'zine', 'clay', 'glass', 'neo', 'skeuo', 'liquid'].forEach((k) => {
        localStorage.setItem(`${k}_theme`, mode);
      });
    } catch (_) {}
  }

  function applyAudience(mode, notifyFrame = false) {
    currentMode = VALID_MODES.includes(mode) ? mode : 'hr';
    root.setAttribute('data-audience', currentMode);
    audButtons.forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.audienceBtn === currentMode));
    });
    try {
      localStorage.setItem('portfolio_mode', currentMode);
      const url = new URL(global.location.href);
      url.searchParams.set('mode', currentMode);
      history.replaceState(null, '', url.toString());
    } catch (_) {}
    if (notifyFrame && frame?.contentWindow) {
      frame.contentWindow.postMessage({ type: 'portfolio:set-audience', mode: currentMode }, '*');
    }
  }

  function applyHostTheme(dark, notifyFrame = false, animate = false) {
    currentDark = Boolean(dark);
    root.setAttribute('data-theme', currentDark ? 'dark' : 'light');
    syncThemeStorage(currentDark);

    if (themeLabel) themeLabel.textContent = currentDark ? 'Dark' : 'Light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(currentDark));
      themeBtn.setAttribute('aria-label', `Switch to ${currentDark ? 'Light' : 'Dark'} theme`);
      if (animate) {
        themeBtn.classList.add('is-flipping');
        clearTimeout(flipTimer);
        flipTimer = setTimeout(() => themeBtn.classList.remove('is-flipping'), 340);
      }
    }

    if (notifyFrame && frame?.contentWindow) {
      frame.contentWindow.postMessage({ type: 'portfolio:set-theme', dark: currentDark }, '*');
    }
  }

  function setTemplate(key, { firstLoad = false, skipSplash = true } = {}) {
    if (!TEMPLATES[key]) key = 'cyber';
    currentTpl = key;
    root.setAttribute('data-template', key);
    document.title = TEMPLATES[key].title;
    if (activeBadge) activeBadge.textContent = TEMPLATES[key].label;

    tplButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.tpl === key));
    });

    try {
      localStorage.setItem('portfolio_template', key);
      const url = new URL(global.location.href);
      url.searchParams.set('template', key);
      url.searchParams.set('mode', currentMode);
      history.replaceState(null, '', url.toString());
    } catch (_) {}

    const params = new URLSearchParams();
    params.set('theme', currentDark ? 'dark' : 'light');
    params.set('mode', currentMode);
    if (skipSplash && !firstLoad && key === 'cyber') params.set('nosplash', '1');
    const targetUrl = `${TEMPLATES[key].src}?${params.toString()}`;

    const notifyBoth = () => {
      requestAnimationFrame(() => frame.classList.remove('is-switching'));
      frame.contentWindow?.postMessage({ type: 'portfolio:set-theme', dark: currentDark }, '*');
      frame.contentWindow?.postMessage({ type: 'portfolio:set-audience', mode: currentMode }, '*');
    };

    if (firstLoad) {
      frame.classList.add('is-switching');
      frame.onload = notifyBoth;
      frame.src = targetUrl;
      return;
    }

    clearTimeout(switchTimer);
    frame.classList.add('is-switching');
    switchTimer = setTimeout(() => {
      frame.onload = notifyBoth;
      frame.src = targetUrl;
    }, 150);
  }

  const sp = new URLSearchParams(global.location.search);
  const urlTpl = sp.get('template');
  const urlMode = sp.get('mode');
  let storedTpl = null;
  let storedTheme = null;
  let storedMode = null;
  try {
    storedTpl = localStorage.getItem('portfolio_template');
    storedTheme = localStorage.getItem('portfolio_theme');
    storedMode = localStorage.getItem('portfolio_mode');
  } catch (_) {}

  const initialTpl = TEMPLATES[urlTpl] ? urlTpl : TEMPLATES[storedTpl] ? storedTpl : 'cyber';
  const prefersDark = global.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
  const initialDark = storedTheme ? storedTheme === 'dark' : prefersDark;
  const initialMode = VALID_MODES.includes(urlMode) ? urlMode : VALID_MODES.includes(storedMode) ? storedMode : 'hr';

  applyAudience(initialMode, false);
  applyHostTheme(initialDark, false, false);
  setTemplate(initialTpl, { firstLoad: true, skipSplash: false });
  setOpen(false);

  // Launcher & popover interactions
  trigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(popover.hidden);
  });
  closeBtn?.addEventListener('click', () => {
    setOpen(false);
    trigger?.focus();
  });
  document.addEventListener('click', (e) => {
    if (!popover.hidden && !popover.contains(e.target) && !trigger.contains(e.target)) {
      setOpen(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !popover.hidden) {
      setOpen(false);
      trigger?.focus();
    }
  });

  tplButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tpl !== currentTpl) setTemplate(btn.dataset.tpl);
      setOpen(false);
    });
  });

  audButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyAudience(btn.dataset.audienceBtn, true));
  });

  themeBtn?.addEventListener('click', () => applyHostTheme(!currentDark, true, true));

  global.addEventListener('message', (e) => {
    if (!e.data) return;
    if (e.data.type === 'portfolio:theme') {
      const wantDark = Boolean(e.data.dark);
      if (wantDark !== currentDark) applyHostTheme(wantDark, false, true);
    } else if (e.data.type === 'portfolio:set-template') {
      const nextTpl = String(e.data.template || '').toLowerCase();
      if (TEMPLATES[nextTpl] && nextTpl !== currentTpl) setTemplate(nextTpl);
      setOpen(false);
    } else if (e.data.type === 'portfolio:audience') {
      const nextMode = String(e.data.mode || '').toLowerCase();
      if (VALID_MODES.includes(nextMode) && nextMode !== currentMode) applyAudience(nextMode, false);
    }
  });

  // Shortcuts: Alt+1..9 templates, Alt+T color mode, Alt+M theme picker, Alt+H HR view, Alt+I Interview view
  global.addEventListener('keydown', (e) => {
    if (!e.altKey) return;
    const digit = parseInt(e.key, 10);
    const k = e.key.toLowerCase();
    if (digit >= 1 && digit <= ORDER.length) {
      const pick = ORDER[digit - 1];
      if (pick && pick !== currentTpl) setTemplate(pick);
      setOpen(false);
    } else if (k === 't') {
      e.preventDefault();
      applyHostTheme(!currentDark, true, true);
    } else if (k === 'm') {
      e.preventDefault();
      setOpen(popover.hidden);
    } else if (k === 'h') {
      e.preventDefault();
      applyAudience('hr', true);
    } else if (k === 'i') {
      e.preventDefault();
      applyAudience('interview', true);
    }
  });
})(window);
