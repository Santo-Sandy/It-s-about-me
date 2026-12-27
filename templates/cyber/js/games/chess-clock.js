/**
 * Blitz Chess Clock — Precision dual timer with Bullet, Blitz & Rapid presets,
 * increment bonuses, click/Space turn switching, pause, and flag detection.
 */
(function (global) {
  const { games, sfx } = global.Portfolio;
  const { CanvasUtils, setControls } = games;

  const PRESETS = [
    { label: '1+0 Bullet', minutes: 1, inc: 0 },
    { label: '3+2 Blitz', minutes: 3, inc: 2 },
    { label: '5+0 Blitz', minutes: 5, inc: 0 },
    { label: '10+0 Rapid', minutes: 10, inc: 0 },
  ];

  function formatTime(ms) {
    const clamped = Math.max(0, ms);
    const totalSec = Math.floor(clamped / 1000);
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    if (clamped < 10000) {
      const tenths = Math.floor((clamped % 1000) / 100);
      return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function createChessClock(ctx, canvas, controls) {
    canvas.width = 560;
    canvas.height = 380;

    let presetIdx = 1; // Default 3+2 Blitz
    let times = [180000, 180000];
    let moves = [0, 0];
    let activePlayer = null; // 0 = White (Left), 1 = Black (Right), null = Ready
    let paused = false;
    let flaggedPlayer = null;
    let lastTick = null;
    let rafId = null;

    function currentPreset() {
      return PRESETS[presetIdx];
    }

    function render() {
      ctx.fillStyle = '#110f0d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const pad = 18;
      const gap = 16;
      const boxW = (canvas.width - pad * 2 - gap) / 2;
      const boxH = canvas.height - pad * 2;

      [0, 1].forEach((idx) => {
        const x = pad + idx * (boxW + gap);
        const y = pad;
        const isActive = activePlayer === idx && !paused && flaggedPlayer === null;
        const isFlagged = flaggedPlayer === idx;
        const isLow = times[idx] > 0 && times[idx] < 10000;
        const accent = idx === 0 ? '#d4a359' : '#c87d55';

        CanvasUtils.drawRoundRect(ctx, x, y, boxW, boxH, 18);
        ctx.fillStyle = isFlagged
          ? 'rgba(217, 107, 107, 0.22)'
          : isActive
            ? idx === 0
              ? 'rgba(212, 163, 89, 0.14)'
              : 'rgba(200, 125, 85, 0.16)'
            : '#1b1714';
        ctx.fill();

        ctx.strokeStyle = isFlagged
          ? '#d96b6b'
          : isLow && isActive
            ? '#e2a856'
            : isActive
              ? accent
              : 'rgba(245, 240, 232, 0.12)';
        ctx.lineWidth = isActive || isFlagged ? 3.5 : 1.5;
        ctx.stroke();

        // Player label
        ctx.fillStyle = isFlagged ? '#d96b6b' : accent;
        ctx.font = '700 15px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(idx === 0 ? 'PLAYER 1 (WHITE)' : 'PLAYER 2 (BLACK)', x + boxW / 2, y + 52);

        // Big digital clock
        ctx.fillStyle = isFlagged ? '#d96b6b' : isLow ? '#e2a856' : '#f5f2ec';
        ctx.font = '700 48px "JetBrains Mono", monospace';
        ctx.fillText(formatTime(times[idx]), x + boxW / 2, y + boxH / 2 + 8);

        // Status & Moves
        ctx.fillStyle = '#94a3b8';
        ctx.font = '600 13px "JetBrains Mono", monospace';
        const hint = isFlagged
          ? 'TIME EXPIRED'
          : isActive
            ? 'RUNNING — TAP / SPACE'
            : activePlayer === null
              ? 'TAP TO START'
              : paused
                ? 'PAUSED'
                : 'WAITING';
        ctx.fillText(`Moves: ${moves[idx]}  |  ${hint}`, x + boxW / 2, y + boxH - 40);
      });

      ctx.textAlign = 'left';
    }

    function syncControls() {
      const preset = currentPreset();
      let message = `Preset: ${preset.label} — Tap a clock or press Space to start`;
      let state = 'info';

      if (flaggedPlayer !== null) {
        message = `${flaggedPlayer === 0 ? 'Player 2 (Black)' : 'Player 1 (White)'} wins on time!`;
        state = 'win';
      } else if (paused) {
        message = `Paused (${preset.label}) — Click Resume or tap active side`;
      } else if (activePlayer !== null) {
        message = `${activePlayer === 0 ? 'Player 1' : 'Player 2'} clock running (+${preset.inc}s increment)`;
      }

      const presetButtons = PRESETS.map((p, idx) => ({
        label: p.label,
        secondary: true,
        active: idx === presetIdx,
        onClick: () => selectPreset(idx),
      }));

      const actionButtons = [
        ...presetButtons,
        ...(activePlayer !== null && flaggedPlayer === null
          ? [{ label: paused ? 'Resume' : 'Pause', onClick: togglePause }]
          : []),
        { label: 'Reset', secondary: true, onClick: reset },
      ];

      setControls(controls, { message, state, buttons: actionButtons });
    }

    function tick(now) {
      if (activePlayer !== null && !paused && flaggedPlayer === null) {
        if (lastTick !== null) {
          const delta = now - lastTick;
          times[activePlayer] -= delta;
          if (times[activePlayer] <= 0) {
            times[activePlayer] = 0;
            flaggedPlayer = activePlayer;
            sfx.playVictory();
            syncControls();
          }
        }
        lastTick = now;
        render();
      } else {
        lastTick = null;
      }
      rafId = requestAnimationFrame(tick);
    }

    function switchTurn(clickedSide = null) {
      if (flaggedPlayer !== null) return;

      if (activePlayer === null) {
        // Clicking White starts Black's clock (just like pressing physical chess clock) or starts clicked side
        activePlayer = clickedSide === 0 ? 1 : 0;
        paused = false;
        lastTick = performance.now();
        sfx.playClick();
        syncControls();
        render();
        return;
      }

      if (paused) {
        paused = false;
        lastTick = performance.now();
        sfx.playClick();
        syncControls();
        render();
        return;
      }

      // Only switch if clicking active player's side (or Spacebar with clickedSide === null)
      if (clickedSide !== null && clickedSide !== activePlayer) return;

      times[activePlayer] += currentPreset().inc * 1000;
      moves[activePlayer] += 1;
      activePlayer = activePlayer === 0 ? 1 : 0;
      lastTick = performance.now();
      sfx.playClick();
      syncControls();
      render();
    }

    function togglePause() {
      if (activePlayer === null || flaggedPlayer !== null) return;
      paused = !paused;
      lastTick = paused ? null : performance.now();
      syncControls();
      render();
    }

    function selectPreset(idx) {
      presetIdx = idx;
      reset();
    }

    function reset() {
      const ms = currentPreset().minutes * 60 * 1000;
      times = [ms, ms];
      moves = [0, 0];
      activePlayer = null;
      paused = false;
      flaggedPlayer = null;
      lastTick = null;
      render();
      syncControls();
    }

    function handleCanvasClick(e) {
      const pt = CanvasUtils.getCanvasPoint(canvas, e.clientX, e.clientY);
      const clickedSide = pt.x < canvas.width / 2 ? 0 : 1;
      switchTurn(clickedSide);
    }

    function keyHandler(e) {
      if (e.key === ' ') {
        e.preventDefault();
        switchTurn(null);
      } else if (e.key === 'p' || e.key === 'P') {
        togglePause();
      }
    }

    canvas.addEventListener('click', handleCanvasClick);
    global.addEventListener('keydown', keyHandler);
    reset();
    rafId = requestAnimationFrame(tick);

    return {
      stop() {
        cancelAnimationFrame(rafId);
        canvas.removeEventListener('click', handleCanvasClick);
        global.removeEventListener('keydown', keyHandler);
      },
    };
  }

  games.register('chessclock', 'Blitz Chess Clock', createChessClock);
})(window);
