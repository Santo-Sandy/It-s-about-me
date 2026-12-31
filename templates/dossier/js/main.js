/**
 * Application bootstrap for Santo — Engineering Dossier portfolio.
 */
(function (global) {
  function boot() {
    const Dossier = global.Dossier;
    if (!Dossier) return;
    Dossier.initUI?.();
    Dossier.initSandbox?.();
    Dossier.initTerminal?.();
    Dossier.initMotion?.();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
