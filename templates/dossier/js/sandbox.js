/**
 * Live Engineering Sandbox — 3 real interactive engineering demonstrations:
 *   1. Offline-First Conflict Resolution Simulator (FieldSync engine)
 *   2. Minimax Game-Tree Solver (with live score heatmap & node count)
 *   3. API Gateway Token-Bucket Rate Limiter (FleetMatrix gateway model)
 */
(function (global) {
  const Dossier = (global.Dossier = global.Dossier || {});

  function initTabs() {
    const tabs = Array.from(document.querySelectorAll('.sandbox-tab'));
    const panels = Array.from(document.querySelectorAll('.sandbox-panel'));
    if (!tabs.length) return;

    function selectTab(tabId) {
      tabs.forEach((t) => {
        const active = t.id === tabId;
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
      });
      panels.forEach((p) => {
        p.classList.toggle('active', p.getAttribute('aria-labelledby') === tabId);
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectTab(tab.id));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const dir = e.key === 'ArrowRight' ? 1 : -1;
          const next = tabs[(idx + dir + tabs.length) % tabs.length];
          selectTab(next.id);
          next.focus();
        }
      });
    });
  }

  /* 1. Offline-First Conflict Simulator */
  function initConflictSimulator() {
    const zoneA = document.getElementById('simZoneA');
    const zoneB = document.getElementById('simZoneB');
    const strategy = document.getElementById('simStrategy');
    const serverState = document.getElementById('simServerState');
    const chipA = document.getElementById('simChipA');
    const chipB = document.getElementById('simChipB');
    const chipSrv = document.getElementById('simChipSrv');
    const logEl = document.getElementById('simLog');
    const queueBtn = document.getElementById('simQueueBtn');
    const syncBtn = document.getElementById('simSyncBtn');
    const resetBtn = document.getElementById('simResetBtn');
    if (!zoneA || !syncBtn || !logEl) return;

    let serverZone = 'Zone C (Baseline v1)';
    let serverVer = 1;
    let queueA = null;
    let queueB = null;
    let seq = 0;

    function addLog(tag, text, cls = 'info') {
      const row = document.createElement('div');
      row.className = `log-entry ${cls}`;
      row.innerHTML = `<span class="log-tag">[${tag}]</span><span></span>`;
      row.querySelector('span:last-child').textContent = text;
      logEl.appendChild(row);
      logEl.scrollTop = logEl.scrollHeight;
    }

    function setChip(el, text, cls) {
      if (!el) return;
      el.textContent = text;
      el.className = `state-chip ${cls}`;
    }

    function resetSim() {
      serverZone = 'Zone C (Baseline v1)';
      serverVer = 1;
      queueA = null;
      queueB = null;
      seq = 0;
      if (serverState) serverState.textContent = `Resource X → ${serverZone}`;
      setChip(chipA, 'OFFLINE', 'offline');
      setChip(chipB, 'OFFLINE', 'offline');
      setChip(chipSrv, 'ONLINE v1', 'online');
      logEl.innerHTML = '';
      addLog('INIT', 'Server baseline at v1: Resource X assigned to Zone C. Both clients offline.', 'info');
    }

    queueBtn?.addEventListener('click', () => {
      seq += 1;
      const tsA = Date.now();
      const tsB = tsA + 140; // B writes 140ms later
      queueA = { tx: `TX-${seq}A`, actor: 'Supervisor A', baseVer: serverVer, target: zoneA.value, ts: tsA, priority: 2 };
      queueB = { tx: `TX-${seq}B`, actor: 'Supervisor B', baseVer: serverVer, target: zoneB.value, ts: tsB, priority: 1 };
      setChip(chipA, `QUEUED ${queueA.tx}`, 'offline');
      setChip(chipB, `QUEUED ${queueB.tx}`, 'offline');
      addLog(queueA.tx, `Local Hive commit: assign Resource X → ${queueA.target} (base v${queueA.baseVer}).`, 'warn');
      addLog(queueB.tx, `Local Hive commit: assign Resource X → ${queueB.target} (base v${queueB.baseVer}, +140ms).`, 'warn');
    });

    syncBtn.addEventListener('click', () => {
      if (!queueA || !queueB) {
        addLog('SYNC', 'Queue offline mutations first to test conflict reconciliation.', 'info');
        return;
      }

      addLog('RECONN', 'Both clients reconnected. Replaying offline transaction logs...', 'info');
      if (queueA.target === queueB.target) {
        serverVer += 1;
        serverZone = `${queueA.target} (v${serverVer})`;
        if (serverState) serverState.textContent = `Resource X → ${serverZone}`;
        setChip(chipA, 'SYNCED', 'online');
        setChip(chipB, 'SYNCED', 'online');
        setChip(chipSrv, `ONLINE v${serverVer}`, 'online');
        addLog('MERGE', `No conflict: both mutations converge on ${queueA.target}. Committed v${serverVer}.`, 'ok');
        queueA = null;
        queueB = null;
        return;
      }

      // Divergent edits detected
      setChip(chipSrv, 'CONFLICT', 'conflict');
      addLog('DETECT', `Version conflict on base v${queueA.baseVer}: ${queueA.target} vs ${queueB.target}.`, 'err');

      const mode = strategy?.value || 'lww';
      if (mode === 'lww') {
        serverVer += 1;
        serverZone = `${queueB.target} (v${serverVer})`;
        if (serverState) serverState.textContent = `Resource X → ${serverZone}`;
        setChip(chipA, 'ROLLED BACK', 'conflict');
        setChip(chipB, 'ACCEPTED', 'online');
        setChip(chipSrv, `ONLINE v${serverVer}`, 'online');
        addLog('LWW', `Accepted ${queueB.tx} (+140ms newer timestamp). Rolled back local ${queueA.tx} and pushed server state.`, 'ok');
      } else if (mode === 'priority') {
        serverVer += 1;
        serverZone = `${queueA.target} (v${serverVer})`;
        if (serverState) serverState.textContent = `Resource X → ${serverZone}`;
        setChip(chipA, 'ACCEPTED', 'online');
        setChip(chipB, 'ALERTED', 'conflict');
        setChip(chipSrv, `ONLINE v${serverVer}`, 'online');
        addLog('LOCK', `Lead Supervisor A (priority 2) wins. Committed ${queueA.target} (v${serverVer}); notified Supervisor B.`, 'ok');
      } else {
        setChip(chipA, 'PENDING MERGE', 'offline');
        setChip(chipB, 'PENDING MERGE', 'offline');
        setChip(chipSrv, `HOLD v${serverVer}`, 'conflict');
        addLog('QUEUE', `Auto-overwrite blocked. Kept baseline v${serverVer}; escalated ${queueA.tx} & ${queueB.tx} to manual resolution queue.`, 'warn');
      }

      queueA = null;
      queueB = null;
    });

    resetBtn?.addEventListener('click', resetSim);
    resetSim();
  }

  /* 2. Minimax Game-Tree Solver with live tree telemetry */
  function initMinimax() {
    const boardEl = document.getElementById('tttBoard');
    const statusEl = document.getElementById('mmStatus');
    const nodesEl = document.getElementById('mmNodes');
    const winsEl = document.getElementById('mmWins');
    const drawsEl = document.getElementById('mmDraws');
    const scoreToggle = document.getElementById('mmShowScores');
    const resetBtn = document.getElementById('mmResetBtn');
    if (!boardEl || !statusEl) return;

    const LINES = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];

    let board = Array(9).fill(null);
    let winLine = null;
    let gameOver = false;
    let nodesEvaluated = 0;
    let stats = { wins: 0, draws: 0, losses: 0 };

    function evaluate(state) {
      for (const line of LINES) {
        const [a, b, c] = line;
        if (state[a] && state[a] === state[b] && state[a] === state[c]) {
          return { winner: state[a], line };
        }
      }
      return state.includes(null) ? null : { winner: 'Tie', line: null };
    }

    function minimax(state, depth, isMax) {
      nodesEvaluated += 1;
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

    function computeCellHints() {
      const hints = {};
      if (gameOver || !scoreToggle?.checked) return hints;
      const saved = nodesEvaluated;
      for (let i = 0; i < 9; i++) {
        if (!board[i]) {
          board[i] = 'X';
          hints[i] = minimax(board, 0, true);
          board[i] = null;
        }
      }
      nodesEvaluated = saved;
      return hints;
    }

    function render() {
      const hints = computeCellHints();
      boardEl.innerHTML = '';
      board.forEach((cell, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ttt-cell';
        if (cell === 'O') btn.classList.add('is-o');
        if (winLine && winLine.includes(idx)) btn.classList.add('win-cell');
        btn.disabled = Boolean(cell) || gameOver;
        btn.setAttribute('aria-label', cell ? `Cell ${idx + 1}: ${cell}` : `Play X in cell ${idx + 1}`);

        if (cell) {
          btn.textContent = cell;
        } else if (scoreToggle?.checked && hints[idx] !== undefined) {
          const hint = document.createElement('span');
          hint.className = 'ttt-score-hint';
          const val = hints[idx];
          hint.textContent = `O:${val > 0 ? '+' : ''}${val}`;
          btn.appendChild(hint);
        }
        btn.addEventListener('click', () => play(idx));
        boardEl.appendChild(btn);
      });
      if (nodesEl) nodesEl.textContent = String(nodesEvaluated);
      if (winsEl) winsEl.textContent = String(stats.wins);
      if (drawsEl) drawsEl.textContent = String(stats.draws);
    }

    function checkEnd() {
      const res = evaluate(board);
      if (!res) return false;
      gameOver = true;
      winLine = res.line;
      if (res.winner === 'X') {
        stats.wins += 1;
        statusEl.textContent = 'You won this round.';
      } else if (res.winner === 'O') {
        stats.losses += 1;
        statusEl.textContent = `Minimax solver (O) won — ${nodesEvaluated} tree nodes evaluated.`;
      } else {
        stats.draws += 1;
        statusEl.textContent = `Draw game. Optimal play held across ${nodesEvaluated} nodes.`;
      }
      render();
      return true;
    }

    function play(idx) {
      if (gameOver || board[idx]) return;
      board[idx] = 'X';
      if (checkEnd()) return;

      nodesEvaluated = 0;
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
      if (!checkEnd()) {
        statusEl.textContent = `Solver (O) played cell ${move + 1} (score ${best >= 0 ? '+' : ''}${best}) after searching ${nodesEvaluated} nodes.`;
        render();
      }
    }

    function reset() {
      board = Array(9).fill(null);
      winLine = null;
      gameOver = false;
      nodesEvaluated = 0;
      statusEl.textContent = 'Your turn (X). Lower O scores favor you; Minimax prevents defeat.';
      render();
    }

    scoreToggle?.addEventListener('change', render);
    resetBtn?.addEventListener('click', reset);
    reset();
  }

  /* 3. API Gateway Token-Bucket Rate Limiter */
  function initRateLimiter() {
    const capSlider = document.getElementById('rlCapacity');
    const rateSlider = document.getElementById('rlRefill');
    const capVal = document.getElementById('rlCapacityVal');
    const rateVal = document.getElementById('rlRefillVal');
    const tokensBox = document.getElementById('rlTokens');
    const okCount = document.getElementById('rlOk');
    const errCount = document.getElementById('rlErr');
    const availCount = document.getElementById('rlAvail');
    const sendOneBtn = document.getElementById('rlSendOne');
    const burstBtn = document.getElementById('rlBurst');
    const logEl = document.getElementById('rlLog');
    if (!capSlider || !tokensBox) return;

    let capacity = parseInt(capSlider.value, 10) || 8;
    let refillPerSec = parseInt(rateSlider?.value || '2', 10);
    let tokens = capacity;
    let ok = 0;
    let blocked = 0;
    let reqId = 0;

    function addLog(code, text, cls) {
      if (!logEl) return;
      const row = document.createElement('div');
      row.className = `log-entry ${cls}`;
      row.innerHTML = `<span class="log-tag">${code}</span><span></span>`;
      row.querySelector('span:last-child').textContent = text;
      logEl.prepend(row);
      while (logEl.children.length > 14) logEl.lastChild.remove();
    }

    function render() {
      if (capVal) capVal.textContent = String(capacity);
      if (rateVal) rateVal.textContent = `${refillPerSec}/s`;
      if (okCount) okCount.textContent = String(ok);
      if (errCount) errCount.textContent = String(blocked);
      if (availCount) availCount.textContent = `${tokens}/${capacity}`;
      tokensBox.innerHTML = '';
      for (let i = 0; i < capacity; i++) {
        const pip = document.createElement('div');
        pip.className = i < tokens ? 'token-pip' : 'token-pip empty';
        tokensBox.appendChild(pip);
      }
    }

    function sendRequest() {
      reqId += 1;
      if (tokens > 0) {
        tokens -= 1;
        ok += 1;
        addLog('HTTP 200', `GET /api/v1/fleet/status (#${reqId}) allowed — ${tokens} tokens left`, 'ok');
      } else {
        blocked += 1;
        addLog('HTTP 429', `GET /api/v1/fleet/status (#${reqId}) rate-limited — Retry-After: ~${Math.ceil(1 / refillPerSec)}s`, 'err');
      }
      render();
    }

    capSlider.addEventListener('input', () => {
      capacity = parseInt(capSlider.value, 10) || 8;
      tokens = Math.min(tokens, capacity);
      render();
    });
    rateSlider?.addEventListener('input', () => {
      refillPerSec = parseInt(rateSlider.value, 10) || 1;
      render();
    });
    sendOneBtn?.addEventListener('click', sendRequest);
    burstBtn?.addEventListener('click', () => {
      for (let i = 0; i < 5; i++) sendRequest();
    });

    setInterval(() => {
      if (tokens < capacity) {
        tokens = Math.min(capacity, tokens + refillPerSec);
        render();
      }
    }, 1000);

    addLog('READY', 'Gateway token bucket initialized. Send a single call or burst ×5.', 'info');
    render();
  }

  /* 4. JWT & IAM RBAC Guard Evaluator */
  function initRbacGuard() {
    const roleEl = document.getElementById('rbacRole');
    const routeEl = document.getElementById('rbacRoute');
    const expEl = document.getElementById('rbacExpired');
    const tenantEl = document.getElementById('rbacCrossTenant');
    const btn = document.getElementById('rbacEvalBtn');
    const badge = document.getElementById('rbacBadge');
    const reason = document.getElementById('rbacReason');
    const trace = document.getElementById('rbacTrace');
    if (!roleEl || !routeEl || !trace) return;

    const ROLE_SCOPES = {
      admin: ['fleet:read', 'fleet:write', 'trip:update_own', 'iam:admin'],
      dispatcher: ['fleet:read', 'fleet:write', 'trip:update_own'],
      driver: ['fleet:read', 'trip:update_own'],
      viewer: ['fleet:read'],
    };
    const ROUTE_REQ = {
      'GET /v1/fleet/vehicles': 'fleet:read',
      'POST /v1/fleet/assign': 'fleet:write',
      'PATCH /v1/trips/self': 'trip:update_own',
      'DELETE /v1/iam/roles': 'iam:admin',
    };

    function evaluate() {
      const role = roleEl.value;
      const route = routeEl.value;
      const needed = ROUTE_REQ[route];
      const scopes = ROLE_SCOPES[role] || [];
      const expired = Boolean(expEl?.checked);
      const crossTenant = Boolean(tenantEl?.checked);

      let status = 200;
      let cls = 'online';
      let msg = `Allowed: role "${role}" holds scope "${needed}".`;
      let step = 'ALLOW -> forward to Go handler';

      if (expired) {
        status = 401;
        cls = 'conflict';
        msg = 'Unauthorized: JWT exp claim is in the past; refresh token required.';
        step = 'ABORT 401 -> jwt_verify failed (token expired)';
      } else if (crossTenant) {
        status = 403;
        cls = 'conflict';
        msg = 'Forbidden: X-Tenant-ID does not match signed JWT tid claim.';
        step = 'ABORT 403 -> tenant_isolation check failed';
      } else if (!scopes.includes(needed)) {
        status = 403;
        cls = 'conflict';
        msg = `Forbidden: role "${role}" is missing required scope "${needed}".`;
        step = `ABORT 403 -> rbac_check("${needed}") denied`;
      }

      if (badge) { badge.textContent = `HTTP ${status}`; badge.className = `state-chip ${cls}`; }
      if (reason) reason.textContent = msg;
      trace.textContent = JSON.stringify({
        route,
        middleware_result: step,
        jwt_claims: {
          sub: 'usr_santo_demo',
          role,
          tid: crossTenant ? 'tenant_alpha != tenant_beta' : 'tenant_alpha',
          exp: expired ? 'EXPIRED (-120s)' : 'VALID (+840s)',
          scopes,
        },
        required_scope: needed,
        http_status: status,
      }, null, 2);
    }

    [roleEl, routeEl, expEl, tenantEl].forEach((el) => el?.addEventListener('change', evaluate));
    btn?.addEventListener('click', evaluate);
    evaluate();
  }

  /* 5. Frontend Debounce & Optimistic UI Rollback Lab */
  function initFrontendStateLab() {
    const search = document.getElementById('feSearch');
    const keysEl = document.getElementById('feKeys');
    const callsEl = document.getElementById('feCalls');
    const savedEl = document.getElementById('feSaved');
    const sLog = document.getElementById('feSearchLog');
    const taskInput = document.getElementById('feTaskInput');
    const addBtn = document.getElementById('feAddBtn');
    const failToggle = document.getElementById('feFailToggle');
    const taskList = document.getElementById('feTaskList');
    if (!search && !taskList) return;

    let keys = 0;
    let calls = 0;
    let timer = null;

    function updateMetrics() {
      if (keysEl) keysEl.textContent = String(keys);
      if (callsEl) callsEl.textContent = String(calls);
      const pct = keys > 0 ? Math.max(0, Math.round(((keys - calls) / keys) * 100)) : 0;
      if (savedEl) savedEl.textContent = `${pct}%`;
    }

    function pushSearchLog(tag, text, cls) {
      if (!sLog) return;
      const row = document.createElement('div');
      row.className = `log-entry ${cls}`;
      row.innerHTML = `<span class="log-tag">[${tag}]</span><span></span>`;
      row.querySelector('span:last-child').textContent = text;
      sLog.prepend(row);
      while (sLog.children.length > 6) sLog.lastChild.remove();
    }

    search?.addEventListener('input', () => {
      keys += 1;
      updateMetrics();
      clearTimeout(timer);
      const val = search.value.trim();
      timer = setTimeout(() => {
        calls += 1;
        updateMetrics();
        pushSearchLog('GET 200', `/api/search?q="${val || '*'}" executed after 350ms idle.`, 'ok');
      }, 350);
    });
    if (sLog) pushSearchLog('IDLE', 'Type rapidly above to watch debounce collapse bursts into 1 API call.', 'info');

    let tasks = [
      { id: 1, label: 'Verify Redis cache TTL on fleet routes', state: 'saved' },
      { id: 2, label: 'Run migration check on PostgreSQL replica', state: 'saved' },
    ];
    let nextId = 3;

    function renderTasks() {
      if (!taskList) return;
      taskList.innerHTML = tasks
        .map((t) => {
          const cls = t.state === 'pending' ? 'offline' : t.state === 'error' ? 'conflict' : 'online';
          const tag = t.state === 'pending' ? 'SAVING…' : t.state === 'error' ? 'ROLLED BACK' : 'SYNCED';
          return `<li class="fe-task-row"><span>${t.label.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span><span class="state-chip ${cls}">${tag}</span></li>`;
        })
        .join('');
    }

    addBtn?.addEventListener('click', () => {
      const text = taskInput?.value.trim();
      if (!text) return;
      const id = nextId++;
      const shouldFail = Boolean(failToggle?.checked);
      tasks = [{ id, label: text, state: 'pending' }, ...tasks].slice(0, 6);
      taskInput.value = '';
      renderTasks();

      setTimeout(() => {
        if (shouldFail) {
          tasks = tasks.map((t) => (t.id === id ? { ...t, state: 'error' } : t));
          renderTasks();
          setTimeout(() => {
            tasks = tasks.filter((t) => t.id !== id);
            renderTasks();
          }, 1100);
        } else {
          tasks = tasks.map((t) => (t.id === id ? { ...t, state: 'saved' } : t));
          renderTasks();
        }
      }, 550);
    });
    taskInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addBtn?.click();
    });
    renderTasks();
  }

  /* 6. SQL EXPLAIN ANALYZE & Composite Index Proof */
  function initSqlExplainLab() {
    const rowsEl = document.getElementById('dSqlRows');
    const idxEl = document.getElementById('dSqlIndex');
    const runBtn = document.getElementById('dSqlRunBtn');
    const badgeEl = document.getElementById('dSqlBadge');
    const summaryEl = document.getElementById('dSqlSummary');
    const traceEl = document.getElementById('dSqlTrace');
    if (!rowsEl || !idxEl || !traceEl) return;

    function evaluateSql() {
      const rows = Number(rowsEl.value);
      const strategy = idxEl.value;
      const scale = rows / 10000;
      const seqMs = Number((5.2 * scale).toFixed(1));
      const seqPages = Math.round(rows * 0.031);
      let node = 'Seq Scan on service_orders';
      let ms = seqMs;
      let pages = seqPages;
      let cls = 'conflict';
      let verdict = 'Full table scan — high I/O under concurrent reads.';
      let idxDdl = '-- No index applied';

      if (strategy === 'single') {
        node = 'Bitmap Heap Scan via idx_orders_status';
        ms = Number(Math.max(1.5, seqMs * 0.27).toFixed(1));
        pages = Math.max(40, Math.round(seqPages * 0.2));
        cls = 'offline';
        verdict = 'Partial index filter — still sorts created_at in memory.';
        idxDdl = 'CREATE INDEX idx_orders_status ON service_orders (status);';
      } else if (strategy === 'composite') {
        node = 'Index Scan using idx_orders_tenant_status_created';
        ms = Number((0.28 + Math.log10(rows) * 0.14).toFixed(2));
        pages = Math.max(7, Math.round(Math.log10(rows) * 6));
        cls = 'online';
        verdict = `${(seqMs / ms).toFixed(seqMs / ms >= 10 ? 0 : 1)}x faster — satisfies filter + ORDER BY directly from B-Tree.`;
        idxDdl = 'CREATE INDEX idx_orders_tenant_status_created\n  ON service_orders (tenant_id, status, created_at DESC);';
      }

      if (badgeEl) {
        badgeEl.textContent = `${ms} ms`;
        badgeEl.className = `state-chip ${cls}`;
      }
      if (summaryEl) summaryEl.textContent = verdict;
      traceEl.textContent =
        `${idxDdl}\n\n` +
        `EXPLAIN (ANALYZE, BUFFERS)\n` +
        `SELECT id, code, status, created_at\n` +
        `FROM service_orders\n` +
        `WHERE tenant_id = 42 AND status = 'open'\n` +
        `ORDER BY created_at DESC LIMIT 50;\n\n` +
        `-> ${node}\n` +
        `   Buffers: shared hit=${pages} (vs ${seqPages} seq scan)\n` +
        `   Execution Time: ${ms} ms (baseline ${seqMs} ms)`;
    }

    [rowsEl, idxEl].forEach((el) => el.addEventListener('change', evaluateSql));
    runBtn?.addEventListener('click', evaluateSql);
    evaluateSql();
  }

  Dossier.initSandbox = function initSandbox() {
    initTabs();
    initConflictSimulator();
    initMinimax();
    initRateLimiter();
    initRbacGuard();
    initFrontendStateLab();
    initSqlExplainLab();
  };
})(window);
