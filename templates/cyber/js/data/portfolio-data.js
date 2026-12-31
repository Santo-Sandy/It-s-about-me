/**
 * Centralized portfolio metadata for typing roles, project inspection modals,
 * and terminal outputs. Keeps data decoupled from presentation and logic.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});

  const projects = {
    fieldsync: {
      badge: 'Offline-First Engine & Flagship Architecture',
      title: 'FieldSync Mobile Application',
      repo: 'https://github.com/Santo-Sandy',
      sections: [
        {
          heading: 'Problem & Operational Need',
          text: 'Field supervisors operating in remote agricultural and industrial environments with zero or spotty cellular connectivity need to assign operations, log sign-ins, and execute dynamic transactional forms without application failure or data loss.',
        },
        {
          heading: 'Technologies',
          text: 'Flutter · Dart · Hive DB · REST APIs · Riverpod & Provider State Management',
        },
        {
          heading: 'System Architecture Visual',
          architecture: [
            { icon: 'fas fa-mobile-alt', label: 'Flutter UI' },
            { icon: 'fas fa-cogs', label: 'Riverpod State' },
            { icon: 'fas fa-database', label: 'Hive DB (Offline)' },
            { icon: 'fas fa-sync', label: 'Sync Engine', arrowOnly: false },
            { icon: 'fas fa-server', label: 'Go REST API' },
            { icon: 'fas fa-database', label: 'PostgreSQL' },
          ],
        },
        {
          heading: 'Engineering Challenge',
          html: '<strong>Concurrent Offline Operation Conflict:</strong> Supervisor A assigns Resource X to Zone A while offline. Supervisor B independently assigns Resource X to Zone B while also offline. When connectivity is restored, both queued operation logs attempt server sync simultaneously.',
        },
        {
          heading: 'Solution & Engineering Focus',
          bullets: [
            {
              label: 'Offline Operation Storage',
              text: 'Stores offline actions safely in transactional local SQLite/Hive database storage, preventing corruption.',
            },
            {
              label: 'API Synchronization & Conflict Resolution',
              text: 'Transmits queued actions, detects authoritative server conflicts, alerts active supervisors, and cleanly reconciles server state.',
            },
            {
              label: 'Local-State Consistency',
              text: 'Cleans invalidated local records, handles user/account switches safely, and maintains state consistency across app restarts.',
            },
          ],
        },
      ],
    },
    fleetmatrix: {
      badge: 'Microservices Backend Architecture',
      title: 'FleetMatrix Service Backend System',
      repo: 'https://github.com/Santo-Sandy',
      sections: [
        {
          heading: 'Services Architecture',
          text: 'API Gateway · IAM Microservice · Notification Service · Shared Core Service · Storage Management Service',
        },
        {
          heading: 'Microservices Backend Visual',
          architecture: [
            { icon: 'fas fa-network-wired', label: 'API Gateway' },
            { icon: 'fas fa-user-shield', label: 'IAM Service' },
            { icon: 'fas fa-bell', label: 'Notification', noArrowAfter: true },
            { icon: 'fas fa-folder', label: 'Storage', noArrowAfter: true },
            { icon: 'fas fa-database', label: 'PostgreSQL + Redis' },
          ],
        },
        {
          heading: 'Technologies',
          text: 'Go (Golang) · PostgreSQL · Redis · Bun ORM · REST Microservices',
        },
        {
          heading: 'Engineering Focus & Challenges',
          bullets: [
            {
              label: 'Microservice Architecture',
              text: 'Decoupled backend services routed through a centralized Go API Gateway featuring token rate-limiting and connection pooling.',
            },
            {
              label: 'IAM & Authentication',
              text: 'Centralized Identity & Access Management service enforcing JWT validation, RBAC authorization, and secure session management.',
            },
            {
              label: 'Database Integrity & Caching',
              text: 'Complex PostgreSQL relational models with Redis caching layer resulting in 45% query performance boost.',
            },
          ],
        },
      ],
    },
    storelink: {
      badge: 'Enterprise Web Application',
      title: 'StoreLink — Dynamic Web Workflows',
      repo: 'https://github.com/Santo-Sandy',
      sections: [
        {
          heading: 'Problem & Technologies',
          text: 'Enterprise administrative management web application built with Angular 21, .NET Core REST APIs, and relational SQL databases.',
        },
        {
          heading: 'Engineering Focus',
          bullets: [
            {
              label: 'Angular Frontend Architecture',
              text: 'Modular component design, reactive forms validation, and RxJS data pipelines.',
            },
            {
              label: '.NET REST APIs',
              text: 'Backend API endpoints, authentication middleware, and database transaction handling.',
            },
          ],
        },
      ],
    },
    agrimart: {
      badge: 'Full-Stack E-Commerce Ecosystem',
      title: 'AgriMart E-Commerce Platform',
      repo: 'https://github.com/Santo-Sandy',
      sections: [
        {
          heading: 'Technologies',
          text: 'Flutter · Angular 21 · Node.js · Express.js · PostgreSQL',
        },
        {
          heading: 'Engineering Focus',
          text: 'Full-stack B2B/B2C marketplace solution combining a responsive Flutter mobile application, an Angular admin web management panel, Node.js REST API microservices, and PostgreSQL data persistence.',
        },
      ],
    },
    freshharvest: {
      badge: 'Mobile & Go Microservice Backend',
      title: 'FreshHarvest Marketplace',
      repo: 'https://github.com/Santo-Sandy',
      sections: [
        {
          heading: 'Technologies',
          text: 'Flutter · Go (Golang) · PostgreSQL · REST APIs',
        },
        {
          heading: 'Engineering Focus',
          text: 'Commerce platform featuring a responsive Flutter mobile client and high-performance Go REST backend services integrated with PostgreSQL database and caching layer.',
        },
      ],
    },
    idcard: {
      badge: 'Automation Utility Engine',
      title: 'ID Card Batch Generator Engine',
      repo: 'https://github.com/Santo-Sandy',
      sections: [
        {
          heading: 'Technologies',
          text: 'Flutter · Spreadsheet Import Engine · Batch Layout Processor',
        },
        {
          heading: 'Engineering Focus',
          text: 'High-speed automation tool parsing raw XLS spreadsheets, extracting records, processing dynamic images, and executing automated batch ID card generation.',
        },
      ],
    },
    hospital: {
      badge: 'Relational Database System',
      title: 'MedCare Hospital ERP System',
      repo: 'https://github.com/Santo-Sandy',
      sections: [
        {
          heading: 'Technologies',
          text: 'PHP · MySQL · Relational Database Schema',
        },
        {
          heading: 'Engineering Focus',
          text: 'Database-driven enterprise application featuring relational MySQL database design, secure user authentication, patient records CRUD workflows, and medical data integrity.',
        },
      ],
    },
    letschat: {
      badge: 'State-Level Award Winner',
      title: 'LetsChat — Real-Time Native Android App',
      repo: 'https://github.com/Santo-Sandy/LetsChat',
      sections: [
        {
          heading: 'Technologies & Recognition',
          text: 'Java · Native XML Layouts · Firebase Realtime DB · Firebase Storage (3rd Place State Mobile App Championship)',
        },
        {
          heading: 'Engineering Focus',
          text: 'Real-time chat architecture, Firebase authentication, sub-second message listeners, media storage pipelines, and offline message queueing.',
        },
      ],
    },
  };

  // Alias keys for backwards compatibility
  const projectAliases = {
    eatta: 'fieldsync',
    fleetone: 'fleetmatrix',
    cashew: 'agrimart',
    hemafruits: 'freshharvest',
  };

  Portfolio.data = {
    typingRoles: [
      'Software Engineer',
      'Flutter & Mobile Architect',
      'Go & Microservices Developer',
      'Angular & Full-Stack Engineer',
      'Offline-First Sync Engine Specialist',
    ],
    projects,
    getProject(key) {
      const resolvedKey = projectAliases[key] || key;
      return projects[resolvedKey] || null;
    },
  };
})(window);
