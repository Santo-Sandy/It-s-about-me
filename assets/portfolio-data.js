/**
 * Canonical portfolio dataset shared across templates so HR and Interview modes
 * stay accurate, grounded in verified GitHub repositories, and consistently
 * scoped to Santhosh G (Santo) — Software Engineer.
 */
(function (global) {
  global.SANTO_DATA = {
    profile: {
      fullName: 'Santhosh G',
      shortName: 'Santo',
      role: 'Software Engineer',
      company: 'Kriyatec',
      location: 'Gummidipoondi, Tamil Nadu 601201, India',
      email: 'slantzer3112@gmail.com',
      phone: '+91 98947 89376',
      phoneHref: 'tel:+919894789376',
      github: 'https://github.com/Santo-Sandy',
      githubHandle: 'github.com/Santo-Sandy',
      linkedin: 'https://www.linkedin.com/in/santhosh-g-584398276',
      linkedinLabel: 'linkedin.com/in/santhosh-g-584398276',
      availability: 'Open to Full-Stack, Flutter Mobile & Backend Engineer roles',
      summary:
        'Software Engineer at Kriyatec with an M.Sc. in Computer Science (84%). I ship production mobile, web, and backend systems across Flutter, Angular 21, Go (Fiber / pgx), Spring Boot 3.3 (Java 21 Virtual Threads), Node.js, .NET Core, PostgreSQL, MongoDB, and Redis — focused on offline-first sync, RBAC API gateways, query tuning (+45% throughput), and lean REST contracts (-35% payload).',
      hrPitch:
        'Product-minded Software Engineer delivering reliable web, mobile, and backend software from requirement to release. Proven measurable outcomes at Kriyatec (+45% API throughput, -35% payload overhead, 99.9% uptime) backed by an M.Sc. in Computer Science (84%) and state-level engineering awards.',
    },

    hrSnapshot: {
      notice: 'Available for Software Engineer opportunities · Immediate / Notice-negotiable',
      focus: ['Full-Stack Delivery', 'Flutter Mobile Apps', 'Go & Java Backends', 'SQL Performance'],
      strengths: [
        { title: 'End-to-End Ownership', text: 'Delivers features across Flutter mobile apps, Angular 21 dashboards, REST/microservice APIs, and SQL databases with minimal handoff friction.' },
        { title: 'Measurable Business Impact', text: 'Improved query and service throughput by 45%, trimmed API payload sizes by 35%, and maintained 99.9% uptime on mission-critical field platforms.' },
        { title: 'Fast Root-Cause Execution', text: '1st Place Inter-College Code Debugging winner — resolves production defects systematically across client state, build tooling, and database layers.' },
      ],
    },

    highlights: [
      { value: '99.9%', label: 'System Uptime', note: 'Production field & API platforms' },
      { value: '+45%', label: 'Throughput Gain', note: 'Go gateway, Redis & SQL indexing' },
      { value: '-35%', label: 'Payload Size', note: 'Lean DTOs & REST contracts' },
      { value: '20+', label: 'Public GitHub Repos', note: 'Go, Java 21, Flutter, Angular 21' },
    ],

    experience: [
      {
        role: 'Software Engineer',
        org: 'Kriyatec · Full-time',
        period: 'Jun 15, 2026 — Present',
        points: [
          'Delivered mission-critical mobile and microservices backend platforms maintaining 99.9% uptime with offline transactional sync and multi-user conflict resolution.',
          'Engineered a Go microservices API Gateway with centralized IAM authentication, Redis token state, and PostgreSQL query tuning boosting throughput by 45%.',
          'Built modular Angular 21 admin panels and scalable Flutter apps with Riverpod, Hive/SQLite offline persistence, dynamic form engines, and REST APIs.',
        ],
        tags: ['Go', 'Flutter', 'Angular 21', 'PostgreSQL', 'Redis', 'Offline-First'],
      },
      {
        role: 'Software Engineering Intern',
        org: 'Kriyatec · ~6 Months',
        period: 'Dec 1, 2025 — May 31, 2026',
        points: [
          'Developed cross-platform mobile components in Flutter and web workflows in Angular integrated with Node.js and .NET Core backend services.',
          'Reduced API response payload sizes by 35%, implemented JWT RBAC authentication, and established repeatable unit testing patterns.',
        ],
        tags: ['Flutter', 'Angular', 'Node.js', '.NET Core', 'JWT RBAC'],
      },
    ],

    education: [
      {
        degree: 'Master of Science in Computer Science (M.Sc. CS)',
        org: 'Postgraduate Degree · 84% Score',
        period: '2024 — 2026',
        detail: 'Focused on distributed architectures, relational database systems, software engineering, and algorithm design.',
      },
      {
        degree: 'Bachelor of Science in Computer Science (B.Sc. CS)',
        org: 'L. N. Government College · University of Madras',
        period: 'Completed Jun 2024',
        detail: 'Won 1st Place in Inter-College Code Debugging and 3rd Place in State-Level Android App Championship (LetsChat).',
      },
    ],

    awards: [
      { rank: '1st Place · Inter-College', title: 'Code Debugging Competition', detail: 'Fast root-cause isolation across algorithmic and syntax debugging rounds.' },
      { rank: '3rd Place · State-Level', title: 'Android App Championship (LetsChat)', detail: 'Built a real-time native Java/XML + Firebase Android messaging application.' },
    ],

    skills: [
      {
        domain: 'Mobile & Offline',
        items: ['Flutter', 'Dart', 'Riverpod', 'BLoC', 'Provider', 'GoRouter', 'Dio', 'Hive DB', 'SQLite', 'Android (Java/XML)', 'iOS'],
        note: 'Transactional local queues, Dio interceptors, biometric auth, dynamic forms, and conflict reconciliation.',
      },
      {
        domain: 'Backend & APIs',
        items: ['Go 1.24 (Fiber v2, pgx/v5)', 'Spring Boot 3.3 (Java 21)', 'Node.js', 'Express.js', '.NET Core', 'REST APIs', 'SSE', 'Microservices', 'JWT RBAC'],
        note: 'Virtual threads, refresh-token rotation, strict JSON decoding, rate limiting, and graceful shutdown.',
      },
      {
        domain: 'Data & Caching',
        items: ['PostgreSQL', 'Redis', 'Bun ORM', 'MongoDB 7', 'MySQL', 'MinIO / S3', 'Firebase Auth', 'Firestore', 'Realtime DB'],
        note: 'Composite B-Tree indexing, ACID isolation, migrations, cache invalidation, and presigned object storage.',
      },
      {
        domain: 'Frontend Web',
        items: ['Angular 21', 'Angular SSR', 'TypeScript', 'RxJS', 'Angular Material', 'Chart.js', 'Formly', 'HTML5', 'CSS3', 'JavaScript ES6+'],
        note: 'Standalone components, SSR with Express, schema-driven reactive forms, and debounced data pipelines.',
      },
      {
        domain: 'Systems, Security & Tooling',
        items: ['Docker Compose', 'Linux', 'Git', 'GitHub', 'Swagger / OpenAPI', 'DBeaver', 'Gradle', 'bcrypt', 'Firestore Rules'],
        note: 'SQL profiling, malware-scan pipelines, audit logging, unit testing, and multi-platform build debugging.',
      },
    ],

    projects: [
      {
        num: '01',
        title: 'FieldSync Mobile Application',
        domain: 'Offline-First',
        year: '2026',
        role: 'Mobile Architect',
        stack: ['Flutter', 'Dart', 'Hive DB', 'SQLite', 'Riverpod', 'REST APIs'],
        summary: 'Enterprise mobile platform operating reliably with zero cell coverage using transactional local queues and multi-user conflict reconciliation.',
        outcome: 'Zero lost field logs across spotty networks',
        repo: 'https://github.com/Santo-Sandy',
      },
      {
        num: '02',
        title: 'FleetMatrix Service Backend',
        domain: 'Microservices',
        year: '2026',
        role: 'Backend Engineer',
        stack: ['Go', 'PostgreSQL', 'Redis', 'Bun ORM', 'JWT RBAC'],
        summary: 'Decoupled Go microservices behind a rate-limited API Gateway uniting IAM, notifications, storage metadata, and Redis read-through caching.',
        outcome: '+45% throughput via SQL + Redis tuning',
        repo: 'https://github.com/Santo-Sandy/access_hub',
      },
      {
        num: '03',
        title: 'AppHub Android Marketplace',
        domain: 'Distributed Platform',
        year: '2026',
        role: 'Full-Stack Engineer',
        stack: ['Java 21', 'Spring Boot 3.3', 'Angular 21', 'MongoDB 7', 'Redis 7.2', 'MinIO S3'],
        summary: 'Modular Android marketplace using Java 21 virtual threads, refresh-token rotation, optimistic locking, APK malware scanning, presigned S3 downloads, and audit logs.',
        outcome: '6-phase platform with OpenAPI & device sessions',
        repo: 'https://github.com/Santo-Sandy/App_Hub',
      },
      {
        num: '04',
        title: 'StoreLink Enterprise Web',
        domain: 'Web Enterprise',
        year: '2026',
        role: 'Full-Stack Developer',
        stack: ['Angular 21', 'SSR / Express', 'Angular Material', 'Chart.js', 'RxJS'],
        summary: 'Role-based administrative portal with Angular SSR, dynamic reactive forms, data visualization charts, and lean REST contracts.',
        outcome: '-35% API payload overhead across workflows',
        repo: 'https://github.com/Santo-Sandy/StoreLink',
      },
      {
        num: '05',
        title: 'FreshHarvest / Hema Fruits',
        domain: 'Quick Commerce',
        year: '2026',
        role: 'Mobile & Backend Engineer',
        stack: ['Flutter', 'Go 1.24', 'Fiber v2', 'MongoDB', 'Firebase Auth', 'FCM'],
        summary: 'End-to-end quick-commerce platform with weight-variant pricing, pincode serviceability, 2-hr delivery slots, OTP confirmation, and 24-hr perishable return flow.',
        outcome: 'Paired Go Fiber API + Flutter client',
        repo: 'https://github.com/Santo-Sandy/hema-fruits-go',
      },
      {
        num: '06',
        title: 'AgriMart / CMP Marketplace',
        domain: 'B2B/B2C Platform',
        year: '2026',
        role: 'Full-Stack Engineer',
        stack: ['Flutter', 'Angular 21', 'Node.js', 'Express.js', 'PostgreSQL'],
        summary: 'Buyer & merchant ecosystem featuring SSO login, account switching, subscription plans, RCN requirement forms, and transactional inventory workflows.',
        outcome: 'Unified buyer & merchant order pipeline',
        repo: 'https://github.com/Santo-Sandy/cmp',
      },
      {
        num: '07',
        title: 'ID Card Batch Generator',
        domain: 'Automation',
        year: '2026',
        role: 'Creator & Developer',
        stack: ['Flutter', 'Riverpod', 'excel', 'pdf', 'qr_flutter', 'flip_card'],
        summary: 'Parses Excel spreadsheets into validated student/teacher models with interactive flip-card previews, QR codes, and batch PDF/image exports.',
        outcome: 'Eliminates manual per-card layout work',
        repo: 'https://github.com/Santo-Sandy/idcard',
      },
      {
        num: '08',
        title: 'LetsChat Android Messenger',
        domain: 'Award Winner',
        year: '2024',
        role: 'Android Developer',
        stack: ['Java', 'XML', 'Firebase Auth', 'Realtime DB', 'Storage'],
        summary: 'Native Android real-time chat app with push notifications, media uploads, listener diffs, and built-in offline write queueing.',
        outcome: '3rd Place — State App Championship',
        repo: 'https://github.com/Santo-Sandy/LetsChat',
      },
    ],

    /* Verified GitHub repository deep-dive catalog (Interview Mode) */
    githubRepos: [
      {
        name: 'App_Hub',
        lang: 'Java 21 / Angular 21',
        category: 'Architecture',
        url: 'https://github.com/Santo-Sandy/App_Hub',
        detail: 'Spring Boot 3.3+ virtual threads API with Angular 21 frontend, MongoDB 7, Redis 7.2, MinIO/S3 presigned APK uploads, JwtAuthenticationFilter, RefreshToken rotation, UserSession tracking, AuditLog, MalwareScanService, and idempotent Stripe webhooks.',
      },
      {
        name: 'access_hub',
        lang: 'Go 1.24 / PostgreSQL',
        category: 'Backend',
        url: 'https://github.com/Santo-Sandy/access_hub',
        detail: 'Production Go REST API using pgx/v5, golang-jwt/jwt/v5, bcrypt hashing, SQL migrations (users/tasks with FK cascade & CHECK constraints + tasks_owner_id_idx), strict JSON decoding, body limits, panic recovery, CORS, graceful shutdown, Docker Compose, and unit-tested auth_test.go.',
      },
      {
        name: 'hema-fruits-go',
        lang: 'Go 1.24 / Fiber v2',
        category: 'Backend',
        url: 'https://github.com/Santo-Sandy/hema-fruits-go',
        detail: 'Quick-commerce REST backend (cmd/admin-service) with modular handlers for auth, store catalog, cart/coupons, payments, subscriptions, uploads, and FCM push alerts, plus Dockerfile and render.yaml deployment.',
      },
      {
        name: 'hema-fruits-flutter',
        lang: 'Dart / Flutter',
        category: 'Mobile',
        url: 'https://github.com/Santo-Sandy/hema-fruits-flutter',
        detail: 'Companion mobile storefront with Firebase Auth, Google/Apple Sign-In, FCM notifications, dynamic weight-variant pickers, pincode delivery checks, live order tracking, and 24-hour perishable return submission.',
      },
      {
        name: 'idcard',
        lang: 'Dart / Flutter',
        category: 'Automation',
        url: 'https://github.com/Santo-Sandy/idcard',
        detail: 'Riverpod-based student/teacher ID card generator separating excel_parser.dart, domain models, flip_card previews, qr_flutter generation, image_export.dart, and productionpdf.dart batch rendering.',
      },
      {
        name: 'firebase_circle',
        lang: 'Dart / Firebase',
        category: 'Mobile',
        url: 'https://github.com/Santo-Sandy/firebase_circle',
        detail: 'Community feed demonstrating auth-gated navigation, realtime Cloud Firestore feeds, client image compression + Firebase Storage URLs, foreground FCM handling, and authored firestore.rules / storage.rules.',
      },
      {
        name: 'rest_catalog',
        lang: 'Dart / Flutter',
        category: 'Mobile',
        url: 'https://github.com/Santo-Sandy/rest_catalog',
        detail: 'Dio v5 client with timeouts, interceptors, friendly error mapping, Provider state, infinite pagination + pull-to-refresh, responsive 2/3/4-column grid, retry states, and focused model unit test.',
      },
      {
        name: 'cmp',
        lang: 'Dart / Flutter',
        category: 'Marketplace',
        url: 'https://github.com/Santo-Sandy/cmp',
        detail: 'Dual-persona B2B/B2C agricultural marketplace with SSO login, account switcher, buyer RCN requirement forms, merchant response dashboards, subscription plans, and typed validators/services.',
      },
      {
        name: 'flutter_modules',
        lang: 'Dart / Flutter',
        category: 'Logistics',
        url: 'https://github.com/Santo-Sandy/flutter_modules',
        detail: 'Structured operational UI modules covering depots, hubs, routes, stores, suppliers, and fulfillment progress screens.',
      },
      {
        name: 'StoreLink',
        lang: 'TypeScript / Angular 21',
        category: 'Frontend',
        url: 'https://github.com/Santo-Sandy/StoreLink',
        detail: 'Angular 21 enterprise web app with @angular/ssr + Express server rendering, Angular Material/CDK, RxJS state pipelines, and Chart.js / ng2-charts analytics.',
      },
      {
        name: 'Store-link-web',
        lang: 'Flutter Web',
        category: 'Web Build',
        url: 'https://github.com/Santo-Sandy/Store-link-web',
        detail: 'Compiled Flutter Web distribution showcasing service worker caching, manifest setup, and cross-platform web deployment.',
      },
      {
        name: 'trainx',
        lang: 'Dart / Flutter',
        category: 'R&D',
        url: 'https://github.com/Santo-Sandy/trainx',
        detail: 'Multi-pattern Flutter engineering lab comparing flutter_bloc, Provider, GoRouter, Dio, Hive local persistence, API forms, and native camera integration.',
      },
      {
        name: 'TESM & GASCRKNagar',
        lang: 'TypeScript / Angular 21',
        category: 'Frontend',
        url: 'https://github.com/Santo-Sandy/TESM',
        detail: 'Clean Angular 21 + RxJS web applications exploring modular routing, strict TypeScript configs, and component architecture.',
      },
      {
        name: 'E-com',
        lang: 'PHP / MySQL',
        category: 'Relational DB',
        url: 'https://github.com/Santo-Sandy/E-com',
        detail: 'Full e-commerce workflow with database.sql schema, login/register sessions, product catalog, cart, checkout, payment flow, and admin management.',
      },
    ],

    /* Deep system design & architecture notes shown in Interview Mode */
    architectureDeepDives: [
      {
        title: '01 · Go Production API Hardening (access_hub)',
        repo: 'access_hub',
        summary: 'Layered HTTP middleware and explicit resource controls without heavyweight magic.',
        points: [
          'Strict JSON decoding + request body size caps prevent unbounded memory spikes and silent unknown-field drift.',
          'Middleware chain enforces CORS, structured request logging, panic recovery returning clean JSON errors, and graceful OS-signal shutdown.',
          'PostgreSQL schema uses BIGSERIAL PKs, ON DELETE CASCADE FKs, CHECK constraints on roles & title length (1..200), and tasks_owner_id_idx for tenant-scoped queries.',
        ],
      },
      {
        title: '02 · Java 21 Virtual Threads & Secure Releases (App_Hub)',
        repo: 'App_Hub',
        summary: 'Modern Spring Boot 3.3+ marketplace architecture separating control plane from binary storage.',
        points: [
          'Virtual threads handle blocking I/O (MongoDB, Redis, MinIO checks, SSE streams) cheaply without exhausting OS thread pools.',
          'Security flow combines JwtAuthenticationFilter, RefreshToken rotation, UserSession device tracking, and AuditLog outcomes.',
          'APK artifacts upload via presigned MinIO/S3 URLs, pass MalwareScanService, and stay immutable per release — keeping API servers stateless and lean.',
        ],
      },
      {
        title: '03 · Offline-First Transactional Sync (FieldSync)',
        repo: 'FieldSync',
        summary: 'Local-first mobile design built for intermittent industrial and agricultural connectivity.',
        points: [
          'Every offline mutation is written to Hive/SQLite as a durable queue record before UI confirmation so app restarts never drop work.',
          'Reconnect dispatcher replays mutations with version checks; divergent revisions trigger deterministic conflict alerts instead of silent overwrites.',
          'Session-scoped storage keys prevent cross-user leakage when multiple supervisors share a single field device.',
        ],
      },
      {
        title: '04 · Database Indexing, ACID & Caching',
        repo: 'FleetMatrix',
        summary: 'Predicting query plans and preventing hot-path bottlenecks before scaling hardware.',
        points: [
          'Composite B-Tree order follows equality predicates first, sort/range column last: (tenant_id, status, created_at DESC) removes in-memory sorts.',
          'Redis cache-aside serves hot read paths (JWT revocation, catalog pages) with scoped TTLs and explicit write invalidation to avoid stale reads.',
          'Financial/inventory mutations rely on PostgreSQL transactions, row checks, or SERIALIZABLE/SELECT FOR UPDATE to eliminate write skew.',
        ],
      },
      {
        title: '05 · Flutter State & Network Discipline',
        repo: 'rest_catalog / idcard / trainx',
        summary: 'Choosing the right state management tool per app complexity rather than dogma.',
        points: [
          'Uses Provider for compact auth + catalog flows (rest_catalog), Riverpod for modular batch pipelines (idcard), and BLoC for explicit event/state transitions (trainx).',
          'Dio interceptors centralize auth headers, connect/receive timeouts, error mapping, and retry-friendly empty/loading/error UI states.',
          'Separates Excel parsing, typed models, widget previews, and PDF/image export pipelines so memory-heavy assets stay isolated.',
        ],
      },
      {
        title: '06 · Auth, Rules & Webhook Reliability',
        repo: 'firebase_circle / App_Hub / hema-fruits-go',
        summary: 'Defense-in-depth across client rules, gateway verification, and async event replay.',
        points: [
          'Pairs Firebase Auth with explicit firestore.rules and storage.rules instead of trusting client-side route guards alone.',
          'Uses bcrypt password hashing, HMAC-SHA256 JWTs with issuer & expiry validation, and role CHECK constraints at the database edge.',
          'Webhook handlers apply Idempotency-Key deduplication (Redis SET NX EX) and dead-letter queues with exponential backoff on poison payloads.',
        ],
      },
    ],

    /* Practical interview Q&A grounded in actual repos */
    interviewQA: [
      {
        q: 'How do you handle two supervisors editing the same record while offline?',
        a: 'In FieldSync, offline mutations persist durably in Hive/SQLite with a client operation ID and base server version. On reconnect, the Go API checks the current authoritative version inside a transaction: matching versions commit cleanly, while divergent revisions return a structured conflict payload so the app alerts the supervisor and cleans invalidated local records deterministically rather than silently doing last-write-wins.',
      },
      {
        q: 'Why choose Go 1.24 with pgx/v5 in access_hub vs Fiber v2 + MongoDB in hema-fruits-go?',
        a: 'access_hub models strict ownership, CHECK constraints, and foreign-key cascades — PostgreSQL with pgx/v5 gives predictable pooled connections and compile-safe SQL control with minimal dependencies. hema-fruits-go handles flexible quick-commerce catalog variants (250g/500g/1kg, organic tags, dynamic promo banners), where Fiber v2 + MongoDB speeds iteration on document-shaped catalog reads.',
      },
      {
        q: 'What makes composite B-Tree column ordering matter in PostgreSQL?',
        a: 'B-Trees are ordered lexicographically by leading columns. Putting equality filters (tenant_id, status) before the range/ORDER BY column (created_at DESC) lets Postgres jump directly to the matching leaf slice and read rows pre-sorted — turning a 100k-row Seq Scan (thousands of buffer pages) into an Index Scan reading a handful of pages with no in-memory sort.',
      },
      {
        q: 'Why Java 21 virtual threads in App_Hub instead of scaling traditional thread pools?',
        a: 'AppHub is heavily I/O-bound (MongoDB, Redis, MinIO presigned checks, SSE event streams). Virtual threads decouple application concurrency from expensive OS carrier threads, letting blocking Spring controllers scale cleanly with simpler stack traces and straightforward debugging compared to rewriting every service in fully reactive chains.',
      },
      {
        q: 'How do you secure JWT authentication beyond verifying the signature?',
        a: 'Validate issuer (iss), expiry (exp), and signing algorithm explicitly; hash passwords with bcrypt; use short-lived access tokens paired with rotated refresh tokens persisted per device session (App_Hub RefreshToken + UserSession); check role claims server-side on every protected route; and keep a revocation set in Redis for immediate logout/compromise response.',
      },
      {
        q: 'How do you prevent duplicate side effects on payment or dispatch webhooks?',
        a: 'Require an Idempotency-Key per event and atomically claim it using Redis SET NX EX (or a UNIQUE constraint in Postgres). Duplicate retries short-circuit with HTTP 200 and the cached outcome, while transient failures retry with exponential backoff (2^attempt sec) and persistent poison messages land in a dead-letter queue for inspection and safe replay.',
      },
      {
        q: 'How do you prevent stale UI or wasted requests in Angular 21 and Flutter?',
        a: 'In Angular (StoreLink), use RxJS debounceTime, distinctUntilChanged, and switchMap so rapid keystrokes cancel in-flight requests, plus typed Reactive Forms and SSR for faster first paint. In Flutter (rest_catalog / idcard), configure Dio timeouts/interceptors, guard async state updates, paginate lists, and separate parsing/export logic from widget rebuild trees.',
      },
      {
        q: 'What is the difference between REPEATABLE READ and SERIALIZABLE in PostgreSQL?',
        a: 'REPEATABLE READ pins an MVCC snapshot preventing dirty, non-repeatable, and phantom reads, but two concurrent transactions can still commit a write skew anomaly (reading disjoint overlapping invariants before writing different rows). SERIALIZABLE adds SSI (Serializable Snapshot Isolation) tracking read/write antidependencies and aborts one conflicting transaction with SQLSTATE 40001 so the app retries cleanly.',
      },
    ],
  };
})(window);
