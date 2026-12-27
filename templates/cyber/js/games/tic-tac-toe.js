/**
 * Tic-Tac-Toe with depth-weighted unbeatable Minimax Solver & winning line highlight.
 */
(function (global) {
  const { games, sfx } = global.Portfolio;
  const { CanvasUtils, ScoreStore, setControls } = games;

  const LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  function createTicTacToe(ctx, canvas, controls) {
    canvas.width = 560;
    canvas.height = 380;

    const size = 100;
    const boardLeft = 130;
    const boardTop = 48;

    let board = Array(9).fill(null);
    let active = true;
    let winLine = null;
    let stats = { wins: 0, draws: 0, losses: 0 };

    function evaluate(state) {
      for (const line of LINES) {
        const [a, b, c] = line;
        if (state[a] && state[a] === state[b] && state[a] === state[c]) {
          return { winner: state[a], line };
        }
      }
      if (!state.includes(null)) return { winner: 'Tie', line: null };
      return null;
    }

    function minimax(state, depth, isMax) {
      const res = evaluate(state);
      if (res) {
        if (res.winner === 'O') return 10 - depth;
        if (res.winner === 'X') return depth - 10;
        return 0;
      }

      let best = isMax ? -Infinity : Infinity;
      for (let i = 0; i < 9; i++) {
        if (!state[i]) {
          state[i] = isMax ? 'O' : 'X';
          const score = minimax(state, depth + 1, !isMax);
          state[i] = null;
          best = isMax ? Math.max(best, score) : Math.min(best, score);
        }
      }
      return best;
    }

    function aiMove() {
      let best = -Infinity;
      let move = -1;
      for (let i = 0; i < 9; i++) {
        if (!board[i]) {
          board[i] = 'O';
          const score = minimax(board, 0, false);
          board[i] = null;
          if (score > best) {
            best = score;
            move = i;
          }
        }
      }
      if (move !== -1) board[move] = 'O';
    }

    function render() {
      ctx.fillStyle = '#110f0d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#d96b6b';
      ctx.font = '700 16px "JetBrains Mono", monospace';
      ctx.fillText('YOU: X', 28, 32);

      ctx.fillStyle = '#a39b90';
      ctx.textAlign = 'center';
      ctx.fillText(`W:${stats.wins}  D:${stats.draws}  O:${stats.losses}`, canvas.width / 2, 32);

      ctx.fillStyle = '#d4a359';
      ctx.textAlign = 'right';
      ctx.fillText('CPU: O', canvas.width - 28, 32);
      ctx.textAlign = 'left';

      ctx.strokeStyle = 'rgba(212, 163, 89, 0.58)';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      for (let i = 1; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(boardLeft + i * size, boardTop);
        ctx.lineTo(boardLeft + i * size, boardTop + size * 3);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(boardLeft, boardTop + i * size);
        ctx.lineTo(boardLeft + size * 3, boardTop + i * size);
        ctx.stroke();
      }

      board.forEach((cell, idx) => {
        const cx = boardLeft + (idx % 3) * size + size / 2;
        const cy = boardTop + Math.floor(idx / 3) * size + size / 2;
        if (cell === 'X') {
          ctx.strokeStyle = '#d96b6b';
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(cx - 24, cy - 24);
          ctx.lineTo(cx + 24, cy + 24);
          ctx.moveTo(cx + 24, cy - 24);
          ctx.lineTo(cx - 24, cy + 24);
          ctx.stroke();
        } else if (cell === 'O') {
          ctx.strokeStyle = '#d4a359';
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.arc(cx, cy, 26, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      if (winLine) {
        const [start, , end] = winLine;
        const x1 = boardLeft + (start % 3) * size + size / 2;
        const y1 = boardTop + Math.floor(start / 3) * size + size / 2;
        const x2 = boardLeft + (end % 3) * size + size / 2;
        const y2 = boardTop + Math.floor(end / 3) * size + size / 2;
        ctx.strokeStyle = '#f5e1be';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }

    function resetBoard() {
      board = Array(9).fill(null);
      winLine = null;
      active = true;
      render();
      setControls(controls, {
        message: 'Your Turn (X) — Click any square',
        buttons: [{ label: 'Reset Board', secondary: true, onClick: resetBoard }],
      });
    }

    function checkEnd() {
      const res = evaluate(board);
      if (res) {
        active = false;
        winLine = res.line;
        if (res.winner === 'X') {
          stats.wins += 1;
          sfx.playVictory();
        } else if (res.winner === 'O') {
          stats.losses += 1;
          sfx.playError();
        } else {
          stats.draws += 1;
        }
        ScoreStore.renderBadge('score-tictactoe', `W:${stats.wins} D:${stats.draws}`);
        render();
        setControls(controls, {
          message:
            res.winner === 'Tie'
              ? 'Draw game! Minimax held the line.'
              : res.winner === 'X'
                ? 'You defeated the solver!'
                : 'Minimax solver won this round.',
          state: res.winner === 'X' ? 'win' : res.winner === 'O' ? 'lose' : 'info',
          buttons: [{ label: 'Play Again', onClick: resetBoard }],
        });
        return true;
      }
      render();
      return false;
    }

    function handlePointer(e) {
      if (!active) return;
      const pt = CanvasUtils.getCanvasPoint(canvas, e.clientX, e.clientY);
      const col = Math.floor((pt.x - boardLeft) / size);
      const row = Math.floor((pt.y - boardTop) / size);
      if (col < 0 || col >= 3 || row < 0 || row >= 3) return;

      const idx = row * 3 + col;
      if (board[idx]) return;

      sfx.playClick();
      board[idx] = 'X';
      if (checkEnd()) return;

      aiMove();
      checkEnd();
    }

    canvas.addEventListener('click', handlePointer);
    resetBoard();

    return {
      stop() {
        canvas.removeEventListener('click', handlePointer);
      },
    };
  }

  games.register('tictactoe', 'Tic-Tac-Toe — Minimax Solver', createTicTacToe);
})(window);
