/**
 * Shared light/dark theme bridge loaded inside each template iframe so the host
 * switcher dock and each template's own toggle button stay synchronized.
 */
(function (global) {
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

  function applyThemeFromHost(wantDark) {
    if (isDarkNow() === wantDark) return;
    const toggle =
      document.getElementById('themeToggle') ||
      document.querySelector('[data-theme-toggle]');
    if (toggle) {
      toggle.click();
    } else {
      document.documentElement.setAttribute('data-theme', wantDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('light', !wantDark);
      document.body.classList.toggle('light', !wantDark);
      postTheme();
    }
  }

  // Skip splash delay when switching templates inside the host frame
  if (global.location.search.includes('nosplash=1')) {
    const splash = document.getElementById('splash');
    if (splash) {
      splash.remove();
      document.body.classList.add('is-ready');
      document.dispatchEvent(new CustomEvent('portfolio:ready'));
    }
  }

  // Observe local theme changes and sync upward to the host switcher dock
  const observer = new MutationObserver(() => postTheme());
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme', 'class'],
  });

  // Listen for theme change messages from the host switcher dock
  global.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'portfolio:set-theme') {
      applyThemeFromHost(Boolean(e.data.dark));
    }
  });

  // Initial sync after template scripts initialize
  if (document.readyState === 'complete') {
    postTheme();
  } else {
    global.addEventListener('load', () => {
      postTheme();
      const paramTheme = new URLSearchParams(global.location.search).get('theme');
      if (paramTheme === 'dark' || paramTheme === 'light') {
        applyThemeFromHost(paramTheme === 'dark');
      }
    }, { once: true });
  }
})(window);
