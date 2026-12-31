/**
 * Shared Light/Dark theme, template-switching, and HR/Interview audience-mode
 * bridge loaded inside each template iframe so the host controls, each
 * template's own toggles, and interactive terminals stay synchronized.
 */
(function (global) {
  const VALID_TEMPLATES = [
    'cyber', 'dossier', 'atelier', 'toon', 'scraper',
    'unix', 'blueprint', 'bento', 'zine',
    'clay', 'glass', 'neo', 'skeuo', 'liquid',
  ];
  const VALID_AUDIENCES = ['hr', 'interview'];
  const TEMPLATE_LABELS = {
    cyber:     'Cyber (Neon Obsidian / Alabaster)',
    dossier:   'Dossier (Swiss Monochrome / Oxblood)',
    atelier:   'Atelier (Editorial Ivory / Espresso)',
    toon:      'Toon (Comic Neo-Brutalist)',
    scraper:   'Scraper (Structured Data Feed)',
    unix:      'Unix (Slate Tiling Terminal OS)',
    blueprint: 'Blueprint (Architectural Drafting CAD)',
    bento:     'Bento (Titanium Asymmetric Grid)',
    zine:      'Zine (Risograph Print Collage)',
    clay:      'Clay (Soft 3D Claymorphism)',
    glass:     'Glass (Aurora Windowed Glassmorphism)',
    neo:       'Neu (Tactile Hardware Neumorphism)',
    skeuo:     'Skeuo (Brushed Metal Skeuomorphism)',
    liquid:    'Liquid (Spatial Acrylic Morphism)',
  };

  function isDarkNow() {
    const dt = document.documentElement.getAttribute('data-theme');
    if (dt === 'dark') return true;
    if (dt === 'light') return false;
    return !document.documentElement.classList.contains('light');
  }

  function currentAudience() {
    const a = document.documentElement.getAttribute('data-audience');
    if (VALID_AUDIENCES.includes(a)) return a;
    try {
      const q = new URLSearchParams(global.location.search).get('mode');
      if (VALID_AUDIENCES.includes(q)) return q;
      const saved = localStorage.getItem('portfolio_mode');
      if (VALID_AUDIENCES.includes(saved)) return saved;
    } catch (_) {}
    return 'hr';
  }

  function postTheme() {
    if (global.parent && global.parent !== global) {
      global.parent.postMessage({ type: 'portfolio:theme', dark: isDarkNow() }, '*');
    }
  }

  function postAudience(mode) {
    if (global.parent && global.parent !== global) {
      global.parent.postMessage({ type: 'portfolio:audience', mode }, '*');
    }
  }

  function applyAudience(mode, notifyParent = false) {
    const next = VALID_AUDIENCES.includes(String(mode || '').toLowerCase())
      ? String(mode).toLowerCase()
      : 'hr';
    document.documentElement.setAttribute('data-audience', next);
    try { localStorage.setItem('portfolio_mode', next); } catch (_) {}
    document.dispatchEvent(new CustomEvent('portfolio:audience', { detail: { mode: next } }));
    if (notifyParent) postAudience(next);
    return next;
  }

  function applyTheme(wantDark) {
    const targetDark = Boolean(wantDark);
    if (isDarkNow() === targetDark) {
      postTheme();
      return targetDark;
    }
    const toggle =
      document.getElementById('themeToggle') ||
      document.querySelector('[data-theme-toggle]');
    if (toggle) {
      toggle.click();
    } else {
      document.documentElement.setAttribute('data-theme', targetDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('light', !targetDark);
      document.body.classList.toggle('light', !targetDark);
      postTheme();
    }
    return isDarkNow();
  }

  function switchTemplate(key) {
    const clean = String(key || '').trim().toLowerCase();
    if (!VALID_TEMPLATES.includes(clean)) return false;
    if (global.parent && global.parent !== global) {
      global.parent.postMessage({ type: 'portfolio:set-template', template: clean }, '*');
    } else {
      const mode = isDarkNow() ? 'dark' : 'light';
      const aud = currentAudience();
      global.location.href = `../${clean}/index.html?theme=${mode}&mode=${aud}`;
    }
    return true;
  }

  function currentTemplate() {
    const match = global.location.pathname.match(/\/templates\/([^/]+)\//);
    return match ? match[1] : 'cyber';
  }

  function handleThemeCommand(rawArg) {
    const arg = String(rawArg || '').trim().toLowerCase();
    const curMode = isDarkNow() ? 'dark' : 'light';
    const curTpl = currentTemplate();
    const curAud = currentAudience();

    if (!arg || arg === 'status' || arg === 'list') {
      return {
        ok: true,
        text:
          `Active template: ${curTpl} | Color: ${curMode} | Portfolio view: ${curAud.toUpperCase()}\n` +
          `Color modes    : theme light | theme dark | theme toggle\n` +
          `Portfolio view : theme hr | theme interview\n` +
          `Templates      : theme ${VALID_TEMPLATES.join(' | ')}`,
      };
    }

    if (arg === 'hr' || arg === 'interview') {
      applyAudience(arg, true);
      return { ok: true, text: `Switched portfolio view to ${arg === 'hr' ? 'HR / Recruiter' : 'Technical Interview'} mode.` };
    }

    if (arg === 'light' || arg === 'dark' || arg === 'toggle') {
      const wantDark = arg === 'toggle' ? !isDarkNow() : arg === 'dark';
      applyTheme(wantDark);
      return { ok: true, text: `Switched color mode to ${wantDark ? 'dark' : 'light'}.` };
    }

    if (VALID_TEMPLATES.includes(arg)) {
      if (arg === curTpl) return { ok: true, text: `Already viewing ${TEMPLATE_LABELS[arg]}.` };
      switchTemplate(arg);
      return { ok: true, text: `Switching template to ${TEMPLATE_LABELS[arg]}...` };
    }

    return {
      ok: false,
      text: `Unknown option "${arg}". Try: light, dark, toggle, hr, interview, ${VALID_TEMPLATES.join(', ')}.`,
    };
  }

  // Apply initial audience synchronously so CSS hides the inactive mode immediately
  applyAudience(currentAudience(), false);

  global.PortfolioThemeBridge = {
    VALID_TEMPLATES,
    VALID_AUDIENCES,
    TEMPLATE_LABELS,
    isDark: isDarkNow,
    getAudience: currentAudience,
    setAudience(mode) {
      const m = String(mode || '').toLowerCase();
      if (m === 'toggle') return applyAudience(currentAudience() === 'hr' ? 'interview' : 'hr', true);
      if (VALID_AUDIENCES.includes(m)) return applyAudience(m, true);
      return currentAudience();
    },
    currentTemplate,
    setTheme(mode) {
      const m = String(mode || '').toLowerCase();
      if (m === 'toggle') return applyTheme(!isDarkNow());
      if (m === 'dark') return applyTheme(true);
      if (m === 'light') return applyTheme(false);
      return isDarkNow();
    },
    switchTemplate,
    handleThemeCommand,
  };

  if (global.location.search.includes('nosplash=1')) {
    const splash = document.getElementById('splash');
    if (splash) {
      splash.remove();
      document.body.classList.add('is-ready');
      document.dispatchEvent(new CustomEvent('portfolio:ready'));
    }
  }

  const observer = new MutationObserver(() => postTheme());
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  global.addEventListener('message', (e) => {
    if (!e.data) return;
    if (e.data.type === 'portfolio:set-theme') applyTheme(Boolean(e.data.dark));
    if (e.data.type === 'portfolio:set-audience') applyAudience(e.data.mode, false);
  });

  if (document.readyState === 'complete') {
    postTheme();
    postAudience(currentAudience());
  } else {
    global.addEventListener('load', () => {
      postTheme();
      const params = new URLSearchParams(global.location.search);
      const paramTheme = params.get('theme');
      if (paramTheme === 'dark' || paramTheme === 'light') applyTheme(paramTheme === 'dark');
      const paramMode = params.get('mode');
      if (VALID_AUDIENCES.includes(paramMode)) applyAudience(paramMode, false);
      postAudience(currentAudience());
    }, { once: true });
  }
})(window);
