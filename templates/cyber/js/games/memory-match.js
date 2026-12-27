/**
 * Memory Match Neon — 4x4 tech-symbol card matching game on HTML5 Canvas
 * with move tracking, live timer, and persisted best completion time.
 */
(function (global) {
  const { games, sfx } = global.Portfolio;
  const { CanvasUtils, ScoreStore, setControls } = games;

  const SYMBOLS = [
    { label: '</>', color: '#e2be7e' },
    { label: 'GO', color: '#d4a359' },
    { label: 'DB', color: '#e6d2b5' },
    { label: 'API', color: '#c87d55' },
    { label: 'JS', color: '#e2a856' },
    { label: 'TS', color: '#d9936a' },
    { label: 'UI', color: '#d96b6b' },
    { label: 'CLI', color: '#b88856' },
  ];

  function createMemoryMatch(ctx, canvas, controls) {
    canvas.width = 560;
    canvas.height = 380;

    const cols = 4;
    const rows = 4;
    const cardW = 104;
    const cardH = 74;
    const gap = 14;
    const gridW = cols * cardW + (cols - 1) * gap;
    const gridH = rows * cardH + (rows - 1) * gap;
    const offsetX = (canvas.width - gridW) / 2;
    const offsetY = (canvas.height - gridH) / 2;

    let cards = [];
    let flipped = [];
    let lockBoard = false;
    let moves = 0;
    let matches = 0;
    let startTime = null;
    let elapsed = 0;
    let timer = null;
    let mismatchTimer = null;

    function shuffle(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function updateHud(state = 'info', won = false) {
      const best = ScoreStore.get('memory', 0);
      const bestText = best > 0 ? `${best}s` : '--';
      if (won) {
        setControls(controls, {
          message: `Cleared in ${elapsed}s (${moves} moves)! Best: ${bestText}`,
          state: 'win',
          buttons: [{ label: 'Play Again', onClick: restart }],
        });
      } else {
        setControls(controls, {
          message: `Matches: ${matches}/8  |  Moves: ${moves}  |  Time: ${elapsed}s  |  Best: ${bestText}`,
          state,
          buttons: [{ label: 'Restart', secondary: true, onClick: restart }],
        });
      }
    }

    function render() {
      ctx.fillStyle = '#110f0d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      cards.forEach((card, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = offsetX + col * (cardW + gap);
        const y = offsetY + row * (cardH + gap);

        const isFaceUp = card.flipped || card.matched;
        CanvasUtils.drawRoundRect(ctx, x, y, cardW, cardH, 10);

        if (isFaceUp) {
          ctx.fillStyle = card.matched ? 'rgba(212, 163, 89, 0.16)' : 'rgba(29, 25, 22, 0.96)';
          ctx.fill();
          ctx.strokeStyle = card.matched ? '#e2be7e' : card.color;
          ctx.lineWidth = 2.5;
          ctx.stroke();

          ctx.fillStyle = card.matched ? '#e2be7e' : card.color;
          ctx.font = '700 22px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(card.label, x + cardW / 2, y + cardH / 2);
        } else {
          ctx.fillStyle = '#1d1916';
          ctx.fill();
          ctx.strokeStyle = 'rgba(212, 163, 89, 0.28)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = 'rgba(212, 163, 89, 0.42)';
          ctx.font = '700 18px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('{ }', x + cardW / 2, y + cardH / 2);
        }
      });

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }

    function handleClick(e) {
      if (lockBoard) return;
      const pt = CanvasUtils.getCanvasPoint(canvas, e.clientX, e.clientY);

      const clickedIdx = cards.findIndex((_, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = offsetX + col * (cardW + gap);
        const y = offsetY + row * (cardH + gap);
        return pt.x >= x && pt.x <= x + cardW && pt.y >= y && pt.y <= y + cardH;
      });

      if (clickedIdx === -1) return;
      const card = cards[clickedIdx];
      if (card.flipped || card.matched) return;

      if (!startTime) {
        startTime = Date.now();
        timer = setInterval(() => {
          elapsed = Math.floor((Date.now() - startTime) / 1000);
          updateHud();
        }, 1000);
      }

      sfx.playClick();
      card.flipped = true;
      flipped.push(card);
      render();

      if (flipped.length === 2) {
        moves += 1;
        const [first, second] = flipped;
        if (first.label === second.label) {
          first.matched = true;
          second.matched = true;
          flipped = [];
          matches += 1;
          sfx.playBlip(760, 'triangle', 0.14);
          render();

          if (matches === SYMBOLS.length) {
            clearInterval(timer);
            timer = null;
            elapsed = Math.max(1, Math.floor((Date.now() - startTime) / 1000));
            ScoreStore.updateMin('memory', elapsed, 'score-memory');
            sfx.playVictory();
            updateHud('win', true);
          } else {
            updateHud();
          }
        } else {
          lockBoard = true;
          updateHud();
          mismatchTimer = setTimeout(() => {
            first.flipped = false;
            second.flipped = false;
            flipped = [];
            lockBoard = false;
            render();
          }, 650);
        }
      }
    }

    function restart() {
      clearInterval(timer);
      clearTimeout(mismatchTimer);
      timer = null;
      mismatchTimer = null;
      startTime = null;
      elapsed = 0;
      moves = 0;
      matches = 0;
      flipped = [];
      lockBoard = false;
      const deck = shuffle([...SYMBOLS, ...SYMBOLS]).map((sym) => ({
        ...sym,
        flipped: false,
        matched: false,
      }));
      cards = deck;
      render();
      updateHud();
    }

    canvas.addEventListener('click', handleClick);
    restart();

    return {
      stop() {
        clearInterval(timer);
        clearTimeout(mismatchTimer);
        canvas.removeEventListener('click', handleClick);
      },
    };
  }

  games.register('memory', 'Memory Match Neon', createMemoryMatch);
})(window);
