/**
 * Backend Proof Strip for the Cyber template.
 * Lets visitors fire live simulated Go/Redis/PostgreSQL operations inside
 * Cyber's existing cyan/violet/emerald visual language.
 */
(function () {
  const SCENARIOS = {
    sql: {
      badge: 'PG-SQL',
      title: 'Composite B-Tree Index vs Seq Scan (100k rows)',
      endpoint: 'GET /v1/fleet/orders?tenant=42&status=open&limit=50',
      steps: [
        '[go-api] Parsed query filters (tenant_id=42, status=open)',
        '[pg-plan] Seq Scan baseline: 52.0 ms | shared hit=3100 pages',
        '[pg-plan] idx_orders_tenant_status_created: 0.98 ms | hit=30 pages',
        '[result] 53x speedup via covering B-Tree index ordering DESC',
      ],
      headers: {
        'HTTP/2': '200 OK',
        'X-Query-Plan': 'Index Scan',
        'X-Query-Time-Ms': '0.98',
        'X-Baseline-Ms': '52.0',
        'X-Buffer-Hits': '30',
      },
    },
    cache: {
      badge: 'REDIS',
      title: 'Cache-Aside Hit vs Cold PostgreSQL Read',
      endpoint: 'GET /v1/storelink/catalog?page=1',
      stepsCold: [
        '[go-api] GET key=catalog:p1 -> REDIS MISS',
        '[pg-sql] SELECT slim DTO projection (35% smaller JSON)',
        '[redis ] SETEX catalog:p1 120 <payload>',
        '[result] Returned 200 OK in 44.2 ms (cache warmed)',
      ],
      stepsWarm: [
        '[go-api] GET key=catalog:p1 -> REDIS HIT',
        '[pg-sql] Skipped database round-trip',
        '[result] Returned 200 OK in 1.4 ms (31x lower latency)',
      ],
    },
    idem: {
      badge: 'IDEMPOTENT',
      title: 'Webhook Deduplication & Token-Bucket Guard',
      endpoint: 'POST /v1/webhooks/dispatch',
      stepsFirst: [
        '[gw    ] Token bucket check: 9/10 tokens remaining',
        '[redis ] SET NX EX 86400 idem:wh_9a2f -> OK (first write)',
        '[worker] Enqueued dispatch event & committed tx',
        '[result] 201 Created — processed exactly once',
      ],
      stepsDup: [
        '[gw    ] Token bucket check: 8/10 tokens remaining',
        '[redis ] SET NX EX 86400 idem:wh_9a2f -> NIL (already seen)',
        '[result] 200 OK (REPLAYED) — duplicate side-effect prevented',
      ],
    },
  };

  let active = 'sql';
  let cacheWarm = false;
  let seenKey = false;
  let hits = 0;

  function init() {
    const out = document.getElementById('bpTrace');
    const hdr = document.getElementById('bpHeaders');
    const status = document.getElementById('bpStatus');
    const tabs = Array.from(document.querySelectorAll('[data-bp-tab]'));
    const runBtn = document.getElementById('bpRunBtn');
    const resetBtn = document.getElementById('bpResetBtn');
    if (!out || !hdr || !runBtn) return;

    function renderResult(badge, lines, headersObj) {
      if (status) status.textContent = badge;
      out.textContent = lines.join('\n');
      hdr.textContent = Object.entries(headersObj)
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n');
    }

    function runActive() {
      hits += 1;
      if (active === 'sql') {
        renderResult('200 OK · 0.98ms', SCENARIOS.sql.steps, SCENARIOS.sql.headers);
      } else if (active === 'cache') {
        if (!cacheWarm) {
          cacheWarm = true;
          renderResult('MISS -> 44.2ms', SCENARIOS.cache.stepsCold, {
            'HTTP/2': '200 OK',
            'X-Cache': 'MISS',
            'X-Query-Time-Ms': '44.2',
            'X-Payload-Delta': '-35%',
          });
        } else {
          renderResult('HIT -> 1.4ms', SCENARIOS.cache.stepsWarm, {
            'HTTP/2': '200 OK',
            'X-Cache': 'HIT',
            'X-Query-Time-Ms': '1.4',
            'X-TTL-Remaining': '118s',
          });
        }
      } else {
        if (!seenKey) {
          seenKey = true;
          renderResult('201 CREATED', SCENARIOS.idem.stepsFirst, {
            'HTTP/2': '201 Created',
            'Idempotency-Key': 'wh_9a2f',
            'X-Idempotent-Replay': 'false',
            'X-RateLimit-Remaining': String(Math.max(0, 10 - hits)),
          });
        } else {
          renderResult('200 DEDUPED', SCENARIOS.idem.stepsDup, {
            'HTTP/2': '200 OK',
            'Idempotency-Key': 'wh_9a2f',
            'X-Idempotent-Replay': 'true',
            'X-RateLimit-Remaining': String(Math.max(0, 10 - hits)),
          });
        }
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.getAttribute('data-bp-tab');
        tabs.forEach((t) => t.classList.toggle('active', t === btn));
        const sc = SCENARIOS[active];
        renderResult('READY', [
          `Scenario: ${sc.title}`,
          `Endpoint: ${sc.endpoint}`,
          'Click "Run Backend Proof" to execute.',
        ], { 'Scenario': sc.badge, 'State': 'READY' });
      });
    });

    runBtn.addEventListener('click', runActive);
    resetBtn?.addEventListener('click', () => {
      cacheWarm = false;
      seenKey = false;
      hits = 0;
      renderResult('RESET', ['State cleared (cold cache, fresh idempotency key).'], { 'State': 'RESET' });
    });

    runActive();
    // Reset warm flag once so next user click shows HIT/REPLAY clearly
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
