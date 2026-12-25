/**
 * Context menu, inspection shortcut, and image drag protection.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});

  Portfolio.initSourceProtection = function initSourceProtection() {
    document.addEventListener('contextmenu', (e) => e.preventDefault());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
      }
      if (e.ctrlKey && e.shiftKey && ['I', 'J', 'C', 'i', 'j', 'c'].includes(e.key)) {
        e.preventDefault();
        return false;
      }
      if (e.ctrlKey && ['u', 'U', 's', 'S'].includes(e.key)) {
        e.preventDefault();
        return false;
      }
    });

    document.addEventListener('dragstart', (e) => e.preventDefault());
  };
})(window);
