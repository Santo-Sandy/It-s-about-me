/**
 * Shared Light/Dark theme and template-switching bridge loaded inside each
 * template iframe so the host Themes picker, each template's own toggle, and
 * interactive terminals stay synchronized.
 */
(function (global) {
  const VALID_TEMPLATES = [
    'cyber', 'dossier', 'atelier', 'toon', 'scraper',
    'unix', 'blueprint', 'bento', 'zine',
    'clay', 'glass', 'neo', 'skeuo', 'liquid',
    'executive',
  ];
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
    executive: 'Executive (Skills, Projects & Knowledge)',
  };

  function isDarkNow() {
    const dt = document.documentElement.getAttribute('data-theme');
    if (dt === 'dark') return true;
    if (dt === 'light') return false;
    return !document.documentElement.classList.contains('light');
  }

  function postTheme() {
    if (global.parent && global.parent !== global) {
      global.parent.postMessage({ type: 'portfolio:theme', dark: isDarkNow() }, '*');
    }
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
      global.location.href = `../${clean}/index.html?theme=${mode}`;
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

    if (!arg || arg === 'status' || arg === 'list') {
      return {
        ok: true,
        text:
          `Active template: ${curTpl} | Color: ${curMode}\n` +
          `Color modes    : theme light | theme dark | theme toggle\n` +
          `Templates      : theme ${VALID_TEMPLATES.join(' | ')}`,
      };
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
      text: `Unknown option "${arg}". Try: light, dark, toggle, ${VALID_TEMPLATES.join(', ')}.`,
    };
  }

  global.PortfolioThemeBridge = {
    VALID_TEMPLATES,
    TEMPLATE_LABELS,
    isDark: isDarkNow,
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
  });

  if (document.readyState === 'complete') {
    postTheme();
  } else {
    global.addEventListener('load', () => {
      postTheme();
      const params = new URLSearchParams(global.location.search);
      const paramTheme = params.get('theme');
      if (paramTheme === 'dark' || paramTheme === 'light') applyTheme(paramTheme === 'dark');
    }, { once: true });
  }
})(window);
