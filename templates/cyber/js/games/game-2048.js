/**
 * 2048 Cyber Grid — Matrix tile-merging puzzle on HTML5 Canvas with keyboard,
 * touch swipe, and on-screen D-pad support + persisted Best Score.
 */
(function (global) {
  const { games, sfx } = global.Portfolio;
  const { CanvasUtils, ScoreStore, setControls } = games;

  const TILE_COLORS = {
    0: { bg: '#211d19', fg: 'transparent' },
    2: { bg: '#2d2620', fg: '#f3ede2' },
    4: { bg: '#3e3226', fg: '#f5dfb8' },
    8: { bg: '#5a3f28', fg: '#fdf8f0' },
    16: { bg: '#734625', fg: '#fdf8f0' },
    32: { bg: '#8b4528', fg: '#fdf8f0' },
    64: { bg: '#9e3828', fg: '#ffffff' },
    128: { bg: '#8b2635', fg: '#ffffff' },
    256: { bg: '#b06d2e', fg: '#ffffff' },
    512: { bg: '#c87d55', fg: '#16120e' },
    1024: { bg: '#d4a359', fg: '#16120e' },
    2048: { bg: '#e8c584', fg: '#16120e' },
  };

  function create2048(ctx, canvas, controls) {
    canvas.width = 560;
    canvas.height = 380;

    const size = 4;
    const cellSize = 76;
    const gap = 10;
    const boardDim = size * cellSize + (size - 1) * gap;
    const boardX = (canvas.width - boardDim) / 2;
    const boardY = (canvas.height - boardDim) / 2;

    let grid = [];
    let score = 0;
    let best = ScoreStore.get('2048', 0);
    let won2048 = false;
    let gameOver = false;
    let touchStart = null;

    function spawnTile() {
      const empty = [];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (grid[r][c] === 0) empty.push({ r, c });
        }
      }
      if (!empty.length) return;
      const pick = empty[Math.floor(Math.random() * empty.length)];
      grid[pick.r][pick.c] = Math.random() < 0.9 ? 2 : 4;
    }

    function slideRowLeft(row) {
      const filtered = row.filter((v) => v !== 0);
      const merged = [];
      let gained = 0;
      for (let i = 0; i < filtered.length; i++) {
        if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
          const val = filtered[i] * 2;
          merged.push(val);
          gained += val;
          if (val === 2048) won2048 = true;
          i += 1;
        } else {
          merged.push(filtered[i]);
        }
      }
      while (merged.length < size) merged.push(0);
      return { row: merged, gained };
    }

    function rotateGrid(mat) {
      const next = Array.from({ length: size }, () => Array(size).fill(0));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          next[c][size - 1 - r] = mat[r][c];
        }
      }
      return next;
    }

    function hasMoves() {
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (grid[r][c] === 0) return true;
          if (r + 1 < size && grid[r][c] === grid[r + 1][c]) return true;
          if (c + 1 < size && grid[r][c] === grid[r][c + 1]) return true;
        }
      }
      return false;
    }

    function move(direction) {
      if (gameOver) return;
      const rotations = { left: 0, down: 1, right: 2, up: 3 }[direction];
      if (rotations === undefined) return;

      let work = grid.map((r) => [...r]);
      for (let i = 0; i < rotations; i++) work = rotateGrid(work);

      let moved = false;
      let gainedTotal = 0;
      for (let r = 0; r < size; r++) {
        const before = work[r];
        const { row: after, gained } = slideRowLeft(before);
        if (after.some((v, idx) => v !== before[idx])) moved = true;
        work[r] = after;
        gainedTotal += gained;
      }

      for (let i = 0; i < (4 - rotations) % 4; i++) work = rotateGrid(work);

      if (!moved) return;

      grid = work;
      score += gainedTotal;
      if (gainedTotal > 0) sfx.playClick();
      best = ScoreStore.updateMax('2048', score, 'score-2048');
      spawnTile();

      if (!hasMoves()) {
        gameOver = true;
        sfx.playError();
      } else if (won2048) {
        sfx.playVictory();
      }

      render();
      syncControls();
    }

    function render() {
      ctx.fillStyle = '#110f0d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      CanvasUtils.drawRoundRect(ctx, boardX - 10, boardY - 10, boardDim + 20, boardDim + 20, 14);
      ctx.fillStyle = '#191613';
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 163, 89, 0.30)';
      ctx.lineWidth = 2;
      ctx.stroke();

      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const val = grid[r][c];
          const x = boardX + c * (cellSize + gap);
          const y = boardY + r * (cellSize + gap);
          const palette = TILE_COLORS[val] || { bg: '#e8c584', fg: '#16120e' };

          CanvasUtils.drawRoundRect(ctx, x, y, cellSize, cellSize, 10);
          ctx.fillStyle = palette.bg;
          ctx.fill();

          if (val >= 128) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          if (val > 0) {
            ctx.fillStyle = palette.fg;
            const fontSize = val >= 1024 ? 22 : val >= 128 ? 25 : 28;
            ctx.font = `700 ${fontSize}px "Space Grotesk", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(val), x + cellSize / 2, y + cellSize / 2 + 1);
          }
        }
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }

    function syncControls() {
      if (gameOver) {
        setControls(controls, {
          message: `No moves left! Final Score: ${score}  |  Best: ${best}`,
          state: 'lose',
          buttons: [{ label: 'Play Again', onClick: restart }],
        });
        return;
      }

      setControls(controls, {
        message: won2048
          ? `2048 Reached! Score: ${score}  |  Best: ${best} (Keep going!)`
          : `Score: ${score}  |  Best: ${best}  (Arrows / WASD / Swipe)`,
        state: won2048 ? 'win' : 'info',
        buttons: [{ label: 'New Game', secondary: true, onClick: restart }],
        dpad: move,
      });
    }

    function keyHandler(e) {
      const map = {
        ArrowUp: 'up',
        w: 'up',
        W: 'up',
        ArrowDown: 'down',
        s: 'down',
        S: 'down',
        ArrowLeft: 'left',
        a: 'left',
        A: 'left',
        ArrowRight: 'right',
        d: 'right',
        D: 'right',
      };
      if (map[e.key]) {
        e.preventDefault();
        move(map[e.key]);
      }
    }

    function onTouchStart(e) {
      const t = e.touches[0];
      touchStart = { x: t.clientX, y: t.clientY };
    }

    function onTouchEnd(e) {
      if (!touchStart) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStart.x;
      const dy = t.clientY - touchStart.y;
      touchStart = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        move(dx > 0 ? 'right' : 'left');
      } else {
        move(dy > 0 ? 'down' : 'up');
      }
    }

    function restart() {
      grid = Array.from({ length: size }, () => Array(size).fill(0));
      score = 0;
      won2048 = false;
      gameOver = false;
      spawnTile();
      spawnTile();
      render();
      syncControls();
    }

    global.addEventListener('keydown', keyHandler);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });
    restart();

    return {
      stop() {
        global.removeEventListener('keydown', keyHandler);
        canvas.removeEventListener('touchstart', onTouchStart);
        canvas.removeEventListener('touchend', onTouchEnd);
      },
    };
  }

  games.register('2048', '2048 Cyber Grid', create2048);
})(window);
