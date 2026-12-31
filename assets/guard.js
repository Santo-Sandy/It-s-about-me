/**
 * Lightweight client-side view deterrent: disables default context menu,
 * intercepts common DevTools/save/source shortcuts, blocks image dragging, and
 * blurs the viewport when a docked inspection panel changes window dimensions.
 *
 * Note: Browsers always download client-side HTML/CSS/JS to render a page, so
 * this is strictly a casual deterrent rather than true source-code security.
 */
(function (global) {
  let overlay = null;
  let hidden = false;

  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'viewGuardOverlay';
    overlay.setAttribute('aria-live', 'polite');
    overlay.style.cssText = [
      'position:fixed',
      'inset:0',
      'z-index:2147483647',
      'display:none',
      'align-items:center',
      'justify-content:center',
      'padding:2rem',
      'text-align:center',
      'background:rgba(12,12,14,0.96)',
      'color:#f4f4f5',
      'font-family:system-ui,-apple-system,sans-serif',
      'backdrop-filter:blur(18px)',
      '-webkit-backdrop-filter:blur(18px)',
    ].join(';');
    overlay.innerHTML =
      '<div style="max-width:420px;border:1px solid rgba(255,255,255,0.16);border-radius:16px;padding:1.6rem 1.8rem;background:rgba(24,24,27,0.92);">' +
      '<div style="font-size:1.15rem;font-weight:700;margin-bottom:0.45rem;">Protected View</div>' +
      '<p style="font-size:0.88rem;line-height:1.55;color:#a1a1aa;margin:0;">Please close developer inspection tools to continue viewing this portfolio.</p>' +
      '</div>';
    document.documentElement.appendChild(overlay);
    return overlay;
  }

  function setMasked(shouldMask) {
    if (shouldMask === hidden) return;
    hidden = shouldMask;
    const el = ensureOverlay();
    el.style.display = shouldMask ? 'flex' : 'none';
  }

  function checkViewportDelta() {
    // Only evaluate on desktop-sized windows; ignore mobile/touch browsers and small panes
    if (global.innerWidth < 768 || global.outerWidth === 0 || global.outerHeight === 0) {
      setMasked(false);
      return;
    }
    const widthGap = global.outerWidth - global.innerWidth;
    const heightGap = global.outerHeight - global.innerHeight;
    // Docked DevTools typically claims > 180px of browser chrome width or > 200px height
    const likelyOpen = widthGap > 210 || heightGap > 240;
    setMasked(likelyOpen);
  }

  document.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('dragstart', (e) => {
    if (e.target && (e.target.tagName === 'IMG' || e.target.closest('img'))) {
      e.preventDefault();
    }
  });

  document.addEventListener('keydown', (e) => {
    const key = String(e.key || '').toLowerCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;
    if (
      e.key === 'F12' ||
      e.keyCode === 123 ||
      (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c', 'k'].includes(key)) ||
      (ctrlOrMeta && e.altKey && ['i', 'j', 'c', 'u'].includes(key)) ||
      (ctrlOrMeta && ['u', 's'].includes(key))
    ) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, true);

  // Soft resize/interval check for docked developer panels (does not affect normal browsing)
  global.addEventListener('resize', checkViewportDelta, { passive: true });
  setInterval(checkViewportDelta, 900);
})(window);
