/**
 * Application entry point — initializes all portfolio modules once the DOM is ready.
 */
(function (global) {
  function bootstrap() {
    const Portfolio = global.Portfolio;
    if (!Portfolio) return;

    Portfolio.initAudioUI?.();
    Portfolio.initEffects?.();
    Portfolio.initNavigation?.();
    Portfolio.initFiltersAndModals?.();
    Portfolio.initTerminal?.();
    Portfolio.initContactForm?.();
    Portfolio.games?.init?.();
    Portfolio.initSourceProtection?.();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);
