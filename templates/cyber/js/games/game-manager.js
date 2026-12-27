/**
 * Reusable Mini-Games Manager: registry, modal lifecycle, accurate canvas coordinate
 * mapping, localStorage score persistence, shared UI controls builder, and card previews.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});

  const registry = {};
  let activeGame = null;
  let modalInitialized = false;

  const CanvasUtils = {
    getCanvasPoint(canvas, clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
      };
    },

    drawRoundRect(ctx, x, y, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    },
  };

  const ScoreStore = {
    get(key, fallback = 0) {
      const raw = localStorage.getItem(`game_best_${key}`);
      if (raw === null) return fallback;
      const num = Number(raw);
      return Number.isFinite(num) ? num : fallback;
    },

    updateMax(key, score, badgeId, prefix = 'Best: ') {
      const current = this.get(key, 0);
      const best = Math.max(current, score);
      localStorage.setItem(`game_best_${key}`, String(best));
      this.renderBadge(badgeId, `${prefix}${best}`);
      return best;
    },

    updateMin(key, score, badgeId, suffix = 's') {
      const current = this.get(key, 0);
      const best = current === 0 ? score : Math.min(current, score);
      localStorage.setItem(`game_best_${key}`, String(best));
      this.renderBadge(badgeId, `Best: ${best}${suffix}`);
      return best;
    },

    renderBadge(badgeId, text) {
      const el = document.getElementById(badgeId);
      if (el) el.textContent = text;
    },

    hydrateAll() {
      this.renderBadge('score-snake', `Best: ${this.get('snake', 0)}`);
      this.renderBadge('score-memory', `Best: ${this.get('memory', 0)}s`);
      this.renderBadge('score-2048', `Best: ${this.get('2048', 0)}`);
    },
  };

  function ensureModal(title) {
    let modal = document.querySelector('.game-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'game-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="game-container">
          <div class="game-header">
            <h2 class="game-title"></h2>
            <button class="game-close" id="gameClose" aria-label="Close game">&times;</button>
          </div>
          <div class="game-stage">
            <canvas class="game-canvas" id="gameCanvas" width="560" height="380"></canvas>
          </div>
          <div class="game-controls" id="gameControls"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (!modalInitialized) {
      modalInitialized = true;
      modal.querySelector('#gameClose')?.addEventListener('click', closeGame);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeGame();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
          closeGame();
        }
      });
    }

    modal.querySelector('.game-title').textContent = title;
    modal.querySelector('#gameControls').innerHTML = '';
    return {
      modal,
      canvas: modal.querySelector('#gameCanvas'),
      controls: modal.querySelector('#gameControls'),
    };
  }

  function closeGame() {
    document.querySelector('.game-modal')?.classList.remove('show');
    activeGame?.stop?.();
    activeGame = null;
  }

  /**
   * Renders status text, action/toggle buttons, and an optional D-pad into the modal footer.
   */
  function setControls(controls, options) {
    const opts = typeof options === 'string' ? { message: options } : options || {};
    const { message = '', state = 'info', buttons = [], dpad = null } = opts;

    controls.innerHTML = '';

    const status = document.createElement('div');
    status.className = `game-status${state === 'win' ? ' win' : state === 'lose' ? ' lose' : ''}`;
    status.textContent = message;
    controls.appendChild(status);

    if (buttons.length) {
      const row = document.createElement('div');
      row.className = 'game-btn-row';
      buttons.forEach((btnCfg) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `game-action-btn${btnCfg.secondary ? ' secondary' : ''}${btnCfg.active ? ' active' : ''}`;
        btn.textContent = btnCfg.label;
        btn.addEventListener('click', () => {
          Portfolio.sfx.playClick();
          btnCfg.onClick?.();
        });
        row.appendChild(btn);
      });
      controls.appendChild(row);
    }

    if (dpad) {
      const pad = document.createElement('div');
      pad.className = 'game-dpad';
      const layout = [
        null,
        { dir: 'up', icon: '▲' },
        null,
        { dir: 'left', icon: '◀' },
        { dir: 'down', icon: '▼' },
        { dir: 'right', icon: '▶' },
      ];
      layout.forEach((item) => {
        if (!item) {
          const blank = document.createElement('span');
          blank.className = 'dpad-blank';
          pad.appendChild(blank);
          return;
        }
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', item.dir);
        btn.textContent = item.icon;
        btn.addEventListener('click', () => dpad(item.dir));
        pad.appendChild(btn);
      });
      controls.appendChild(pad);
    }
  }

  function getPreviewPalette() {
    const light = document.documentElement.classList.contains('light');
    return light
      ? { cyan: '#0369a1', violet: '#6d28d9', emerald: '#047857', rose: '#be123c', tileHue: 200 }
      : { cyan: '#22d3ee', violet: '#a78bfa', emerald: '#10e5a0', rose: '#fb7185', tileHue: 190 };
  }

  function drawPreview(canvasId, drawFn) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let time = 0;
    let visible = true;
    let running = false;

    function loop() {
      if (!visible) {
        running = false;
        return;
      }
      running = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawFn(ctx, time, getPreviewPalette());
      time += 0.045;
      requestAnimationFrame(loop);
    }

    if ('IntersectionObserver' in global) {
      new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible && !running) loop();
        },
        { threshold: 0 }
      ).observe(canvas);
    } else {
      loop();
    }
  }

  function initPreviews() {
    drawPreview('ttt-preview', (ctx, _t, pal) => {
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      for (let i = 1; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(20 + i * 26, 20);
        ctx.lineTo(20 + i * 26, 100);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(20, 20 + i * 26);
        ctx.lineTo(100, 20 + i * 26);
        ctx.stroke();
      }
      ctx.strokeStyle = pal.violet;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(30, 30);
      ctx.lineTo(42, 42);
      ctx.moveTo(42, 30);
      ctx.lineTo(30, 42);
      ctx.stroke();
      ctx.strokeStyle = pal.emerald;
      ctx.beginPath();
      ctx.arc(82, 82, 10, 0, Math.PI * 2);
      ctx.stroke();
    });

    drawPreview('snake-preview', (ctx, t, pal) => {
      ctx.fillStyle = pal.cyan;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(30 + i * 12 + Math.sin(t + i) * 3, 60 + Math.cos(t + i) * 3, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = pal.rose;
      ctx.beginPath();
      ctx.arc(95 + Math.sin(t * 6) * 3, 45, 8, 0, Math.PI * 2);
      ctx.fill();
    });

    drawPreview('memory-preview', (ctx, t, pal) => {
      ctx.fillStyle = pal.violet;
      for (let i = 0; i < 12; i++) {
        ctx.globalAlpha = Math.sin(t * 3 + i * 0.5) > 0 ? 1 : 0.28;
        ctx.fillRect(15 + (i % 4) * 25, 20 + Math.floor(i / 4) * 25, 20, 20);
        ctx.globalAlpha = 1;
      }
    });

    drawPreview('2048-preview', (ctx, _t, pal) => {
      const tiles = [2, 4, 8, 16, 32, 64];
      tiles.forEach((_, i) => {
        ctx.fillStyle = `hsl(${pal.tileHue + i * 14}, 78%, ${52 - i * 4}%)`;
        ctx.fillRect(15 + i * 16, 50, 14, 14);
      });
    });

    drawPreview('clock-preview', (ctx, t, pal) => {
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(60, 60, 38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.save();
      ctx.translate(60, 60);
      ctx.rotate(t);
      ctx.strokeStyle = pal.emerald;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(22, 0);
      ctx.stroke();
      ctx.restore();
    });
  }

  function launchGame(gameId) {
    const entry = registry[gameId];
    if (!entry) return;
    Portfolio.sfx.playClick();
    activeGame?.stop?.();
    const { modal, canvas, controls } = ensureModal(entry.title);
    modal.classList.add('show');
    activeGame = entry.create(canvas.getContext('2d'), canvas, controls);
  }

  Portfolio.games = {
    CanvasUtils,
    ScoreStore,
    setControls,
    register(id, title, create) {
      registry[id] = { id, title, create };
    },
    launch: launchGame,
    close: closeGame,
    init() {
      ScoreStore.hydrateAll();
      initPreviews();

      document.querySelectorAll('.game-card').forEach((card) => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('.game-play-btn')) return;
          launchGame(card.dataset.game);
        });
      });

      document.querySelectorAll('.game-play-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const card = btn.closest('.game-card');
          if (card) launchGame(card.dataset.game);
        });
      });
    },
  };
})(window);
