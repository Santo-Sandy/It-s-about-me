/**
 * Unified 5-Template Switcher & Light/Dark Theme Sync Host Controller.
 * Preserves Cyber, Dossier, Atelier, Toon, and Scraper templates with zero CSS/JS bleed.
 */
(function (global) {
  const TEMPLATES = {
    cyber:   { label: 'Cyber',   src: 'templates/cyber/index.html',   title: 'Santo | Software Engineer Portfolio (Cyber)' },
    dossier: { label: 'Dossier', src: 'templates/dossier/index.html', title: 'Santhosh G — Engineering Dossier (Swiss Oxblood)' },
    atelier: { label: 'Atelier', src: 'templates/atelier/index.html', title: 'Santhosh G — Portfolio Monograph (Atelier)' },
    toon:    { label: 'Toon',    src: 'templates/toon/index.html',    title: 'Santo! — Cartoon Comic Portfolio (Toon)' },
    scraper: { label: 'Scraper', src: 'templates/scraper/index.html', title: 'Santhosh G — Structured Scraper Portfolio Feed' },
  };
  const ORDER = ['cyber', 'dossier', 'atelier', 'toon', 'scraper'];

  const root = document.documentElement;
  const frame = document.getElementById('templateFrame');
  const dock = document.getElementById('switcherDock');
  const reopenBtn = document.getElementById('dockReopen');
  const closeBtn = document.getElementById('dockClose');
  const themeBtn = document.getElementById('dockThemeToggle');
  const themeLabel = document.getElementById('dockThemeLabel');
  const tplButtons = Array.from(document.querySelectorAll('[data-tpl]'));

  let currentTpl = 'cyber';
  let currentDark = true;
  let flipTimer = null;
  let switchTimer = null;

  function syncThemeStorage(dark) {
    const mode = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('portfolio_theme', mode);
      localStorage.setItem('theme', mode);
      localStorage.setItem('dossier_theme', mode);
      localStorage.setItem('atelier_theme', mode);
      localStorage.setItem('toon_theme', mode);
      localStorage.setItem('scraper_theme', mode);
    } catch (_) {}
  }

  function applyHostTheme(dark, notifyFrame = false, animate = false) {
    currentDark = Boolean(dark);
    root.setAttribute('data-theme', currentDark ? 'dark' : 'light');
    syncThemeStorage(currentDark);

    if (themeLabel) themeLabel.textContent = currentDark ? 'Dark' : 'Light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(currentDark));
      themeBtn.setAttribute('aria-label', `Switch to ${currentDark ? 'Light' : 'Dark'} theme`);
      themeBtn.setAttribute('title', `Switch to ${currentDark ? 'Light' : 'Dark'} theme (Alt+T)`);
      if (animate) {
        themeBtn.classList.add('is-flipping');
        clearTimeout(flipTimer);
        flipTimer = setTimeout(() => themeBtn.classList.remove('is-flipping'), 360);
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

    tplButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.tpl === key));
    });

    try {
      localStorage.setItem('portfolio_template', key);
      const url = new URL(global.location.href);
      url.searchParams.set('template', key);
      history.replaceState(null, '', url.toString());
    } catch (_) {}

    const params = new URLSearchParams();
    params.set('theme', currentDark ? 'dark' : 'light');
    if (skipSplash && !firstLoad && key === 'cyber') params.set('nosplash', '1');
    const targetUrl = `${TEMPLATES[key].src}?${params.toString()}`;

    if (firstLoad) {
      frame.classList.add('is-switching');
      frame.onload = () => {
        requestAnimationFrame(() => frame.classList.remove('is-switching'));
        frame.contentWindow?.postMessage({ type: 'portfolio:set-theme', dark: currentDark }, '*');
      };
      frame.src = targetUrl;
      return;
    }

    clearTimeout(switchTimer);
    frame.classList.add('is-switching');
    switchTimer = setTimeout(() => {
      frame.onload = () => {
        requestAnimationFrame(() => frame.classList.remove('is-switching'));
        frame.contentWindow?.postMessage({ type: 'portfolio:set-theme', dark: currentDark }, '*');
      };
      frame.src = targetUrl;
    }, 160);
  }

  function setCollapsed(collapsed) {
    dock?.classList.toggle('collapsed', collapsed);
    reopenBtn?.classList.toggle('show', collapsed);
    try {
      localStorage.setItem('switcher_collapsed', String(collapsed));
    } catch (_) {}
  }

  // Initial preferences from URL > localStorage > system preference
  const urlTpl = new URLSearchParams(global.location.search).get('template');
  let storedTpl = null;
  let storedTheme = null;
  let storedCollapsed = false;
  try {
    storedTpl = localStorage.getItem('portfolio_template');
    storedTheme = localStorage.getItem('portfolio_theme');
    storedCollapsed = localStorage.getItem('switcher_collapsed') === 'true';
  } catch (_) {}

  const initialTpl = TEMPLATES[urlTpl] ? urlTpl : TEMPLATES[storedTpl] ? storedTpl : 'cyber';
  const prefersDark = global.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
  const initialDark = storedTheme ? storedTheme === 'dark' : prefersDark;

  applyHostTheme(initialDark, false, false);
  setTemplate(initialTpl, { firstLoad: true, skipSplash: false });
  if (storedCollapsed) setCollapsed(true);

  // Wire controls
  tplButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tpl !== currentTpl) {
        setTemplate(btn.dataset.tpl);
      }
    });
  });

  themeBtn?.addEventListener('click', () => applyHostTheme(!currentDark, true, true));
  closeBtn?.addEventListener('click', () => setCollapsed(true));
  reopenBtn?.addEventListener('click', () => setCollapsed(false));

  // Sync upward from template toggles & terminal theme/template commands
  global.addEventListener('message', (e) => {
    if (!e.data) return;
    if (e.data.type === 'portfolio:theme') {
      const wantDark = Boolean(e.data.dark);
      if (wantDark !== currentDark) {
        applyHostTheme(wantDark, false, true);
      }
    } else if (e.data.type === 'portfolio:set-template') {
      const nextTpl = String(e.data.template || '').toLowerCase();
      if (TEMPLATES[nextTpl] && nextTpl !== currentTpl) {
        setTemplate(nextTpl);
      }
    }
  });

  // Keyboard shortcuts: Alt+1..5 switch templates, Alt+T toggles Light/Dark
  global.addEventListener('keydown', (e) => {
    if (!e.altKey) return;
    const digit = parseInt(e.key, 10);
    if (digit >= 1 && digit <= ORDER.length) {
      const pick = ORDER[digit - 1];
      if (pick && pick !== currentTpl) setTemplate(pick);
    } else if (e.key.toLowerCase() === 't') {
      e.preventDefault();
      applyHostTheme(!currentDark, true, true);
    }
  });
})(window);
