/**
 * Snake Neon — HTML5 Canvas game with direction queue, collision-free food spawn,
 * pause toggle, persisted high score, swipe & on-screen D-pad controls.
 */
(function (global) {
  const { games, sfx } = global.Portfolio;
  const { CanvasUtils, ScoreStore, setControls } = games;

  function createSnake(ctx, canvas, controls) {
    canvas.width = 560;
    canvas.height = 380;

    const grid = 20;
    const cols = canvas.width / grid;
    const rows = canvas.height / grid;

    let snake = [];
    let dir = { dx: 1, dy: 0 };
    let dirQueue = [];
    let food = { x: 15, y: 9 };
    let score = 0;
    let best = ScoreStore.get('snake', 0);
    let paused = false;
    let gameOver = false;
    let timer = null;
    let touchStart = null;

    function spawnFood() {
      const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
      const open = [];
      for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
          if (!occupied.has(`${x},${y}`)) open.push({ x, y });
        }
      }
      if (!open.length) return;
      food = open[Math.floor(Math.random() * open.length)];
    }

    function queueDirection(nextDx, nextDy) {
      if (paused || gameOver) return;
      const last = dirQueue.length ? dirQueue[dirQueue.length - 1] : dir;
      if (last.dx + nextDx === 0 && last.dy + nextDy === 0) return;
      if (last.dx === nextDx && last.dy === nextDy) return;
      if (dirQueue.length < 2) {
        dirQueue.push({ dx: nextDx, dy: nextDy });
      }
    }

    function handleDirectionInput(name) {
      if (name === 'up') queueDirection(0, -1);
      if (name === 'down') queueDirection(0, 1);
      if (name === 'left') queueDirection(-1, 0);
      if (name === 'right') queueDirection(1, 0);
    }

    function syncControls(state = 'info') {
      if (gameOver) {
        setControls(controls, {
          message: `Game Over! Score: ${score}  |  Best: ${best}`,
          state: 'lose',
          buttons: [{ label: 'Play Again', onClick: restart }],
        });
        return;
      }

      setControls(controls, {
        message: paused ? `PAUSED — Score: ${score}  |  Best: ${best}` : `Score: ${score}  |  Best: ${best}  (Arrows / WASD)`,
        state,
        buttons: [
          { label: paused ? 'Resume' : 'Pause', secondary: true, onClick: togglePause },
          { label: 'Restart', secondary: true, onClick: restart },
        ],
        dpad: handleDirectionInput,
      });
    }

    function togglePause() {
      if (gameOver) return;
      paused = !paused;
      syncControls();
      render();
    }

    function step() {
      if (paused || gameOver) return;
      if (dirQueue.length) {
        dir = dirQueue.shift();
      }

      const head = { x: snake[0].x + dir.dx, y: snake[0].y + dir.dy };
      const hitWall = head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows;
      const hitSelf = snake.some((seg) => seg.x === head.x && seg.y === head.y);

      if (hitWall || hitSelf) {
        gameOver = true;
        clearInterval(timer);
        timer = null;
        sfx.playError();
        best = ScoreStore.updateMax('snake', score, 'score-snake');
        syncControls('lose');
        render();
        return;
      }

      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score += 10;
        sfx.playClick();
        best = ScoreStore.updateMax('snake', score, 'score-snake');
        spawnFood();
        syncControls();
      } else {
        snake.pop();
      }

      render();
    }

    function render() {
      ctx.fillStyle = '#060814';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle cyber grid
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= canvas.width; x += grid) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += grid) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Food
      ctx.fillStyle = '#ff0055';
      ctx.shadowColor = '#ff0055';
      ctx.shadowBlur = 12;
      CanvasUtils.drawRoundRect(ctx, food.x * grid + 3, food.y * grid + 3, grid - 6, grid - 6, 5);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Snake
      snake.forEach((seg, idx) => {
        ctx.fillStyle = idx === 0 ? '#00ff9d' : '#00f0ff';
        ctx.globalAlpha = idx === 0 ? 1 : Math.max(0.45, 1 - idx * 0.02);
        CanvasUtils.drawRoundRect(ctx, seg.x * grid + 2, seg.y * grid + 2, grid - 4, grid - 4, 4);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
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
        handleDirectionInput(map[e.key]);
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePause();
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
        handleDirectionInput(dx > 0 ? 'right' : 'left');
      } else {
        handleDirectionInput(dy > 0 ? 'down' : 'up');
      }
    }

    function restart() {
      clearInterval(timer);
      snake = [
        { x: 10, y: 9 },
        { x: 9, y: 9 },
        { x: 8, y: 9 },
      ];
      dir = { dx: 1, dy: 0 };
      dirQueue = [];
      score = 0;
      paused = false;
      gameOver = false;
      spawnFood();
      render();
      syncControls();
      timer = setInterval(step, 105);
    }

    global.addEventListener('keydown', keyHandler);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });
    restart();

    return {
      stop() {
        clearInterval(timer);
        global.removeEventListener('keydown', keyHandler);
        canvas.removeEventListener('touchstart', onTouchStart);
        canvas.removeEventListener('touchend', onTouchEnd);
      },
    };
  }

  games.register('snake', 'Neon Snake', createSnake);
})(window);
