(function () {
  const D = window.SANTO_DATA || {};
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const canTilt = !prefersReduced && window.matchMedia?.('(pointer: fine)').matches;

  /* Expanded inline SVG brand & engineering icon library (100% offline-safe) */
  function techLogo(label, big = false) {
    const k = String(label || '').toLowerCase();
    let svg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
    if (k.includes('flutter')) {
      svg = '<svg viewBox="0 0 24 24"><path d="M14.3 2 3 13.3l3.5 3.5L21.3 2h-7z" fill="#38bdf8"/><path d="M14.2 11.4 8.2 17.4l3.5 3.5 2.5-2.5L21.2 11.4h-7z" fill="#0284c7"/><path d="M11.7 20.9 14.2 23.4h7l-6-6-3.5 3.5z" fill="#1e3a8a"/></svg>';
    } else if (k.includes('dart')) {
      svg = '<svg viewBox="0 0 24 24"><path d="M6 4h9l5 5v9H9L4 13V6l2-2z" fill="#0284c7"/><path d="M9 9h11l-5-5H6l3 5z" fill="#38bdf8"/><path d="M9 9 4 13l5 5h9l-9-9z" fill="#0369a1"/></svg>';
    } else if (k.startsWith('go ') || k === 'go' || k.includes('golang') || k.includes('fiber') || k.includes('pgx')) {
      svg = '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="6" fill="#00add8"/><text x="12" y="15" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff" font-family="sans-serif">GO</text></svg>';
    } else if (k.includes('java 21') || k === 'java' || k.includes('spring')) {
      svg = '<svg viewBox="0 0 24 24"><path d="M12 3c5.5 0 9 3.5 9 9 0 5-4 9-9 9s-8-4-8-8c3.5-.5 6-3 8-10z" fill="#16a34a"/><path d="M12 9c-1.5 3.5-4 6-7 7" stroke="#dcfce7" stroke-width="1.6" stroke-linecap="round"/></svg>';
    } else if (k.includes('angular')) {
      svg = '<svg viewBox="0 0 24 24"><path d="M12 2 3 5.5 4.4 17 12 22l7.6-5L21 5.5 12 2z" fill="#dc2626"/><path d="M12 5.4 7.5 15.6h1.9l1-2.4h3.2l1 2.4h1.9L12 5.4zm0 3.6 1 2.6h-2L12 9z" fill="#fff"/></svg>';
    } else if (k.includes('typescript') || k === 'ts') {
      svg = '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#2563eb"/><text x="12.5" y="16.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="sans-serif">TS</text></svg>';
    } else if (k.includes('javascript') || k === 'js') {
      svg = '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#eab308"/><text x="12.5" y="16.5" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b" font-family="sans-serif">JS</text></svg>';
    } else if (k.includes('postgres') || k.includes('sql') || k.includes('mysql') || k.includes('bun') || k.includes('dbeaver')) {
      svg = '<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6" rx="8" ry="3" fill="#2563eb"/><path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6" fill="#3b82f6" fill-opacity=".22" stroke="#2563eb" stroke-width="1.8"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" stroke="#2563eb" stroke-width="1.8"/></svg>';
    } else if (k.includes('hive')) {
      svg = '<svg viewBox="0 0 24 24"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7" fill="#f59e0b" fill-opacity=".22" stroke="#d97706" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#d97706"/></svg>';
    } else if (k.includes('redis')) {
      svg = '<svg viewBox="0 0 24 24"><path d="M12 13 3 17.5 12 22l9-4.5L12 13z" fill="#b91c1c"/><path d="M12 8.5 3 13l9 4.5 9-4.5-9-4.5z" fill="#dc2626"/><path d="M12 4 3 8.5 12 13l9-4.5L12 4z" fill="#ef4444"/></svg>';
    } else if (k.includes('mongo')) {
      svg = '<svg viewBox="0 0 24 24"><path d="M12 2c2.8 3.6 5.5 6.8 5.5 11.1 0 3.7-2.4 6.2-5 7.4L12 22l-.5-1.5c-2.6-1.2-5-3.7-5-7.4C6.5 8.8 9.2 5.6 12 2z" fill="#16a34a"/><path d="M12 6v15" stroke="#bbf7d0" stroke-width="1.4"/></svg>';
    } else if (k.includes('node') || k.includes('express')) {
      svg = '<svg viewBox="0 0 24 24"><path d="M12 2 20.5 7v10L12 22l-8.5-5V7L12 2z" fill="#15803d"/><text x="12" y="15" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" font-family="sans-serif">N</text></svg>';
    } else if (k.includes('firebase') || k.includes('firestore') || k.includes('fcm')) {
      svg = '<svg viewBox="0 0 24 24"><path d="M5 17 8.4 4.2c.2-.8 1.3-.9 1.6-.1L12.5 10 17 6.5c.7-.5 1.7-.1 1.8.8L20 17l-8 4.8L5 17z" fill="#f59e0b"/><path d="M12 21.8 5 17l7.5-7 7.5 7-8 4.8z" fill="#ea580c" fill-opacity=".65"/></svg>';
    } else if (k.includes('docker')) {
      svg = '<svg viewBox="0 0 24 24"><rect x="3" y="10" width="4" height="3.5" rx=".6" fill="#0ea5e9"/><rect x="7.8" y="10" width="4" height="3.5" rx=".6" fill="#0ea5e9"/><rect x="12.6" y="10" width="4" height="3.5" rx=".6" fill="#0ea5e9"/><rect x="7.8" y="5.8" width="4" height="3.5" rx=".6" fill="#0284c7"/><path d="M2 14.5h17.5c1.5 0 2.5-.8 2.8-1.8-.8-.5-2-.6-2.8-.2-.4-1.2-1.3-1.8-1.3-1.8s-.8 1.2-.4 2.4c-1.8 1-4.8 1.4-15.8 1.4v.5c0 3 2.5 6 7 6 5.5 0 9.5-2.8 11-7H2z" fill="#0369a1"/></svg>';
    } else if (k.includes('minio') || k.includes('s3') || k.includes('storage') || k.includes('cloud')) {
      svg = '<svg viewBox="0 0 24 24" fill="none"><path d="M7 18a4 4 0 0 1-.8-7.9A5.5 5.5 0 0 1 17 8.5a4.5 4.5 0 0 1 .5 9.5H7z" fill="#4f46e5" fill-opacity=".22" stroke="#4f46e5" stroke-width="1.9"/></svg>';
    } else if (k.includes('php')) {
      svg = '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#4f46e5"/><text x="12" y="14.6" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff" font-family="sans-serif">php</text></svg>';
    } else if (k.includes('.net')) {
      svg = '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="4" fill="#6366f1"/><text x="12" y="14.8" text-anchor="middle" font-size="7" font-weight="800" fill="#fff" font-family="sans-serif">.NET</text></svg>';
    } else if (k.includes('git')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2.1" stroke-linecap="round"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M6 8.5v7M18 8.5a6.5 6.5 0 0 1-6.5 6.5H8.5"/></svg>';
    } else if (k.includes('dio') || k.includes('rest') || k.includes('api') || k.includes('sse')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round"><path d="M4 12h16M14 6l6 6-6 6"/><circle cx="4" cy="12" r="2" fill="#0284c7"/></svg>';
    } else if (k.includes('gorouter') || k.includes('router')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2" stroke-linecap="round"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H12a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3"/></svg>';
    } else if (k.includes('micro')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="8.5" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4M12 10v4"/></svg>';
    } else if (k.includes('swagger') || k.includes('openapi')) {
      svg = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#16a34a" fill-opacity=".2" stroke="#16a34a" stroke-width="1.8"/><text x="12" y="15.5" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d" font-family="monospace">{}</text></svg>';
    } else if (k.includes('gradle')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round"><path d="M5 18V8l7-4 7 4v10l-7 4-7-4z"/><path d="m9 12 2 2 4-4"/></svg>';
    } else if (k.includes('formly')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#4f46e5" stroke-width="2" stroke-linecap="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>';
    } else if (k.includes('excel')) {
      svg = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill="#16a34a"/><path d="M8 8h8M8 12h8M8 16h8M12 8v8" stroke="#fff" stroke-width="1.6"/></svg>';
    } else if (k.includes('pdf')) {
      svg = '<svg viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2.5" fill="#dc2626"/><text x="12" y="15" text-anchor="middle" font-size="7" font-weight="800" fill="#fff" font-family="sans-serif">PDF</text></svg>';
    } else if (k.includes('android') || k.includes('mobile') || k.includes('ios')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 18h.01"/></svg>';
    } else if (k.includes('rxjs') || k.includes('bloc') || k.includes('riverpod') || k.includes('provider')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#7c3aed" stroke-width="2.1" stroke-linecap="round"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.3 10.9 7.4-3.8M8.3 13.1l7.4 3.8"/></svg>';
    } else if (k.includes('chart')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>';
    } else if (k.includes('jwt') || k.includes('bcrypt') || k.includes('rules') || k.includes('security') || k.includes('auth')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#0f766e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 6v6c0 5.5 3.4 9.7 8 11 4.6-1.3 8-5.5 8-11V6l-8-4z"/><path d="m9 12 2 2 4-4"/></svg>';
    } else if (k.includes('linux')) {
      svg = '<svg viewBox="0 0 24 24" fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>';
    } else if (k.includes('html')) {
      svg = '<svg viewBox="0 0 24 24"><path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" fill="#ea580c"/><path d="M8 8h8l-.4 4H9l.2 2.5L12 15l2.8-.5.2-1.5" stroke="#fff" stroke-width="1.6" fill="none"/></svg>';
    } else if (k.includes('css')) {
      svg = '<svg viewBox="0 0 24 24"><path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" fill="#2563eb"/><path d="M8 8h8l-.4 4H9l.2 2.5L12 15l2.8-.5" stroke="#fff" stroke-width="1.6" fill="none"/></svg>';
    }
    return `<span class="tlogo${big ? ' lg' : ''}" aria-hidden="true">${svg}</span>`;
  }

  function langAccentColor(lang) {
    const l = String(lang || '').toLowerCase();
    if (l.includes('go')) return '#00add8';
    if (l.includes('java') && !l.includes('javascript')) return '#16a34a';
    if (l.includes('angular') || l.includes('typescript')) return '#dc2626';
    if (l.includes('firebase')) return '#f59e0b';
    if (l.includes('php')) return '#4f46e5';
    return '#1d4ed8';
  }

  const DOMAIN_ICONS = [
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 18h.01"/></svg>',
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/></svg>',
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M7 14l2 2 4-4"/></svg>',
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2 4 6v6c0 5.5 3.4 9.7 8 11 4.6-1.3 8-5.5 8-11V6l-8-4z"/><path d="m9 12 2 2 4-4"/></svg>',
  ];
  const DOMAIN_COLORS = ['#1d4ed8', '#0284c7', '#0f766e', '#334155', '#4f46e5'];

  const CORE_LOGOS = [
    { name: 'Flutter', sub: 'Mobile UI', q: 'Flutter' },
    { name: 'Dart', sub: 'App Logic', q: 'Dart' },
    { name: 'Go 1.24', sub: 'Fast APIs', q: 'Go' },
    { name: 'Java 21', sub: 'Spring Boot', q: 'Java' },
    { name: 'Angular 21', sub: 'Web Portals', q: 'Angular' },
    { name: 'TypeScript', sub: 'Typed Web', q: 'TypeScript' },
    { name: 'PostgreSQL', sub: 'SQL Storage', q: 'Postgres' },
    { name: 'Redis', sub: 'Fast Cache', q: 'Redis' },
    { name: 'MongoDB', sub: 'Doc Storage', q: 'Mongo' },
    { name: 'Firebase', sub: 'Auth & Push', q: 'Firebase' },
    { name: 'Docker', sub: 'Containers', q: 'Docker' },
    { name: 'Git', sub: 'Source Control', q: 'Git' },
  ];

  const SIMPLE_SKILL_NOTE = {
    'Mobile & Offline': 'Apps that work smoothly even offline.',
    'Backend & APIs': 'Fast, secure servers and clean APIs.',
    'Data & Caching': 'Reliable storage, cache, and file vaults.',
    'Frontend Web': 'Clean dashboards, charts, and forms.',
    'Systems, Security & Tooling': 'Docker, login security, testing, docs.',
  };

  const PROJECT_MEDIA = {
    '01': { img: 'images/01-fieldsync.jpg', easy: 'Offline mobile app that saves edits safely and syncs back online.', result: 'Zero lost offline data', flow: [['Flutter', 'App UI'], ['SQLite', 'Queue'], ['REST', 'Cloud Sync']] },
    '02': { img: 'images/02-fleetmatrix.jpg', easy: 'Fast Go backend services behind one secure gateway and cache.', result: '+45% faster API speed', flow: [['Go', 'Gateway'], ['Redis', 'Cache'], ['Postgres', 'Database']] },
    '03': { img: 'images/03-apphub.jpg', easy: 'Secure app marketplace with malware scans and fast downloads.', result: '6-phase modular platform', flow: [['Angular', 'Web UI'], ['Java 21', 'Spring API'], ['MinIO S3', 'APK Vault']] },
    '04': { img: 'images/04-storelink.jpg', easy: 'Fast admin dashboard with charts, smart filters, and lean APIs.', result: '-35% smaller responses', flow: [['Angular', 'SSR Web'], ['RxJS', 'Streams'], ['REST', 'Lean JSON']] },
    '05': { img: 'images/05-freshharvest.jpg', easy: 'Grocery shopping app and Go API with 2-hour delivery slots.', result: 'Full mobile + Go stack', flow: [['Flutter', 'Store App'], ['Go', 'Fiber API'], ['MongoDB', 'Orders']] },
    '06': { img: 'images/06-agrimart.jpg', easy: 'Two-sided marketplace where buyers and sellers track orders.', result: 'Unified buyer & seller flow', flow: [['Flutter', 'Buyers'], ['Node', 'Express API'], ['Postgres', 'Ledger']] },
    '07': { img: 'images/07-idcard.jpg', easy: 'Turns Excel sheets into ready-to-print QR ID cards automatically.', result: 'No manual card editing', flow: [['Excel', 'Sheet'], ['Flutter', 'QR Cards'], ['PDF', 'Print']] },
    '08': { img: 'images/08-letschat.jpg', easy: 'Real-time Android chat app with photos and offline queueing.', result: '3rd Place · State Award', flow: [['Android', 'Java UI'], ['Firebase', 'Auth'], ['Firebase', 'Live Chat']] },
  };

  const CASE_BRIEFS = {
    '01': { problem: 'Field teams work in low-signal areas where failed requests cannot drop updates.', approach: ['Saves edits locally in Hive/SQLite before confirming.', 'Syncs automatically when back online with conflict checks.', 'Separates device data cleanly per logged-in user.'] },
    '02': { problem: 'Growing traffic needed one auth layer, faster reads, and cleaner services.', approach: ['Split Go services behind a rate-limited API gateway with RBAC.', 'Added Redis caching and tuned composite PostgreSQL indexes.', 'Enforced strict request caps, recovery, and clean shutdown.'] },
    '03': { problem: 'App publishing needed high concurrency, session security, and safe uploads.', approach: ['Used Java 21 virtual threads for responsive I/O.', 'Added JWT + refresh-token rotation, device sessions, and audit logs.', 'Uploads APKs directly to MinIO/S3 with malware scanning.'] },
    '04': { problem: 'Heavy admin tables caused slow page loads and redundant searches.', approach: ['Used Angular SSR with Express for faster initial load.', 'Debounced searches and canceled stale RxJS requests.', 'Trimmed API payloads by 35% with lean DTOs.'] },
    '05': { problem: 'Fresh delivery needed weight options, delivery slots, and quick returns.', approach: ['Paired a modular Go Fiber backend with a Flutter shopping app.', 'Added pincode checks, 2-hour delivery slots, and OTP handoff.', 'Built 24-hour perishable return submission and FCM alerts.'] },
    '06': { problem: 'Buyers and merchants needed separate workflows inside one marketplace.', approach: ['Built SSO login and instant buyer/merchant account switching.', 'Added requirement forms, response boards, and subscription tiers.', 'Backed order flows with Express and PostgreSQL validation.'] },
    '07': { problem: 'Creating hundreds of school or office ID cards by hand took hours.', approach: ['Parsed Excel rows cleanly into typed Dart models.', 'Generated live flip-card previews and crisp QR codes.', 'Isolated heavy PDF and image export from the UI layer.'] },
    '08': { problem: 'Mobile chat needed instant updates, media sharing, and offline safety.', approach: ['Built native Android screens with Java and XML.', 'Connected Firebase Auth, Realtime DB, and Storage.', 'Earned 3rd Place at the State Android Championship.'] },
  };

  const SIMPLE_REPO_COPY = {
    'App_Hub': 'App marketplace with Java 21, Angular 21, Redis, MongoDB, and S3 uploads.',
    'access_hub': 'Secure Go REST API with PostgreSQL, JWT auth, and Docker Compose.',
    'hema-fruits-go': 'Quick-commerce Go Fiber API for carts, orders, payments, and alerts.',
    'hema-fruits-flutter': 'Grocery app with login, weight picks, live tracking, and returns.',
    'idcard': 'Flutter tool turning Excel sheets into QR-coded printable ID cards.',
    'firebase_circle': 'Social feed with realtime posts, uploads, and security rules.',
    'rest_catalog': 'Flutter catalog using Dio timeouts, pagination, and retry states.',
    'cmp': 'Buyer and merchant marketplace with SSO and account switching.',
    'flutter_modules': 'Reusable logistics screens for hubs, depots, routes, and stores.',
    'StoreLink': 'Angular 21 SSR portal with Material UI and Chart.js dashboards.',
    'Store-link-web': 'Flutter Web build configured with service worker caching.',
    'trainx': 'Flutter lab comparing BLoC, Provider, GoRouter, Dio, and Hive.',
    'TESM & GASCRKNagar': 'Modular Angular 21 and RxJS web apps with strict TypeScript.',
    'E-com': 'PHP and MySQL online store with cart, checkout, and admin tools.',
  };

  const SIMPLE_PATTERNS = [
    { title: 'Safe Go APIs', icon: 'go', flow: [['API', 'JSON'], ['Go', 'Checks'], ['Postgres', 'SQL']], pts: ['Strict JSON decoding and body limits.', 'Clean error recovery and safe shutdown.', 'Foreign keys and checks at DB edge.'] },
    { title: 'Fast Java 21 Services', icon: 'java', flow: [['Angular', 'Web'], ['Java 21', 'Threads'], ['MinIO S3', 'Files']], pts: ['Virtual threads handle heavy I/O cheaply.', 'Rotated refresh tokens track device sessions.', 'Files upload straight to S3 storage.'] },
    { title: 'Offline-First Mobile', icon: 'flutter', flow: [['Flutter', 'Edit'], ['SQLite', 'Queue'], ['REST', 'Sync']], pts: ['Writes save locally before UI confirms.', 'Version checks stop silent data loss.', 'Per-user keys keep shared phones isolated.'] },
    { title: 'Fast SQL & Caching', icon: 'postgres', flow: [['API', 'Read'], ['Redis', 'Cache'], ['Postgres', 'Index']], pts: ['Index equality columns before sort columns.', 'Cache hot reads safely in Redis.', 'Use transactions for balance/stock writes.'] },
    { title: 'Clean Flutter State', icon: 'dart', flow: [['Dio', 'API'], ['Riverpod', 'State'], ['Flutter', 'Screen']], pts: ['Pick Provider, Riverpod, or BLoC by size.', 'Centralize timeouts and friendly error text.', 'Keep heavy PDF exports off UI thread.'] },
    { title: 'Defense-in-Depth Auth', icon: 'security', flow: [['JWT', 'Auth'], ['Rules', 'RBAC'], ['Redis', 'Replay']], pts: ['Enforce Firestore and Storage rules server-side.', 'Hash passwords with bcrypt and validate JWT.', 'Deduplicate webhooks using Idempotency Keys.'] },
  ];

  const QA_TOPIC_MAP = ['Offline', 'API', 'Database', 'API', 'Security', 'API', 'API', 'Database'];
  const ORBIT_ITEMS = [
    { pos: 'p1', label: 'Flutter' },
    { pos: 'p2', label: 'Go' },
    { pos: 'p3', label: 'Java 21' },
    { pos: 'p4', label: 'Angular' },
  ];
  const RIBBON_ITEMS = [
    'Flutter', 'Dart', 'Go 1.24', 'Java 21', 'Angular 21', 'TypeScript',
    'PostgreSQL', 'Redis', 'MongoDB', 'Node.js', 'Firebase', 'Docker', 'MinIO S3', 'Git',
  ];

  function projectBucket(p) {
    const d = String(p.domain || '').toLowerCase();
    const r = String(p.role || '').toLowerCase();
    const t = String(p.title || '').toLowerCase();
    const st = (p.stack || []).join(' ').toLowerCase();
    if (d.includes('web') || (st.includes('angular') && !st.includes('spring') && !st.includes('flutter'))) return 'Web';
    if (r.includes('backend engineer') && !r.includes('mobile')) return 'Backend';
    if (r.includes('full-stack') || (r.includes('mobile') && r.includes('backend'))) return 'Full-Stack';
    if (st.includes('flutter') || r.includes('android') || t.includes('mobile')) return 'Mobile';
    return 'Full-Stack';
  }

  function renderFlowNodes(nodes) {
    const conn = '<svg class="f-conn" viewBox="0 0 24 12" aria-hidden="true"><line class="flow-dash" x1="1" y1="6" x2="19" y2="6"/><polyline points="16 2.5 20.5 6 16 9.5" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    return nodes.map(([logoKey, text], i) => `${i > 0 ? conn : ''}<span class="f-node">${techLogo(logoKey)}${esc(text)}</span>`).join('');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('execToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function moveGlider(glider, activeEl) {
    if (!glider || !activeEl) return;
    glider.style.width = `${activeEl.offsetWidth}px`;
    glider.style.transform = `translate3d(${activeEl.offsetLeft - 3}px, 0, 0)`;
  }

  function bindSpotlightsAndTilt(scope = document) {
    if (prefersReduced) return;
    scope.querySelectorAll('.spot-card').forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = '1';
      let raf = 0;
      const tiltable = canTilt && card.classList.contains('tilt-card');
      card.addEventListener('pointermove', (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          const px = e.clientX - r.left;
          const py = e.clientY - r.top;
          card.style.setProperty('--mx', `${px}px`);
          card.style.setProperty('--my', `${py}px`);
          if (tiltable) {
            const rx = ((py / r.height) - 0.5) * -4.2;
            const ry = ((px / r.width) - 0.5) * 4.2;
            card.style.transform = `perspective(920px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
          }
          raf = 0;
        });
      });
      if (tiltable) {
        card.addEventListener('pointerleave', () => { card.style.transform = ''; });
      }
    });
  }

  function observeReveals(scope = document) {
    const els = Array.from(scope.querySelectorAll('.reveal-head, .reveal-item, .domain-meter')).filter(
      (el) => !el.classList.contains('in-view')
    );
    if (!els.length) return;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); }
      }),
      { threshold: 0.05, rootMargin: '0px 0px -18px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  function initWordRotator() {
    const el = document.getElementById('wordRotator');
    if (!el || prefersReduced) return;
    const words = ['mobile apps.', 'web portals.', 'backend APIs.'];
    let i = 0;
    setInterval(() => {
      el.classList.add('swap');
      setTimeout(() => {
        i = (i + 1) % words.length;
        el.textContent = words[i];
        el.classList.remove('swap');
      }, 280);
    }, 2900);
  }

  function runCounters() {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count || 0);
      if (prefersReduced || target <= 0) { el.textContent = String(target); return; }
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / 850);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function initTheme() {
    const btn = document.getElementById('themeToggle');
    const meta = document.querySelector('meta[name="theme-color"]');
    function apply(dark) {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      meta?.setAttribute('content', dark ? '#080d16' : '#f5f8fc');
      try { localStorage.setItem('executive_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((el) => { el.textContent = dark ? 'Dark' : 'Light'; });
      btn?.setAttribute('aria-pressed', String(dark));
      btn?.setAttribute('aria-label', `Switch to ${dark ? 'Light' : 'Dark'} theme`);
    }
    apply(document.documentElement.getAttribute('data-theme') === 'dark');
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }

  function renderHeroAndBanner() {
    const orbit = document.getElementById('orbitBadges');
    if (orbit) orbit.innerHTML = ORBIT_ITEMS.map((b) => `<span class="orbit-chip ${b.pos}">${techLogo(b.label)}<span>${esc(b.label)}</span></span>`).join('');
    const track = document.getElementById('ribbonTrack');
    if (track) {
      const pills = RIBBON_ITEMS.map((t) => `<span class="ribbon-pill">${techLogo(t)}${esc(t)}</span>`).join('');
      track.innerHTML = pills + pills;
    }
    const vbFlow = document.getElementById('vbFlow');
    if (vbFlow) vbFlow.innerHTML = renderFlowNodes([['Flutter', 'App'], ['Angular', 'Web'], ['Go', 'APIs'], ['Postgres', 'Data']]);
  }

  let applyRepoFilterExternal = () => {};
  let applyProjectFilterExternal = () => {};

  function renderSkills() {
    const mount = document.getElementById('execSkills');
    const meter = document.getElementById('domainMeter');
    const logoWall = document.getElementById('logoWall');
    const skills = D.skills || [];
    if (!mount) return;
    const totalTools = skills.reduce((sum, s) => sum + s.items.length, 0);

    if (meter) {
      meter.innerHTML =
        `<div class="meter-bar">` +
        skills.map((sk, i) => `<div class="meter-seg" style="width:${(sk.items.length / totalTools) * 100}%;background:${DOMAIN_COLORS[i % DOMAIN_COLORS.length]};"></div>`).join('') +
        `</div><div class="meter-legend">` +
        skills.map((sk, i) => `<span class="meter-leg-item"><i style="background:${DOMAIN_COLORS[i % DOMAIN_COLORS.length]}"></i>${esc(sk.domain)} (${sk.items.length})</span>`).join('') +
        `</div>`;
    }

    mount.innerHTML = skills
      .map(
        (sk, idx) =>
          `<article class="skill-card spot-card reveal-item" style="--rd:${idx * 55}ms;">` +
          `  <div class="skill-card-head">` +
          `    <div class="skill-title-wrap"><span class="skill-ico" aria-hidden="true">${DOMAIN_ICONS[idx % DOMAIN_ICONS.length]}</span><h3>${esc(sk.domain)}</h3></div>` +
          `    <span class="skill-count">${sk.items.length} tools</span>` +
          `  </div>` +
          `  <p>${esc(SIMPLE_SKILL_NOTE[sk.domain] || sk.note)}</p>` +
          `  <div class="tag-row">${sk.items.map((it) => `<button type="button" class="tag" data-skill-q="${esc(it)}" title="Find repos using ${esc(it)}">${techLogo(it)}<span>${esc(it)}</span></button>`).join('')}</div>` +
          `</article>`
      )
      .join('');

    if (logoWall) {
      logoWall.innerHTML = CORE_LOGOS.map(
        (c, idx) =>
          `<button type="button" class="core-tile spot-card tilt-card" data-skill-q="${esc(c.q)}" style="--rd:${idx * 30}ms;">` +
          `  ${techLogo(c.name, true)}` +
          `  <strong>${esc(c.name)}</strong>` +
          `  <small>${esc(c.sub)}</small>` +
          `</button>`
      ).join('');
      bindSpotlightsAndTilt(logoWall);
    }

    [mount, logoWall].filter(Boolean).forEach((box) => {
      box.querySelectorAll('[data-skill-q]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const term = btn.dataset.skillQ.split('(')[0].trim().replace(/\s+\d+(\.\d+)?$/i, '').split('/')[0].trim();
          applyRepoFilterExternal(term);
          document.getElementById('know-repos')?.scrollIntoView({ behavior: 'smooth' });
          showToast(`Showing repos using "${term}"`);
        });
      });
    });

    const viewTabs = Array.from(document.querySelectorAll('[data-sview]'));
    const glider = document.getElementById('skillGlider');
    const areasPane = document.getElementById('skillAreasPane');
    const logosPane = document.getElementById('skillLogosPane');
    viewTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.sview;
        viewTabs.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.sview === v)));
        moveGlider(glider, btn);
        if (areasPane) areasPane.hidden = v !== 'areas';
        if (logosPane) logosPane.hidden = v !== 'logos';
      });
    });
    requestAnimationFrame(() => moveGlider(glider, viewTabs[0]));
    window.addEventListener('resize', () => moveGlider(glider, viewTabs.find((b) => b.getAttribute('aria-selected') === 'true') || viewTabs[0]));

    const cntEl = document.getElementById('cntSkills');
    if (cntEl) cntEl.dataset.count = String(skills.length);
    bindSpotlightsAndTilt(mount);
    observeReveals(mount);
  }

  /* Lightbox preview */
  function openLightbox(src, alt) {
    const lb = document.getElementById('imgLightbox');
    const img = document.getElementById('lbImg');
    const cap = document.getElementById('lbCap');
    if (!lb || !img) return;
    img.src = src;
    img.alt = alt;
    if (cap) cap.textContent = alt;
    lb.hidden = false;
  }
  function closeLightbox() {
    const lb = document.getElementById('imgLightbox');
    const img = document.getElementById('lbImg');
    if (lb) lb.hidden = true;
    img?.removeAttribute('src');
  }

  let lastTrigger = null;
  function openCaseDrawer(pr, triggerBtn) {
    const scrim = document.getElementById('caseDrawer');
    const body = document.getElementById('drawerBody');
    if (!scrim || !body) return;
    lastTrigger = triggerBtn || null;
    const media = PROJECT_MEDIA[pr.num] || { img: '', flow: [], result: pr.outcome };
    const brief = CASE_BRIEFS[pr.num] || { problem: pr.summary, approach: [pr.summary] };

    document.getElementById('drawerKicker').textContent = `#${pr.num} · ${pr.domain} · ${pr.year}`;
    document.getElementById('drawerTitle').textContent = pr.title;
    document.getElementById('drawerRole').textContent = pr.role;

    body.innerHTML =
      (media.img ? `<button type="button" class="dr-img-btn" id="drZoomBtn" title="Click to enlarge"><img src="${esc(media.img)}" alt="${esc(pr.title)} diagram"/></button>` : '') +
      `<div class="dr-block"><h4>How It Flows</h4><div class="dr-flow">${renderFlowNodes(media.flow)}</div></div>` +
      `<div class="dr-block"><h4>The Problem</h4><p>${esc(brief.problem)}</p></div>` +
      `<div class="dr-block"><h4>How I Built It</h4><ul class="dr-list">${brief.approach.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul></div>` +
      `<div class="dr-block"><h4>Tools Used</h4><div class="tag-row">${pr.stack.map((st) => `<span class="tag">${techLogo(st)}<span>${esc(st)}</span></span>`).join('')}</div></div>` +
      `<div class="dr-block"><h4>Key Result</h4><div class="dr-outcome">✓ ${esc(pr.outcome)}</div></div>` +
      `<a class="dr-cta" href="${esc(pr.repo)}" target="_blank" rel="noopener noreferrer">${pr.repo.includes('github.com/Santo-Sandy/') ? 'Open Code on GitHub ↗' : 'View GitHub Profile ↗'}</a>`;

    document.getElementById('drZoomBtn')?.addEventListener('click', () => openLightbox(media.img, `${pr.title} — Visual Architecture`));

    scrim.hidden = false;
    document.body.classList.add('drawer-open');
    requestAnimationFrame(() => scrim.classList.add('is-open'));
    setTimeout(() => document.getElementById('drawerClose')?.focus(), 80);
  }

  function closeCaseDrawer() {
    const scrim = document.getElementById('caseDrawer');
    if (!scrim || scrim.hidden) return;
    scrim.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    setTimeout(() => { scrim.hidden = true; lastTrigger?.focus(); }, 300);
  }

  function renderProjects() {
    const projects = (D.projects || []).map((p) => ({ ...p, bucket: projectBucket(p) }));
    const mount = document.getElementById('execProjects');
    const filterBar = document.getElementById('projFilters');
    const glider = document.getElementById('projGlider');
    if (!mount || !filterBar) return;

    const cats = ['All', 'Mobile', 'Backend', 'Full-Stack', 'Web'].filter((c) => c === 'All' || projects.some((p) => p.bucket === c));
    let active = 'All';

    function draw() {
      const shown = active === 'All' ? projects : projects.filter((p) => p.bucket === active);
      mount.innerHTML = shown
        .map((pr, idx) => {
          const media = PROJECT_MEDIA[pr.num] || { img: 'images/01-fieldsync.jpg', easy: pr.summary, result: pr.outcome, flow: [] };
          return (
            `<article class="proj-card spot-card tilt-card" style="--rd:${idx * 45}ms;">` +
            `  <div class="proj-art-wrap shimmer-wrap">` +
            `    <img class="proj-art" src="${esc(media.img)}" alt="${esc(pr.title)} illustration" loading="lazy"/>` +
            `    <span class="proj-art-badge">#${esc(pr.num)} · ${esc(pr.bucket)}</span>` +
            `    <span class="proj-art-year">${esc(pr.year)}</span>` +
            `  </div>` +
            `  <div class="proj-flow-strip" aria-label="Architecture flow">${renderFlowNodes(media.flow)}</div>` +
            `  <div class="proj-body">` +
            `    <h3>${esc(pr.title)}</h3>` +
            `    <p class="proj-easy">${esc(media.easy)}</p>` +
            `    <div class="tag-row">${pr.stack.slice(0, 4).map((st) => `<span class="tag">${techLogo(st)}<span>${esc(st)}</span></span>`).join('')}</div>` +
            `    <span class="proj-result">✓ ${esc(media.result)}</span>` +
            `    <div class="proj-foot">` +
            `      <button type="button" class="brief-btn" data-brief="${esc(pr.num)}">Read More →</button>` +
            `      <a class="proj-link" href="${esc(pr.repo)}" target="_blank" rel="noopener noreferrer">${pr.repo.includes('github.com/Santo-Sandy/') ? 'Source Repo ↗' : 'GitHub ↗'}</a>` +
            `    </div>` +
            `  </div>` +
            `</article>`
          );
        })
        .join('');

      mount.querySelectorAll('[data-brief]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = projects.find((x) => x.num === btn.dataset.brief);
          if (found) openCaseDrawer(found, btn);
        });
      });
      bindSpotlightsAndTilt(mount);
    }

    filterBar.insertAdjacentHTML(
      'beforeend',
      cats.map((c) => {
        const n = c === 'All' ? projects.length : projects.filter((p) => p.bucket === c).length;
        return `<button type="button" role="tab" class="filter-btn" data-cat="${esc(c)}" aria-selected="${c === 'All'}">${esc(c)} (${n})</button>`;
      }).join('')
    );

    const fButtons = Array.from(filterBar.querySelectorAll('.filter-btn'));
    const pickCat = (cat) => {
      active = cat;
      const target = fButtons.find((b) => b.dataset.cat === active) || fButtons[0];
      fButtons.forEach((b) => b.setAttribute('aria-selected', String(b === target)));
      moveGlider(glider, target);
      draw();
    };
    fButtons.forEach((btn) => btn.addEventListener('click', () => pickCat(btn.dataset.cat)));
    applyProjectFilterExternal = pickCat;

    document.querySelectorAll('[data-pillar-filter]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        pickCat(el.dataset.pillarFilter);
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    const cntEl = document.getElementById('cntProjects');
    if (cntEl) cntEl.dataset.count = String(projects.length);
    draw();
    requestAnimationFrame(() => moveGlider(glider, fButtons[0]));
    window.addEventListener('resize', () => moveGlider(glider, fButtons.find((b) => b.dataset.cat === active) || fButtons[0]));
  }

  function renderKnowledge() {
    const repos = D.githubRepos || [];
    const qa = D.interviewQA || [];

    const repoMount = document.getElementById('execRepos');
    const emptyMsg = document.getElementById('repoEmpty');
    const search = document.getElementById('repoSearch');
    const clearBtn = document.getElementById('repoClear');
    const countLabel = document.getElementById('repoCountLabel');
    const chipWrap = document.getElementById('repoStackChips');

    const QUICK = ['All', 'Go', 'Flutter', 'Java', 'Angular', 'Firebase', 'PHP'];

    function drawRepos(q) {
      if (!repoMount) return;
      const needle = String(q ?? '').trim().toLowerCase();
      if (clearBtn) clearBtn.hidden = !needle;
      const list = needle
        ? repos.filter((r) => `${r.name} ${r.lang} ${r.category} ${r.detail} ${SIMPLE_REPO_COPY[r.name] || ''}`.toLowerCase().includes(needle))
        : repos;

      repoMount.innerHTML = list
        .map(
          (r, idx) =>
            `<article class="repo-card spot-card" style="--rd:${Math.min(idx * 24, 180)}ms;--lang-c:${langAccentColor(r.lang)};">` +
            `  <div class="repo-top">` +
            `    <div class="repo-id">${techLogo(r.lang)}<a class="repo-name" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)} ↗</a></div>` +
            `    <span class="repo-lang">${esc(r.lang)}</span>` +
            `  </div>` +
            `  <p>${esc(SIMPLE_REPO_COPY[r.name] || r.detail)}</p>` +
            `  <div class="repo-foot"><span class="repo-cat">${esc(r.category)}</span><a class="repo-ext" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">View Code →</a></div>` +
            `</article>`
        )
        .join('');

      if (emptyMsg) emptyMsg.hidden = list.length > 0;
      if (countLabel) countLabel.textContent = `Showing ${list.length} of ${repos.length}`;
      bindSpotlightsAndTilt(repoMount);
    }

    if (chipWrap) {
      chipWrap.innerHTML = QUICK.map((c) => `<button type="button" class="q-chip${c === 'All' ? ' active' : ''}" data-qchip="${esc(c)}">${c === 'All' ? '' : techLogo(c)}<span>${esc(c)}</span></button>`).join('');
      const chips = Array.from(chipWrap.querySelectorAll('.q-chip'));
      const syncChips = (val) => chips.forEach((b) => b.classList.toggle('active', b.dataset.qchip.toLowerCase() === (val || 'all').toLowerCase()));
      chips.forEach((b) => b.addEventListener('click', () => {
        const q = b.dataset.qchip === 'All' ? '' : b.dataset.qchip;
        if (search) search.value = q;
        syncChips(b.dataset.qchip);
        drawRepos(q);
      }));
      applyRepoFilterExternal = (term) => { setKnowledgeTab('all'); if (search) search.value = term; syncChips(term); drawRepos(term); };
      search?.addEventListener('input', () => { syncChips(search.value.trim() || 'All'); drawRepos(search.value); });
      clearBtn?.addEventListener('click', () => { if (search) search.value = ''; syncChips('All'); drawRepos(''); search?.focus(); });
    }
    drawRepos('');

    const archMount = document.getElementById('execArch');
    if (archMount) {
      archMount.innerHTML = SIMPLE_PATTERNS.map(
        (a, idx) =>
          `<article class="arch-card spot-card reveal-item" style="--rd:${idx * 50}ms;">` +
          `  <div class="arch-top"><span class="arch-code">0${idx + 1} · PATTERN</span><span class="arch-ico">${techLogo(a.icon)}</span></div>` +
          `  <h4>${esc(a.title)}</h4>` +
          `  <div class="arch-mini-flow">${renderFlowNodes(a.flow)}</div>` +
          `  <ul>${a.pts.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>` +
          `</article>`
      ).join('');
      bindSpotlightsAndTilt(archMount);
      observeReveals(archMount);
    }

    /* Q&A with topic filters */
    const qaMount = document.getElementById('execQa');
    const qaTopics = document.getElementById('qaTopicChips');
    const qaToggleAll = document.getElementById('qaToggleAll');
    const taggedQa = qa.map((item, idx) => ({ ...item, idx, topic: QA_TOPIC_MAP[idx] || 'API' }));
    let curTopic = 'All';

    function drawQa() {
      if (!qaMount) return;
      const list = curTopic === 'All' ? taggedQa : taggedQa.filter((q) => q.topic === curTopic);
      qaMount.innerHTML = list
        .map(
          (item, i) =>
            `<div class="qa-item" data-open="${i === 0 ? 'true' : 'false'}" style="--rd:${i * 30}ms;">` +
            `  <button type="button" class="qa-trigger" aria-expanded="${i === 0 ? 'true' : 'false'}">` +
            `    <span class="qa-num">0${item.idx + 1}</span>` +
            `    <span class="qa-q-text">${esc(item.q)}</span>` +
            `    <span class="qa-plus" aria-hidden="true"></span>` +
            `  </button>` +
            `  <div class="qa-panel"><div class="qa-panel-inner"><p>${esc(item.a)}</p></div></div>` +
            `</div>`
        )
        .join('');
      const items = Array.from(qaMount.querySelectorAll('.qa-item'));
      const syncLabel = () => { if (qaToggleAll) qaToggleAll.textContent = items.length && items.every((el) => el.dataset.open === 'true') ? 'Collapse All' : 'Expand All'; };
      items.forEach((it) => {
        const trig = it.querySelector('.qa-trigger');
        trig?.addEventListener('click', () => {
          const open = it.dataset.open === 'true';
          it.dataset.open = String(!open);
          trig.setAttribute('aria-expanded', String(!open));
          syncLabel();
        });
      });
      syncLabel();
    }

    if (qaTopics) {
      const topics = ['All', 'Offline', 'API', 'Database', 'Security'];
      qaTopics.innerHTML = topics.map((t) => `<button type="button" class="q-chip${t === 'All' ? ' active' : ''}" data-qatopic="${t}">${t}</button>`).join('');
      const tBtns = Array.from(qaTopics.querySelectorAll('[data-qatopic]'));
      tBtns.forEach((b) => b.addEventListener('click', () => {
        curTopic = b.dataset.qatopic;
        tBtns.forEach((x) => x.classList.toggle('active', x.dataset.qatopic === curTopic));
        drawQa();
      }));
    }
    qaToggleAll?.addEventListener('click', () => {
      const items = Array.from(qaMount.querySelectorAll('.qa-item'));
      const openAll = !items.every((el) => el.dataset.open === 'true');
      items.forEach((it) => { it.dataset.open = String(openAll); it.querySelector('.qa-trigger')?.setAttribute('aria-expanded', String(openAll)); });
      if (qaToggleAll) qaToggleAll.textContent = openAll ? 'Collapse All' : 'Expand All';
    });
    drawQa();

    const kTabs = Array.from(document.querySelectorAll('[data-ktab]'));
    const kGlider = document.getElementById('knowGlider');
    const kPanels = Array.from(document.querySelectorAll('[data-kpanel]'));
    function setKnowledgeTab(key) {
      kTabs.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.ktab === key)));
      moveGlider(kGlider, kTabs.find((b) => b.dataset.ktab === key) || kTabs[0]);
      kPanels.forEach((panel) => { panel.hidden = key !== 'all' && panel.dataset.kpanel !== key; });
    }
    kTabs.forEach((b) => b.addEventListener('click', () => setKnowledgeTab(b.dataset.ktab)));
    requestAnimationFrame(() => moveGlider(kGlider, kTabs[0]));
    window.addEventListener('resize', () => moveGlider(kGlider, kTabs.find((b) => b.getAttribute('aria-selected') === 'true') || kTabs[0]));

    document.getElementById('cntRepos').textContent = String(repos.length);
    document.getElementById('cntArch').textContent = String(SIMPLE_PATTERNS.length);
    document.getElementById('cntQa').textContent = String(qa.length);
    const hrRepos = document.getElementById('cntHeroRepos');
    const hrArch = document.getElementById('cntHeroArch');
    if (hrRepos) hrRepos.dataset.count = String(repos.length);
    if (hrArch) hrArch.dataset.count = String(SIMPLE_PATTERNS.length);
  }

  function initScrollUi() {
    const nav = document.getElementById('execNav');
    const readBar = document.getElementById('readBar');
    const toTop = document.getElementById('toTopBtn');
    const ringFill = document.getElementById('ringFill');
    const navGlider = document.getElementById('navGlider');
    const orbA = document.getElementById('orbA');
    const orbB = document.getElementById('orbB');
    const navLinks = Array.from(document.querySelectorAll('#navLinks a'));
    const sections = ['skills', 'projects', 'knowledge'].map((id) => document.getElementById(id)).filter(Boolean);
    const CIRC = 106.8;

    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const frac = Math.min(1, y / max);
      if (readBar) readBar.style.width = `${frac * 100}%`;
      if (ringFill) ringFill.style.strokeDashoffset = String(CIRC * (1 - frac));
      if (nav) nav.classList.toggle('scrolled', y > 24);
      if (toTop) toTop.hidden = y < 340;
      if (!prefersReduced) {
        if (orbA) orbA.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
        if (orbB) orbB.style.transform = `translate3d(0, ${(y * -0.06).toFixed(1)}px, 0)`;
      }
      let activeId = 'skills';
      for (const sec of sections) if (y + 180 >= sec.offsetTop) activeId = sec.id;
      navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === activeId));
      moveGlider(navGlider, navLinks.find((a) => a.dataset.nav === activeId));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    requestAnimationFrame(onScroll);
  }

  function boot() {
    initTheme();
    renderHeroAndBanner();
    renderSkills();
    renderProjects();
    renderKnowledge();
    initWordRotator();
    document.getElementById('drawerClose')?.addEventListener('click', closeCaseDrawer);
    document.querySelector('[data-close-drawer]')?.addEventListener('click', closeCaseDrawer);
    document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
    document.getElementById('imgLightbox')?.addEventListener('click', (e) => { if (e.target.id === 'imgLightbox') closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!document.getElementById('imgLightbox')?.hidden) closeLightbox();
        else closeCaseDrawer();
      }
    });
    initScrollUi();
    observeReveals(document);
    runCounters();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
