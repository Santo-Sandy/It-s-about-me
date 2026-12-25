/**
 * Interactive 5-Stage Offline-Sync Visual Storyboard + Editorial SVG plate motifs.
 */
(function (global) {
  const Folio = (global.Folio = global.Folio || {});

  Folio.renderMotif = function renderMotif(type) {
    if (type === 'rings') {
      return `<svg class="plate-motif" viewBox="0 0 400 300" fill="none" aria-hidden="true">
        <circle cx="310" cy="150" r="130" stroke="currentColor" stroke-width="0.9" opacity="0.22"/>
        <circle cx="310" cy="150" r="95" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4 5" opacity="0.32"/>
        <circle cx="310" cy="150" r="58" stroke="var(--accent)" stroke-width="1.4" opacity="0.5"/>
        <circle cx="310" cy="150" r="12" fill="var(--accent)" opacity="0.65"/>
        <circle cx="252" cy="150" r="5" fill="var(--accent-2)"/>
        <circle cx="356" cy="96" r="5" fill="currentColor" opacity="0.55"/>
      </svg>`;
    }
    if (type === 'lattice') {
      return `<svg class="plate-motif" viewBox="0 0 400 300" fill="none" aria-hidden="true">
        <path d="M220 40 L340 90 L340 210 L220 260 L150 150 Z" stroke="var(--accent-2)" stroke-width="1.1" opacity="0.38"/>
        <path d="M220 40 L220 260 M150 150 L340 90 M150 150 L340 210" stroke="currentColor" stroke-width="0.8" opacity="0.25"/>
        <circle cx="220" cy="40" r="5" fill="var(--accent-2)"/>
        <circle cx="340" cy="90" r="5" fill="var(--accent)"/>
        <circle cx="340" cy="210" r="5" fill="var(--accent-2)"/>
        <circle cx="220" cy="260" r="5" fill="currentColor" opacity="0.5"/>
        <circle cx="150" cy="150" r="8" fill="var(--accent)" opacity="0.72"/>
      </svg>`;
    }
    if (type === 'grid') {
      return `<svg class="plate-motif" viewBox="0 0 400 300" fill="none" aria-hidden="true">
        <rect x="200" y="34" width="76" height="62" rx="8" stroke="currentColor" stroke-width="0.9" opacity="0.28"/>
        <rect x="288" y="34" width="76" height="106" rx="8" fill="var(--accent)" opacity="0.14" stroke="var(--accent)" stroke-width="1"/>
        <rect x="200" y="108" width="76" height="110" rx="8" fill="var(--accent-2)" opacity="0.12" stroke="var(--accent-2)" stroke-width="1"/>
        <rect x="288" y="152" width="76" height="66" rx="8" stroke="currentColor" stroke-width="0.9" opacity="0.28"/>
        <line x1="200" y1="240" x2="364" y2="240" stroke="currentColor" stroke-width="0.9" opacity="0.24"/>
      </svg>`;
    }
    return `<svg class="plate-motif" viewBox="0 0 400 300" fill="none" aria-hidden="true">
      <path d="M120 220 C190 120, 260 230, 380 90" stroke="var(--accent)" stroke-width="1.3" opacity="0.45"/>
      <path d="M120 245 C200 165, 270 250, 380 135" stroke="var(--accent-2)" stroke-width="1" opacity="0.38"/>
      <path d="M120 195 C195 85, 255 200, 380 50" stroke="currentColor" stroke-width="0.8" stroke-dasharray="4 4" opacity="0.28"/>
      <circle cx="235" cy="170" r="6" fill="var(--accent)"/>
      <circle cx="322" cy="148" r="5" fill="var(--accent-2)"/>
    </svg>`;
  };

  Folio.initStoryboard = function initStoryboard() {
    const stages = Folio.data?.storyboard || [];
    const labelEl = document.getElementById('sbLabel');
    const dotsEl = document.getElementById('sbDots');
    const leftName = document.getElementById('sbLeftName');
    const leftState = document.getElementById('sbLeftState');
    const leftBox = document.getElementById('sbLeftBox');
    const bridgeEl = document.getElementById('sbBridge');
    const rightName = document.getElementById('sbRightName');
    const rightState = document.getElementById('sbRightState');
    const rightBox = document.getElementById('sbRightBox');
    const titleEl = document.getElementById('sbTitle');
    const descEl = document.getElementById('sbDesc');
    const prevBtn = document.getElementById('sbPrev');
    const nextBtn = document.getElementById('sbNext');
    const playBtn = document.getElementById('sbPlay');

    if (!stages.length || !titleEl) return;

    let idx = 0;
    let timer = null;

    function render() {
      const s = stages[idx];
      if (labelEl) labelEl.textContent = s.label;
      if (dotsEl) {
        dotsEl.innerHTML = stages
          .map((_, i) => `<span class="sb-dot${i === idx ? ' active' : ''}" aria-hidden="true"></span>`)
          .join('');
      }
      if (leftName) leftName.textContent = s.leftName;
      if (leftState) leftState.textContent = s.leftState;
      if (leftBox) leftBox.className = `sb-node ${s.leftCls || ''}`.trim();
      if (bridgeEl) bridgeEl.textContent = s.bridge;
      if (rightName) rightName.textContent = s.rightName;
      if (rightState) rightState.textContent = s.rightState;
      if (rightBox) rightBox.className = `sb-node ${s.rightCls || ''}`.trim();
      titleEl.textContent = s.title;
      if (descEl) descEl.textContent = s.desc;
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      if (playBtn) {
        playBtn.classList.remove('playing');
        playBtn.textContent = 'Auto-Play';
      }
    }

    prevBtn?.addEventListener('click', () => {
      stopAuto();
      idx = (idx - 1 + stages.length) % stages.length;
      render();
    });

    nextBtn?.addEventListener('click', () => {
      stopAuto();
      idx = (idx + 1) % stages.length;
      render();
    });

    playBtn?.addEventListener('click', () => {
      if (timer) {
        stopAuto();
      } else {
        playBtn.classList.add('playing');
        playBtn.textContent = 'Pause';
        timer = setInterval(() => {
          idx = (idx + 1) % stages.length;
          render();
        }, 2400);
      }
    });

    render();
  };
})(window);
