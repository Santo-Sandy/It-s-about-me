/**
 * Canonical portfolio dataset shared across compact and morphism templates so
 * every layout displays complete, accurate experience, education, awards,
 * categorized skills, project details, and contact information.
 */
(function (global) {
  global.SANTO_DATA = {
    profile: {
      fullName: 'Santhosh G',
      shortName: 'Santo',
      role: 'Junior Software Engineer',
      company: 'Kriyatec',
      location: 'Gummidipoondi, Tamil Nadu 601201, India',
      email: 'slantzer3112@gmail.com',
      phone: '+91 98947 89376',
      phoneHref: 'tel:+919894789376',
      github: 'https://github.com/Santo-Sandy',
      githubHandle: 'github.com/Santo-Sandy',
      linkedin: 'https://www.linkedin.com/in/santhosh-g-584398276',
      linkedinLabel: 'linkedin.com/in/santhosh-g-584398276',
      availability: 'Open to Junior Full-Stack, Flutter Mobile & Go Backend roles',
      summary:
        'Junior Software Engineer at Kriyatec with an M.Sc. in Computer Science (84%). I build production mobile, web, and microservices systems across Flutter, Angular 21, Go, Node.js, .NET Core, PostgreSQL, and Redis — specializing in offline-first transactional sync, RBAC API gateways, query tuning (+45% throughput), and lean REST contracts (-35% payload).',
    },

    highlights: [
      { value: '99.9%', label: 'System Uptime', note: 'Production field & API platforms' },
      { value: '+45%', label: 'Throughput Gain', note: 'Go gateway, Redis & SQL indexing' },
      { value: '-35%', label: 'Payload Size', note: 'Lean DTOs & REST contracts' },
      { value: '84%', label: 'M.Sc. CS Score', note: 'Postgraduate degree (2024–2026)' },
    ],

    experience: [
      {
        role: 'Junior Software Engineer',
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
        items: ['Flutter', 'Dart', 'Riverpod', 'Provider', 'GoRouter', 'Hive DB', 'SQLite', 'Android (Java/XML)', 'iOS'],
        note: 'Transactional local queues, biometric auth, dynamic forms, and conflict reconciliation.',
      },
      {
        domain: 'Backend & APIs',
        items: ['Go (Golang)', 'Node.js', 'Express.js', '.NET Core', 'REST APIs', 'Microservices', 'JWT RBAC', 'API Gateway'],
        note: 'Rate limiting, clean domain boundaries, lean DTO serialization, and IAM middleware.',
      },
      {
        domain: 'Data & Caching',
        items: ['PostgreSQL', 'Redis', 'Bun ORM', 'MySQL', 'MongoDB', 'Firebase Auth', 'Realtime DB', 'Firestore'],
        note: 'Composite B-Tree indexing, ACID isolation, cache invalidation, and offline sync stores.',
      },
      {
        domain: 'Frontend Web',
        items: ['Angular 21', 'TypeScript', 'RxJS', 'Angular Material', 'Formly', 'JavaScript ES6+', 'HTML5', 'CSS3'],
        note: 'Schema-driven reactive forms, debounced data pipelines, and accessible responsive UI.',
      },
      {
        domain: 'Systems & Tooling',
        items: ['Docker', 'Linux', 'Git', 'GitHub', 'DBeaver', 'Gradle', 'VS Code', 'Android Studio', 'Visual Studio'],
        note: 'SQL profiling, containerized dev environments, and Gradle/Android build debugging.',
      },
    ],

    projects: [
      {
        num: '01',
        title: 'FieldSync Mobile Application',
        domain: 'Offline-First',
        year: '2026',
        role: 'Lead Mobile Architect',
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
        repo: 'https://github.com/Santo-Sandy',
      },
      {
        num: '03',
        title: 'StoreLink Enterprise Web',
        domain: 'Web Enterprise',
        year: '2026',
        role: 'Full-Stack Developer',
        stack: ['Angular 21', 'TypeScript', 'RxJS', '.NET Core', 'REST APIs'],
        summary: 'Role-based administrative portal built with dynamic reactive forms, RxJS data pipelines, and lean .NET Core REST contracts.',
        outcome: '-35% API payload overhead across workflows',
        repo: 'https://github.com/Santo-Sandy',
      },
      {
        num: '04',
        title: 'AgriMart E-Commerce Platform',
        domain: 'Full-Stack',
        year: '2026',
        role: 'Full-Stack Engineer',
        stack: ['Flutter', 'Angular 21', 'Node.js', 'Express.js', 'PostgreSQL'],
        summary: 'B2B/B2C agricultural marketplace uniting a Flutter buyer app, Angular admin console, Node/Express API, and transactional inventory ledger.',
        outcome: 'Unified mobile + web order pipeline',
        repo: 'https://github.com/Santo-Sandy',
      },
      {
        num: '05',
        title: 'FreshHarvest Marketplace',
        domain: 'Mobile + Go',
        year: '2026',
        role: 'Mobile & Backend Engineer',
        stack: ['Flutter', 'Go', 'PostgreSQL', 'REST APIs'],
        summary: 'Fast commerce client for live inventory and ordering paired with low-latency compiled Go REST services and read-optimized SQL caching.',
        outcome: 'Real-time inventory & stable latency',
        repo: 'https://github.com/Santo-Sandy',
      },
      {
        num: '06',
        title: 'ID Card Batch Generator',
        domain: 'Automation',
        year: '2025',
        role: 'Creator & Developer',
        stack: ['Flutter', 'Dart', 'XLS Parser', 'Image Pipeline'],
        summary: 'Batch automation tool validating raw Excel spreadsheets, normalizing portraits safely in memory, and exporting print-ready ID card layouts.',
        outcome: 'Eliminates manual per-card layout work',
        repo: 'https://github.com/Santo-Sandy',
      },
      {
        num: '07',
        title: 'MedCare Hospital ERP',
        domain: 'Relational DB',
        year: '2024',
        role: 'Full-Stack Developer',
        stack: ['PHP', 'MySQL', 'SQL Schema', 'Auth'],
        summary: 'Healthcare management system enforcing foreign-key normalization, authenticated staff sessions, and structured patient record CRUD workflows.',
        outcome: 'Consistent patient & record integrity',
        repo: 'https://github.com/Santo-Sandy',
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
  };
})(window);
