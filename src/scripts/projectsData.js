/**
 * Structured Project & Research Data
 */

export const FLAGSHIP_PROJECTS = [
  {
    id: 'school-management-erp',
    title: 'School Management System ERP',
    subtitle: 'Multi-Branch Academic, Accounting & HR Enterprise Platform',
    category: 'Enterprise ERP',
    badge: '.NET 10, PostgreSQL 16 & React TS',
    liveUrl: 'https://school-management-system-erp-1.onrender.com/',
    rolesUrl: 'https://school-management-system-erp-1.onrender.com/roles',
    admissionsUrl: 'https://school-management-system-erp-1.onrender.com/public/admissions',
    githubUrl: 'https://github.com/KrishnaKamolRoyShuvo/School-Management-System-ERP',
    database: 'PostgreSQL 16 (Clean Architecture + Offline LAN)',
    demoAccess: {
      mode: '1-Click Role Fill',
      twoFactorCode: '000000'
    },
    techStack: [
      'ASP.NET Core (.NET 10)',
      'PostgreSQL 16',
      'React + TypeScript',
      'React Native',
      'TOTP 2FA & AES-256-GCM',
      'ECDSA Licensing',
      'Docker'
    ],
    description:
      'Multi-branch School & College Management ERP supporting Classes 1–12, up to 10 branches, and 10,000+ students in English & বাংলা across Web, Offline LAN Branch Nodes, and Mobile.',
    keyPoints: [
      '10-Role × 115-Feature Sandbox with isolated per-visitor workspaces (WSDEMO) covering Guardian, Student, Teacher, Accountant, HR, Branch Admin, Owner, and Super Admin.',
      'Double-entry cash-basis accounting with balanced ledger triggers, strict Cash Close gate, 30/60/90+ fee aging, and PIN-protected 2-approver Bulk Pay payroll.',
      'Zero-trust security featuring AES-256-GCM field encryption, HMAC blind indexes, hash-chained Security Vault, and ECDSA P-256 module licensing.',
      'Seat-capacity-guarded transport, QR report/admit PDFs, and AES-GCM/HMAC branch-to-central sync.'
    ]
  },
  {
    id: 'readmeprism',
    title: 'ReadmePrism',
    subtitle: 'Privacy-First GitHub Profile README & Animated SVG Studio',
    category: 'Developer Tooling',
    badge: 'Astro 7, React 19 & Cloudflare Workers',
    liveUrl: 'https://krishnakamolroyshuvo.github.io/readmeprism/',
    templatesUrl: 'https://krishnakamolroyshuvo.github.io/readmeprism/templates/',
    cvStudioUrl: 'https://krishnakamolroyshuvo.github.io/readmeprism/cv-to-github-readme/',
    githubUrl: 'https://github.com/KrishnaKamolRoyShuvo/readmeprism',
    database: '100% Client-Side IndexedDB',
    techStack: [
      'Astro 7',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Cloudflare Workers',
      'Pure SVG Engine',
      'PDF.js & Mammoth',
      'IndexedDB'
    ],
    description:
      'Browser-based GitHub Profile README studio featuring live GraphQL telemetry, local PDF/DOCX CV parsing, 50+ bento & terminal templates, 80+ animated pure-SVG widgets, and 1-click self-hosted ZIP exports with zero watermarks.',
    keyPoints: [
      'Pulls real commits, streaks, 52-week contribution heatmap, and byte-weighted language analytics via a Cloudflare Worker GraphQL proxy.',
      'Extracts PDF/DOCX resumes locally (pdfjs-dist, mammoth) and stores custom photos/GIFs inside IndexedDB with zero server uploads.',
      'Includes 50+ templates and 80+ animated SVG widgets across Bento, Terminal, Cyber HUD, Pixel, Editorial, and Minimal packs with Light/Dark <picture> pairs.',
      'Exports ready-to-push ZIP bundles containing README.md and self-hosted assets/ SVGs with zero third-party stat server downtime.'
    ]
  },
  {
    id: 'microshift',
    title: 'MicroShift',
    subtitle: 'Part-Time Job Portal & Escrow Milestone Service',
    category: 'Full-Stack Enterprise',
    badge: 'ASP.NET Core MVC & Neon PostgreSQL',
    liveUrl: 'https://microshift.onrender.com',
    loginUrl: 'https://microshift.onrender.com/Identity/Account/Login',
    registerUrl: 'https://microshift.onrender.com/Identity/Account/Register',
    githubUrl: 'https://github.com/KrishnaKamolRoyShuvo/MicroShift',
    database: 'Neon Serverless PostgreSQL (microshift)',
    adminCredentials: {
      email: 'admin112@microshift.com',
      password: 'Pass@1234'
    },
    techStack: [
      'ASP.NET Core MVC',
      'C#',
      'Entity Framework Core',
      'Neon PostgreSQL',
      'Stripe Escrow',
      'SignalR WebSockets',
      'Leaflet.js',
      'Docker'
    ],
    description:
      'Full-stack part-time job portal featuring location-based radius filtering, real-time SignalR notifications, secure Stripe escrow fund disbursement, and automated EXIF forensic image metadata analysis for proof-of-work dispute investigations.',
    keyPoints: [
      'Engineered location-based radius matching and geospatial queries using Leaflet.js with interactive maps.',
      'Architected end-to-end Stripe escrow payment pipeline with automated milestones, worker payouts, and dispute holds.',
      'Designed EXIF metadata forensic scanner to inspect GPS coordinates, timestamp headers, and camera signatures for fraud dispute evidence.',
      'Dockerized deployment on Render with automatic Neon PostgreSQL migrations, legacy timestamp handling, and auto-confirmed onboarding.'
    ]
  },
  {
    id: 'school-admission',
    title: 'School Admission System — Onnorokom Ideal School',
    subtitle: 'Real-Time Seat-Hold Engine & Bilingual Admission Portal',
    category: 'Full-Stack EdTech',
    badge: 'ASP.NET Core (.NET 10) & PostgreSQL 16',
    liveUrl: 'https://school-admission-6bz8.onrender.com/',
    adminUrl: 'https://school-admission-6bz8.onrender.com/admin',
    githubUrl: 'https://github.com/KrishnaKamolRoyShuvo/School-Management-System',
    database: 'PostgreSQL 16 (Row-Level Locks)',
    techStack: [
      'ASP.NET Core (.NET 10)',
      'PostgreSQL 16',
      'React 18 + TypeScript',
      'Row-Level Locking',
      'Bilingual (EN / বাংলা)',
      'Docker Multi-Instance'
    ],
    description:
      'Real-time, first-come-first-served school admission web application built with ASP.NET Core (.NET 10), PostgreSQL 16, and React 18 TypeScript—featuring 10-minute temporary seat holds, multi-instance race-condition safety, and a bilingual English & বাংলা UI.',
    keyPoints: [
      'Places a 10-minute temporary seat hold with live countdown when a student applies; expired or cancelled holds automatically return seats to the open pool.',
      'Database-level row locking and transaction serialization verified across multiple concurrent backend instances sharing PostgreSQL 16.',
      'Bilingual (English & বাংলা) public admission portal paired with a dedicated /admin dashboard for class quotas, live occupancy, and hold logs.'
    ]
  },
  {
    id: 'car-parking-erp',
    title: 'Car Parking Management System ERP',
    subtitle: 'Real-Time Slot Holds, Dynamic Pricing & Multi-Role Parking ERP',
    category: 'Architecture & Active Design',
    badge: 'Next.js, NestJS, Flutter & PostGIS',
    liveUrl: 'https://github.com/KrishnaKamolRoyShuvo/Car-Parking-Management-System-ERP',
    githubUrl: 'https://github.com/KrishnaKamolRoyShuvo/Car-Parking-Management-System-ERP',
    database: 'PostgreSQL + PostGIS & Redis TTL Holds',
    techStack: [
      'Next.js (TypeScript)',
      'NestJS',
      'Flutter (iOS & Android)',
      'PostgreSQL + PostGIS',
      'Redis TTL Holds',
      'SSLCommerz & Stripe',
      'Google Maps API'
    ],
    description:
      'Urban parking ERP designed across Android, iOS, and Web—enabling drivers to reserve exact parking slots from live layouts with upfront prepayment while giving lot operators and admins real-time occupancy, pricing, and revenue dashboards.',
    keyPoints: [
      'Interactive lot layout with Redis TTL 2–3 minute holds during prepayment and PostgreSQL + PostGIS row-level locking to eliminate double-booking.',
      'Demand, time, and occupancy-driven dynamic pricing locked at view time, paired with overstay fee tracking and evidence reporting.',
      'Multi-role ERP for drivers, lot operators, inspectors, and admins (v1 commercial lots), expanding to peer-to-peer private garage leasing (v2).'
    ]
  }
];

export const RESEARCH_PUBLICATIONS = [
  {
    type: 'Peer-Reviewed Conference Publication (Springer Nature)',
    title: 'Advanced Fake News Detection: A Benchmark Study Using Machine Learning, Deep Learning and Ensemble Methods',
    authors: '3rd Author | ICACCP 2025',
    publisher: 'Springer Nature (Pages 396–406)',
    doi: '10.1007/978-3-032-13555-1_34',
    doiUrl: 'https://doi.org/10.1007/978-3-032-13555-1_34',
    abstract: 'Conducted a rigorous empirical benchmark comparing transformer architectures (BERT, RoBERTa), recurrent neural nets (BiLSTM), and stacked ensemble classifiers to evaluate cross-domain syntactic and semantic veracity detection in linguistic datasets.'
  },
  {
    type: 'Undergraduate Engineering Thesis (IUBAT 2026)',
    title: 'Bangla Sign Language Detection with Machine Learning Multi-Modal Approach',
    authors: 'Krishna Kamol Roy Shuvo & Research Team',
    publisher: 'Department of Computer Science & Engineering, IUBAT',
    doi: 'Vision Transformer (ViT) + CNN-LSTM Late Fusion',
    doiUrl: 'https://github.com/KrishnaKamolRoyShuvo',
    abstract: 'Architected a novel multi-modal dual-stream neural pipeline fusing spatial visual features via Vision Transformer (ViT) with temporal keypoint sequences using CNN-LSTM to accurately classify continuous Bangla sign language gestures.'
  }
];
