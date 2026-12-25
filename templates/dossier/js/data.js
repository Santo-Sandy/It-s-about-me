/**
 * Centralized dossier data for Santo — dual-lens copy (Recruiter / Architect),
 * 8 system dossiers with Architecture Decision Records & interactive topologies,
 * Capability Matrix backed by production proof, and chronological Career Ledger.
 */
(function (global) {
  const Dossier = (global.Dossier = global.Dossier || {});

  Dossier.data = {
    profile: {
      fullName: 'Santhosh G',
      shortName: 'Santo',
      role: 'Junior Software Engineer',
      company: 'Kriyatec',
      location: 'Gummidipoondi, Tamil Nadu, India',
      email: 'slantzer3112@gmail.com',
      phone: '+91 98947 89376',
      phoneHref: 'tel:+919894789376',
      github: 'https://github.com/Santo-Sandy',
      linkedin: 'https://www.linkedin.com/in/santhosh-g-584398276',
      availability: 'Open to Junior Full-Stack, Mobile & Backend roles',
    },

    lenses: {
      recruiter: {
        ref: 'DOSSIER // EXECUTIVE SUMMARY',
        headline: 'Shipping reliable mobile, web, and backend systems at scale.',
        headlineAccent: 'at scale.',
        copy:
          'Junior Software Engineer at Kriyatec with an M.Sc. in Computer Science (84%). I deliver end-to-end products across Flutter, Angular 21, Go microservices, Node.js, .NET Core, PostgreSQL, and Redis—focused on uptime, faster APIs, and field-ready software that teams depend on.',
        proof: [
          { val: '99.9%', label: 'System Uptime', note: 'Mission-critical field & API platforms' },
          { val: '+45%', label: 'Throughput Gain', note: 'Go gateway, Redis & SQL tuning' },
          { val: '-35%', label: 'Payload Size', note: 'Lean REST contracts & serialization' },
          { val: '84%', label: 'M.Sc. CS Score', note: 'Postgraduate distinction (2024–2026)' },
        ],
        pillars: [
          {
            num: '01',
            title: 'End-to-End Ownership',
            text: 'Moves cleanly from Flutter mobile UI and Angular admin workflows to Go microservices, SQL schema design, and deployment.',
          },
          {
            num: '02',
            title: 'Measurable Performance',
            text: 'Track record of cutting payload sizes by 35% and accelerating relational query throughput by 45% in production workloads.',
          },
          {
            num: '03',
            title: 'Root-Cause Reliability',
            text: 'Traces defects across client state, build tooling, API gateways, and database layers to ship lasting fixes instead of patches.',
          },
        ],
      },
      architect: {
        ref: 'DOSSIER // SYSTEM ARCHITECTURE',
        headline: 'Distributed systems, built to stay consistent offline.',
        headlineAccent: 'consistent offline.',
        copy:
          'Specializing in local-first mobile sync engines, transactional conflict reconciliation, Go API gateways with centralized IAM/RBAC, Redis cache invalidation strategies, and normalized PostgreSQL schemas engineered for predictable latency under intermittent networks.',
        proof: [
          { val: 'WAL / Tx', label: 'Offline Storage', note: 'Transactional Hive/SQLite action queues' },
          { val: 'RBAC', label: 'Gateway Security', note: 'Centralized JWT IAM & rate limiting' },
          { val: 'Bun ORM', label: 'Query Layer', note: 'Indexed PostgreSQL + Redis read-through' },
          { val: '0→N', label: 'Dynamic Flows', note: 'Schema-driven forms & client routing' },
        ],
        pillars: [
          {
            num: '01',
            title: 'Local-First Reconciliation',
            text: 'Queues offline mutations inside local transactional storage, detects divergent server revisions on reconnect, and surfaces deterministic conflict resolution.',
          },
          {
            num: '02',
            title: 'Service-Oriented Gateways',
            text: 'Decoupled Go microservices fronted by a rate-limited API Gateway enforcing token validation, connection pooling, and clean domain boundaries.',
          },
          {
            num: '03',
            title: 'Schema-Driven Clients',
            text: 'Dynamic form renderers, typed state graphs (Riverpod / RxJS), and contract-first REST endpoints minimize hardcoded workflow drift.',
          },
        ],
      },
    },

    systems: [
      {
        id: 'fieldsync',
        num: '01',
        title: 'FieldSync Mobile Application',
        domain: 'Offline-First',
        filterKeys: ['offline', 'mobile'],
        year: '2026',
        stack: ['Flutter', 'Dart', 'Hive DB', 'SQLite', 'Riverpod', 'REST APIs'],
        shortRecruiter: 'Enterprise mobile platform built to run without cell service and sync safely later.',
        shortArchitect: 'Transactional offline mutation queue with multi-user conflict reconciliation.',
        role: 'Lead Mobile Architect',
        outcome: 'Zero lost field logs across spotty networks',
        repo: 'https://github.com/Santo-Sandy',
        context:
          'Field supervisors in remote agricultural and industrial zones needed to assign operations, record sign-ins, and submit dynamic multi-step forms with zero or intermittent cellular connectivity.',
        problem:
          'Supervisor A assigns Resource X to Zone A offline while Supervisor B assigns Resource X to Zone B offline. Upon reconnect, concurrent queued mutations collide against authoritative server state.',
        decisions: [
          {
            title: 'ADR-01: Local Transactional Queue over Optimistic-Only Memory',
            detail: 'Persist every offline action as an immutable local transaction record (Hive/SQLite) before UI confirmation so app restarts never drop pending writes.',
          },
          {
            title: 'ADR-02: Explicit Authoritative Conflict Detection',
            detail: 'Reconcile queued logs against server version checks, alert supervisors when concurrent mutations collide, and purge invalidated local records deterministically.',
          },
          {
            title: 'ADR-03: Account-Switch State Isolation',
            detail: 'Scope local storage keys and Riverpod containers by active session ID to prevent cross-user data leakage on shared field devices.',
          },
        ],
        topology: [
          { id: 'ui', label: 'Flutter UI', role: 'Dynamic form renderer, biometric gate, and conflict resolution modal.', risk: 'Stale screen state during background sync or rapid supervisor re-assignment.' },
          { id: 'state', label: 'Riverpod State', role: 'Typed reactive state graph decoupling UI rendering from sync lifecycle.', risk: 'Disposed providers or stale cache references across account switches.' },
          { id: 'local', label: 'Hive / SQLite', role: 'Durable local persistence holding queued offline transactions and snapshots.', risk: 'Partial writes or schema drift without versioned migration guards.' },
          { id: 'sync', label: 'Sync Engine', role: 'Connectivity-aware dispatcher replaying queued logs with retry backoff.', risk: 'Duplicate replay or silent overwrite when two clients edit the same resource.' },
          { id: 'api', label: 'Go REST API', role: 'Authoritative validation, conflict detection, and transactional commit layer.', risk: 'Race conditions under simultaneous burst reconnects from multiple supervisors.' },
          { id: 'db', label: 'PostgreSQL', role: 'Relational source of truth enforcing constraints and audit history.', risk: 'Lock contention on hot operational rows during peak shift sync windows.' },
        ],
      },
      {
        id: 'fleetmatrix',
        num: '02',
        title: 'FleetMatrix Service Backend',
        domain: 'Microservices',
        filterKeys: ['microservices', 'backend'],
        year: '2026',
        stack: ['Go', 'PostgreSQL', 'Redis', 'Bun ORM', 'JWT RBAC'],
        shortRecruiter: 'Scalable backend powering fleet operations with centralized security and 45% faster queries.',
        shortArchitect: 'Decoupled Go services behind a rate-limited API Gateway, IAM RBAC, and Redis cache.',
        role: 'Backend Engineer',
        outcome: '+45% throughput via SQL + Redis tuning',
        repo: 'https://github.com/Santo-Sandy',
        context:
          'Multi-service operational platform requiring isolated domains for identity, notifications, shared utilities, and distributed file storage under a unified entry point.',
        problem:
          'Unbounded direct service calls and repeated relational joins degraded tail latency while duplicating auth checks across services.',
        decisions: [
          {
            title: 'ADR-01: Single Go API Gateway',
            detail: 'Centralize token rate-limiting, connection pooling, and request routing so downstream services stay focused on business rules.',
          },
          {
            title: 'ADR-02: Dedicated IAM Microservice',
            detail: 'Enforce JWT validation, Redis-backed token management, and RBAC policies in one authoritative service.',
          },
          {
            title: 'ADR-03: Bun ORM + Indexed PostgreSQL + Redis',
            detail: 'Combine explicit relational modeling with targeted Redis read-through caching and invalidation hooks for a 45% query performance gain.',
          },
        ],
        topology: [
          { id: 'gw', label: 'API Gateway', role: 'Go reverse proxy performing rate limiting, tracing, and routing.', risk: 'Single bottleneck if connection pools or timeouts are misconfigured.' },
          { id: 'iam', label: 'IAM Service', role: 'JWT issuance, refresh rotation, session revocation, and RBAC enforcement.', risk: 'Revoked token replay if Redis lookup falls out of sync.' },
          { id: 'notif', label: 'Notification Svc', role: 'Decoupled event-driven alerts and outbound dispatch queue.', risk: 'Backpressure spikes during fleet-wide incident broadcasts.' },
          { id: 'storage', label: 'Storage Svc', role: 'Distributed file metadata indexing and access-signed asset routing.', risk: 'Orphaned blobs if metadata commits fail mid-upload.' },
          { id: 'cache', label: 'Redis Layer', role: 'Low-latency token state, rate-limit counters, and hot query cache.', risk: 'Cache stampede or stale reads on improperly scoped invalidation keys.' },
          { id: 'pg', label: 'PostgreSQL', role: 'ACID relational store modeled via Bun ORM with indexed foreign keys.', risk: 'Query plan regressions as operational history scales past millions of rows.' },
        ],
      },
      {
        id: 'storelink',
        num: '03',
        title: 'StoreLink Enterprise Web',
        domain: 'Web Enterprise',
        filterKeys: ['web', 'backend'],
        year: '2026',
        stack: ['Angular 21', 'TypeScript', 'RxJS', '.NET Core', 'REST APIs'],
        shortRecruiter: 'Role-based enterprise admin web portal with dynamic forms and fast backend workflows.',
        shortArchitect: 'Modular Angular 21 frontend with reactive RxJS pipelines integrated over .NET Core APIs.',
        role: 'Full-Stack Developer',
        outcome: '-35% payload overhead across workflows',
        repo: 'https://github.com/Santo-Sandy',
        context:
          'Internal administrative teams needed structured role-based web workflows with flexible form definitions rather than hardcoded pages per store type.',
        problem:
          'Heavy unpaginated payloads and rigid manual form components slowed down UI responsiveness and increased maintenance cost for every workflow change.',
        decisions: [
          {
            title: 'ADR-01: Dynamic Reactive Form Architecture',
            detail: 'Build modular Angular form schemas and RxJS pipelines so validation rules and role-specific fields stay declarative.',
          },
          {
            title: 'ADR-02: Lean .NET Core API Contracts',
            detail: 'Enforce middleware-level RBAC and trim redundant response fields, cutting API payload sizes by 35%.',
          },
        ],
        topology: [
          { id: 'ang', label: 'Angular 21 UI', role: 'Modular admin panels with Angular Material & dynamic Formly workflows.', risk: 'Excessive change-detection cycles on large data tables.' },
          { id: 'rxjs', label: 'RxJS Pipelines', role: 'Debounced search, request cancellation, and typed response transforms.', risk: 'Uncleaned subscriptions causing memory leaks across route hops.' },
          { id: 'dotnet', label: '.NET Core API', role: 'REST controllers, auth middleware, and transactional business logic.', risk: 'Over-fetching navigation properties creating bloated JSON responses.' },
          { id: 'sql', label: 'SQL Database', role: 'Normalized operational records enforcing referential integrity.', risk: 'Slow filtered grid queries lacking composite indexes.' },
        ],
      },
      {
        id: 'agrimart',
        num: '04',
        title: 'AgriMart E-Commerce Platform',
        domain: 'Full-Stack',
        filterKeys: ['mobile', 'web', 'backend'],
        year: '2026',
        stack: ['Flutter', 'Angular 21', 'Node.js', 'Express.js', 'PostgreSQL'],
        shortRecruiter: 'Full B2B/B2C marketplace uniting a mobile buyer app, web admin panel, and REST backend.',
        shortArchitect: 'Multi-client ecosystem sharing a Node/Express API and normalized PostgreSQL inventory schema.',
        role: 'Full-Stack Engineer',
        outcome: 'Unified mobile + web order pipeline',
        repo: 'https://github.com/Santo-Sandy',
        context:
          'Agricultural suppliers and buyers required a coordinated ordering app on mobile paired with back-office catalog, pricing, and inventory management on web.',
        problem:
          'Keeping product pricing, stock quantities, and order status consistent across mobile shoppers and desktop administrators.',
        decisions: [
          {
            title: 'ADR-01: Single Authoritative Node/Express API',
            detail: 'Unify mobile and web clients behind one versioned REST contract with strict server-side stock validation.',
          },
          {
            title: 'ADR-02: Transactional Inventory Pipelines',
            detail: 'Execute order creation and stock decrement atomically inside PostgreSQL transactions.',
          },
        ],
        topology: [
          { id: 'mob', label: 'Flutter App', role: 'Buyer catalog browsing, cart state, and order tracking.', risk: 'Stale cached prices between offline browsing and checkout.' },
          { id: 'adm', label: 'Angular Admin', role: 'Catalog CRUD, order fulfillment status, and supplier ops.', risk: 'Concurrent edits overwriting inventory counts.' },
          { id: 'node', label: 'Node / Express', role: 'High-throughput REST endpoints with request validation.', risk: 'Event-loop blocking on heavy synchronous payload parsing.' },
          { id: 'pg', label: 'PostgreSQL', role: 'Relational catalog, orders, and transactional inventory ledger.', risk: 'Overselling stock without row-level locking during checkout bursts.' },
        ],
      },
      {
        id: 'freshharvest',
        num: '05',
        title: 'FreshHarvest Marketplace',
        domain: 'Mobile + Go',
        filterKeys: ['mobile', 'microservices', 'backend'],
        year: '2026',
        stack: ['Flutter', 'Go', 'PostgreSQL', 'REST APIs'],
        shortRecruiter: 'Fast mobile commerce app for live inventory and ordering backed by Go microservices.',
        shortArchitect: 'Responsive Flutter client paired with low-latency Go REST services and cached SQL reads.',
        role: 'Mobile & Backend Engineer',
        outcome: 'Real-time inventory & low-latency APIs',
        repo: 'https://github.com/Santo-Sandy',
        context:
          'Commerce operators needed rapid mobile product updates and responsive order status transitions throughout daily fulfillment cycles.',
        problem:
          'High read frequency on inventory catalog views combined with strict write accuracy during live order placement.',
        decisions: [
          {
            title: 'ADR-01: Go Microservices for Predictable Latency',
            detail: 'Lightweight compiled Go handlers keep memory footprint minimal and response times stable under concurrent requests.',
          },
          {
            title: 'ADR-02: Read-Optimized PostgreSQL + Caching',
            detail: 'Cache hot catalog reads while routing order mutations directly to PostgreSQL.',
          },
        ],
        topology: [
          { id: 'fl', label: 'Flutter Client', role: 'Responsive commerce UI for browsing and fulfillment actions.', risk: 'UI jank on un-virtualized image-heavy product feeds.' },
          { id: 'go', label: 'Go REST Svc', role: 'Inventory endpoints, order lifecycle validation, and error contracts.', risk: 'Goroutine leaks without context cancellation on client abort.' },
          { id: 'pg', label: 'PostgreSQL + Cache', role: 'Indexed product catalog and durable order records.', risk: 'Stale inventory badges if cache TTL exceeds stock turnover.' },
        ],
      },
      {
        id: 'idcard',
        num: '06',
        title: 'ID Card Batch Generator',
        domain: 'Automation',
        filterKeys: ['mobile'],
        year: '2025',
        stack: ['Flutter', 'Dart', 'XLS Parser', 'Image Pipeline'],
        shortRecruiter: 'Desktop/mobile utility turning raw Excel sheets into print-ready batch ID cards automatically.',
        shortArchitect: 'Structured XLS parser feeding a deterministic layout and image compositing pipeline.',
        role: 'Creator & Developer',
        outcome: 'Eliminates manual per-card layout work',
        repo: 'https://github.com/Santo-Sandy',
        context:
          'Institutions generating hundreds of student or employee badges spent hours manually copying rows and photos into templates.',
        problem:
          'Inconsistent spreadsheet headers, missing portrait assets, and memory pressure during large batch image exports.',
        decisions: [
          {
            title: 'ADR-01: Validation Pass Before Rendering',
            detail: 'Parse and validate XLS records and image references into strongly typed models before invoking batch layout generation.',
          },
        ],
        topology: [
          { id: 'xls', label: 'XLS Import', role: 'Reads raw spreadsheet rows into validated structured records.', risk: 'Malformed rows or unexpected column casing breaking batch runs.' },
          { id: 'img', label: 'Image Processor', role: 'Crops, normalizes, and caches portraits safely within memory limits.', risk: 'OOM spikes when processing high-resolution camera photos.' },
          { id: 'out', label: 'Batch Renderer', role: 'Generates deterministic print-ready ID card layouts in sequence.', risk: 'Text overflow on exceptionally long names without fitting guards.' },
        ],
      },
      {
        id: 'hospital',
        num: '07',
        title: 'MedCare Hospital ERP',
        domain: 'Relational DB',
        filterKeys: ['web'],
        year: '2024',
        stack: ['PHP', 'MySQL', 'SQL Schema', 'Auth'],
        shortRecruiter: 'Database-driven healthcare web app managing access control, patients, and hospital records.',
        shortArchitect: 'Normalized MySQL schema with authenticated CRUD workflows and role-gated views.',
        role: 'Full-Stack Developer',
        outcome: 'Structured patient & record integrity',
        repo: 'https://github.com/Santo-Sandy',
        context:
          'Academic/practical healthcare management system designed around accurate relational modeling and clean record workflows.',
        problem:
          'Preventing duplicate patient records, unauthorized record access, and inconsistent relational references across departments.',
        decisions: [
          {
            title: 'ADR-01: Strict Foreign-Key Normalization',
            detail: 'Enforce relational constraints at the MySQL layer rather than relying solely on application-level checks.',
          },
        ],
        topology: [
          { id: 'web', label: 'Web Interface', role: 'Authenticated staff views for patient intake and CRUD operations.', risk: 'Unvalidated inputs leading to inconsistent record formats.' },
          { id: 'php', label: 'PHP Controller', role: 'Session gating, access control checks, and parameterized SQL queries.', risk: 'Injection or privilege escalation without strict prepared statements.' },
          { id: 'mysql', label: 'MySQL Schema', role: 'Normalized relational tables with foreign-key integrity.', risk: 'Cascading deletes accidentally removing linked medical records.' },
        ],
      },
      {
        id: 'letschat',
        num: '08',
        title: 'LetsChat Android Messenger',
        domain: 'Award Winner',
        filterKeys: ['mobile', 'award'],
        year: '2024',
        stack: ['Java', 'XML', 'Firebase Auth', 'Realtime DB', 'Storage'],
        shortRecruiter: '3rd Place State-Level Android App Championship — real-time chat with push alerts & media.',
        shortArchitect: 'Event-driven Firebase Realtime DB listener architecture with offline message queueing.',
        role: 'Android Developer',
        outcome: '3rd Place — State App Championship',
        repo: 'https://github.com/Santo-Sandy/LetsChat',
        context:
          'Native Android real-time messaging app built for competitive evaluation at the State-Level Android App Championship.',
        problem:
          'Delivering sub-second messaging updates, media uploads, and graceful behavior when devices briefly lose connectivity.',
        decisions: [
          {
            title: 'ADR-01: Event Listeners + Offline Queue',
            detail: 'Leverage Firebase Realtime Database persistence and listener diffs so messages render instantly and sync upon reconnect.',
          },
        ],
        topology: [
          { id: 'xml', label: 'Native Java / XML', role: 'Lightweight native Android chat UI and push notification handlers.', risk: 'Adapter churn during rapid incoming message bursts.' },
          { id: 'auth', label: 'Firebase Auth', role: 'Identity verification and scoped per-user session tokens.', risk: 'Unrestricted rules exposing other rooms without strict security rules.' },
          { id: 'rtdb', label: 'Realtime DB', role: 'Sub-second message fan-out and built-in offline write queueing.', risk: 'Large flat nodes slowing initial payload reads.' },
          { id: 'blob', label: 'Cloud Storage', role: 'Media uploads referenced by signed URLs inside chat documents.', risk: 'Interrupted uploads leaving partial message stubs.' },
        ],
      },
    ],

    capabilities: [
      {
        id: 'mobile',
        domain: 'Mobile & Offline',
        tier: 'Primary',
        techs: ['Flutter', 'Dart', 'Riverpod', 'Provider', 'GoRouter', 'Hive / SQLite', 'Android', 'iOS'],
        summary: 'Builds cross-platform mobile apps engineered for intermittent networks—local transactional queues, dynamic form engines, biometric auth, and conflict reconciliation.',
        depths: [
          { name: 'Flutter & Dart', level: 'Expert', width: '96%' },
          { name: 'Offline-First Sync', level: 'Expert', width: '93%' },
          { name: 'Riverpod / State', level: 'Expert', width: '92%' },
          { name: 'Native Android (Java)', level: 'Production', width: '82%' },
        ],
        proofIds: ['fieldsync', 'agrimart', 'freshharvest', 'idcard', 'letschat'],
      },
      {
        id: 'backend',
        domain: 'Backend & APIs',
        tier: 'Primary',
        techs: ['Go (Golang)', 'Node.js', 'Express.js', '.NET Core', 'REST APIs', 'Microservices', 'JWT RBAC'],
        summary: 'Designs service-oriented backend architectures with API gateways, centralized IAM/RBAC, rate limiting, clean domain boundaries, and lean REST contracts.',
        depths: [
          { name: 'Go Microservices', level: 'Expert', width: '94%' },
          { name: 'REST API Design', level: 'Expert', width: '95%' },
          { name: 'Node.js & Express', level: 'Advanced', width: '90%' },
          { name: '.NET Core', level: 'Production', width: '86%' },
        ],
        proofIds: ['fleetmatrix', 'storelink', 'agrimart', 'freshharvest'],
      },
      {
        id: 'data',
        domain: 'Data & Caching',
        tier: 'Primary',
        techs: ['PostgreSQL', 'Redis', 'Bun ORM', 'MySQL', 'MongoDB', 'Firebase', 'Firestore'],
        summary: 'Relational schema design, query execution tuning, Redis cache invalidation, and transactional ACID integrity paired with offline NoSQL/SQLite stores on clients.',
        depths: [
          { name: 'PostgreSQL Tuning', level: 'Expert', width: '95%' },
          { name: 'Redis Caching', level: 'Advanced', width: '91%' },
          { name: 'MySQL & Relational', level: 'Production', width: '88%' },
          { name: 'Firebase / MongoDB', level: 'Production', width: '84%' },
        ],
        proofIds: ['fleetmatrix', 'fieldsync', 'agrimart', 'hospital', 'letschat'],
      },
      {
        id: 'frontend',
        domain: 'Frontend Web',
        tier: 'Production',
        techs: ['Angular 21', 'TypeScript', 'RxJS', 'Angular Material', 'Formly', 'JavaScript ES6+', 'HTML5 / CSS3'],
        summary: 'Modular enterprise dashboards and admin panels using reactive forms, typed RxJS pipelines, accessible semantic markup, and clean responsive design systems.',
        depths: [
          { name: 'Angular 21 & TS', level: 'Expert', width: '93%' },
          { name: 'RxJS & Dynamic Forms', level: 'Advanced', width: '90%' },
          { name: 'HTML5 / CSS3 / A11y', level: 'Advanced', width: '90%' },
        ],
        proofIds: ['storelink', 'agrimart'],
      },
      {
        id: 'tooling',
        domain: 'Systems & Tooling',
        tier: 'Working',
        techs: ['Docker', 'Linux', 'Git', 'GitHub', 'DBeaver', 'Gradle', 'VS Code', 'Android Studio', 'Visual Studio'],
        summary: 'End-to-end diagnostic fluency across Gradle/Android builds, containerized local environments, SQL profiling, and structured Git workflows.',
        depths: [
          { name: 'Git / Linux / CLI', level: 'Advanced', width: '90%' },
          { name: 'Docker & Profiling', level: 'Production', width: '83%' },
          { name: 'Build Debugging', level: 'Expert', width: '92%' },
        ],
        proofIds: ['fieldsync', 'fleetmatrix', 'idcard'],
      },
    ],

    ledger: [
      {
        date: 'Jun 15, 2026 — Present',
        kind: 'Experience',
        isEdu: false,
        role: 'Software Engineer',
        org: 'Kriyatec · Full-time',
        points: [
          'Architected and delivered mission-critical mobile and microservices backend platforms with 99.9% uptime, offline transactional sync, and multi-user conflict resolution.',
          'Engineered high-performance Go microservices API Gateway with centralized IAM authentication, Redis token management, and PostgreSQL query tuning boosting throughput by 45%.',
          'Built modular Angular 21 admin panels and scalable Flutter apps with Riverpod, Hive/SQLite offline persistence, dynamic form engines, and REST APIs.',
        ],
        tags: ['Go Microservices', 'Flutter', 'Angular 21', 'PostgreSQL', 'Redis', 'Offline-First'],
      },
      {
        date: 'Dec 1, 2025 — May 31, 2026',
        kind: 'Internship',
        isEdu: false,
        role: 'Software Engineering Intern',
        org: 'Kriyatec · ~6 Months',
        points: [
          'Developed cross-platform mobile components in Flutter and web workflows in Angular integrated with Node.js and .NET backend services.',
          'Reduced API response payload sizes by 35%, implemented JWT RBAC authentication, and established repeatable unit testing patterns.',
        ],
        tags: ['Flutter', 'Angular', 'Node.js', '.NET Core', 'API Optimization'],
      },
      {
        date: '2024 — 2026',
        kind: 'Education',
        isEdu: true,
        role: 'Master of Science in Computer Science (M.Sc. CS)',
        org: 'Completed · 84% Academic Score',
        points: [
          'Completed postgraduate degree with 84% mark, focusing on distributed architectures, relational database systems, software engineering, and algorithm design.',
        ],
        tags: ['M.Sc. CS', '84%', 'Distributed Systems'],
      },
      {
        date: 'Completed Jun 2024',
        kind: 'Education',
        isEdu: true,
        role: 'Bachelor of Science in Computer Science (B.Sc. CS)',
        org: 'L. N. Government College · University of Madras',
        points: [
          '1st Place — Inter-College Code Debugging Competition.',
          '3rd Place — State-Level Android App Championship (LetsChat).',
        ],
        tags: ['B.Sc. CS', 'University of Madras', 'Debugging Winner', 'State Award'],
      },
    ],

    awards: [
      { rank: '1st Place · Inter-College', title: 'Code Debugging Competition' },
      { rank: '3rd Place · State-Level', title: 'Android App Championship (LetsChat)' },
    ],
  };
})(window);
